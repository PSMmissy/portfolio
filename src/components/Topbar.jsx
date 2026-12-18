import { useNav } from '../context/NavContext.jsx'
import ScrollProgress from './ScrollProgress.jsx'

const NAV = [
  { id: 'fit', label: '적합성' },
  { id: 'about', label: '소개' },
  { id: 'experience', label: '경력' },
  { id: 'career-projects', label: '대표 프로젝트' },
  { id: 'skills', label: '스킬' },
  { id: 'projects', label: '프로젝트' },
  { id: 'contact', label: '연락' },
]

export default function Topbar({ theme, onToggleTheme }) {
  const { goToId, isActive } = useNav()

  return (
    <div className="topbar">
      <div className="topbar-inner">
        <a
          href="#top"
          className="brand"
          onClick={(e) => {
            e.preventDefault()
            goToId('top')
          }}
        >
          <span className="dot" />
          PARK.SM
          <span className="status-text">· 재직 중 · 새로운 기회 탐색</span>
        </a>
        <nav className="nav">
          {NAV.map((n) => (
            <a
              key={n.id}
              href={`#${n.id}`}
              className={isActive(n.id) ? 'active' : ''}
              onClick={(e) => {
                e.preventDefault()
                goToId(n.id)
              }}
            >
              {n.label}
            </a>
          ))}
        </nav>
        <button className="theme-toggle" onClick={onToggleTheme} aria-label="테마 전환">
          <span className={theme === 'dark' ? 'on' : ''}>DARK</span>
          <span className={theme === 'light' ? 'on' : ''}>LIGHT</span>
        </button>
      </div>
      <ScrollProgress />
    </div>
  )
}
