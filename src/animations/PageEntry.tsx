import { positions } from '@/hooks/useScrollHistory'
import { useLayoutEffect, type ReactNode } from 'react'
import { useLocation, useNavigationType } from 'react-router-dom'
import { reducedMotionQuery } from './preferences'

let hydrated = false
export function PageEntry({ children }: { children: ReactNode }) {
  const location = useLocation()
  const action = useNavigationType()
  useLayoutEffect(() => {
    const main = document.getElementById('content')
    if (!main) return
    let restore: number | undefined
    const anchor = document.getElementById(location.hash.slice(1))
    const saved = positions.get(location.key)
    let animation: Animation | undefined
    const motion = window.matchMedia?.(reducedMotionQuery)
    const cancel = () => animation?.cancel()
    motion?.addEventListener?.('change', cancel)
    document.documentElement.dataset.hydrated = location.pathname
    if (!hydrated && anchor) anchor.scrollIntoView?.({ behavior: 'instant' })
    if (hydrated || location.key !== 'default') {
      if (action === 'POP' && saved !== undefined) {
        const apply = () => window.scrollTo({ top: saved, behavior: 'instant' })
        apply()
        restore = requestAnimationFrame(apply)
      } else if (anchor) anchor.scrollIntoView()
      else if (window.scrollY) window.scrollTo({ top: 0, behavior: 'instant' })
      if (!main.closest('[inert]')) main.focus({ preventScroll: true })
      if (!motion?.matches) {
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
    return () => {
      delete document.documentElement.dataset.hydrated
      motion?.removeEventListener?.('change', cancel)
      animation?.cancel()

      if (restore !== undefined) cancelAnimationFrame(restore)
    }
  }, [action, location])
  return children
}
