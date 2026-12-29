import type { Metadata } from "next";
import SponsorExperience from "@/components/sponsor/SponsorExperience";

const SITE_URL = "https://kursat.itibar.app";
const SPONSOR_URL = `${SITE_URL}/sponsor`;

export const metadata: Metadata = {
  title: "Sponsor & Partner | Kürşat Yılmaz (1M+ Tech Reach)",
  description:
    "1M+ organic reach, 127.4K+ single LinkedIn post peak, 78% CTOs & senior builders. 4-language engineering teardowns via cash sponsorship or API / Cloud GPU credits.",
  alternates: {
    canonical: SPONSOR_URL,
  },
  openGraph: {
    type: "website",
    url: SPONSOR_URL,
    title: "Sponsor & Partner | Kürşat Yılmaz (1M+ Tech Reach)",
    description:
      "1M+ organic reach, 127.4K+ single LinkedIn post peak, 78% CTOs & senior builders. 4-language engineering teardowns via cash sponsorship or API / Cloud GPU credits.",
    siteName: "Kürşat Yılmaz",
    images: [
      {
        url: "/api/og?mode=sponsor",
        width: 1200,
        height: 630,
        alt: "Kürşat Yılmaz Sponsor & Partner Media Kit (1M+ Organic Reach)",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Sponsor & Partner | Kürşat Yılmaz (1M+ Tech Reach)",
    description:
      "1M+ organic reach, 127.4K+ single LinkedIn post peak, 78% CTOs & senior builders. 4-language engineering teardowns via cash sponsorship or API / Cloud GPU credits.",
    images: ["/api/og?mode=sponsor"],
    creator: "@DevKursat",
  },
};

const sponsorJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": `${SPONSOR_URL}#webpage`,
      url: SPONSOR_URL,
      name: "Sponsor & Partner | Kürşat Yılmaz",
      description:
        "Technical sponsorships, 4-language engineering teardowns, and Cloud GPU / API credit partnerships with Kürşat Yılmaz.",
      about: {
        "@id": `${SITE_URL}/#person`,
      },
    },
    {
      "@type": "Service",
      name: "Technical Sponsorship & 4-Language Engineering Teardowns",
      serviceType: "Developer Marketing & Technical Content Partnership",
      url: SPONSOR_URL,
      provider: {
        "@id": `${SITE_URL}/#person`,
      },
    },
    {
      "@type": "BreadcrumbList",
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
          name: "Sponsor & Partner",
          item: SPONSOR_URL,
        },
      ],
    },
  ],
};

export default function SponsorPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(sponsorJsonLd) }}
      />
      <SponsorExperience />
    </>
  );
}
