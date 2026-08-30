"use client"

import { Canvas, useFrame } from "@react-three/fiber"
import { useRef, Suspense } from "react"
import { Float, MeshDistortMaterial, Icosahedron } from "@react-three/drei"
import type * as THREE from "three"

function AnimatedSphere() {
  const meshRef = useRef<THREE.Mesh>(null)

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.x = state.clock.elapsedTime * 0.2
      meshRef.current.rotation.y = state.clock.elapsedTime * 0.3
    }
  })

  return (
    <Float speed={2} rotationIntensity={1} floatIntensity={2}>
      <Icosahedron ref={meshRef} args={[1.5, 4]}>
        <MeshDistortMaterial
          color="#00D1FF"
          attach="material"
          distort={0.4}
          speed={2}
          roughness={0.2}
          metalness={0.8}
          emissive="#00D1FF"
          emissiveIntensity={0.2}
        />
      </Icosahedron>
    </Float>
  )
}

function InnerCore() {
  const meshRef = useRef<THREE.Mesh>(null)

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.x = -state.clock.elapsedTime * 0.4
      meshRef.current.rotation.y = -state.clock.elapsedTime * 0.5
    }
  })

  return (
    <Float speed={3} rotationIntensity={2} floatIntensity={1}>
      <Icosahedron ref={meshRef} args={[0.8, 2]}>
        <MeshDistortMaterial
          color="#7C3AED"
          attach="material"
          distort={0.6}
          speed={3}
          roughness={0.3}
          metalness={0.9}
          emissive="#7C3AED"
          emissiveIntensity={0.3}
          wireframe
        />
      </Icosahedron>
    </Float>
  )
}

function Lights() {
  return (
    <>
      <ambientLight intensity={0.3} />
      <pointLight position={[10, 10, 10]} intensity={1} color="#00D1FF" />
      <pointLight position={[-10, -10, -10]} intensity={0.5} color="#7C3AED" />
      <spotLight
        position={[0, 10, 0]}
        angle={0.3}
        penumbra={1}
        intensity={0.5}
        color="#FFFFFF"
      />
    </>
  )
}

export function Hero3D() {
  return (
    <div className="absolute inset-0 z-0">
      <Canvas
        camera={{ position: [0, 0, 5], fov: 50 }}
        gl={{ antialias: true, alpha: true }}
        style={{ background: "transparent" }}
      >
        <Suspense fallback={null}>
          <Lights />
          <AnimatedSphere />
          <InnerCore />
        </Suspense>
      </Canvas>
    </div>
  )
}
