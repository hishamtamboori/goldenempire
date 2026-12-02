import { brands, categories, occasions, purities } from "./content";

export type Photo = {
  src: string;
  alt: string;
  position?: string;
  zoom?: number;
};
export type Product = {
  slug: string;
  name: string;
  brand: (typeof brands)[number];
  category: (typeof categories)[number];
  purity: (typeof purities)[number];
  occasion: (typeof occasions)[number];
  summary: string;
  description: string;
  weight?: string;
  stones: string;
  finish: string;
  images: Photo[];
  featured?: boolean;
};

// Illustrative catalogue. Replace stock photos and confirm specifications before launch.
const photo = (file: string, alt: string, position = "center"): Photo => ({
  src: "/images/" + file + ".webp",
  alt,
  position,
});
function gallery(image: Photo, zoom = 1.55): Photo[] {
  return [image, { ...image, zoom }];
}
export const editorial = {
  hero: photo(
    "hero",
    "A fine gold chain with an envelope pendant against a black collar",
    "60% 69%",
  ),
  story: photo(
    "story",
    "A model wearing a sculptural ginkgo necklace and a matching ring",
    "center 45%",
  ),
  bridal: photo(
    "bridal",
    "A bride in profile wearing traditional gold jewellery",
    "center 40%",
  ),
};
export const products: Product[] = [
  {
    slug: "celeste-pendant",
    name: "Celeste Pendant",
    brand: "Graff",
    category: "Pendants",
    purity: "18K",
    occasion: "Gifting",
    featured: true,
    summary: "A geometric teal pendant on a delicate chain.",
    description:
      "A vivid teal centre gives this pared-back silhouette a quiet intensity. Fine lines and an open setting let the colour take centre stage.",
    stones: "Faceted teal centre",
    finish: "Polished",
    images: gallery(
      photo(
        "emerald-pendant",
        "Geometric teal pendant resting on a sunlit surface",
      ),
    ),
  },
  {
    slug: "lumiere-halo-ring",
    name: "Lumière Halo Ring",
    brand: "Cartier",
    category: "Rings",
    purity: "18K",
    occasion: "Bridal",
    featured: true,
    summary: "A luminous halo with a slender, pavé-set band.",
    description:
      "A circle of light frames the raised centre stone. The delicate band carries the sparkle around the finger for an elegant profile from every angle.",
    stones: "Clear centre and halo stones",
    finish: "High polish",
    images: gallery(
      photo(
        "halo-ring",
        "A round halo ring sparkling against a charcoal background",
      ),
    ),
  },
  {
    slug: "sola-sculpted-hoops",
    name: "Sola Sculpted Hoops",
    brand: "Van Cleef & Arpels",
    category: "Earrings",
    purity: "21K",
    occasion: "Daily wear",
    featured: true,
    summary: "Softly sculpted hoops with a rich golden finish.",
    description:
      "Rounded folds catch the light across a beautifully compact hoop. Their warm sculptural form feels equally at home with a crisp shirt or an evening dress.",
    stones: "Unadorned gold",
    finish: "Polished contours",
    images: gallery(
      photo(
        "hoop-earrings",
        "Golden sculptural hoop earrings on stone in angled light",
      ),
    ),
  },
  {
    slug: "rosette-bracelet",
    name: "Rosette Bracelet",
    brand: "Messika",
    category: "Bracelets",
    purity: "22K",
    occasion: "Gifting",
    featured: true,
    summary: "Openwork motifs with a soft floral rhythm.",
    description:
      "Fine openwork gives this bracelet a sense of lightness. A repeating floral motif follows the wrist in a gentle arc.",
    stones: "Decorative openwork",
    finish: "Polished",
    images: gallery(
      photo(
        "rosette-bracelet",
        "An intricate golden openwork bracelet on a blush surface",
      ),
    ),
  },
  {
    slug: "noor-bangles",
    name: "Noor Heritage Bangles",
    brand: "Bvlgari",
    category: "Bangles",
    purity: "22K",
    occasion: "Bridal",
    summary: "A stack of gold bangles with intricate relief.",
    description:
      "A rich patterned surface gives these bangles their distinctive character. Wear a single piece for a considered accent or together for a ceremonial finish.",
    stones: "Unadorned gold",
    finish: "Textured relief",
    images: gallery(
      photo(
        "heritage-bangles",
        "Ornately patterned gold bangles resting on black velvet",
      ),
    ),
  },
  {
    slug: "marina-pearl-strand",
    name: "Marina Pearl Strand",
    brand: "Cartier",
    category: "Necklaces",
    purity: "18K",
    occasion: "Gifting",
    summary: "A classic strand with a soft pearlescent glow.",
    description:
      "A graduated rhythm of luminous pearls brings the focus to the neckline. Enquire about length, fastening and matching pieces.",
    stones: "Pearls",
    finish: "Lustrous",
    images: gallery(
      photo(
        "pearl-necklace",
        "A lustrous pearl necklace displayed in a jewellery box",
      ),
    ),
  },
  {
    slug: "luna-layering-set",
    name: "Luna Layering Set",
    brand: "Messika",
    category: "Sets",
    purity: "18K",
    occasion: "Daily wear",
    summary: "A crescent and a teal accent, layered together.",
    description:
      "Complementary chains frame a sculptural crescent and a touch of colour. Each length brings a different line to the neckline.",
    stones: "Teal accent",
    finish: "Polished",
    images: gallery(
      photo(
        "layered-set",
        "Layered chains with a golden crescent and teal pendant",
      ),
    ),
  },
  {
    slug: "mehr-bridal-nath",
    name: "Mehr Bridal Nath",
    brand: "Van Cleef & Arpels",
    category: "Bridal",
    purity: "22K",
    occasion: "Bridal",
    summary: "A traditional gold nath with a delicate draped chain.",
    description:
      "A refined bridal silhouette that traces the profile with a graceful sweep of gold. Speak with our team about the details for your ceremony.",
    stones: "Decorative accents",
    finish: "Traditional detailing",
    images: gallery(editorial.bridal),
  },
];
export const heroPhotos = [
  editorial.hero,
  products[2].images[0],
  editorial.bridal,
];
export const instagramPhotos = [
  editorial.story,
  products[2].images[0],
  editorial.hero,
  products[4].images[0],
  products[0].images[0],
];
