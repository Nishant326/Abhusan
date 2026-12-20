export interface CollectionItem {
  id: string;
  roman: string;
  title: string;
  subtitle: string;
  description: string;
  piecesCount: string;
  image: string;
  alt: string;
  accentOffset: string;
}

export interface JewelleryPiece {
  id: string;
  name: string;
  category: string;
  metal: string;
  carat: string;
  description: string;
  price: string;
  image: string;
  alt: string;
  edition?: string;
}

export interface CraftPillar {
  number: string;
  title: string;
  lead: string;
  detail: string;
  metric: string;
  metricLabel: string;
}

export interface GiftingCategory {
  id: string;
  title: string;
  eyebrow: string;
  description: string;
  image: string;
  alt: string;
}

export const FRAME_COUNT_TOTAL = 240;
export const SCRUB_START_FRAME = 55;
export const SCRUB_END_FRAME = 224;
export const HERO_FRAME_PATH = "/frames/ezgif-frame-180.jpg";
export const SILK_TEXTURE_PATH = "/frames/ezgif-frame-070.jpg";

export function getFrameUrl(frameNumber: number): string {
  const padded = String(Math.min(Math.max(frameNumber, 1), FRAME_COUNT_TOTAL)).padStart(3, "0");
  return `/frames/ezgif-frame-${padded}.jpg`;
}

export const NAV_LINKS = [
  { label: "Collections", href: "#collections" },
  { label: "Fine Jewellery", href: "#signature" },
  { label: "Our Story", href: "#craftsmanship" },
  { label: "Journal", href: "#campaign" },
] as const;

export const COLLECTIONS: CollectionItem[] = [
  {
    id: "eternal-rings",
    roman: "I",
    title: "The Eternal Rings",
    subtitle: "Vows Forged in Champagne Gold",
    description:
      "Architectural solitaires and whisper-thin pavé bands designed to catch every quiet angle of the light.",
    piecesCount: "18 Creations",
    image: "/images/collection-rings.jpg",
    alt: "Two sculptural 18k champagne gold diamond rings draped on warm ivory silk",
    accentOffset: "lg:mt-0",
  },
  {
    id: "celestial-necklaces",
    roman: "II",
    title: "Celestial Necklaces",
    subtitle: "Suspended Radiance",
    description:
      "Pear and marquise-cut diamonds articulated along liquid 18k gold chains that move like breath on silk.",
    piecesCount: "14 Creations",
    image: "/images/collection-necklaces.jpg",
    alt: "Layered 18k champagne gold and diamond necklace over ivory satin folds",
    accentOffset: "lg:mt-16",
  },
  {
    id: "signature-earrings",
    roman: "III",
    title: "Signature Earrings",
    subtitle: "Luminous Poise",
    description:
      "Balanced pear-drop silhouettes sculpted for effortless drape, framing the face with warm twilight fire.",
    piecesCount: "16 Creations",
    image: "/images/collection-earrings.jpg",
    alt: "Pear-cut diamond and champagne gold drop earrings suspended over ivory silk",
    accentOffset: "lg:mt-8",
  },
];

export const SIGNATURE_PIECES: JewelleryPiece[] = [
  {
    id: "lumiere-pear-pendant",
    name: "Lumière Pear Pendant",
    category: "Necklaces",
    metal: "18k Champagne Gold",
    carat: "2.40 ct Pear Solitaire",
    description:
      "Our maison signature halo pendant, hand-set with 28 micro-pavé brilliance diamonds on a silk-fine chain.",
    price: "$8,450",
    image: "/frames/ezgif-frame-180.jpg",
    alt: "Lumière pear-cut diamond halo pendant necklace resting on luminous champagne silk",
    edition: "Maison Icon",
  },
  {
    id: "soleil-oval-ring",
    name: "Soleil Oval Solitaire",
    category: "Rings",
    metal: "18k Champagne Gold",
    carat: "1.95 ct E-VVS1 Oval",
    description:
      "A floating cathedral mount that elevates an elongated oval diamond above a tapered satin-brushed shank.",
    price: "$9,800",
    image: "/images/piece-ring-solitaire.jpg",
    alt: "Soleil oval-cut diamond solitaire ring in 18k champagne gold on alabaster stone",
    edition: "Atelier Reserve",
  },
  {
    id: "etoile-drop-earrings",
    name: "Étoile Drop Earrings",
    category: "Earrings",
    metal: "18k Warm Gold",
    carat: "3.10 ctw Matched Pears",
    description:
      "Matched pear-cut drops framed in delicate knife-edge gold that catch candlelight with every turn.",
    price: "$6,900",
    image: "/images/piece-earrings-drop.jpg",
    alt: "Étoile pear-cut diamond halo drop earrings on warm travertine marble",
  },
  {
    id: "celeste-lariat",
    name: "Céleste Marquise Lariat",
    category: "Necklaces",
    metal: "18k Champagne Gold",
    carat: "1.45 ctw Marquise",
    description:
      "Fluid floating diamond stations cascading down a graceful collar drop, engineered for weightless movement.",
    price: "$5,650",
    image: "/images/piece-necklace-lariat.jpg",
    alt: "Céleste champagne gold lariat necklace with floating marquise diamonds on ivory linen",
  },
  {
    id: "aureole-hinged-cuff",
    name: "Auréole Diamond Cuff",
    category: "Bracelets",
    metal: "18k Sculpted Gold",
    carat: "2.80 ctw Pavé Line",
    description:
      "A contoured oval bangle wrapped in a seamless ribbon of calibrated diamonds with an invisible clasp.",
    price: "$11,200",
    image: "/images/piece-bracelet-cuff.jpg",
    alt: "Sculptural hinged champagne gold diamond cuff on warm travertine pedestal",
    edition: "Limited Series",
  },
  {
    id: "seraphina-eternity",
    name: "Seraphina Eternity Band",
    category: "Rings",
    metal: "18k Champagne Gold",
    carat: "3.60 ctw Emerald-Cut",
    description:
      "Step-cut architectural clarity forming an unbroken circle of mirror-like reflection around the hand.",
    price: "$7,400",
    image: "/images/piece-ring-eternity.jpg",
    alt: "Emerald-cut diamond eternity band in warm 18k gold on soft ivory stone",
  },
];

