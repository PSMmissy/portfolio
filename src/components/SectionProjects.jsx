import { projectsOverview } from '../data/content.js'
import { useNav } from '../context/NavContext.jsx'

export default function SectionProjects() {
  const { goToId } = useNav()

  return (
    <>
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
    </>
  )
}
