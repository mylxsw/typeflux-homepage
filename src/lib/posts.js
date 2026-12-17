import { collectBlogPosts, publishedBlogLanguages } from './blogContent.js'
import { DEFAULT_LANG } from './localePath.js'

const postFiles = import.meta.glob(['../content/blog/*.md', '../content/blog/*/*.md'], {
  eager: true,
  import: 'default',
  query: '?raw',
})

const posts = collectBlogPosts(postFiles)
export const blogLanguages = publishedBlogLanguages(posts)

function localize(post, lang) {
  if (!post.availableLanguages.includes(lang)) return null
  return {
    ...post.translations.get(lang),
    availableLanguages: post.availableLanguages,
    contentLanguage: lang,
  }
}

export function hasPosts() {
  return posts.length > 0
}

export function getAllPosts(lang = DEFAULT_LANG) {
  return posts.map((post) => localize(post, lang)).filter(Boolean)
}

export function getPost(slug, lang = DEFAULT_LANG) {
  const post = posts.find((entry) => entry.slug === slug)
  return post ? localize(post, lang) : null
}

export function getPostLanguages(slug) {
  return posts.find((post) => post.slug === slug)?.availableLanguages || []
}

export function getPostSlugs() {
  return posts.map((post) => post.slug)
}
