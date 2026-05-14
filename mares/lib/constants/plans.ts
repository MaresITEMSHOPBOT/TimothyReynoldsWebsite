export type SubscriptionPlan = {
  slug: "monthly" | "seasonal" | "yearly";
  name: string;
  cadence: string;
  priceCzk: number;
  pricePerMonth: number;
  description: string;
  perks: string[];
  featured?: boolean;
  badge?: string;
};

export const SUBSCRIPTION_PLANS: SubscriptionPlan[] = [
  {
    slug: "monthly",
    name: "Měsíční",
    cadence: "990 Kč / měsíc",
    priceCzk: 990,
    pricePerMonth: 990,
    description: "Nejflexibilnější vstup. Můžeš zrušit kdykoliv.",
    perks: [
      "1 limitovaný kus měsíčně (mikina nebo tričko)",
      "Předkupní právo na nové dropy",
      "Členská cena na bazar",
      "Zrušení kdykoliv bez výpovědní doby",
    ],
  },
  {
    slug: "seasonal",
    name: "Sezónní",
    cadence: "2 700 Kč / 3 měsíce",
    priceCzk: 2700,
    pricePerMonth: 900,
    description: "Jedna sezóna, tři kurátorské kusy.",
    perks: [
      "3 sezónně vybrané kusy + nášivka navíc",
      "Doprava zdarma na všechny zásilky",
      "Sezónní zine v tištěné podobě",
      "Sleva 10 % na celý e-shop",
    ],
  },
  {
    slug: "yearly",
    name: "Roční",
    cadence: "9 900 Kč / rok",
    priceCzk: 9900,
    pricePerMonth: 825,
    description: "Celý rok s námi. Nejvýhodnější.",
    perks: [
      "12 kusů během 4 sezón (3 ks/sezóna)",
      "Reversibilní mikina v exkluzivní barvě navíc",
      "VIP přístup k pop-upům + workshopům",
      "Doprava zdarma + 15 % sleva na bazar",
      "Stromy navíc — 12 ks navíc na tvé jméno",
    ],
    featured: true,
    badge: "Nejoblíbenější",
  },
];
