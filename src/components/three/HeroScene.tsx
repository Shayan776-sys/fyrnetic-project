'use client';

import { useEffect, useRef, useState } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Float, Environment, Lightformer, PerformanceMonitor } from '@react-three/drei';
import * as THREE from 'three';

// Vertical FOV is aspect-independent in Three.js, but horizontal frustum width
// shrinks on narrow/portrait viewports - a fixed-radius mesh that looked
// subtle on desktop ends up filling the whole screen on mobile. Scaling off
// the *smaller* of the two viewport dimensions (like CSS `vmin`) keeps the
// sphere's size relative to the frame consistent across every aspect ratio.
const REFERENCE_RADIUS = 1.5;
const REFERENCE_VIEWPORT_MIN = 4.6;

function FloatingIcosahedron() {
  const meshRef = useRef<THREE.Mesh>(null);
  const viewport = useThree((state) => state.viewport);
  const scale =
    (Math.min(viewport.width, viewport.height) / REFERENCE_VIEWPORT_MIN) * REFERENCE_RADIUS;

  useFrame((state) => {
    const mesh = meshRef.current;
    if (!mesh) return;

    mesh.rotation.y += 0.0015;
    mesh.rotation.x = THREE.MathUtils.lerp(mesh.rotation.x, state.pointer.y * 0.3, 0.03);
    mesh.rotation.z = THREE.MathUtils.lerp(mesh.rotation.z, -state.pointer.x * 0.2, 0.03);
  });

  return (
    <Float speed={1.4} rotationIntensity={0.5} floatIntensity={1.1}>
      <mesh ref={meshRef} scale={scale}>
        <icosahedronGeometry args={[1, 1]} />
        <meshStandardMaterial color="#e6e6e6" roughness={0.15} metalness={0.85} />
      </mesh>
    </Float>
  );
}

export function HeroScene() {
  const [dpr, setDpr] = useState(1.5);
  const [active, setActive] = useState(true);

  useEffect(() => {
    function onVisibility() {
      setActive(document.visibilityState === 'visible');
    }
    document.addEventListener('visibilitychange', onVisibility);
    return () => document.removeEventListener('visibilitychange', onVisibility);
  }, []);

  return (
    <Canvas
      dpr={dpr}
      frameloop={active ? 'always' : 'never'}
      gl={{ antialias: true, powerPreference: 'high-performance', alpha: true }}
      camera={{ position: [0, 0, 6], fov: 42 }}
      onCreated={({ gl }) => {
        // Without this, a lost WebGL context (GPU driver reset, backgrounded
        // low-memory mobile tab) never recovers — the canvas just stays blank.
        gl.domElement.addEventListener('webglcontextlost', (event) => {
          event.preventDefault();
        });
      }}
    >
      <PerformanceMonitor onDecline={() => setDpr(1)} />
      <ambientLight intensity={0.6} />
      <directionalLight position={[4, 3, 4]} intensity={1.6} color="#ffffff" />
      <directionalLight position={[-4, -2, -3]} intensity={0.5} color="#8a8a8a" />
      <FloatingIcosahedron />
      {/* A synthetic, in-memory environment for the chrome material's
          reflections - no external HDR fetch, so nothing to fail if a CDN
          is down, blocked, or the visitor is offline. */}
      <Environment resolution={256} background={false}>
        <Lightformer intensity={2} color="#ffffff" position={[0, 4, -6]} scale={[10, 6, 1]} />
        <Lightformer
          intensity={1}
          color="#ffffff"
          position={[-6, 1, -2]}
          scale={[8, 4, 1]}
          rotation={[0, Math.PI / 2, 0]}
        />
        <Lightformer
          intensity={1}
          color="#ffffff"
          position={[6, 1, -2]}
          scale={[8, 4, 1]}
          rotation={[0, -Math.PI / 2, 0]}
        />
        <Lightformer
          intensity={0.6}
          color="#ffffff"
          position={[0, -5, -2]}
          scale={[8, 4, 1]}
          rotation={[Math.PI / 2, 0, 0]}
        />
      </Environment>
    </Canvas>
  );
}
