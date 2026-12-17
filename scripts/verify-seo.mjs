import { readFile } from 'node:fs/promises'
import { join } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'
import { parseArgs } from 'node:util'
import { JSDOM } from 'jsdom'
import { request as httpRequest } from 'undici'
import { publishedBlogLanguages } from '../src/lib/blogContent.js'
import { DEFAULT_LANG, LANG_CODES, localizedPath } from '../src/lib/localePath.js'
import { LOGIN_ROUTES, PRIVATE_APP_ROUTES, PUBLIC_ROUTES } from '../src/lib/routes.js'
import { SITE_ORIGIN } from '../src/lib/site.js'
import { checkRobots, checkRobotsTransport } from './lib/robots.mjs'
import { responseHeaders } from './lib/response-headers.mjs'
import { readBlogPosts } from './lib/blog-files.mjs'

const dist = fileURLToPath(new URL('../dist/', import.meta.url))
const blog = fileURLToPath(new URL('../src/content/blog/', import.meta.url))
const sitemapNS = 'http://www.sitemaps.org/schemas/sitemap/0.9'
const xhtmlNS = 'http://www.w3.org/1999/xhtml'
const legalTitles = new Map([
  ['/privacy', 'Privacy Policy for Typeflux'],
  ['/terms', 'Terms of Service for Typeflux'],
])
const legacyQuery = '?seo_check=1&value=a%2Bb'
export const BILLING_API_PROBE = '/api/v1/billing/plans'
export const MOCK_BILLING_CODE = 'SEO_CHECK_UNAUTHORIZED'
export const OUTBOUND_PROBES = new Map([
  ['/go/github/repository', 'https://github.com/mylxsw/typeflux'],
  ['/d/macos/arm64/stable', 'https://github.com/mylxsw/typeflux/releases/download/seo-test/Typeflux.dmg'],
])

function check(condition, message) {
  if (!condition) throw new Error(message)
}

function expectedPages(posts) {
  const groups = PUBLIC_ROUTES.map((route) => ({ route, languages: legalTitles.has(route) ? [DEFAULT_LANG] : LANG_CODES }))
  if (posts.length) groups.push({ route: '/blog', languages: publishedBlogLanguages(posts) })
  for (const post of posts) {
    groups.push({ route: `/blog/${post.slug}`, languages: post.availableLanguages, post })
  }
  return groups.flatMap(({ route, languages, post }) => {
    const alternates = new Map(languages.map((lang) => [lang, SITE_ORIGIN + localizedPath(lang, route)]))
    alternates.set('x-default', alternates.get(DEFAULT_LANG) || alternates.get(languages[0]))
    return languages.map((lang) => ({
      route,
      lang,
      path: localizedPath(lang, route),
      title: post?.translations.get(lang).title,
      alternates,
    }))
  })
}

function checkAlternates(nodes, expected, label) {
  const seen = new Set()
  for (const node of nodes) {
    const lang = node.getAttribute('hreflang')
    check(!seen.has(lang) && expected.has(lang) && node.getAttribute('href') === expected.get(lang)
      && node.getAttribute('rel') === 'alternate', `${label} has an invalid or duplicate hreflang`)
    seen.add(lang)
  }
  check(seen.size === expected.size, `${label} is missing hreflang entries`)
}

function checkSitemap(document, pages) {
  const root = document.documentElement
  check(root.localName === 'urlset' && root.namespaceURI === sitemapNS && !document.doctype,
    'sitemap.xml is not a valid sitemap urlset')
  const expected = new Map(pages.map((page) => [SITE_ORIGIN + page.path, page]))
  for (const entry of root.children) {
    check(entry.localName === 'url' && entry.namespaceURI === sitemapNS, 'sitemap.xml has an invalid entry')
    const locations = entry.getElementsByTagNameNS(sitemapNS, 'loc')
    check(locations.length === 1 && locations[0].parentElement === entry && !locations[0].children.length,
      'sitemap entry must contain exactly one loc')
    const url = locations[0].textContent.trim()
    const page = expected.get(url)
    check(page, 'sitemap.xml has a duplicate or unexpected URL')
    const alternates = Array.from(entry.children).filter((node) => node !== locations[0])
    check(alternates.every((node) => node.namespaceURI === xhtmlNS && node.localName === 'link'),
      `Sitemap ${page.path} has an unexpected XML element`)
    checkAlternates(alternates, page.alternates, `Sitemap ${page.path}`)
    expected.delete(url)
  }
  check(expected.size === 0, `sitemap.xml is missing ${expected.size} expected URLs`)
}

