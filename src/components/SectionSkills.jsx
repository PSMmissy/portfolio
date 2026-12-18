import { primaryStack, proficiency, skillGroups } from '../data/content.js'

export default function SectionSkills() {
  return (
    <>
      <div className="sec-head reveal">
        <p className="eyebrow">
          05 · <em>STACK</em>
        </p>
        <h2>스킬</h2>
      </div>

      <div className="stack-primary reveal">
        <div>
          <div className="pname display-en">{primaryStack.name}</div>
          <div className="pdesc">{primaryStack.desc}</div>
        </div>
        <div className="chip-row">
          {primaryStack.chips.map((c) => (
            <span className="chip" key={c}>
              {c}
            </span>
          ))}
        </div>
      </div>

      <p className="eyebrow reveal" style={{ marginBottom: 14 }}>
        숙련도
      </p>
      <div className="prof-list">
        {proficiency.map((p) => (
          <div className="prof-item reveal" key={p.label}>
            <div className="plabel">
              <span>{p.label}</span>
              <span>{p.level}</span>
            </div>
            <div className="prof-track">
              <div className="prof-fill" style={{ '--pct': `${p.pct}%` }} />
            </div>
          </div>
        ))}
      </div>

      <div className="skill-grid">
        {skillGroups.map((g) => (
          <div className="skill-group reveal" key={g.title}>
            <p className="eyebrow">{g.title}</p>
            <div className="skill-chips">
              {g.chips.map((c) => (
                <span className="chip" key={c}>
                  {c}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </>
  )
}
