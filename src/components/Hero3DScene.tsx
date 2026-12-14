"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Float, Sparkles, MeshDistortMaterial } from "@react-three/drei";
import * as THREE from "three";

function ParticleField() {
  const count = 260;
  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      arr[i * 3] = (Math.random() - 0.5) * 18;
      arr[i * 3 + 1] = (Math.random() - 0.5) * 12;
      arr[i * 3 + 2] = (Math.random() - 0.5) * 12 - 2;
    }
    return arr;
  }, []);

  const pointsRef = useRef<THREE.Points>(null);

  useFrame((state) => {
    if (!pointsRef.current) return;
    pointsRef.current.rotation.y = state.clock.elapsedTime * 0.03;
    pointsRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.05) * 0.06;
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions, 3]}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.045}
        color="#e50914"
        transparent
        opacity={0.75}
        sizeAttenuation
      />
    </points>
  );
}

function WorkstationCore() {
  const groupRef = useRef<THREE.Group>(null);
  const ring1Ref = useRef<THREE.Mesh>(null);
  const ring2Ref = useRef<THREE.Mesh>(null);
  const icoRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    if (groupRef.current) {
      groupRef.current.rotation.y = Math.sin(t * 0.35) * 0.16;
      groupRef.current.position.y = Math.sin(t * 0.8) * 0.12;
    }
    if (ring1Ref.current) {
      ring1Ref.current.rotation.z = t * 0.35;
      ring1Ref.current.rotation.x = Math.PI / 3 + Math.sin(t * 0.4) * 0.15;
    }
    if (ring2Ref.current) {
      ring2Ref.current.rotation.z = -t * 0.25;
      ring2Ref.current.rotation.y = t * 0.3;
    }
    if (icoRef.current) {
      icoRef.current.rotation.x = t * 0.4;
      icoRef.current.rotation.y = t * 0.5;
    }
  });

  return (
    <group ref={groupRef} position={[0, -0.1, 0]}>
      {/* Futuristic Monitor / Workstation Frame */}
      <group position={[0, 0.25, 0]}>
        {/* Outer Chassis */}
        <mesh>
          <boxGeometry args={[2.5, 1.5, 0.08]} />
          <meshStandardMaterial
            color="#111111"
            metalness={0.85}
            roughness={0.25}
          />
        </mesh>
        {/* Glowing Red Rim */}
        <mesh position={[0, 0, -0.01]}>
          <boxGeometry args={[2.56, 1.56, 0.04]} />
          <meshBasicMaterial color="#e50914" transparent opacity={0.45} />
        </mesh>
        {/* Screen Surface */}
        <mesh position={[0, 0, 0.045]}>
          <planeGeometry args={[2.32, 1.32]} />
          <meshStandardMaterial
            color="#070709"
            emissive="#e50914"
            emissiveIntensity={0.14}
            roughness={0.15}
            metalness={0.6}
          />
        </mesh>
        {/* Code Lines on Screen */}
        {[-0.4, -0.2, 0, 0.2, 0.4].map((y, idx) => (
          <mesh
            key={idx}
            position={[-0.45 + (idx % 2) * 0.2, y, 0.052]}
          >
            <planeGeometry args={[1.1 - idx * 0.1, 0.055]} />
            <meshBasicMaterial
              color={idx % 2 === 0 ? "#e50914" : "#ffffff"}
              transparent
              opacity={idx % 2 === 0 ? 0.85 : 0.45}
            />
          </mesh>
        ))}
        {/* Stand Neck */}
        <mesh position={[0, -0.95, -0.05]}>
          <boxGeometry args={[0.18, 0.45, 0.08]} />
          <meshStandardMaterial color="#18181b" metalness={0.8} roughness={0.2} />
        </mesh>
        {/* Desk Base */}
        <mesh position={[0, -1.2, 0.35]} rotation={[-0.08, 0, 0]}>
          <boxGeometry args={[2.2, 0.06, 1.0]} />
          <meshStandardMaterial color="#121214" metalness={0.75} roughness={0.3} />
        </mesh>
        {/* Keyboard Deck Glow */}
        <mesh position={[0, -1.165, 0.45]} rotation={[-Math.PI / 2 - 0.08, 0, 0]}>
          <planeGeometry args={[1.5, 0.45]} />
          <meshBasicMaterial color="#e50914" transparent opacity={0.28} />
        </mesh>
      </group>

      {/* Orbital Rings */}
      <mesh ref={ring1Ref}>
        <torusGeometry args={[2.35, 0.018, 16, 80]} />
        <meshBasicMaterial color="#e50914" transparent opacity={0.55} />
      </mesh>
      <mesh ref={ring2Ref}>
        <torusGeometry args={[2.75, 0.012, 16, 80]} />
        <meshBasicMaterial color="#ffffff" transparent opacity={0.22} />
      </mesh>

      {/* Floating Wireframe Icosahedron */}
      <Float speed={2} rotationIntensity={1.2} floatIntensity={0.8}>
        <mesh ref={icoRef} position={[-2.2, 1.15, 0.4]}>
          <icosahedronGeometry args={[0.38, 0]} />
          <meshStandardMaterial
            color="#e50914"
            wireframe
            emissive="#e50914"
            emissiveIntensity={0.6}
          />
        </mesh>
      </Float>

      {/* Distorted Interactive Sphere */}
      <Float speed={1.8} rotationIntensity={0.6} floatIntensity={0.9}>
        <mesh position={[2.25, -0.65, 0.5]}>
          <sphereGeometry args={[0.32, 32, 32]} />
          <MeshDistortMaterial
            color="#e50914"
            emissive="#7f0008"
            emissiveIntensity={0.45}
            distort={0.35}
            speed={2.2}
            roughness={0.2}
            metalness={0.8}
          />
        </mesh>
      </Float>
    </group>
  );
}

