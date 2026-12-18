import { Fragment } from 'react'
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
        title="KRAKEN 차세대 설비관리 플랫폼"
        context={krakenCase.context}
        period={krakenCase.meta.period}
        role={krakenCase.meta.role}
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

      <div style={{ marginTop: 56 }}>
        <p className="eyebrow reveal">
          인프라 운영 · <em>CI/CD PIPELINE</em>
        </p>
        <p className="sec-sub reveal" style={{ marginTop: 8 }}>
          Gitea + Jenkins 빌드·배포 파이프라인 직접 설계·구축
        </p>

        <div className="pipeline">
          {krakenCase.pipeline.map((step, i) => (
            <Fragment key={step.n}>
              <div
                className={`pipe-step reveal${step.hot ? ' hot' : ''}`}
                style={{ transitionDelay: `${i * 0.08}s` }}
              >
                <div className="pn">{step.n}</div>
                <div className="pt">{step.title}</div>
                <div className="pd">
                  {step.detail[0]}
                  <br />
                  {step.detail[1]}
                </div>
              </div>
              {i < krakenCase.pipeline.length - 1 && <div className="pipe-arrow">→</div>}
            </Fragment>
          ))}
        </div>
      </div>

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
