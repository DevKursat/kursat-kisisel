import type { Metadata } from "next";

const SITE_URL = "https://kursat.itibar.app";
const LINKS_URL = `${SITE_URL}/links`;
const LINKS_TITLE = "Kürşat Yılmaz — Resmi Bağlantılar, CatFit & Doğrulanmış Hesaplar";
const LINKS_DESCRIPTION =
  "Kürşat Yılmaz resmi bağlantıları: CatFit 3D kedi bulmaca oyunu (Google Play), İtibar AI, KAMFIRE oyun stüdyosu, 4 dilli teknik blog ve @kursatsi animasyon kanalları.";

export const metadata: Metadata = {
  title: LINKS_TITLE,
  description: LINKS_DESCRIPTION,
  keywords: [
    "Kürşat Yılmaz",
    "Kursat Yilmaz",
    "CatFit",
    "CatFit 3D",
    "CatFit Google Play",
    "kursatsi",
    "@kursatsi",
    "İtibar",
    "KAMFIRE",
    "AI Product Engineer",
    "Resmi Hesaplar",
    "Bağlantılar",
  ],
  alternates: {
    canonical: LINKS_URL,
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
    type: "profile",
    locale: "tr_TR",
    url: LINKS_URL,
    siteName: "Kürşat Yılmaz",
    title: "Kürşat Yılmaz — Resmi Bağlantılar, CatFit & @kursatsi",
    description: LINKS_DESCRIPTION,
    images: [
      {
        url: "/images/links-kisisel.jpg",
        width: 2000,
        height: 1125,
        alt: "Kürşat Yılmaz — Resmi Bağlantılar",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    creator: "@DevKursat",
    title: "Kürşat Yılmaz — Resmi Bağlantılar, CatFit & @kursatsi",
    description: LINKS_DESCRIPTION,
    images: ["/images/links-kisisel.jpg"],
  },
};

const linksJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "ProfilePage",
      "@id": `${LINKS_URL}#profilepage`,
      url: LINKS_URL,
      name: LINKS_TITLE,
      description: LINKS_DESCRIPTION,
      inLanguage: ["tr", "en"],
      dateModified: "2026-12-21",
      mainEntity: {
        "@id": `${SITE_URL}/#person`,
      },
    },
    {
      "@type": "BreadcrumbList",
      "@id": `${LINKS_URL}#breadcrumb`,
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Ana Sayfa",
          item: SITE_URL,
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "Bağlantılar",
          item: LINKS_URL,
        },
      ],
    },
    {
      "@type": "ItemList",
      "@id": `${LINKS_URL}#verified-links`,
      name: "Kürşat Yılmaz Doğrulanmış Bağlantılar",
      numberOfItems: 9,
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "CatFit — 3D Kedi Bulmaca Oyunu (Google Play)",
          url: "https://play.google.com/store/apps/details?id=app.catfit.puzzle",
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "İtibar — Yapay Zeka Dijital İtibar Motoru",
          url: "https://itibar.app",
        },
        {
          "@type": "ListItem",
          position: 3,
          name: "KAMFIRE — Bağımsız Mobil & Web Oyun Stüdyosu",
          url: "https://kamfire.itibar.app",
        },
        {
          "@type": "ListItem",
          position: 4,
          name: "Teknik Günlük / Blog (4 Dil)",
          url: `${SITE_URL}/blog`,
        },
        {
          "@type": "ListItem",
          position: 5,
          name: "YouTube @kursatsi — Stüdyo, Podcast & Animasyon",
          url: "https://www.youtube.com/@kursatsi",
        },
        {
          "@type": "ListItem",
          position: 6,
          name: "TikTok @kursatsi — Animasyon & Sokak Mizahı",
          url: "https://www.tiktok.com/@kursatsi",
        },
        {
          "@type": "ListItem",
          position: 7,
          name: "Instagram @kursatsi — Karakterler, Kesitler & Mizah",
          url: "https://www.instagram.com/kursatsi/",
        },
        {
          "@type": "ListItem",
          position: 8,
          name: "GitHub DevKursat — Açık Kaynak & Sistemler",
          url: "https://github.com/DevKursat",
        },
        {
          "@type": "ListItem",
          position: 9,
          name: "LinkedIn Kürşat Yılmaz — Mühendislik Notları",
          url: "https://www.linkedin.com/in/k%C3%BCr%C5%9Faty%C4%B1lmaz/",
        },
      ],
    },
  ],
};

export default function LinksLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(linksJsonLd) }}
      />
      {children}
    </>
  );
}