function CameraRig() {
  const { camera, pointer } = useThree();
  const target = useMemo(() => new THREE.Vector3(), []);

  useFrame(() => {
    target.set(pointer.x * 0.65, pointer.y * 0.4, 5.8);
    camera.position.lerp(target, 0.04);
    camera.lookAt(0, 0, 0);
  });

  return null;
}

export function Hero3DScene() {
  const [webglReady, setWebglReady] = useState<boolean>(false);

  useEffect(() => {
    try {
      const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;
      if (reducedMotion) {
        setWebglReady(false);
        return;
      }
      const canvas = document.createElement("canvas");
      const gl =
        canvas.getContext("webgl2") ||
        canvas.getContext("webgl") ||
        canvas.getContext("experimental-webgl");
      setWebglReady(Boolean(gl));
    } catch {
      setWebglReady(false);
    }
  }, []);

  if (!webglReady) {
    return (
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden bg-cyber-grid opacity-40"
      >
        <div className="absolute top-1/4 right-1/4 h-72 w-72 rounded-full bg-[#E50914]/15 blur-[100px]" />
        <div className="absolute bottom-1/4 left-1/4 h-80 w-80 rounded-full bg-[#E50914]/10 blur-[120px]" />
      </div>
    );
  }

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 opacity-80"
    >
      <Canvas
        dpr={[1, 1.5]}
        camera={{ position: [0, 0, 5.8], fov: 46 }}
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      >
        <ambientLight intensity={0.45} />
        <pointLight position={[5, 5, 5]} intensity={1.6} color="#ffffff" />
        <pointLight position={[-5, -3, 3]} intensity={2.2} color="#e50914" />
        <ParticleField />
        <WorkstationCore />
        <Sparkles
          count={45}
          scale={8}
          size={1.8}
          speed={0.35}
          color="#e50914"
          opacity={0.55}
        />
        <CameraRig />
      </Canvas>
    </div>
  );
}
