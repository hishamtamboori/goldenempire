import { notFound } from "next/navigation";
import { Suspense } from "react";
import { products } from "@/data/products";
import { siteUrl } from "@/data/config";
import { pageMetadata } from "@/data/metadata";
import { ProductCard } from "@/components/ProductCard";
import { ProductDetail } from "@/components/ProductDetail";
import { JsonLd } from "@/components/Shared";

type PageProps = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}
async function getProduct(params: PageProps["params"]) {
  const { slug } = await params;
  return products.find((p) => p.slug === slug) ?? notFound();
}
export async function generateMetadata({ params }: PageProps) {
  const p = await getProduct(params);
  return pageMetadata(
    p.name,
    p.summary,
    "/collection/" + p.slug,
    p.images[0].src.endsWith(".svg") ? undefined : p.images[0].src,
  );
}
export default async function ProductPage({ params }: PageProps) {
  const p = await getProduct(params);
  const relatedProducts = products.filter((other) => other.slug !== p.slug).slice(0, 4);
  return (
    <>
      <Suspense fallback={<div className="wrap section product-page" />}>
        <ProductDetail product={p} siteUrl={siteUrl} />
      </Suspense>
      <div className="product-grid">
        {relatedProducts.map((other) => (
          <ProductCard product={other} key={other.slug} />
        ))}
      </div>
      <JsonLd
        value={{
          "@context": "https://schema.org",
          "@type": "Product",
          name: p.name,
          description: p.description,
          category: p.brand + " " + p.category,
          sku: p.slug,
          brand: { "@type": "Brand", name: p.brand },
          url: siteUrl + "/collection/" + p.slug,
          image: [...new Set(p.images.map((i) => new URL(i.src, siteUrl).href))],
          material: p.purity + " gold",
        }}
      />
    </>
  );
}
