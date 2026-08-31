"use client";

import React, { useRef, useState, useEffect, useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Points, PointMaterial } from "@react-three/drei";
import * as THREE from "three";

function SaturnPlanet() {
  const mainGroupRef = useRef<THREE.Group>(null);
  const planetGridRef = useRef<THREE.Mesh>(null); // For rotating holographic lines
  const ring1GroupRef = useRef<THREE.Group>(null);
  const ring2GroupRef = useRef<THREE.Group>(null);

  // Generate particle systems along the ring paths to make ring movement visible
  const cyanRingParticles = useMemo(() => {
    const count = 180;
    const positions = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const angle = (i / count) * Math.PI * 2 + Math.random() * 0.05;
      const radius = 1.38 + (Math.random() - 0.5) * 0.04;
      positions[i * 3] = Math.cos(angle) * radius;
      positions[i * 3 + 1] = Math.sin(angle) * radius;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 0.02;
    }
    return positions;
  }, []);

  const purpleRingParticles = useMemo(() => {
    const count = 180;
    const positions = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const angle = (i / count) * Math.PI * 2 + Math.random() * 0.05;
      const radius = 1.38 + (Math.random() - 0.5) * 0.04;
      positions[i * 3] = Math.cos(angle) * radius;
      positions[i * 3 + 1] = Math.sin(angle) * radius;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 0.02;
    }
    return positions;
  }, []);

  useFrame((state) => {
    const time = state.clock.getElapsedTime();

    // Rotate ring groups around their tilted Z axis (Increased to high energy orbital speeds)
    if (ring1GroupRef.current) {
      ring1GroupRef.current.rotation.z = time * 0.9;
    }
    if (ring2GroupRef.current) {
      ring2GroupRef.current.rotation.z = -time * 0.7;
    }

    // Rotate the planet's grid lines so the planet rotation is visible
    if (planetGridRef.current) {
      planetGridRef.current.rotation.y = time * 0.22;
      planetGridRef.current.rotation.x = time * 0.08;
    }

    // Slow orbital tilt and mouse parallax
    if (mainGroupRef.current) {
      mainGroupRef.current.rotation.y = time * 0.05;
      
      const targetX = state.mouse.y * 0.15;
      const targetY = state.mouse.x * 0.15;
      mainGroupRef.current.rotation.x += (targetX - mainGroupRef.current.rotation.x) * 0.05;
      mainGroupRef.current.rotation.y += (targetY - mainGroupRef.current.rotation.y) * 0.05;
    }
  });

  return (
    <group ref={mainGroupRef}>
      {/* 1. Main Planet Sphere (glowing cyan circle in the middle) */}
      <mesh>
        <sphereGeometry args={[0.92, 64, 64]} />
        <meshPhysicalMaterial
          color="#06b6d4"
          emissive="#083344"
          emissiveIntensity={1.8}
          roughness={0.1}
          metalness={0.85}
          clearcoat={1.0}
          clearcoatRoughness={0.05}
        />
      </mesh>

      {/* 2. Holographic Rotating Grid Lines (making planet motion visible) */}
      <mesh ref={planetGridRef}>
        <sphereGeometry args={[0.935, 18, 18]} />
        <meshBasicMaterial
          color="#a5f3fc"
          wireframe={true}
          transparent={true}
          opacity={0.22}
        />
      </mesh>

      {/* 3. Ring 1 (Tilted Cyan Torus loop + rotating particles) */}
      <group ref={ring1GroupRef} rotation={[Math.PI / 2.8, Math.PI / 5, 0]}>
        <mesh>
          <torusGeometry args={[1.38, 0.03, 16, 100]} />
          <meshStandardMaterial
            color="#06b6d4"
            emissive="#06b6d4"
            emissiveIntensity={2.5}
            roughness={0.2}
          />
        </mesh>
        <Points positions={cyanRingParticles} stride={3}>
          <PointMaterial
            transparent
            color="#a5f3fc"
            size={0.035}
            sizeAttenuation={true}
            depthWrite={false}
            blending={THREE.AdditiveBlending}
            opacity={0.9}
          />
        </Points>
      </group>

      {/* 4. Ring 2 (Tilted Purple Torus loop + rotating particles) */}
      <group ref={ring2GroupRef} rotation={[Math.PI / 2.8, -Math.PI / 4, 0]}>
        <mesh>
          <torusGeometry args={[1.38, 0.03, 16, 100]} />
          <meshStandardMaterial
            color="#d8b4fe"
            emissive="#7c3aed"
            emissiveIntensity={2.5}
            roughness={0.2}
          />
        </mesh>
        <Points positions={purpleRingParticles} stride={3}>
          <PointMaterial
            transparent
            color="#e9d5ff"
            size={0.035}
            sizeAttenuation={true}
            depthWrite={false}
            blending={THREE.AdditiveBlending}
            opacity={0.8}
          />
        </Points>
      </group>
    </group>
  );
}

