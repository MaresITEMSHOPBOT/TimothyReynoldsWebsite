# MARES — produkční e-shop

Udržitelná česká streetwear značka. Reversibilní mikiny z recyklované bavlny.
Stack: **Next.js 16 App Router · TypeScript · Tailwind v4 · Framer Motion · Zustand · Radix UI**.

## Vývoj

```bash
pnpm install
cp .env.example .env.local   # doplň reálné klíče
pnpm dev                     # http://localhost:3000
```

Skripty:

| Skript | Co dělá |
| --- | --- |
| `pnpm dev` | Dev server |
| `pnpm build` | Produkční build |
| `pnpm start` | Spuštění prod buildu |
| `pnpm lint` | ESLint check |

## Struktura

```
app/                       — App Router (layout, segmenty, API routes)
components/
  ui/                      — Brand-styled primitivy (Button, Input, Sheet…)
  layout/                  — Nav, Footer, CartDrawer
  shared/                  — Loader, StarsBg, NoiseOverlay, Reveal, MarqueeStrip…
  product/                 — ProductCard, Gallery, AddToCart…
  sections/                — Hero, Manifest, Motifs, Subscription, Crowdfunding…
lib/
  constants/               — products, motifs, plans, nav, faq, brand
  stores/                  — Zustand cart store (persist do localStorage)
  hooks/                   — use-reduced-motion, use-cart…
  utils.ts, format.ts
types/                     — product, cart, order
public/                    — Statická data (loga, motivy)
```

## Brand tokeny

Centralizované v `app/globals.css` přes Tailwind v4 `@theme`:

- **Pozadí:** `bg`, `bg-soft`, `bg-card`, `bg-elev`
- **Zelené:** `green-deep`, `green`, `green-light`
- **Crémové:** `cream`, `cream-dim`
- **Akcent:** `coral`
- **Linky:** `line`, `line-strong`
- **Fonty:** `font-script` (Caveat), `font-display` (Fraunces), `font-sans` (DM Sans)

## Integrace

Všechno je připraveno jako stub. Vyplň `.env.local` a doplň reálnou implementaci:

- **Platby:** Stripe (one-time + subscription) — `app/api/checkout/route.ts`, `app/api/webhook/stripe/route.ts`
- **Email:** Resend — `app/api/newsletter/route.ts`
- **Auth:** Supabase Auth (magic link + Google)
- **Doprava CZ:** Packeta widget pro výdejní místa
- **CMS:** Sanity (volitelně) — pro produkty, journal a FAQ
- **Analytics:** Plausible (privacy-friendly)

## Deploy

Optimalizováno pro **Vercel**. Doménu `mares.cz` nastav v dashboardu a doplň
ENV proměnné.

## Stav vývoje

- [x] Phase 1 — Foundation (layout shell, brand tokeny, cart store, navigace)
- [ ] Phase 2 — Homepage (Hero, Manifest, Motifs, M.A.R.E.S, Subscription, Crowdfunding)
- [ ] Phase 3 — Shop + Product detail
- [ ] Phase 4 — Cart page + Checkout
- [ ] Phase 5 — Předplatné, Motivy, About, Journal, Bazar, Account, API integrations
