import { useState, useSyncExternalStore } from 'react'
import { useAccountSession } from '../contexts/AccountSessionContext.jsx'
import { useI18n } from '../i18n/index.jsx'
import { loginURL } from '../lib/accountNavigation'
import { trackedRedirect } from '../lib/analytics'
import { apiURL } from '../lib/api'
import { buildWebAuthEnabled, webAuthEnabled } from '../lib/authConfig'
import { localizedPath } from '../lib/localePath'
import {
  CREDIT_PACK_CATALOG,
  PLAN_CATALOG,
  formatPricingText,
  getPricingCopy,
} from './pricingCopy'
import styles from './PricingPage.module.css'

const BILLING_PREFERRED_TAB_KEY = 'typeflux.billingPreferredTab'
const subscribeToOrigin = () => () => {}

function setPreferredBillingTab(tab) {
  try {
    if (tab) {
      sessionStorage.setItem(BILLING_PREFERRED_TAB_KEY, tab)
    } else {
      sessionStorage.removeItem(BILLING_PREFERRED_TAB_KEY)
    }
  } catch {
    // Ignore storage errors (private mode / SSR).
  }
}

function formatMoney(amount, currency, lang) {
  const symbol = currency === 'cny' ? '¥' : '$'
  const formatted = Number.isInteger(amount)
    ? new Intl.NumberFormat(lang).format(amount)
    : amount.toFixed(currency === 'cny' ? 1 : 2)
  return `${symbol}${formatted}`
}

function formatNumber(value, lang) {
  return new Intl.NumberFormat(lang).format(value)
}

