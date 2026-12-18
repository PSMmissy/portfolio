import { useRef, useState } from 'react'
import { education, contact } from '../data/content.js'
import { images } from '../assets/images/index.js'
import Footer from './Footer.jsx'

export default function SectionRecordContact() {
  const dialogRef = useRef(null)
  const [cert, setCert] = useState(null)

  function openCert(c) {
    setCert(c)
    dialogRef.current?.showModal()
  }

  return (
    <>
      <div id="education">
        <div className="sec-head reveal">
          <p className="eyebrow">
            07 · <em>RECORD</em>
          </p>
          <h2>학력 · 자격 · 교육</h2>
        </div>
        <div className="table">
          {education.map((row) => (
            <div className="trow reveal" key={row.label}>
              <span className="tdate">{row.date}</span>
              <span className="tlabel">
                {row.label}
                {row.cert && (
                  <button type="button" className="cert-btn" onClick={() => openCert(row.cert)}>
                    자격증 보기
                  </button>
                )}
              </span>
              <span className="torg">{row.org}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Native modal: Esc closes it; clicking the backdrop (the dialog itself) closes it too. */}
      <dialog
        ref={dialogRef}
        className="cert-dialog"
        onClick={(e) => e.target === dialogRef.current && dialogRef.current.close()}
      >
        {cert && (
          <figure>
            <img src={images[cert.image]} alt={cert.alt} />
            <figcaption>
              <span>생년월일 · 관리번호 · 진위확인 코드는 가렸습니다.</span>
              <button type="button" className="cert-close" onClick={() => dialogRef.current.close()}>
                닫기
              </button>
            </figcaption>
          </figure>
        )}
      </dialog>

      <div className="contact reveal" style={{ marginTop: 'clamp(56px, 9vw, 96px)' }}>
        <p className="eyebrow">
          08 · <em>CONTACT</em>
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
