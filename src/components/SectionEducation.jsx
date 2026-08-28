import { education } from '../data/content.js'

export default function SectionEducation() {
  return (
<>
      <div className="sec-head reveal">
        <p className="eyebrow">
          06 · <em>RECORD</em>
        </p>
        <h2>학력 · 자격 · 교육</h2>
      </div>
      <div className="table">
        {education.map((row) => (
          <div className="trow reveal" key={row.label}>
            <span className="tdate">{row.date}</span>
            <span className="tlabel">{row.label}</span>
            <span className="torg">{row.org}</span>
          </div>
        ))}
      </div>
    </>
  )
}
