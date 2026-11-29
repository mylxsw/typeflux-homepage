import { getFaqItems, getSeoCopy, getTranslation } from '../i18n/index.jsx'
import { getCompareCopy } from '../components/compareCopy'
import { getContactCopy } from '../components/contactCopy'
import { getPricingCopy } from '../components/pricingCopy'
import { getHomeCopy } from '../components/home/homeCopy'
import { ENTRANCES, MORE_TOOLS, REPLACES } from '../components/home/homeModel'
import { LANG_CODES, localizedPath } from './localePath'
import { getLatestReleaseMeta } from './releaseMeta'
import { SITE_LOGO, SITE_ORIGIN, SOCIAL_IMAGE, SUPPORT_EMAIL } from './site'

const INNER_PAGE_META = {
  releases: { route: '/releases', type: 'CollectionPage', labelKey: 'footer.releases' },
  pricing: { route: '/pricing', type: 'WebPage', labelKey: 'nav.pricing' },
  compare: { route: '/compare', type: 'WebPage', labelKey: 'footer.compare' },
  contact: { route: '/contact', type: 'ContactPage', labelKey: 'footer.contact' },
  blog: { route: '/blog', type: 'CollectionPage', labelKey: 'nav.blog' },
  privacy: { route: '/privacy', type: 'WebPage', labelKey: 'footer.privacyPolicy' },
  terms: { route: '/terms', type: 'WebPage', labelKey: 'footer.terms' },
}

// buildStructuredData returns the JSON-LD @graph for public indexable pages,
// or null for private/noindex routes (billing, auth, account).
export function buildStructuredData(lang, page, article = null) {
  if (page === 'article' && article) {
    const blogUrl = `${SITE_ORIGIN}${localizedPath(lang, '/blog')}`
    const postUrl = `${SITE_ORIGIN}${localizedPath(lang, `/blog/${article.slug}`)}`
    return {
      '@context': 'https://schema.org',
      '@graph': [
        buildBlogPosting(lang, article),
        buildBreadcrumbList(lang, [
          { name: 'Typeflux', url: `${SITE_ORIGIN}${localizedPath(lang, '/')}` },
          { name: getTranslation(lang, 'nav.blog'), url: blogUrl },
          { name: article.title, url: postUrl },
        ]),
      ],
    }
  }

  if (INNER_PAGE_META[page]) {
    return buildInnerPageGraph(lang, page, INNER_PAGE_META[page])
  }

  if (page !== 'home') {
    return null
  }

  const copy = getSeoCopy(lang, 'home')
  const latestVersion = getLatestReleaseMeta()?.version?.replace(/^v/i, '')
  const homeUrl = `${SITE_ORIGIN}${localizedPath(lang, '/')}`
  const appId = `${SITE_ORIGIN}/#app`
  const pageId = `${homeUrl}#webpage`

  const graph = [
    {
      '@type': 'Organization',
      '@id': `${SITE_ORIGIN}/#organization`,
      name: 'Typeflux',
      url: SITE_ORIGIN,
      logo: SITE_LOGO,
      email: `mailto:${SUPPORT_EMAIL}`,
      contactPoint: {
        '@type': 'ContactPoint',
        contactType: 'customer support',
        email: SUPPORT_EMAIL,
        url: `${SITE_ORIGIN}${localizedPath(lang, '/contact')}`,
      },
      sameAs: [
        'https://github.com/mylxsw/typeflux',
        'https://x.com/mylxsw',
      ],
    },
    {
      '@type': 'WebSite',
      '@id': `${SITE_ORIGIN}/#website`,
      name: 'Typeflux',
      url: SITE_ORIGIN,
      inLanguage: LANG_CODES,
      publisher: { '@id': `${SITE_ORIGIN}/#organization` },
    },
    {
      '@type': 'WebPage',
      '@id': pageId,
      url: homeUrl,
      name: copy.title,
      description: copy.description,
      inLanguage: lang,
      isPartOf: { '@id': `${SITE_ORIGIN}/#website` },
      about: { '@id': appId },
      primaryImageOfPage: SOCIAL_IMAGE,
    },
    {
      '@type': 'SoftwareApplication',
      '@id': appId,
      name: 'Typeflux',
      url: homeUrl,
      description: copy.description,
      applicationCategory: 'UtilitiesApplication',
      applicationSubCategory: 'Productivity',
      ...(latestVersion ? { softwareVersion: latestVersion } : {}),
      operatingSystem: 'macOS 13 or later',
      softwareRequirements: 'macOS 13 or later, Apple silicon or Intel',
      keywords: buildKeywords(lang),
      inLanguage: lang,
      featureList: buildFeatureList(lang),
      isAccessibleForFree: true,
      license: 'https://www.gnu.org/licenses/agpl-3.0.html',
      image: SOCIAL_IMAGE,
      screenshot: SOCIAL_IMAGE,
      sameAs: ['https://github.com/mylxsw/typeflux'],
      downloadUrl: `${SITE_ORIGIN}${localizedPath(lang, '/releases')}`,
      offers: {
        '@type': 'Offer',
        price: '0',
        priceCurrency: 'USD',
      },
      publisher: { '@id': `${SITE_ORIGIN}/#organization` },
    },
  ]

  const faqItems = getFaqItems(lang)
  if (faqItems.length) {
    graph.push({
      '@type': 'FAQPage',
      '@id': `${homeUrl}#faq`,
      url: `${homeUrl}#faq`,
      inLanguage: lang,
      isPartOf: { '@id': pageId },
      about: { '@id': appId },
      mainEntity: faqItems.map((item) => ({
        '@type': 'Question',
        name: item.q,
        acceptedAnswer: {
          '@type': 'Answer',
          text: item.a,
        },
      })),
    })
  }

  return { '@context': 'https://schema.org', '@graph': graph }
}

