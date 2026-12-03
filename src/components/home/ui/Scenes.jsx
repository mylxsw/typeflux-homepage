import { FilesPanel } from './Launcher'
import { ChatWorkspace } from './Surfaces'
import styles from './Scenes.module.css'

// A light document window behind the overlays, like the app being typed into.
export function DocumentWindow({ title, children, className = '' }) {
  return (
    <div className={`${styles.document} ${className}`}>
      <div className={styles.documentBar}>
        <span className={styles.lights}><i /><i /><i /></span>
        <span>{title}</span>
      </div>
      <div className={styles.documentBody}>{children}</div>
    </div>
  )
}

function Lines({ count = 5 }) {
  return <span className={styles.lines}>{Array.from({ length: count }, (_, i) => <i key={i} />)}</span>
}

export function ChatScene({ variant, ui, demo }) {
  if (variant === 'workspace') {
    return <span className={styles.workspace}><ChatWorkspace ui={ui} demo={demo} /></span>
  }
  return (
    <>
      <DocumentWindow title={ui.voice.app} className={styles.dimmed}><Lines /></DocumentWindow>
      <div className={styles.launcherPanel}>
        <FilesPanel ui={ui} compact />
      </div>
    </>
  )
}
