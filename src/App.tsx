import { useEffect } from 'react'
import { initGoogleAnalytics, trackAppStoreClick } from './analytics'
import './App.css'

const appStoreUrl =
  'https://apps.apple.com/app/id6769540217?pt=587683&ct=lutdesigner_com&mt=8'
const supportAddress = 'buffers-deposit-8v@icloud.com'
const supportEmail = `mailto:${supportAddress}?subject=LUT%20Designer%20Support`
const siteOrigin = 'https://lutdesigner.com'

type PageMeta = {
  title: string
  description: string
  path: string
}

const pageMeta: Record<string, PageMeta> = {
  '/': {
    title: 'LUT Designer | iPhone Color Grading & .cube LUT Export',
    description:
      'LUT Designer is an iPhone color grading app for building video looks, previewing grades on real footage, and exporting .cube LUT files.',
    path: '/',
  },
  '/support': {
    title: 'Support | LUT Designer',
    description:
      'Get help with LUT Designer. Contact support for questions about color grading, .cube LUT export, imports, and app issues on iPhone.',
    path: '/support',
  },
  '/privacy': {
    title: 'Privacy Policy | LUT Designer',
    description:
      'Privacy Policy for LUT Designer. Learn how the iPhone color grading app handles analytics, crash reporting, media, and local project data.',
    path: '/privacy',
  },
}

function setMetaTag(selector: string, attribute: string, value: string) {
  const element = document.head.querySelector(selector)
  if (element) {
    element.setAttribute(attribute, value)
  }
}

function applyPageMeta(meta: PageMeta) {
  const url = `${siteOrigin}${meta.path === '/' ? '/' : meta.path}`

  document.title = meta.title
  setMetaTag('meta[name="description"]', 'content', meta.description)
  setMetaTag('link[rel="canonical"]', 'href', url)
  setMetaTag('meta[property="og:url"]', 'content', url)
  setMetaTag('meta[property="og:title"]', 'content', meta.title)
  setMetaTag('meta[property="og:description"]', 'content', meta.description)
  setMetaTag('meta[property="og:image"]', 'content', `${siteOrigin}/og.png`)
  setMetaTag('meta[name="twitter:title"]', 'content', meta.title)
  setMetaTag('meta[name="twitter:description"]', 'content', meta.description)
  setMetaTag('meta[name="twitter:image"]', 'content', `${siteOrigin}/og.png`)
}

function useRouteMeta(path: string) {
  useEffect(() => {
    applyPageMeta(pageMeta[path] ?? pageMeta['/'])
  }, [path])
}

const heroScreens = [
  {
    src: '/screenshots/editor-color-wheels.webp',
    alt: 'LUT Designer editor with color wheels and a cinematic video preview',
  },
  {
    src: '/screenshots/lut-library.webp',
    alt: 'LUT Designer library showing imported and stock LUTs',
  },
  {
    src: '/screenshots/projects.webp',
    alt: 'LUT Designer projects screen with recent media projects',
  },
]

const workflowSteps = [
  {
    label: 'Import',
    title: 'Start from real footage.',
    body: 'Bring in photos or videos, keep projects local, and judge every adjustment against the media you actually shot.',
    image: '/screenshots/projects.webp',
    alt: 'Projects screen in LUT Designer',
  },
  {
    label: 'Design',
    title: 'Shape the look by hand.',
    body: 'Tune exposure, color wheels, grain, curves, and LUT strength in a focused editor made for quick iteration.',
    image: '/screenshots/editor-basics.webp',
    alt: 'Basic adjustment controls in LUT Designer',
  },
  {
    label: 'Export',
    title: 'Take the grade anywhere.',
    body: 'Export graded media, CDL values, and .cube LUT files for the rest of your camera and post-production workflow.',
    image: '/screenshots/cube-file.webp',
    alt: 'Cube export screen in LUT Designer',
  },
]

const featureScreens = [
  { src: '/screenshots/editor-lut.webp', label: 'LUT strength' },
  { src: '/screenshots/edit-grain.webp', label: 'Film grain' },
  { src: '/screenshots/lut-card.webp', label: 'LUT details' },
  { src: '/screenshots/cube-details.webp', label: 'Cube metadata' },
  { src: '/screenshots/lut-library-2.webp', label: 'Library view' },
]

const faqItems = [
  {
    question: 'What is a .cube LUT file?',
    answer:
      'A .cube file stores a color transform that compatible cameras, monitors, and editing apps can apply to an image. LUT Designer exports portable .cube LUTs for use beyond the iPhone.',
  },
  {
    question: 'Can I preview a LUT on my own footage?',
    answer:
      'Yes. Import a photo or video, adjust the grade against your real media, and preview LUT strength before exporting the finished look.',
  },
  {
    question: 'Which grading controls are included?',
    answer:
      'LUT Designer includes exposure and color controls, color wheels, curves, film grain, LUT strength, and tools for organizing imported and custom looks.',
  },
  {
    question: 'Where are projects and media stored?',
    answer:
      'Imported media, LUTs, projects, and edits stay locally on your device. LUT Designer does not upload project contents for cloud processing.',
  },
]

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

