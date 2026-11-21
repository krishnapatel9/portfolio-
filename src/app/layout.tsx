import type { Metadata } from "next";
import { Space_Grotesk, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({ subsets: ["latin"], variable: "--font-space-grotesk" });
const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const jetbrainsMono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-jetbrains-mono" });

export const metadata: Metadata = {
  title: "Krishna Patel — Software Developer (Full-Stack, AI & Data)",
  description: "Krishna Patel - Software Developer at DecaCorpus building multi-tenant backends, React/Next.js apps, LLM-powered systems and data models with FastAPI, Node.js, TypeScript and PostgreSQL. Parul University 2026 Grad.",
  keywords: "Krishna Patel, Software Developer, Full-Stack Developer, AI Developer, Data Analyst, FastAPI, Node.js, React, Python, TypeScript, PostgreSQL, Parul University",
  alternates: {
    canonical: "https://krsnaportfolio.vercel.app",
  },
  openGraph: {
    type: "website",
    url: "https://krsnaportfolio.vercel.app",
    title: "Krishna Patel — Software Developer (Full-Stack, AI & Data)",
    description: "I build production web apps, secure backends and LLM-powered systems — FastAPI and Node.js APIs, React/Next.js interfaces, AI agent pipelines and data models.",
  },
  twitter: {
    card: "summary",
    title: "Krishna Patel — Software Developer (Full-Stack, AI & Data)",
    description: "I build production web apps, secure backends and LLM-powered systems — FastAPI and Node.js APIs, React/Next.js interfaces, AI agent pipelines and data models.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org/",
              "@type": "Person",
              "name": "Krishna Patel",
              "url": "https://krsnaportfolio.vercel.app",
              "jobTitle": "Software Developer",
              "sameAs": [
                "https://github.com/krishnapatel9",
                "https://www.linkedin.com/in/krishna-patel-232544282/"
              ],
            }),
          }}
        />
      </head>
      <body className={`${spaceGrotesk.variable} ${inter.variable} ${jetbrainsMono.variable} font-body bg-background text-text antialiased overflow-x-hidden`}>
        {children}
      </body>
    </html>
  );
}
