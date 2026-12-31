import {
  Component,
  lazy,
  Suspense,
  useEffect,
  useState,
  type ReactNode,
} from 'react'
import { reducedMotionQuery } from './preferences'
import { fabricMode } from '@/three/fallback'
const Timeline = lazy(() => import('./Timeline'))
const Fabric = lazy(() => import('@/three/Fabric'))
class OptionalEffect extends Component<{ children: ReactNode }> {
  state = { failed: false }
  static getDerivedStateFromError() {
    return { failed: true }
  }
  render() {
    return this.state.failed ? null : this.props.children
  }
}
export function HomeEffects() {
  const [motion, setMotion] = useState(false)
  const [gpu, setGPU] = useState(false)
  useEffect(() => {
    if (!window.matchMedia) return
    const reduce = window.matchMedia(reducedMotionQuery)
    const wide = window.matchMedia('(min-width: 48rem)')
    let idle: number | undefined
    const hero = document.querySelector('.heroFrame')
    let visible = false,
      loaded = false
    let animations: Animation[] = []
    let emblem: HTMLImageElement | undefined
    function stop() {
      animations.forEach((animation) => animation.cancel())
      animations = []
      emblem?.remove()
    }
    function scroll() {
      if (!reduce.matches && window.scrollY > 0) setMotion(true)
    }
    function intro() {
      stop()
      setMotion(false)
      if (reduce.matches || !hero?.animate) return
      scroll()
      if (window.scrollY >= 60) return
      const logo = document.querySelector('.logo picture')
      try {
        if (logo && !sessionStorage.getItem('nf-intro')) {
          sessionStorage.setItem('nf-intro', '1')
          const mark = document.createElement('img')
          emblem = mark
          mark.alt = ''
          mark.className = 'openingMark'
          mark.src = '/svg/noorani-emblem-on-ivory.svg'
          logo.after(mark)
          const fade = mark.animate(
            [
              { opacity: 0, transform: 'scale(.82)' },
              { opacity: 1, transform: 'scale(1)' },
              { opacity: 0 },
            ],
            790,
          )
          fade.onfinish = () => mark.remove()
          animations.push(
            fade,
            logo.animate(
              [
                { opacity: 0.05, clipPath: 'inset(0 45%)' },
                { opacity: 1, clipPath: 'inset(0 0%)' },
              ],
              { delay: 500, duration: 550, fill: 'backwards' },
            ),
          )
        }
      } catch {
        emblem?.remove()
      }
      hero.querySelectorAll('h1 span,h1 em,p,.actions').forEach((el, i) =>
        animations.push(
          el.animate(
            [
              { transform: 'translateY(16px)', opacity: 0.42 },
              { transform: 'translateY(0)', opacity: 1 },
            ],
            {
              duration: 700,
              delay: i * 85,
              easing: 'ease-out',
              fill: 'backwards',
            },
          ),
        ),
      )
      const portrait = hero.querySelector('.portrait')
      if (portrait)
        animations.push(
          portrait.animate(
            [{ clipPath: 'inset(5% 0)' }, { clipPath: 'inset(0)' }],
            700,
          ),
        )
    }
    function update() {
      window.clearTimeout(idle)

      if (
        reduce.matches ||
        !wide.matches ||
        navigator.hardwareConcurrency < 4 ||
        !window.WebGL2RenderingContext
      ) {
        loaded = false
        setGPU(false)
        return
      }
      if (!visible || loaded || document.hidden) return
      idle = window.setTimeout(() => {
        try {
          const rect = hero?.getBoundingClientRect()
          if (
            document.hidden ||
            !visible ||
            !rect?.width ||
            !rect.height ||
            rect.bottom <= 0 ||
            rect.top >= innerHeight
          )
            return
          const gl = document
            .createElement('canvas')
            .getContext('webgl2', { failIfMajorPerformanceCaveat: true })
          loaded = fabricMode(reduce.matches, !!gl) === 'interactive'
          setGPU(loaded)
          gl?.getExtension('WEBGL_lose_context')?.loseContext()
        } catch {
          setGPU(false)
        }
      }, 700)
    }
    const observer =
      window.IntersectionObserver &&
      new IntersectionObserver(([entry]) => {
        visible = entry.isIntersecting
        update()
      })
    if (hero) observer?.observe(hero)
    const frame = requestAnimationFrame(intro)
    window.addEventListener('scroll', scroll, { passive: true })
    document.addEventListener('visibilitychange', update)
    reduce.addEventListener('change', intro)
    reduce.addEventListener('change', update)
    wide.addEventListener('change', update)
    return () => {
      window.clearTimeout(idle)
      observer?.disconnect()
      cancelAnimationFrame(frame)
      stop()
      window.removeEventListener('scroll', scroll)
      document.removeEventListener('visibilitychange', update)
      reduce.removeEventListener('change', intro)
      reduce.removeEventListener('change', update)
      wide.removeEventListener('change', update)
    }
  }, [])
  return (
    <>
      {motion && (
        <OptionalEffect>
          <Suspense fallback={null}>
            <Timeline />
          </Suspense>
        </OptionalEffect>
      )}
      <div className="silk" aria-hidden="true">
        {gpu && (
          <OptionalEffect>
            <Suspense fallback={null}>
              <Fabric />
            </Suspense>
          </OptionalEffect>
        )}
      </div>
    </>
  )
}
