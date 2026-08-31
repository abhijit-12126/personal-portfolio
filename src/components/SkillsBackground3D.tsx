"use client";

import React, { useRef, useState, useEffect, useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Points, PointMaterial } from "@react-three/drei";
import * as THREE from "three";

function PassingParticles() {
  const pointsRef1 = useRef<THREE.Points>(null);
  const pointsRef2 = useRef<THREE.Points>(null);
  const pointsRef3 = useRef<THREE.Points>(null); // For larger, brighter balls
  
  const particleCount = 80; // Standard particles
  const brightCount = 20;    // Bright, prominent balls

  // Generate initial random coordinates in a box space
  const initialData = useMemo(() => {
    const pos1 = new Float32Array(particleCount * 3);
    const pos2 = new Float32Array(particleCount * 3);
    const pos3 = new Float32Array(brightCount * 3); // Bright balls
    
    const vels1 = new Float32Array(particleCount);
    const vels2 = new Float32Array(particleCount);
    const vels3 = new Float32Array(brightCount);    // Bright speeds

    for (let i = 0; i < particleCount; i++) {
      // Group 1 (Cyan)
      pos1[i * 3] = THREE.MathUtils.randFloat(-5, 5);     // X
      pos1[i * 3 + 1] = THREE.MathUtils.randFloat(-4.5, 4.5); // Y
      pos1[i * 3 + 2] = THREE.MathUtils.randFloat(-4, 2);     // Z
      vels1[i] = THREE.MathUtils.randFloat(0.4, 1.2);         // Speed

      // Group 2 (Purple)
      pos2[i * 3] = THREE.MathUtils.randFloat(-5, 5);     // X
      pos2[i * 3 + 1] = THREE.MathUtils.randFloat(-4.5, 4.5); // Y
      pos2[i * 3 + 2] = THREE.MathUtils.randFloat(-4, 2);     // Z
      vels2[i] = THREE.MathUtils.randFloat(0.4, 1.2);         // Speed
    }

    for (let i = 0; i < brightCount; i++) {
      // Group 3 (Bright White/Cyan)
      pos3[i * 3] = THREE.MathUtils.randFloat(-4.5, 4.5);
      pos3[i * 3 + 1] = THREE.MathUtils.randFloat(-4.5, 4.5);
      pos3[i * 3 + 2] = THREE.MathUtils.randFloat(-2, 3); // closer to camera for brightness
      vels3[i] = THREE.MathUtils.randFloat(0.8, 1.8);     // float slightly faster
    }

    return { pos1, pos2, pos3, vels1, vels2, vels3 };
  }, []);

  useFrame((state) => {
    const time = state.clock.getElapsedTime();

    // 1. Animate Cyan particles rising
    if (pointsRef1.current) {
      const posAttr = pointsRef1.current.geometry.attributes.position;
      if (posAttr) {
        const arr = posAttr.array as Float32Array;
        for (let i = 0; i < particleCount; i++) {
          arr[i * 3 + 1] += initialData.vels1[i] * 0.012; // float upward
          arr[i * 3] += Math.sin(time * 0.5 + i) * 0.002;  // side wave
          
          if (arr[i * 3 + 1] > 4.5) {
            arr[i * 3 + 1] = -4.5;
            arr[i * 3] = THREE.MathUtils.randFloat(-5, 5);
          }
        }
        posAttr.needsUpdate = true;
      }
      pointsRef1.current.rotation.y = time * 0.015;
    }

    // 2. Animate Purple particles rising
    if (pointsRef2.current) {
      const posAttr = pointsRef2.current.geometry.attributes.position;
      if (posAttr) {
        const arr = posAttr.array as Float32Array;
        for (let i = 0; i < particleCount; i++) {
          arr[i * 3 + 1] += initialData.vels2[i] * 0.012; // float upward
          arr[i * 3] += Math.cos(time * 0.5 + i) * 0.002;  // side wave
          
          if (arr[i * 3 + 1] > 4.5) {
            arr[i * 3 + 1] = -4.5;
            arr[i * 3] = THREE.MathUtils.randFloat(-5, 5);
          }
        }
        posAttr.needsUpdate = true;
      }
      pointsRef2.current.rotation.y = -time * 0.01;
    }

    // 3. Animate Bright particles rising
    if (pointsRef3.current) {
      const posAttr = pointsRef3.current.geometry.attributes.position;
      if (posAttr) {
        const arr = posAttr.array as Float32Array;
        for (let i = 0; i < brightCount; i++) {
          arr[i * 3 + 1] += initialData.vels3[i] * 0.015; // float upward
          arr[i * 3] += Math.sin(time * 0.8 + i) * 0.003;  // side wave
          
          if (arr[i * 3 + 1] > 4.5) {
            arr[i * 3 + 1] = -4.5;
            arr[i * 3] = THREE.MathUtils.randFloat(-4.5, 4.5);
          }
        }
        posAttr.needsUpdate = true;
      }
      pointsRef3.current.rotation.y = time * 0.025;
    }
  });

  return (
    <group>
      {/* Cyan passing balls */}
      <Points ref={pointsRef1} positions={initialData.pos1} stride={3} frustumCulled={false}>
        <PointMaterial
          transparent
          color="#06b6d4"
          size={0.065}
          sizeAttenuation={true}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
          opacity={0.5}
        />
      </Points>

      {/* Purple passing balls */}
      <Points ref={pointsRef2} positions={initialData.pos2} stride={3} frustumCulled={false}>
        <PointMaterial
          transparent
          color="#8b5cf6"
          size={0.1}
          sizeAttenuation={true}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
          opacity={0.35}
        />
      </Points>

      {/* Bright glowing white/cyan foreground balls */}
      <Points ref={pointsRef3} positions={initialData.pos3} stride={3} frustumCulled={false}>
        <PointMaterial
          transparent
          color="#e0f2fe"
          size={0.18}
          sizeAttenuation={true}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
          opacity={0.8}
        />
      </Points>
    </group>
  );
}

export default function SkillsBackground3D() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return null;
  }

  return (
    <div className="absolute inset-0 pointer-events-none -z-10 w-full h-full opacity-70">
      <Canvas camera={{ position: [0, 0, 5], fov: 60 }} dpr={[1, 2]}>
        <ambientLight intensity={0.55} />
        <PassingParticles />
      </Canvas>
    </div>
  );
}
