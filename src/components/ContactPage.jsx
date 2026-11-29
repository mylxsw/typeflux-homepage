import { useEffect, useState } from 'react'
import { useI18n } from '../i18n/index.jsx'
import { trackedRedirect } from '../lib/analytics'
import { apiURL } from '../lib/api'
import { SUPPORT_EMAIL, getContactCopy } from './contactCopy'
import styles from './ContactPage.module.css'

export default function ContactPage() {
  const { lang } = useI18n()
  const copy = getContactCopy(lang)
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    if (!copied) return undefined
    const timer = setTimeout(() => setCopied(false), 2000)
    return () => clearTimeout(timer)
  }, [copied])

  const handleCopyEmail = async () => {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(SUPPORT_EMAIL)
        setCopied(true)
      }
    } catch {
      // Clipboard API may be blocked in insecure contexts.
    }
  }

  return (
    <main className={styles.page}>
      <section className={styles.hero}>
        <div className="container">
          <div className={styles.heroInner}>
            <span className={styles.eyebrow}>{copy.eyebrow}</span>
            <h1 className={styles.title}>{copy.title}</h1>
            <p className={styles.subtitle}>{copy.subtitle}</p>
          </div>

          <div className={styles.grid}>
            <article className={styles.card}>
              <h2>{copy.email.title}</h2>
              <p className={styles.desc}>{copy.email.desc}</p>
              <a href={`mailto:${SUPPORT_EMAIL}`} className={styles.emailLink}>
                {SUPPORT_EMAIL}
              </a>
              <div className={styles.actions}>
                <a href={`mailto:${SUPPORT_EMAIL}`} className="btn btn-primary">
                  {copy.email.action}
                </a>
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={handleCopyEmail}
                >
                  {copied ? copy.email.copied : copy.email.copy}
                </button>
              </div>
            </article>

            <article className={styles.card}>
              <h2>{copy.github.title}</h2>
              <p className={styles.desc}>{copy.github.desc}</p>
              <p className={styles.monoMeta}>github.com/mylxsw/typeflux/issues</p>
              <div className={styles.actions}>
                <a
                  href={apiURL('/go/github/issues?placement=contact_page')}
                  target="_blank"
                  rel="noopener"
                  onClick={(event) => trackedRedirect(event, 'github_click', '/go/github/issues', 'contact_page', { asset_key: 'issues' })}
                  className="btn btn-secondary"
                >
                  {copy.github.action}
                </a>
              </div>
            </article>
          </div>

          <section className={styles.socialCard}>
            <div className={styles.socialInfo}>
              <h2>{copy.social.title}</h2>
              <p className={styles.desc}>{copy.social.desc}</p>
              <ul className={styles.socialLinks}>
                <li>
                  <a href="https://x.com/mylxsw" target="_blank" rel="noopener">
                    {copy.social.x}
                    <span aria-hidden="true">↗</span>
                  </a>
                </li>
                <li>
                  <a href="https://github.com/mylxsw" target="_blank" rel="noopener">
                    {copy.social.github}
                    <span aria-hidden="true">↗</span>
                  </a>
                </li>
                <li>
                  <a href="https://gulu.ai" target="_blank" rel="noopener">
                    {copy.social.website}
                    <span aria-hidden="true">↗</span>
                  </a>
                </li>
              </ul>
            </div>

            <div className={styles.wechatBox}>
              <img
                src="/wechat.jpg"
                alt={copy.social.wechatTitle}
                className={styles.wechatQr}
                width="148"
                height="148"
                loading="lazy"
              />
              <div>
                <h3>{copy.social.wechatTitle}</h3>
                <p>{copy.social.wechatHint}</p>
              </div>
            </div>
          </section>
        </div>
      </section>
    </main>
  )
}