function Screenshot({
  src,
  alt,
  className = '',
  loading = 'lazy',
  fetchPriority,
  width = 784,
  height = 1600,
}: {
  src: string
  alt: string
  className?: string
  loading?: 'eager' | 'lazy'
  fetchPriority?: 'high' | 'low' | 'auto'
  width?: number
  height?: number
}) {
  return (
    <img
      className={`screenImage ${className}`}
      src={src}
      alt={alt}
      width={width}
      height={height}
      loading={loading}
      decoding="async"
      fetchPriority={fetchPriority}
    />
  )
}

function HomePage() {
  return (
    <>
      <header className="siteNav">
        <a className="brandMark" href="/">
          <img src="/app-icon.webp" alt="LUT Designer" width={34} height={34} />
          <span>LUT Designer</span>
        </a>
        <nav>
          <a href="#workflow">Workflow</a>
          <a href="#library">Library</a>
          <a href="/support">Support</a>
          <a href="/privacy">Privacy</a>
        </nav>
      </header>

      <main>
        <section className="heroSection">
          <div className="heroCopy">
            <img
              className="heroIcon"
              src="/app-icon.webp"
              alt="LUT Designer app icon"
              width={72}
              height={72}
              decoding="async"
              fetchPriority="high"
            />
            <p className="kicker">Video Looks & Filters</p>
            <h1>LUT Designer</h1>
            <p className="heroLead">
              Build cinematic looks on iPhone, test them on real media, and export the LUTs you need for the rest of your workflow.
            </p>
            <div className="heroActions">
              <a
                className="primaryAction"
                href={appStoreUrl}
                onClick={() => trackAppStoreClick('hero')}
              >
                View on App Store
              </a>
              <a className="secondaryAction" href="#workflow">
                See the app
              </a>
            </div>
          </div>

          <div className="heroScreens" aria-label="LUT Designer app screens">
            {heroScreens.map((screen, index) => (
              <Screenshot
                key={screen.src}
                src={screen.src}
                alt={screen.alt}
                className={`heroScreen heroScreen${index + 1}`}
                loading={index === 0 ? 'eager' : 'lazy'}
                fetchPriority={index === 0 ? 'high' : 'low'}
              />
            ))}
          </div>
        </section>

        <section className="workflowSection" id="workflow">
          <div className="sectionIntro">
            <p className="kicker">Grade on device</p>
            <h2>Everything you need to make a look, from first import to final cube.</h2>
          </div>

          <div className="workflowStack">
            {workflowSteps.map((step) => (
              <article className="workflowStep" key={step.title}>
                <div className="stepCopy">
                  <p className="stepLabel">{step.label}</p>
                  <h3>{step.title}</h3>
                  <p>{step.body}</p>
                </div>
                <Screenshot src={step.image} alt={step.alt} />
              </article>
            ))}
          </div>
        </section>

        <section className="librarySection" id="library">
          <div className="libraryCopy">
            <p className="kicker">LUT library</p>
            <h2>Stock transforms, custom looks, and export details stay close at hand.</h2>
            <p>
              Browse camera transforms, inspect LUT metadata, adjust strength, and turn your edit into files ready for other apps.
            </p>
          </div>
          <div className="screenRail" aria-label="More LUT Designer screens">
            {featureScreens.map((screen) => (
              <figure key={screen.src}>
                <Screenshot src={screen.src} alt={`${screen.label} screen in LUT Designer`} />
                <figcaption>{screen.label}</figcaption>
              </figure>
            ))}
          </div>
        </section>

        <section className="privacyBand">
          <div>
            <p className="kicker">Private by design</p>
            <h2>Your media stays on your device.</h2>
          </div>
          <p>
            LUT Designer is built for local look development, not cloud processing. Imported footage, projects, and edits remain under your control.
          </p>
        </section>

        <section className="faqSection" id="faq" aria-labelledby="faq-title">
          <div className="faqIntro">
            <p className="kicker">LUT workflow basics</p>
            <h2 id="faq-title">Questions about designing and exporting LUTs.</h2>
          </div>
          <div className="faqList">
            {faqItems.map((item) => (
              <details key={item.question}>
                <summary>{item.question}</summary>
                <p>{item.answer}</p>
              </details>
            ))}
          </div>
        </section>

        <section className="finalCta">
          <p className="kicker">LUT Designer</p>
          <h2>Make looks you can actually take with you.</h2>
          <a
            className="primaryAction"
            href={appStoreUrl}
            onClick={() => trackAppStoreClick('final_cta')}
          >
            View on App Store
          </a>
        </section>
      </main>

      <footer className="siteFooter">
        <a href="#workflow">Workflow</a>
        <a href="#faq">LUT FAQ</a>
        <a href="/support">Support</a>
        <a href="/privacy">Privacy</a>
      </footer>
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
      <nav className="plainPageNav" aria-label="LUT Designer pages">
        <a href="/">Product overview</a>
        <a href="/privacy">Privacy policy</a>
      </nav>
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
      <nav className="plainPageNav" aria-label="LUT Designer pages">
        <a href="/">Product overview</a>
        <a href="/support">Support</a>
      </nav>
    </main>
  )
}

function App() {
  const path = window.location.pathname.replace(/\/$/, '') || '/'
  useRouteMeta(path === '/support' || path === '/privacy' ? path : '/')

  useEffect(() => {
    initGoogleAnalytics()
  }, [])

  if (path === '/support') {
    return <SupportPage />
  }

  if (path === '/privacy') {
    return <PrivacyPage />
  }

  return <HomePage />
}

export default App
