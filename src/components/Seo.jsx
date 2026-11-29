import { useEffect } from 'react'
import { useI18n } from '../i18n/index.jsx'
import { isPublicRoute } from '../lib/routes'

const MANAGED_ATTR = 'data-seo-managed'

// Seo keeps <head> correct on routes that are not prerendered (billing/auth/account)
// and after client-side language changes. Prerendered public pages already ship the
// exact static tags in <head>, so we only load the SEO generator when needed.
export default function Seo({ route }) {
  const { lang } = useI18n()

  useEffect(() => {
    const hasStaticTags =
      isPublicRoute(route) &&
      document.documentElement.lang === lang &&
      document.head.querySelector(`[${MANAGED_ATTR}]`) !== null
    if (hasStaticTags) return undefined

    let cancelled = false
    let managed = []

    import('../lib/seo').then(({ buildRouteSeoTags }) => {
      if (cancelled) return

      const { title, tags } = buildRouteSeoTags(lang, route)

      document.title = title
      document.documentElement.lang = lang

      document.head.querySelectorAll(`[${MANAGED_ATTR}]`).forEach((el) => el.remove())

      managed = tags.map(({ tag, attrs, json }) => {
        const el = document.createElement(tag)
        el.setAttribute(MANAGED_ATTR, '')
        for (const [key, value] of Object.entries(attrs)) {
          el.setAttribute(key, value)
        }
        if (json) {
          el.textContent = JSON.stringify(json)
        }
        return document.head.appendChild(el)
      })
    })

    return () => {
      cancelled = true
      managed.forEach((el) => el.remove())
    }
  }, [lang, route])

  return null
}
