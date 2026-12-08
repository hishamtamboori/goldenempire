import { notFound } from "next/navigation";
import Link from "next/link";
import { products } from "@/data/products";
import { siteUrl } from "@/data/config";
import { copy } from "@/data/content";
import { pageMetadata } from "@/data/metadata";
import { Gallery } from "@/components/Gallery";
import { Enquire, Eyebrow, JsonLd } from "@/components/Shared";
import { ProductCard, Stone } from "@/components/ProductCard";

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
    // The SVG placeholder is not a valid share image; fall back to the default.
    p.images[0].src.endsWith(".svg") ? undefined : p.images[0].src,
  );
}
export default async function ProductPage({ params }: PageProps) {
  const p = await getProduct(params),
    labels = copy.product;
  const specs = [
    [labels.brand, p.brand],
    [labels.category, p.category],
    [
      labels.purity,
      <abbr key="metal" title={labels.carat(p.purity)}>
        {labels.metal(p.purity)}
      </abbr>,
    ],
    [labels.weight, p.weight || labels.weightFallback],
    [labels.stones, p.stones],
    [labels.finish, p.finish],
  ];
  return (
    <div className="wrap section product-page">
      <Link prefetch={false} href="/collection" className="text-link">
        {copy.actions.back}
      </Link>
      <div className="detail-layout">
        <Gallery photos={p.images} />
        <div className="detail-copy">
          <Eyebrow>{p.brand}</Eyebrow>
          <h1>{p.name}</h1>
          <Stone>{p.stones}</Stone>
          <p>{p.description}</p>
          <Enquire message={copy.messages.product(p.name)} />
          <h2>{labels.details}</h2>
          <dl>
            {specs.map(([k, v]) => (
              <div key={String(k)}>
                <dt>{k}</dt>
                <dd>{v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
      <div className="section-header">
        <h2>{labels.related}</h2>
      </div>
      <div className="product-grid">
        {products
          .filter((other) => other.slug !== p.slug)
          .slice(0, 4)
          .map((other) => (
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
          image: [
            ...new Set(p.images.map((i) => new URL(i.src, siteUrl).href)),
          ],
          material: p.purity + " gold",
        }}
      />
    </div>
  );
}
