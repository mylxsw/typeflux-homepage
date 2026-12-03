import { useScrollAnimation } from '../../hooks/useScrollAnimation'
import { Keys } from './Icon'
import styles from './FeatureSection.module.css'

// Splits a title on "\n" into lines without injecting markup.
export function MultilineTitle({ text }) {
  const lines = text.split('\n')
  return lines.map((line, i) => (
    <span key={line} className={styles.titleLine}>
      {line}
      {i < lines.length - 1 ? <br /> : null}
    </span>
  ))
}

export default function FeatureSection({ id, entrance, copy, tinted = false, accent, children }) {
  const [contentRef, contentVisible] = useScrollAnimation()
  const [visualRef, visualVisible] = useScrollAnimation()

  return (
    <section className={`${styles.section} ${tinted ? styles.tinted : ''}`} id={id} data-accent={accent || id}>
      <div className="container">
        <div className={styles.layout}>
          <div
            ref={contentRef}
            className={`${styles.content} animate-hidden ${contentVisible ? 'animate-visible' : ''}`}
          >
            <div className={styles.badgeRow}>
              <span className={styles.badge}>{copy.badge}</span>
              {entrance ? <Keys keys={entrance.keys} then={entrance.then} className={styles.keys} /> : null}
            </div>
            <h2 className={`section-title ${styles.title}`}>{copy.title}</h2>
            <p className="section-subtitle">{copy.subtitle}</p>
          </div>
          <div
            ref={visualRef}
            className={`${styles.visual} animate-hidden ${visualVisible ? 'animate-visible' : ''}`}
          >
            {children}
          </div>
        </div>
      </div>
    </section>
  )
}
