import type { MetadataRoute } from "next";
import { siteUrl } from "@/data/config";
import { brandSlug, brands, copy } from "@/data/content";
import { products } from "@/data/products";
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    ...copy.nav.map((n) => n.href),
    ...brands.map((b) => "/brands/" + brandSlug(b)),
    ...products.map((p) => "/collection/" + p.slug),
  ].map((path) => ({ url: siteUrl + path }));
}
