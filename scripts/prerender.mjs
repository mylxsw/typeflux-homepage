// Prerenders every public route in every language to static HTML.
// Runs after `vite build` (client) and `vite build --ssr` (server bundle):
//
//   vite build && vite build --ssr src/entry-server.jsx --outDir dist-ssr && node scripts/prerender.mjs
//
// Output: dist/<lang-prefix?>/<route>/index.html per page, plus dist/sitemap.xml.
// Cloudflare Workers static assets serve these files directly; the SPA
// fallback in _routes.json only kicks in for non-prerendered (billing) routes.

import { mkdir, readFile, rm, writeFile } from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

import { LANG_CODES, localizedPath } from '../src/lib/localePath.js'
import { buildSitemapXml } from './lib/sitemap.mjs'

const rootDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const distDir = path.join(rootDir, 'dist')

const { renderPage, getPublicRoutes, getRouteLanguages, SITE_ORIGIN } = await import(
  pathToFileURL(path.join(rootDir, 'dist-ssr', 'entry-server.js')).href
)

// Routes come from the SSR bundle because blog routes depend on the Markdown
// content globbed by Vite — plain Node cannot resolve import.meta.glob.
const routes = getPublicRoutes()

const template = await readFile(path.join(distDir, 'index.html'), 'utf8')
const manifestPath = path.join(distDir, '.vite', 'manifest.json')
const manifest = JSON.parse(await readFile(manifestPath, 'utf8'))

if (!template.includes('<!--app-html-->') || !template.includes('<!--seo-tags-->')) {
  throw new Error('dist/index.html is missing prerender placeholders — did index.html change?')
}

const ROUTE_ENTRY_CHUNKS = {
  '/': 'src/components/home/HomePage.jsx',
  '/privacy': 'src/components/PrivacyPolicyPage.jsx',
  '/releases': 'src/components/ReleasesPage.jsx',
  '/pricing': 'src/components/PricingPage.jsx',
  '/compare': 'src/components/ComparePage.jsx',
  '/contact': 'src/components/ContactPage.jsx',
  '/terms': 'src/components/TermsOfServicePage.jsx',
  '/blog': 'src/components/BlogIndexPage.jsx',
}

function getRouteAssetTags(route) {
  const entryKey = route.startsWith('/blog/')
    ? 'src/components/BlogPostPage.jsx'
    : (ROUTE_ENTRY_CHUNKS[route] || ROUTE_ENTRY_CHUNKS['/'])
  const cssFiles = new Set()
  const jsFiles = new Set()
  const seen = new Set()

  function visit(key) {
    if (!key || seen.has(key)) return
    seen.add(key)
    const entry = manifest[key]
    if (!entry) return
    if (entry.file) jsFiles.add(entry.file)
    for (const css of entry.css || []) cssFiles.add(css)
    for (const imp of entry.imports || []) visit(imp)
  }

  visit(entryKey)

  const tags = []
  for (const css of cssFiles) {
    const href = `/${css}`
    if (!template.includes(href)) {
      tags.push(`  <link rel="stylesheet" crossorigin href="${href}">`)
    }
  }
  for (const js of jsFiles) {
    const href = `/${js}`
    if (!template.includes(href)) {
      tags.push(`  <link rel="modulepreload" crossorigin href="${href}">`)
    }
  }
  return tags.join('\n')
}

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
}

let pageCount = 0

for (const route of routes) {
  const routeAssets = getRouteAssetTags(route)
  for (const lang of getRouteLanguages(route)) {
    const publicPath = localizedPath(lang, route)
    const { lang: renderedLang, html, title, headTags } = renderPage(publicPath)
    const page = template
      .replace('<html lang="en">', `<html lang="${renderedLang}">`)
      .replace(/<title>[^<]*<\/title>/, `<title>${escapeHtml(title)}</title>`)
      .replace('<!--seo-tags-->', headTags)
      .replace('</head>', routeAssets ? `${routeAssets}\n</head>` : '</head>')
      .replace('<!--app-html-->', html)

    const outFile = publicPath === '/'
      ? path.join(distDir, 'index.html')
      : path.join(distDir, ...publicPath.split('/').filter(Boolean), 'index.html')

    await mkdir(path.dirname(outFile), { recursive: true })
    await writeFile(outFile, page)
    pageCount++
  }
}

await rm(path.join(distDir, '.vite'), { recursive: true, force: true })
await writeFile(path.join(distDir, 'sitemap.xml'), buildSitemapXml(SITE_ORIGIN, routes, LANG_CODES, getRouteLanguages))

console.log(`Prerendered ${pageCount} pages across ${routes.length} routes + sitemap.xml`)
