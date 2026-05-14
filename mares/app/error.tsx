"use client";

import { useEffect } from "react";
import Link from "next/link";

import { Button } from "@/components/ui/button";
import { SectionLabel } from "@/components/shared/section-label";

export default function ErrorBoundary({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("Route error:", error);
  }, [error]);

  return (
    <div className="container-page flex min-h-[80dvh] flex-col items-start justify-center gap-8 pt-32 pb-24">
      <SectionLabel>500 · Něco se pokazilo</SectionLabel>
      <p className="text-script -rotate-3 text-6xl text-cream md:text-7xl">
        Vzala nás vlna.
      </p>
      <p className="max-w-lg font-display text-xl italic text-cream md:text-2xl">
        Někde uvnitř se rozbilo víc, než mělo. Zkus to znovu — nebo nás napiš.
      </p>
      {error.digest && (
        <p className="text-xs uppercase tracking-[0.22em] text-cream-dim">
          ID chyby · <span className="text-cream">{error.digest}</span>
        </p>
      )}
      <div className="flex flex-wrap gap-3">
        <Button onClick={reset} size="lg">
          Zkusit znovu
        </Button>
        <Button asChild variant="secondary" size="lg">
          <Link href="/">Domů</Link>
        </Button>
      </div>
    </div>
  );
}
