// @vitest-environment jsdom
import React from 'react'
import { afterEach, beforeEach, describe, expect, it } from 'vitest'
import ContactPage from './ContactPage'
import Footer from './Footer'
import { SUPPORT_EMAIL } from './contactCopy'
import { mount } from './account/testUtils'
import { LANG_CODES, localizedPath } from '../lib/localePath'
import { buildRouteSeoTags } from '../lib/seo'
import { buildStructuredData } from '../lib/structuredData'

globalThis.React = React

let view

beforeEach(() => {
  window.history.replaceState({}, '', '/contact')
})

afterEach(() => {
  view?.unmount()
  view = null
  window.history.replaceState({}, '', '/')
})

describe('ContactPage and Footer contact details', () => {
  it('renders mailto support email, GitHub issues, social links and WeChat QR', async () => {
    view = await mount(<ContactPage />).render()
    const mailtoLinks = [...view.container.querySelectorAll(`a[href="mailto:${SUPPORT_EMAIL}"]`)]
    expect(mailtoLinks.length).toBeGreaterThanOrEqual(2)
    expect(view.container.querySelector('a[href*="/go/github/issues"]')).toBeTruthy()
    expect(view.container.querySelector('img[src="/wechat.jpg"]')).toBeTruthy()
  })

  it('exposes the support email and localized /contact link in Footer', async () => {
    window.history.replaceState({}, '', '/zh-CN/')
    view = await mount(<Footer />).render()
    expect(view.container.querySelector(`a[href="mailto:${SUPPORT_EMAIL}"]`)?.textContent).toBe(SUPPORT_EMAIL)
    expect(view.container.querySelector('a[href="/zh-CN/contact"]')?.textContent).toBe('联系我们')
  })

  it.each(LANG_CODES)('builds localized SEO and ContactPage JSON-LD for %s /contact', (lang) => {
    const { title, tags } = buildRouteSeoTags(lang, '/contact')
    expect(title).toContain('Typeflux')
    expect(tags.some((tag) => tag.attrs?.rel === 'canonical' && tag.attrs.href.endsWith(localizedPath(lang, '/contact')))).toBe(true)

    const schema = buildStructuredData(lang, 'contact')
    expect(schema['@graph'].map((node) => node['@type'])).toEqual(['ContactPage', 'BreadcrumbList'])

    const homeSchema = buildStructuredData(lang, 'home')
    const org = homeSchema['@graph'].find((node) => node['@type'] === 'Organization')
    expect(org.email).toBe(`mailto:${SUPPORT_EMAIL}`)
    expect(org.contactPoint.email).toBe(SUPPORT_EMAIL)
  })
})
