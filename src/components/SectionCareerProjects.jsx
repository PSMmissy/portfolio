import { careerProjects } from '../data/content.js'
import { useNav } from '../context/NavContext.jsx'

const COLS = [
  { key: 'problem', label: '문제' },
  { key: 'solution', label: '해결' },
  { key: 'result', label: '결과' },
]

export default function SectionCareerProjects() {
  const { goToId } = useNav()

  return (
    <>
      <div className="sec-head reveal">
        <p className="eyebrow">
          04 · <em>CAREER PROJECTS</em>
        </p>
        <h2>대표 경력 프로젝트</h2>
      </div>

      <div className="cp-list">
        {careerProjects.map((p) => (
          <article className="cp-card reveal" key={p.num}>
            <header className="cp-head">
              <span className="cp-num">{p.num}</span>
              <div className="cp-titles">
                <h3>{p.title}</h3>
                <p className="cp-client">{p.client}</p>
              </div>
              <div className="cp-meta">
                <span className="role-tag">{p.role}</span>
                <span className="cp-period">{p.period}</span>
              </div>
            </header>

            <p className="cp-summary">{p.summary}</p>

            <div className="cp-metrics">
              {p.metrics.map((m) => (
                <span className="cp-metric" key={m}>
                  {m}
                </span>
              ))}
            </div>

            <div className="cp-grid">
              {COLS.map((c) => (
                <div className={`cp-col cp-${c.key}`} key={c.key}>
                  <h4>{c.label}</h4>
                  <ul>
                    {p[c.key].map((line) => (
                      <li key={line}>{line}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            <div className="cp-foot">
              <div className="chip-row">
                {p.tech.map((t) => (
                  <span className="chip" key={t}>
                    {t}
                  </span>
                ))}
              </div>
              {p.link && (
                <a
                  href={`#${p.link}`}
                  className="cp-link"
                  onClick={(e) => {
                    e.preventDefault()
                    goToId(p.link)
                  }}
                >
                  케이스 스터디 보기 <span>→</span>
                </a>
              )}
            </div>
          </article>
        ))}
      </div>
    </>
  )
}
