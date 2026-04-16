"use client";

import React, { useRef } from "react";
import { motion, useScroll, useTransform, useSpring, useMotionValue } from "framer-motion";
import styles from "./Hero.module.css";
import { ChevronDown, ExternalLink } from "lucide-react";

export function Hero({ onExplore }: { onExplore: () => void }) {
  const containerRef = useRef<HTMLDivElement>(null);
  
  // Parallax for the scrolling
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });
  
  const yText = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
  const opacityText = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  // Interactive Mouse position for the liquid blob
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  
  const springConfig = { damping: 25, stiffness: 150 };
  const smoothMouseX = useSpring(mouseX, springConfig);
  const smoothMouseY = useSpring(mouseY, springConfig);

  const handleMouseMove = (e: React.MouseEvent) => {
    const { clientX, clientY } = e;
    const { innerWidth, innerHeight } = window;
    
    // Normalize to -0.5 to 0.5
    const x = (clientX / innerWidth) - 0.5;
    const y = (clientY / innerHeight) - 0.5;
    
    // Move the blob around based on mouse
    mouseX.set(x * 100); 
    mouseY.set(y * 100);
  };

  return (
    <div 
      className={styles.heroContainer} 
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={() => { mouseX.set(0); mouseY.set(0); }}
    >
      <div className={styles.logoRow}>
        <motion.div
           initial={{ opacity: 0, x: -20 }}
           animate={{ opacity: 1, x: 0 }}
           transition={{ duration: 1, ease: "easeOut" }}
           className={styles.logo}
        >
          STEVEN<span className={styles.dot}>.BI</span>
        </motion.div>
      </div>

      {/* The Liquid Gradient Blob Background */}
      <motion.div 
        className={styles.blobLayer}
        style={{
          x: smoothMouseX,
          y: smoothMouseY,
        }}
      >
        <div className={styles.liquidBlob} />
      </motion.div>

      <motion.div
        style={{ y: yText, opacity: opacityText }}
        className={styles.content}
      >
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.8, ease: "easeOut" }}
          className={styles.badge}
        >
          Data Analytics & Inteligência
        </motion.div>
        
        <motion.h1 
          className={styles.title}
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.8, ease: "easeOut" }}
        >
          O Poder dos <span className={styles.gradientText}>Dados</span> em 3D
        </motion.h1>
        
        <motion.p 
          className={styles.subtitle}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6, duration: 0.8 }}
        >
          Explore uma galeria imersiva e interativa dos meus projetos no Power BI.
          Com interfaces fluidas e análises profundas sob a ponta dos dedos.
        </motion.p>

        <motion.button
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          whileHover={{ scale: 1.05, boxShadow: "0 0 25px rgba(255, 0, 128, 0.4)" }}
          whileTap={{ scale: 0.95 }}
          transition={{ delay: 0.8, duration: 0.4 }}
          className={styles.primaryButton}
          onClick={onExplore}
        >
          Iniciar Experiência <ChevronDown size={20} />
        </motion.button>
      </motion.div>
    </div>
  );
}
