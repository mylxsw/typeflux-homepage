import { describe, expect, it } from 'vitest'
import { LANG_CODES } from '../../src/lib/localePath.js'
import { buildSitemapXml, SITEMAP_ROUTES } from './sitemap.mjs'

describe('buildSitemapXml', () => {
  const xml = buildSitemapXml('https://typeflux.app')

  it('publishes only original legal documents and every translated static page', () => {
    const locCount = (xml.match(/<loc>/g) || []).length
    expect(locCount).toBe((SITEMAP_ROUTES.length - 2) * LANG_CODES.length + 2)

    expect(xml).toContain('<loc>https://typeflux.app/</loc>')
    expect(xml).toContain('<loc>https://typeflux.app/zh-CN/releases</loc>')
    for (const route of ['/privacy', '/terms']) {
      expect(xml).toContain(`<loc>https://typeflux.app${route}</loc>`)
      for (const code of LANG_CODES.slice(1)) expect(xml).not.toContain(`/${code}${route}`)
    }
  })

  it('adds hreflang alternates and x-default for every URL', () => {
    const firstUrl = xml.split('<url>')[1].split('</url>')[0]
    for (const code of LANG_CODES) {
      expect(firstUrl).toContain(`hreflang="${code}"`)
    }
    expect(firstUrl).toContain('hreflang="x-default"')
  })

  it('is a well-formed sitemap document', () => {
    expect(xml.startsWith('<?xml version="1.0" encoding="UTF-8"?>')).toBe(true)
    expect(xml).toContain('xmlns:xhtml="http://www.w3.org/1999/xhtml"')
    expect(xml.trim().endsWith('</urlset>')).toBe(true)
  })

  it('never lists billing routes', () => {
    expect(xml).not.toContain('billing')
    expect(xml).not.toContain('/settings/')
  })

  it('lists a Chinese-only route only in Chinese', () => {
    const route = '/blog/ai-full-ui-refactor-rollback'
    const result = buildSitemapXml('https://typeflux.app', [route], LANG_CODES, () => ['zh-CN'])
    expect(result).toContain('<loc>https://typeflux.app/zh-CN/blog/ai-full-ui-refactor-rollback</loc>')
    expect(result).not.toContain('hreflang="en"')
    expect(result).toContain('hreflang="x-default" href="https://typeflux.app/zh-CN/blog/ai-full-ui-refactor-rollback"')
  })
})
