import { Suspense } from "react";
import type { Metadata } from "next";
import { Literata, IBM_Plex_Sans, Amiri, Amiri_Quran, Noto_Serif_SC, Noto_Serif_Bengali } from "next/font/google";
import "./globals.css";
import { TopNav } from "@/components/tafsir/top-nav";
import { Footer } from "@/components/tafsir/footer";

const literata = Literata({ variable: "--f-literata", subsets: ["latin"], style: ["normal", "italic"], display: "swap" });
const plex = IBM_Plex_Sans({ variable: "--f-plex", weight: ["400", "500", "600"], subsets: ["latin"], display: "swap" });
const amiri = Amiri({ variable: "--f-amiri", weight: ["400", "700"], subsets: ["arabic", "latin"], display: "swap" });
const amiriQuran = Amiri_Quran({ variable: "--f-amiri-quran", weight: "400", subsets: ["arabic", "latin"], display: "swap" });
const notoSC = Noto_Serif_SC({ variable: "--f-sc", weight: ["400"], display: "swap", preload: false });
const notoBn = Noto_Serif_Bengali({ variable: "--f-bn", subsets: ["bengali"], display: "swap" });

export const metadata: Metadata = {
  title: "Translated Tafsirs",
  description: "Classical tafsir in your own language, beside the scholar's Arabic and the name of the person who checked it.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${literata.variable} ${plex.variable} ${amiri.variable} ${amiriQuran.variable} ${notoSC.variable} ${notoBn.variable} h-full antialiased`}
      style={{
        // @ts-expect-error -- css custom properties
        "--font-tafsir-latn": "var(--f-literata), Georgia, serif",
        "--font-tafsir-arab": "var(--f-amiri), serif",
        "--font-ayah-arab": "var(--f-amiri-quran), var(--f-amiri), serif",
        "--font-tafsir-hans": "var(--f-sc), serif",
        "--font-tafsir-beng": "var(--f-bn), serif",
        "--font-ui": "var(--f-plex), system-ui, sans-serif",
      }}
    >
      <body className="min-h-full flex flex-col paper-grain">
        <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:z-50 focus:bg-card focus:p-3">Skip to content</a>
        <Suspense fallback={<div className="h-[72px] border-b border-border" />}><TopNav /></Suspense>
        <div id="main" className="flex-1 flex flex-col relative z-[1]"><Suspense>{children}</Suspense></div>
        <Footer />
      </body>
    </html>
  );
}
