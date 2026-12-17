import { readFileSync } from 'node:fs'
import { afterEach, describe, expect, it, vi } from 'vitest'
import worker from './worker.mjs'

afterEach(() => vi.unstubAllGlobals())

describe('billing deployment routing', () => {
  it('runs the worker before static assets for billing endpoints', () => {
    const config = JSON.parse(readFileSync(new URL('../wrangler.jsonc', import.meta.url), 'utf8'))
    expect(config.assets.run_worker_first).toBe(true)
  })

  it.each([
    ['/api/v1/billing/plans?lang=zh-CN', 'GET'],
    ['/api/v1/billing/credit-packs?lang=zh-CN', 'GET'],
    ['/api/v1/billing/prepaid-orders?limit=20', 'GET'],
    ['/api/v1/billing/prepaid-orders', 'POST'],
    ['/api/v1/auth/web/account/billing/plans', 'GET'],
  ])('forwards %s with credentials and JSON response intact', async (path, method) => {
    const payload = JSON.stringify({ code: 'OK', data: { items: [] } })
    const fetchMock = vi.fn().mockResolvedValue(new Response(payload, {
      headers: { 'Content-Type': 'application/json', 'Cache-Control': 'public' },
    }))
    vi.stubGlobal('fetch', fetchMock)
    const body = method === 'POST' ? JSON.stringify({ plan_code: 'pro' }) : undefined
    const request = new Request(`https://typeflux.app${path}`, {
      method, body,
      headers: { Authorization: 'Bearer test-page-token', 'Content-Type': 'application/json',
        'X-Typeflux-Credit-Version': '2', 'CF-Connecting-IP': '192.0.2.1' },
    })
    const response = await worker.fetch(request, {})
    const [forwarded, options] = fetchMock.mock.calls[0]
    expect(forwarded.url).toBe(`https://api.typeflux.app${path}`)
    expect(forwarded.method).toBe(method)
    expect(forwarded.headers.get('Authorization')).toBe('Bearer test-page-token')
    expect(forwarded.headers.get('X-Typeflux-Credit-Version')).toBe('2')
    expect(forwarded.headers.get('X-Real-IP')).toBe('192.0.2.1')
    if (body) expect(await forwarded.text()).toBe(body)
    expect(options).toEqual({ redirect: 'manual', cache: 'no-store' })
    expect(response.headers.get('Cache-Control')).toBe('no-store')
    expect(response.headers.get('Content-Type')).toBe('application/json')
    expect(await response.text()).toBe(payload)
  })
})

describe('public API and outbound deployment routing', () => {
  const locales = ['', '/zh-CN', '/zh-TW', '/ja', '/ko']
  it.each(locales.flatMap((locale) => [
    [`${locale}/go/github/repository`, '/go/github/repository', 'https://github.com/mylxsw/typeflux'],
    [`${locale}/go/github/releases`, '/go/github/releases', 'https://github.com/mylxsw/typeflux/releases'],
    [`${locale}/go/github/issues`, '/go/github/issues', 'https://github.com/mylxsw/typeflux/issues'],
    [`${locale}/d/macos/arm64/stable`, '/d/macos/arm64/stable', 'https://github.com/mylxsw/typeflux/releases/download/test/Typeflux.dmg'],
  ]))('preserves the redirect and attribution for %s', async (path, upstream, destination) => {
    const fetchMock = vi.fn().mockResolvedValue(new Response(null, {
      status: 302, headers: { Location: destination, 'X-Robots-Tag': 'noindex, nofollow' },
    }))
    vi.stubGlobal('fetch', fetchMock)
    const query = '?click_id=2d522f22-b36f-4f97-92da-5b942e9cc653&placement=homepage_closing'
    const assets = { fetch: vi.fn() }
    const response = await worker.fetch(new Request(`https://typeflux.app${path}${query}`), { ASSETS: assets })
    expect(fetchMock.mock.calls[0][0].url).toBe(`https://api.typeflux.app${upstream}${query}`)
    expect(fetchMock.mock.calls[0][1].redirect).toBe('manual')
    expect(response.status).toBe(302)
    expect(response.headers.get('Location')).toBe(destination)
    expect(response.headers.get('Cache-Control')).toBe('no-store')
    expect(assets.fetch).not.toHaveBeenCalled()
  })

  it.each(['/api/v1/app/releases/latest', '/api/v1/analytics/events/batch'])(
    'forwards public endpoint %s instead of returning homepage HTML', async (path) => {
      const fetchMock = vi.fn().mockResolvedValue(Response.json({ code: 'OK' }))
      vi.stubGlobal('fetch', fetchMock)
      const response = await worker.fetch(new Request(`https://typeflux.app${path}`), {})
      expect(fetchMock.mock.calls[0][0].url).toBe(`https://api.typeflux.app${path}`)
      expect(response.headers.get('Content-Type')).toContain('application/json')
    },
  )
})

