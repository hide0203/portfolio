"use client";

import { Canvas } from "@react-three/fiber";
import { usePointer } from "@/hooks/usePointer";
import { webglConfig } from "@/lib/webgl/config";
import { ParticleField } from "./ParticleField";

export function Scene({ particleCount }: { particleCount: number }) {
  const pointer = usePointer();

  return (
    <Canvas
      dpr={[1, 1.5]} // cap device pixel ratio — retina displays don't need more for a background layer
      gl={{ antialias: true, alpha: true }}
      camera={{ position: webglConfig.camera.position, fov: webglConfig.camera.fov }}
    >
      <ParticleField pointer={pointer} particleCount={particleCount} />
    </Canvas>
  );
}
