// @vitest-environment jsdom
import React from 'react'
import { describe, expect, it } from 'vitest'
import { LANG_CODES, localizedPath } from './lib/localePath'
import { PUBLIC_ROUTES } from './lib/routes'
import { renderPage, getPublicRoutes, getRouteLanguages } from './entry-server'

globalThis.React = React

const combos = PUBLIC_ROUTES.flatMap((route) => getRouteLanguages(route).map((lang) => [lang, route]))

describe('prerender (renderPage)', () => {
  it.each(combos)('renders %s %s with localized markup and head tags', (lang, route) => {
    const path = localizedPath(lang, route)
    window.history.replaceState({}, '', path)

    const { lang: renderedLang, html, title, headTags } = renderPage(path)

    expect(renderedLang).toBe(lang)
    expect(html).toContain('Typeflux')
    expect(title).toContain('Typeflux')
    expect(headTags).toContain('rel="canonical"')
    expect(headTags).toContain(`hreflang="${lang}"`)
    expect(headTags).toContain('hreflang="x-default"')
  })

  it.each(['/privacy', '/terms'])('publishes the English legal original only at %s', (route) => {
    expect(getRouteLanguages(route)).toEqual(['en'])
    window.history.replaceState({}, '', route)
    const { html, headTags } = renderPage(route)
    expect(html).toMatch(/<main[^>]*lang="en"/)
    expect(headTags).not.toMatch(/hreflang="(?:zh-CN|zh-TW|ja|ko)"/)
    expect(html).not.toMatch(/href="\/(?:zh-CN|zh-TW|ja|ko)\/(?:privacy|terms)"/)
  })

  it('renders localized body copy, not just the shell', () => {
    window.history.replaceState({}, '', '/zh-CN/')
    const { html } = renderPage('/zh-CN/')
    expect(html).toContain('免费下载')

    window.history.replaceState({}, '', '/ja/')
    const { html: jaHtml } = renderPage('/ja/')
    expect(jaHtml).toContain('無料ダウンロード')
  })

  it('renders release content on the releases route', () => {
    window.history.replaceState({}, '', '/zh-CN/releases')
    const { html } = renderPage('/zh-CN/releases')
    expect(html).toContain('v1.0.1')
    expect(html).toContain('v1.0.0')
    expect(html).toContain('Typeflux-full-apple-silicon.dmg')
    expect(html).toContain('v0.4.0')
    expect(html).toContain('v0.3.0')
  })

  it('embeds JSON-LD structured data and the visible FAQ on the home page', () => {
    window.history.replaceState({}, '', '/zh-CN/')
    const { html, headTags } = renderPage('/zh-CN/')

    expect(headTags).toContain('application/ld+json')
    expect(headTags).toContain('SoftwareApplication')
    expect(headTags).toContain('FAQPage')
    expect(headTags).not.toContain('</script><script>')

    // FAQ answers must be visible on the page, not only in the JSON-LD.
    expect(html).toContain('常见问题')
    expect(html).toContain('Typeflux 是免费的吗？')
  })

  it('embeds BreadcrumbList structured data on public inner pages', () => {
    window.history.replaceState({}, '', '/privacy')
    const { headTags } = renderPage('/privacy')
    expect(headTags).toContain('application/ld+json')
    expect(headTags).toContain('BreadcrumbList')
    expect(headTags).toContain('WebPage')
  })

  it('prerenders the blog index and blog posts with article metadata', () => {
    window.history.replaceState({}, '', '/blog')
    const index = renderPage('/blog')
    expect(index.title).toContain('Blog')
    expect(index.html).toContain('local-models-offline-voice-typing')

    window.history.replaceState({}, '', '/zh-CN/blog/local-models-offline-voice-typing')
    const post = renderPage('/zh-CN/blog/local-models-offline-voice-typing')
    expect(post.title).toContain('离线语音输入')
    expect(post.headTags).toContain('content="article"')
    expect(post.headTags).toContain('BlogPosting')
    expect(post.headTags).toContain('hreflang="en"')
    expect(post.html).toContain('离线')
  })

  it('lists blog routes in the public route set when posts exist', () => {
    expect(getPublicRoutes()).toContain('/blog')
    expect(getPublicRoutes()).toContain('/blog/local-models-offline-voice-typing')
    expect(getRouteLanguages('/blog/ai-full-ui-refactor-rollback')).toEqual(['en', 'zh-CN'])
  })

  it('only publishes blog indexes in languages with at least one article', () => {
    const published = new Set(getPublicRoutes().filter((route) => route.startsWith('/blog/')).flatMap(getRouteLanguages))
    expect(getRouteLanguages('/blog')).toEqual(LANG_CODES.filter((lang) => published.has(lang)))
    expect(getRouteLanguages('/blog/local-models-offline-voice-typing/extra')).toEqual([])
  })

  it('renders the Chinese article with its own cover and language metadata', () => {
    const path = '/zh-CN/blog/ai-full-ui-refactor-rollback'
    window.history.replaceState({}, '', path)
    const { html, headTags } = renderPage(path)
    expect(html).toContain('1023.32')
    expect(html).toContain('16-a2376562-7616-4f39-8ff3-fc8d7da42a11.png')
    expect(headTags).toContain('hreflang="zh-CN"')
    expect(headTags).toContain('hreflang="en"')
    expect(headTags).toContain('inLanguage')
  })

  it('renders the English article at the default blog URL', () => {
    const path = '/blog/ai-full-ui-refactor-rollback'
    window.history.replaceState({}, '', path)
    const { html, headTags, title } = renderPage(path)
    expect(title).toContain('AI UI Refactor')
    expect(html).toContain('nominal token costs')
    expect(headTags).toContain('hreflang="zh-CN"')
    expect(headTags).toContain('"inLanguage":"en"')
  })
})