describe('private sign-in routing', () => {
  it.each(['/login', '/zh-CN/login/complete', '/ko/auth'])('serves the protected auth shell at %s', async (path) => {
    const fetchAsset = vi.fn().mockResolvedValue(new Response('auth shell'))
    const response = await worker.fetch(new Request(`https://typeflux.app${path}?synthetic=1`), { ASSETS: { fetch: fetchAsset } })
    expect(fetchAsset.mock.calls[0][0].url).toBe('https://typeflux.app/auth')
    expect(response.status).toBe(200)
    expect(response.headers.get('X-Robots-Tag')).toBe('noindex, nofollow')
    expect(response.headers.get('Cache-Control')).toBe('no-store')
    expect(response.headers.get('Referrer-Policy')).toBe('no-referrer')
    expect(response.headers.get('Content-Security-Policy')).toContain("frame-ancestors 'none'")
  })

  it.each([
    ['/ja/login/complete/', '/ja/login/complete'],
    ['/zh-TW/auth.html', '/zh-TW/auth'],
  ])('redirects %s once with the original query', async (path, canonical) => {
    const query = '?synthetic=a%2Bb'
    const response = await worker.fetch(new Request(`https://typeflux.app${path}${query}`), {})
    expect(response.status).toBe(307)
    expect(response.headers.get('Location')).toBe(canonical + query)
    expect(response.headers.get('X-Robots-Tag')).toBe('noindex, nofollow')
  })

  it('returns a 404 for unknown sign-in subpaths', async () => {
    const response = await worker.fetch(new Request('https://typeflux.app/ja/login/complete/missing'), {
      ASSETS: { fetch: async () => new Response('missing', { status: 404 }) },
    })
    expect(response.status).toBe(404)
  })
})

describe('canonical transport and legal content', () => {
  it.each(['/', '/ja', '/pricing/', '/api/v1/billing/plans', '/login', '/blog', '/assets/main.js', '/ko/terms'])(
    'upgrades HTTP before any asset or API operation on %s', async path => {
      const query = '?one=a%2Bb&one=2'
      const response = await worker.fetch(new Request('http://typeflux.app' + path + query), {})
      expect(response.status).toBe(308)
      expect(response.headers.get('Location')).toBe('https://typeflux.app' + path + query)
    },
  )

  it.each(['/ja/privacy/', '/zh-CN/privacy.html', '/ko/terms', '/zh-TW/terms/index.html'])(
    'keeps legacy links usable for %s', async path => {
      const response = await worker.fetch(new Request('https://typeflux.app' + path + '?from=a%2Bb'), {})
      expect(response.status).toBe(308)
      expect(response.headers.get('Location')).toBe((path.includes('privacy') ? '/privacy' : '/terms') + '?from=a%2Bb')
    },
  )

  it('passes asset headers and body through unchanged', async () => {
    const request = new Request('https://typeflux.app/terms')
    const asset = new Response('English', { headers: { 'Content-Language': 'en' } })
    const fetch = vi.fn().mockResolvedValue(asset)
    expect(await worker.fetch(request, { ASSETS: { fetch } })).toBe(asset)
    expect(fetch).toHaveBeenCalledWith(request)
  })
})