export const CRAFT_PILLARS: CraftPillar[] = [
  {
    number: "01",
    title: "Gold Alchemy",
    lead: "Hand-alloyed in our own signature champagne tone.",
    detail:
      "Neither stark yellow nor cold white, Aurelle 18k champagne gold blends warm rose softness with antique radiance to flatter every skin tone across decades.",
    metric: "18K",
    metricLabel: "Recycled Fine Gold",
  },
  {
    number: "02",
    title: "Diamond Selection",
    lead: "Less than one percent of rough crystals pass our loupe.",
    detail:
      "Each stone is individually curated for fire, symmetry, and optical harmony—matched by eye under natural north daylight before a sketch ever becomes metal.",
    metric: "0.8%",
    metricLabel: "Acceptance Rate",
  },
  {
    number: "03",
    title: "Artisanal Setting",
    lead: "Micro-pavé precision sculpted under 40× magnification.",
    detail:
      "Our master setters carve talons thinner than a silk thread, allowing light to enter every pavilion uninterrupted while keeping each creation heirloom-strong.",
    metric: "120+",
    metricLabel: "Hours Per High Piece",
  },
  {
    number: "04",
    title: "Timeless Philosophy",
    lead: "Designed not for a season, but for generations.",
    detail:
      "Every silhouette begins with classical proportion and quiet restraint—free from passing ornament so it becomes more personal with every passing year.",
    metric: "∞",
    metricLabel: "Heirloom Guarantee",
  },
];

export const GIFTING_CATEGORIES: GiftingCategory[] = [
  {
    id: "anniversary",
    title: "Anniversary",
    eyebrow: "Chapter of Devotion",
    description:
      "Eternal solitaires and luminous pavé bands presented in deep burgundy velvet with bespoke calligraphy.",
    image: "/images/gifting-anniversary.jpg",
    alt: "Champagne gold gift packaging with silk ribbon, ivory rose petal and ring box",
  },
  {
    id: "celebration",
    title: "Celebration",
    eyebrow: "Milestones Marked in Light",
    description:
      "Signature ivory and burgundy presentation coffrets wrapped in hand-pressed champagne satin ribbon.",
    image: "/images/collection-necklaces.jpg",
    alt: "Layered champagne gold and diamond necklace draped softly over luminous ivory silk",
  },
  {
    id: "timeless-gifts",
    title: "Timeless Gifts",
    eyebrow: "Keepsakes Beyond Seasons",
    description:
      "Curated icons chosen to be worn daily and passed forward, accompanied by a numbered atelier certificate.",
    image: "/images/gifting-box.jpg",
    alt: "Open deep burgundy velvet jewellery box tied with champagne gold ribbon glowing by candlelight",
  },
];

export const STORY_BEATS = [
  {
    roman: "I",
    eyebrow: "The Awakening",
    headline: "Born in quiet light.",
    body: "Before form, there is warmth—raw champagne silk and gold waiting to catch the first whisper of morning.",
  },
  {
    roman: "II",
    eyebrow: "The Alchemy",
    headline: "Shaped by patient hands.",
    body: "Facet by facet, a pear-cut solitaire emerges from shadow, calibrated to mirror stillness and movement alike.",
  },
  {
    roman: "III",
    eyebrow: "The Becoming",
    headline: "Cast in eternal brilliance.",
    body: "Twenty-eight halo diamonds ignite in golden unison—an heirloom sculpted to outlive every fleeting moment.",
  },
];
