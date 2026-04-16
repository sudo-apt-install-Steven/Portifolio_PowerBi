"use client";

import React from "react";
import { Canvas } from "@react-three/fiber";
import { Stars, Sparkles } from "@react-three/drei";

export function AnimatedBackground() {
  return (
    <div style={{
      position: "fixed",
      top: 0,
      left: 0,
      width: "100%",
      height: "100%",
      zIndex: -2,
      background: "transparent",
      pointerEvents: "none"
    }}>
      <Canvas camera={{ position: [0, 0, 1] }}>
        <Stars 
          radius={100} 
          depth={50} 
          count={5000} 
          factor={4} 
          saturation={0} 
          fade 
          speed={1.5} 
        />
        <Sparkles 
          color="#0070f3" 
          count={150} 
          size={4} 
          scale={12} 
          speed={0.4} 
        />
        <Sparkles 
          color="#ff0080" 
          count={100} 
          size={3} 
          scale={10} 
          speed={0.6} 
        />
      </Canvas>
    </div>
  );
}
