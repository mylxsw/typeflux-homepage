import { useI18n } from '../../i18n/index.jsx'
import { getLatestReleaseMeta } from '../../lib/releaseMeta'
import Faq from '../Faq'
import AgentShowcase from './AgentShowcase'
import CaptureShowcase from './CaptureShowcase'
import ClipboardShowcase from './ClipboardShowcase'
import { CustomSection, MoreTools, Replaces } from './Extras'
import FeatureSection from './FeatureSection'
import Hero from './Hero'
import LauncherShowcase from './LauncherShowcase'
import { VoiceVisual } from './Mockups'
import RingShowcase from './RingShowcase'
import { Closing, PrivacySection } from './Sections'
import { ENTRANCES } from './homeModel'
import { getHomeCopy } from './homeCopy'

const entrance = Object.fromEntries(ENTRANCES.map((item) => [item.id, item]))

export default function HomePage() {
  const { lang } = useI18n()
  const copy = getHomeCopy(lang)
  const latestVersion = getLatestReleaseMeta()?.version || ''

  return (
    <main>
      <Hero
        copy={copy.hero}
        ringCopy={copy.ring}
        ui={copy.ui}
        demo={copy.agent.demo}
        placeholder={copy.launcher.placeholder}
        lang={lang}
        version={latestVersion}
      />
      <Replaces copy={copy.replaces} />
      <LauncherShowcase copy={copy.launcher} ui={copy.ui} lang={lang} />
      <RingShowcase copy={copy.ring} ui={copy.ui} />
      <CaptureShowcase copy={copy.capture} ui={copy.ui} />
      <ClipboardShowcase copy={copy.clipboard} ui={copy.ui} />
      <MoreTools copy={copy.more} />
      <AgentShowcase copy={copy.agent} ui={copy.ui} />
      <CustomSection copy={copy.custom} />
      <FeatureSection id="voice" entrance={entrance.voice} copy={copy.voice} tinted>
        <VoiceVisual copy={copy.voice} ui={copy.ui} />
      </FeatureSection>
      <PrivacySection copy={copy.privacy} />
      <Faq />
      <Closing copy={copy.closing} iosCopy={copy.ios} lang={lang} />
    </main>
  )
}
