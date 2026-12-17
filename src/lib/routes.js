export const PUBLIC_ROUTES = ['/', '/releases', '/pricing', '/compare', '/contact', '/privacy', '/terms']

// Blog routes are dynamic: /blog plus one page per post slug. They only exist
// when content is present (see src/lib/posts.js), so the prerenderer asks the
// SSR bundle for the full list at build time.
export function isPublicRoute(route) {
  return PUBLIC_ROUTES.includes(route) || route === '/blog' || route.startsWith('/blog/')
}

export const ACCOUNT_ROUTES = ['/account', '/account/usage', '/account/billing', '/account/security']
export const HANDOFF_ROUTE = '/account/handoff'
export const LOGIN_ROUTES = ['/login', '/login/complete', '/auth']

const BILLING_RESULTS = new Map([
  ['/billing/success', 'success'],
  ['/billing/cancel', 'cancel'],
  ['/settings/billing', 'portal'],
])

export const PRIVATE_APP_ROUTES = [...ACCOUNT_ROUTES, HANDOFF_ROUTE, '/billing/plans', ...BILLING_RESULTS.keys()]

export function getBillingPageType(route) {
  return BILLING_RESULTS.get(route) ?? null
}
