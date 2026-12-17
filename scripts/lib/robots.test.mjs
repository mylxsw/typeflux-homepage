import { describe, expect, it } from 'vitest'
import { checkRobots } from './robots.mjs'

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
