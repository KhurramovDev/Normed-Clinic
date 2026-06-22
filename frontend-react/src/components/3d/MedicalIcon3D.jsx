import React, { useRef, useState } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Float } from '@react-three/drei'
import * as THREE from 'three'

function RotatingShape({ type, hovered }) {
  const meshRef = useRef()

  useFrame((state) => {
    const time = state.clock.getElapsedTime()
    if (meshRef.current) {
      // Base rotation
      meshRef.current.rotation.y = time * 0.4
      meshRef.current.rotation.x = time * 0.2

      // Faster spin on hover
      if (hovered) {
        meshRef.current.rotation.y += 0.05
        meshRef.current.rotation.z = time * 0.6
      }
    }
  })

  // Procedural geometries and materials based on department type
  switch (type) {
    case 'cardiology':
      return (
        <group ref={meshRef}>
          {/* Abstract heart representation: Intersecting torus and spheres */}
          <mesh>
            <torusGeometry args={[0.9, 0.28, 16, 64]} />
            <meshPhysicalMaterial 
              color="#FF5252" 
              emissive="#FF1744" 
              emissiveIntensity={1.5}
              roughness={0.1}
              metalness={0.8}
            />
          </mesh>
          <mesh position={[0, 0, 0]}>
            <sphereGeometry args={[0.55, 32, 32]} />
            <meshPhysicalMaterial 
              color="#E91E63" 
              emissive="#D81B60"
              emissiveIntensity={1.0}
              roughness={0.2}
            />
          </mesh>
        </group>
      )
    case 'neurology':
      return (
        <group ref={meshRef}>
          {/* Neural Node Grid: Abstract node sphere connected with wires */}
          <mesh>
            <octahedronGeometry args={[0.95, 2]} />
            <meshBasicMaterial color="#00E5FF" wireframe />
          </mesh>
          <mesh>
            <sphereGeometry args={[0.3, 16, 16]} />
            <meshPhysicalMaterial 
              color="#00E5FF" 
              emissive="#00E5FF" 
              emissiveIntensity={1.2}
              roughness={0.1}
            />
          </mesh>
          {/* Outer floating node points */}
          {[-0.8, 0.8].map((x) => 
            [-0.8, 0.8].map((y) => (
              <mesh key={`node-${x}-${y}`} position={[x, y, 0]}>
                <sphereGeometry args={[0.08, 8, 8]} />
                <meshBasicMaterial color="#00E5FF" />
              </mesh>
            ))
          )}
        </group>
      )
    case 'urology':
      return (
        <group ref={meshRef}>
          {/* Urology water/kidney drop shape representation */}
          <mesh position={[0, -0.2, 0]}>
            <sphereGeometry args={[0.75, 32, 32]} />
            <meshPhysicalMaterial 
              color="#00B0FF" 
              emissive="#0091EA" 
              emissiveIntensity={1.2}
              roughness={0.05}
              transmission={0.6}
              thickness={1.2}
            />
          </mesh>
          <mesh position={[0, 0.35, 0]}>
            <coneGeometry args={[0.62, 0.9, 32]} />
            <meshPhysicalMaterial 
              color="#00B0FF" 
              emissive="#0091EA" 
              emissiveIntensity={1.2}
              roughness={0.05}
              transmission={0.6}
              thickness={1.2}
            />
          </mesh>
        </group>
      )
    case 'gynaecology':
      return (
        <group ref={meshRef}>
          {/* TorusKnot molecular structure, elegant representation */}
          <mesh>
            <torusKnotGeometry args={[0.72, 0.22, 100, 16]} />
            <meshPhysicalMaterial 
              color="#E040FB" 
              emissive="#D500F9" 
              emissiveIntensity={1.4}
              roughness={0.1}
              metalness={0.5}
            />
          </mesh>
        </group>
      )
    case 'lor':
      return (
        <group ref={meshRef}>
          {/* Cyber double-ring schematic representing ears/throat balance */}
          <mesh rotation={[0, 0, 0]}>
            <torusGeometry args={[0.8, 0.15, 12, 48]} />
            <meshPhysicalMaterial color="#2BB3A3" emissive="#00E676" emissiveIntensity={0.8} />
          </mesh>
          <mesh rotation={[Math.PI / 2, 0, 0]}>
            <torusGeometry args={[0.62, 0.1, 12, 48]} />
            <meshPhysicalMaterial color="#0E7C86" emissive="#00B0FF" emissiveIntensity={0.8} />
          </mesh>
        </group>
      )
    case 'pediatrics':
      return (
        <group ref={meshRef}>
          {/* Abstract child spheres system */}
          <mesh position={[0, 0.3, 0]}>
            <sphereGeometry args={[0.48, 24, 24]} />
            <meshPhysicalMaterial color="#FFC107" emissive="#FF8F00" emissiveIntensity={1.0} />
          </mesh>
          <mesh position={[0, -0.3, 0]}>
            <sphereGeometry args={[0.62, 24, 24]} />
            <meshPhysicalMaterial color="#FFB300" emissive="#FF6F00" emissiveIntensity={0.8} />
          </mesh>
        </group>
      )
    default:
      return (
        <mesh ref={meshRef}>
          <dodecahedronGeometry args={[0.85]} />
          <meshPhysicalMaterial 
            color="#0E7C86" 
            emissive="#006064" 
            emissiveIntensity={0.6}
            roughness={0.2}
            metalness={0.5}
          />
        </mesh>
      )
  }
}

export default function MedicalIcon3D({ type }) {
  const [hovered, setHovered] = useState(false)

  return (
    <div 
      style={{ width: '100px', height: '100px', display: 'inline-block', cursor: 'pointer' }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <Canvas
        camera={{ position: [0, 0, 2.6], fov: 65 }}
        gl={{ antialias: true, alpha: true }}
      >
        <ambientLight intensity={1.2} />
        <pointLight position={[5, 5, 5]} intensity={1.5} />
        <Float speed={2.5} rotationIntensity={0.15} floatIntensity={0.35}>
          <RotatingShape type={type} hovered={hovered} />
        </Float>
      </Canvas>
    </div>
  )
}
