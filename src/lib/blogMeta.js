import { blogLanguages, getPostLanguages } from 'virtual:blog-meta'
import { staticLanguages } from './localePath.js'

export { blogLanguages, getPostLanguages }

export function getRouteLanguages(route) {
  if (route === '/blog') return blogLanguages
  if (route.startsWith('/blog/')) return getPostLanguages(route.slice('/blog/'.length))
  return staticLanguages(route)
}
