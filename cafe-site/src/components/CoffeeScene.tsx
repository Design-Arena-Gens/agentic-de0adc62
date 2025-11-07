"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import {
  Environment,
  Float,
  Sparkles,
  ContactShadows,
  PerspectiveCamera,
} from "@react-three/drei";
import { Suspense, useMemo, useRef } from "react";
import type { Group } from "three";

function CoffeeCup() {
  return (
    <group>
      <mesh position={[0, -0.1, 0]}>
        <cylinderGeometry args={[1.3, 1.4, 2.2, 64]} />
        <meshStandardMaterial
          color="#f9f4ee"
          roughness={0.35}
          metalness={0.08}
        />
      </mesh>
      <mesh position={[0, 0.96, 0]}>
        <cylinderGeometry args={[1.15, 1.15, 0.3, 64]} />
        <meshStandardMaterial color="#3b1d0f" roughness={0.2} />
      </mesh>
      <mesh position={[0, -1.2, 0]}>
        <cylinderGeometry args={[1.55, 1.8, 0.35, 64]} />
        <meshStandardMaterial color="#f1e6d5" roughness={0.6} />
      </mesh>
      <mesh position={[0, -1.5, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[1.8, 3.5, 80]} />
        <meshStandardMaterial color="#efe2cf" roughness={0.85} />
      </mesh>
      <mesh position={[1.7, 0.2, 0]} rotation={[0, 0, Math.PI / 2]}>
        <torusGeometry args={[0.8, 0.22, 20, 100]} />
        <meshStandardMaterial
          color="#f6efe4"
          roughness={0.35}
          metalness={0.05}
        />
      </mesh>
      <mesh position={[0, 1.05, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <ringGeometry args={[0.4, 1.15, 64]} />
        <meshStandardMaterial
          transparent
          opacity={0.35}
          color="#70441b"
          roughness={0.1}
        />
      </mesh>
    </group>
  );
}

function CocoaAura() {
  const aura = useMemo(() => Array.from({ length: 50 }), []);

  return (
    <group>
      {aura.map((_, index) => {
        const radius = 2.3 + (index % 5) * 0.15;
        const height = -1 + (index % 6) * 0.18;
        return (
          <mesh
            key={index}
            position={[Math.cos(index) * radius, height, Math.sin(index) * radius]}
            rotation={[-Math.PI / 2, 0, 0]}
          >
            <ringGeometry args={[0.05, 0.09, 16]} />
            <meshStandardMaterial
              color={index % 2 === 0 ? "#ffaa66" : "#ffd6a4"}
              emissive="#5a2f10"
              emissiveIntensity={0.4}
            />
          </mesh>
        );
      })}
    </group>
  );
}

function RotatingCup() {
  const ref = useRef<Group>(null);

  useFrame((state, delta) => {
    if (!ref.current) return;
    ref.current.rotation.y += delta * 0.4;
    ref.current.position.y = Math.sin(state.clock.elapsedTime * 1.2) * 0.15;
  });

  return (
    <group ref={ref}>
      <Float speed={1} rotationIntensity={0.2} floatIntensity={0.5}>
        <CoffeeCup />
        <Sparkles
          count={40}
          size={2.5}
          speed={0.4}
          opacity={0.6}
          scale={[4, 3, 4]}
          color="#f9c28c"
        />
      </Float>
    </group>
  );
}

export default function CoffeeScene() {
  return (
    <div className="h-full w-full">
      <Canvas>
        <color attach="background" args={["#120819"]} />
        <Suspense fallback={null}>
          <PerspectiveCamera makeDefault position={[0, 1.4, 4.4]} fov={42} />
          <ambientLight intensity={0.9} />
          <spotLight
            intensity={1.2}
            angle={0.4}
            penumbra={0.6}
            position={[5, 7, 5]}
            castShadow
          />
          <pointLight intensity={0.8} position={[-6, 4, -4]} color="#ffb36b" />
          <group position={[0, -0.1, 0]}>
            <RotatingCup />
            <CocoaAura />
          </group>
          <ContactShadows
            position={[0, -1.62, 0]}
            blur={2.5}
            scale={7}
            opacity={0.5}
          />
          <Environment preset="sunset" />
        </Suspense>
      </Canvas>
    </div>
  );
}
