import { useState } from 'react'
import Heading, { Reveal } from './Heading'
import Icon from './Icon'
import { AGENT_CAPABILITIES, AGENT_MODES, ENTRANCES } from './homeModel'
import { ChatWorkspace } from './ui/Surfaces'
import styles from './Showcase.module.css'

const agentEntrance = ENTRANCES.find((entrance) => entrance.id === 'agent')

export default function AgentShowcase({ copy, ui }) {
  const [mode, setMode] = useState('standard')

  return (
    <section className={styles.section} id="agent" data-accent="agent">
      <div className="container">
        <Heading badge={copy.badge} keys={agentEntrance} title={copy.title} />
        <Reveal className={styles.wide}>
          <ChatWorkspace ui={ui} demo={copy.demo} />
        </Reveal>
        <ul className={styles.featureLabels}>
          {AGENT_CAPABILITIES.map(({ id, icon }) => (
            <li key={id}>
              <Icon name={icon} size={16} />
              {copy.capabilities[id].title}
            </li>
          ))}
        </ul>
        <Reveal className={styles.permissions}>
          <h3 id="agent-modes-title">{copy.modesTitle}</h3>
          <div className={styles.modes} role="radiogroup" aria-labelledby="agent-modes-title">
            {AGENT_MODES.map((id) => (
              <button
                key={id}
                type="button"
                role="radio"
                aria-checked={mode === id}
                className={`${styles.mode} ${mode === id ? styles.modeActive : ''}`}
                onClick={() => setMode(id)}
              >
                <strong>{copy.modes[id].name}</strong>
                <span>{copy.modes[id].desc}</span>
              </button>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  )
}
