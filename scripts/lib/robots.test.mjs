import { describe, expect, it } from 'vitest'
import { checkRobots, checkRobotsTransport } from './robots.mjs'

const origin = 'https://example.com'
const sitemap = 'Sitemap: https://example.com/sitemap.xml'
const site = 'User-agent: *\nAllow: /\n' + sitemap

describe('robots release gate', () => {
  it('accepts managed exclusions for unrelated crawlers', () => {
    expect(() => checkRobots('User-agent: OtherBot\nDisallow: /\n' + site, origin)).not.toThrow()
  })

  it.each(['*', 'Googlebot', 'bingbot', 'OtherBot\nUser-agent: Googlebot-News'])(
    'rejects restrictions for %s even with a wildcard allow', (agent) => {
      expect(() => checkRobots(site + '\nUser-agent: ' + agent + '\nDisallow: /blog', origin)).toThrow()
    })

  it('requires a wildcard allow and one correct sitemap', () => {
    expect(() => checkRobots('User-agent: OtherBot\nAllow: /\n' + sitemap, origin)).toThrow()
    expect(() => checkRobots(site + '\n' + sitemap, origin)).toThrow()
    expect(() => checkRobots(site, 'https://different.example')).toThrow()
  })
})

describe('HTTP robots.txt', () => {
  const url = origin + '/robots.txt?check=1'
  const policy = '# BEGIN Cloudflare Managed content\nUser-agent: *\nAllow: /\n# END Cloudflare Managed Content\n'
  const response = { status: 200, headers: new Headers({ location: url, 'content-type': 'text/plain' }), body: policy }

  it('requires a permanent upgrade or only the CDN policy from the HTTPS response', () => {
    checkRobotsTransport({ ...response, status: 308, body: '' }, url, site)
    checkRobotsTransport(response, url, policy + site)
  })

  it('rejects a site copy, changed rules, HTML, temporary redirects and query loss', () => {
    for (const override of [
      { body: policy + site },
      { body: policy.replace('Allow', 'Disallow') },
      { headers: new Headers({ location: url, 'content-type': 'text/html' }) },
      { status: 307 },
      { headers: new Headers({ location: origin + '/robots.txt', 'content-type': 'text/plain' }) },
    ]) {
      expect(() => checkRobotsTransport({ ...response, ...override }, url, policy + site)).toThrow()
    }
  })
})