function contentText(element) {
  const copy = element.cloneNode(true)
  copy.querySelectorAll('script, style, noscript').forEach((node) => node.remove())
  return copy.textContent.replace(/\s+/g, ' ').trim()
}

function hasRobotsDirectives(value) {
  const directives = new Set((value || '').toLowerCase().split(/[\s,]+/))
  return directives.has('noindex') && directives.has('nofollow')
}

export async function verifySEO(origin = SITE_ORIGIN, { mockOutbound = false } = {}) {
  const target = new URL(origin)
  check(['http:', 'https:'].includes(target.protocol) && target.pathname === '/' && !target.search
    && !target.hash && !target.username && !target.password, '--origin must be an HTTP(S) origin')

  const { window } = new JSDOM()
  const parser = new window.DOMParser()
  const parseHTML = (text) => parser.parseFromString(text, 'text/html')
  const errors = []
  let requests = 0

  async function request(path, status, type, base = target.origin) {
    requests++
    const response = await httpRequest(base + path, {
      maxRedirections: 0,
      signal: AbortSignal.timeout(15_000),
      headers: {
        Accept: type || 'text/html, */*',
        'Accept-Encoding': 'identity',
        'Sec-Fetch-Mode': !type || type === 'text/html' ? 'navigate' : 'cors',
      },
    })
    const body = await response.body.text()
    const headers = responseHeaders(response.headers)
    check([status].flat().includes(response.statusCode), `expected HTTP ${status}, received ${response.statusCode}`)
    check(!type || (headers.get('Content-Type') || '').includes(type), `expected Content-Type matching ${type}`)
    return { status: response.statusCode, headers, body }
  }

  const tasks = []
  function probe(label, run) {
    tasks.push(async () => {
      try {
        await run()
      } catch (error) {
        errors.push(`${label}: ${error.message}`)
      }
    })
  }

  function redirect(from, to, status = 307) {
    probe(from, async () => {
      const { headers } = await request(from, status)
      const location = headers.get('Location')
      check(location && new URL(location, target).href === new URL(to, target).href,
        'redirect must point directly to the expected URL with its query intact')
    })
  }

  try {
    const posts = readBlogPosts(blog)
    const pages = expectedPages(posts)
    const blogLanguages = publishedBlogLanguages(posts)
    const missing = LANG_CODES.flatMap((lang) => posts
      .filter((post) => !post.availableLanguages.includes(lang))
      .map((post) => localizedPath(lang, `/blog/${post.slug}`)))
    const privatePaths = LANG_CODES.flatMap((lang) => [...LOGIN_ROUTES, ...PRIVATE_APP_ROUTES]
      .map((route) => ({ path: localizedPath(lang, route), login: LOGIN_ROUTES.includes(route) })))

    probe('/robots.txt', async () => {
      const { body } = await request('/robots.txt', 200, 'text/plain')
      checkRobots(body, SITE_ORIGIN)
      if (target.origin === SITE_ORIGIN) {
        const path = '/robots.txt' + legacyQuery
        const plain = await request(path, [308, 200], undefined, 'http://' + target.host)
        checkRobotsTransport(plain, SITE_ORIGIN + path, body)
        if (plain.status === 200) console.warn('HTTP robots.txt serves the managed Cloudflare policy only (200)')
      }
    })
    probe('/sitemap.xml', async () => {
      const { body } = await request('/sitemap.xml', 200, 'xml')
      checkSitemap(parser.parseFromString(body, 'application/xml'), pages)
    })

    // Use a real plain HTTP connection. A browser can upgrade the URL before
    // the server receives it, masking the absence of a redirect at the edge.
    if (target.origin === SITE_ORIGIN) {
      const plain = new URL(SITE_ORIGIN)
      plain.protocol = 'http:'
      for (const path of [...pages.map(page => page.path), '/pricing/', '/sitemap.xml']) {
        probe('HTTP ' + path, async () => {
          const { headers } = await request(path + legacyQuery, 308, undefined, plain.origin)
          check(headers.get('Location') === SITE_ORIGIN + path + legacyQuery, 'HTTPS upgrade changed the URL')
        })
      }
    }
    for (const route of legalTitles.keys()) {
      for (const lang of LANG_CODES.filter(code => code !== DEFAULT_LANG)) {
        for (const suffix of ['', '/']) redirect('/' + lang + route + suffix + legacyQuery, route + legacyQuery, 308)
      }
    }

    const bodies = new Map()
    for (const page of pages) {
      probe(page.path, async () => {
        const { headers, body } = await request(page.path, 200, 'text/html')
        const html = parseHTML(body)
        check(html.documentElement.lang === page.lang, `expected html lang=${page.lang}`)
        check(!/\b(?:noindex|none)\b/i.test(headers.get('X-Robots-Tag') || '')
          && !Array.from(html.head.querySelectorAll('meta[name]')).some((node) =>
            /^(robots|googlebot|bingbot)$/i.test(node.name) && /\b(?:noindex|none)\b/i.test(node.content)),
        'public page is marked noindex')
        const canonicals = html.querySelectorAll('link[rel~="canonical" i]')
        check(canonicals.length === 1 && html.head.contains(canonicals[0])
          && canonicals[0].getAttribute('href') === SITE_ORIGIN + page.path,
          'expected exactly one self-referencing canonical')
        checkAlternates(html.head.querySelectorAll('link[hreflang]'), page.alternates, 'HTML')

        const file = join(dist, page.path, 'index.html')
        const expected = parseHTML(await readFile(file, 'utf8').catch(() => {
          throw new Error('missing expected HTML in dist; use the build being verified')
        }))
        const main = html.querySelector('#root main')
        check(main && main.querySelector('h1') && contentText(main).length > 40, 'missing prerendered main content')
        check((main.lang || html.documentElement.lang) === page.lang, 'main language differs from page language')
        const text = contentText(main)
        const byText = bodies.get(page.route) || new Map()
        check(!byText.has(text), 'duplicate main content across languages: ' + byText.get(text))
        byText.set(text, page.lang)
        bodies.set(page.route, byText)
        if (legalTitles.has(page.route)) {
          check(main.lang === 'en' && main.querySelector('h1').textContent === legalTitles.get(page.route),
            'expected the English legal document')
        }
        check(html.title === expected.title && text === contentText(expected.querySelector('#root main')),
          'prerendered title or body differs from the expected localized build')

        const blogPath = localizedPath(page.lang, '/blog')
        const navLinks = Array.from(html.querySelectorAll('header a[href], footer a[href]'))
        check(navLinks.some((link) => link.getAttribute('href') === blogPath) === blogLanguages.includes(page.lang),
          'blog navigation availability differs from the published blog indexes')
        check(!navLinks.some(link => /^\/(zh-CN|zh-TW|ja|ko)\/(privacy|terms)\/?$/.test(link.getAttribute('href'))),
          'navigation links to an unpublished legal translation')
        if (page.title || page.route === '/blog' || legalTitles.has(page.route)) {
          const expectedOptions = new Map([...page.alternates].filter(([code]) => code !== 'x-default'))
          const seen = new Set()
          for (const option of html.querySelectorAll('a[hreflang]')) {
            const code = option.getAttribute('hreflang')
            check(expectedOptions.get(code) === SITE_ORIGIN + option.getAttribute('href'),
              'language switcher links to an unpublished translation')
            seen.add(code)
          }
          check(seen.size === expectedOptions.size, 'language switcher is missing published translations')
        }

        if (page.title) {
          check(html.querySelector('article h1')?.textContent === page.title && html.querySelector('article p'),
            'missing localized Markdown article')
        }
        if (page.route === '/blog') {
          const links = new Set(Array.from(main.querySelectorAll('a[href]'), (link) => link.getAttribute('href')))
          const published = pages.filter((entry) => entry.lang === page.lang && entry.title)
          check(links.size === published.length && published.every((entry) => links.has(entry.path)),
            'blog index links differ from the published articles')
        }
      })
      if (page.path !== '/') redirect(`${page.path}/${legacyQuery}`, `${page.path}${legacyQuery}`)
    }

    redirect(`/index.html${legacyQuery}`, `/${legacyQuery}`)
    redirect(`/pricing.html${legacyQuery}`, `/pricing${legacyQuery}`)
    redirect(`/zh-CN/pricing/index.html${legacyQuery}`, `/zh-CN/pricing${legacyQuery}`)

    for (const { path, login } of privatePaths) {
      probe(path, async () => {
        const { headers, body } = await request(path, 200, 'text/html')
        const html = parseHTML(body)
        check(hasRobotsDirectives(headers.get('X-Robots-Tag')), 'missing X-Robots-Tag: noindex, nofollow')
        check(headers.get('Cache-Control')?.includes('no-store')
          && headers.get('Referrer-Policy') === 'no-referrer', 'missing private cache or referrer policy')
        check(!login || headers.has('Content-Security-Policy'), 'missing auth CSP')
        const root = html.querySelector('#root')
        check(root && !root.children.length && !root.textContent.trim()
          && !html.head.querySelector('link[rel~="canonical" i]')
          && html.querySelector('script[type="module"][src^="/assets/main-"]'),
        'expected a dedicated client entry without public content or canonical')
      })
      redirect(`${path}/${legacyQuery}`, `${path}${legacyQuery}`)
    }

    for (const lang of LANG_CODES) {
      redirect(`${localizedPath(lang, '/auth.html')}${legacyQuery}`, `${localizedPath(lang, '/auth')}${legacyQuery}`)
    }

    const unknown = ['/_seo_missing', '/ja/account/_seo_missing', '/login/_seo_missing', '/blog/_seo_missing']
    unknown.push(...LANG_CODES.filter((lang) => !blogLanguages.includes(lang)).map((lang) => localizedPath(lang, '/blog')))
    if (posts.length) unknown.push(`/blog/${posts[0].slug}/_seo_missing`)
    for (const path of [...unknown, ...missing]) {
      for (const variant of [path, `${path}/`]) {
        probe(variant, async () => {
          const { body } = await request(variant, 404)
          const html = parseHTML(body)
          check(!html.querySelector('#root main, link[rel~="canonical" i]'), '404 contains public page content')
        })
      }
    }

    const checkBillingAPI = async () => {
      const { body } = await request(BILLING_API_PROBE, 401, 'application/json')
      const json = JSON.parse(body)
      check(json && typeof json === 'object' && !Array.isArray(json), 'expected a JSON billing error')
      check(!mockOutbound || json.code === MOCK_BILLING_CODE, 'local outbound interception is inactive')
    }
    // Verify interception on a read-only API request before any tracked redirects.
    if (mockOutbound) await checkBillingAPI()
    else probe(BILLING_API_PROBE, checkBillingAPI)
    probe('/favicon.png', () => request('/favicon.png', 200, 'image/png'))
    probe('/fonts/fonts.css', () => request('/fonts/fonts.css', 200, 'text/css'))
    probe('/auth/theme.js', () => request('/auth/theme.js', 200, 'javascript'))
    probe('bundled client assets', async () => {
      const html = parseHTML(await readFile(join(dist, 'index.html'), 'utf8'))
      const script = html.querySelector('script[type="module"][src^="/assets/main-"]')?.getAttribute('src')
      const css = html.querySelector('link[rel="stylesheet"][href^="/assets/"]')?.getAttribute('href')
      check(script && css, 'build is missing bundled client assets')
      await request(script, 200, 'javascript')
      await request(css, 200, 'text/css')
    })

    // These endpoints record clicks upstream. Exercise them using local mocks.
    if (mockOutbound) {
      for (const lang of LANG_CODES) {
        for (const [path, location] of OUTBOUND_PROBES) {
          redirect(localizedPath(lang, path) + legacyQuery, location, 302)
        }
      }
    }

    await Promise.all(Array.from({ length: 8 }, async () => {
      while (tasks.length) await tasks.shift()()
    }))
    if (errors.length) throw new Error(errors.sort().join('\n'))
    console.log(`SEO verified at ${target.origin}: ${pages.length} sitemap URLs, ${privatePaths.length} private pages, ${missing.length} missing translations, ${requests} HTTP requests`)
  } finally {
    window.close()
  }
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  try {
    const { values } = parseArgs({ options: { origin: { type: 'string', default: SITE_ORIGIN } } })
    await verifySEO(values.origin)
  } catch (error) {
    console.error(error.message)
    process.exitCode = 1
  }
}
