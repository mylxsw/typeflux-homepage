import { cwd } from 'node:process'
import { existsSync, readdirSync, readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
import { parseFrontmatter } from './src/lib/frontmatter.js'
import { LANG_CODES } from './src/lib/localePath.js'

const BLOG_META_VIRTUAL_ID = 'virtual:blog-meta'
const RESOLVED_BLOG_META_ID = '\0virtual:blog-meta'
const RELEASE_META_VIRTUAL_ID = 'virtual:release-meta'
const RESOLVED_RELEASE_META_ID = '\0virtual:release-meta'
const SUPPORTED_POST_LANGS = new Set(LANG_CODES)

function collectBlogMeta(blogDir) {
  if (!existsSync(blogDir)) return {}

  const bySlug = new Map()
  const addFile = (filePath, folderLang) => {
    const fileName = filePath.split('/').at(-1) || ''
    if (!fileName.endsWith('.md')) return
    const slug = fileName.replace(/\.md$/i, '')
    if (!slug || !SUPPORTED_POST_LANGS.has(folderLang)) return
    const { data } = parseFrontmatter(readFileSync(filePath, 'utf8'))
    if (!bySlug.has(slug)) bySlug.set(slug, new Map())
    bySlug.get(slug).set(folderLang, { date: data.date || '', languages: data.languages || '' })
  }

  for (const entry of readdirSync(blogDir, { withFileTypes: true })) {
    const fullPath = resolve(blogDir, entry.name)
    if (entry.isFile()) {
      addFile(fullPath, 'en')
    } else if (entry.isDirectory() && SUPPORTED_POST_LANGS.has(entry.name)) {
      for (const child of readdirSync(fullPath, { withFileTypes: true })) {
        if (child.isFile()) addFile(resolve(fullPath, child.name), entry.name)
      }
    }
  }

  const postLanguages = {}
  for (const [slug, localized] of bySlug) {
    const base = localized.get('en')
    const first = base || localized.values().next().value
    if (!first?.date) continue
    const configuredLanguages = base?.languages
      ? base.languages.split(',').map((l) => l.trim()).filter((l) => SUPPORTED_POST_LANGS.has(l))
      : LANG_CODES
    postLanguages[slug] = base ? configuredLanguages : Array.from(localized.keys())
  }
  return postLanguages
}

const blogMetaPlugin = {
  name: 'blog-meta',
  resolveId(id) {
    if (id === BLOG_META_VIRTUAL_ID) return RESOLVED_BLOG_META_ID
    return null
  },
  load(id) {
    if (id !== RESOLVED_BLOG_META_ID) return null
    const postLanguages = collectBlogMeta(resolve(cwd(), 'src/content/blog'))
    return [
      `const postLanguages = ${JSON.stringify(postLanguages)}`,
      `export function hasPosts() { return Object.keys(postLanguages).length > 0 }`,
      `export function getPostLanguages(slug) { return postLanguages[slug] || [] }`,
    ].join('\n')
  },
}

function collectLatestReleaseMeta(releasesDir) {
  if (!existsSync(releasesDir)) return null

  const entries = []
  for (const entry of readdirSync(releasesDir, { withFileTypes: true })) {
    if (!entry.isFile()) continue
    const match = entry.name.match(/^(?<date>\d{4}-\d{2}-\d{2})-(?<version>v[^.]+\..+?)\.md$/i)
    if (!match?.groups) continue
    const { data } = parseFrontmatter(readFileSync(resolve(releasesDir, entry.name), 'utf8'))
    entries.push({
      fileName: entry.name,
      date: match.groups.date,
      version: match.groups.version,
      downloadUrlGlobal: data.downloadUrlGlobal || '',
      intelDownloadUrlGlobal: data.intelDownloadUrlGlobal || '',
    })
  }

  entries.sort((a, b) => b.date.localeCompare(a.date) || b.fileName.localeCompare(a.fileName))
  const latest = entries[0]
  if (!latest) return null
  return {
    version: latest.version,
    date: latest.date,
    downloadUrlGlobal: latest.downloadUrlGlobal,
    intelDownloadUrlGlobal: latest.intelDownloadUrlGlobal,
  }
}

const releaseMetaPlugin = {
  name: 'release-meta',
  resolveId(id) {
    if (id === RELEASE_META_VIRTUAL_ID) return RESOLVED_RELEASE_META_ID
    return null
  },
  load(id) {
    if (id !== RESOLVED_RELEASE_META_ID) return null
    const latest = collectLatestReleaseMeta(resolve(cwd(), 'src/content/releases'))
    return [
      `const latestReleaseMeta = ${JSON.stringify(latest)}`,
      `export function getLatestReleaseMeta() { return latestReleaseMeta }`,
    ].join('\n')
  },
}

const prerenderedRoutes = {
  name: 'preview-prerendered-routes',
  configurePreviewServer(server) {
    const outDir = resolve(server.config.root, server.config.build.outDir)
    server.middlewares.use((req, _res, next) => {
      if (req.method === 'GET' || req.method === 'HEAD') {
        const { pathname, search } = new URL(req.url, 'http://localhost')
        // Match directory indexes before Vite uses the SPA fallback for a
        // slashless URL. The browser keeps the requested path and query.
        if (pathname.startsWith('/') && !pathname.endsWith('/') &&
            existsSync(resolve(outDir, `.${pathname}`, 'index.html'))) {
          req.url = `${pathname}/index.html${search}`
        }
      }
      next()
    })
  },
}

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, cwd(), 'VITE_')
  const apiTarget = env.VITE_API_PROXY_TARGET || 'http://127.0.0.1:8080'

  return {
    plugins: [react(), blogMetaPlugin, releaseMetaPlugin, prerenderedRoutes],
    build: {
      manifest: true,
      rollupOptions: { input: { main: 'index.html', auth: 'auth.html' } },
    },
    server: {
      host: '127.0.0.1',
      port: 5174,
      strictPort: true,
      proxy: {
        '/api': { target: apiTarget, changeOrigin: true },
        '/d/': { target: apiTarget, changeOrigin: true },
        '/go/': { target: apiTarget, changeOrigin: true },
      },
    },
    test: { maxWorkers: 2 },
    oxc: { jsx: { runtime: 'automatic' } },
  }
})
