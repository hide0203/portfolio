"use client";

import { useMemo, useRef, type RefObject } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import type { PointerState } from "@/hooks/usePointer";
import { webglConfig } from "@/lib/webgl/config";

/**
 * Tiny seeded PRNG (mulberry32). Unlike Math.random(), this is a pure
 * function of its seed — same input, same output, every time. That's
 * what makes it safe to call inside useMemo under React's purity
 * rules (and, incidentally, gives a stable/reproducible particle
 * field instead of a new random layout on every remount).
 */
function createSeededRandom(seed: number) {
  let state = seed;
  return function seededRandom() {
    state |= 0;
    state = (state + 0x6d2b79f5) | 0;
    let t = Math.imul(state ^ (state >>> 15), 1 | state);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function useSphericalPositions(count: number, minRadius: number, maxRadius: number) {
  return useMemo(() => {
    const random = createSeededRandom(1337);
    const positions = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const radius = minRadius + random() * (maxRadius - minRadius);
      const theta = random() * Math.PI * 2;
      const phi = Math.acos(2 * random() - 1);
      positions[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta);
      positions[i * 3 + 2] = radius * Math.cos(phi);
    }
    return positions;
  }, [count, minRadius, maxRadius]);
}

/**
 * Per-vertex color buffer so the "data node" read comes from a single
 * draw call (vertex colors) rather than a second points/material pass
 * for the accent-colored subset. Uses its own seeded stream (4242,
 * distinct from the position seed 1337) so which particles get
 * flagged accent-color is independent of where they're placed.
 */
function useVertexColors(count: number, primaryHex: string, accentHex: string, accentRatio: number) {
  return useMemo(() => {
    const random = createSeededRandom(4242);
    const primary = new THREE.Color(primaryHex);
    const accent = new THREE.Color(accentHex);
    const colors = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const c = random() < accentRatio ? accent : primary;
      colors[i * 3] = c.r;
      colors[i * 3 + 1] = c.g;
      colors[i * 3 + 2] = c.b;
    }
    return colors;
  }, [count, primaryHex, accentHex, accentRatio]);
}

/**
 * Static "neural net" connecting lines between nearby particles.
 * Computed once here, via useMemo keyed on the same `positions`
 * buffer — NOT recomputed per frame, so the O(n²) nearest-neighbor
 * scan (worst case ~800k distance checks at 900 particles) runs once
 * on mount and costs nothing at 60fps afterward. Stops early once
 * `maxConnections` is hit, both as a performance ceiling and because
 * a fully-connected field reads as noise rather than a network.
 */
function useNeuralNetLines(positions: Float32Array, count: number, maxDistance: number, maxConnections: number) {
  return useMemo(() => {
    const maxDistanceSq = maxDistance * maxDistance;
    const linePositions: number[] = [];
    let connections = 0;

    outer: for (let i = 0; i < count; i++) {
      const ix = positions[i * 3];
      const iy = positions[i * 3 + 1];
      const iz = positions[i * 3 + 2];

      for (let j = i + 1; j < count; j++) {
        const dx = ix - positions[j * 3];
        const dy = iy - positions[j * 3 + 1];
        const dz = iz - positions[j * 3 + 2];
        const distanceSq = dx * dx + dy * dy + dz * dz;

        if (distanceSq < maxDistanceSq) {
          linePositions.push(ix, iy, iz, positions[j * 3], positions[j * 3 + 1], positions[j * 3 + 2]);
          connections += 1;
          if (connections >= maxConnections) break outer;
        }
      }
    }

    return new Float32Array(linePositions);
  }, [positions, count, maxDistance, maxConnections]);
}

export function ParticleField({
  pointer,
  particleCount,
}: {
  pointer: RefObject<PointerState>;
  particleCount: number;
}) {
  // Two nested groups so idle auto-spin and pointer-driven tilt never
  // fight over the same rotation value:
  //  - spinRef advances continuously every frame (the ambient drift)
  //  - tiltRef eases toward the pointer (the interactive response)
  const spinRef = useRef<THREE.Group>(null);
  const tiltRef = useRef<THREE.Group>(null);

  const { particles, wireframe, neuralNet, motion } = webglConfig;
  const positions = useSphericalPositions(particleCount, particles.minRadius, particles.maxRadius);
  const colors = useVertexColors(particleCount, particles.colorPrimary, particles.colorAccent, particles.accentRatio);
  const linePositions = useNeuralNetLines(
    positions,
    particleCount,
    neuralNet.maxDistance,
    neuralNet.maxConnections
  );

  useFrame((_, delta) => {
    if (spinRef.current) {
      spinRef.current.rotation.y += delta * motion.idleRotationSpeedY;
      spinRef.current.rotation.x += delta * motion.idleRotationSpeedX;
    }

    if (tiltRef.current) {
      const targetRotX = pointer.current.y * motion.pointerTiltStrength;
      const targetRotY = pointer.current.x * motion.pointerTiltStrength;
      tiltRef.current.rotation.x = THREE.MathUtils.lerp(
        tiltRef.current.rotation.x,
        targetRotX,
        motion.pointerEase
      );
      tiltRef.current.rotation.y = THREE.MathUtils.lerp(
        tiltRef.current.rotation.y,
        targetRotY,
        motion.pointerEase
      );
    }
  });

  return (
    <group ref={tiltRef}>
      <group ref={spinRef}>
        <points>
          <bufferGeometry>
            <bufferAttribute attach="attributes-position" args={[positions, 3]} />
            <bufferAttribute attach="attributes-color" args={[colors, 3]} />
          </bufferGeometry>
          {/* color left white — vertexColors multiplies against material
              color, so a non-white base would tint every particle */}
          <pointsMaterial
            size={particles.size}
            color="#ffffff"
            vertexColors
            transparent
            opacity={particles.opacity}
            sizeAttenuation
            depthWrite={false}
          />
        </points>

        {neuralNet.enabled && linePositions.length > 0 ? (
          <lineSegments>
            <bufferGeometry>
              <bufferAttribute attach="attributes-position" args={[linePositions, 3]} />
            </bufferGeometry>
            <lineBasicMaterial
              color={neuralNet.color}
              transparent
              opacity={neuralNet.opacity}
              depthWrite={false}
            />
          </lineSegments>
        ) : null}

        <mesh>
          <icosahedronGeometry args={[wireframe.radius, wireframe.detail]} />
          <meshBasicMaterial color={wireframe.color} wireframe transparent opacity={wireframe.opacity} />
        </mesh>
      </group>
    </group>
  );
}
