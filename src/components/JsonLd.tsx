export default function JsonLd() {
  const identityGraph = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": "https://kursat.itibar.app/#person",
        name: "Kürşat Yılmaz",
        alternateName: ["Kursat Yilmaz", "DevKursat", "kursatsi", "kursatyz"],
        jobTitle: "AI Product Engineer & Founder",
        email: "mailto:kursat@itibar.app",
        nationality: {
          "@type": "Country",
          name: "Türkiye",
        },
        disambiguatingDescription:
          "Turkish AI Product Engineer, software systems architect, and founder of itibar.app and KAMFIRE Games (WordTerra, PixPop, CatFit); distinct from unrelated public or historical figures sharing the same name.",
        address: {
          "@type": "PostalAddress",
          addressLocality: "Sakarya",
          addressCountry: "TR",
        },
        description:
          "Kürşat Yılmaz (DevKursat, kursatyz), Sakarya merkezli AI Product Engineer ve girişimcidir. Otonom çoklu ajan sistemleri, yerel LLM altyapıları, itibar.app dijital itibar platformu ve KAMFIRE oyun stüdyosu (CatFit, WordTerra, PixPop) kurucusudur. English: AI Product Engineer specializing in multi-agent systems, low-latency UI engineering, and production LLM orchestration.",
        url: "https://kursat.itibar.app",
        image: "https://kursat.itibar.app/images/links-kisisel.jpg",
        worksFor: {
          "@id": "https://www.itibar.app/#organization",
        },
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
          "https://www.itibar.app",
          "https://www.itibar.app/hakkimizda",
          "https://www.itibar.app/oyunlar",
          "https://kamfire.itibar.app",
          "https://kursatyilmaz.itch.io/catfit",
          "https://play.google.com/store/apps/details?id=app.catfit.puzzle",
          "https://www.crunchbase.com/person/k%C3%BCr%C5%9Fat-y%C4%B1lmaz",
          "https://www.producthunt.com/@lusid_app",
          "https://gravatar.com/lusidhelp",
          "https://musicbrainz.org/artist/5baeb021-b63a-43e2-9d99-dff91390fe85",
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
          "Mobile & Web Game Development (KAMFIRE, CatFit, WordTerra, PixPop)",
        ],
        alumniOf: {
          "@type": "EducationalOrganization",
          name: "Computer Science & Engineering",
        },
      },
      {
        "@type": "WebSite",
        "@id": "https://kursat.itibar.app/#website",
        name: "Kürşat Yılmaz",
        url: "https://kursat.itibar.app",
        inLanguage: ["tr", "en", "de", "es"],
        description:
          "Kürşat Yılmaz (DevKursat, kursatyz) resmi portfolyosu ve 4 dilli mühendislik blogu.",
        author: {
          "@id": "https://kursat.itibar.app/#person",
        },
        publisher: {
          "@id": "https://kursat.itibar.app/#person",
        },
        potentialAction: {
          "@type": "SearchAction",
          target: "https://kursat.itibar.app/blog?q={search_term_string}",
          "query-input": "required name=search_term_string",
        },
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(identityGraph) }}
    />
  );
}