export default function PricingPage() {
  const { lang } = useI18n()
  const { status: accountStatus } = useAccountSession()
  const runtimeAuthEnabled = useSyncExternalStore(subscribeToOrigin, webAuthEnabled, buildWebAuthEnabled)
  const copy = getPricingCopy(lang)
  const [interval, setInterval] = useState('year')
  const [currency, setCurrency] = useState(() => (lang === 'zh-CN' ? 'cny' : 'usd'))
  const offlineGuideLang = lang === 'zh-CN' || lang === 'zh-TW' ? 'zh-CN' : 'en'

  const isSignedIn = accountStatus === 'signedIn'
  const canSignIn = accountStatus !== 'disabled' || runtimeAuthEnabled
  const releasesPath = localizedPath(lang, '/releases')
  const billingPath = localizedPath(lang, '/billing/plans')
  const signInToBillingPath = loginURL(lang, billingPath)

  const paidPlanHref = isSignedIn
    ? billingPath
    : canSignIn
      ? signInToBillingPath
      : releasesPath

  const creditsPackHref = isSignedIn
    ? `${billingPath}?tab=credits`
    : canSignIn
      ? signInToBillingPath
      : releasesPath

  const creditsPackLabel = isSignedIn
    ? copy.packs.cta
    : canSignIn
      ? copy.packs.ctaSignIn
      : copy.packs.ctaInApp

  return (
    <main className={styles.page}>
      <section className={styles.hero}>
        <div className="container">
          <div className={styles.heroInner}>
            <span className={styles.eyebrow}>{copy.eyebrow}</span>
            <h1 className={styles.title}>{copy.title}</h1>
            {copy.subtitle ? <p className={styles.subtitle}>{copy.subtitle}</p> : null}

            <div className={styles.controls}>
              <div className={styles.segmented} role="group" aria-label={copy.billingLabel}>
                <button
                  type="button"
                  className={`${styles.segBtn} ${interval === 'year' ? styles.segActive : ''}`}
                  aria-pressed={interval === 'year'}
                  onClick={() => setInterval('year')}
                >
                  {copy.yearly}
                  <span className={styles.saveBadge}>{copy.saveUpTo}</span>
                </button>
                <button
                  type="button"
                  className={`${styles.segBtn} ${interval === 'month' ? styles.segActive : ''}`}
                  aria-pressed={interval === 'month'}
                  onClick={() => setInterval('month')}
                >
                  {copy.monthly}
                </button>
              </div>

              <div className={styles.segmented} role="group" aria-label={copy.currencyLabel}>
                <button
                  type="button"
                  className={`${styles.segBtn} ${currency === 'usd' ? styles.segActive : ''}`}
                  aria-pressed={currency === 'usd'}
                  onClick={() => setCurrency('usd')}
                >
                  USD ($)
                </button>
                <button
                  type="button"
                  className={`${styles.segBtn} ${currency === 'cny' ? styles.segActive : ''}`}
                  aria-pressed={currency === 'cny'}
                  onClick={() => setCurrency('cny')}
                >
                  CNY (¥)
                </button>
              </div>
            </div>
          </div>

          <div className={styles.planGrid}>
            {PLAN_CATALOG.map((plan) => {
              const planCopy = copy.plans[plan.id]
              const pricing = plan.prices[currency]
              const monthlyEquivalent = plan.paid
                ? (interval === 'year' ? pricing.year / 12 : pricing.month)
                : 0
              const monthlyNote = currency === 'cny' ? copy.billedMonthlyPrepaid : copy.billedMonthly
              const billingNote = !plan.paid
                ? copy.forever
                : interval === 'year'
                  ? formatPricingText(copy.billedYearly, {
                      total: formatMoney(pricing.year, currency, lang),
                      save: pricing.savePercent,
                    })
                  : monthlyNote

              const ctaHref = plan.paid ? paidPlanHref : releasesPath

              return (
                <article
                  key={plan.id}
                  className={`${styles.planCard} ${plan.highlight ? styles.planHighlight : ''}`}
                >
                  <div className={styles.planHeader}>
                    <div className={styles.planTitleRow}>
                      <h2>{planCopy.name}</h2>
                      {plan.highlight ? (
                        <span className={styles.popularBadge}>{copy.popularBadge}</span>
                      ) : null}
                    </div>
                    {planCopy.desc ? <p className={styles.planDesc}>{planCopy.desc}</p> : null}
                  </div>

                  <div className={styles.priceBlock}>
                    <div className={styles.priceRow}>
                      <span className={styles.priceAmount}>
                        {plan.paid ? formatMoney(monthlyEquivalent, currency, lang) : copy.freePrice}
                      </span>
                      {plan.paid ? <span className={styles.priceUnit}>{copy.perMonth}</span> : null}
                    </div>
                    <p className={styles.billingNote}>{billingNote}</p>
                  </div>

                  <div className={styles.creditsBadge}>
                    {formatPricingText(copy.creditsPerMonth, {
                      credits: formatNumber(plan.monthlyCredits, lang),
                    })}
                  </div>

                  <ul className={styles.featureList}>
                    {planCopy.features.map((feature) => (
                      <li key={feature}>
                        <CheckIcon />
                        <span>{lang === 'en' ? feature.replace(/ (?=\S+$)/, '\u00a0') : feature}</span>
                      </li>
                    ))}
                  </ul>

                  <a
                    href={ctaHref}
                    onClick={plan.paid ? () => setPreferredBillingTab('') : undefined}
                    className={`btn ${plan.highlight ? 'btn-primary' : 'btn-secondary'} ${styles.planCta}`}
                  >
                    {planCopy.cta}
                  </a>
                </article>
              )
            })}
          </div>
        </div>
      </section>

      <section className={styles.openSourceSection} id="open-source">
        <div className="container">
          <div className={styles.openSourceBox}>
            <div className={styles.sectionHead}>
              {copy.openSource.eyebrow ? <span className={styles.sectionEyebrow}>{copy.openSource.eyebrow}</span> : null}
              <h2>{copy.openSource.title}</h2>
            </div>
            <div className={styles.byokGrid}>
              {copy.openSource.cards.map((card) => {
                const isGithub = card.kind === 'github'
                const href = isGithub
                  ? apiURL('/go/github/repository?placement=pricing_opensource')
                  : localizedPath(offlineGuideLang, '/blog/local-models-offline-voice-typing')
                return (
                  <div key={card.title} className={styles.byokCard}>
                    <h3>{card.title}</h3>
                    <p>{card.desc}</p>
                    <a
                      href={href}
                      className={styles.byokLink}
                      {...(isGithub
                        ? {
                            target: '_blank',
                            rel: 'noopener',
                            onClick: (event) => trackedRedirect(event, 'github_click', '/go/github/repository', 'pricing_opensource', { asset_key: 'repository' }),
                          }
                        : {})}
                    >
                      {card.linkLabel}
                      <span aria-hidden="true">→</span>
                    </a>
                  </div>
                )
              })}
            </div>
          </div>
        </div>
      </section>

      <section className={styles.packsSection} id="credit-packs">
        <div className="container">
          <div className={styles.sectionHead}>
            {copy.packs.eyebrow ? <span className={styles.sectionEyebrow}>{copy.packs.eyebrow}</span> : null}
            <h2>{copy.packs.title}</h2>
            {copy.packs.subtitle ? <p>{copy.packs.subtitle}</p> : null}
          </div>
          <div className={styles.packGrid}>
            {CREDIT_PACK_CATALOG.map((pack) => (
              <div key={pack.id} className={styles.packCard}>
                <div className={styles.packCredits}>
                  {formatPricingText(copy.packs.creditsLabel, {
                    credits: formatNumber(pack.credits, lang),
                  })}
                </div>
                <div className={styles.packPrice}>
                  {formatMoney(pack[currency], currency, lang)}
                </div>
                {copy.packs.validity ? <div className={styles.packValidity}>{copy.packs.validity}</div> : null}
              </div>
            ))}
          </div>
          <div className={styles.packsAction}>
            <a
              href={creditsPackHref}
              onClick={!isSignedIn && canSignIn ? () => setPreferredBillingTab('credits') : undefined}
              className="btn btn-secondary"
            >
              {creditsPackLabel}
            </a>
          </div>
        </div>
      </section>

      <section className={styles.faqSection} id="pricing-faq">
        <div className="container">
          <div className={styles.faqInner}>
            <h2>{copy.faq.title}</h2>
            <div className={styles.faqList}>
              {copy.faq.items.map((item) => (
                <details key={item.q} className={styles.faqItem}>
                  <summary>{item.q}</summary>
                  <p>{item.a}</p>
                </details>
              ))}
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}

function CheckIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path
        d="M3.25 8.5L6.5 11.75L12.75 4.5"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}
