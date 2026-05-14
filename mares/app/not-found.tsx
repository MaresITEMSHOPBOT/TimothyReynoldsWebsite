import Link from "next/link";

import { Button } from "@/components/ui/button";
import { SectionLabel } from "@/components/shared/section-label";

export default function NotFound() {
  return (
    <div className="container-page flex min-h-[80dvh] flex-col items-start justify-center gap-8 pt-32 pb-24">
      <SectionLabel>404 · Stránka nenalezena</SectionLabel>
      <p className="text-script -rotate-3 text-7xl text-cream md:text-8xl">
        Slepá ulička.
      </p>
      <p className="max-w-md font-display text-2xl italic text-cream md:text-3xl">
        Otevři oči — tahle stránka tu není.
      </p>
      <p className="max-w-lg text-cream-dim">
        Možná jsme ji přesunuli, nebo nikdy neexistovala. Zkus se vrátit domů
        nebo prozkoumat aktuální drop.
      </p>
      <div className="flex flex-wrap gap-3">
        <Button asChild size="lg">
          <Link href="/">Domů</Link>
        </Button>
        <Button asChild variant="secondary" size="lg">
          <Link href="/shop">Shop</Link>
        </Button>
      </div>
    </div>
  );
}
