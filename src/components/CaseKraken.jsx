import CaseHeader from './CaseHeader.jsx'
import ShotsGrid from './ShotsGrid.jsx'
import { krakenCase } from '../data/content.js'

export default function CaseKraken() {
  return (
    <>
      <CaseHeader
        eyebrow={
          <>
            PROJECT 03 · <em>KRAKEN</em>
          </>
        }
        title="Kraken 솔루션"
        context={krakenCase.context}
        period={krakenCase.meta.period}
        headcount={krakenCase.meta.headcount}
      />

      <p className="case-intro reveal">{krakenCase.intro}</p>
      <div className="chip-row reveal">
        {krakenCase.chips.map((c) => (
          <span className="chip" key={c}>
            {c}
          </span>
        ))}
      </div>
      <div className="info-box reveal">
        <div>
          <span className="k">사이트</span>
          <a href={krakenCase.site.url} target="_blank" rel="noopener noreferrer">
            {krakenCase.site.label}
          </a>
        </div>
        <div>
          <span className="k">데모 계정</span>
          {krakenCase.demoAccount}
        </div>
      </div>

      <ShotsGrid shots={krakenCase.shots} />

      <div className="phase-timeline">
        {krakenCase.phases.map((p) => (
          <div className="phase-row reveal" key={p.label}>
            <span className="plabel">{p.label}</span>
            <span className="prange">{p.range}</span>
          </div>
        ))}
      </div>
    </>
  )
}
