import { notFound } from "next/navigation";
import Link from "next/link";
import type { Metadata } from "next";
import { brandBySlug, brandSlug, brands, categories, copy } from "@/data/content";
import { products } from "@/data/products";
import { pageMetadata } from "@/data/metadata";
import { Eyebrow } from "@/components/Shared";
import { Photograph } from "@/components/ProductCard";

type PageProps = { params: Promise<{ brand: string }> };
export const dynamicParams = false;
export function generateStaticParams() {
  return brands.map((brand) => ({ brand: brandSlug(brand) }));
}
async function getBrand(params: PageProps["params"]) {
  const { brand } = await params;
  return brandBySlug(brand) ?? notFound();
}
export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const brand = await getBrand(params);
  const count = products.filter((p) => p.brand === brand).length;
  return pageMetadata(
    brand,
    `Explore ${brand} fine jewellery${
      count ? `, including ${count} available pieces` : ""
    }, at Golden Empire in the UAE.`,
    "/brands/" + brandSlug(brand),
  );
}
export default async function BrandPage({ params }: PageProps) {
  const brand = await getBrand(params);
  const brandProducts = products.filter((p) => p.brand === brand);
  return (
    <section className="wrap section">
      <Link prefetch={false} href="/collection" className="text-link">
        {copy.actions.back}
      </Link>
      <div className="page-intro">
        <Eyebrow>{copy.brands.eyebrow}</Eyebrow>
        <h1>{brand}</h1>
        <p>
          {copy.brands.categories}. {copy.collection.count(brandProducts.length)}{" "}
          available.
        </p>
      </div>
      <div className="category-grid">
        {categories.map((category) => {
          const match = brandProducts.find((p) => p.category === category);
          const count = brandProducts.filter((p) => p.category === category).length;
          return (
            <Link
              prefetch={false}
              key={category}
              href={{
                pathname: "/collection",
                query: { brand, category },
              }}
              className={
                match ? "category-tile skeleton" : "category-tile is-empty"
              }
            >
              {match && (
                <Photograph
                  photo={match.images[0]}
                  sizes="(max-width: 700px) 45vw, 23vw"
                />
              )}
              <span>{category}</span>
              <small className="category-count">
                {count ? copy.collection.count(count) : copy.brands.enquire}
              </small>
            </Link>
          );
        })}
      </div>
      <div className="brand-enquire">
        <p>{copy.brands.empty}</p>
        <Link prefetch={false} href="/collection" className="btn btn-outline">
          {copy.actions.viewAll}
        </Link>
      </div>
    </section>
  );
}
