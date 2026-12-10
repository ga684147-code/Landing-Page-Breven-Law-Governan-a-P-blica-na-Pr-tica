import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";

const title = "Governança Pública na Prática | BrevenLaw";
const description = "Aprenda a aplicar a ABNT NBR 17265:2026. Curso online da BrevenLaw com 6 módulos, 16 videoaulas, demonstrações práticas e um plano de implantação de 90 dias.";

export const metadata: Metadata = {
  title,
  description,
  openGraph: { title, description, locale: "pt_BR", type: "website", siteName: "BrevenLaw" },
  twitter: { card: "summary", title, description },
};

export default function Layout({ children }: { children: ReactNode }) {
  return <html lang="pt-BR"><body>{children}</body></html>;
}
