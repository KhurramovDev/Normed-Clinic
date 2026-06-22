import React, { useRef, useState, useMemo } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Float } from '@react-three/drei'
import * as THREE from 'three'

function DnaStrand({ particleCount = 45, radius = 2.2, height = 8 }) {
  const groupRef = useRef()
  const [mouse, setMouse] = useState({ x: 0, y: 0 })

  // Mouse tracker for tilting animation
  React.useEffect(() => {
    const handleMouseMove = (e) => {
      setMouse({
        x: (e.clientX / window.innerWidth) - 0.5,
        y: (e.clientY / window.innerHeight) - 0.5,
      })
    }
    window.addEventListener('mousemove', handleMouseMove)
    return () => window.removeEventListener('mousemove', handleMouseMove)
  }, [])

  // Generate coordinates for DNA double helix particles and connecting bars
  const { pointsA, pointsB, rungs } = useMemo(() => {
    const ptsA = []
    const ptsB = []
    const rngs = []

    for (let i = 0; i < particleCount; i++) {
      const t = (i / particleCount) * Math.PI * 4.5 // spiral loops
      const y = (i / particleCount) * height - height / 2

      // Strand A
      const xA = Math.sin(t) * radius
      const zA = Math.cos(t) * radius
      ptsA.push(new THREE.Vector3(xA, y, zA))

      // Strand B (opposite phase by adding PI)
      const xB = Math.sin(t + Math.PI) * radius
      const zB = Math.cos(t + Math.PI) * radius
      ptsB.push(new THREE.Vector3(xB, y, zB))

      // Rungs connecting A and B (every second index for clean look)
      if (i % 2 === 0) {
        rngs.push({
          start: new THREE.Vector3(xA, y, zA),
          end: new THREE.Vector3(xB, y, zB),
        })
      }
    }
    return { pointsA: ptsA, pointsB: ptsB, rungs: rngs }
  }, [particleCount, radius, height])

  // Frameloop animation
  useFrame((state) => {
    const time = state.clock.getElapsedTime()
    
    // Auto rotation
    groupRef.current.rotation.y = time * 0.15
    
    // Smooth mouse tilt integration
    const targetX = mouse.x * 0.4
    const targetY = mouse.y * 0.3
    groupRef.current.rotation.x += (targetY - groupRef.current.rotation.x) * 0.1
    groupRef.current.rotation.z += (targetX - groupRef.current.rotation.z) * 0.1
  })

  return (
    <group ref={groupRef}>
      {/* Helix A Spheres */}
      {pointsA.map((p, idx) => (
        <mesh key={`a-${idx}`} position={p}>
          <sphereGeometry args={[0.12, 16, 16]} />
          <meshPhysicalMaterial 
            color="#00E5FF" 
            emissive="#00B0FF" 
            emissiveIntensity={1.5}
            roughness={0.1}
            metalness={0.8}
          />
        </mesh>
      ))}

      {/* Helix B Spheres */}
      {pointsB.map((p, idx) => (
        <mesh key={`b-${idx}`} position={p}>
          <sphereGeometry args={[0.12, 16, 16]} />
          <meshPhysicalMaterial 
            color="#2BB3A3" 
            emissive="#00E676" 
            emissiveIntensity={1.2}
            roughness={0.1}
            metalness={0.8}
          />
        </mesh>
      ))}

      {/* Connecting Rungs (Cylinder components) */}
      {rungs.map((r, idx) => {
        // Calculate direction vector, distance, and midpoint
        const dir = new THREE.Vector3().subVectors(r.end, r.start)
        const length = dir.length()
        const midPoint = new THREE.Vector3().addVectors(r.start, r.end).multiplyScalar(0.5)

        // Calculate rotation quaternion to align cylinder with direction vector
        const up = new THREE.Vector3(0, 1, 0)
        const quaternion = new THREE.Quaternion().setFromUnitVectors(up, dir.clone().normalize())

        return (
          <mesh key={`rung-${idx}`} position={midPoint} quaternion={quaternion}>
            <cylinderGeometry args={[0.025, 0.025, length, 8]} />
            <meshPhysicalMaterial
              color="#0E7C86"
              emissive="#006064"
              emissiveIntensity={0.5}
              roughness={0.2}
              transmission={0.3}
              opacity={0.8}
              transparent
            />
          </mesh>
        )
      })}
    </group>
  )
}

export default function DnaScene() {
  return (
    <div style={{ width: '100%', height: '100%', minHeight: '500px', position: 'relative' }}>
      <Canvas
        camera={{ position: [0, 0, 7.5], fov: 60 }}
        gl={{ antialias: true, alpha: true }}
      >
        <ambientLight intensity={0.8} />
        <pointLight position={[10, 10, 10]} intensity={1.5} />
        <directionalLight position={[-5, 5, -5]} intensity={1} />
        <Float speed={1.8} rotationIntensity={0.25} floatIntensity={0.6}>
          <DnaStrand />
        </Float>
      </Canvas>
    </div>
  )
}
