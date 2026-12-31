import { useState } from 'react'

export function GradeComparison() {
  const [split, setSplit] = useState(43)
  return (
    <section id="compare" className="gradeDemo" aria-labelledby="demo-title">
      <header>
        <div>
          <p className="kicker">Paris at dusk</p>
          <h2 id="demo-title">One shot, two grades.</h2>
        </div>
        <p id="demo-help">Drag the divider to compare a muted edit with a richer, more saturated look. Both were made from the same photo in LUT Designer.</p>
      </header>
      <div className="gradeSplit">
        <img loading="lazy" width="1920" height="1080" src="/paris-graded.webp" alt="The Eiffel Tower at dusk above a bridge lit by warm golden lights" />
        <img loading="lazy" width="1920" height="1080" src="/paris-muted.webp" alt="" style={{ clipPath: `inset(0 ${100 - split}% 0 0)` }} />
        {split >= 28 && <span className="gradeLeft">Muted</span>}
        {split <= 72 && <span className="gradeRight">Graded</span>}
        <div className="gradeDivider" style={{ left: split + '%' }} aria-hidden="true"><span>↔</span></div>
        <input type="range" min="0" max="100" value={split} aria-label="Compare color grades"
          aria-describedby="demo-help" aria-valuetext={`${split}% muted, ${100 - split}% graded`}
          onChange={e => setSplit(e.currentTarget.valueAsNumber)} />
      </div>
    </section>
  )
}
