import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono, Press_Start_2P } from "next/font/google";
import { SmoothScroll } from "@/components/smooth-scroll";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
  display: "swap",
});

const pressStart = Press_Start_2P({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-press-start",
  display: "swap",
});

const siteUrl = "https://hamzaomarbalala.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Hamza Balala — Software Engineer",
    template: "%s — Hamza Balala",
  },
  description:
    "Software engineer focused on frontend architecture, React and Next.js performance, design systems, accessibility, monorepos and CI/CD.",
  keywords: [
    "Hamza Balala",
    "software engineer",
    "frontend engineer",
    "React",
    "Next.js",
    "TypeScript",
    "design systems",
    "accessibility",
    "Yemen",
  ],
  authors: [{ name: "Hamza Balala", url: siteUrl }],
  creator: "Hamza Balala",
  openGraph: {
    type: "website",
    url: siteUrl,
    title: "Hamza Balala — Software Engineer",
    description:
      "I build fast, accessible web products and the systems that keep them shipping.",
    siteName: "Hamza Balala",
    images: [
      {
        url: "/og.png",
        width: 1200,
        height: 630,
        alt: "Hamza Balala — Software Engineer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Hamza Balala — Software Engineer",
    description:
      "I build fast, accessible web products and the systems that keep them shipping.",
    images: ["/og.png"],
  },
  icons: {
    icon: "/pixel/favicon.svg",
    shortcut: "/pixel/favicon.svg",
  },
};

export const viewport: Viewport = {
  themeColor: "#070a16",
  colorScheme: "dark",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${jetbrains.variable} ${pressStart.variable}`}
    >
      <head>
        <link
          rel="preload"
          as="image"
          href="/pixel/scene-city.svg"
          fetchPriority="high"
        />
      </head>
      <body>
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:bg-lavender focus:px-4 focus:py-2 focus:font-pixel focus:text-[9px] focus:text-night"
        >
          Skip to content
        </a>
        <SmoothScroll />
        <noscript>
          <style>{`[style*="opacity:0"]{opacity:1!important;transform:none!important}`}</style>
        </noscript>
        {children}
      </body>
    </html>
  );
}
