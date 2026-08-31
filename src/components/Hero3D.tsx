"use client";

import React, { useRef, useState, useEffect } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Points, PointMaterial } from "@react-three/drei";
import * as THREE from "three";

function ParticleSwarm() {
  const pointsRef = useRef<THREE.Points>(null);
  const particleCount = 1200;

  // Generate random positions inside a sphere
  const positions = React.useMemo(() => {
    const arr = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      const theta = THREE.MathUtils.randFloat(0, Math.PI * 2);
      const phi = Math.acos(THREE.MathUtils.randFloat(-1, 1));
      const distance = THREE.MathUtils.randFloat(0.5, 4.5);

      arr[i * 3] = distance * Math.sin(phi) * Math.cos(theta);
      arr[i * 3 + 1] = distance * Math.sin(phi) * Math.sin(theta);
      arr[i * 3 + 2] = distance * Math.cos(phi);
    }
    return arr;
  }, []);

  useFrame((state) => {
    if (!pointsRef.current) return;

    const time = state.clock.getElapsedTime();

    // Slowly rotate the entire swarm
    pointsRef.current.rotation.y = time * 0.05;
    pointsRef.current.rotation.x = time * 0.02;

    // Apply interactive tilt based on mouse position
    const targetX = state.mouse.x * 0.3;
    const targetY = state.mouse.y * 0.3;
    
    pointsRef.current.rotation.y += (targetX - pointsRef.current.rotation.y) * 0.05;
    pointsRef.current.rotation.x += (targetY - pointsRef.current.rotation.x) * 0.05;

    // Wave motion for organic feel
    const positionsAttr = pointsRef.current.geometry.attributes.position;
    if (positionsAttr) {
      const arr = positionsAttr.array as Float32Array;
      for (let i = 0; i < particleCount; i++) {
        // Apply slight breathing expansion/contraction
        const x = arr[i * 3];
        const y = arr[i * 3 + 1];
        const z = arr[i * 3 + 2];

        const scale = 1 + Math.sin(time * 0.5 + i * 0.1) * 0.001;
        arr[i * 3] = x * scale;
        arr[i * 3 + 1] = y * scale;
        arr[i * 3 + 2] = z * scale;
      }
      positionsAttr.needsUpdate = true;
    }
  });

  return (
    <group rotation={[0, 0, Math.PI / 4]}>
      <Points ref={pointsRef} positions={positions} stride={3} frustumCulled={false}>
        <PointMaterial
          transparent
          color="#06b6d4"
          size={0.06}
          sizeAttenuation={true}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
          opacity={0.6}
        />
      </Points>
      {/* Secondary glow points in violet */}
      <Points positions={positions.slice(0, positions.length / 2)} stride={3} frustumCulled={false}>
        <PointMaterial
          transparent
          color="#7c3aed"
          size={0.12}
          sizeAttenuation={true}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
          opacity={0.4}
        />
      </Points>
    </group>
  );
}

export default function Hero3D() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return (
      <div className="absolute inset-0 bg-cyber-bg flex items-center justify-center pointer-events-none">
        {/* Fallback layout background glow */}
        <div className="absolute inset-0 bg-gradient-to-tr from-cyber-purple/10 to-cyber-blue/10 animate-pulse-slow" />
      </div>
    );
  }

  return (
    <div className="absolute inset-0 -z-10 pointer-events-none">
      <div className="w-full h-full opacity-65 md:opacity-85">
        <Canvas camera={{ position: [0, 0, 5], fov: 60 }} dpr={[1, 2]}>
          <ambientLight intensity={0.5} />
          <pointLight position={[10, 10, 10]} intensity={1.5} />
          <ParticleSwarm />
        </Canvas>
      </div>
    </div>
  );
}
