import type { Metadata } from "next";
import {
  JetBrains_Mono,
  Noto_Sans_Devanagari,
  Spectral,
  Work_Sans,
} from "next/font/google";
import "./globals.css";
import { AppProvider } from "@/components/AppContext";
import { Masthead } from "@/components/Masthead";

const spectral = Spectral({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-spectral",
});

const workSans = Work_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-work-sans",
});

const notoDevanagari = Noto_Sans_Devanagari({
  subsets: ["devanagari"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-devanagari",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-jetbrains-mono",
});

export const metadata: Metadata = {
  title:
    "Gandaki & Koshi Civil PSC | 5th Level Sub-Engineer & 4th Level Asst. Sub-Engineer Prep",
  description:
    "Complete bilingual Civil Engineering syllabus library, 130+ Paper I Tick bank, 16-question Paper II subjective studio, and Gemini AI infinite question workflow for Gandaki & Koshi Province PSC.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${spectral.variable} ${workSans.variable} ${notoDevanagari.variable} ${jetbrainsMono.variable}`}
    >
      <body className="min-h-screen flex flex-col bg-[#f3efe6] text-[#1c2329]">
        <AppProvider>
          <Masthead />
          <main className="flex-1">{children}</main>
          <footer className="no-print border-t border-[#cfc7b8] bg-[#eae4d7]/70 mt-16">
            <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8 py-8 flex flex-col md:flex-row md:items-center justify-between gap-4 text-sm text-[#4a5560]">
              <div>
                <p className="font-semibold text-[#1c2329]">
                  Gandaki &amp; Koshi Civil PSC Monograph
                </p>
                <p className="mt-1">
                  5th Level Sub-Civil Engineer &amp; 4th Level Assistant Sub-Civil
                  Engineer · Bilingual Study Library, Tick Bank, Paper II
                  Subjective &amp; Gemini AI Workflow
                </p>
              </div>
              <div className="flex flex-wrap gap-x-5 gap-y-2 text-xs font-mono">
                <span>NBC 105 / 205</span>
                <span>IS 456:2000</span>
                <span>NRS 2070</span>
                <span>NDWQS 2079</span>
                <span>PPA 2063 / LGOA 2074</span>
              </div>
            </div>
          </footer>
        </AppProvider>
      </body>
    </html>
  );
}
