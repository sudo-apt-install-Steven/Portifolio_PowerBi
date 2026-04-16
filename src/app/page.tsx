"use client";

import { useState, useRef } from "react";
import styles from "./page.module.css";
import { Hero } from "@/components/Hero/Hero";
import { Dock, ReportType } from "@/components/Dock/Dock";
import { PowerBIDisplay } from "@/components/PowerBIDisplay/PowerBIDisplay";
import { ShowcaseIsometric, ShowcasePerspective, ShowcaseFloat, ShowcaseTilt, ShowcaseWide } from "@/components/Showcase/Showcase3D";
import { AnimatedBackground } from "@/components/AnimatedBackground/AnimatedBackground";
import { ThreeDIntro } from "@/components/ThreeDIntro/ThreeDIntro";

export default function Home() {
  const [activeReport, setActiveReport] = useState<ReportType | null>(null);
  const heroRef = useRef<HTMLDivElement>(null);
  const displayRef = useRef<HTMLDivElement>(null);

  const scrollToHero = () => {
    heroRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const handleExplore = () => {
    window.scrollBy({ top: window.innerHeight, behavior: "smooth" });
  };

  const handleSelectReport = (report: ReportType) => {
    setActiveReport(report);
    setTimeout(() => {
      displayRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 100);
  };

  return (
    <>
      <AnimatedBackground />
      <div className={styles.page}>
        
        <main className={styles.main}>
          {/* Círculo 3D Distorcido Melhorado */}
          <ThreeDIntro onScrollDown={scrollToHero} />

          <div ref={heroRef}>
            <Hero onExplore={handleExplore} />
          </div>
          
          {/* Showcase 1: Histórico - Isométrico */}
          <ShowcaseIsometric 
            title="Histórico Escolar Insights"
            desc="Exibição isométrica 3D controlada pelo mouse. Entenda as pontuações e frequências dos alunos de maneira rápida e preditiva."
            src="https://app.powerbi.com/reportEmbed?reportId=2fec79cf-9419-4732-8898-5f79902105a2&autoAuth=true&ctid=71efa34d-a921-4300-9d81-cc6ec9be17a4"
            url="https://app.powerbi.com/reportEmbed?reportId=2fec79cf-9419-4732-8898-5f79902105a2&autoAuth=true&ctid=71efa34d-a921-4300-9d81-cc6ec9be17a4"
          />

          {/* Showcase 2: Vendas - Flutuante */}
          <ShowcaseFloat 
            title="Business & Vendas"
            desc="Modelagem magnética de demonstração de lucratividade. Painel de Clientes, Produtos e Vendas detalhados por região."
            src="https://app.powerbi.com/reportEmbed?reportId=efecea76-a52b-4629-8555-4cba8ca52997&autoAuth=true&ctid=71efa34d-a921-4300-9d81-cc6ec9be17a4"
            url="https://app.powerbi.com/reportEmbed?reportId=efecea76-a52b-4629-8555-4cba8ca52997&autoAuth=true&ctid=71efa34d-a921-4300-9d81-cc6ec9be17a4"
          />

          {/* Showcase 3: Simulado Enem - Scroll Perspective Zoom */}
          <ShowcasePerspective 
            title="Simulado ENEM"
            desc="Descubra a aproximação pelo Scroll Z-Index. A melhor perspectiva analítica dos resultados de atividade de aprovação e prova."
            src="https://app.powerbi.com/reportEmbed?reportId=deb7cc8f-efff-46f5-9f8a-02b626b94b6d&autoAuth=true&ctid=71efa34d-a921-4300-9d81-cc6ec9be17a4"
            url="https://app.powerbi.com/reportEmbed?reportId=deb7cc8f-efff-46f5-9f8a-02b626b94b6d&autoAuth=true&ctid=71efa34d-a921-4300-9d81-cc6ec9be17a4"
          />

          {/* Showcase 4: Aulas - Tilt */}
          <ShowcaseTilt
            title="Painel de Aulas"
            desc="Sinta o modelo seguindo o seu mouse. Dashboard gerencial listando todas as distribuições de aulas com foco total em UX."
            src="https://app.powerbi.com/reportEmbed?reportId=eb15504f-aa10-4423-a8ac-8512089dba9f&autoAuth=true&ctid=71efa34d-a921-4300-9d81-cc6ec9be17a4"
            url="https://app.powerbi.com/reportEmbed?reportId=eb15504f-aa10-4423-a8ac-8512089dba9f&autoAuth=true&ctid=71efa34d-a921-4300-9d81-cc6ec9be17a4"
          />

          {/* Showcase 5: Atividade Resposta - Cinematic Wide */}
          <ShowcaseWide
            title="Atividades Complexas"
            desc="Resumo extenso focado em precisões de resposta com gráfico wide. O projeto estica majestosamente de acordo com o rolamento de página."
            src="https://app.powerbi.com/reportEmbed?reportId=7aa2df7e-69e3-4dda-b750-ecaa65536043&autoAuth=true&ctid=71efa34d-a921-4300-9d81-cc6ec9be17a4"
            url="https://app.powerbi.com/reportEmbed?reportId=7aa2df7e-69e3-4dda-b750-ecaa65536043&autoAuth=true&ctid=71efa34d-a921-4300-9d81-cc6ec9be17a4"
          />

          <div ref={displayRef} className={styles.displaySection}>
            <PowerBIDisplay activeReport={activeReport} />
          </div>

          <Dock activeReport={activeReport} onSelect={handleSelectReport} />
        </main>
      </div>
    </>
  );
}
