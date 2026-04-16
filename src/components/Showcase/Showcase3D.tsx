"use client";

import React, { useRef, useState } from "react";
import { motion, useScroll, useTransform, useSpring, useMotionValue } from "framer-motion";
import styles from "./Showcase.module.css";
import { ExternalLink } from "lucide-react";

// Showcase 1: Isometric Float (Histórico Escolar)
export function ShowcaseIsometric({ title, desc, src, url }: { title: string, desc: string, src: string, url: string }) {
  const containerRef = useRef<HTMLDivElement>(null);
  
  const mouseX = useMotionValue(0.5);
  const mouseY = useMotionValue(0.5);
  
  const springConfig = { damping: 20, stiffness: 100 };
  const smoothX = useSpring(mouseX, springConfig);
  const smoothY = useSpring(mouseY, springConfig);

  const rotateX = useTransform(smoothY, [0, 1], [15, -15]);
  const rotateY = useTransform(smoothX, [0, 1], [-15, 15]);

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;
    mouseX.set(x);
    mouseY.set(y);
  };

  const handleMouseLeave = () => {
    mouseX.set(0.5);
    mouseY.set(0.5);
  };

  return (
    <div className={styles.showcaseSection}>
      <div className={styles.showcaseInfo}>
        <h2 className={styles.showcaseTitle}>{title}</h2>
        <p className={styles.showcaseDesc}>{desc}</p>
        <a href={url} target="_blank" rel="noopener noreferrer" className={styles.linkButton}>
          Acesso Total <ExternalLink size={18} />
        </a>
      </div>

      <div 
        className={styles.perspectiveContainer}
        ref={containerRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
      >
        <motion.div 
          className={styles.isometricModel}
          style={{ rotateX, rotateY }}
        >
          <div className={styles.glassReflection} />
          <iframe src={src} className={styles.iframe} frameBorder="0" />
        </motion.div>
      </div>
    </div>
  );
}

// Showcase 2: Perspective Scroll Zoom (Simulado Enem)
export function ShowcasePerspective({ title, desc, src, url }: { title: string, desc: string, src: string, url: string }) {
  const containerRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end center"],
  });

  const scale = useTransform(scrollYProgress, [0, 1], [0.7, 1]);
  const rotateX = useTransform(scrollYProgress, [0, 1], [40, 0]);
  const opacity = useTransform(scrollYProgress, [0, 0.5, 1], [0, 0.7, 1]);

  return (
    <div className={styles.showcaseSectionReverse} ref={containerRef}>
       <div className={styles.perspectiveContainerScroll}>
        <motion.div 
          className={styles.scrollModel}
          style={{ scale, rotateX, opacity }}
        >
          <div className={styles.glassReflection} />
          <iframe src={src} className={styles.iframe} frameBorder="0" />
        </motion.div>
      </div>

      <div className={styles.showcaseInfo}>
        <h2 className={styles.showcaseTitle}>{title}</h2>
        <p className={styles.showcaseDesc}>{desc}</p>
        <a href={url} target="_blank" rel="noopener noreferrer" className={styles.linkButton}>
          Acesso Total <ExternalLink size={18} />
        </a>
      </div>
    </div>
  );
}

// Showcase 3: Magnetic Float (Clientes Prod Vendas)
export function ShowcaseFloat({ title, desc, src, url }: { title: string, desc: string, src: string, url: string }) {
  return (
    <div className={styles.showcaseSectionCenter}>
      <div className={styles.showcaseInfoCenter}>
        <h2 className={styles.showcaseTitle}>{title}</h2>
        <p className={styles.showcaseDescCenter}>{desc}</p>
      </div>

      <motion.div 
        className={styles.floatContainer}
        animate={{ y: [-15, 15, -15] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
      >
        <div className={styles.floatModel}>
           <iframe src={src} className={styles.iframe} frameBorder="0" />
        </div>
        
        <div className={styles.floatingDataChip} style={{ top: -20, left: -40 }}>Vendas +24%</div>
        <div className={styles.floatingDataChip2} style={{ bottom: -30, right: -40 }}>Lucro Real</div>
      </motion.div>
      <a href={url} target="_blank" rel="noopener noreferrer" className={styles.linkButton}>
         Analisar Base <ExternalLink size={18} />
      </a>
    </div>
  );
}

// Showcase 4: Tilt Tracker (Aulas)
export function ShowcaseTilt({ title, desc, src, url }: { title: string, desc: string, src: string, url: string }) {
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    // Normalize to -1 to 1
    const xNorm = (x / rect.width - 0.5) * 2;
    const yNorm = (y / rect.height - 0.5) * 2;
    
    setTilt({ x: yNorm * -10, y: xNorm * 10 }); // max tilt 10deg
  };

  return (
    <div className={styles.showcaseSection}>
      <div 
        className={styles.tiltContainer}
        onMouseMove={handleMouseMove}
        onMouseLeave={() => setTilt({ x: 0, y: 0 })}
      >
        <motion.div 
          className={styles.tiltModel}
          animate={{ rotateX: tilt.x, rotateY: tilt.y }}
          transition={{ type: "spring", stiffness: 200, damping: 20 }}
        >
          <iframe src={src} className={styles.iframe} frameBorder="0" />
        </motion.div>
      </div>
      
      <div className={styles.showcaseInfo}>
        <h2 className={styles.showcaseTitle}>{title}</h2>
        <p className={styles.showcaseDesc}>{desc}</p>
        <a href={url} target="_blank" rel="noopener noreferrer" className={styles.linkButtonSecondary}>
          Acessar Relatório <ExternalLink size={18} />
        </a>
      </div>
    </div>
  );
}

// Showcase 5: Ultra Wide Cinematic (Atividade Resposta)
export function ShowcaseWide({ title, desc, src, url }: { title: string, desc: string, src: string, url: string }) {
  const containerRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "center center"],
  });

  const width = useTransform(scrollYProgress, [0, 1], ["60%", "100%"]);

  return (
    <div className={styles.showcaseSectionWide} ref={containerRef}>
      <div className={styles.showcaseInfoWide}>
        <h2 className={styles.showcaseTitle}>{title}</h2>
        <p className={styles.showcaseDescWide}>{desc}</p>
        <a href={url} target="_blank" rel="noopener noreferrer" className={styles.linkButton}>
          Visão Ampla <ExternalLink size={18} />
        </a>
      </div>

      <motion.div className={styles.wideModel} style={{ width }}>
         <iframe src={src} className={styles.iframe} frameBorder="0" />
      </motion.div>
    </div>
  );
}
