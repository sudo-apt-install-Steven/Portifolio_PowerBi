"use client";

import React, { useRef } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import styles from "./Dock.module.css";
import { BarChart3, GraduationCap, LineChart, PieChart, Users } from "lucide-react";

export type ReportType = "escolar" | "enem" | "vendas" | "prova" | "aulas" | "resposta";

interface DockProps {
  activeReport: ReportType | null;
  onSelect: (report: ReportType) => void;
}

const ICONS = [
  { id: "escolar", label: "Histórico Escolar", icon: GraduationCap },
  { id: "enem", label: "Simulado Enem", icon: LineChart },
  { id: "vendas", label: "Clientes/Vendas", icon: Users },
  { id: "aulas", label: "Aulas", icon: PieChart },
  { id: "resposta", label: "Atividade Resposta", icon: BarChart3 },
];

function DockIcon({
  item,
  mouseX,
  isActive,
  onClick,
}: {
  item: any;
  mouseX: any;
  isActive: boolean;
  onClick: () => void;
}) {
  const ref = useRef<HTMLDivElement>(null);

  const distanceOrigin = useTransform(mouseX, (val: number) => {
    const bounds = ref.current?.getBoundingClientRect() ?? { x: 0, width: 0 };
    return val - bounds.x - bounds.width / 2;
  });

  const widthSync = useTransform(distanceOrigin, [-150, 0, 150], [50, 80, 50]);
  const width = useSpring(widthSync, { mass: 0.1, stiffness: 150, damping: 12 });

  const IconComponent = item.icon;

  return (
    <motion.button
      ref={ref}
      style={{ width, height: width }}
      onClick={onClick}
      className={`${styles.iconContainer} ${isActive ? styles.active : ""}`}
    >
      <span className={styles.tooltip}>{item.label}</span>
      <IconComponent size={24} className={styles.iconElement} />
    </motion.button>
  );
}

export function Dock({ activeReport, onSelect }: DockProps) {
  const mouseX = useMotionValue(Infinity);

  return (
    <div className={styles.dockWrapper}>
      <motion.div
        onMouseMove={(e) => mouseX.set(e.pageX)}
        onMouseLeave={() => mouseX.set(Infinity)}
        className={styles.dock}
      >
        {ICONS.map((item) => (
          <DockIcon
            key={item.id}
            item={item}
            mouseX={mouseX}
            isActive={activeReport === item.id}
            onClick={() => onSelect(item.id as ReportType)}
          />
        ))}
      </motion.div>
    </div>
  );
}