// Drifting environment particle swarm, matching the hero section style
function SpaceStars() {
  const pointsRef = useRef<THREE.Points>(null);
  const particleCount = 300;

  const positions = useMemo(() => {
    const arr = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      const theta = THREE.MathUtils.randFloat(0, Math.PI * 2);
      const phi = Math.acos(THREE.MathUtils.randFloat(-1, 1));
      const distance = THREE.MathUtils.randFloat(1.6, 4.8);

      arr[i * 3] = distance * Math.sin(phi) * Math.cos(theta);
      arr[i * 3 + 1] = distance * Math.sin(phi) * Math.sin(theta);
      arr[i * 3 + 2] = distance * Math.cos(phi);
    }
    return arr;
  }, []);

  useFrame((state) => {
    if (!pointsRef.current) return;
    const time = state.clock.getElapsedTime();

    pointsRef.current.rotation.y = time * 0.02;
    pointsRef.current.rotation.x = time * 0.01;
  });

  return (
    <group>
      <Points ref={pointsRef} positions={positions} stride={3} frustumCulled={false}>
        <PointMaterial
          transparent
          color="#06b6d4"
          size={0.045}
          sizeAttenuation={true}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
          opacity={0.65}
        />
      </Points>
      <Points positions={positions.slice(0, positions.length / 2)} stride={3} frustumCulled={false}>
        <PointMaterial
          transparent
          color="#7c3aed"
          size={0.09}
          sizeAttenuation={true}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
          opacity={0.45}
        />
      </Points>
    </group>
  );
}

export default function Saturn3D() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return (
      <div className="w-full aspect-square max-w-[450px] mx-auto flex items-center justify-center rounded-full bg-slate-950/20 border border-slate-900/40 relative">
        <div className="w-24 h-24 rounded-full bg-cyber-blue/10 animate-ping absolute" />
        <div className="w-16 h-16 rounded-full bg-cyber-purple/10 border border-cyber-purple/30 animate-pulse absolute" />
      </div>
    );
  }

  return (
    <div className="relative w-full aspect-square max-w-[450px] mx-auto flex items-center justify-center">
      {/* 3D Canvas Space */}
      <div className="absolute inset-0 z-0">
        <Canvas camera={{ position: [0, 0, 4.0], fov: 55 }} dpr={[1, 2]}>
          <ambientLight intensity={0.4} />
          {/* Dual lights accenting cyan & purple highlights */}
          <pointLight position={[5, 3, 5]} intensity={2.8} color="#06b6d4" />
          <pointLight position={[-5, -3, -5]} intensity={2.2} color="#7c3aed" />
          <directionalLight position={[0, 4, 2]} intensity={0.5} />
          
          <SaturnPlanet />
          <SpaceStars />
        </Canvas>
      </div>

      {/* Floating Glassmorphic Info Card Overlay centered underneath */}
      <div className="absolute bottom-2 left-1/2 -translate-x-1/2 z-10 w-[90%] max-w-[320px] text-left animate-float">
        <div className="glass-card rounded-2xl p-5 border border-white/[0.04] shadow-[0_8px_32px_rgba(0,0,0,0.5)] backdrop-blur-md">
          <div className="flex items-center gap-2 mb-1.5">
            <span className="w-2 h-2 rounded-full bg-cyber-blue glow-dot-blue animate-pulse" />
            <span className="text-[10px] font-mono font-bold tracking-widest text-cyber-blue uppercase">
              AI SIGNAL MATRIX
            </span>
          </div>
          <p className="text-[12px] text-slate-300 font-sans leading-relaxed">
            Adaptive systems, neural ideas, and full-stack execution.
          </p>
        </div>
      </div>
    </div>
  );
}
