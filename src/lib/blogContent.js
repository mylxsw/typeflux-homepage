import { parseFrontmatter } from './frontmatter.js'
import { DEFAULT_LANG, LANG_CODES } from './localePath.js'

// Files use <slug>.md for English and <lang>/<slug>.md for translations.
export function collectBlogPosts(files) {
  const posts = new Map()
  for (const [path, raw] of Object.entries(files)) {
    const parts = path.replace(/^.*?content\/blog\//, '').split('/')
    const lang = parts.length === 1 ? DEFAULT_LANG : parts[0]
    const slug = parts.at(-1).slice(0, -3)
    if (parts.length > 2 || !parts.at(-1).endsWith('.md') || !slug || !LANG_CODES.includes(lang)) continue

    const { data, content } = parseFrontmatter(raw)
    if (!posts.has(slug)) posts.set(slug, new Map())
    const translations = posts.get(slug)
    // The root file takes precedence if an English file also exists under en/.
    if (parts.length === 1 || !translations.has(lang)) {
      translations.set(lang, {
        slug, lang,
        title: data.title?.trim(),
        description: data.description?.trim(),
        date: data.date?.trim(),
        image: data.image || '',
        languages: data.languages?.split(',').map((code) => code.trim()),
        content: content.trim(),
      })
    }
  }

  return Array.from(posts, ([slug, translations]) => {
    const declarations = Array.from(translations.values()).flatMap(({ languages }) => languages ? [languages] : [])
    const availableLanguages = LANG_CODES.filter((lang) => {
      const post = translations.get(lang)
      return post?.title && post.description && /^\d{4}-\d{2}-\d{2}$/.test(post.date) && post.content
        && declarations.every((codes) => codes.includes(lang))
    })
    const date = translations.get(availableLanguages[0])?.date
    return { slug, translations, availableLanguages, date }
  }).filter((post) => post.date).sort((a, b) => b.date.localeCompare(a.date))
}

export function publishedBlogLanguages(posts) {
  return LANG_CODES.filter((lang) => posts.some((post) => post.availableLanguages.includes(lang)))
}

export function alternateLanguages(availableLanguages) {
  const alternates = availableLanguages.map((lang) => [lang, lang])
  // Use the first published language when English is unavailable.
  if (availableLanguages.length) {
    const defaultLang = availableLanguages.includes(DEFAULT_LANG) ? DEFAULT_LANG : availableLanguages[0]
    alternates.push(['x-default', defaultLang])
  }
  return alternates
}
