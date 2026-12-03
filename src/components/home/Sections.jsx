import { trackedRedirect } from '../../lib/analytics'
import { apiURL } from '../../lib/api'
import { localizedPath } from '../../lib/localePath'
import Heading, { Reveal } from './Heading'
import Icon from './Icon'
import { PRIVACY_ICONS } from './homeModel'
import styles from './Sections.module.css'

export function PrivacySection({ copy }) {
  return (
    <section className={styles.section} id="privacy">
      <div className="container">
        <Heading title={copy.title} />
        <ul className={styles.privacyGrid}>
          {copy.items.map((item, i) => (
            <li key={item.title} className={styles.privacyItem}>
              <span className={styles.privacyIcon}><Icon name={PRIVACY_ICONS[i] || 'check'} size={20} /></span>
              <div>
                <h3>{item.title}</h3>
                <p>{item.desc}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

export function Closing({ copy, iosCopy, lang }) {
  return (
    <section className={styles.closing}>
      <div className="container">
        <Reveal className={styles.iosBand} id="ios">
          <span className={styles.iosIcon}><Icon name="phone" size={26} /></span>
          <div>
            <span className={styles.iosBadge}>{iosCopy.badge}</span>
            <h2 className={styles.iosTitle}>{iosCopy.title}</h2>
            <p>{iosCopy.desc}</p>
          </div>
        </Reveal>
        <Reveal className={styles.cta}>
          <h2 className={styles.ctaTitle}>{copy.title}</h2>
          <p className={styles.ctaSubtitle}>{copy.subtitle}</p>
          <div className={styles.ctaActions}>
            <a href={localizedPath(lang, '/releases')} className="btn btn-primary btn-xl">{copy.download}</a>
            <a
              href={apiURL('/go/github/repository?placement=homepage_closing')}
              target="_blank"
              rel="noopener"
              onClick={(event) => trackedRedirect(event, 'github_click', '/go/github/repository', 'homepage_closing', { asset_key: 'repository' })}
              className="btn btn-secondary btn-xl"
            >
              {copy.github}
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
