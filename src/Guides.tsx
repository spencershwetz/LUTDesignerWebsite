import { useTutorial } from './useTutorial'
import { StoreBadge } from './StoreBadge'
import { useEffect, useRef, useState } from 'react'
import { guides, type Step } from './guideContent'
import { GradeComparison } from './GradeComparison'
import './Guides.css'

const sample = '/guide/paris-at-dusk.cube'
const sizes = [
  '17³ uses 4,913 color samples. Pick it when your device requires a small grid.',
  '33³ uses 35,937 samples. This is the grid in the Paris at Dusk download.',
  '65³ uses 274,625 samples for finer transitions. Check support before choosing this larger file.',
]
const settings = [['Exposure', '+0.20'], ['Contrast', '1.09'], ['Highlights', '−14'], ['Shadows', '+9'], ['Saturation', '+23'], ['Color Boost', '+15']]

function Choices({ labels, index, select }: { labels: string[], index: number, select: (i: number) => void }) {
  return <div className="choices">{labels.map((label, i) =>
    <button key={label} aria-pressed={index === i} onClick={() => select(i)}>{label}</button>
  )}</div>
}

function Phone({ step, zoom }: { step: Step, zoom: () => void }) {
  return <button className="shot" onClick={zoom} aria-label={'Enlarge screenshot of ' + step.title}>
    <img key={step.image} width="784" height="1600" src={step.image} alt={step.alt} />
    {step.target && <span style={{ left: step.target[0] + '%', top: step.target[1] + '%' }} />}
  </button>
}

export function Guide({ guide, store }: { guide: typeof guides[number], store: string }) {
  const cube = guide.slug === 'make-a-cube-lut'
  const [active, setActive] = useState(0)
  const [profile, setProfile] = useState(0)
  const [size, setSize] = useState(1)
  const [detail, setDetail] = useState<Step>()
  const dialog = useRef<HTMLDialogElement>(null)
  const story = useTutorial(cube ? 'cube' : 'apple_log')
  const profiles = ['Apple Log', 'Apple Log 2']
  const steps = guide.steps.map((s): Step => {
    if (s.tool === 'profile') return { ...s, image: '/guide/filter' + (profile + 1) + '.webp',
      alt: profiles[profile] + ' filter in the LUTs tab', target: [70, 68] }
    if (s.tool === 'size') return { ...s, target: [19, [80, 88, 95][size]] }
    return s
  })
  useEffect(() => {
    const sections = Array.from(story.current!.querySelectorAll('section'))
    function measure() {
      const next = sections.findIndex(s => s.getBoundingClientRect().bottom > window.innerHeight * .46)
      setActive(next === -1 ? sections.length - 1 : next)
    }
    measure()
    window.addEventListener('scroll', measure, { passive: true })
    window.addEventListener('resize', measure)
    return () => {
      window.removeEventListener('scroll', measure)
      window.removeEventListener('resize', measure)
    }
  }, [story])
  function zoom(step: Step) {
    setDetail(step)
    dialog.current?.showModal()
  }
  const download = <a href={sample} download="Paris-at-Dusk.cube">Download the sample LUT ↓</a>
  return <main className={'lesson ' + (cube ? 'paris' : 'pacific')}>
    <header className="cover">
      <img className="scene" alt="" src={cube ? '/paris-graded.webp' : '/guide/pacific.webp'} fetchPriority="high" />
      <nav>
        <a href="/" className="brandMark"><img src="/app-icon.webp" alt="" width="34" height="34" />LUT Designer</a>
        <StoreBadge href={store} location={guide.slug} compact />
      </nav>
      <div className="headline">
        <small>iPhone &amp; iPad &nbsp; / &nbsp; {steps.length} steps</small>
        <h1>{cube ? <>How to make<br />a <em>.cube</em> LUT</> : <>Apple Log<br />to <em>Rec.709</em></>}</h1>
        <p>{guide.intro}</p>
        <div className="actions"><a className="begin" href="#step-1">Start guide ↓</a>{cube && download}</div>
      </div>
    </header>
    <article aria-label={guide.title}>
      <nav className="progress" aria-label="Guide steps">
        {steps.map((s, i) => <a key={s.label} href={'#step-' + (i+1)} aria-current={active === i ? 'step' : undefined}>
          <span>0{i+1}</span> {s.label}
        </a>)}
      </nav>
      <div className="story" ref={story}>
        <div className="stage">
          <Phone step={steps[active]} zoom={() => zoom(steps[active])} />
          <span>Tap to enlarge</span>
        </div>
        <div>
          {steps.map((s, i) => <section key={s.label} id={'step-' + (i+1)}>
            <small>Step 0{i+1} / 0{steps.length}</small>
            <h2>{s.title}</h2>
            {s.text.split('\n').map(line => <p key={line}>{line.split('**').map((part, j) => j % 2 ? <strong key={j}>{part}</strong> : part)}</p>)}
            {s.tool === 'grade' && <>
              <dl>{settings.map(([name, value]) => <div key={name}><dt>{name}</dt><dd>{value}</dd></div>)}</dl>
              <a href="#compare">Compare the two grades ↓</a>
            </>}
            {s.tool === 'size' && <>
              <Choices labels={['17³', '33³', '65³']} index={size} select={setSize} />
              <p aria-live="polite">{sizes[size]}</p>
            </>}
            {s.tool === 'profile' && <>
              <Choices labels={profiles} index={profile} select={setProfile} />
              <p aria-live="polite">For {profiles[profile]} footage, tap <strong>{profiles[profile]} to Rec.709</strong>.</p>
            </>}
            {s.tool === 'download' && download}
            <Phone step={s} zoom={() => zoom(s)} />
            {i+1 < steps.length && <a className="forward" href={'#step-' + (i+2)}>Next · {steps[i+1].label} ↓</a>}
          </section>)}
        </div>
      </div>
    </article>
    {cube && <><GradeComparison /><a className="resume" href="#step-4">Back to step 4 · Export your LUT ↑</a></>}
    <footer>
      <StoreBadge href={store} location={guide.slug} />
      {guides.filter(g => g !== guide).map(g => <a key={g.slug} href={'/' + g.slug + '/'}>{g.title} →</a>)}
      {cube ? <a href="https://camerapa.com/docs#color-grading-luts">Preview your LUT in Spencer’s Camera →</a>
        : <a href="https://falsecolorapp.com/">Check exposure with False Color Viewer →</a>}
    </footer>
    <dialog ref={dialog} aria-label="Screenshot detail" onClick={() => dialog.current?.close()}>
      {detail && <img src={detail.image} alt={detail.alt} />}
      <button aria-label="Close screenshot">×</button>
    </dialog>
  </main>
}
