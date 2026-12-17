import { DEFAULT_LANG, isLegalRoute, localizedPath, staticLanguages } from './localePath'
import { SITE_ORIGIN, SOCIAL_IMAGE } from './site'
import { buildStructuredData } from './structuredData'
import { blogLanguages, getPost } from './posts'
import { alternateLanguages } from './blogContent.js'
import { getCompareCopy } from '../components/compareCopy'
import { getContactCopy } from '../components/contactCopy'
import { getPricingCopy } from '../components/pricingCopy'
import { getSeoCopy } from '../i18n/index.jsx'
import { isAuthRoute } from './authNavigation'
import { authText } from '../components/auth/authCopy'
import { accountText } from '../components/account/accountCopy'

export { SITE_ORIGIN, SOCIAL_IMAGE }

// Pages that should never appear in search results.
export const NOINDEX_PAGES = new Set(['billing', 'auth', 'account'])

const STATIC_ROUTE_PAGES = {
  '/': 'home',
  '/releases': 'releases',
  '/privacy': 'privacy',
  '/terms': 'terms',
}

// resolvePageSeo maps a language-neutral route to its SEO copy. Blog posts
// take title/description from the Markdown frontmatter; everything else uses
// the i18n `seo` table. Unknown routes fall back to the home copy.
export function resolvePageSeo(lang, route) {
  if (isAuthRoute(route)) return { page: 'auth', title: authText(lang, 'entryTitle'), description: authText(lang, 'directSub') }
  if (route === '/pricing') {
    const { seoTitle: title, seoDescription: description } = getPricingCopy(lang)
    return { page: 'pricing', title, description }
  }
  if (route === '/compare') {
    const { title, description } = getCompareCopy(lang)
    return { page: 'compare', title, description }
  }
  if (route === '/contact') {
    const { seoTitle: title, seoDescription: description } = getContactCopy(lang)
    return { page: 'contact', title, description }
  }
  const staticPage = STATIC_ROUTE_PAGES[route]
  if (staticPage) {
    return { page: staticPage, ...getSeoCopy(isLegalRoute(route) ? DEFAULT_LANG : lang, staticPage) }
  }

  if (route === '/blog') {
    return { page: 'blog', ...getSeoCopy(lang, 'blog') }
  }

  if (route.startsWith('/blog/')) {
    const post = getPost(route.slice('/blog/'.length), lang)
    if (post) {
      return {
        page: 'article',
        title: `${post.title} — Typeflux Blog`,
        description: post.description,
        ogType: 'article',
        article: post,
      }
    }
    return { page: 'blog', ...getSeoCopy(lang, 'blog') }
  }

  if (route === '/account' || route.startsWith('/account/')) {
    return { page: 'account', title: accountText(lang, 'seoTitle'), description: accountText(lang, 'seoDescription') }
  }

  if (route.startsWith('/billing') || route.startsWith('/settings')) {
    return { page: 'billing', ...getSeoCopy(lang, 'billing') }
  }

  return { page: 'home', ...getSeoCopy(lang, 'home') }
}

