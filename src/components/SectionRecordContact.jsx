import { education, contact } from '../data/content.js'
import Footer from './Footer.jsx'

export default function SectionRecordContact() {
  return (
    <>
      <div id="education">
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
      </div>

      <div className="contact reveal" style={{ marginTop: 'clamp(56px, 9vw, 96px)' }}>
        <p className="eyebrow">
          07 · <em>CONTACT</em>
        </p>
        <h2>
          새로운 팀에서
          <br />
          다음 시스템을 만들고 싶습니다
        </h2>
        <p className="lede">
          풀스택 개발, 데이터 정합성이 중요한 시스템 설계, AI 연동 관련 이야기라면 언제든 편하게 연락
          주세요.
        </p>
        <div className="contact-links">
          <a href={`mailto:${contact.email}`}>
            <span>
              <span className="k mono">EMAIL</span>
              <br />
              <span className="v">{contact.email}</span>
            </span>
            <span className="arrow">↗</span>
          </a>
          <a href={contact.github.url} target="_blank" rel="noopener noreferrer">
            <span>
              <span className="k mono">GITHUB</span>
              <br />
              <span className="v">{contact.github.label}</span>
            </span>
            <span className="arrow">↗</span>
          </a>
          <div className="row">
            <span>
              <span className="k mono">LOCATION</span>
              <br />
              <span className="v">{contact.location}</span>
            </span>
          </div>
          <div className="row">
            <span>
              <span className="k mono">STATUS</span>
              <br />
              <span className="v">{contact.status}</span>
            </span>
          </div>
        </div>
      </div>
      <Footer />
    </>
  )
}
