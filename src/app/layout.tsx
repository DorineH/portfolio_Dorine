import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import ThemeRegistry from "@/theme/ThemeRegistry";
import { Analytics } from "@vercel/analytics/next"

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  metadataBase: new URL("https://portfolio-dorine-henry.vercel.app"),
  title: {
    default: "Dorine Henry – Développeuse Web Full‑Stack JS/TS",
    template: "%s | Dorine Henry",
  },
  description:
    "Développeuse web full‑stack JavaScript/TypeScript (Next.js, React, NestJS, Node.js). 2 ans et 4 mois d'alternance. Expérience en vente et en boulangerie. Basée à Bar-le-Duc, disponible immédiatement.",
  openGraph: {
    title: "Dorine Henry – Développeuse Web Full‑Stack JS/TS",
    description:
      "Front-end (Next.js, React, MUI) & Back-end (NestJS, Node, PostgreSQL). Tests (Cypress, Jest), CI/CD.",
    url: "/",
    siteName: "Portfolio Dorine Henry",
    images: [
      {
        url: "/photo_cv.jpg",
        width: 768,
        height: 1024,
        alt: "Dorine Henry – Portfolio",
      },
    ],
    locale: "fr_FR",
    type: "website",
  },
  alternates: { canonical: "/" },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fr">
      <body className={inter.className}>
        <ThemeRegistry>{children}</ThemeRegistry>
        <Analytics />

      </body>
    </html>
  );
}
