"use client";
import { useState } from "react";
import { copy } from "@/data/content";
import type { Product, Variant } from "@/data/products";

interface ProductCardSwatchesProps {
  product: Product;
  onVariantSelect?: (variant: Variant, index: number) => void;
}

const METAL_COLOR_MAP: Record<string, string> = {
  "white gold": "#f0f0f0",
  "yellow gold": "#d9b76f",
  "rose gold": "#e8b4a0",
  "white": "#f0f0f0",
  "yellow": "#d9b76f",
  "rose": "#e8b4a0",
  "silver": "#f0f0f0",
};

function getMetalVariants(product: Product): Variant[] {
  const allVariants = product.variants || product.variantGroups?.flatMap((g) => g.variants) || [];
  return allVariants.filter((v) => v.metal && !v.stone);
}

function getMetalColor(label: string): string {
  const normalized = label.toLowerCase().trim();
  for (const [key, color] of Object.entries(METAL_COLOR_MAP)) {
    if (normalized.includes(key)) return color;
  }
  return "#cccccc";
}

function getShortLabel(label: string): string {
  const normalized = label.toLowerCase().trim();
  if (normalized.includes("white") || normalized.includes("silver")) return "White";
  if (normalized.includes("yellow")) return "Yellow";
  if (normalized.includes("rose")) return "Rose";
  return label;
}

export function ProductCardSwatches({ product, onVariantSelect }: ProductCardSwatchesProps) {
  const metalVariants = getMetalVariants(product);
  
  if (metalVariants.length <= 1) return null;

  const [activeIndex, setActiveIndex] = useState(0);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  
  const displayIndex = hoveredIndex !== null ? hoveredIndex : activeIndex;
  const activeVariant = metalVariants[displayIndex];

  const handleClick = (index: number) => {
    setActiveIndex(index);
    onVariantSelect?.(metalVariants[index], index);
  };

  return (
    <div className="product-swatches" role="group" aria-label="Metal color options">
      {metalVariants.map((variant, index) => {
        const isActive = index === displayIndex;
        const color = getMetalColor(variant.label);
        const shortLabel = getShortLabel(variant.label);
        
        return (
          <button
            key={variant.id}
            type="button"
            className={`product-swatch ${isActive ? "is-active" : ""}`}
            aria-label={`${shortLabel} gold`}
            aria-pressed={isActive}
            onMouseEnter={() => setHoveredIndex(index)}
            onMouseLeave={() => setHoveredIndex(null)}
            onClick={() => handleClick(index)}
            style={{ backgroundColor: color }}
          >
            <span className="product-swatch-tooltip">{shortLabel}</span>
          </button>
        );
      })}
    </div>
  );
}