"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import styles from "./PowerBIDisplay.module.css";
import { ReportType } from "../Dock/Dock";
import { Loader2, ExternalLink } from "lucide-react";

const REPORTS: Record<ReportType, { title: string; src: string }> = {
  escolar: {
    title: "Histórico Escolar Steven",
    src: "https://app.powerbi.com/reportEmbed?reportId=2fec79cf-9419-4732-8898-5f79902105a2&autoAuth=true&ctid=71efa34d-a921-4300-9d81-cc6ec9be17a4",
  },
  enem: {
    title: "Atividade Prova (Simulado Enem)",
    src: "https://app.powerbi.com/reportEmbed?reportId=deb7cc8f-efff-46f5-9f8a-02b626b94b6d&autoAuth=true&ctid=71efa34d-a921-4300-9d81-cc6ec9be17a4",
  },
  vendas: {
    title: "Cliente, produto e vendas Steven",
    src: "https://app.powerbi.com/reportEmbed?reportId=efecea76-a52b-4629-8555-4cba8ca52997&autoAuth=true&ctid=71efa34d-a921-4300-9d81-cc6ec9be17a4",
  },
  aulas: {
    title: "Aulas",
    src: "https://app.powerbi.com/reportEmbed?reportId=eb15504f-aa10-4423-a8ac-8512089dba9f&autoAuth=true&ctid=71efa34d-a921-4300-9d81-cc6ec9be17a4",
  },
  resposta: {
    title: "Atividade Resposta",
    src: "https://app.powerbi.com/reportEmbed?reportId=7aa2df7e-69e3-4dda-b750-ecaa65536043&autoAuth=true&ctid=71efa34d-a921-4300-9d81-cc6ec9be17a4",
  },
};

export function PowerBIDisplay({ activeReport }: { activeReport: ReportType | null }) {
  const [isLoading, setIsLoading] = useState(true);

  if (!activeReport) return null;

  const report = REPORTS[activeReport];

  return (
    <div className={styles.displayContainer}>
      <AnimatePresence mode="wait">
        <motion.div
          key={activeReport}
          initial={{ opacity: 0, scale: 0.98, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.98, y: -20 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className={styles.glassContainer}
        >
          <div className={styles.header}>
            <div className={styles.windowControls}>
              <div className={styles.close} />
              <div className={styles.minimize} />
              <div className={styles.maximize} />
            </div>
            <h2 className={styles.title}>{report.title}</h2>
            <a href={report.src} target="_blank" rel="noopener noreferrer" className={styles.directLink}>
              <ExternalLink size={16} /> Link Direto
            </a>
          </div>

          <div className={styles.iframeWrapper}>
            {isLoading && (
              <div className={styles.loader}>
                <Loader2 className={styles.spinner} size={48} />
              </div>
            )}
            <iframe
              title={report.title}
              className={styles.iframe}
              src={report.src}
              onLoad={() => setIsLoading(false)}
              frameBorder="0"
              allowFullScreen={true}
            />
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
