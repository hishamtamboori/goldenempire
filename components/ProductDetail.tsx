"use client";
import { useState, useEffect, useCallback } from "react";
import { useSearchParams, useRouter, usePathname } from "next/navigation";
import Link from "next/link";
import { Gallery } from "./Gallery";
import { Enquire, Eyebrow } from "./Shared";
import { ProductCard, Stone } from "./ProductCard";
import { SwatchSelector, getActiveVariant } from "./SwatchSelector";
import { copy, DIAMOND_LABEL } from "@/data/content";
import type { Product, Variant } from "@/data/products";

const VIEWED_PRODUCTS_KEY = "goldenempire_viewed_products";
const MAX_VIEWED_PRODUCTS = 20;

function addToViewedProducts(slug: string) {
  if (typeof window === "undefined") return;
  try {
    const stored = localStorage.getItem("goldenempire_viewed_products");
    const viewed = stored ? JSON.parse(stored) : [];
    // Remove if already exists
    const filtered = viewed.filter((s: string) => s !== slug);
    // Add to front
    filtered.unshift(slug);
    // Limit to max
    const updated = filtered.slice(0, MAX_VIEWED_PRODUCTS);
    localStorage.setItem(VIEWED_PRODUCTS_KEY, JSON.stringify(updated));
  } catch {
    // Ignore localStorage errors
  }
}

interface ProductDetailProps {
  product: Product;
  siteUrl: string;
}

export function ProductDetail({ product, siteUrl }: ProductDetailProps) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const allVariants = product.variants || product.variantGroups?.flatMap((g) => g.variants) || [];
  const hasVariants = allVariants.length > 1 || (product.variantGroups && product.variantGroups.length > 0);

  const urlVariantId = searchParams.get("variant");
  const initialVariant = getActiveVariant(product, urlVariantId || undefined);
  const [activeVariant, setActiveVariant] = useState<Variant | null>(initialVariant);
  const [displayImages, setDisplayImages] = useState(product.images);
  const [displayDescription, setDisplayDescription] = useState(product.description);
  const [displayStones, setDisplayStones] = useState(product.stones);
  const [displayFinish, setDisplayFinish] = useState(product.finish);
  const [displayWeight, setDisplayWeight] = useState(product.weight);

  // Filter variantGroups to only include groups with matching images
  const variantGroups = product.variantGroups?.map(g => ({
    ...g,
    variants: g.variants.filter(v => v.images && v.images.length > 0)
  })).filter(g => g.variants.length > 0);

  const formatStones = (stones: string) =>
    stones
      // Normalize: ensure we don't have "18K Pure Diamond" already in the data
      .replace(/\b18K\s+Pure\s+Diamond\b/g, "Diamond")
      .replace(/\bWhite Diamond\b/g, DIAMOND_LABEL)
      .replace(/\bDiamond\b/g, DIAMOND_LABEL);

  useEffect(() => {
    if (activeVariant) {
      setDisplayImages(activeVariant.images.length > 0 ? activeVariant.images : product.images);
      setDisplayDescription(activeVariant.description || product.description);
      setDisplayStones(activeVariant.stones || product.stones);
      setDisplayFinish(activeVariant.finish || product.finish);
      setDisplayWeight(activeVariant.weight || product.weight);
    } else {
      setDisplayImages(product.images);
      setDisplayDescription(product.description);
      setDisplayStones(product.stones);
      setDisplayFinish(product.finish);
      setDisplayWeight(product.weight);
    }
  }, [activeVariant, product]);

  // Track viewed product for recommendations
  useEffect(() => {
    addToViewedProducts(product.slug);
  }, [product.slug]);

  const handleVariantChange = useCallback(
    (variant: Variant) => {
      setActiveVariant(variant);
      const url = new URL(window.location.href);
      url.searchParams.set("variant", variant.id);
      router.push(url.toString(), { scroll: false });
    },
    [router]
  );

  const labels = copy.product;
  const specs = [
    [labels.brand, product.brand],
    [labels.category, product.category],
    [
      labels.purity,
      <abbr key="metal" title={labels.carat(product.purity)}>
        {labels.metal(product.purity)}
      </abbr>,
    ],
    [labels.weight, displayWeight || labels.weightFallback],
    [labels.stones, formatStones(displayStones)],
    [labels.finish, displayFinish],
  ];

  return (
    <div className="wrap section product-page">
      <Link prefetch={false} href="/collection" className="text-link">
        {copy.actions.back}
      </Link>
      <div className="detail-layout">
        <Gallery photos={displayImages} />
        <div className="detail-copy">
          <Eyebrow>{product.brand}</Eyebrow>
          <h1>{product.name}</h1>
          <Stone>{formatStones(displayStones)}</Stone>
          <p>{displayDescription}</p>
          {hasVariants && (
            <SwatchSelector
              productSlug={product.slug}
              variants={allVariants}
              variantGroups={variantGroups}
              onChange={handleVariantChange}
              initialVariantId={activeVariant?.id}
            />
          )}
          <Enquire message={copy.messages.product(product.name)} />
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
    </div>
  );
}