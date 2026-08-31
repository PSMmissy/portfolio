import { createContext, useContext } from 'react'

/** Lets any nested component (nav links, CTA buttons, project cards) request a slide change. */
export const NavContext = createContext({
  activeId: 'top',
  activeIndex: 0,
  total: 1,
  goToId: () => {},
  isActive: () => false,
})

export const useNav = () => useContext(NavContext)
