import type { Metadata, Viewport } from "next";
import { Space_Grotesk, Inter, JetBrains_Mono } from "next/font/google";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import ScrollProgress from "@/components/ScrollProgress";
import CursorGlow from "@/components/CursorGlow";
import CursorDot from "@/components/CursorDot";
import Preloader from "@/components/Preloader";
import SectionRail from "@/components/SectionRail";
import "./globals.css";

const grotesk = Space_Grotesk({ subsets: ["latin"], variable: "--font-grotesk", display: "swap" });
const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const jetbrains = JetBrains_Mono({ subsets: ["latin"], variable: "--font-jetbrains", display: "swap" });

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://ashutosh-singh.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Ashutosh Singh — IoT & Full-Stack Developer",
    template: "%s · Ashutosh Singh",
  },
  description:
    "IoT & Full-Stack developer building production systems: hotel platforms, real-time vehicle telematics (MQTT, Kafka), and geospatial intelligence. Node.js, TypeScript, Next.js, FastAPI, WebSocket.",
  keywords: [
    "Ashutosh Singh",
    "IoT developer",
    "full stack developer",
    "backend developer",
    "Node.js",
    "TypeScript",
    "Next.js",
    "MQTT",
    "Apache Kafka",
    "geospatial",
    "telematics",
  ],
  authors: [{ name: "Ashutosh Singh" }],
  creator: "Ashutosh Singh",
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: SITE_URL,
    siteName: "Ashutosh Singh",
    title: "Ashutosh Singh — IoT & Full-Stack Developer",
    description:
      "Hotel platforms, real-time telematics, and geospatial intelligence — built with Node.js, TypeScript, and FastAPI.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Ashutosh Singh — IoT & Full-Stack Developer",
    description: "Hotel platforms, real-time telematics, and geospatial intelligence.",
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#09090b" },
    { media: "(prefers-color-scheme: light)", color: "#fafaf9" },
  ],
};

const themeScript = `
try {
  var t = localStorage.getItem("theme");
  if (t !== "light") t = "dark";
  document.documentElement.dataset.theme = t;
} catch (e) {
  document.documentElement.dataset.theme = "dark";
}
`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning className={`${grotesk.variable} ${inter.variable} ${jetbrains.variable}`}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Person",
              name: "Ashutosh Singh",
              jobTitle: "IoT & Full-Stack Developer",
              email: "mailto:1709ashutosh@gmail.com",
              telephone: "+91-8804375604",
              url: SITE_URL,
              sameAs: [
                "https://github.com/Ashutosh-7Singh",
                "https://www.linkedin.com/in/ashutosh-singh-0154ab243",
              ],
            }),
          }}
        />
      </head>
      <body className="min-h-screen bg-background text-foreground font-sans antialiased">
        <Preloader />
        <ScrollProgress />
        <CursorGlow />
        <CursorDot />
        <SectionRail />
        <Nav />
        {children}
        <Footer />
      </body>
    </html>
  );
}