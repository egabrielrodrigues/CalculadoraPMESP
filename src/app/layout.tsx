import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = { title: "Calculadora de Inatividade PMESP", description: "Estimativa funcional para policiais militares do Estado de São Paulo." };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) { return <html lang="pt-BR"><body>{children}</body></html>; }
