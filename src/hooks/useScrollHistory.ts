import { useLayoutEffect } from 'react'
import { useLocation } from 'react-router-dom'
export const positions = new Map<string, number>()
// The shell may accept input before a suspended page has hydrated.
export function useScrollHistory() {
  const { key } = useLocation()
  useLayoutEffect(() => {
    const save = () => {
      if ((history.state?.key ?? 'default') === key)
        positions.set(key, window.scrollY)
    }
    if (!positions.has(key)) save()
    if (positions.size > 80) positions.delete(positions.keys().next().value!)
    window.addEventListener('scroll', save, { passive: true })
    return () => window.removeEventListener('scroll', save)
  }, [key])
}
