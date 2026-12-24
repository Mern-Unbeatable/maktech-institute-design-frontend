import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "MAKTECH Institute",
    short_name: "MAKTECH",
    description: "Production-grade, SEO-first platform",
    start_url: "/",
    display: "standalone",
    background_color: "#ffffff",
    theme_color: "#ffffff",
    icons: [
      {
        src: "/logo.png",
        sizes: "90x94",
        type: "image/png",
      },
    ],
  };
}
