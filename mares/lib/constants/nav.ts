export type NavItem = { label: string; href: string };

export const NAV_LINKS: readonly NavItem[] = [
  { label: "Shop", href: "/shop" },
  { label: "Motivy", href: "/motivy" },
  { label: "Předplatné", href: "/predplatne" },
  { label: "Bazar", href: "/bazar" },
  { label: "Příběh", href: "/about" },
  { label: "Journal", href: "/journal" },
] as const;

export const FOOTER_LINKS = {
  shop: [
    { label: "Všechny produkty", href: "/shop" },
    { label: "Mikiny", href: "/shop?kategorie=mikiny" },
    { label: "Trička", href: "/shop?kategorie=tricka" },
    { label: "Nášivky", href: "/shop?kategorie=nasivky" },
    { label: "Bazar", href: "/bazar" },
  ],
  brand: [
    { label: "O nás", href: "/about" },
    { label: "Manifest", href: "/about#manifest" },
    { label: "Tři motivy", href: "/motivy" },
    { label: "Crowdfunding", href: "/#crowdfunding" },
    { label: "Journal", href: "/journal" },
  ],
  help: [
    { label: "Doručení", href: "/help/doruceni" },
    { label: "Vrácení", href: "/help/vraceni" },
    { label: "Tabulka velikostí", href: "/help/velikosti" },
    { label: "Péče o produkt", href: "/help/pece" },
    { label: "Kontakt", href: "/help/kontakt" },
  ],
  legal: [
    { label: "Obchodní podmínky", href: "/legal/podminky" },
    { label: "Zásady ochrany osobních údajů", href: "/legal/soukromi" },
    { label: "Cookies", href: "/legal/cookies" },
  ],
} as const;
