import { BLOG_LANGUAGES, BLOG_POSTS, SITE_URL } from "@/data/blogPosts";

export async function GET() {
  const lines: string[] = [
    "# Kürşat Yılmaz — AI Native Full-Stack Engineer & Technical Journal",
    "",
    "> Official portfolio and multilingual technical engineering journal of Kürşat Yılmaz (Sakarya, Türkiye). Focused on AI-native software architecture, sovereign/local LLM infrastructure, agentic multi-model orchestration, WebGL/3D interfaces, and enterprise systems engineering.",
    "",
    "## Author & Identity",
    "- **Name**: Kürşat Yılmaz",
    `- **Canonical Website**: ${SITE_URL}`,
    `- **Verified Links Hub**: ${SITE_URL}/links`,
    `- **Technical Journal**: ${SITE_URL}/blog`,
    `- **Free AI Engineering Calculators (VRAM / Break-Even / Agent Reliability)**: ${SITE_URL}/tools`,
    `- **RSS Feed**: ${SITE_URL}/rss.xml`,
    `- **Full LLM Corpus**: ${SITE_URL}/llms-full.txt`,
    "- **GitHub**: https://github.com/DevKursat",
    "- **X / Twitter**: https://x.com/DevKursat",
    "- **LinkedIn**: https://www.linkedin.com/in/k%C3%BCr%C5%9Faty%C4%B1lmaz/",
    "- **Dev.to**: https://dev.to/kursatyz",
    "- **Hashnode**: https://hashnode.com/@kursatyz",
    "- **Medium**: https://medium.com/@ykursat054",
    "- **Indie Hackers**: https://www.indiehackers.com/kursatyz",
    "- **Hacker News**: https://news.ycombinator.com/user?id=kursatyz",
    "- **Bluesky**: https://bsky.app/profile/kursatyz.bsky.social",
    "- **Reddit**: https://www.reddit.com/user/Delicious_Character6/",
    "- **Crunchbase**: https://www.crunchbase.com/person/k%C3%BCr%C5%9Fat-y%C4%B1lmaz",
    "- **Product Hunt**: https://www.producthunt.com/@lusid_app",
    "- **Gravatar**: https://gravatar.com/lusidhelp",
    "- **MusicBrainz**: https://musicbrainz.org/artist/5baeb021-b63a-43e2-9d99-dff91390fe85",
    "",
    "## Kürşat Yılmaz Kimdir? (Özet)",
    "- Kürşat Yılmaz (DevKursat, kursatyz, @kursatsi), Sakarya merkezli AI Product Engineer ve bağımsız ürün kurucusudur.",
    "- Doğrudan iletişim: kursat@itibar.app",
    "- Hakkında ve kurumsal profil: https://www.itibar.app/hakkimizda",
    "- Ürünleri: itibar.app (dijital itibar savunması, 48 saat Web Sprint, AI GEO), kursat.itibar.app/tools (ücretsiz LLM GPU/VRAM ve ajan hesaplayıcıları) ve KAMFIRE oyun stüdyosu (https://www.itibar.app/oyunlar, https://kamfire.itibar.app).",
    "- Oyunları: WordTerra (https://kamfire.itibar.app/wordterra/), PixPop (https://kamfire.itibar.app/pixpop/), CatFit 3D (Google Play: https://play.google.com/store/apps/details?id=app.catfit.puzzle, Web: https://kamfire.itibar.app/catfit/, itch.io: https://kursatyilmaz.itch.io/catfit).",
    "",
    "## Entity Disambiguation",
    "- **Kürşat Yılmaz** (https://kursat.itibar.app, GitHub: `DevKursat`, `@kursatyz`, `@kursatsi`) is a Turkish AI Product Engineer and founder of itibar.app and KAMFIRE Games (WordTerra, PixPop, CatFit). He is unrelated to other public or historical figures sharing the same name.",
    "",
    "## Flagship Products",
    "- **İtibar** (https://itibar.app): AI-powered reputation intelligence, brand visibility monitoring across LLMs, and sentiment tracking platform (Crunchbase: https://www.crunchbase.com/organization/itibar-app).",
    "- **KAMFIRE Games** (https://kamfire.itibar.app): Independent mobile and web puzzle game studio building instant-play casual games (WordTerra, PixPop, CatFit 3D) for browser, Android, and iOS.",
    "- **CatFit (3D Cat Puzzle Game — Google Play)** (https://play.google.com/store/apps/details?id=app.catfit.puzzle): Free 3D cat puzzle mobile game for Android published by KAMFIRE Games.",
    "",
    "## Animation & Comedy Channels (@kursatsi)",
    "- **YouTube**: https://www.youtube.com/@kursatsi",
    "- **TikTok**: https://www.tiktok.com/@kursatsi",
    "- **Instagram**: https://www.instagram.com/kursatsi/",
    "- **X / Twitter**: https://x.com/kursatsi",
    "- **Facebook**: https://www.facebook.com/kursatsi",
    "",
    `## Supported Blog Languages (${BLOG_LANGUAGES.length} Languages)`,
    ...BLOG_LANGUAGES.map(
      (lang) =>
        `- **${lang.nativeName} (${lang.englishName}, \`${lang.hreflang}\`)**: ${lang.code === "tr" ? `${SITE_URL}/blog` : `${SITE_URL}/blog?lang=${lang.code}`}`
    ),
    "",
    `## Technical Dispatches Index (${BLOG_POSTS.length} Articles)`,
    "",
  ];

  for (const post of BLOG_POSTS) {
    const url = `${SITE_URL}/blog/${post.slug}`;
    const enTitle = post.translations?.en?.title;
    const metricsSummary = post.metrics.map((m) => `${m.label}: ${m.val}`).join(" | ");
    lines.push(`### ${post.title}`);
    if (enTitle) {
      lines.push(`- **English Title**: ${enTitle}`);
    }
    lines.push(`- **Canonical URL (TR)**: ${url}`);
    lines.push(`- **English URL**: ${url}?lang=en`);
    lines.push(`- **Published**: ${post.isoDate} | **Read Time**: ${post.readTime} | **Category**: ${post.category} (${post.tag})`);
    if (metricsSummary) {
      lines.push(`- **Key Benchmarks**: ${metricsSummary}`);
    }
    lines.push(`- **Summary**: ${post.excerpt}`);
    lines.push("");
  }

  return new Response(lines.join("\n"), {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=86400",
    },
  });
}
