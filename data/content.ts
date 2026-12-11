// Shared interface and editorial copy. Product-specific copy lives in products.ts.
export const DIAMOND_LABEL = "18K Pure Diamond";

export const copy = {
  brand: "Golden Empire",
  descriptor: "Fine Jewellery",
  handle: "@goldenempire.ae",
  nav: [
    { href: "/", label: "Home" },
    { href: "/collection", label: "Collection" },
    { href: "/custom-orders", label: "Custom Orders" },
    { href: "/about", label: "About" },
    { href: "/contact", label: "Contact" },
  ],
  a11y: {
    skip: "Skip to content",
    nav: "Main navigation",
    open: "Open menu",
    close: "Close menu",
    hero: "Featured collections",
    slide: "Show editorial slide",
    thumb: "View photograph",
    footer: "Footer navigation",
  },
  actions: {
    enquiry: "Enquire on WhatsApp",
    contact: "Get in Touch",
    explore: "View Collection",
    viewAll: "View All Pieces",
    story: "Our Story",
    custom: "Discover Bespoke",
    clear: "Clear filters",
    back: "Back to Collection",
    instagram: "Follow on Instagram",
    home: "Return Home",
    categoryEnquiry: "Enquire about this category",
    discover: "Discover",
    quickView: "Quick view",
    close: "Close",
  },
  messages: {
    general:
      "Hello Golden Empire, I’d love to find out more about your jewellery.",
    product: (name: string) =>
      `Hello Golden Empire, I'm interested in ${name}. Could you share the price and availability?`,
    custom:
      "Hello Golden Empire, I would like to enquire about creating a bespoke jewellery piece.",
    category: (brand: string, category: string) =>
      `Hello Golden Empire, I'm interested in ${brand} ${category}. Could you share the available pieces and prices?`,
    form: (name: string, piece: string, message: string) =>
      `Hello Golden Empire, my name is ${name}.${piece ? "\nPiece of interest: " + piece : ""}\n\n${message}`,
  },
  seo: {
    home: "Fine Gold Jewellery in the UAE",
    description:
      "Discover Golden Empire’s edit of fine gold jewellery in the UAE, from delicate everyday pieces to bespoke bridal heirlooms. Enquire directly on WhatsApp.",
  },
  hero: [
    {
      title: "Timeless Gold,",
      accent: "Modern Heirlooms.",
      text: "Discover finely crafted jewellery for the moments you treasure and the stories you carry.",
    },
    {
      title: "Everyday Gold,",
      accent: "Quiet Brilliance.",
      text: "Explore sculptural silhouettes and delicate details, chosen to become part of your everyday.",
    },
    {
      title: "A Golden Touch,",
      accent: "Entirely Yours.",
      text: "From a first sketch to a lasting keepsake, create something personal with our bespoke service.",
    },
  ],
  showcase: { label: "Rings in focus" },
  featured: {
    eyebrow: "Handpicked for you",
    title: "The Signature Edit",
    description: "A considered selection of our most distinctive pieces.",
  },
  categories: { eyebrow: "Explore the collection", title: "Shop by Brand" },
  brands: {
    eyebrow: "Shop by brand",
    categories: "Shop by category",
    enquire: "Enquire",
    empty: "New pieces are arriving. Enquire to hear about this category first.",
  },
  story: {
    eyebrow: "The house of Golden Empire",
    title: "A love of gold, down to the last detail.",
    text: "Rooted in the UAE, Golden Empire brings a contemporary eye to the enduring language of gold. Our collections honour the intimate connection between a piece and the person who wears it.",
  },
  trust: {
    eyebrow: "Our commitments",
    title: "The Golden Empire Promise",
    items: [
      [
        "Authentic gold",
        "Explore gold purity and piece details with our team.",
      ],
      [
        "Certified quality",
        "Ask us for the certification specific to your selection.",
      ],
      [
        "Handcrafted designs",
        "Discover the considered details behind each design.",
      ],
      ["UAE-based service", "Personal guidance from a team close to home."],
      ["Custom orders", "Shape a piece around your own story."],
    ],
  },
  voices: {
    eyebrow: "Client stories",
    title: "In Your Words",
    empty: "Every piece has a story. We would love to hear how you wear yours.",
    share: "Share your story",
    message:
      "Hello Golden Empire, I would like to share my experience with your jewellery.",
    entries: [] as { quote: string; attribution: string }[],
  },
  instagram: {
    eyebrow: "From our world",
    title: "Golden Empire on Instagram",
    text: "Follow our latest pieces and atelier details.",
  },
  closing: {
    eyebrow: "Personal jewellery service",
    title: "Find a piece that feels like you.",
    text: "Speak with our team for details, availability and personal guidance.",
  },
  collection: {
    eyebrow: "The Golden Empire collection",
    title: "The Collection",
    description:
      "Explore fine jewellery for celebrations, keepsakes and the everyday.",
    search: "Search pieces",
    placeholder: "Search by name or detail",
    all: "All pieces",
    brand: "Filter by brand",
    allBrands: "All brands",
    category: "Filter by category",
    purity: "All purities",
    occasion: "All occasions",
    empty: "No pieces match your selection.",
    emptyCategory: "No pieces in this category yet.",
    hint: "Try another search or clear your filters.",
    count: (n: number) => n + (n === 1 ? " piece" : " pieces"),
  },
  product: {
    details: "Piece Details",
    brand: "Brand",
    purity: "Gold purity",
    weight: "Weight range",
    stones: "Stone details",
    finish: "Finish",
    category: "Category",
    weightFallback: "Confirm with our team",
    related: "You May Also Like",
    gallery: "Product gallery",
    detail: "Detail crop",
    metal: (purity: string) => purity + " Gold",
    carat: (purity: string) => purity.replace("K", " carat"),
  },
  custom: {
    eyebrow: "The bespoke atelier",
    title: "Jewellery, Made Personal.",
    description:
      "A family motif, a meaningful date or a silhouette you have always imagined. Bring us your idea and we will explore its possibilities together. Our bespoke service transforms your vision into a one-of-a-kind heirloom, guiding you through every stage from initial sketch to final polish.",
    process: "The Bespoke Process",
    steps: [
      [
        "Begin with an idea",
        "Share your inspiration, occasion and preferred style with our team on WhatsApp.",
      ],
      [
        "Refine the design",
        "Explore proportions, gold purity, stones and finishes. We discuss feasibility and timing with you.",
      ],
      [
        "Approve the details",
        "Review the proposed design and quotation. Crafting begins once you confirm the details.",
      ],
      [
        "Meet your piece",
        "We share the finishing details and arrange the handover of your personal commission.",
      ],
    ],
    highlights: [
      "Personal consultation to understand your vision",
      "Choice of 18K Gold, white or rose gold",
      "Hand-selected natural diamonds and gemstones",
      "Design sketches and approval before crafting",
      "Engraving and personalisation options",
      "Resizing and aftercare support",
      "Discreet, insured delivery",
    ],
    placeholders: {
      timeline: "[X weeks]",
      priceRange: "[Price on request]",
      certification: "[Certification details available on request]",
    },
  },
  about: {
    eyebrow: "Our story",
    title: "The House of Golden Empire",
    description:
      "Fine jewellery has a life beyond the occasion it marks. We bring that idea to our work in the UAE, choosing designs that feel as natural today as they will years from now.",
    craft: "A considered approach to craft",
    body: "We look at how a chain falls, how a clasp feels and the way a polished surface catches the light. Those quiet decisions give each piece its character.",
    values: "Clarity at every step",
    valueText:
      "Our team can walk you through the purity, finish, stone details and care of a piece before you choose it. We welcome questions about documentation and bespoke possibilities.",
    heritage: {
      title: "Heritage & Story",
      text: "Founded in 2026 in the UAE, Golden Empire was born from a passion for exceptional jewellery that transcends trends. Our story is one of dedication to the timeless art of goldsmithing, blending traditional techniques with contemporary design to create pieces that become cherished heirlooms."
    },
    craftsmanship: {
      title: "Craftsmanship & Quality",
      text: "Every piece is meticulously crafted in 18K gold, set with certified diamonds and hand-selected gemstones. Our artisans combine generations of goldsmithing expertise with modern precision, ensuring each piece meets the highest standards of quality and durability."
    },
    designPhilosophy: {
      title: "Design Philosophy",
      text: "We believe jewellery should be both beautiful and meaningful. Our designs draw inspiration from the rich cultural heritage of the UAE and the timeless elegance of gold, creating pieces that are at once contemporary and enduring — designed to be worn, loved, and passed down through generations."
    },
    customerService: {
      title: "Commitment to You",
      text: "Our relationship with you extends far beyond the purchase. From personal consultations to lifetime care services, we are dedicated to ensuring your experience with Golden Empire is as exceptional as the jewellery itself."
    },
    invitation: {
      title: "Visit Us",
      text: "We invite you to explore our collections online or visit our UAE showroom for a personal consultation. Let us help you find the piece that tells your story."
    }
  },
  contact: {
    eyebrow: "At your service",
    title: "Get in Touch",
    description:
      "Whether a piece caught your eye or you have a design in mind, our team is here to help.",
    chat: "WhatsApp",
    social: "Instagram",
    email: "Email",
    phone: "Phone",
    emailFallback: "Request our email on WhatsApp",
    emailMessage: "Hello Golden Empire, how can I contact you by email?",
    location: "Location",
    country: "United Arab Emirates",
    hours: "Working hours",
    hoursFallback: "Enquire for current availability",
    map: "Golden Empire service area in the United Arab Emirates",
    form: "Send an Enquiry",
    intro: "Your details open in WhatsApp, ready for you to review and send.",
    name: "Your name",
    piece: "Piece of interest (optional)",
    message: "Your message",
    namePlaceholder: "Full name",
    piecePlaceholder: "A piece or collection",
    messagePlaceholder: "How can we help?",
    error: "Please enter your name and message.",
  },
  footer: {
    text: "Fine jewellery, thoughtfully chosen in the United Arab Emirates.",
    links: "Explore",
    social: "Connect",
    rights: "All rights reserved.",
  },
  missing: {
    title: "Piece not found",
    body: "This page may have moved. Explore the collection to discover our current edit.",
  },
};

export const brands = [
  "Graff",
  "Van Cleef & Arpels",
  "Messika",
  "Cartier",
  "Bvlgari",
] as const;
export const categories = [
  "Rings",
  "Necklaces",
  "Earrings",
  "Bracelets",
] as const;
export const occasions = ["Bridal", "Daily wear", "Gifting"] as const;
export const purities = ["18K", "21K", "22K", "24K"] as const;

export function brandSlug(brand: string) {
  return brand
    .toLowerCase()
    .replace(/&/g, "and")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}
export function brandBySlug(slug: string) {
  return brands.find((brand) => brandSlug(brand) === slug);
}
