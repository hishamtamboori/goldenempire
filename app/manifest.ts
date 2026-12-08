import type { MetadataRoute } from "next";
import { copy } from "@/data/content";
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: copy.brand,
    short_name: copy.brand,
    description: copy.seo.description,
    start_url: "/",
    display: "standalone",
    background_color: "#f8f5ed",
    theme_color: "#10100f",
    icons: [192, 512].map((size) => ({
      src: "/icon-" + size + ".png",
      sizes: size + "x" + size,
      type: "image/png",
    })),
  };
}
