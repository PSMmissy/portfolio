import { experience } from '../data/content.js'

export default function SectionExperience() {
  return (
<>
      <div className="sec-head reveal">
        <p className="eyebrow">
          03 · <em>WORK LOG</em>
        </p>
        <h2>경력</h2>
      </div>

      {experience.map((job) => (
        <div className="log-entry reveal" key={job.org}>
          <div className="log-rail">
            <div className="log-dot" />
            <div className="log-time">
              {job.time[0]}
              <br />
              {job.time[1]}
            </div>
          </div>
          <div className="log-content">
            <div className="org-row">
              <h3>{job.org}</h3>
              <span className="role-tag">{job.role}</span>
            </div>
            <p className="duration">{job.duration}</p>
            <ul>
              {job.bullets.map((b) => (
                <li key={b}>{b}</li>
              ))}
            </ul>
          </div>
        </div>
      ))}
    </>
  )
}
