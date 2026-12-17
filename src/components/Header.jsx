import { useState, useEffect, useCallback, useRef, useSyncExternalStore } from 'react'
import { useI18n, languages, saveLanguagePreference } from '../i18n/index.jsx'
import { useTheme } from '../contexts/ThemeContext'
import styles from './Header.module.css'
import { trackedRedirect } from '../lib/analytics'
import { apiURL } from '../lib/api'
import { buildWebAuthEnabled, webAuthEnabled } from '../lib/authConfig'
import { localizedPath, parsePath } from '../lib/localePath'
import { getPathname } from '../lib/serverContext'
import { blogLanguages, getPostLanguages } from '../lib/blogMeta'
import AccountMenu from './account/AccountMenu'
import { useAccountSession } from '../contexts/AccountSessionContext.jsx'

const subscribeToOrigin = () => () => {}

export default function Header({ isPrivacyPage = false, isReleasePage = false, isPricingPage = false, isComparePage = false, isContactPage = false, isTermsPage = false, isBillingPage = false, isBlogPage = false, isAuthPage = false, accountEnabled }) {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [langOpen, setLangOpen] = useState(false)
  const [productOpen, setProductOpen] = useState(false)
  const { t, lang, setLanguage } = useI18n()
  const { theme, toggleTheme } = useTheme()
  const { status: accountStatus } = useAccountSession()
  // Prerendered HTML uses the build flag. Read the actual origin after hydration.
  const runtimeAuthEnabled = useSyncExternalStore(subscribeToOrigin, webAuthEnabled, buildWebAuthEnabled)
  const showAccount = !isAuthPage && (accountEnabled ?? runtimeAuthEnabled)
  const showDownload = accountStatus !== 'signedIn'
  const langRef = useRef(null)
  const productRef = useRef(null)
  const isInnerPage = isPrivacyPage || isReleasePage || isPricingPage || isComparePage || isContactPage || isTermsPage || isBillingPage || isBlogPage || isAuthPage
  const currentRoute = parsePath(getPathname()).route
  let availableLanguages = null
  if (currentRoute === '/blog') availableLanguages = blogLanguages
  if (currentRoute.startsWith('/blog/')) availableLanguages = getPostLanguages(currentRoute.slice('/blog/'.length))
  const languageOptions = availableLanguages?.length
    ? languages.filter(({ code }) => availableLanguages.includes(code))
    : languages
  const toHomeAnchor = useCallback((hash) => {
    return isInnerPage ? `${localizedPath(lang, '/')}${hash}` : hash
  }, [isInnerPage, lang])

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (langRef.current && !langRef.current.contains(e.target)) {
        setLangOpen(false)
      }
      if (productRef.current && !productRef.current.contains(e.target)) {
        setProductOpen(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  const toggleMenu = useCallback(() => {
    setMenuOpen(prev => {
      document.body.style.overflow = !prev ? 'hidden' : ''
      return !prev
    })
  }, [])

  const closeMenu = useCallback(() => {
    setMenuOpen(false)
    document.body.style.overflow = ''
  }, [])

  useEffect(() => {
    if (!menuOpen && !langOpen) return undefined
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        if (langOpen) setLangOpen(false)
        if (menuOpen) closeMenu()
      }
    }
    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [menuOpen, langOpen, closeMenu])

  useEffect(() => {
    if (!menuOpen) return undefined
    const handleResize = () => {
      if (window.innerWidth >= 960) closeMenu()
    }
    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [menuOpen, closeMenu])

  useEffect(() => () => {
    document.body.style.overflow = ''
  }, [])

  const handleNavClick = useCallback((e) => {
    const href = e.currentTarget.getAttribute('href')
    if (href?.startsWith('#')) {
      e.preventDefault()
      const target = document.querySelector(href)
      if (target) {
        const top = target.getBoundingClientRect().top + window.scrollY - 92
        window.scrollTo({ top, behavior: 'smooth' })
      }
    }
    // Drop focus so :focus-within does not hold the product menu open.
    e.currentTarget.blur()
    setProductOpen(false)
    closeMenu()
  }, [closeMenu])

  const currentLang = languages.find(l => l.code === lang) || languages[0]

  // The main features, shown under "Product".
  const productLinks = ['agent', 'launcher', 'voice', 'capture', 'clipboard', 'ring', 'custom'].map((id) => ({
    href: toHomeAnchor(`#${id}`),
    label: t(`nav.${id}`),
  }))

  const navLinks = [
    { href: localizedPath(lang, '/pricing'), label: t('nav.pricing') },
    // Link to the blog in languages with published articles.
    ...(blogLanguages.includes(lang) ? [{ href: localizedPath(lang, '/blog'), label: t('nav.blog') }] : []),
    { href: localizedPath(lang, '/privacy'), label: t('nav.privacy') },
    { href: isAuthPage ? 'https://github.com/mylxsw/typeflux' : apiURL('/go/github/repository?placement=header_nav'), label: t('nav.github'), external: true, tracked: !isAuthPage },
  ]

  return (
    <>
      <header className={`${styles.header} ${scrolled ? styles.scrolled : ''}`}>
        <div className={styles.inner}>
          <a href={localizedPath(lang, '/')} className={styles.logo}>
            <span role="img" aria-label="Typeflux" className={styles.logoIcon} />
            <span className={styles.logoText}>Typeflux</span>
          </a>

          <nav className={styles.nav}>
            <div
              ref={productRef}
              className={`${styles.navGroup} ${productOpen ? styles.navGroupOpen : ''}`}
              onKeyDown={(event) => { if (event.key === 'Escape') setProductOpen(false) }}
            >
              <button
                type="button"
                className={`${styles.navLink} ${styles.navGroupButton}`}
                aria-expanded={productOpen}
                aria-controls="header-product-menu"
                onClick={() => setProductOpen((open) => !open)}
              >
                {t('nav.product')}
                <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true">
                  <path d="M2.5 4.5L6 8L9.5 4.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </button>
              <div className={styles.navMenu} id="header-product-menu">
                {productLinks.map(link => (
                  <a key={link.href} href={link.href} className={styles.navMenuLink} onClick={handleNavClick}>
                    {link.label}
                  </a>
                ))}
              </div>
            </div>
            {navLinks.map(link => (
              <a
                key={link.href}
                href={link.href}
                className={styles.navLink}
                onClick={link.tracked ? (event) => trackedRedirect(event, 'github_click', '/go/github/repository', 'header_nav', { asset_key: 'repository' }) : link.external ? undefined : handleNavClick}
                {...(link.external ? { target: '_blank', rel: 'noopener' } : {})}
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className={styles.actions}>
            <div className={styles.utilityGroup}>
              <div
                className={`lang-switcher ${langOpen ? 'open' : ''}`}
                ref={langRef}
              >
                <button
                  type="button"
                  className="lang-btn"
                  onClick={() => setLangOpen(!langOpen)}
                  aria-label={t('nav.selectLanguage')}
                  aria-expanded={langOpen}
                >
                  <span>{currentLang.flag}</span>
                  <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                    <path d="M2.5 4.5L6 8L9.5 4.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </button>
                <div className="lang-dropdown">
                  {languageOptions.map(l => (
                    <a
                      key={l.code}
                      href={localizedPath(l.code, currentRoute)}
                      className={`lang-option ${l.code === lang ? 'active' : ''}`}
                      hrefLang={l.code}
                      onClick={(event) => {
                        if (isAuthPage) { event.preventDefault(); setLanguage(l.code) }
                        saveLanguagePreference(l.code)
                        setLangOpen(false)
                      }}
                    >
                      <span className="lang-flag">{l.flag}</span>
                      <span>{l.name}</span>
                    </a>
                  ))}
                </div>
              </div>

              <button
                type="button"
                className={`theme-toggle ${styles.themeToggle}`}
                onClick={toggleTheme}
                aria-label={theme === 'light' ? 'Switch to dark mode' : 'Switch to light mode'}
              >
                {theme === 'light' ? <MoonIcon /> : <SunIcon />}
              </button>
            </div>

            {/* A fixed-width slot, present from the first render, so the centered
                nav never moves when the session loads or changes. */}
            {showAccount && <div className={styles.account}><AccountMenu /></div>}

            {showDownload && <a
              href={localizedPath(lang, '/releases')}
              className={`btn btn-primary ${styles.cta}`}
            >
              <DownloadIcon />
              {t('nav.download')}
            </a>}
            <button
              type="button"
              className={styles.menuBtn}
              onClick={toggleMenu}
              aria-label={t('nav.menu')}
              aria-expanded={menuOpen}
            >
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                <path d="M3 6h18" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
                <path d="M3 12h18" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
                <path d="M3 18h18" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
              </svg>
            </button>
          </div>
        </div>
      </header>

      {/* Mobile menu */}
      <div className={`${styles.mobileMenu} ${menuOpen ? styles.mobileMenuOpen : ''}`}>
        <nav className={styles.mobileNav}>
          {productLinks.map(link => (
            <a key={link.href} href={link.href} className={styles.mobileNavLink} onClick={handleNavClick}>
              {link.label}
            </a>
          ))}
          {navLinks.map(link => (
            <a
              key={link.href}
              href={link.href}
              className={styles.mobileNavLink}
              onClick={link.tracked ? (event) => { closeMenu(); trackedRedirect(event, 'github_click', '/go/github/repository', 'header_mobile', { asset_key: 'repository' }) } : link.external ? closeMenu : handleNavClick}
              {...(link.external ? { target: '_blank', rel: 'noopener' } : {})}
            >
              {link.label}
            </a>
          ))}

          {showAccount && <div className={styles.mobileSettingsSection}>
            <AccountMenu variant="mobile" onNavigate={closeMenu} />
          </div>}

          <div className={styles.mobileSettingsSection}>
            <div className={styles.mobileSectionTitle}>{t('nav.appearance')}</div>
            <button
              type="button"
              className={styles.mobileThemeBtn}
              onClick={toggleTheme}
              aria-label={theme === 'light' ? 'Switch to dark mode' : 'Switch to light mode'}
            >
              <span className={styles.mobileThemeIcon}>
                {theme === 'light' ? <MoonIcon /> : <SunIcon />}
              </span>
              <span>{theme === 'light' ? t('nav.darkMode') : t('nav.lightMode')}</span>
            </button>
          </div>

          <div className={styles.mobileLangSection}>
            <div className={styles.mobileLangTitle}>{t('nav.language')}</div>
            <div className={styles.mobileLangOptions}>
              {languageOptions.map(l => (
                <a
                  key={l.code}
                  href={localizedPath(l.code, currentRoute)}
                  className={`${styles.mobileLangBtn} ${l.code === lang ? styles.mobileLangActive : ''}`}
                  hrefLang={l.code}
                  onClick={(event) => {
                    if (isAuthPage) { event.preventDefault(); setLanguage(l.code) }
                    saveLanguagePreference(l.code)
                    closeMenu()
                  }}
                >
                  <span>{l.flag}</span>
                  <span>{l.name}</span>
                </a>
              ))}
            </div>
          </div>

          {showDownload && <a
            href={localizedPath(lang, '/releases')}
            className={`btn btn-primary ${styles.mobileCta}`}
            onClick={closeMenu}
          >
            {t('nav.download')}
          </a>}
        </nav>
      </div>
    </>
  )
}

function DownloadIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
      <path d="M8 1v10m0 0l-3.5-3.5M8 11l3.5-3.5M2 13h12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  )
}

function MoonIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

function SunIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle cx="12" cy="12" r="5" stroke="currentColor" strokeWidth="2" />
      <line x1="12" y1="1" x2="12" y2="3" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      <line x1="12" y1="21" x2="12" y2="23" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      <line x1="4.22" y1="4.22" x2="5.64" y2="5.64" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      <line x1="18.36" y1="18.36" x2="19.78" y2="19.78" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      <line x1="1" y1="12" x2="3" y2="12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      <line x1="21" y1="12" x2="23" y2="12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      <line x1="4.22" y1="19.78" x2="5.64" y2="18.36" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      <line x1="18.36" y1="5.64" x2="19.78" y2="4.22" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  )
}
