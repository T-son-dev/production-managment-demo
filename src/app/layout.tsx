import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ProduccionPro - Sistema de Gestion de Produccion Industrial",
  description: "Sistema integral para control de ordenes, gestion de stock y seguimiento de tiempos en plantas industriales",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es">
      <body className="antialiased">{children}</body>
    </html>
  );
}
