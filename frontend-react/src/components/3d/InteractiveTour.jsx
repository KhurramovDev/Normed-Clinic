import React, { useRef, useState } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { OrbitControls, Grid, Float } from '@react-three/drei'
import * as THREE from 'three'

// Data for departments
const DEPARTMENTS = [
  {
    id: 'reception',
    name: 'Registratura & Lobbi',
    position: [0, 0.4, 1.2],
    size: [2.2, 0.8, 1.4],
    color: '#00E5FF',
    glowColor: '#00E5FF',
    description: "Klinika bosh kirish qismi, bemorlarni ro'yxatga olish, ma'lumot berish va navbatlarni taqsimlash markazi.",
    doctor: "Xush kelibsiz!",
    stats: "Kutish vaqti: < 5 daqika"
  },
  {
    id: 'cardiology',
    name: 'Kardiologiya & Terapiya',
    position: [-1.8, 0.5, -0.2],
    size: [1.4, 1.0, 1.4],
    color: '#FF5252',
    glowColor: '#FF1744',
    description: "Yurak qon tomir tizimini tashxislash, EKG, exo-kardiografiya va terapevt ko'rigi xonalari.",
    doctor: "O'ktamov Rustam Shuhratovich",
    stats: "Hozir qabulda: 2 kishi"
  },
  {
    id: 'neurology',
    name: 'Nevrologiya bo\'limi',
    position: [1.8, 0.5, -0.2],
    size: [1.4, 1.0, 1.4],
    color: '#E040FB',
    glowColor: '#D500F9',
    description: "Asab tizimi kasalliklari, bosh og'riqlari, nevroz va insultdan keyingi reabilitatsiya xizmati.",
    doctor: "Nevropatolog shifokor",
    stats: "Faol navbat: 1 bemor"
  },
  {
    id: 'diagnostics',
    name: 'Raqamli Diagnostika',
    position: [-1.2, 0.5, -1.8],
    size: [1.6, 1.0, 1.4],
    color: '#29B6F6',
    glowColor: '#00B0FF',
    description: "Zamonaviy UTT (UZI), laboratoriya tekshiruvlari va tezkor qon tahlillari o'tkazish xonalari.",
    doctor: "Laboratoriya & UTT",
    stats: "Natijalar: 15 daqiqada"
  },
  {
    id: 'stationary',
    name: 'Muolaja & Statsionar',
    position: [1.2, 0.5, -1.8],
    size: [1.6, 1.0, 1.6],
    color: '#2BB3A3',
    glowColor: '#00E676',
    description: "Kunduzgi statsionar yotoq xonalari, ukol-osma dorilar va muolaja qilish xonasi (08:00 - 22:00).",
    doctor: "Muolaja hamshirasi",
    stats: "Yotoqlar bandligi: 65%"
  }
]

function DepartmentBlock({ dept, onHover, onClick, activeId }) {
  const meshRef = useRef()
  const [hovered, setHovered] = useState(false)
  const active = activeId === dept.id

  // Animate light hovering movement
  useFrame((state) => {
    const time = state.clock.getElapsedTime()
    if (meshRef.current) {
      // Gentle scale pulse on hover/active
      const targetScale = hovered || active ? 1.06 : 1.0
      meshRef.current.scale.x += (targetScale - meshRef.current.scale.x) * 0.15
      meshRef.current.scale.y += (targetScale - meshRef.current.scale.y) * 0.15
      meshRef.current.scale.z += (targetScale - meshRef.current.scale.z) * 0.15
    }
  })

  const handlePointerOver = (e) => {
    e.stopPropagation()
    setHovered(true)
    onHover(dept)
  }

  const handlePointerOut = () => {
    setHovered(false)
  }

  return (
    <group>
      <mesh
        ref={meshRef}
        position={dept.position}
        onPointerOver={handlePointerOver}
        onPointerOut={handlePointerOut}
        onClick={(e) => {
          e.stopPropagation()
          onClick(dept)
        }}
      >
        <boxGeometry args={dept.size} />
        {/* Futuristic Frosted Physical Glass Material */}
        <meshPhysicalMaterial
          color={hovered || active ? dept.glowColor : dept.color}
          roughness={0.15}
          metalness={0.1}
          transmission={0.65}
          ior={1.45}
          thickness={1.5}
          specularIntensity={1.2}
          clearcoat={0.8}
          clearcoatRoughness={0.1}
          opacity={0.8}
          transparent
        />
      </mesh>

      {/* Wireframe border overlay for cyber look */}
      <mesh position={dept.position} scale={[1.002, 1.002, 1.002]}>
        <boxGeometry args={dept.size} />
        <meshBasicMaterial
          color={hovered || active ? dept.glowColor : '#0E7C86'}
          wireframe
          transparent
          opacity={hovered || active ? 0.9 : 0.25}
        />
      </mesh>

      {/* Room labels standing in 3D */}
      <mesh position={[dept.position[0], dept.position[1] + dept.size[1]/2 + 0.15, dept.position[2]]}>
        <sphereGeometry args={[0.04, 8, 8]} />
        <meshBasicMaterial color={hovered || active ? dept.glowColor : '#8AA4A8'} />
      </mesh>
    </group>
  )
}

