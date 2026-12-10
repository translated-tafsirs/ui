import type { Metadata, Viewport } from "next";
import "./globals.css";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: { default: "Translated Tafsirs", template: "%s · Translated Tafsirs" },
  description: "Classical tafsir in languages that have none yet. Translated from the scholar's Arabic by AI, checked by a person who speaks the language.",
};
export const viewport: Viewport = { themeColor: "#f3ede1" };

/** Fonts load from Google Fonts at runtime so the build needs no network. Swap to next/font if you prefer self-hosting. */
const FONTS = "https://fonts.googleapis.com/css2?family=Amiri:wght@400;700&family=IBM+Plex+Sans:wght@400;500;600&family=Literata:ital,opsz,wght@0,7..72,400;0,7..72,600;1,7..72,400&family=Noto+Sans+Arabic:wght@400;500&family=Noto+Serif+JP:wght@400;600&family=Noto+Serif+SC:wght@400;600&display=swap";

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link rel="stylesheet" href={FONTS} />
      </head>
      <body>
        <a href="#main" className="skip">Skip to content</a>
        {children}
        <Footer />
      </body>
    </html>
  );
}
