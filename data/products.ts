import { brands, categories, occasions, purities } from "./content";

export type Photo = {
  src: string;
  alt: string;
  position?: string;
  zoom?: number;
  fit?: "cover"; // editorial photography only; product shots are contained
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

// House catalogue: names, stones, metal and descriptions are as supplied.
const photo = (file: string, alt: string, position = "center"): Photo => ({
  src: "/images/" + file + ".webp",
  alt,
  position,
});
const cover = (...args: Parameters<typeof photo>): Photo => ({
  ...photo(...args),
  fit: "cover",
});
function gallery(image: Photo, zoom = 1.55): Photo[] {
  return [image, { ...image, zoom }];
}
export const editorial = {
  hero: cover(
    "hero",
    "A fine gold chain with an envelope pendant against a black collar",
    "60% 69%",
  ),
  story: cover(
    "story",
    "A model wearing a sculptural ginkgo necklace and a matching ring",
    "center 45%",
  ),
  bridal: cover(
    "bridal",
    "A bride in profile wearing traditional gold jewellery",
    "center 40%",
  ),
};
export const products: Product[] = [
  {
    slug: "small-move-romane-pendant-necklace",
    name: "Small Move Romane Pendant Necklace",
    brand: "Messika",
    category: "Necklaces",
    purity: "18K",
    occasion: "Gifting",
    featured: true,
    summary: "A diamond pendant with a moving stone at its centre.",
    description:
      "Crafted in 18K yellow gold, this Move Romane necklace features a brilliant-cut diamond pendant with three bezel-set diamonds, including a signature moving diamond at the centre.",
    stones: "Diamond",
    finish: "Yellow gold",
    images: gallery(photo("messika-necklace", "Messika Small Move Romane diamond pendant necklace in 18K yellow gold")),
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
    images: [
      photo("halo-ring", "A round halo ring sparkling against a charcoal background"),
      photo("halo-ring-studio", "A halo ring with a split pavé band on an ivory backdrop"),
    ],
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
    slug: "medium-move-noa-engraved-bangle",
    name: "Medium Move Noa Engraved Bangle",
    brand: "Messika",
    category: "Bangles",
    purity: "18K",
    occasion: "Daily wear",
    featured: true,
    summary: "An engraved bangle with three moving diamonds.",
    description:
      "Crafted in 18K rose gold with an engraved finish, this Move Noa bangle features three signature moving brilliant-cut diamonds.",
    stones: "Diamond",
    finish: "Rose gold, engraved",
    images: gallery(photo("messika-bracelet", "Messika Medium Move Noa engraved bangle in 18K rose gold with three moving diamonds")),
  },
  {
    slug: "bvlgari-bvlgari-bracelet",
    name: "Bvlgari Bvlgari Bracelet",
    brand: "Bvlgari",
    category: "Bracelets",
    purity: "18K",
    occasion: "Gifting",
    summary: "Black onyx discs inspired by Roman coins.",
    description:
      "Inspired by ancient Roman coins, the Bvlgari Bvlgari bracelet combines 18K yellow gold with elegant black onyx details, creating a timeless blend of heritage and contemporary style.",
    stones: "Onyx",
    finish: "Yellow gold",
    images: gallery(photo("bvlgari-bracelet", "Bvlgari Bvlgari bracelet in 18K yellow gold with black onyx discs")),
  },
  {
    slug: "follow-me-diamond-lariat-necklace",
    name: "Follow Me Diamond Lariat Necklace",
    brand: "Graff",
    category: "Necklaces",
    purity: "18K",
    occasion: "Gifting",
    summary: "An arrowhead loop flowing into a double strand.",
    description:
      "The Follow Me lariat necklace features an elegant arrowhead loop flowing into a double strand, crafted in yellow gold and adorned with pavé diamonds for a graceful, elongated finish.",
    stones: "White Diamond",
    finish: "Yellow gold",
    images: gallery(photo("graff-necklace", "Graff Follow Me diamond lariat necklace in 18K yellow gold")),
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
  {
    slug: "graff-signature-four-row-ring",
    name: "Laurence Graff Signature Four-Row Layered Diamond Ring",
    brand: "Graff",
    category: "Rings",
    purity: "18K",
    occasion: "Gifting",
    featured: true,
    summary: "Three angular facets set with pavé round diamonds.",
    description:
      "Made from beautiful rose gold, this Laurence Graff Signature ring reflects the collection's distinctive angular design. Its elegant structure features three striking facets embellished with pavé-set round diamonds, bringing together exceptional craftsmanship and timeless elegance.",
    stones: "White Diamond",
    finish: "Rose gold",
    images: gallery(photo("graff-ring", "Laurence Graff Signature four-row layered ring in 18K gold with pavé white diamonds")),
  },
  {
    slug: "tildas-bow-diamond-bracelet",
    name: "Tilda's Bow Diamond Link Bracelet",
    brand: "Graff",
    category: "Bracelets",
    purity: "18K",
    occasion: "Gifting",
    summary: "Flowing bow loops joined by pavé-set oval links.",
    description:
      "Offering a modern take on the collection, this bracelet showcases the distinctive flowing loops of Tilda's Bow, seamlessly connected through a series of oval links. Each link is intricately embellished with pavé-set diamonds by Graff's skilled artisans, creating a harmonious blend of contemporary design and refined craftsmanship.",
    stones: "White Diamond",
    finish: "18K gold",
    images: gallery(photo("graff-bracelet", "Graff Tilda's Bow link bracelet in 18K gold with pavé white diamonds")),
  },
  {
    slug: "tildas-bow-diamond-earrings",
    name: "Tilda's Bow Diamond Link Earrings",
    brand: "Graff",
    category: "Earrings",
    purity: "18K",
    occasion: "Gifting",
    summary: "Swirling bows with round and baguette diamonds.",
    description:
      "A contemporary take on the collection, these earrings combine Tilda's Bow's signature swirling lines with round pavé diamonds and oval loops adorned with custom-cut baguette diamonds.",
    stones: "White Diamond",
    finish: "18K gold",
    images: gallery(photo("graff-earring", "Graff Tilda's Bow drop earrings in 18K gold with round and baguette diamonds")),
  },
  {
    slug: "vintage-alhambra-necklace",
    name: "Vintage Alhambra Necklace, 10 Motifs",
    brand: "Van Cleef & Arpels",
    category: "Necklaces",
    purity: "18K",
    occasion: "Gifting",
    featured: true,
    summary: "Ten onyx motifs framed in double-beaded gold.",
    description:
      "The Vintage Alhambra® necklace pairs luminous 18K yellow gold with rich onyx. Its 10 motifs feature the Maison's signature double-beaded borders, enhancing the contrast between the stone and precious metal.",
    stones: "Onyx",
    finish: "Yellow gold",
    images: gallery(photo("vancleef-necklace", "Van Cleef & Arpels Vintage Alhambra necklace in 18K yellow gold with ten onyx motifs")),
  },
  {
    slug: "sweet-hearts-ring",
    name: "Sweet Hearts Ring",
    brand: "Van Cleef & Arpels",
    category: "Rings",
    purity: "18K",
    occasion: "Gifting",
    summary: "Mother-of-pearl hearts around a single diamond.",
    description:
      "The Sweet Hearts collection celebrates love through delicate heart-shaped designs in yellow or rose gold, paired with white mother-of-pearl or carnelian. This ring features 18K yellow gold, white mother-of-pearl, and a sparkling diamond.",
    stones: "Mother-of-pearl, Diamond",
    finish: "Yellow gold",
    images: gallery(photo("vancleef-ring", "Van Cleef & Arpels Sweet Hearts ring in 18K yellow gold with mother-of-pearl hearts and a diamond")),
  },
  {
    slug: "pave-move-classique-ring",
    name: "Pavé Move Classique Ring, Small Model",
    brand: "Messika",
    category: "Rings",
    purity: "18K",
    occasion: "Daily wear",
    summary: "Three moving diamonds in a pavé-set frame.",
    description:
      "The Move Classique pavé ring is crafted in 18K rose gold, featuring a brilliant-cut diamond-set motif with three signature moving diamonds at its centre.",
    stones: "Diamond",
    finish: "Rose gold",
    images: gallery(photo("messika-ring", "Messika Move Classique pavé ring in 18K rose gold with three moving diamonds")),
  },
  {
    slug: "move-uno-drop-earrings",
    name: "Move Uno Drop Earrings",
    brand: "Messika",
    category: "Earrings",
    purity: "18K",
    occasion: "Daily wear",
    summary: "Diamond-set drops, each with a moving diamond.",
    description:
      "Crafted in 18K yellow gold, these Move Uno drop earrings feature brilliant-cut diamond-set motifs, each centred with a signature moving diamond.",
    stones: "Diamond",
    finish: "Yellow gold",
    images: gallery(photo("messika-earring", "Messika Move Uno drop earrings in 18K yellow gold with brilliant-cut diamonds")),
  },
  {
    slug: "vendome-louis-cartier-wedding-band",
    name: "Vendôme Louis Cartier Wedding Band",
    brand: "Cartier",
    category: "Rings",
    purity: "18K",
    occasion: "Bridal",
    summary: "A refined band lined with brilliant-cut diamonds.",
    description:
      "The Vendôme Louis Cartier wedding band showcases a refined design in rose, white, or yellow gold, beautifully adorned with brilliant-cut diamonds for a timeless, elegant finish.",
    stones: "Diamond",
    finish: "Rose, white or yellow gold",
    images: gallery(photo("cartier-ring", "Cartier Vendôme Louis Cartier wedding band in 18K gold with brilliant-cut diamonds")),
  },
  {
    slug: "love-unlimited-bracelet",
    name: "LOVE Unlimited Bracelet",
    brand: "Cartier",
    category: "Bracelets",
    purity: "18K",
    occasion: "Gifting",
    featured: true,
    summary: "A flexible bracelet accented with brilliant-cut diamonds.",
    description:
      "The LOVE Unlimited bracelet features a flexible design in yellow or white gold, beautifully accented with brilliant-cut diamonds for a sophisticated, timeless look.",
    stones: "Diamond",
    finish: "Yellow or white gold",
    images: gallery(photo("cartier-bracelet", "Cartier LOVE Unlimited bracelet in 18K gold with brilliant-cut diamonds")),
  },
  {
    slug: "destinee-sleeper-earrings",
    name: "Cartier Destinée Sleeper Earrings",
    brand: "Cartier",
    category: "Earrings",
    purity: "18K",
    occasion: "Bridal",
    summary: "Brilliant-cut diamonds within a pavé halo.",
    description:
      "The Cartier Destinée sleeper earrings feature brilliant-cut centre diamonds surrounded by a sparkling pavé diamond halo, set in rose gold with elegant curves that symbolise everlasting love.",
    stones: "Diamond",
    finish: "Rose gold",
    images: gallery(photo("cartier-earrings", "Cartier Destinée sleeper earrings in 18K rose gold with diamonds in a pavé halo")),
  },
  {
    slug: "divas-dream-earrings",
    name: "Divas' Dream Earrings",
    brand: "Bvlgari",
    category: "Earrings",
    purity: "18K",
    occasion: "Gifting",
    featured: true,
    summary: "Fan-shaped mother-of-pearl, inspired by Rome.",
    description:
      "Inspired by Rome's timeless beauty, the Divas' Dream earrings feature elegant fan-shaped designs in 18K yellow gold, adorned with luminous mother-of-pearl and sparkling diamonds.",
    stones: "Mother-of-pearl, Diamond",
    finish: "Yellow gold",
    images: gallery(photo("bvlgari-earrings", "Bvlgari Divas' Dream earrings in 18K yellow gold with mother-of-pearl fans and diamonds")),
  },
  {
    slug: "fiorever-ring",
    name: "Fiorever Ring",
    brand: "Bvlgari",
    category: "Rings",
    purity: "18K",
    occasion: "Gifting",
    summary: "Rubellite petals around a brilliant-cut diamond.",
    description:
      "Inspired by the Roman four-petal flower, the Fiorever ring features 18K rose gold, a brilliant-cut diamond, vibrant rubellite petals, and sparkling pavé diamonds, symbolising happiness and joy.",
    stones: "Pink Rubellite, Diamond",
    finish: "Rose gold",
    images: gallery(photo("bvlgari-ring", "Bvlgari Fiorever ring in 18K rose gold with pink rubellite petals and pavé diamonds")),
  },
  {
    slug: "fiorever-necklace",
    name: "Fiorever Necklace",
    brand: "Bvlgari",
    category: "Necklaces",
    purity: "18K",
    occasion: "Gifting",
    summary: "A four-petal diamond flower on a fine chain.",
    description:
      "Inspired by the Roman four-petal flower, the Fiorever necklace symbolises everlasting happiness and joy. Crafted in 18K rose gold, it features a central brilliant-cut diamond surrounded by a sparkling pavé diamond floral design.",
    stones: "Diamond",
    finish: "Rose gold",
    images: gallery(photo("bvlgari-necklace", "Bvlgari Fiorever necklace in 18K rose gold with a diamond four-petal flower")),
  },
];
export const productBySlug = (slug: string) =>
  products.find((p) => p.slug === slug)!;
const shot = (slug: string) => productBySlug(slug).images[0];
export const heroPhotos = [
  editorial.hero,
  products[2].images[0],
  editorial.bridal,
];
export const instagramPhotos = [
  editorial.story,
  products[2].images[0],
  editorial.hero,
  shot("medium-move-noa-engraved-bangle"),
  shot("small-move-romane-pendant-necklace"),
];
