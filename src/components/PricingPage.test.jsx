// @vitest-environment jsdom
import React from 'react'
import { afterEach, beforeEach, describe, expect, it } from 'vitest'
import PricingPage from './PricingPage'
import { mount } from './account/testUtils'
import { LANG_CODES, localizedPath } from '../lib/localePath'
import { buildRouteSeoTags } from '../lib/seo'
import { buildStructuredData } from '../lib/structuredData'

globalThis.React = React

let view

beforeEach(() => {
  window.history.replaceState({}, '', '/pricing')
})

afterEach(() => {
  view?.unmount()
  view = null
  window.history.replaceState({}, '', '/')
})

describe('PricingPage', () => {
  it('highlights 10 free monthly credits and open-source / BYOK usage in English', async () => {
    view = await mount(<PricingPage />).render()
    const text = view.text()
    expect(text).toContain('10 Credits / month')
    expect(text).toContain('400 Credits / month')
    expect(text).toContain('1,000 Credits / month')
    expect(text).toContain('BYOK')
    expect(text).toContain('AGPL-3.0')
    expect(text).toContain('$2.50')
    expect(text).toContain('$30/year')
    expect(view.container.querySelector('a[href="/releases"]')).toBeTruthy()
    expect(view.container.querySelector('a[href="/billing/plans"]')).toBeTruthy()
    expect(view.container.querySelector('a[href="/billing/plans?tab=credits"]')).toBeTruthy()
  })

  it('defaults to CNY for zh-CN and switches billing interval and currency cleanly', async () => {
    window.history.replaceState({}, '', '/zh-CN/pricing')
    view = await mount(<PricingPage />).render()
    expect(view.text()).toContain('每月 10 Credits')
    expect(view.text()).toContain('自带 API Key')
    expect(view.text()).toContain('¥17.5')
    expect(view.text()).toContain('¥210/年')

    await view.click(view.find('button', '月付'))
    expect(view.text()).toContain('¥35')
    expect(view.text()).toContain('¥70')

    await view.click(view.find('button', 'USD ($)'))
    expect(view.text()).toContain('$5')
    expect(view.text()).toContain('$10')
  })

  it.each(LANG_CODES)('builds localized SEO tags and BreadcrumbList JSON-LD for %s /pricing', (lang) => {
    const { title, tags } = buildRouteSeoTags(lang, '/pricing')
    expect(title).toContain('Typeflux')
    expect(tags.some((tag) => tag.attrs?.rel === 'canonical' && tag.attrs.href.endsWith(localizedPath(lang, '/pricing')))).toBe(true)

    const schema = buildStructuredData(lang, 'pricing')
    expect(schema['@graph'].map((node) => node['@type'])).toEqual(['WebPage', 'BreadcrumbList'])
  })
})
