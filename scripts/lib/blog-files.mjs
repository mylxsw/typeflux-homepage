import { existsSync, readdirSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import { collectBlogPosts } from '../../src/lib/blogContent.js'
import { LANG_CODES } from '../../src/lib/localePath.js'

export function readBlogPosts(directory) {
  if (!existsSync(directory)) return []

  const files = {}
  function addMarkdown(entry, relativePath) {
    if (entry.isFile() && entry.name.endsWith('.md')) {
      files[relativePath] = readFileSync(join(directory, relativePath), 'utf8')
    }
  }

  for (const entry of readdirSync(directory, { withFileTypes: true })) {
    if (entry.isDirectory() && LANG_CODES.includes(entry.name)) {
      for (const child of readdirSync(join(directory, entry.name), { withFileTypes: true })) {
        addMarkdown(child, `${entry.name}/${child.name}`)
      }
    } else {
      addMarkdown(entry, entry.name)
    }
  }
  return collectBlogPosts(files)
}
