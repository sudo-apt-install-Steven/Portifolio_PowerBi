import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Steven | Projetos de Power BI",
  description: "Portfólio Premium de Power BI demonstrando dashboards interativos.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" className={inter.variable}>
      <body>
        <div className="bg-glow"></div>
        <div className="bg-glow-2"></div>
        {children}
      </body>
    </html>
  );
}
