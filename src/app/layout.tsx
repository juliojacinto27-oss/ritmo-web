import type { Metadata, Viewport } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { SITE_URL } from "@/lib/env";
import "./globals.css";

const inter = Inter({ variable: "--font-inter", subsets: ["latin"], display: "swap" });
const grotesk = Space_Grotesk({
  variable: "--font-grotesk",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Páginas web para negocios en Lázaro Cárdenas | Ritmo Web",
    template: "%s | Ritmo Web",
  },
  description:
    "Páginas web, catálogos digitales para WhatsApp, menús digitales QR y tiendas en línea para negocios en Lázaro Cárdenas, Michoacán y todo México.",
  applicationName: "Ritmo Web",
  openGraph: { type: "website", locale: "es_MX", siteName: "Ritmo Web" },
  twitter: { card: "summary_large_image" },
  formatDetection: { telephone: false },
};

export const viewport: Viewport = {
  themeColor: "#0A1330",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="es-MX" className={`${inter.variable} ${grotesk.variable}`}>
      <body className="min-h-dvh">
        {children}
        {process.env.VERCEL && <Analytics />}
      </body>
    </html>
  );
}
