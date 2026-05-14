"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Menu, ShoppingBag, User, X } from "lucide-react";

import { NAV_LINKS } from "@/lib/constants/nav";
import { useCartStore, selectItemCount } from "@/lib/stores/cart";
import { cn } from "@/lib/utils";

export function Nav() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const itemCount = useCartStore(selectItemCount);
  const hasHydrated = useCartStore((s) => s.hasHydrated);
  const openCart = useCartStore((s) => s.open);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  return (
    <>
      <nav
        aria-label="Hlavní navigace"
        className="fixed inset-x-0 top-0 z-[100] grid grid-cols-[1fr_auto_1fr] items-center border-b border-line bg-bg/70 px-5 py-4 backdrop-blur-xl md:px-8"
      >
        <Link
          href="/"
          aria-label="MARES — domů"
          className="text-script -rotate-3 text-3xl text-cream transition-colors hover:text-green-light justify-self-start"
        >
          MARES
        </Link>

        <ul className="hidden items-center gap-8 lg:flex">
          {NAV_LINKS.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                className="text-[0.74rem] uppercase tracking-[0.22em] text-cream transition-colors hover:text-green-light"
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>

        <div className="flex items-center justify-self-end gap-2 md:gap-3">
          <Link
            href="/account"
            aria-label="Můj účet"
            className="hidden h-10 w-10 items-center justify-center rounded-full text-cream-dim transition-colors hover:text-cream md:inline-flex"
          >
            <User className="h-4 w-4" aria-hidden="true" />
          </Link>
          <button
            type="button"
            onClick={openCart}
            className="inline-flex items-center gap-2 rounded-full border border-cream bg-transparent px-4 py-2 text-[0.7rem] uppercase tracking-[0.22em] text-cream transition-all hover:bg-cream hover:text-bg cursor-pointer"
            aria-label={`Otevřít košík${hasHydrated && itemCount > 0 ? ` (${itemCount} ks)` : ""}`}
          >
            <ShoppingBag className="h-3.5 w-3.5" aria-hidden="true" />
            <span className="hidden sm:inline">Košík</span>
            {hasHydrated && itemCount > 0 && (
              <span className="inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-coral px-1.5 text-[0.65rem] font-medium text-bg">
                {itemCount}
              </span>
            )}
          </button>
          <button
            type="button"
            onClick={() => setMobileOpen(true)}
            aria-label="Otevřít menu"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full text-cream-dim transition-colors hover:text-cream lg:hidden cursor-pointer"
          >
            <Menu className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>
      </nav>

      {mobileOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Mobilní menu"
          className="fixed inset-0 z-[300] flex flex-col bg-bg/95 backdrop-blur-xl"
        >
          <div className="flex items-center justify-between border-b border-line px-5 py-4">
            <Link
              href="/"
              onClick={() => setMobileOpen(false)}
              className="text-script -rotate-3 text-3xl text-cream"
            >
              MARES
            </Link>
            <button
              type="button"
              aria-label="Zavřít menu"
              onClick={() => setMobileOpen(false)}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full text-cream cursor-pointer"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
          <ul className="flex flex-col gap-2 px-5 py-8">
            {NAV_LINKS.map((item, idx) => (
              <li
                key={item.href}
                className={cn("border-b border-line py-4", idx === NAV_LINKS.length - 1 && "border-none")}
              >
                <Link
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="block font-display text-3xl text-cream transition-colors hover:text-green-light"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
          <div className="mt-auto border-t border-line p-6">
            <Link
              href="/account"
              onClick={() => setMobileOpen(false)}
              className="inline-flex items-center gap-2 text-[0.74rem] uppercase tracking-[0.22em] text-cream-dim hover:text-cream"
            >
              <User className="h-4 w-4" aria-hidden="true" />
              Můj účet
            </Link>
          </div>
        </div>
      )}
    </>
  );
}
