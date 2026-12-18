import { useEffect } from 'react'
import Topbar from './components/Topbar.jsx'
import StatusBar from './components/StatusBar.jsx'
import GridMarks from './components/GridMarks.jsx'
import Slide from './components/Slide.jsx'
import Hero from './components/Hero.jsx'
import SectionFit from './components/SectionFit.jsx'
import SectionAbout from './components/SectionAbout.jsx'
import SectionExperience from './components/SectionExperience.jsx'
import SectionCareerProjects from './components/SectionCareerProjects.jsx'
import SectionSkills from './components/SectionSkills.jsx'
import SectionProjects from './components/SectionProjects.jsx'
import CaseKins from './components/CaseKins.jsx'
import CaseFems from './components/CaseFems.jsx'
import CaseKraken from './components/CaseKraken.jsx'
import SectionRecordContact from './components/SectionRecordContact.jsx'
import { useTheme } from './hooks/useTheme.js'
import { useActiveSection } from './hooks/useActiveSection.js'
import { useRevealOnScroll } from './hooks/useRevealOnScroll.js'
import { NavContext } from './context/NavContext.jsx'

const SLIDES = [
  { id: 'top', className: 'hero', Comp: Hero },
  { id: 'fit', Comp: SectionFit },
  { id: 'about', Comp: SectionAbout },
  { id: 'experience', Comp: SectionExperience },
  { id: 'career-projects', Comp: SectionCareerProjects },
  { id: 'skills', Comp: SectionSkills },
  { id: 'projects', Comp: SectionProjects },
  { id: 'case-kins', Comp: CaseKins },
  { id: 'case-fems', Comp: CaseFems },
  { id: 'case-kraken', Comp: CaseKraken },
  { id: 'contact', Comp: SectionRecordContact },
]
const IDS = SLIDES.map((s) => s.id)

// "학력" still lives inside the merged Record/Contact slide rather than owning one
// of its own — resolve that before looking the id up in IDS.
const ALIASES = { education: 'contact' }
const resolveId = (id) => ALIASES[id] || id

export default function App() {
  const { theme, toggle } = useTheme()
  const { activeIndex, scrollToId } = useActiveSection(IDS)
  useRevealOnScroll()

  const navValue = {
    activeId: IDS[activeIndex],
    activeIndex,
    total: IDS.length,
    goToId: (id) => scrollToId(resolveId(id)),
    isActive: (id) => IDS[activeIndex] === resolveId(id),
  }

  // "D" toggles the theme — the status bar advertises this shortcut, so it has to
  // actually work. Skip when a modifier is held (avoid stealing e.g. Cmd+D bookmark).
  useEffect(() => {
    function onKeyDown(e) {
      if (e.key.toLowerCase() !== 'd') return
      if (e.metaKey || e.ctrlKey || e.altKey) return
      toggle()
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [toggle])

  return (
    <NavContext.Provider value={navValue}>
      <GridMarks />
      <Topbar theme={theme} onToggleTheme={toggle} />
      <div className="slides-viewport">
        {SLIDES.map(({ id, className, Comp }) => (
          <Slide key={id} id={id} className={className}>
            <Comp />
          </Slide>
        ))}
      </div>
      <nav className="slide-dots" aria-label="섹션 이동">
        {SLIDES.map(({ id }, i) => (
          <button
            key={id}
            className={i === activeIndex ? 'active' : ''}
            aria-label={id}
            aria-current={i === activeIndex}
            onClick={() => scrollToId(id)}
          />
        ))}
      </nav>
      <StatusBar />
    </NavContext.Provider>
  )
}
