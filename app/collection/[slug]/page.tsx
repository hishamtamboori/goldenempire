import { notFound } from "next/navigation";
import { Suspense } from "react";
import { products } from "@/data/products";
import { siteUrl } from "@/data/config";
import { pageMetadata } from "@/data/metadata";
import { ProductCard } from "@/components/ProductCard";
import { ProductDetail } from "@/components/ProductDetail";
import { JsonLd } from "@/components/Shared";

const VIEWED_PRODUCTS_KEY = "goldenempire_viewed_products";
const MAX_VIEWED_PRODUCTS = 20;
const RECOMMENDATIONS_COUNT = 3;

// Seeded random for SSR consistency
function seededRandom(seed: string): number {
  let hash = 0;
  for (let i = 0; i < seed.length; i++) {
    const char = seed.charCodeAt(i);
    hash = ((hash << 5) - hash) + char;
    hash |= 0;
  }
  return Math.abs(hash) / 2147483647;
}

function shuffleArray<T>(array: T[], seed: string): T[] {
  const result = [...array];
  for (let i = result.length - 1; i > 0; i--) {
    const seedWithIndex = seed + i;
    const j = Math.floor(seededRandom(seedWithIndex) * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}

function getRecommendations(currentSlug: string): typeof products {
  if (typeof window === "undefined") {
    // Server-side: return featured products from distinct brands as fallback
    const featuredProducts = products.filter((p) => p.featured && p.slug !== currentSlug);
    const brandCounts = new Map<string, number>();
    const recommendations: typeof products = [];
    
    for (const product of featuredProducts) {
      const count = brandCounts.get(product.brand) || 0;
      if (count < 1) {
        recommendations.push(product);
        brandCounts.set(product.brand, count + 1);
        if (recommendations.length >= RECOMMENDATIONS_COUNT) break;
      }
    }
    return recommendations;
  }

  try {
    const stored = localStorage.getItem(VIEWED_PRODUCTS_KEY);
    const viewedSlugs = stored ? JSON.parse(stored) : [];
    
    // Get categories from recently viewed products
    const viewedProducts = viewedSlugs
      .map((slug: string) => products.find((p: typeof products[0]) => p.slug === slug))
      .filter((p: typeof products[0]): p is typeof products[0] => Boolean(p)) as typeof products;
    
    const typedViewedProducts = viewedProducts as typeof products;
    const viewedCategories = new Set(typedViewedProducts.map((p) => p.category));
    
    // Score products based on relevance
    const scoredProducts = products
      .filter((p: typeof products[0]) => p.slug !== currentSlug)
      .map((product: typeof products[0]) => {
        let score = 0;
        
        // Category match (60% weight)
        if (viewedCategories.has(product.category)) {
          score += 60;
        }
        
        // Brand diversity - penalize same brand
        const viewedBrands = typedViewedProducts.map((p: typeof products[0]) => p.brand);
        const brandCount = viewedBrands.filter((b: string) => b === product.brand).length;
        if (brandCount >= 1) {
          score -= 20; // Penalize if already 1+ from same brand
        }
        
        // Recency bonus - more recent views get higher score
        const viewIndex = viewedSlugs.indexOf(product.slug);
        if (viewIndex !== -1) {
          score += Math.max(0, 20 - viewIndex * 2);
        }
        
        // Featured products get a small boost
        if (product.featured) {
          score += 5;
        }
        
        return { product, score };
      })
      .sort((a, b) => b.score - a.score);
    
    // Apply seeded Fisher-Yates shuffle for SSR consistency
    const shuffledProducts = shuffleArray(scoredProducts, currentSlug);
    
    // Apply brand diversity: max 1 per brand
    const brandCounts = new Map<string, number>();
    const recommendations: typeof products = [];
    
    for (const { product } of shuffledProducts) {
      const count = brandCounts.get(product.brand) || 0;
      if (count < 1) {
        recommendations.push(product);
        brandCounts.set(product.brand, count + 1);
        if (recommendations.length >= RECOMMENDATIONS_COUNT) break;
      }
    }
    
    // Fallback: if not enough recommendations from distinct brands, fill with featured products
    if (recommendations.length < RECOMMENDATIONS_COUNT) {
      const featuredProducts = products
        .filter((p) => p.featured && p.slug !== currentSlug && !recommendations.includes(p));
      
      for (const product of featuredProducts) {
        const count = brandCounts.get(product.brand) || 0;
        if (count < 1) {
          recommendations.push(product);
          brandCounts.set(product.brand, count + 1);
          if (recommendations.length >= RECOMMENDATIONS_COUNT) break;
        }
      }
    }
    
    // If still not enough (fewer distinct brands than slots), return what we have
    // This is expected behavior - show fewer items rather than repeating brands
    return recommendations.slice(0, RECOMMENDATIONS_COUNT);
  } catch {
    // Fallback: featured products from distinct brands
    const featuredProducts = products.filter((p) => p.featured && p.slug !== currentSlug);
    const brandCounts = new Map<string, number>();
    const recommendations: typeof products = [];
    
    for (const product of featuredProducts) {
      const count = brandCounts.get(product.brand) || 0;
      if (count < 1) {
        recommendations.push(product);
        brandCounts.set(product.brand, count + 1);
        if (recommendations.length >= RECOMMENDATIONS_COUNT) break;
      }
    }
    return recommendations;
  }
}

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
  const relatedProducts = getRecommendations(p.slug);
  return (
    <>
      <Suspense fallback={<div className="wrap section product-page" />}>
        <ProductDetail product={p} siteUrl={siteUrl} />
      </Suspense>
      <div className="product-grid product-grid--recommendations">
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
