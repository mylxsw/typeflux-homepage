import Heading, { Reveal } from './Heading'
import RingStage from './RingStage'
import { ENTRANCES } from './homeModel'
import styles from './Showcase.module.css'

const ringEntrance = ENTRANCES.find((entrance) => entrance.id === 'ring')

export default function RingShowcase({ copy, ui }) {
  return (
    <section className={styles.section} id="ring" data-accent="ring">
      <div className="container">
        <Heading badge={copy.badge} keys={ringEntrance} title={copy.title} subtitle={copy.subtitle} />
        <Reveal className={styles.ringStage}>
          <p className={styles.ringTry} id="ring-demo-hint">{copy.tryTitle}</p>
          <RingStage copy={copy} ui={ui} />
        </Reveal>
      </div>
    </section>
  )
}
