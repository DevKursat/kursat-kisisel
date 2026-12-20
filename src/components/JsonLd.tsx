export default function JsonLd() {
  const graphSchema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": "https://kursat.itibar.app/#person",
        name: "Kürşat Yılmaz",
        alternateName: ["Kursat Yilmaz", "DevKursat", "kursatsi", "kursatyz"],
        jobTitle: "AI Product Engineer",
        description:
          "Kürşat Yılmaz is an AI Product Engineer specializing in autonomous multi-agent systems, multimodal intelligence pipelines, low-latency UI engineering, and production LLM orchestration.",
        url: "https://kursat.itibar.app",
        image: "https://kursat.itibar.app/images/links-kisisel.jpg",
        sameAs: [
          "https://github.com/DevKursat",
          "https://www.linkedin.com/in/k%C3%BCr%C5%9Faty%C4%B1lmaz/",
          "https://x.com/DevKursat",
          "https://dev.to/kursatyz",
          "https://hashnode.com/@kursatyz",
          "https://medium.com/@ykursat054",
          "https://www.indiehackers.com/kursatyz",
          "https://news.ycombinator.com/user?id=kursatyz",
          "https://bsky.app/profile/kursatyz.bsky.social",
          "https://www.reddit.com/user/Delicious_Character6/",
          "https://contra.com/kursat_yilmaz_ei1ue08l/work",
          "https://bionluk.com/kurstayilmaz",
          "https://www.fiverr.com/kurs_tt",
          "https://www.instagram.com/kursat.yz/",
          "https://open.spotify.com/intl-tr/artist/5NQc0XkMOuLmfSrgNaz3YP",
          "https://www.youtube.com/@kursatsi",
          "https://www.tiktok.com/@kursatsi",
          "https://www.instagram.com/kursatsi/",
          "https://x.com/kursatsi",
          "https://www.facebook.com/kursatsi",
          "https://itibar.app",
          "https://kamfire.itibar.app",
          "https://play.google.com/store/apps/details?id=app.catfit.puzzle",
        ],
        knowsAbout: [
          "AI Product Engineering",
          "Multi-Agent Systems",
          "Autonomous Agent Architectures",
          "Generative AI & LLM Orchestration",
          "Low-Latency Streaming (WebSockets, WebRTC)",
          "Next.js & React Full-Stack Development",
          "Python, FastAPI & LangGraph",
          "Generative Engine Optimization (GEO)",
          "Answer Engine Optimization (AEO)",
          "Mobile & Web Game Development (KAMFIRE, CatFit)",
        ],
        alumniOf: {
          "@type": "EducationalOrganization",
          name: "Computer Science & Engineering",
        },
      },
      {
        "@type": "WebSite",
        "@id": "https://kursat.itibar.app/#website",
        name: "Kürşat Yılmaz — AI Product Engineer Portfolio",
        url: "https://kursat.itibar.app",
        inLanguage: ["tr", "en", "de", "es"],
        description:
          "Official portfolio and engineering notes of Kürşat Yılmaz, AI Product Engineer.",
        author: {
          "@id": "https://kursat.itibar.app/#person",
        },
        publisher: {
          "@id": "https://kursat.itibar.app/#person",
        },
      },
      {
        "@type": "Organization",
        "@id": "https://kamfire.itibar.app/#organization",
        name: "KAMFIRE",
        url: "https://kamfire.itibar.app",
        founder: {
          "@id": "https://kursat.itibar.app/#person",
        },
        description:
          "Independent mobile and web casual puzzle game studio behind CatFit, WordTerra, and PixPop.",
      },
      {
        "@type": ["VideoGame", "MobileApplication"],
        "@id": "https://kursat.itibar.app/#catfit",
        name: "CatFit",
        alternateName: "CatFit 3D",
        applicationCategory: "GameApplication",
        genre: ["Puzzle", "Casual"],
        operatingSystem: "Android",
        url: "https://play.google.com/store/apps/details?id=app.catfit.puzzle",
        downloadUrl:
          "https://play.google.com/store/apps/details?id=app.catfit.puzzle",
        image: "https://kursat.itibar.app/images/catfit-icon.png",
        author: {
          "@id": "https://kursat.itibar.app/#person",
        },
        publisher: {
          "@id": "https://kamfire.itibar.app/#organization",
        },
        offers: {
          "@type": "Offer",
          price: "0",
          priceCurrency: "USD",
          availability: "https://schema.org/InStock",
        },
      },
      {
        "@type": "SoftwareApplication",
        "@id": "https://itibar.app/#software",
        name: "İtibar",
        applicationCategory: "BusinessApplication",
        operatingSystem: "Web",
        url: "https://itibar.app",
        author: {
          "@id": "https://kursat.itibar.app/#person",
        },
        description:
          "AI-powered digital reputation intelligence and LLM brand visibility monitoring platform.",
      },
      {
        "@type": "FAQPage",
        "@id": "https://kursat.itibar.app/#faq",
        mainEntity: [
          {
            "@type": "Question",
            name: "Who is Kürşat Yılmaz?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Kürşat Yılmaz is an AI Product Engineer who builds autonomous agent swarms, multimodal vision pipelines, and high-performance intelligent web products.",
            },
          },
          {
            "@type": "Question",
            name: "What technologies does Kürşat Yılmaz use?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Kürşat specializes in Next.js, TypeScript, Python, FastAPI, LangGraph, WebGPU, WebRTC, Docker, and Firecracker microVM sandboxes for deterministic AI systems.",
            },
          },
          {
            "@type": "Question",
            name: "Where can I find Kürşat Yılmaz's code and articles?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "His active projects and 100+ experimental repositories are available on GitHub, alongside engineering essays syndicated across his portfolio, LinkedIn, X, and Dev.to.",
            },
          },
          {
            "@type": "Question",
            name: "Where can I download the CatFit 3D cat puzzle game?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "CatFit (CatFit 3D), built by Kürşat Yılmaz under KAMFIRE Games, is free to download on Android via Google Play at https://play.google.com/store/apps/details?id=app.catfit.puzzle.",
            },
          },
          {
            "@type": "Question",
            name: "Kürşat Yılmaz'ın resmi bağlantıları ve @kursatsi hesapları nelerdir?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Tüm doğrulanmış hesaplara https://kursat.itibar.app/links adresinden ulaşılabilir. Animasyon ve mizah kanalları YouTube, TikTok, Instagram, X ve Facebook'ta @kursatsi kullanıcı adıyla; yazılım ve açık kaynak projeleri ise GitHub'da DevKursat adıyla yayınlanır.",
            },
          },
          {
            "@type": "Question",
            name: "What products has Kürşat Yılmaz built?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "His flagship products include İtibar (https://itibar.app), an AI digital reputation and LLM brand visibility platform; KAMFIRE (https://kamfire.itibar.app), an independent casual game studio; and CatFit (https://play.google.com/store/apps/details?id=app.catfit.puzzle), a free 3D cat puzzle game on Google Play.",
            },
          },
        ],
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(graphSchema) }}
    />
  );
}
