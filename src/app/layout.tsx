import type { Metadata } from "next";
import { Literata, IBM_Plex_Sans, IBM_Plex_Mono, Noto_Naskh_Arabic, Noto_Serif_SC, Noto_Serif_Bengali } from "next/font/google";
import "./globals.css";

// Fonts locked D74 (Illuminated margin, D57-D58).
const literata = Literata({ variable: "--font-geist-sans", subsets: ["latin"], display: "swap" });
const plexSans = IBM_Plex_Sans({ variable: "--font-plex-sans", weight: ["400", "600"], subsets: ["latin"], display: "swap" });
const plexMono = IBM_Plex_Mono({ variable: "--font-geist-mono", weight: ["500", "600"], subsets: ["latin"], display: "swap" });
const notoNaskh = Noto_Naskh_Arabic({ variable: "--font-naskh", subsets: ["arabic"], display: "swap" });
const notoSC = Noto_Serif_SC({ variable: "--font-sc", weight: ["400"], subsets: ["latin"], display: "swap" });
const notoBengali = Noto_Serif_Bengali({ variable: "--font-bengali", subsets: ["bengali"], display: "swap" });

export const metadata: Metadata = {
  title: "Translated Tafsirs",
  description: "Read original tafsir (classical Quran commentary) in your own language — prototype build",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${literata.variable} ${plexSans.variable} ${plexMono.variable} ${notoNaskh.variable} ${notoSC.variable} ${notoBengali.variable} h-full antialiased`}
      style={{
        // @ts-expect-error -- css custom properties
        "--font-tafsir-latn": "var(--font-geist-sans), Georgia, serif",
        "--font-tafsir-arab": "var(--font-naskh), serif",
        "--font-tafsir-hans": "var(--font-sc), serif",
        "--font-tafsir-beng": "var(--font-bengali), serif",
        "--font-ui": "var(--font-plex-sans), system-ui, sans-serif",
        "--font-mono": "var(--font-geist-mono), ui-monospace, monospace",
      }}
    >
      <body className="min-h-full flex flex-col paper-grain">{children}</body>
    </html>
  );
}
