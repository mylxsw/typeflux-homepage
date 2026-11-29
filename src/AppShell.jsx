import { useEffect } from 'react'
import Header from './components/Header'
import Footer from './components/Footer'
import CookieConsent from './components/CookieConsent'
import Seo from './components/Seo'
import { ACCOUNT_ROUTES, HANDOFF_ROUTE } from './lib/accountNavigation'
import { isAuthRoute } from './lib/authNavigation'
import { trackPageView } from './lib/analytics'
import { parsePath } from './lib/localePath'
import { getBillingPageType } from './lib/routes'
import { getPathname } from './lib/serverContext'

export default function AppShell({ page, pageProps = {} }) {
  const Page = page
  const { route } = parsePath(getPathname())
  const isPrivacyPage = route === '/privacy'
  const isReleasesPage = route === '/releases'
  const isPricingPage = route === '/pricing'
  const isComparePage = route === '/compare'
  const isContactPage = route === '/contact'
  const isTermsPage = route === '/terms'
  const isBlogIndexPage = route === '/blog'
  const blogSlug = route.startsWith('/blog/') ? route.slice('/blog/'.length) : null
  const isBillingPlansPage = route === '/billing/plans'
  const billingPageType = getBillingPageType(route)
  const isAuthPage = isAuthRoute(route)
  const isHandoffPage = route === HANDOFF_ROUTE
  const isAccountPage = ACCOUNT_ROUTES.includes(route)

  useEffect(() => {
    // Account pages carry personal data and one-time codes; keep them out of analytics.
    if (isAuthPage || isAccountPage || isHandoffPage) return
    trackPageView()
    const handleConsent = () => trackPageView()
    window.addEventListener('typeflux:analytics-consent-changed', handleConsent)
    return () => window.removeEventListener('typeflux:analytics-consent-changed', handleConsent)
  }, [route, isAuthPage, isAccountPage, isHandoffPage])

  if (isAuthPage) {
    return (
      <>
        <Seo route={route} />
        <Header isAuthPage />
        <Page {...pageProps} />
        <Footer isAuthPage />
      </>
    )
  }

  if (isHandoffPage || isAccountPage) {
    return (
      <>
        <Seo route={route} />
        <Header isBillingPage />
        <Page {...(isHandoffPage ? {} : { route })} {...pageProps} />
        <Footer isBillingPage />
      </>
    )
  }

  if (isPrivacyPage) {
    return (
      <>
        <Seo route="/privacy" />
        <Header isPrivacyPage={true} />
        <Page {...pageProps} />
        <Footer isPrivacyPage={true} />
        <CookieConsent />
      </>
    )
  }

  if (isReleasesPage) {
    return (
      <>
        <Seo route="/releases" />
        <Header isReleasePage={true} />
        <Page {...pageProps} />
        <Footer isReleasePage={true} />
        <CookieConsent />
      </>
    )
  }

  if (isPricingPage) {
    return (
      <>
        <Seo route="/pricing" />
        <Header isPricingPage={true} />
        <Page {...pageProps} />
        <Footer isPricingPage={true} />
        <CookieConsent />
      </>
    )
  }

  if (isComparePage) {
    return (
      <>
        <Seo route={route} />
        <Header isComparePage />
        <Page {...pageProps} />
        <Footer isComparePage />
        <CookieConsent />
      </>
    )
  }

  if (isContactPage) {
    return (
      <>
        <Seo route="/contact" />
        <Header isContactPage={true} />
        <Page {...pageProps} />
        <Footer />
        <CookieConsent />
      </>
    )
  }

  if (isTermsPage) {
    return (
      <>
        <Seo route="/terms" />
        <Header isTermsPage={true} />
        <Page {...pageProps} />
        <Footer isTermsPage={true} />
        <CookieConsent />
      </>
    )
  }

  if (isBlogIndexPage) {
    return (
      <>
        <Seo route="/blog" />
        <Header isBlogPage={true} />
        <Page {...pageProps} />
        <Footer isBlogPage={true} />
        <CookieConsent />
      </>
    )
  }

  if (blogSlug) {
    return (
      <>
        <Seo route={route} />
        <Header isBlogPage={true} />
        <Page slug={blogSlug} {...pageProps} />
        <Footer isBlogPage={true} />
        <CookieConsent />
      </>
    )
  }

  if (isBillingPlansPage) {
    return (
      <>
        <Seo route="/billing/plans" />
        <Header isBillingPage={true} />
        <Page {...pageProps} />
        <Footer isBillingPage={true} />
        <CookieConsent />
      </>
    )
  }

  if (billingPageType) {
    return (
      <>
        <Seo route={route} />
        <Header isBillingPage={true} />
        <Page type={billingPageType} {...pageProps} />
        <Footer isBillingPage={true} />
        <CookieConsent />
      </>
    )
  }

  return (
    <>
      <Seo route="/" />
      <Header />
      <Page {...pageProps} />
      <Footer />
      <CookieConsent />
    </>
  )
}
