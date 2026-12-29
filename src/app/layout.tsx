import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans, Geist_Mono } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import "./globals.css";
import SmoothScroll from "@/components/SmoothScroll";
import JsonLd from "@/components/JsonLd";
import { LanguageProvider } from "@/context/LanguageContext";
import CustomCursor from "@/components/CustomCursor";

const fontSans = Plus_Jakarta_Sans({
  variable: "--font-sans",
  subsets: ["latin", "latin-ext"],
  weight: ["300", "400", "500", "600", "700", "800"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const viewport: Viewport = {
  themeColor: "#050505",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL("https://kursat.itibar.app"),
  title: "Kürşat Yılmaz | AI Product Engineer, itibar.app & KAMFIRE Kurucusu",
  description:
    "Kürşat Yılmaz (DevKursat, kursatyz) resmi portfolyosu ve 4 dilli teknik blogu. AI Product Engineer, otonom çoklu ajan sistemleri, itibar.app ve KAMFIRE oyun stüdyosu (CatFit, WordTerra, PixPop) kurucusu.",
  keywords: [
    "Kürşat Yılmaz",
    "Kursat Yilmaz",
    "DevKursat",
    "kursatyz",
    "kursatsi",
    "AI Product Engineer",
    "itibar.app",
    "KAMFIRE",
    "CatFit",
    "Multi-Agent Systems",
    "Autonomous Agents",
    "LangGraph",
    "Next.js",
    "TypeScript",
    "Python",
    "GEO",
    "AEO",
  ],
  authors: [{ name: "Kürşat Yılmaz", url: "https://kursat.itibar.app" }],
  creator: "Kürşat Yılmaz",
  publisher: "Kürşat Yılmaz",
  verification: {
    google: "iF8LB4lgbzI6KUWWuQP0RXoAVy9RbWu8QpNLmwll6og",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "tr_TR",
    url: "https://kursat.itibar.app",
    title: "Kürşat Yılmaz | AI Product Engineer, itibar.app & KAMFIRE Kurucusu",
    description:
      "Kürşat Yılmaz (DevKursat, kursatyz) resmi portfolyosu ve 4 dilli teknik blogu. Otonom ajan sistemleri, itibar.app ve KAMFIRE oyun stüdyosu kurucusu.",
    siteName: "Kürşat Yılmaz",
    images: [
      {
        url: "/og-image.jpg",
        width: 1920,
        height: 1080,
        alt: "Kürşat Yılmaz | AI Product Engineer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Kürşat Yılmaz | AI Product Engineer, itibar.app & KAMFIRE Kurucusu",
    description:
      "Kürşat Yılmaz (DevKursat, kursatyz) resmi portfolyosu, itibar.app ve KAMFIRE oyun stüdyosu kurucusu.",
    images: ["/og-image.jpg"],
    creator: "@DevKursat",
  },
  alternates: {
    types: {
      "application/rss+xml": "https://kursat.itibar.app/rss.xml",
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="tr"
      className={`${fontSans.variable} ${geistMono.variable} dark`}
    >
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Archivo:ital,wght@0,700;0,800;0,900;1,800&family=Instrument+Serif:ital@0;1&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen bg-[#050505] text-zinc-100 antialiased selection:bg-white selection:text-black font-sans">
        <JsonLd />
        <LanguageProvider>
          <CustomCursor />
          <SmoothScroll>{children}</SmoothScroll>
        </LanguageProvider>
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
