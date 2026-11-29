export function parseFrontmatter(raw) {
  const frontmatterMatch = raw.match(/^---\s*\n([\s\S]*?)\n---\s*\n?([\s\S]*)$/)

  if (!frontmatterMatch) {
    return {
      data: {},
      content: raw,
    }
  }

  const [, frontmatter, content = ''] = frontmatterMatch
  const data = {}

  frontmatter.split('\n').forEach((line) => {
    const trimmed = line.trim()

    if (!trimmed || trimmed.startsWith('#')) {
      return
    }

    const separatorIndex = trimmed.indexOf(':')

    if (separatorIndex === -1) {
      return
    }

    const key = trimmed.slice(0, separatorIndex).trim()
    const value = trimmed.slice(separatorIndex + 1).trim().replace(/^["']|["']$/g, '')

    if (key) {
      data[key] = value
    }
  })

  return { data, content }
}