function ConnectingPaths() {
  // Draw dotted pathways connecting rooms to represent clinic grid
  return (
    <group>
      {/* Central Corridor blueprint line */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.01, 0]}>
        <ringGeometry args={[0.01, 2.5, 4]} />
        <meshBasicMaterial color="rgba(14, 124, 134, 0.15)" side={THREE.DoubleSide} />
      </mesh>
    </group>
  )
}

export default function InteractiveTour() {
  const [selectedDept, setSelectedDept] = useState(DEPARTMENTS[0])

  return (
    <div style={{ display: 'grid', gridTemplateColumns: '1fr 340px', gap: '24px', height: '550px', background: 'rgba(255, 255, 255, 0.4)', borderRadius: '24px', border: '1px solid rgba(14, 124, 134, 0.08)', padding: '16px', backdropFilter: 'blur(20px)' }} className="tour-wrapper">
      {/* 3D Canvas */}
      <div style={{ position: 'relative', width: '100%', height: '100%', overflow: 'hidden', borderRadius: '16px', background: 'radial-gradient(circle at center, #F5FAFA 0%, #E8F7F8 100%)' }}>
        <Canvas
          camera={{ position: [4, 4.5, 4.5], fov: 45 }}
          gl={{ antialias: true }}
        >
          <ambientLight intensity={0.9} />
          <pointLight position={[8, 8, 8]} intensity={1.5} />
          <directionalLight position={[-4, 8, 2]} intensity={0.8} />

          <ConnectingPaths />

          {/* Render departments */}
          {DEPARTMENTS.map((dept) => (
            <DepartmentBlock
              key={dept.id}
              dept={dept}
              activeId={selectedDept?.id}
              onHover={setSelectedDept}
              onClick={setSelectedDept}
            />
          ))}

          {/* Blueprint background grid */}
          <Grid
            position={[0, -0.01, 0]}
            args={[10.5, 10.5]}
            cellSize={0.5}
            cellThickness={0.5}
            cellColor="#0E7C86"
            sectionSize={1.5}
            sectionThickness={1.0}
            sectionColor="#2BB3A3"
            fadeDistance={10}
            fadeStrength={1}
            infiniteGrid
          />

          <OrbitControls 
            enableZoom={true} 
            maxPolarAngle={Math.PI / 2.1} 
            minPolarAngle={Math.PI / 6}
            minDistance={3.5}
            maxDistance={8}
            enableDamping={true}
          />
        </Canvas>
        <div style={{ position: 'absolute', bottom: '16px', left: '16px', background: 'rgba(255, 255, 255, 0.7)', padding: '6px 12px', borderRadius: '50px', fontSize: '0.78rem', color: '#0E7C86', fontWeight: '600', border: '1px solid rgba(14, 124, 134, 0.1)', pointerEvents: 'none' }}>
          🖱️ Sichqoncha bilan 3D xaritani aylantirish yoki xonalarni tanlash mumkin
        </div>
      </div>

      {/* Info Overlay Panel */}
      <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: '16px', background: 'rgba(255, 255, 255, 0.6)', border: '1px solid rgba(14, 124, 134, 0.08)', borderRadius: '16px', backdropFilter: 'blur(10px)' }}>
        <span style={{ fontSize: '0.75rem', textTransform: 'uppercase', color: '#0E7C86', fontWeight: '700', letterSpacing: '1px', marginBottom: '8px' }}>
          Interaktiv 3D Ekskursiya
        </span>
        <h3 style={{ fontSize: '1.4rem', fontWeight: '800', marginBottom: '12px', color: '#0B1E21' }}>
          {selectedDept.name}
        </h3>
        <p style={{ fontSize: '0.88rem', color: '#4A6064', lineHeight: '1.6', marginBottom: '20px' }}>
          {selectedDept.description}
        </p>

        <div style={{ borderTop: '1px dashed rgba(14, 124, 134, 0.15)', paddingTop: '16px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
          <div>
            <span style={{ fontSize: '0.7rem', color: '#8AA4A8', textTransform: 'uppercase', display: 'block', marginBottom: '2px' }}>Shifokor / Mas'ul</span>
            <strong style={{ fontSize: '0.9rem', color: '#0B1E21' }}>{selectedDept.doctor}</strong>
          </div>
          <div>
            <span style={{ fontSize: '0.7rem', color: '#8AA4A8', textTransform: 'uppercase', display: 'block', marginBottom: '2px' }}>Navbat Holati</span>
            <strong style={{ fontSize: '0.9rem', color: '#2BB3A3' }}>{selectedDept.stats}</strong>
          </div>
        </div>
      </div>
    </div>
  )
}
