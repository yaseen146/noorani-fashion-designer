import { useLayoutEffect, type ReactNode } from 'react'
import { useLocation, useNavigationType } from 'react-router-dom'
import { reducedMotionQuery } from './preferences'
const positions = new Map<string, number>()
let hydrated = false
export function PageEntry({ children }: { children: ReactNode }) {
  const location = useLocation()
  const action = useNavigationType()
  useLayoutEffect(() => {
    const main = document.getElementById('content')
    if (!main) return
    const previous = history.scrollRestoration
    history.scrollRestoration = 'manual'
    const anchor = document.getElementById(location.hash.slice(1))
    const saved = positions.get(location.key)
    let animation: Animation | undefined
    if (hydrated) {
      if (action === 'POP' && saved !== undefined)
        window.scrollTo({ top: saved, behavior: 'instant' })
      else if (anchor) anchor.scrollIntoView()
      else if (window.scrollY) window.scrollTo({ top: 0, behavior: 'instant' })
      if (!main.closest('[inert]')) main.focus({ preventScroll: true })
      if (!window.matchMedia?.(reducedMotionQuery).matches) {
        animation = main.animate?.(
          [
            { opacity: 0.65, translate: '0 8px' },
            { opacity: 1, translate: '0 0' },
          ],
          { duration: 300, easing: 'ease-out' },
        )
      }
    }
    hydrated = true
    const save = () => positions.set(location.key, window.scrollY)
    save()
    if (positions.size > 80) positions.delete(positions.keys().next().value!)
    window.addEventListener('scroll', save, { passive: true })
    return () => {
      animation?.cancel()
      window.removeEventListener('scroll', save)
      history.scrollRestoration = previous
    }
  }, [action, location])
  return children
}
