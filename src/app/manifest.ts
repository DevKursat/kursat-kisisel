import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Kürşat Yılmaz",
    short_name: "Kürşat",
    description:
      "Kürşat Yılmaz (DevKursat, kursatyz) resmi portfolyosu ve 4 dilli mühendislik blogu.",
    start_url: "/",
    display: "standalone",
    background_color: "#050505",
    theme_color: "#050505",
    lang: "tr",
  };
}
