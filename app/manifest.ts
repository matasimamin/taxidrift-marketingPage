import type { MetadataRoute } from "next";
import { appDescription, brandName } from "@/lib/seo";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: brandName,
    short_name: brandName,
    description: appDescription,
    start_url: "/",
    display: "standalone",
    background_color: "#0F172A",
    theme_color: "#0F172A",
    icons: [
      {
        src: "/favicon.ico",
        sizes: "48x48",
        type: "image/x-icon",
      },
      {
        src: "/placeholder.svg",
        sizes: "512x512",
        type: "image/svg+xml",
      },
    ],
  };
}
