import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import AppShell from './AppShell.jsx'
import { I18nProvider } from './i18n/index.jsx'
import { ThemeProvider } from './contexts/ThemeContext.jsx'
import { parsePath } from './lib/localePath'
import { getBillingPageType, isPublicRoute } from './lib/routes'
import { captureAuthTransaction, isAuthRoute } from './lib/authNavigation'
import { ACCOUNT_ROUTES, captureHandoff, HANDOFF_ROUTE } from './lib/accountNavigation'
import { AccountSessionProvider } from './contexts/AccountSessionContext.jsx'
import './styles/global.css'

function loadRoutePage(route) {
  if (isAuthRoute(route)) return import('./components/auth/LoginPage')
  if (route === HANDOFF_ROUTE) return import('./components/account/HandoffPage')
  if (ACCOUNT_ROUTES.includes(route)) return import('./components/account/AccountPage')
  if (route === '/privacy') return import('./components/PrivacyPolicyPage')
  if (route === '/releases') return import('./components/ReleasesPage')
  if (route === '/pricing') return import('./components/PricingPage')
  if (route === '/compare') return import('./components/ComparePage')
  if (route === '/contact') return import('./components/ContactPage')
  if (route === '/terms') return import('./components/TermsOfServicePage')
  if (route === '/blog') return import('./components/BlogIndexPage')
  if (route.startsWith('/blog/')) return import('./components/BlogPostPage')
  if (route === '/billing/plans') return import('./components/BillingPlansPage')
  if (getBillingPageType(route)) return import('./components/BillingResultPage')
  return import('./components/home/HomePage')
}

async function mountApp() {
  const container = document.getElementById('root')
  captureAuthTransaction()
  const { route } = parsePath(window.location.pathname)
  // Strip an App handoff code from the URL before React or any script reads it.
  if (route === HANDOFF_ROUTE) captureHandoff()

  const { default: Page } = await loadRoutePage(route)

  const app = (
    <StrictMode>
      <ThemeProvider>
        <I18nProvider>
          <AccountSessionProvider>
            <AppShell page={Page} />
          </AccountSessionProvider>
        </I18nProvider>
      </ThemeProvider>
    </StrictMode>
  )

  // Prerendered pages (public routes) ship with markup inside #root — hydrate
  // those. Non-prerendered routes (billing/settings) may still receive the
  // prerendered home page via the SPA fallback, so render fresh there instead
  // of hydrating mismatched markup.
  // The development template contains only an HTML comment, not prerendered UI.
  if (container.childElementCount > 0 && isPublicRoute(route)) {
    hydrateRoot(container, app)
  } else {
    container.replaceChildren()
    createRoot(container).render(app)
  }
}

mountApp()
