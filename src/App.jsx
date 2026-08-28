import Topbar from './components/Topbar.jsx'
import Slide from './components/Slide.jsx'
import Hero from './components/Hero.jsx'
import SectionFit from './components/SectionFit.jsx'
import SectionAbout from './components/SectionAbout.jsx'
import SectionExperience from './components/SectionExperience.jsx'
import SectionSkillsProjects from './components/SectionSkillsProjects.jsx'
import CaseKins from './components/CaseKins.jsx'
import CaseFems from './components/CaseFems.jsx'
import CaseKraken from './components/CaseKraken.jsx'
import SectionRecordContact from './components/SectionRecordContact.jsx'
import { useTheme } from './hooks/useTheme.js'
import { usePagedSlides } from './hooks/usePagedSlides.js'
import { useSlideReveal } from './hooks/useSlideReveal.js'
import { NavContext } from './context/NavContext.jsx'

const SLIDES = [
  { id: 'top', className: 'hero', Comp: Hero },
  { id: 'fit', Comp: SectionFit },
  { id: 'about', Comp: SectionAbout },
  { id: 'experience', Comp: SectionExperience },
  { id: 'skills', Comp: SectionSkillsProjects },
  { id: 'case-kins', Comp: CaseKins },
  { id: 'case-fems', Comp: CaseFems },
  { id: 'case-kraken', Comp: CaseKraken },
  { id: 'contact', Comp: SectionRecordContact },
]
const IDS = SLIDES.map((s) => s.id)

// Some nav targets (top nav links, CTA buttons) point at a heading that now lives
// inside a merged slide rather than owning one of its own — resolve those before
// looking the id up in IDS.
const ALIASES = { projects: 'skills', education: 'contact' }
const resolveId = (id) => ALIASES[id] || id

export default function App() {
  const { theme, toggle } = useTheme()
  const { activeIndex, goTo, goToId, setInnerRef, innerRefs } = usePagedSlides(IDS)
  useSlideReveal(activeIndex, innerRefs)

  const navValue = {
    activeId: IDS[activeIndex],
    goToId: (id) => goToId(resolveId(id)),
    isActive: (id) => IDS[activeIndex] === resolveId(id),
  }

  return (
    <NavContext.Provider value={navValue}>
      <Topbar theme={theme} onToggleTheme={toggle} />
      <div className="slides-viewport">
        {SLIDES.map(({ id, className, Comp }, i) => (
          <Slide key={id} id={id} index={i} activeIndex={activeIndex} setInnerRef={setInnerRef} className={className}>
            <Comp />
          </Slide>
        ))}
      </div>
      <nav className="slide-dots" aria-label="슬라이드 이동">
        {SLIDES.map(({ id }, i) => (
          <button
            key={id}
            className={i === activeIndex ? 'active' : ''}
            aria-label={id}
            aria-current={i === activeIndex}
            onClick={() => goTo(i)}
          />
        ))}
      </nav>
    </NavContext.Provider>
  )
}
