// @vitest-environment jsdom
import React, { act } from 'react'
import { afterEach, beforeEach, describe, expect, it } from 'vitest'
import PricingPage from './PricingPage'
import { AccountSessionProvider } from '../contexts/AccountSessionContext.jsx'
import { mount } from './account/testUtils'
import { LANG_CODES, localizedPath } from '../lib/localePath'
import { buildRouteSeoTags } from '../lib/seo'
import { buildStructuredData } from '../lib/structuredData'

globalThis.React = React

let view

function renderWithSession(authenticated, enabled = true) {
  return mount(
    <AccountSessionProvider
      enabled={enabled}
      load={() => Promise.resolve(authenticated
        ? { authenticated: true, user: { email: 'user@example.com' }, csrf: 'csrf' }
        : { authenticated: false })}
    >
      <PricingPage />
    </AccountSessionProvider>,
  ).render()
}

beforeEach(() => {
  sessionStorage.clear()
  window.history.replaceState({}, '', '/pricing')
})

afterEach(() => {
  view?.unmount()
  view = null
  sessionStorage.clear()
  window.history.replaceState({}, '', '/')
})

describe('PricingPage', () => {
  it('routes signed-out visitors to sign-in before billing and stores credits tab intent', async () => {
    view = await renderWithSession(false, true)
    await act(async () => { await Promise.resolve() })

    const text = view.text()
    expect(text).toContain('10 Credits / month')
    expect(text).toContain('400 Credits / month')
    expect(text).toContain('1,000 Credits / month')
    expect(text).toContain('Bring your own API keys')
    expect(text).toContain('No credit card required')
    expect(text).toContain('AGPL-3.0')
    expect(text).toContain('$2.50')
    expect(text).toContain('$30/year')
    expect(view.container.querySelector('a[href="/releases"]')).toBeTruthy()
    expect([...view.container.querySelectorAll('article ul')].map((list) => list.children.length)).toEqual([3, 3, 3])

    const proLink = view.find('a', 'Choose Pro')
    expect(proLink.getAttribute('href')).toBe('/login?next=%2Fbilling%2Fplans')

    const packLink = view.find('a', 'Sign in to buy credit packs')
    expect(packLink.getAttribute('href')).toBe('/login?next=%2Fbilling%2Fplans')
    packLink.addEventListener('click', (event) => event.preventDefault())
    await view.click(packLink)
    expect(sessionStorage.getItem('typeflux.billingPreferredTab')).toBe('credits')
  })

  it('links signed-in users directly to billing plans and credit packs', async () => {
    window.history.replaceState({}, '', '/zh-CN/pricing')
    view = await renderWithSession(true, true)
    await act(async () => { await Promise.resolve() })

    expect(view.text()).toContain('每月 10 Credits')
    expect(view.text()).toContain('自带 API Key')
    expect(view.text()).toContain('¥17.5')
    expect(view.text()).toContain('¥210/年')
    expect(view.text()).toContain('¥1,360')
    expect(view.find('h2', '专业版').textContent).toBe('专业版')
    expect(view.find('h2', '旗舰版').textContent).toBe('旗舰版')

    expect(view.find('a', '选择专业版').getAttribute('href')).toBe('/zh-CN/billing/plans')
    expect(view.find('a', '前往购买额度包').getAttribute('href')).toBe('/zh-CN/billing/plans?tab=credits')

    await view.click(view.find('button', '月付'))
    expect(view.text()).toContain('¥35')
    expect(view.text()).toContain('¥70')
    expect(view.text()).toContain('按月购买 · 不自动续费')
    expect(view.text()).not.toContain('按月计费 · 随时取消')

    await view.click(view.find('button', 'USD ($)'))
    expect(view.text()).toContain('$5')
    expect(view.text()).toContain('$10')
    expect(view.text()).toContain('按月计费 · 随时取消')
    expect(view.text()).not.toContain('按月购买 · 不自动续费')
  })

  it.each(LANG_CODES)('builds localized SEO tags and BreadcrumbList JSON-LD for %s /pricing', (lang) => {
    const { title, tags } = buildRouteSeoTags(lang, '/pricing')
    expect(title).toContain('Typeflux')
    expect(tags.some((tag) => tag.attrs?.rel === 'canonical' && tag.attrs.href.endsWith(localizedPath(lang, '/pricing')))).toBe(true)

    const schema = buildStructuredData(lang, 'pricing')
    expect(schema['@graph'].map((node) => node['@type'])).toEqual(['WebPage', 'BreadcrumbList'])
  })
})
