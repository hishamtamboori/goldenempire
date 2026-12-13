import type { Product } from "@/data/products";

export interface RecommendationOptions {
  count: 1 | 2 | 3;
  currentProduct: Product;
  allProducts: Product[];
  historyKey?: string;
  maxHistory?: number;
  categoryBoost?: number;
}

const DEFAULT_HISTORY_KEY = "goldenempire_recommendation_history";
const DEFAULT_MAX_HISTORY = 12;
const DEFAULT_CATEGORY_BOOST = 10;

function getHistory(historyKey: string, maxHistory: number): string[] {
  if (typeof window === "undefined") return [];
  try {
    const stored = sessionStorage.getItem(historyKey);
    if (!stored) return [];
    const history = JSON.parse(stored);
    if (!Array.isArray(history)) return [];
    return history.slice(0, maxHistory);
  } catch {
    return [];
  }
}

function addToHistory(slug: string, historyKey: string, maxHistory: number): void {
  if (typeof window === "undefined") return;
  try {
    const history = getHistory(historyKey, maxHistory);
    const filtered = history.filter((id) => id !== slug);
    filtered.unshift(slug);
    const updated = filtered.slice(0, maxHistory);
    sessionStorage.setItem(historyKey, JSON.stringify(updated));
  } catch {
    // Ignore storage errors
  }
}

function fisherYatesShuffle<T>(array: T[]): T[] {
  const result = [...array];
  for (let i = result.length - 1; i > 0; i--) {
    const randomBytes = new Uint32Array(1);
    crypto.getRandomValues(randomBytes);
    const j = randomBytes[0] % (i + 1);
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}

function getSlugBase(slug: string): string {
  return slug.split("-").slice(0, -1).join("-");
}

export function getRecommendations(options: RecommendationOptions): Product[] {
  const {
    count,
    currentProduct,
    allProducts,
    historyKey = DEFAULT_HISTORY_KEY,
    maxHistory = DEFAULT_MAX_HISTORY,
    categoryBoost = DEFAULT_CATEGORY_BOOST,
  } = options;

  const history = getHistory(historyKey, maxHistory);
  const currentSlugBase = getSlugBase(currentProduct.slug);

  // Filter eligible products: exclude current product and variants of same product
  const eligibleProducts = allProducts.filter((p) => {
    if (p.slug === currentProduct.slug) return false;
    if (getSlugBase(p.slug) === currentSlugBase) return false;
    return true;
  });

  if (eligibleProducts.length === 0) return [];

  // Shuffle for randomization
  const shuffled = fisherYatesShuffle(eligibleProducts);

  // Score products
  const scoredProducts = shuffled.map((product) => {
    let score = 1; // Base score - every product has a chance

    // Reduce weight for recently shown products
    const historyIndex = history.indexOf(product.slug);
    if (historyIndex !== -1) {
      score *= 0.3; // Significant reduction for recently shown
      score *= Math.max(0.1, 1 - historyIndex * 0.1); // Further reduction based on recency
    }

    // Small category boost
    if (product.category === currentProduct.category) {
      score += categoryBoost;
    }

    // Featured products get slight boost
    if (product.featured) {
      score += 5;
    }

    return { product, score };
  });

  // Sort by score descending
  scoredProducts.sort((a, b) => b.score - a.score);

  // Apply brand diversity: max 1 per brand
  const brandCounts = new Map<string, number>();
  const recommendations: Product[] = [];

  // First pass: pick from different brands
  for (const { product } of scoredProducts) {
    const brandCount = brandCounts.get(product.brand) || 0;
    if (brandCount < 1) {
      recommendations.push(product);
      brandCounts.set(product.brand, brandCount + 1);
      if (recommendations.length >= count) break;
    }
  }

  // Backfill: if not enough distinct brands, fill remaining slots with best remaining products
  if (recommendations.length < count) {
    const usedSlugs = new Set(recommendations.map((p) => p.slug));
    for (const { product } of scoredProducts) {
      if (!usedSlugs.has(product.slug)) {
        recommendations.push(product);
        usedSlugs.add(product.slug);
        if (recommendations.length >= count) break;
      }
    }
  }

  // Add to history
  recommendations.forEach((p) => addToHistory(p.slug, historyKey, maxHistory));

  return recommendations;
}