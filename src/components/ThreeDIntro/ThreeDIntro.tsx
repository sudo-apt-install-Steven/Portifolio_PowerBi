"use client";

import React, { useState, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Torus, MeshDistortMaterial } from "@react-three/drei";
import styles from "./ThreeDIntro.module.css";
import * as THREE from "three";

function AnimatedRing() {
  const [hovered, setHover] = useState(false);
  const meshRef = useRef<THREE.Mesh>(null!);

  useFrame((state, delta) => {
    if (meshRef.current) {
      meshRef.current.rotation.x += delta * 0.15;
      meshRef.current.rotation.y += delta * 0.25;
      meshRef.current.rotation.z += delta * 0.1;
    }
  });

  return (
    <Torus
      ref={meshRef}
      args={[2, 0.4, 64, 128]} // radius, tube, radialSegments, tubularSegments
      onPointerOver={() => setHover(true)}
      onPointerOut={() => setHover(false)}
      scale={hovered ? 1.2 : 1}
    >
      <MeshDistortMaterial
        color={hovered ? "#ff0080" : "#00d2ff"}
        emissive={hovered ? "#ff0080" : "#00d2ff"}
        emissiveIntensity={hovered ? 2 : 1.5}
        toneMapped={false}
        distort={hovered ? 0.4 : 0.1}
        speed={hovered ? 4 : 1.5}
        roughness={0.2}
      />
    </Torus>
  );
}

export function ThreeDIntro({ onScrollDown }: { onScrollDown: () => void }) {
  return (
    <div className={styles.introContainer}>
      <div className={styles.glowAura} />
      <div className={styles.canvasWrapper}>
        <Canvas camera={{ position: [0, 0, 6] }}>
          <ambientLight intensity={0.2} />
          <AnimatedRing />
        </Canvas>
      </div>
      
      <div className={styles.overlayText} style={{ pointerEvents: "none" }}>
        <h1>A Essência dos <span className={styles.magenta}>Dados</span> em <span className={styles.cyan}>Neon</span></h1>
        <p>Interaja com o objeto espacial. Em seguida, descubra os projetos.</p>
      </div>

      <div className={styles.scrollIndicator} onClick={onScrollDown}>
        <span>Descobrir</span>
        <div className={styles.arrowDown}></div>
      </div>
    </div>
  );
}
