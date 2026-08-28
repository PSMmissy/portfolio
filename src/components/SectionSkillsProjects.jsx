import { primaryStack, proficiency, skillGroups, projectsOverview } from '../data/content.js'
import { useNav } from '../context/NavContext.jsx'

export default function SectionSkillsProjects() {
  const { goToId } = useNav()

  return (
    <>
      <div className="sec-head reveal">
        <p className="eyebrow">
          04 · <em>STACK</em>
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
      <div className="prof-list reveal">
        {proficiency.map((p) => (
          <div className="prof-item" key={p.label}>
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

      <div id="projects" style={{ marginTop: 'clamp(56px, 9vw, 96px)' }}>
        <div className="sec-head reveal">
          <p className="eyebrow">
            05 · <em>SELECTED WORKS</em>
          </p>
          <h2>핵심 프로젝트</h2>
        </div>
        <div className="proj-grid">
          {projectsOverview.map((p) => (
            <a
              href={`#${p.id}`}
              className="proj-card reveal"
              key={p.id}
              onClick={(e) => {
                e.preventDefault()
                goToId(p.id)
              }}
            >
              <div>
                <div className="pnum mono">{p.num}</div>
                <div className="pname">
                  {p.name}
                  <br />
                  {p.nameLine2}
                </div>
                <div className="ptag">{p.tag}</div>
              </div>
              <p className="pdesc">{p.desc}</p>
              <div className="metric">
                자세히 보기 <span>→</span>
              </div>
            </a>
          ))}
        </div>
      </div>
    </>
  )
}
