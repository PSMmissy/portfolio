import { Fragment } from 'react'
import CaseHeader from './CaseHeader.jsx'
import ShotsGrid from './ShotsGrid.jsx'
import { femsCase } from '../data/content.js'

export default function CaseFems() {
  return (
    <>
      <CaseHeader
        eyebrow={
          <>
            PROJECT 02 · <em>FEMS</em>
          </>
        }
        title="FEMS 데모 사이트"
        context={femsCase.context}
        period={femsCase.meta.period}
        headcount={femsCase.meta.headcount}
      />

      <p className="case-intro reveal">{femsCase.intro}</p>
      <div className="chip-row reveal">
        {femsCase.tags.map((t) => (
          <span className="chip" key={t}>
            {t}
          </span>
        ))}
      </div>
      <div className="info-box reveal">
        <div>
          <span className="k">사이트</span>
          <a href={femsCase.site.url} target="_blank" rel="noopener noreferrer">
            {femsCase.site.label}
          </a>
        </div>
        <div>
          <span className="k">데모 계정</span>
          {femsCase.demoAccount}
        </div>
      </div>

      <ShotsGrid shots={femsCase.shots} />

      <div style={{ marginTop: 56 }}>
        <p className="eyebrow reveal">
          기술 설계 · <em>5-LAYER ARCHITECTURE</em>
        </p>
        <p className="sec-sub reveal" style={{ marginTop: 8 }}>
          아키텍처·프로그램·API·DB 설계서 직접 작성
        </p>

        <div className="pipeline">
          {femsCase.pipeline.map((step, i) => (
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
              {i < femsCase.pipeline.length - 1 && <div className="pipe-arrow">→</div>}
            </Fragment>
          ))}
        </div>

        <div className="tech-groups">
          {femsCase.techGroups.map((g) => (
            <div className="tgroup reveal" key={g.title}>
              <div className="lbl">{g.title}</div>
              <div className="chip-row">
                {g.chips.map((c) => (
                  <span className="chip" key={c}>
                    {c}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="design-list">
          {femsCase.designPoints.map((d) => (
            <div className="design-item reveal" key={d.title}>
              <div className="db">→</div>
              <div>
                <div className="dt">{d.title}</div>
                <div className="dd">{d.desc}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  )
}
