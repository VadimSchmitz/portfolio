import { useRef, useMemo } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { OrbitControls } from '@react-three/drei'
import * as THREE from 'three'

/**
 * 3D animated Lorenz attractor using Three.js / React Three Fiber.
 * The curve is computed in real-time and rendered as a glowing line.
 */

const SIGMA = 10
const RHO = 28
const BETA = 8 / 3
const DT = 0.005
const MAX_POINTS = 6000

function LorenzCurve() {
  const lineRef = useRef<THREE.Line>(null)
  const pointsRef = useRef<THREE.Vector3[]>([new THREE.Vector3(0.1, 0, 0)])
  const posRef = useRef({ x: 0.1, y: 0, z: 0 })

  const geometry = useMemo(() => {
    const geo = new THREE.BufferGeometry()
    const positions = new Float32Array(MAX_POINTS * 3)
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3))
    geo.setDrawRange(0, 1)

    // Vertex colors for gradient effect
    const colors = new Float32Array(MAX_POINTS * 3)
    geo.setAttribute('color', new THREE.BufferAttribute(colors, 3))

    return geo
  }, [])

  useFrame(() => {
    const { x, y, z } = posRef.current
    const points = pointsRef.current

    // Integrate a few steps per frame for smooth growth
    for (let i = 0; i < 8; i++) {
      const dx = SIGMA * (posRef.current.y - posRef.current.x)
      const dy = posRef.current.x * (RHO - posRef.current.z) - posRef.current.y
      const dz = posRef.current.x * posRef.current.y - BETA * posRef.current.z

      posRef.current.x += dx * DT
      posRef.current.y += dy * DT
      posRef.current.z += dz * DT

      if (points.length < MAX_POINTS) {
        points.push(new THREE.Vector3(
          posRef.current.x,
          posRef.current.y,
          posRef.current.z
        ))
      } else {
        // Shift and append
        points.shift()
        points.push(new THREE.Vector3(
          posRef.current.x,
          posRef.current.y,
          posRef.current.z
        ))
      }
    }

    // Update buffer
    const posAttr = geometry.getAttribute('position') as THREE.BufferAttribute
    const colAttr = geometry.getAttribute('color') as THREE.BufferAttribute
    const len = points.length

    for (let i = 0; i < len; i++) {
      posAttr.setXYZ(i, points[i].x, points[i].y, points[i].z - 25)
      // Color gradient: purple → blue → cyan along the trail
      const t = i / len
      colAttr.setXYZ(
        i,
        0.49 * (1 - t) + 0.23 * t,  // R
        0.23 * (1 - t) + 0.51 * t,   // G
        0.93 * (1 - t) + 0.96 * t    // B
      )
    }

    posAttr.needsUpdate = true
    colAttr.needsUpdate = true
    geometry.setDrawRange(0, len)
  })

  return (
    <line ref={lineRef as any}>
      <bufferGeometry attach="geometry" {...geometry} />
      <lineBasicMaterial
        attach="material"
        vertexColors
        transparent
        opacity={0.85}
        linewidth={1}
      />
    </line>
  )
}

function Particles() {
  const ref = useRef<THREE.Points>(null)

  const { positions, velocities } = useMemo(() => {
    const count = 200
    const positions = new Float32Array(count * 3)
    const velocities = new Float32Array(count * 3)
    for (let i = 0; i < count; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 60
      positions[i * 3 + 1] = (Math.random() - 0.5) * 60
      positions[i * 3 + 2] = (Math.random() - 0.5) * 60
      velocities[i * 3] = (Math.random() - 0.5) * 0.02
      velocities[i * 3 + 1] = (Math.random() - 0.5) * 0.02
      velocities[i * 3 + 2] = (Math.random() - 0.5) * 0.02
    }
    return { positions, velocities }
  }, [])

  useFrame(() => {
    if (!ref.current) return
    const pos = ref.current.geometry.getAttribute('position') as THREE.BufferAttribute
    for (let i = 0; i < pos.count; i++) {
      pos.setX(i, pos.getX(i) + velocities[i * 3])
      pos.setY(i, pos.getY(i) + velocities[i * 3 + 1])
      pos.setZ(i, pos.getZ(i) + velocities[i * 3 + 2])
    }
    pos.needsUpdate = true
  })

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions, 3]}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.3}
        color="#7c3aed"
        transparent
        opacity={0.4}
        sizeAttenuation
      />
    </points>
  )
}

export default function LorenzViz() {
  return (
    <Canvas
      camera={{ position: [0, 0, 60], fov: 60 }}
      style={{ background: 'transparent' }}
      gl={{ alpha: true, antialias: true }}
    >
      <ambientLight intensity={0.5} />
      <LorenzCurve />
      <Particles />
      <OrbitControls
        enableZoom={true}
        enablePan={false}
        autoRotate
        autoRotateSpeed={0.5}
        minDistance={20}
        maxDistance={120}
      />
    </Canvas>
  )
}
