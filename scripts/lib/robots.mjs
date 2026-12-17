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

// Cloudflare can replace the HTTP redirect body and status with its own
// crawler policy. Accept only that exact prefix of the verified HTTPS file.
export function checkRobotsTransport({ status, headers, body }, url, secureText) {
  if (headers.get('location') !== url) throw new Error('Invalid robots.txt HTTPS destination')
  if (status === 308) return
  if (status !== 200 || !/^text\/plain(?:;|$)/i.test(headers.get('content-type') || '')
    || !/^# BEGIN Cloudflare Managed content\r?$/im.test(body)
    || !/# END Cloudflare Managed Content\s*$/i.test(body)
    || !secureText.startsWith(body) || !/^\s*User-agent:/i.test(secureText.slice(body.length))
    || !body.split(/\r?\n/).every(line => /^\s*(?:$|#|(?:User-agent|Content-Signal|Allow|Disallow):)/i.test(line))) {
    throw new Error('Unexpected HTTP robots.txt content')
  }
}
