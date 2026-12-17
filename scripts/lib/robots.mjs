// The CDN can prepend managed rules for unrelated crawlers. Keep the site's
// strict open-crawl policy for wildcard and search crawler groups only.
export function checkRobots(text, origin) {
  let agents = []
  let hasRules = false
  let open = false
  const sitemaps = []
  for (const line of text.split(/\r?\n/)) {
    const match = line.split('#')[0].trim().match(/^([\w-]+)\s*:\s*(.*)$/)
    if (!match) continue
    const [, key, value] = match
    const field = key.toLowerCase()
    if (field === 'sitemap') sitemaps.push(value)
    if (field === 'user-agent') {
      if (hasRules) agents = []
      agents.push(value.toLowerCase())
      hasRules = false
    }
    if (field !== 'allow' && field !== 'disallow') continue
    hasRules = true
    if (field === 'allow' && value === '/' && agents.includes('*')) open = true
    if (field === 'disallow' && value && agents.some(agent =>
      agent === '*' || /^(googlebot|bingbot)(-|$)/.test(agent))) {
      throw new Error('robots.txt restricts wildcard or search crawlers')
    }
  }
  if (!open) throw new Error('robots.txt is missing Allow: / for User-agent: *')
  if (sitemaps.length !== 1 || sitemaps[0] !== origin + '/sitemap.xml') {
    throw new Error('robots.txt advertises the wrong sitemap')
  }
}
