import { fitRows } from '../data/content.js'

export default function SectionFit() {
  return (
    <>
      <div className="sec-head reveal">
        <p className="eyebrow">
          01 · <em>WHY ME</em>
        </p>
        <h2>지원 직무 적합성</h2>
        <p className="sec-sub">
          치과·의료 도메인 실무 경험은 없지만, 정밀 산업 데이터를 다룬 경험이 대부분의 요건과 맞닿아
          있습니다. 없는 부분은 숨기지 않고, 어떻게 메울 수 있는지로 답합니다.
        </p>
      </div>
      <div className="fit-table">
        {fitRows.map((row) => (
          <div className={`fit-row reveal${row.gap ? ' gap' : ''}`} key={row.req}>
            <div className="req">
              {row.reqLabel && <span className="reqlabel">{row.reqLabel}</span>}
              {row.req}
              {row.tag && <span className="tag">{row.tag}</span>}
            </div>
            <div className="arrow">→</div>
            <div className="evid">{row.evid}</div>
          </div>
        ))}
      </div>
    </>
  )
}
