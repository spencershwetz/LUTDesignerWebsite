import { useTutorial } from './useTutorial'
import { StoreBadge } from './StoreBadge'
import { GradeComparison } from './GradeComparison'
import { Guide } from './Guides'
import { guides } from './guideContent'
import { useEffect } from 'react'
import { initGoogleAnalytics } from './analytics'
import './App.css'

const appStoreUrl =
  'https://apps.apple.com/app/id6769540217?pt=587683&ct=lutdesigner_com&mt=8'
const supportAddress = 'buffers-deposit-8v@icloud.com'
const supportEmail = `mailto:${supportAddress}?subject=LUT%20Designer%20Support`
const siteOrigin = 'https://lutdesigner.com'

const heroScreens = [
  {
    src: '/screenshots/paris-wheels.webp',
    alt: 'LUT Designer editor with color wheels and a photo of Paris at dusk',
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
    title: 'Pick a reference shot.',
    body: 'Import a photo or video from your library. Choose a frame with the lighting and colors you want to work with.',
    image: '/screenshots/projects.webp',
    alt: 'Projects screen in LUT Designer',
  },
  {
    label: 'Design',
    title: 'Shape the look by hand.',
    body: 'Set exposure, then use the color wheels and curves to adjust shadows, midtones and highlights. Preview the grade on your shot.',
    image: '/screenshots/editor-basics.webp',
    alt: 'Basic adjustment controls in LUT Designer',
  },
  {
    label: 'Export',
    title: 'Export a .cube file.',
    body: 'Save the color adjustments as a 3D LUT for a compatible camera, monitor or editor. To keep effects like film grain, export the graded photo or video.',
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
      'A .cube file is a lookup table (LUT) that maps input colors to output colors. Load it in a compatible camera, monitor or editing app to reuse a color grade on another shot.',
  },
  {
    question: 'Can I preview a LUT on my own footage?',
    answer:
      'Yes. Import a photo or video, adjust the grade against your real media, and preview LUT strength before exporting the finished look.',
  },
  {
    question: 'Can a .cube file include film grain?',
    answer:
      'A LUT maps individual colors. Film grain varies from pixel to pixel, so export the graded photo or video if you want to keep the texture.',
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

const homeSchema = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'SoftwareApplication',
      name: 'LUT Designer',
      alternateName: 'LUT Designer: Color Grading',
      identifier: '6769540217',
      operatingSystem: ['iOS', 'iPadOS'],
      applicationCategory: 'MultimediaApplication',
      offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
      installUrl: appStoreUrl,
      downloadUrl: appStoreUrl,
      url: `${siteOrigin}/`,
      image: `${siteOrigin}/app-icon.png`,
      screenshot: heroScreens.map(({ src }) => siteOrigin + src),
      description: 'Create and preview color grades on iPhone and iPad, then export 3D LUTs as .cube files.',
    },
    {
      '@type': 'FAQPage',
      mainEntity: faqItems.map(({ question, answer }) => ({
        '@type': 'Question',
        name: question,
        acceptedAnswer: { '@type': 'Answer', text: answer },
      })),
    },
  ],
}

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
  const workflow = useTutorial('workflow')
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(homeSchema).replace(/</g, '\\u003c') }}
      />
      <header className="siteNav">
        <a className="brandMark" href="/" aria-label="LUT Designer home">
          <img src="/app-icon.webp" alt="" width={34} height={34} />
          <span>LUT Designer</span>
        </a>
        <nav>
          <a href="#workflow">Workflow</a>
          <a href="#library">Library</a>
          <a href="/support/">Support</a>
          <a href="/privacy/">Privacy</a>
        </nav>
      </header>

      <main>
        <section className="heroSection">
          <div className="heroCopy">
            <p className="kicker">LUT maker for iPhone & iPad</p>
            <h1>LUT Designer</h1>
            <p className="heroLead">
              Grade a photo or video, preview the colors on your footage, then export a .cube LUT to use in your camera or editor.
            </p>
            <div className="heroActions">
              <StoreBadge href={appStoreUrl} location="hero" />
              <a className="secondaryAction" href="#workflow">
                How it works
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

        <GradeComparison />
        <section className="workflowSection" id="workflow">
          <div className="sectionIntro">
            <p className="kicker">Grade on device</p>
            <h2>How to create a LUT from a photo or video.</h2>
          </div>

          <div ref={workflow} className="workflowStack">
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
            <h2>Preview LUTs on your own footage.</h2>
            <p>
              Compare imported LUTs with built-in camera transforms. Adjust the strength of a look or inspect its color mapping in the 3D cube viewer.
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
            LUT Designer keeps your projects and edits on your iPhone or iPad. You can grade a clip without uploading it for processing.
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
          <h2>Create your first LUT.</h2>
          <StoreBadge href={appStoreUrl} location="final_cta" />
        </section>
      </main>

      <footer className="siteFooter">
        {guides.map(g => <a key={g.slug} href={'/' + g.slug + '/'}>{g.title}</a>)}
        <a href="#workflow">Workflow</a>
        <a href="#faq">LUT FAQ</a>
        <a href="/support/">Support</a>
        <a href="/privacy/">Privacy</a>
      </footer>
    </>
  )
}

function SupportPage() {
  return (
    <main className="plainPage">
      <a className="backLink" href="/">LUT Designer</a>
      <h1>LUT Designer support</h1>
      <p>
        For help with LUT Designer, email Spencer with your device model, system version, LUT Designer version, and a short description of what happened.
      </p>
      <a className="primaryAction" href={supportEmail}>
        Email support
      </a>
      <nav className="plainPageNav" aria-label="LUT Designer pages">
        <a href="/">Product overview</a>
        <a href="/privacy/">Privacy policy</a>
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
        <a href="/support/">Support</a>
      </nav>
    </main>
  )
}

function App({ path }: { path: string }) {
  useEffect(() => {
    initGoogleAnalytics()
  }, [])

  if (path === '/support') {
    return <SupportPage />
  }

  if (path === '/privacy') {
    return <PrivacyPage />
  }

  const guide = guides.find(g => path === '/' + g.slug)
  if (guide) return <Guide guide={guide} store={appStoreUrl} />
  return <HomePage />
}

export default App
