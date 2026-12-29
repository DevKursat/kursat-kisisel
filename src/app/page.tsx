import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import VideoScroller from "@/components/VideoScroller";
import { ScrollTextLines } from "@/components/core/scroll-text-lines";
import ProjectsSection from "@/components/ProjectsSection";
import BlogSection from "@/components/BlogSection";
import ContactSection from "@/components/ContactSection";
import { HomeEntityJsonLd } from "@/components/JsonLd";
import { getBlogPostSummaries } from "@/data/blogPosts";

export const metadata: Metadata = {
  alternates: {
    canonical: "https://kursat.itibar.app",
    types: {
      "application/rss+xml": "https://kursat.itibar.app/rss.xml",
    },
  },
};

export default function Home() {
  const blogSummaries = getBlogPostSummaries();

  return (
    <main className="relative bg-[#000000] min-h-screen text-white">
      <HomeEntityJsonLd />

      {/* Navigation Header */}
      <Navbar />

      {/* Apple Keynote Scroller (143 Frames Canvas Engine) */}
      <VideoScroller totalFrames={143} />

      {/* Kinetic Alternating Ticker Lines */}
      <ScrollTextLines />

      {/* Flagship Works & Rising Blog Section Deck */}
      <div className="relative">
        <ProjectsSection />
        <BlogSection summaries={blogSummaries} />
      </div>

      {/* Cinematic Finale: Contact Scroller with Integrated Monumental Footer */}
      <ContactSection />
    </main>
  );
}
