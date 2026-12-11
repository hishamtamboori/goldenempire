"use client";
import Link from "next/link";
import { useState } from "react";
import type { Product, Photo, Variant } from "@/data/products";
import { getImageProps } from "next/image";
import { copy, DIAMOND_LABEL } from "@/data/content";
import { Enquire } from "./Shared";
import { Icon } from "./Icon";
import { QuickView } from "./QuickView";
import { ProductCardSwatches } from "./ProductCardSwatches";
export function Photograph({
  photo,
  sizes,
  eager = false,
}: {
  photo: Photo;
  sizes: string;
  eager?: boolean;
}) {
  // Emit responsive Next.js image URLs without hydrating a component for each thumbnail.
  const { props } = getImageProps({
    src: photo.src,
    alt: photo.alt,
    fill: true,
    sizes,
    loading: eager ? "eager" : "lazy",
    style: {
      objectFit: photo.fit ?? "contain",
      objectPosition: photo.position,
      ...(photo.zoom ? { transform: `scale(${photo.zoom})` } : {}),
    },
  });
  return <img {...props} />;
}
export function Stone({ children }: { children: React.ReactNode }) {
  const display = String(children)
    // Normalize: ensure we don't have "18K Pure Diamond" already in the data
    .replace(/\b18K\s+Pure\s+Diamond\b/g, "Diamond")
    .replace(/\bWhite Diamond\b/g, DIAMOND_LABEL)
    .replace(/\bDiamond\b/g, DIAMOND_LABEL);
  return (
    <p className="stone">
      <Icon name="diamond" size={14} />
      <span>{display}</span>
    </p>
  );
}
export function ProductCard({ product }: { product: Product }) {
  const href = `/collection/${product.slug}`;
  const [selectedImage, setSelectedImage] = useState(product.images[0]);
  const [selectedVariant, setSelectedVariant] = useState<Variant | null>(null);

  const handleVariantSelect = (variant: Variant) => {
    setSelectedVariant(variant);
    setSelectedImage(variant.images[0] || product.images[0]);
  };

  const allVariants = (product.variants || product.variantGroups?.flatMap((g) => g.variants) || []);

  return (
    <article className="product-card">
      <div className="product-media">
        {/* Duplicates the title link below, so keyboard users skip it. */}
        <Link
          prefetch={false}
          href={href}
          className="product-link"
          tabIndex={-1}
        >
          <div className="product-image skeleton">
            <Photograph
              photo={selectedImage}
              sizes="(max-width: 599px) 94vw, (max-width: 999px) 46vw, (max-width: 1279px) 31vw, 23vw"
            />
            <span className="sweep" />
          </div>
        </Link>
        <span className="purity-tag" title={copy.product.carat(product.purity)}>
          {copy.product.metal(product.purity)}
        </span>
        <div className="card-actions">
          <Link
            prefetch={false}
            href={href}
            className="btn"
            aria-label={`${copy.actions.discover} ${product.name}`}
          >
            {copy.actions.discover}
          </Link>
          <QuickView product={product} />
        </div>
      </div>
      <Link prefetch={false} href={href} className="product-link">
        <p className="card-category">{product.brand}</p>
        <h3>{product.name}</h3>
      </Link>
      <Stone>{product.stones}</Stone>
      <p className="card-desc">{product.summary}</p>
      {allVariants.length > 1 && (
        <ProductCardSwatches 
          product={product} 
          onVariantSelect={handleVariantSelect} 
        />
      )}
      <Enquire
        className="card-enquire"
        message={copy.messages.product(product.name)}
      />
    </article>
  );
}
