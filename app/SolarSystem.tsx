'use client'

import { Canvas, useFrame } from '@react-three/fiber'
import { OrbitControls, Stars } from '@react-three/drei'
import { useRef, useState } from 'react'
import * as THREE from 'three'

interface PlanetProps {
  name: string
  size: number
  distance: number
  color: string
  speed: number
  rotationSpeed: number
  hasRing?: boolean
  speedMultiplier: number
}

function Planet({ name, size, distance, color, speed, rotationSpeed, hasRing, speedMultiplier }: PlanetProps) {
  const meshRef = useRef<THREE.Mesh>(null)
  const groupRef = useRef<THREE.Group>(null)
  const [hovered, setHovered] = useState(false)

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y += speed * speedMultiplier * 0.001
    }
    if (meshRef.current) {
      meshRef.current.rotation.y += rotationSpeed * 0.01
    }
  })

  return (
    <group ref={groupRef}>
      <mesh position={[distance, 0, 0]} ref={meshRef}
        onPointerOver={() => setHovered(true)}
        onPointerOut={() => setHovered(false)}
        scale={hovered ? 1.2 : 1}
      >
        <sphereGeometry args={[size, 32, 32]} />
        <meshStandardMaterial
          color={color}
          emissive={color}
          emissiveIntensity={hovered ? 0.5 : 0.2}
        />
      </mesh>

      {hasRing && (
        <mesh position={[distance, 0, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <ringGeometry args={[size * 1.5, size * 2, 64]} />
          <meshStandardMaterial
            color="#DAA520"
            side={THREE.DoubleSide}
            transparent
            opacity={0.6}
          />
        </mesh>
      )}

      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <ringGeometry args={[distance, distance + 0.05, 128]} />
        <meshBasicMaterial color="#333333" side={THREE.DoubleSide} transparent opacity={0.3} />
      </mesh>
    </group>
  )
}

function Sun() {
  const meshRef = useRef<THREE.Mesh>(null)

  useFrame(() => {
    if (meshRef.current) {
      meshRef.current.rotation.y += 0.002
    }
  })

  return (
    <mesh ref={meshRef}>
      <sphereGeometry args={[3, 32, 32]} />
      <meshStandardMaterial
        color="#FDB813"
        emissive="#FDB813"
        emissiveIntensity={1}
      />
      <pointLight intensity={2} distance={100} />
    </mesh>
  )
}

export default function SolarSystem() {
  const [speed, setSpeed] = useState(1)
  const [isPaused, setIsPaused] = useState(false)
  const [showOrbits, setShowOrbits] = useState(true)

  const planets = [
    { name: 'Mercury', size: 0.4, distance: 5, color: '#8C7853', speed: 4.74, rotationSpeed: 0.1 },
    { name: 'Venus', size: 0.9, distance: 7, color: '#FFC649', speed: 3.50, rotationSpeed: 0.05 },
    { name: 'Earth', size: 1, distance: 9, color: '#4169E1', speed: 2.98, rotationSpeed: 0.2 },
    { name: 'Mars', size: 0.5, distance: 11, color: '#CD5C5C', speed: 2.41, rotationSpeed: 0.18 },
    { name: 'Jupiter', size: 2.2, distance: 15, color: '#DAA520', speed: 1.31, rotationSpeed: 0.4 },
    { name: 'Saturn', size: 1.8, distance: 19, color: '#F4A460', speed: 0.97, rotationSpeed: 0.35, hasRing: true },
    { name: 'Uranus', size: 1.4, distance: 23, color: '#4FD0E0', speed: 0.68, rotationSpeed: 0.25 },
    { name: 'Neptune', size: 1.3, distance: 27, color: '#4169E1', speed: 0.54, rotationSpeed: 0.23 },
  ]

  return (
    <>
      <div className="controls">
        <h1>Solar System</h1>
        <div>
          <button onClick={() => setIsPaused(!isPaused)}>
            {isPaused ? '▶ Play' : '⏸ Pause'}
          </button>
          <button onClick={() => setSpeed(1)}>Reset Speed</button>
        </div>
        <label>
          Speed: {speed.toFixed(1)}x
          <input
            type="range"
            min="0"
            max="5"
            step="0.1"
            value={speed}
            onChange={(e) => setSpeed(parseFloat(e.target.value))}
          />
        </label>
        <label>
          <input
            type="checkbox"
            checked={showOrbits}
            onChange={(e) => setShowOrbits(e.target.checked)}
          />
          Show Orbits
        </label>
      </div>

      <div className="info">
        <strong>Controls:</strong><br />
        • Left click + drag to rotate<br />
        • Right click + drag to pan<br />
        • Scroll to zoom<br />
        • Hover over planets to highlight
      </div>

      <Canvas camera={{ position: [0, 30, 30], fov: 60 }}>
        <color attach="background" args={['#000000']} />
        <ambientLight intensity={0.1} />
        <Stars radius={300} depth={50} count={5000} factor={4} saturation={0} fade speed={1} />

        <Sun />

        {planets.map((planet) => (
          <Planet
            key={planet.name}
            {...planet}
            speedMultiplier={isPaused ? 0 : speed}
          />
        ))}

        <OrbitControls
          enablePan={true}
          enableZoom={true}
          enableRotate={true}
          minDistance={10}
          maxDistance={80}
        />
      </Canvas>
    </>
  )
}
