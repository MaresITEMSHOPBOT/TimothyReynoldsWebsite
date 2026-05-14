export const BRAND = {
  name: "MARES",
  tagline: "Jsme to co nosíme.",
  hashtag: "#OpenYourEyes",
  founder: "Adam Mareš",
  url: "https://mares.cz",
  email: "ahoj@mares.cz",
  freeShippingThresholdCzk: 2500,
  city: "Praha",
  country: "Česká republika",
  acronym: [
    { letter: "M", word: "Materials", text: "Recyklované a organické materiály jako základ." },
    { letter: "A", word: "Adaptability", text: "Reversibilní střih — dva looky, jeden kus." },
    { letter: "R", word: "Recycling", text: "Druhý život pro každý kousek (Bazar)." },
    { letter: "E", word: "Environment", text: "Made to order, bez plastového balení." },
    { letter: "S", word: "Sustainability", text: "1 ks = 1 zasazený strom." },
  ],
  manifesto: `To, co nosíme, nejen vyjadřuje naši osobnost, ale také to, jak se chováme k naší planetě.

Mares není další oblečení. Je to volba. Recyklovaná bavlna, balení bez plastů, výroba až po objednávce. Část každého prodeje sázíme do stromů a do mladých českých designérů.`,
  marqueeItems: [
    "Recyklovaná bavlna 400gsm",
    "Made in Portugal",
    "Bez plastového balení",
    "1 ks = 1 strom",
    "Made to order",
  ],
  socials: {
    instagram: "https://instagram.com/mares.cz",
    tiktok: "https://tiktok.com/@mares.cz",
    pinterest: "https://pinterest.com/mares_cz",
  },
  crowdfunding: {
    platform: "Hithit",
    url: "https://hithit.com/cs/project/mares",
    goalCzk: 480000,
    raisedCzk: 312500,
    backers: 184,
    daysLeft: 27,
  },
} as const;
