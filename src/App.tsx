import './App.css'

const appStoreUrl = 'https://apps.apple.com/app/id6769540217'
const supportAddress = 'buffers-deposit-8v@icloud.com'
const supportEmail = `mailto:${supportAddress}?subject=LUT%20Designer%20Support`

const privacySections = [
  {
    title: 'App Analytics',
    body: 'LUT Designer uses Firebase Analytics to understand general app usage, such as launches, selected tabs, import and export actions, and feature interactions. This helps us improve reliability and prioritize product work.',
  },
  {
    title: 'Crash Reporting',
    body: 'LUT Designer uses Firebase Crashlytics to collect crash reports and diagnostic information when the app encounters a problem. Crash data may include device and OS information, app version, crash logs, and technical context needed to diagnose the issue.',
  },
  {
    title: 'Media and Projects',
    body: 'Your imported photos, videos, project files, LUTs, and edits are stored locally on your device. LUT Designer does not upload your media or project contents to our servers for processing.',
  },
  {
    title: 'Third-Party Services',
    body: 'Analytics and crash reporting are processed by Firebase, a Google service. These services may process technical identifiers and diagnostics according to their own privacy and security practices.',
  },
  {
    title: 'Local Data Security',
    body: 'Because media and projects are stored on your device, their security depends on the security of your device. We recommend protecting your device with a strong password or biometric authentication.',
  },
  {
    title: 'Changes to This Privacy Policy',
    body: 'We may update this Privacy Policy from time to time. You are advised to review this Privacy Policy periodically for any changes.',
  },
]

function PhoneVisual() {
  return (
    <div className="phoneShell" aria-label="LUT Designer color grading preview">
      <div className="phoneBar">
        <span />
      </div>
      <div className="previewStack">
        <div className="previewImage">
          <div className="sun" />
          <div className="ridge ridgeOne" />
          <div className="ridge ridgeTwo" />
          <div className="gradeSplit" />
        </div>
        <div className="toolStrip">
          {['Exp', 'Temp', 'Tint', 'Sat'].map((label, index) => (
            <div className="tool" key={label}>
              <span>{label}</span>
              <i style={{ width: `${42 + index * 12}%` }} />
            </div>
          ))}
        </div>
        <div className="lutGrid">
          {['Apple Log', 'Cine 709', 'LogC4', 'S-Log3'].map((label, index) => (
            <div className="lutSwatch" key={label}>
              <b style={{ backgroundPositionX: `${index * 30}%` }} />
              <span>{label}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

function HomePage() {
  return (
    <>
      <header className="siteNav">
        <a className="brandMark" href="/">
          <img src="/app-icon.png" alt="" />
          <span>LUT Designer</span>
        </a>
        <nav>
          <a href="#workflow">Workflow</a>
          <a href="/support">Support</a>
          <a href="/privacy">Privacy</a>
        </nav>
      </header>

      <main>
        <section className="heroSection">
          <div className="heroBackdrop" />
          <div className="heroCopy">
            <img className="heroIcon" src="/app-icon.png" alt="LUT Designer app icon" />
            <p className="kicker">Video Looks & Filters</p>
            <h1>LUT Designer</h1>
            <p className="heroLead">
              A fast color grading workspace for building looks, testing them on real media, and exporting .cube LUTs from iPhone.
            </p>
            <div className="heroActions">
              <a className="primaryAction" href={appStoreUrl}>
                View on App Store
              </a>
              <a className="secondaryAction" href="#workflow">
                See workflow
              </a>
            </div>
          </div>
          <div className="heroVisual" aria-hidden="true">
            <PhoneVisual />
            <div className="floatingControl exposure">
              <span>Exposure</span>
              <b>+0.7</b>
            </div>
            <div className="floatingControl cube">
              <span>Export</span>
              <b>.cube</b>
            </div>
          </div>
        </section>

        <section className="workflowSection" id="workflow">
          <div className="sectionIntro">
            <p className="kicker">Built for creators</p>
            <h2>Grade photos and videos without sending your footage anywhere.</h2>
          </div>
          <div className="workflowGrid">
            <article>
              <span>01</span>
              <h3>Import media</h3>
              <p>Start with photos or videos from your library and preview adjustments against real footage.</p>
            </article>
            <article>
              <span>02</span>
              <h3>Build the look</h3>
              <p>Tune exposure, test stock transforms, compare looks, and keep projects local on device.</p>
            </article>
            <article>
              <span>03</span>
              <h3>Export everywhere</h3>
              <p>Save graded images, videos, stills, CDL values, or .cube LUT files for another workflow.</p>
            </article>
          </div>
        </section>

        <section className="detailSection">
          <div className="detailVisual" aria-hidden="true">
            <div className="filmRail">
              {Array.from({ length: 7 }).map((_, index) => (
                <span key={index} />
              ))}
            </div>
            <div className="cubePanel">
              <p>33 x 33 x 33</p>
              <strong>LUT cube ready</strong>
            </div>
          </div>
          <div className="detailCopy">
            <p className="kicker">Private by design</p>
            <h2>Your projects stay on your device.</h2>
            <p>
              LUT Designer is made for quick look development, not cloud processing. Media and edits remain under your control.
            </p>
          </div>
        </section>

        <section className="finalCta">
          <p className="kicker">Coming to the App Store</p>
          <h2>Make looks you can actually take with you.</h2>
          <a className="primaryAction" href={appStoreUrl}>
            View on App Store
          </a>
        </section>
      </main>
    </>
  )
}

function SupportPage() {
  return (
    <main className="plainPage">
      <a className="backLink" href="/">LUT Designer</a>
      <h1>Support</h1>
      <p>
        For help with LUT Designer, email Spencer with the device model, iOS version, and a short description of what happened.
      </p>
      <a className="primaryAction" href={supportEmail}>
        Email support
      </a>
    </main>
  )
}

function PrivacyPage() {
  return (
    <main className="plainPage privacyPage">
      <a className="backLink" href="/">LUT Designer</a>
      <p className="kicker">Effective Date: May 14, 2026</p>
      <h1>Privacy Policy</h1>
      <p>
        LUT Designer is a color grading and LUT creation app. This policy explains how the app handles analytics, diagnostics, media, and project data.
      </p>
      <div className="privacyList">
        {privacySections.map((section) => (
          <section key={section.title}>
            <h2>{section.title}</h2>
            <p>{section.body}</p>
          </section>
        ))}
      </div>
      <p>
        Contact: <a href={supportEmail}>{supportAddress}</a>
      </p>
    </main>
  )
}

function App() {
  const path = window.location.pathname

  if (path === '/support') {
    return <SupportPage />
  }

  if (path === '/privacy') {
    return <PrivacyPage />
  }

  return <HomePage />
}

export default App
