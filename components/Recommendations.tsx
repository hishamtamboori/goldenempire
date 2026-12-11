"use client";

import { useEffect, useState } from "react";
import { ProductCard } from "./ProductCard";
import { getRecommendations } from "@/utils/recommendations";
import { products } from "@/data/products";
import type { Product } from "@/data/products";

const RECOMMENDATIONS_COUNT = 3;

function RecommendationSkeleton({ count }: { count: number }) {
  return (
    <div className="product-grid product-grid--recommendations" aria-hidden="true">
      {Array.from({ length: count }, (_, i) => (
        <div key={i} className="product-card skeleton">
          <div className="product-media">
            <div className="product-image skeleton" />
          </div>
          <p className="card-category">Loading...</p>
          <h3 className="skeleton">Loading...</h3>
          <p className="stone skeleton">Loading...</p>
          <p className="card-desc skeleton">Loading...</p>
        </div>
      ))}
    </div>
  );
}

export function Recommendations({ product, count }: { product: Product; count: number }) {
  const [recommendations, setRecommendations] = useState<Product[]>([]);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const script = document.getElementById("products-data") as HTMLScriptElement | null;
    let allProducts: Product[] = products;
    if (script) {
      try {
        allProducts = JSON.parse(script.textContent || "[]");
      } catch {
        // Fallback to imported products
      }
    }
    const recs = getRecommendations({
      count: count as 1 | 2 | 3,
      currentProduct: product,
      allProducts,
    });
    setRecommendations(recs);
  }, [product, count]);

  if (!mounted) {
    return <RecommendationSkeleton count={count} />;
  }

  return (
    <div className="product-grid product-grid--recommendations">
      {recommendations.map((other) => (
        <ProductCard product={other} key={other.slug} />
      ))}
    </div>
  );
}