// buildSeoTags computes the full <head> tag set for one page in one language:
// title, description, canonical, hreflang alternates, Open Graph and Twitter
// cards, plus JSON-LD structured data. The same data feeds the client-side
// <Seo> component and the build-time prerenderer, so both stay in sync.
export function buildSeoTags(lang, route, page, { noindex = NOINDEX_PAGES.has(page), title, description, ogType = 'website', article = null } = {}) {
  if (isLegalRoute(route)) lang = DEFAULT_LANG
  const copy = page === 'auth' ? { title: authText(lang, 'entryTitle'), description: authText(lang, 'directSub') } : getSeoCopy(lang, page)
  const resolvedTitle = title || copy.title
  const resolvedDescription = description || copy.description
  const canonicalUrl = `${SITE_ORIGIN}${localizedPath(lang, route)}`
  const tags = [
    { tag: 'meta', attrs: { name: 'description', content: resolvedDescription } },
    { tag: 'link', attrs: { rel: 'canonical', href: canonicalUrl } },
  ]

  if (noindex) {
    tags.push({ tag: 'meta', attrs: { name: 'robots', content: 'noindex, nofollow' } })
  }
  if (page === 'auth') tags.push({ tag: 'meta', attrs: { name: 'referrer', content: 'no-referrer' } })

  const availableLanguages = article?.availableLanguages || (route === '/blog' ? blogLanguages : staticLanguages(route))
  for (const [hreflang, code] of alternateLanguages(availableLanguages)) {
    tags.push({
      tag: 'link',
      attrs: { rel: 'alternate', hreflang, href: `${SITE_ORIGIN}${localizedPath(code, route)}` },
    })
  }

  const socialImage = article?.image || SOCIAL_IMAGE

  tags.push(
    { tag: 'meta', attrs: { property: 'og:type', content: ogType } },
    { tag: 'meta', attrs: { property: 'og:url', content: canonicalUrl } },
    { tag: 'meta', attrs: { property: 'og:title', content: resolvedTitle } },
    { tag: 'meta', attrs: { property: 'og:description', content: resolvedDescription } },
    { tag: 'meta', attrs: { property: 'og:image', content: socialImage } },
    ...(article?.image ? [] : [
      { tag: 'meta', attrs: { property: 'og:image:width', content: '1200' } },
      { tag: 'meta', attrs: { property: 'og:image:height', content: '630' } },
      { tag: 'meta', attrs: { property: 'og:image:alt', content: resolvedTitle } },
    ]),
    { tag: 'meta', attrs: { property: 'og:site_name', content: 'Typeflux' } },
    { tag: 'meta', attrs: { property: 'og:locale', content: lang.replace('-', '_') } },
    { tag: 'meta', attrs: { name: 'twitter:card', content: 'summary_large_image' } },
    { tag: 'meta', attrs: { name: 'twitter:title', content: resolvedTitle } },
    { tag: 'meta', attrs: { name: 'twitter:description', content: resolvedDescription } },
    { tag: 'meta', attrs: { name: 'twitter:image', content: socialImage } },
    { tag: 'meta', attrs: { name: 'twitter:site', content: '@mylxsw' } },
  )

  const jsonLd = buildStructuredData(lang, page, article)
  if (jsonLd) {
    tags.push({ tag: 'script', attrs: { type: 'application/ld+json' }, json: jsonLd })
  }

  return { title: resolvedTitle, tags }
}

// buildRouteSeoTags is the one-call variant used by both the client <Seo>
// component and the prerenderer: give it a route, it resolves everything.
export function buildRouteSeoTags(lang, route) {
  const resolved = resolvePageSeo(lang, route)
  return buildSeoTags(lang, route, resolved.page, {
    title: resolved.title,
    description: resolved.description,
    ogType: resolved.ogType,
    article: resolved.article,
  })
}

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
}

// serializeJsonLd keeps the JSON valid inside HTML: "<" is escaped so a
// literal "</script>" in any string can never terminate the tag early.
export function serializeJsonLd(data) {
  return JSON.stringify(data).replace(/</g, '\\u003c')
}

// renderSeoTagsHtml serializes the tag set for the prerenderer. The <title> is
// handled separately by replacing the template's existing <title> element.
// Each tag carries data-seo-managed so the client-side <Seo> component can
// replace the static copies on hydration instead of duplicating them.
export function renderSeoTagsHtml(lang, route, page, options) {
  const { tags } = buildSeoTags(lang, route, page, options)

  return tags
    .map(({ tag, attrs, json }) => {
      const attrString = Object.entries(attrs)
        .map(([key, value]) => `${key}="${escapeHtml(value)}"`)
        .join(' ')

      if (tag === 'script') {
        return `  <script ${attrString} data-seo-managed="">${serializeJsonLd(json)}</script>`
      }

      return `  <${tag} ${attrString} data-seo-managed="" />`
    })
    .join('\n')
}

// renderRouteSeoTagsHtml resolves and serializes in one step.
export function renderRouteSeoTagsHtml(lang, route) {
  const resolved = resolvePageSeo(lang, route)
  return {
    title: resolved.title,
    headTags: renderSeoTagsHtml(lang, route, resolved.page, {
      title: resolved.title,
      description: resolved.description,
      ogType: resolved.ogType,
      article: resolved.article,
    }),
  }
}

export function seoTitle(lang, page) {
  return getSeoCopy(lang, page).title
}
