import { useEffect, useMemo, useState } from 'react'
import { useI18n } from '../../i18n/index.jsx'
import { fetchLatestRelease, toReleaseDownloadInfo } from '../../lib/releaseApi'
import { getLatestReleaseMeta } from '../../lib/releaseMeta'
import Faq from '../Faq'
import AgentShowcase from './AgentShowcase'
import CaptureShowcase from './CaptureShowcase'
import ClipboardShowcase from './ClipboardShowcase'
import { CustomSection, MoreTools, Replaces } from './Extras'
import FeatureSection from './FeatureSection'
import FormsGallery from './FormsGallery'
import Hero from './Hero'
import LauncherShowcase from './LauncherShowcase'
import { VoiceVisual } from './Mockups'
import RingShowcase from './RingShowcase'
import { Closing, Entrances, PrivacySection, Scenarios } from './Sections'
import { ENTRANCES } from './homeModel'
import { getHomeCopy } from './homeCopy'

const entrance = Object.fromEntries(ENTRANCES.map((item) => [item.id, item]))

function resolveDownloadInfo(baseMeta, apiInfo, lang) {
  const merged = {
    version: apiInfo?.version || baseMeta?.version || '',
    downloadUrlCN: apiInfo?.downloadUrlCN || '',
    downloadUrlGlobal: apiInfo?.downloadUrlGlobal || baseMeta?.downloadUrlGlobal || '',
    intelDownloadUrlCN: apiInfo?.intelDownloadUrlCN || '',
    intelDownloadUrlGlobal: apiInfo?.intelDownloadUrlGlobal || baseMeta?.intelDownloadUrlGlobal || '',
  }
  const version = merged.version
    ? (merged.version.startsWith('v') ? merged.version : `v${merged.version}`)
    : ''
  const preferCN = lang === 'zh-CN'
  const pick = (cnUrl, globalUrl) => {
    if (preferCN && cnUrl) return { url: cnUrl, channel: 'cn' }
    if (globalUrl) return { url: globalUrl, channel: 'global' }
    if (cnUrl) return { url: cnUrl, channel: 'cn' }
    return { url: '', channel: 'global' }
  }
  return {
    version,
    arm64: pick(merged.downloadUrlCN, merged.downloadUrlGlobal),
    intel: pick(merged.intelDownloadUrlCN, merged.intelDownloadUrlGlobal),
  }
}

// The home page leads with what Typeflux replaces and its four entry points,
// then walks through the agent, launcher, display forms, voice, capture,
// clipboard, ring, smaller tools and extensibility before privacy and FAQ.
export default function HomePage() {
  const { lang } = useI18n()
  const copy = getHomeCopy(lang)
  const [apiDownloads, setApiDownloads] = useState(null)

  useEffect(() => {
    if (typeof fetch !== 'function') return undefined
    const controller = new AbortController()
    fetchLatestRelease(controller.signal)
      .then((release) => setApiDownloads(toReleaseDownloadInfo(release)))
      .catch(() => {})
    return () => controller.abort()
  }, [])

  const downloadInfo = useMemo(
    () => resolveDownloadInfo(getLatestReleaseMeta(), apiDownloads, lang),
    [apiDownloads, lang],
  )

  return (
    <main>
      <Hero
        copy={copy.hero}
        ringCopy={copy.ring}
        ui={copy.ui}
        demo={copy.agent.demo}
        placeholder={copy.launcher.placeholder}
        lang={lang}
        downloadInfo={downloadInfo}
      />
      <Replaces copy={copy.replaces} />
      <Entrances copy={copy.entrances} />
      <AgentShowcase copy={copy.agent} ui={copy.ui} />
      <LauncherShowcase copy={copy.launcher} ui={copy.ui} lang={lang} />
      <FormsGallery copy={copy.forms} ui={copy.ui} agentDemo={copy.agent.demo} />
      <FeatureSection id="voice" entrance={entrance.voice} copy={copy.voice} tinted>
        <VoiceVisual copy={copy.voice} ui={copy.ui} />
      </FeatureSection>
      <CaptureShowcase copy={copy.capture} ui={copy.ui} />
      <ClipboardShowcase copy={copy.clipboard} ui={copy.ui} />
      <RingShowcase copy={copy.ring} ui={copy.ui} />
      <MoreTools copy={copy.more} />
      <CustomSection copy={copy.custom} />
      <Scenarios copy={copy.scenarios} />
      <PrivacySection copy={copy.privacy} />
      <Faq />
      <Closing copy={copy.closing} iosCopy={copy.ios} lang={lang} downloadInfo={downloadInfo} />
    </main>
  )
}
