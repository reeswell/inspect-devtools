import { useEffect, useState } from 'react'
import { mountInspectDevtools } from '@inspect-devtools/client'
import { COPY, INSTALL_TABS, type DemoLocale } from './demoData'

export default function App() {
  const [locale, setLocale] = useState<DemoLocale>(() => {
    if (typeof window !== 'undefined' && window.location.search.includes('lang=zh'))
      return 'zh'
    return 'en'
  })
  const [copiedText, setCopiedText] = useState<string>('')
  const [copiedImageUrl, setCopiedImageUrl] = useState<string>('')
  const [activeTabId, setActiveTabId] = useState<string>('react')
  const [cmdCopied, setCmdCopied] = useState(false)
  const [aiPolished, setAiPolished] = useState(false)

  const t = COPY[locale]
  const activeTab = INSTALL_TABS.find(tab => tab.id === activeTabId) ?? INSTALL_TABS[0]

  useEffect(() => {
    mountInspectDevtools({
      framework: 'react',
      theme: 'dark',
      copyRoute: true,
      copyFormat: 'mention',
      copyLineColumn: true,
      copyMentionPrefix: '',
      openOnClick: false,
      projectRoot: '/workspace/saas-web',
      sourceRoot: '/workspace/saas-web',
      editorProtocol: 'cursor',
      openInEditor: 'cursor',
      endpoints: {
        openInEditor: '/__inspect-devtools__/open-in-editor',
      },
    })

    // Mirror clipboard writes into the live preview panel so visitors see the exact output immediately
    const clipboard = navigator.clipboard as Clipboard & {
      __inspectPatched?: boolean
    }
    if (clipboard && !clipboard.__inspectPatched) {
      clipboard.__inspectPatched = true
      const origWriteText = clipboard.writeText?.bind(clipboard)
      const origWrite = clipboard.write?.bind(clipboard)

      if (origWriteText) {
        clipboard.writeText = async (text: string) => {
          setCopiedText(text)
          try {
            return await origWriteText(text)
          }
          catch {
            // Allow demo preview even when browser clipboard permission is denied
          }
        }
      }

      if (origWrite) {
        clipboard.write = async (items: ClipboardItems) => {
          for (const item of items) {
            if (item.types.includes('image/png')) {
              const blob = await item.getType('image/png')
              const nextUrl = URL.createObjectURL(blob)
              setCopiedImageUrl((prev) => {
                if (prev)
                  URL.revokeObjectURL(prev)
                return nextUrl
              })
            }
            if (item.types.includes('text/plain')) {
              const textBlob = await item.getType('text/plain')
              setCopiedText(await textBlob.text())
            }
          }
          try {
            return await origWrite(items)
          }
          catch {
            // Allow demo preview even when browser clipboard permission is denied
          }
        }
      }
    }
  }, [])

  const triggerInspectToggle = () => {
    const inspectBtn = document.querySelector<HTMLButtonElement>('.dock-button--inspect')
    inspectBtn?.click()
  }

  const handleCopyInstall = async () => {
    setCmdCopied(true)
    try {
      await navigator.clipboard?.writeText(activeTab.installCmd)
    }
    catch {}
    setTimeout(() => setCmdCopied(false), 1600)
  }

  return (
    <div className="demo-shell">
      {/* Top Bar (excluded from inspector via data-inspect-devtools) */}
      <header className="demo-topbar" data-inspect-devtools="true">
        <div className="demo-brand">
          <span className="demo-logo-dot" />
          <strong>Inspect Devtools</strong>
          <span className="demo-pill">{t.badge}</span>
        </div>
        <div className="demo-topbar-actions">
          <button
            type="button"
            className="demo-lang-btn"
            onClick={() => setLocale(locale === 'en' ? 'zh' : 'en')}
          >
            {locale === 'en' ? '中文' : 'EN'}
          </button>
          <a
            className="demo-gh-link"
            href="https://github.com/reeswell/inspect-devtools"
            target="_blank"
            rel="noreferrer"
          >
            {t.github} ↗
          </a>
        </div>
      </header>

      <main className="demo-main">
        {/* Left: Interactive Inspectable SaaS App */}
        <section className="demo-canvas-wrap">
          <div className="demo-hero-strip" data-inspect-devtools="true">
            <h1>{t.heroTitle}</h1>
            <p>{t.heroSub}</p>
            <div className="demo-hero-cta">
              <button type="button" className="btn-primary" onClick={triggerInspectToggle}>
                {t.startInspectBtn}
              </button>
              <button
                type="button"
                className="btn-secondary"
                onClick={() => setAiPolished(v => !v)}
              >
                {aiPolished ? t.resetFixBtn : t.simulateFixBtn}
              </button>
            </div>
          </div>

          {/* Target SaaS Dashboard (Inspectable!) */}
          <div
            className={`saas-app ${aiPolished ? 'saas-app--polished' : ''}`}
            data-inspect-devtools-component="App"
            data-inspect-devtools-source="/workspace/saas-web/src/App.tsx:14:5"
          >
            <div
              className="saas-nav"
              data-inspect-devtools-component="DashboardHeader"
              data-inspect-devtools-source="/workspace/saas-web/src/components/DashboardHeader.tsx:18:7"
            >
              <div className="saas-nav-left">
                <span className="saas-workspace-badge">Acme Analytics</span>
                <span className="saas-route-chip">/dashboard</span>
              </div>
              <div className="saas-nav-actions">
                <button
                  type="button"
                  className="saas-filter-btn"
                  data-inspect-devtools-component="DateRangePicker"
                  data-inspect-devtools-source="/workspace/saas-web/src/components/DateRangePicker.tsx:29:9"
                >
                  Last 7 days
                </button>
                <button
                  type="button"
                  className="saas-upgrade-btn"
                  data-inspect-devtools-component="UpgradeButton"
                  data-inspect-devtools-source="/workspace/saas-web/src/components/UpgradeButton.tsx:12:5"
                >
                  {aiPolished ? 'Deploy Pro ✨' : 'Upgrade Plan'}
                </button>
              </div>
            </div>

            <div
              className="saas-metrics-grid"
              data-inspect-devtools-component="MetricsGrid"
              data-inspect-devtools-source="/workspace/saas-web/src/pages/DashboardPage.tsx:42:9"
            >
              <article
                className="saas-card"
                data-inspect-devtools-component="MetricCard"
                data-inspect-devtools-source="/workspace/saas-web/src/components/MetricCard.tsx:15:5"
              >
                <span className="saas-card-label">Monthly Active Devs</span>
                <strong className="saas-card-value">24,810</strong>
                <span className="saas-card-trend saas-card-trend--up">+18.4% vs last week</span>
              </article>

              <article
                className="saas-card"
                data-inspect-devtools-component="ConversionCard"
                data-inspect-devtools-source="/workspace/saas-web/src/components/ConversionCard.tsx:21:5"
              >
                <span className="saas-card-label">AI Fix Acceptance</span>
                <strong className="saas-card-value">94.2%</strong>
                <span className="saas-card-trend saas-card-trend--up">+6.1% with @file context</span>
              </article>

              <article
                className="saas-card"
                data-inspect-devtools-component="LatencyCard"
                data-inspect-devtools-source="/workspace/saas-web/src/components/LatencyCard.tsx:19:5"
              >
                <span className="saas-card-label">Debug Time Saved</span>
                <strong className="saas-card-value">4.6 hrs</strong>
                <span className="saas-card-trend">per engineer / week</span>
              </article>
            </div>

            <div
              className="saas-checkout-banner"
              data-inspect-devtools-component="PromoBanner"
              data-inspect-devtools-source="/workspace/saas-web/src/components/PromoBanner.tsx:11:5"
            >
              <div>
                <strong>{aiPolished ? 'Zero-Config AI Context Ready' : 'Need faster UI iterations?'}</strong>
                <p>
                  {aiPolished
                    ? 'Marquee-selected components now include exact line:column & background-aware PNG.'
                    : 'Marquee-select multiple cards with Shift+Drag to test batch AI context copy.'}
                </p>
              </div>
              <button
                type="button"
                className="saas-banner-cta"
                data-inspect-devtools-component="BannerActionButton"
                data-inspect-devtools-source="/workspace/saas-web/src/components/BannerActionButton.tsx:8:5"
              >
                {aiPolished ? 'Shipped ✓' : 'Run Audit'}
              </button>
            </div>
          </div>
        </section>

        {/* Right: Live Clipboard Output & Quick Setup (excluded from inspector) */}
        <aside className="demo-sidebar" data-inspect-devtools="true">
          <div className="sidebar-card">
            <h2>{t.quickStepsTitle}</h2>
            <ol className="steps-list">
              {t.quickSteps.map((step, i) => (
                <li key={i}>{step}</li>
              ))}
            </ol>
          </div>

          <div className="sidebar-card">
            <div className="sidebar-card-head">
              <h2>{t.previewTitle}</h2>
              {copiedText && <span className="live-dot">LIVE</span>}
            </div>
            {copiedText
              ? <pre className="code-output">{copiedText}</pre>
              : <p className="empty-hint">{t.previewEmpty}</p>}
          </div>

          <div className="sidebar-card">
            <h2>{t.cropTitle}</h2>
            {copiedImageUrl
              ? (
                  <div className="crop-preview-box">
                    <img src={copiedImageUrl} alt="Visual Crop PNG preview" />
                  </div>
                )
              : <p className="empty-hint">{t.cropEmpty}</p>}
          </div>

          <div className="sidebar-card">
            <h2>{t.installTitle}</h2>
            <div className="framework-tabs">
              {INSTALL_TABS.map(tab => (
                <button
                  key={tab.id}
                  type="button"
                  className={`framework-tab ${tab.id === activeTab.id ? 'is-active' : ''}`}
                  onClick={() => setActiveTabId(tab.id)}
                >
                  {tab.label}
                </button>
              ))}
            </div>
            <div className="install-cmd-row">
              <code>{activeTab.installCmd}</code>
              <button type="button" onClick={handleCopyInstall}>
                {cmdCopied ? t.copied : t.copyCmd}
              </button>
            </div>
            <div className="config-snippet-label">{activeTab.configTitle}</div>
            <pre className="code-output">{activeTab.configCode}</pre>
          </div>
        </aside>
      </main>
    </div>
  )
}
