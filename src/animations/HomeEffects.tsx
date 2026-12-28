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
    function update() {
      window.clearTimeout(idle)
      setMotion(!reduce.matches)
      if (
        reduce.matches ||
        !wide.matches ||
        navigator.hardwareConcurrency < 4 ||
        !window.WebGL2RenderingContext
      ) {
        setGPU(false)
        return
      }
      idle = window.setTimeout(() => {
        try {
          const gl = document
            .createElement('canvas')
            .getContext('webgl2', { failIfMajorPerformanceCaveat: true })
          setGPU(fabricMode(reduce.matches, !!gl) === 'interactive')
          gl?.getExtension('WEBGL_lose_context')?.loseContext()
        } catch {
          setGPU(false)
        }
      }, 700)
    }
    update()
    reduce.addEventListener('change', update)
    wide.addEventListener('change', update)
    return () => {
      window.clearTimeout(idle)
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
