import { useRef, useState, type KeyboardEvent, type TouchEvent } from 'react'
export function useSlides(count: number, start = 0) {
  const [index, setIndex] = useState(start)
  const touch = useRef<{ x: number; y: number } | null>(null)
  function move(delta: number) {
    if (count > 1) setIndex((i) => (i + delta + count) % count)
  }
  const gestures = {
    onKeyDown(e: KeyboardEvent) {
      if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
        e.preventDefault()
        e.stopPropagation()
        move(e.key === 'ArrowLeft' ? -1 : 1)
      }
    },
    onTouchStart(e: TouchEvent) {
      const p = e.touches[0]
      touch.current =
        e.touches.length === 1 ? { x: p.clientX, y: p.clientY } : null
    },
    onTouchCancel() {
      touch.current = null
    },
    onTouchEnd(e: TouchEvent) {
      const p = e.changedTouches[0],
        origin = touch.current
      touch.current = null
      if (!origin || !p || e.touches.length) return
      const dx = p.clientX - origin.x
      if (
        Math.abs(dx) > 48 &&
        Math.abs(dx) > 1.4 * Math.abs(p.clientY - origin.y)
      )
        move(dx < 0 ? 1 : -1)
    },
  }
  return { index, move, gestures }
}
