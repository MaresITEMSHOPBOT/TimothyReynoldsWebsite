import type { Product } from "@/types/product";

export const PRODUCTS: Product[] = [
  {
    slug: "hoodie-slepa-socha",
    name: "Hoodie · Slepá socha",
    category: "mikiny",
    categoryLabel: "Mikiny",
    motif: "slepa-socha",
    price: 3800,
    sides: [
      { name: "Tmavá oceán", description: "Hluboká zeleno-modrá s motivem na zádech." },
      { name: "Písek", description: "Krémová s vyšitým logem na hrudi." },
    ],
    sizes: ["XS", "S", "M", "L", "XL"],
    description:
      `Reversibilní mikina z recyklované bavlny 400 g/m². Motiv „Slepá socha“ — život je plný protikladů. Stejná písmena, dvě cesty. LIE, LIVE, DIE, DIVE.`,
    shortDescription: "Reversibilní mikina, 400 g/m², dva looky v jednom.",
    materials: ["Recyklovaná bavlna 70 %", "Organická bavlna 30 %"],
    gsm: 400,
    madeIn: "Portugalsko",
    leadTime: "4–6 týdnů",
    images: [
      { src: "/products/hoodie-1-front.jpg", alt: "Hoodie Slepá socha — přední pohled" },
      { src: "/products/hoodie-1-back.jpg", alt: "Hoodie Slepá socha — zadní pohled" },
      { src: "/products/hoodie-1-detail.jpg", alt: "Hoodie Slepá socha — detail výšivky" },
      { src: "/products/hoodie-1-model.jpg", alt: "Hoodie Slepá socha — na modelu" },
    ],
    inStock: true,
    stockLevel: "low",
    limited: 100,
    badges: ["Drop 01", "Limitovaná edice"],
    related: ["hoodie-oci-zeny", "hoodie-srdce", "tricko-open-your-eyes"],
    care: [
      "Pereme naruby na 30 °C s podobnými barvami",
      "Bez chemického čištění",
      "Sušit ve stínu, neotírat",
      "Žehlit z rubové strany na nízkou teplotu",
    ],
    sustainability: [
      "Vyrobeno na objednávku — žádný odpad",
      "1 prodaná mikina = 1 zasazený strom",
      "Balení z recyklovaného papíru, bez plastu",
    ],
    reviews: [
      {
        id: "r1",
        author: "Tereza H.",
        rating: 5,
        date: "2026-04-12",
        body: "Konečně mikina, kterou si vážím. Bavlna je hutná, švy poctivé.",
        verified: true,
      },
      {
        id: "r2",
        author: "Matěj K.",
        rating: 5,
        date: "2026-04-03",
        body: "Reversibilní střih je geniální. Dva looky, jeden kus.",
        verified: true,
      },
    ],
  },
  {
    slug: "hoodie-oci-zeny",
    name: "Hoodie · Oči ženy",
    category: "mikiny",
    categoryLabel: "Mikiny",
    motif: "oci-zeny",
    price: 3800,
    sides: [
      { name: "Mech", description: "Zeleno-šedá s motivem očí na zadní straně." },
      { name: "Krémová", description: "Naopak — krémová s drobnou výšivkou." },
    ],
    sizes: ["XS", "S", "M", "L", "XL"],
    description:
      `Reversibilní mikina s motivem „Oči ženy“. HAVE LOVE / HAVE HATE — každý pohled je volba. Recyklovaná bavlna 400 g/m², doplněna o detail nášivky.`,
    shortDescription: "Have love. Have hate. Reversibilní mikina.",
    materials: ["Recyklovaná bavlna 70 %", "Organická bavlna 30 %"],
    gsm: 400,
    madeIn: "Portugalsko",
    leadTime: "4–6 týdnů",
    images: [
      { src: "/products/hoodie-2-front.jpg", alt: "Hoodie Oči ženy — přední pohled" },
      { src: "/products/hoodie-2-back.jpg", alt: "Hoodie Oči ženy — zadní pohled" },
      { src: "/products/hoodie-2-detail.jpg", alt: "Hoodie Oči ženy — detail" },
      { src: "/products/hoodie-2-model.jpg", alt: "Hoodie Oči ženy — na modelce" },
    ],
    inStock: true,
    stockLevel: "medium",
    limited: 100,
    badges: ["Drop 01", "Limitovaná edice"],
    related: ["hoodie-slepa-socha", "hoodie-srdce", "nasivka-heart"],
    care: [
      "Pereme naruby na 30 °C",
      "Bez chemického čištění",
      "Sušit ve stínu",
    ],
    sustainability: [
      "Made to order",
      "1 ks = 1 strom",
      "Balení bez plastu",
    ],
  },
  {
    slug: "hoodie-srdce",
    name: "Hoodie · Srdce",
    category: "mikiny",
    categoryLabel: "Mikiny",
    motif: "srdce",
    price: 3800,
    sides: [
      { name: "Tmavá oceán", description: "Anatomické srdce na hrudi." },
      { name: "Písek", description: "HEART · EARTH — slovní skládačka na zádech." },
    ],
    sizes: ["XS", "S", "M", "L", "XL"],
    description:
      `Reversibilní mikina s motivem „Srdce“. HEART, EARTH, TEAR, HEAT, ART, HER. Šest slov, stejná písmena. Stejné jádro.`,
    shortDescription: "Šest slov, stejná písmena. Stejné jádro.",
    materials: ["Recyklovaná bavlna 70 %", "Organická bavlna 30 %"],
    gsm: 400,
    madeIn: "Portugalsko",
    leadTime: "4–6 týdnů",
    images: [
      { src: "/products/hoodie-3-front.jpg", alt: "Hoodie Srdce — přední pohled" },
      { src: "/products/hoodie-3-back.jpg", alt: "Hoodie Srdce — zadní pohled" },
      { src: "/products/hoodie-3-detail.jpg", alt: "Hoodie Srdce — detail výšivky" },
      { src: "/products/hoodie-3-model.jpg", alt: "Hoodie Srdce — na modelu" },
    ],
    inStock: true,
    stockLevel: "high",
    limited: 100,
    badges: ["Drop 01"],
    related: ["hoodie-slepa-socha", "tricko-open-your-eyes", "nasivka-earth"],
  },
  {
    slug: "tricko-open-your-eyes",
    name: "Tričko · Open Your Eyes",
    category: "tricka",
    categoryLabel: "Trička",
    motif: "oci-zeny",
    price: 1190,
    sizes: ["XS", "S", "M", "L", "XL"],
    description:
      "Bavlněné tričko 220 g/m². Hashtag #OpenYourEyes ručně tištěný na hrudi. Klasický střih s lehce delším dolním lemem.",
    shortDescription: "Manifest na tričku. Tisk ručně.",
    materials: ["Organická bavlna 100 %"],
    gsm: 220,
    madeIn: "Portugalsko",
    leadTime: "2–3 týdny",
    images: [
      { src: "/products/tee-1-front.jpg", alt: "Tričko Open Your Eyes — přední" },
      { src: "/products/tee-1-back.jpg", alt: "Tričko Open Your Eyes — zadní" },
      { src: "/products/tee-1-detail.jpg", alt: "Tričko Open Your Eyes — detail tisku" },
    ],
    inStock: true,
    stockLevel: "high",
    badges: ["Drop 01"],
    related: ["hoodie-oci-zeny", "nasivka-heart"],
  },
  {
    slug: "nasivka-heart",
    name: "Nášivka · Heart",
    category: "nasivky",
    categoryLabel: "Nášivky",
    motif: "srdce",
    price: 290,
    sizes: ["S"],
    description:
      "Vyšívaná nášivka s anatomickým srdcem. Žehlitelná, 6 × 6 cm. Dej druhý život své staré bundě, batohu nebo kšiltovce.",
    shortDescription: "Anatomické srdce, žehlitelná, 6 × 6 cm.",
    materials: ["Bavlněné nitě", "Tavná podložka"],
    madeIn: "Česká republika",
    leadTime: "1 týden",
    images: [
      { src: "/products/patch-heart.jpg", alt: "Nášivka Heart" },
      { src: "/products/patch-heart-detail.jpg", alt: "Nášivka Heart — detail výšivky" },
    ],
    inStock: true,
    stockLevel: "high",
    badges: ["Novinka"],
    related: ["nasivka-earth", "hoodie-srdce"],
  },
  {
    slug: "nasivka-earth",
    name: "Nášivka · Earth",
    category: "nasivky",
    categoryLabel: "Nášivky",
    motif: "srdce",
    price: 290,
    sizes: ["S"],
    description:
      "Vyšívaná nášivka s motivem planety Země. Žehlitelná, 6 × 6 cm. Připomínka že HEART a EARTH mají stejná písmena.",
    shortDescription: "Earth jako protějšek Heart. 6 × 6 cm.",
    materials: ["Bavlněné nitě", "Tavná podložka"],
    madeIn: "Česká republika",
    leadTime: "1 týden",
    images: [
      { src: "/products/patch-earth.jpg", alt: "Nášivka Earth" },
      { src: "/products/patch-earth-detail.jpg", alt: "Nášivka Earth — detail výšivky" },
    ],
    inStock: true,
    stockLevel: "medium",
    badges: ["Novinka"],
    related: ["nasivka-heart", "hoodie-srdce"],
  },
];

export const PRODUCT_CATEGORIES = [
  { slug: "mikiny" as const, label: "Mikiny" },
  { slug: "tricka" as const, label: "Trička" },
  { slug: "nasivky" as const, label: "Nášivky" },
];

export function getProductBySlug(slug: string) {
  return PRODUCTS.find((p) => p.slug === slug);
}

export function getRelatedProducts(slug: string, limit = 3) {
  const product = getProductBySlug(slug);
  if (!product?.related) return PRODUCTS.filter((p) => p.slug !== slug).slice(0, limit);
  return product.related
    .map((s) => getProductBySlug(s))
    .filter((p): p is Product => Boolean(p))
    .slice(0, limit);
}

export function getProductsByMotif(motif: string) {
  return PRODUCTS.filter((p) => p.motif === motif);
}

export function getProductsByCategory(category: string) {
  return PRODUCTS.filter((p) => p.category === category);
}
