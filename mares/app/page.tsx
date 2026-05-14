import Link from "next/link";

import { Button } from "@/components/ui/button";
import { SectionLabel } from "@/components/shared/section-label";
import { BRAND } from "@/lib/constants/brand";

export default function Home() {
  return (
    <div className="container-page flex min-h-[calc(100dvh-200px)] flex-col items-start justify-center gap-10 pt-32 pb-24">
      <SectionLabel>Phase 1 · Foundation</SectionLabel>
      <div>
        <p className="text-script -rotate-3 text-7xl text-cream md:text-9xl">MARES</p>
        <p className="mt-3 max-w-xl font-display text-xl italic text-cream-dim md:text-3xl">
          {BRAND.tagline} {BRAND.hashtag}
        </p>
      </div>
      <p className="max-w-xl text-cream-dim leading-relaxed">
        Layout shell, brand tokeny, cart store a navigace jsou připravené. Další
        fáze postaví homepage (hero, manifest, motivy, předplatné, crowdfunding).
      </p>
      <div className="flex flex-wrap gap-3">
        <Button asChild size="lg">
          <Link href="/shop">Prozkoumat shop</Link>
        </Button>
        <Button asChild variant="secondary" size="lg">
          <Link href="/about">Příběh značky</Link>
        </Button>
      </div>
    </div>
  );
}
