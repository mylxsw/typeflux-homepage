// @vitest-environment jsdom
import React, { act } from 'react'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import ReleasesPage from './ReleasesPage'
import Footer from './Footer'
import { mount } from './account/testUtils'

globalThis.React = React

let view

beforeEach(() => {
  window.history.replaceState({}, '', '/zh-CN/releases')
  vi.stubGlobal('fetch', vi.fn(() => new Promise(() => {})))
})

afterEach(() => {
  view?.unmount()
  view = null
  vi.unstubAllGlobals()
  window.history.replaceState({}, '', '/')
})

describe('ReleasesPage download dropdown', () => {
  it('opens on click and closes on Escape and outside clicks', async () => {
    view = await mount(<ReleasesPage />).render()
    const button = view.find('button', '下载 Mac 版（Apple 芯片）')
    expect(button.getAttribute('aria-haspopup')).toBe('menu')
    expect(button.getAttribute('aria-expanded')).toBe('false')

    await view.click(button)
    expect(button.getAttribute('aria-expanded')).toBe('true')

    act(() => document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true })))
    expect(button.getAttribute('aria-expanded')).toBe('false')

    await view.click(button)
    expect(button.getAttribute('aria-expanded')).toBe('true')
    act(() => document.body.dispatchEvent(new MouseEvent('mousedown', { bubbles: true })))
    expect(button.getAttribute('aria-expanded')).toBe('false')
  })
})

describe('Footer modal and compare link', () => {
  it('links to the edition comparison page and closes the WeChat dialog on Escape', async () => {
    window.history.replaceState({}, '', '/zh-CN/')
    view = await mount(<Footer />).render()
    const compareLink = view.container.querySelector('a[href="/zh-CN/compare"]')
    expect(compareLink).toBeTruthy()
    expect(compareLink.textContent).toBe('版本对比')

    const wechatButton = view.container.querySelector('button[aria-label="微信公众号"]')
    await view.click(wechatButton)
    const dialog = view.container.querySelector('[role="dialog"]')
    expect(dialog).toBeTruthy()
    expect(document.activeElement).toBe(dialog.querySelector('button[aria-label="关闭"]'))

    act(() => document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true })))
    expect(view.container.querySelector('[role="dialog"]')).toBeNull()
    expect(document.activeElement).toBe(wechatButton)
  })
})
