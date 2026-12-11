import type { Metadata } from "next";
import { copy } from "./content";
export function pageMetadata(
  title: string,
  description: string,
  path: string,
  image = "/images/hero-ring.webp",
): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      siteName: copy.brand,
      locale: "en_AE",
      title: title + " | " + copy.brand,
      description,
      url: path,
      images: [{ url: image, alt: title }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [image],
    },
  };
}
