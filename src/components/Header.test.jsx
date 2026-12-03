// @vitest-environment jsdom
import React, { act } from 'react'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import Header from './Header'
import { mount } from './account/testUtils'

globalThis.React = React

let view
const productButton = () => view.find('button', 'Features')
const productLinks = () => [...view.container.querySelectorAll('#header-product-menu a')]

beforeEach(() => {
  window.history.replaceState({}, '', '/')
  window.scrollTo = vi.fn()
})

afterEach(() => {
  view?.unmount()
  view = null
  document.body.style.overflow = ''
})

describe('Header product menu', () => {
  it('links the main features and pricing page on the home page', async () => {
    view = await mount(<Header />).render()
    expect(productLinks().map((a) => [a.textContent, a.getAttribute('href')])).toEqual([
      ['Launcher', '#launcher'],
      ['Ring', '#ring'],
      ['Screenshots', '#capture'],
      ['Clipboard', '#clipboard'],
      ['AI Agent', '#agent'],
      ['Voice Input', '#voice'],
      ['Make it yours', '#custom'],
    ])
    const pricingLink = view.container.querySelector('nav a[href="/pricing"]')
    expect(pricingLink).toBeTruthy()
    expect(pricingLink.textContent).toBe('Pricing')
  })

  it('points to the localized home page from inner pages', async () => {
    window.history.replaceState({}, '', '/zh-CN/privacy')
    view = await mount(<Header isPrivacyPage />).render()
    expect(productLinks()[0].getAttribute('href')).toBe('/zh-CN#launcher')
    expect(productLinks()[5].textContent).toBe('语音输入')
    expect(view.find('button', '功能')).toBeTruthy()
    expect(view.container.querySelector('nav a[href="/zh-CN/pricing"]')?.textContent).toBe('定价')
  })

  it('opens on click and closes on Escape, outside clicks and navigation', async () => {
    view = await mount(<Header />).render()
    const button = productButton()
    expect(button.getAttribute('aria-expanded')).toBe('false')

    await view.click(button)
    expect(button.getAttribute('aria-expanded')).toBe('true')
    act(() => button.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true })))
    expect(button.getAttribute('aria-expanded')).toBe('false')

    await view.click(button)
    act(() => button.dispatchEvent(new KeyboardEvent('keydown', { key: 'Tab', bubbles: true })))
    expect(button.getAttribute('aria-expanded')).toBe('true')
    act(() => document.body.dispatchEvent(new MouseEvent('mousedown', { bubbles: true })))
    expect(button.getAttribute('aria-expanded')).toBe('false')

    const target = document.createElement('section')
    target.id = 'ring'
    document.body.append(target)
    await view.click(button)
    const link = productLinks().find((link) => link.getAttribute('href') === '#ring')
    act(() => link.focus())
    await view.click(link)
    expect(window.scrollTo).toHaveBeenCalledWith({ top: -92, behavior: 'smooth' })
    expect(button.getAttribute('aria-expanded')).toBe('false')
    expect(document.activeElement).not.toBe(link)
    target.remove()
  })

  it('lists product links first in the mobile menu', async () => {
    view = await mount(<Header />).render()
    const mobile = [...view.container.querySelectorAll('nav')].at(-1)
    const labels = [...mobile.querySelectorAll('a')].map((a) => a.textContent)
    expect(labels.slice(0, 7)).toEqual(['Launcher', 'Ring', 'Screenshots', 'Clipboard', 'AI Agent', 'Voice Input', 'Make it yours'])
  })

  it('localizes mobile menu controls and closes menus on Escape', async () => {
    window.history.replaceState({}, '', '/ja/')
    view = await mount(<Header />).render()
    expect(view.text()).not.toContain('Appearance / 主题')
    expect(view.text()).not.toContain('Language / 语言')
    expect(view.text()).toContain('外観')
    expect(view.text()).toContain('言語')

    const menuButton = view.container.querySelector('button[aria-label="メニュー"]')
    expect(menuButton.getAttribute('aria-expanded')).toBe('false')
    await view.click(menuButton)
    expect(menuButton.getAttribute('aria-expanded')).toBe('true')
    act(() => document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true })))
    expect(menuButton.getAttribute('aria-expanded')).toBe('false')
    expect(document.body.style.overflow).toBe('')

    await view.click(menuButton)
    expect(menuButton.getAttribute('aria-expanded')).toBe('true')
    expect(document.body.style.overflow).toBe('hidden')
    Object.defineProperty(window, 'innerWidth', { configurable: true, value: 1200 })
    act(() => window.dispatchEvent(new Event('resize')))
    expect(menuButton.getAttribute('aria-expanded')).toBe('false')
    expect(document.body.style.overflow).toBe('')
  })
})
