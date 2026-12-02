import { Suspense } from "react";
import { Catalogue } from "@/components/Catalogue";
import { Eyebrow } from "@/components/Shared";
import { copy } from "@/data/content";
import { pageMetadata } from "@/data/metadata";
import { products } from "@/data/products";
import { ProductCard } from "@/components/ProductCard";

export const metadata = pageMetadata(
  copy.collection.title,
  copy.collection.description,
  "/collection",
);
export default function Collection() {
  return (
    <section className="wrap section">
      <div className="page-intro">
        <Eyebrow>{copy.collection.eyebrow}</Eyebrow>
        <h1>{copy.collection.title}</h1>
        <p>{copy.collection.description}</p>
      </div>
      <Suspense
        fallback={
          <div className="product-grid">
            {products.map((p) => (
              <ProductCard key={p.slug} product={p} />
            ))}
          </div>
        }
      >
        <Catalogue />
      </Suspense>
    </section>
  );
}
