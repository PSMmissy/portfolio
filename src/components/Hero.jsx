import { images } from '../assets/images/index.js'
import { stats } from '../data/content.js'
import { useNav } from '../context/NavContext.jsx'
import { useScrambleText } from '../hooks/useScrambleText.js'

// Decorative only (aria-hidden) — a faint tiled "source code" texture sitting behind
// the name to reinforce the engineer identity without hurting legibility.
const NAME_PATTERN = 'const engineer = "박성민"; class FullstackEngineer implements Backend, Frontend, Infra { } '.repeat(8)
const NAME = '박성민'

export default function Hero() {
  const { goToId } = useNav()
  const scrambledName = useScrambleText(NAME)

  return (
    <>
      <div className="hero-grid">
        <div className="reveal">
          <p className="eyebrow">
            FULLSTACK ENGINEER · <em>JAVA / SPRING</em> · <em>REACT</em> · SUWON, KR
          </p>
          <div className="name-stage">
            <p className="name-pattern mono" aria-hidden="true">
              {NAME_PATTERN}
            </p>
            <h1 className="display-kr" aria-label={NAME}>
              {scrambledName}
            </h1>
          </div>
          <p className="role">
            제조·설비 도메인 데이터를 다루는 <strong>풀스택 소프트웨어 엔지니어</strong>
          </p>
          <p className="lede">
            설비관리시스템과 예지보전 솔루션의 백엔드부터 프론트엔드, 배포 인프라까지 — 정확성과 신뢰성이
            중요한 데이터를 원칙 있게 설계하고 만듭니다.
          </p>
          <div className="cta-row">
            <a className="btn btn-primary" href="mailto:vkeo3134@naver.com">
              이메일로 연락하기
            </a>
            <a
              className="btn btn-ghost"
              href="#projects"
              onClick={(e) => {
                e.preventDefault()
                goToId('projects')
              }}
            >
              프로젝트 보기
            </a>
          </div>
        </div>
        <div className="id-badge reveal">
          <span className="id-badge-notch" aria-hidden="true" />
          <div className="id-badge-header">
            <span className="id-dot" />
            STAFF ID
          </div>
          <img className="photo" src={images.profile} alt="박성민 프로필 사진" />
          <div className="cap">
            <span>PARK.SM</span>
            <span className="id-no">NO. 25-014</span>
          </div>
          <div className="cap">
            <b>선임연구원</b>
            <span>2026</span>
          </div>
          <div className="id-badge-barcode" aria-hidden="true" />
        </div>
      </div>

      <div className="readout">
        {stats.map((s) => (
          <div className="stat reveal" key={s.label}>
            <div className="num mono">{s.num}</div>
            <div className="bar" />
            <div className="label">{s.label}</div>
          </div>
        ))}
      </div>
    </>
  )
}
