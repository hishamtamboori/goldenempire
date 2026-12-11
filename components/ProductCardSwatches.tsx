"use client";
import { useState } from "react";
import { copy } from "@/data/content";
import type { Product, Variant } from "@/data/products";

interface ProductCardSwatchesProps {
  product: Product;
  onVariantSelect?: (variant: Variant, index: number) => void;
}

const VARIANT_COLOR_MAP: Record<string, string> = {
  "white gold": "#f0f0f0",
  "yellow gold": "#d9b76f",
  "rose gold": "#e8b4a0",
  "white": "#f0f0f0",
  "yellow": "#d9b76f",
  "rose": "#e8b4a0",
  "silver": "#f0f0f0",
  "gold": "#d9b76f",
  "18k gold": "#d9b76f",
  "blue agate": "#4a90d9",
  "malachite": "#0b6e3f",
  "tiger eye": "#4a3728",
  "onyx": "#000000",
  "mother-of-pearl": "#f5f0e8",
  "carnelian": "#c41e3a",
  "ruby": "#c41e3a",
  "lapis lazuli": "#4a90d9",
  "agate": "#4a3728",
  "pink": "#e8a0c0",
  "sapphire": "#e8a0c0",
};

// Map variant label to color keywords found in image filenames
function getVariantColorKeywords(label: string, stone?: string): string[] {
  const normalized = label.toLowerCase().trim();
  const stoneNormalized = stone?.toLowerCase().trim() || "";
  const keywords: string[] = [];
  
  // Metal keywords
  if (normalized.includes("rose")) keywords.push("rose");
  if (normalized.includes("yellow") || (normalized.includes("gold") && !normalized.includes("rose"))) keywords.push("gold");
  if (normalized.includes("white") || normalized.includes("silver")) keywords.push("silver", "white");
  
  // Stone keywords from label
  if (normalized.includes("tiger")) keywords.push("brown");
  if (normalized.includes("carnelian")) keywords.push("red", "brown", "ring2");
  if (normalized.includes("mother") || normalized.includes("pearl")) keywords.push("white");
  if (normalized.includes("malachite") || normalized.includes("jade")) keywords.push("green");
  if (normalized.includes("blue") || normalized.includes("agate") || normalized.includes("lapis")) keywords.push("blue");
  if (normalized.includes("onyx") || normalized.includes("black")) keywords.push("black");
  if (normalized.includes("ruby") || normalized.includes("rubellite")) keywords.push("red");
  if (normalized.includes("yellow diamond")) keywords.push("yellow");
  if (normalized.includes("pink")) keywords.push("pink");
  if (normalized.includes("sapphire")) keywords.push("pink");
  
  // Stone keywords from stone property (for Butterfly Necklace etc.)
  if (stoneNormalized) {
    if (stoneNormalized.includes("mother") || stoneNormalized.includes("pearl")) keywords.push("white");
    if (stoneNormalized.includes("sapphire")) keywords.push("pink");
    if (stoneNormalized.includes("carnelian")) keywords.push("red", "brown", "ring2");
    if (stoneNormalized.includes("onyx")) keywords.push("black");
    if (stoneNormalized.includes("tiger")) keywords.push("brown");
    if (stoneNormalized.includes("malachite")) keywords.push("green");
    if (stoneNormalized.includes("lapis")) keywords.push("blue");
    if (stoneNormalized.includes("agate")) keywords.push("blue");
    if (stoneNormalized.includes("ruby")) keywords.push("red");
  }
  
  return keywords;
}

// Check if a variant has matching images by looking at image filenames
function variantHasMatchingImages(variant: Variant): boolean {
  if (!variant.images || variant.images.length === 0) return false;
  
  const keywords = getVariantColorKeywords(variant.label, variant.stone);
  if (keywords.length === 0) return true;
  
  for (const img of variant.images) {
    const src = img.src.toLowerCase();
    for (const keyword of keywords) {
      if (src.includes(keyword)) return true;
    }
  }
  
  return false;
}

function getAllVariants(product: Product): Variant[] {
  const allVariants = product.variants || product.variantGroups?.flatMap((g) => g.variants) || [];
  return allVariants;
}

function getVariantColor(label: string): string {
  const normalized = label.toLowerCase().trim();
  for (const [key, color] of Object.entries(VARIANT_COLOR_MAP)) {
    if (normalized.includes(key)) return color;
  }
  return "#cccccc";
}

function getShortLabel(label: string): string {
  const normalized = label.toLowerCase().trim();
  if (normalized.includes("white") || normalized.includes("silver")) return "White";
  if (normalized.includes("gold") && !normalized.includes("rose")) return "Gold";
  if (normalized.includes("rose")) return "Rose";
  if (normalized.includes("blue") || normalized.includes("lapis")) return "Blue";
  if (normalized.includes("malachite") || normalized.includes("jade")) return "Green";
  if (normalized.includes("tiger") || normalized.includes("onyx") || normalized.includes("carnelian") || normalized.includes("agate")) return "Brown";
  if (normalized.includes("mother") || normalized.includes("pearl")) return "White";
  if (normalized.includes("ruby") || normalized.includes("rubellite")) return "Red";
  return label;
}

export function ProductCardSwatches({ product, onVariantSelect }: ProductCardSwatchesProps) {
  const allVariants = getAllVariants(product);
  
  if (allVariants.length <= 1) return null;

  const [activeIndex, setActiveIndex] = useState(0);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  
  const displayIndex = hoveredIndex !== null ? hoveredIndex : activeIndex;
  const activeVariant = allVariants[displayIndex];

  const handleClick = (index: number) => {
    setActiveIndex(index);
    onVariantSelect?.(allVariants[index], index);
  };

  return (
    <div className="product-swatches" role="group" aria-label="Color options">
      {allVariants.map((variant, index) => {
        const isActive = index === displayIndex;
        const color = getVariantColor(variant.label);
        const shortLabel = getShortLabel(variant.label);
        const hasMatchingImages = variantHasMatchingImages(variant);
        
        return (
          <button
            key={variant.id}
            type="button"
            className={`product-swatch ${isActive ? "is-active" : ""} ${!hasMatchingImages ? "no-image" : ""}`}
            aria-label={shortLabel}
            aria-pressed={isActive}
            onMouseEnter={() => setHoveredIndex(index)}
            onMouseLeave={() => setHoveredIndex(null)}
            onClick={() => handleClick(index)}
            style={{ backgroundColor: color }}
            disabled={!hasMatchingImages}
            title={!hasMatchingImages ? `No image available for ${variant.label}` : undefined}
          >
            <span className="product-swatch-tooltip">{shortLabel}</span>
          </button>
        );
      })}
    </div>
  );
}