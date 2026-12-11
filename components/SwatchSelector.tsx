"use client";
import { useState, useEffect, useCallback } from "react";
import { useSearchParams, useRouter, usePathname } from "next/navigation";
import type { Variant } from "@/data/products";
import { copy } from "@/data/content";

interface SwatchSelectorProps {
  productSlug: string;
  variants: Variant[];
  variantGroups?: { type: "metal" | "stone"; variants: Variant[] }[];
  onChange?: (variant: Variant) => void;
  initialVariantId?: string;
}

const SWATCH_ICON_MAP: Record<string, string> = {
  "white-gold": "/images/color icon/white.jpg",
  "yellow-gold": "/images/color icon/gold.jpg",
  "rose-gold": "/images/color icon/rose gold.avif",
  "white gold": "/images/color icon/white.jpg",
  "yellow gold": "/images/color icon/gold.jpg",
  "rose gold": "/images/color icon/rose gold.avif",
  "18k gold": "/images/color icon/gold.jpg",
  "18k gold,": "/images/color icon/gold.jpg",
  "gold": "/images/color icon/gold.jpg",
  "silver": "/images/color icon/Silver.avif",
  "carnelian": "/images/color icon/red.jpg",
  "ruby": "/images/color icon/red.jpg",
  "mother-of-pearl": "/images/color icon/white.jpg",
  "malachite": "/images/color icon/green.avif",
  "tiger eye": "/images/color icon/brown.jpg",
  "onyx": "/images/color icon/black.jpg",
  "blue agate": "/images/color icon/blue.webp",
  "jade": "/images/color icon/green.avif",
  "yellow diamond": "/images/color icon/yellow.jpg",
  "pink rubellite": "/images/color icon/red.jpg",
  "lapis lazuli": "/images/color icon/blue.webp",
  "agate": "/images/color icon/brown.jpg",
  "white": "/images/color icon/white.jpg",
  "pink": "/images/color icon/pink.jpg",
  "sapphire": "/images/color icon/pink.jpg",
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
  if (keywords.length === 0) return true; // No specific color keywords, assume it matches
  
  // Check if any image filename contains the color keywords
  for (const img of variant.images) {
    const src = img.src.toLowerCase();
    for (const keyword of keywords) {
      if (src.includes(keyword)) return true;
    }
  }
  
  return false;
}

function getSwatchIconSrc(label: string): string | null {
  const normalized = label.toLowerCase().trim();
  for (const [key, src] of Object.entries(SWATCH_ICON_MAP)) {
    if (normalized.includes(key)) return src;
  }
  return null;
}

function getSwatchColor(label: string): string {
  const normalized = label.toLowerCase().trim();
  if (normalized.includes("rose")) return "#e8b4a0";
  if (normalized.includes("gold") && !normalized.includes("rose")) return "#d9b76f";
  if (normalized.includes("white") || normalized.includes("silver")) return "#f0f0f0";
  if (normalized.includes("carnelian") || normalized.includes("ruby") || normalized.includes("rubellite")) return "#c41e3a";
  if (normalized.includes("malachite") || normalized.includes("jade")) return "#0b6e3f";
  if (normalized.includes("tiger")) return "#4a3728";
  if (normalized.includes("onyx")) return "#000000";
  if (normalized.includes("agate")) return "#4a3728";
  if (normalized.includes("mother-of-pearl") || normalized.includes("pearl")) return "#f5f0e8";
  if (normalized.includes("blue agate") || normalized.includes("lapis")) return "#4a90d9";
  if (normalized.includes("yellow diamond")) return "#f9e79f";
  if (normalized === "pink" || normalized.includes("sapphire")) return "#e8a0c0";
  return "#cccccc";
}

export function SwatchSelector({
  productSlug,
  variants,
  variantGroups,
  onChange,
  initialVariantId,
}: SwatchSelectorProps) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const urlVariantId = searchParams.get("variant");
  const defaultVariantId = initialVariantId || variants[0]?.id || variants[0]?.label || "";
  const activeVariantId = urlVariantId || defaultVariantId;

  const [activeVariant, setActiveVariant] = useState<Variant>(
    variants.find((v) => v.id === activeVariantId || v.label === activeVariantId) || variants[0]
  );

  useEffect(() => {
    const variant = variants.find((v) => v.id === activeVariantId || v.label === activeVariantId);
    if (variant) setActiveVariant(variant);
  }, [activeVariantId, variants]);

  const handleVariantChange = useCallback(
    (variant: Variant) => {
      setActiveVariant(variant);
      const url = new URL(window.location.href);
      url.searchParams.set("variant", variant.id);
      router.push(url.toString(), { scroll: false });
      onChange?.(variant);
    },
    [router, onChange]
  );

  const renderSwatchRow = (groupVariants: Variant[], groupType: string) => (
    <div className="swatch-row" role="group" aria-label={`${groupType} options`}>
      {groupVariants.map((variant) => {
        const isActive = activeVariant.id === variant.id || activeVariant.label === variant.label;
        const hasMatchingImages = variantHasMatchingImages(variant);
        const iconSrc = getSwatchIconSrc(variant.label);
        const fallbackColor = getSwatchColor(variant.label);

        if (!hasMatchingImages) {
          console.warn(`[SwatchSelector] Variant "${variant.label}" has no matching images for color keywords`);
        }

        return (
          <button
            key={variant.id}
            type="button"
            className={`swatch ${isActive ? "is-active" : ""} ${!hasMatchingImages ? "no-image" : ""}`}
            aria-label={variant.label}
            aria-pressed={isActive}
            onClick={() => handleVariantChange(variant)}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                handleVariantChange(variant);
              }
            }}
            disabled={!hasMatchingImages}
            title={!hasMatchingImages ? `No image available for ${variant.label}` : undefined}
          >
            {iconSrc ? (
              <img
                src={iconSrc}
                alt=""
                className="swatch-icon"
                width={32}
                height={32}
                loading="lazy"
              />
            ) : (
              <span className="swatch-color" style={{ backgroundColor: fallbackColor }} />
            )}
            <span className="swatch-tooltip">{variant.label}</span>
          </button>
        );
      })}
    </div>
  );

  // Filter out variants without matching images
  const filteredVariants = variants.filter(v => variantHasMatchingImages(v));
  const filteredGroups = variantGroups?.map(g => ({
    ...g,
    variants: g.variants.filter(v => variantHasMatchingImages(v))
  })).filter(g => g.variants.length > 0);

  if (filteredVariants.length <= 1 && (!filteredGroups || filteredGroups.length === 0)) return null;

  const groupsToRender = filteredGroups?.length
    ? filteredGroups
    : [{ type: "metal" as const, variants: filteredVariants }];

  return (
    <div className="swatch-selector">
      {groupsToRender.map((group, idx) => (
        <div key={idx} className="swatch-group">
          <span className="swatch-group-label">
            {group.type === "metal" ? "Metal" : "Stone"}
          </span>
          {renderSwatchRow(group.variants, group.type)}
        </div>
      ))}
    </div>
  );
}

export function getActiveVariant(product: { variants?: Variant[]; variantGroups?: { type: "metal" | "stone"; variants: Variant[] }[] }, variantId?: string) {
  const allVariants = product.variants || product.variantGroups?.flatMap((g) => g.variants) || [];
  if (variantId) {
    return allVariants.find((v) => v.id === variantId || v.label === variantId) || allVariants[0];
  }
  return allVariants[0];
}