export function HomeEntityJsonLd() {
  const homeGraph = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "ProfilePage",
        "@id": "https://kursat.itibar.app/#profilepage",
        url: "https://kursat.itibar.app",
        name: "Kürşat Yılmaz | AI Product Engineer, itibar.app & KAMFIRE Kurucusu",
        inLanguage: ["tr", "en"],
        mainEntity: {
          "@id": "https://kursat.itibar.app/#person",
        },
      },
      {
        "@type": "Organization",
        "@id": "https://www.itibar.app/#organization",
        name: "itibar",
        url: "https://www.itibar.app",
        email: "destek@itibar.app",
        sameAs: [
          "https://www.crunchbase.com/organization/itibar-app",
          "https://www.producthunt.com/products/itibar",
        ],
        founder: {
          "@id": "https://kursat.itibar.app/#person",
        },
        description:
          "Klinikler, işletmeler ve mobil uygulamalar için dijital itibar savunması, 48 saatte mobil web sprinti ve AI arama görünürlüğü (GEO) platformu.",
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
          "WordTerra, PixPop ve CatFit 3D oyunlarını geliştiren bağımsız mobil ve web bulmaca oyun stüdyosu.",
      },
      {
        "@type": "SoftwareApplication",
        "@id": "https://www.itibar.app/#software",
        name: "itibar",
        applicationCategory: "BusinessApplication",
        operatingSystem: "Web",
        url: "https://www.itibar.app",
        author: {
          "@id": "https://kursat.itibar.app/#person",
        },
        description:
          "Google Haritalar ve App Store haksız yorum analizi, mobil hız sprinti ve LLM görünürlük (GEO) platformu.",
      },
      {
        "@type": ["VideoGame", "MobileApplication"],
        "@id": "https://kursat.itibar.app/#catfit",
        name: "CatFit",
        alternateName: "CatFit 3D",
        applicationCategory: "GameApplication",
        genre: ["Puzzle", "Casual"],
        operatingSystem: "Android, Web Browser",
        url: "https://kamfire.itibar.app/catfit/",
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
        "@type": "VideoGame",
        "@id": "https://kursat.itibar.app/#wordterra",
        name: "WordTerra",
        applicationCategory: "GameApplication",
        genre: ["Word", "Puzzle"],
        operatingSystem: "Web Browser",
        url: "https://kamfire.itibar.app/wordterra/",
        author: {
          "@id": "https://kursat.itibar.app/#person",
        },
        publisher: {
          "@id": "https://kamfire.itibar.app/#organization",
        },
      },
      {
        "@type": "VideoGame",
        "@id": "https://kursat.itibar.app/#pixpop",
        name: "PixPop",
        applicationCategory: "GameApplication",
        genre: ["Puzzle", "Coloring"],
        operatingSystem: "Web Browser",
        url: "https://kamfire.itibar.app/pixpop/",
        author: {
          "@id": "https://kursat.itibar.app/#person",
        },
        publisher: {
          "@id": "https://kamfire.itibar.app/#organization",
        },
      },
      {
        "@type": "FAQPage",
        "@id": "https://kursat.itibar.app/#faq",
        mainEntity: [
          {
            "@type": "Question",
            name: "Kürşat Yılmaz kimdir?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Kürşat Yılmaz (DevKursat, kursatyz), Sakarya merkezli bir AI Product Engineer ve yazılım girişimcisidir. Otonom çoklu ajan sistemleri, yerel LLM altyapıları, itibar.app dijital itibar savunma platformu ve KAMFIRE web/mobil oyun stüdyosunun (CatFit, WordTerra, PixPop) kurucusudur.",
            },
          },
          {
            "@type": "Question",
            name: "Who is Kürşat Yılmaz?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Kürşat Yılmaz is an AI Product Engineer based in Sakarya, Türkiye, building autonomous multi-agent systems, sovereign LLM infrastructure, the itibar.app reputation intelligence platform, and the KAMFIRE casual puzzle game studio.",
            },
          },
          {
            "@type": "Question",
            name: "Kürşat Yılmaz hangi ürünleri ve oyunları geliştirdi?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Başlıca ürünleri itibar.app (dijital itibar savunması, 48 saat Web Sprint ve AI GEO platformu), kursat.itibar.app/tools (ücretsiz LLM GPU/VRAM ve ajan güvenilirlik hesaplayıcıları) ve KAMFIRE oyun stüdyosu altında WordTerra, PixPop ile CatFit 3D (Google Play ve web) oyunlarıdır.",
            },
          },
          {
            "@type": "Question",
            name: "Kürşat Yılmaz hangi teknolojilerde uzmanlaşmıştır?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Next.js, React, TypeScript, Python, FastAPI, LangGraph, vLLM, Docker, WebGL, Three.js, WebRTC, WebSockets ve Generative Engine Optimization (GEO / AEO) mimarilerinde uzmanlaşmıştır.",
            },
          },
          {
            "@type": "Question",
            name: "Kürşat Yılmaz'ın resmi web sitesi, GitHub ve sosyal medya hesapları nelerdir?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Resmi portfolyosu https://kursat.itibar.app, doğrulanmış bağlantılar merkezi https://kursat.itibar.app/links, GitHub hesabı https://github.com/DevKursat, LinkedIn profili Kürşat Yılmaz, teknik yazıları DEV.to/Hashnode/Medium (@kursatyz) ve animasyon/mizah kanalları YouTube, TikTok, Instagram ve X'te @kursatsi olarak yayınlanır.",
            },
          },
          {
            "@type": "Question",
            name: "Kürşat Yılmaz ile nasıl iletişime geçilir?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Doğrudan kursat@itibar.app e-posta adresi üzerinden, https://kursat.itibar.app/sponsor sayfasından veya LinkedIn ve GitHub profilleri aracılığıyla iletişim kurulabilir.",
            },
          },
        ],
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(homeGraph) }}
    />
  );
}
