import type { ShaderMaterial } from 'three'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { useEffect, useRef, useState, useMemo } from 'react'
import { vertexShader, fragmentShader } from './silk'
function Cloth({ low, fail }: { low: boolean; fail: () => void }) {
  const gl = useThree((s) => s.gl)
  const input = useRef({ x: 0, y: 0, scroll: 0 })
  const material = useRef<ShaderMaterial>(null)
  const initialUniforms = useMemo(
    () => ({
      time: { value: 0 },
      offsetX: { value: 0 },
      offsetY: { value: 0 },
    }),
    [],
  )
  useEffect(() => {
    const canvas = gl.domElement
    const point = (event: PointerEvent) => {
      input.current.x = event.clientX / innerWidth - 0.5
      input.current.y = event.clientY / innerHeight - 0.5
    }
    const scroll = () => {
      input.current.scroll = Math.min(1, scrollY / innerHeight)
    }
    scroll()
    canvas.addEventListener('webglcontextlost', fail)
    window.addEventListener('pointermove', point, { passive: true })
    window.addEventListener('scroll', scroll, { passive: true })
    return () => {
      canvas.removeEventListener('webglcontextlost', fail)
      window.removeEventListener('pointermove', point)
      window.removeEventListener('scroll', scroll)
    }
  }, [gl, fail])
  useFrame((_, delta) => {
    if (!material.current) return
    const { uniforms } = material.current
    const { x, y, scroll } = input.current
    const dt = Math.min(0.05, delta)
    uniforms.time.value += dt * 0.42
    uniforms.offsetX.value += (x * 0.32 - uniforms.offsetX.value) * dt * 4
    uniforms.offsetY.value +=
      (y * 0.22 + scroll * 0.4 - uniforms.offsetY.value) * dt * 4
  })
  return (
    <mesh frustumCulled={false}>
      <planeGeometry args={[2, 2, low ? 80 : 152, low ? 40 : 76]} />
      <shaderMaterial
        ref={material}
        uniforms={initialUniforms}
        vertexShader={vertexShader}
        fragmentShader={fragmentShader}
        transparent
        depthWrite={false}
      />
    </mesh>
  )
}
export default function Fabric() {
  const host = useRef<HTMLDivElement>(null)
  const [active, setActive] = useState(false)
  const [failed, setFailed] = useState(false)
  const low = navigator.hardwareConcurrency <= 6 || innerWidth < 1100
  useEffect(() => {
    const node = host.current
    if (!node || failed) return
    let visible = false
    const update = () => setActive(visible && !document.hidden)
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      update()
    })
    observer.observe(node)
    document.addEventListener('visibilitychange', update)
    return () => {
      observer.disconnect()
      document.removeEventListener('visibilitychange', update)
    }
  }, [failed])
  if (failed) return null
  return (
    <div ref={host} className="loom" data-active={active}>
      <Canvas
        frameloop={active ? 'always' : 'never'}
        dpr={low ? 1 : [1, 1.35]}
        gl={{ alpha: true, antialias: false, powerPreference: 'low-power' }}
      >
        <Cloth low={low} fail={() => setFailed(true)} />
      </Canvas>
    </div>
  )
}