function buildInnerPageGraph(lang, page, { route, type, labelKey }) {
  const homeUrl = `${SITE_ORIGIN}${localizedPath(lang, '/')}`
  const pageUrl = `${SITE_ORIGIN}${localizedPath(lang, route)}`
  const seoCopy = page === 'compare'
    ? getCompareCopy(lang)
    : page === 'pricing'
      ? { title: getPricingCopy(lang).seoTitle, description: getPricingCopy(lang).seoDescription }
      : page === 'contact'
        ? { title: getContactCopy(lang).seoTitle, description: getContactCopy(lang).seoDescription }
        : getSeoCopy(lang, page)
  const label = getTranslation(lang, labelKey)
  const breadcrumbId = `${pageUrl}#breadcrumb`

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': type,
        '@id': `${pageUrl}#webpage`,
        url: pageUrl,
        name: seoCopy.title,
        description: seoCopy.description,
        inLanguage: lang,
        isPartOf: { '@id': `${SITE_ORIGIN}/#website` },
        breadcrumb: { '@id': breadcrumbId },
      },
      buildBreadcrumbList(lang, [
        { name: 'Typeflux', url: homeUrl },
        { name: label, url: pageUrl },
      ], breadcrumbId),
    ],
  }
}

function buildBreadcrumbList(lang, items, id) {
  return {
    '@type': 'BreadcrumbList',
    ...(id ? { '@id': id } : {}),
    inLanguage: lang,
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: item.url,
    })),
  }
}

// Search terms for the app: the entry points and the categories it replaces.
export function buildKeywords(lang) {
  const copy = getHomeCopy(lang)
  return [
    ...ENTRANCES.map(({ id }) => copy.entrances.items[id].name),
    ...REPLACES.map((id) => copy.replaces.items[id]),
    'macOS',
  ].join(', ')
}

// The entry points and smaller tools, in the page language, as "Name: description".
export function buildFeatureList(lang) {
  const copy = getHomeCopy(lang)
  return [
    ...ENTRANCES.map(({ id }) => `${copy.entrances.items[id].name}: ${copy.entrances.items[id].desc}`),
    ...MORE_TOOLS.map(({ id }) => `${copy.more.items[id].name}: ${copy.more.items[id].desc}`),
  ]
}

function buildBlogPosting(lang, post) {
  const postUrl = `${SITE_ORIGIN}${localizedPath(lang, `/blog/${post.slug}`)}`

  return {
    '@type': 'BlogPosting',
    headline: post.title,
    description: post.description,
    datePublished: post.date,
    inLanguage: post.contentLanguage || lang,
    url: postUrl,
    mainEntityOfPage: postUrl,
    image: post.image || SOCIAL_IMAGE,
    author: { '@id': `${SITE_ORIGIN}/#organization` },
    publisher: {
      '@type': 'Organization',
      '@id': `${SITE_ORIGIN}/#organization`,
      name: 'Typeflux',
      url: SITE_ORIGIN,
      logo: SITE_LOGO,
    },
  }
}
