import CaseHeader from './CaseHeader.jsx'
import ShotsGrid from './ShotsGrid.jsx'
import { kinsCase } from '../data/content.js'

export default function CaseKins() {
  return (
    <>
      <CaseHeader
        eyebrow={
          <>
            PROJECT 01 · <em>KINS</em>
          </>
        }
        title="제조AI 예지보전 출품작"
        context={kinsCase.context}
        period={kinsCase.meta.period}
        headcount={kinsCase.meta.headcount}
      />

      <div className="info-box reveal">
        <div>
          <span className="k">사이트</span>
          <a href={kinsCase.site.url} target="_blank" rel="noopener noreferrer">
            {kinsCase.site.label}
          </a>
        </div>
        <div>
          <span className="k">데모 계정</span>
          {kinsCase.demoAccount}
        </div>
      </div>

      <div className="split-2">
        <div className="problem-list">
          <p className="eyebrow" style={{ marginBottom: 4 }}>
            문제 정의
          </p>
          {kinsCase.problems.map((p) => (
            <div className="problem-card reveal" key={p.title}>
              <div className="ptitle">{p.title}</div>
              <div className="pbody">{p.body}</div>
            </div>
          ))}
        </div>
        <div className="solution-panel reveal">
          <p className="eyebrow">SOLUTION</p>
          <h3>
            {kinsCase.solutionHeadline[0]}
            <br />
            {kinsCase.solutionHeadline[1]}
          </h3>
          <div className="feat-list">
            {kinsCase.features.map((f, i) => (
              <div className="feat reveal" key={f.title}>
                <div className="fbullet">{String(i + 1).padStart(2, '0')}</div>
                <div>
                  <div className="ftitle">{f.title}</div>
                  <div className="fdesc">{f.desc}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <ShotsGrid shots={kinsCase.shots} />
    </>
  )
}
