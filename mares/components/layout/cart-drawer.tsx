"use client";

import Link from "next/link";
import { Minus, Plus, ShoppingBag, Trash2 } from "lucide-react";

import { Sheet, SheetContent, SheetHeader, SheetFooter, SheetTitle } from "@/components/ui/sheet";
import { Separator } from "@/components/ui/separator";
import { Button } from "@/components/ui/button";
import { ProductThumb } from "@/components/product/product-thumb";
import { useCartStore, selectTotals } from "@/lib/stores/cart";
import { formatPrice } from "@/lib/format";
import { BRAND } from "@/lib/constants/brand";
import { cn } from "@/lib/utils";

export function CartDrawer() {
  const isOpen = useCartStore((s) => s.isOpen);
  const close = useCartStore((s) => s.close);
  const items = useCartStore((s) => s.items);
  const updateQuantity = useCartStore((s) => s.updateQuantity);
  const remove = useCartStore((s) => s.remove);
  const totals = useCartStore(selectTotals);

  return (
    <Sheet open={isOpen} onOpenChange={(open) => (open ? null : close())}>
      <SheetContent side="right" className="flex flex-col">
        <SheetHeader>
          <SheetTitle>Tvůj košík</SheetTitle>
          <p className="font-display text-xl text-cream">
            {items.length === 0 ? "Zatím prázdný" : `${items.reduce((s, i) => s + i.quantity, 0)} ks`}
          </p>
        </SheetHeader>

        {items.length === 0 ? (
          <EmptyState onClose={close} />
        ) : (
          <>
            <div className="flex-1 overflow-y-auto p-6">
              <FreeShippingBar pct={totals.freeShippingPct} remaining={totals.freeShippingRemaining} />

              <ul className="mt-6 flex flex-col gap-5">
                {items.map((item) => (
                  <li
                    key={item.id}
                    className="flex gap-4 border-b border-line pb-5 last:border-none last:pb-0"
                  >
                    <ProductThumb
                      name={item.name}
                      side={item.side}
                      className="h-24 w-20 shrink-0"
                    />
                    <div className="flex flex-1 flex-col">
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <Link
                            href={`/product/${item.productSlug}`}
                            onClick={close}
                            className="font-display text-base text-cream transition-colors hover:text-green-light"
                          >
                            {item.name}
                          </Link>
                          <p className="mt-1 text-[0.7rem] uppercase tracking-[0.22em] text-cream-dim">
                            {item.size} {item.side ? `· ${item.side}` : ""}
                          </p>
                        </div>
                        <button
                          type="button"
                          aria-label={`Odebrat ${item.name} z košíku`}
                          onClick={() => remove(item.id)}
                          className="text-cream-dim transition-colors hover:text-coral cursor-pointer"
                        >
                          <Trash2 className="h-4 w-4" aria-hidden="true" />
                        </button>
                      </div>
                      <div className="mt-auto flex items-center justify-between gap-3 pt-3">
                        <QtyControl
                          value={item.quantity}
                          onDecrease={() => updateQuantity(item.id, item.quantity - 1)}
                          onIncrease={() => updateQuantity(item.id, item.quantity + 1)}
                          ariaName={item.name}
                        />
                        <span className="font-display text-base text-green-light">
                          {formatPrice(item.price * item.quantity)}
                        </span>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            <SheetFooter>
              <div className="space-y-2 text-sm">
                <div className="flex items-center justify-between text-cream-dim">
                  <span>Mezisoučet</span>
                  <span>{formatPrice(totals.subtotal)}</span>
                </div>
                <div className="flex items-center justify-between text-cream-dim">
                  <span>Doprava</span>
                  <span>{totals.shippingCzk === 0 ? "Zdarma" : formatPrice(totals.shippingCzk)}</span>
                </div>
                <Separator className="my-2" />
                <div className="flex items-center justify-between text-base text-cream">
                  <span className="font-medium uppercase tracking-[0.22em] text-[0.78rem]">Celkem</span>
                  <span className="font-display text-xl">{formatPrice(totals.total)}</span>
                </div>
                <p className="text-xs text-cream-dim/70">vč. DPH ({formatPrice(totals.taxCzk)})</p>
              </div>
              <div className="flex flex-col gap-2 pt-3">
                <Button asChild size="lg" className="w-full" onClick={close}>
                  <Link href="/checkout">K pokladně →</Link>
                </Button>
                <Button asChild variant="ghost" size="sm" className="w-full" onClick={close}>
                  <Link href="/cart">Zobrazit celý košík</Link>
                </Button>
              </div>
            </SheetFooter>
          </>
        )}
      </SheetContent>
    </Sheet>
  );
}

function EmptyState({ onClose }: { onClose: () => void }) {
  return (
    <div className="flex flex-1 flex-col items-center justify-center gap-6 p-8 text-center">
      <div className="flex h-20 w-20 items-center justify-center rounded-full border border-line-strong text-cream-dim">
        <ShoppingBag className="h-7 w-7" aria-hidden="true" />
      </div>
      <div>
        <p className="text-script -rotate-3 text-3xl text-cream">Otevři oči.</p>
        <p className="mt-2 text-sm text-cream-dim">
          Tvůj košík je zatím prázdný.<br />
          Začni s první kolekcí.
        </p>
      </div>
      <Button asChild size="md" onClick={onClose}>
        <Link href="/shop">Prozkoumat shop</Link>
      </Button>
    </div>
  );
}

function FreeShippingBar({ pct, remaining }: { pct: number; remaining: number }) {
  const reached = remaining <= 0;
  return (
    <div>
      <p className="text-xs text-cream-dim">
        {reached ? (
          <span className="text-green-light">Doprava zdarma odemčená.</span>
        ) : (
          <>
            Do dopravy zdarma chybí <span className="text-cream">{formatPrice(remaining)}</span>
            <span className="text-cream-dim/70"> (od {formatPrice(BRAND.freeShippingThresholdCzk)})</span>
          </>
        )}
      </p>
      <div
        role="progressbar"
        aria-valuenow={pct}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label="Pokrok k bezplatné dopravě"
        className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-line-strong"
      >
        <div
          className={cn(
            "h-full rounded-full bg-green-light transition-[width] duration-500",
          )}
          style={{ width: `${pct}%` }}
        />
      </div>
    </div>
  );
}

function QtyControl({
  value,
  onDecrease,
  onIncrease,
  ariaName,
}: {
  value: number;
  onDecrease: () => void;
  onIncrease: () => void;
  ariaName: string;
}) {
  return (
    <div className="inline-flex items-center rounded-full border border-line-strong">
      <button
        type="button"
        onClick={onDecrease}
        aria-label={`Snížit počet ${ariaName}`}
        className="flex h-8 w-8 items-center justify-center text-cream-dim transition-colors hover:text-cream cursor-pointer"
      >
        <Minus className="h-3 w-3" aria-hidden="true" />
      </button>
      <span className="min-w-6 text-center text-sm tabular-nums">{value}</span>
      <button
        type="button"
        onClick={onIncrease}
        aria-label={`Zvýšit počet ${ariaName}`}
        className="flex h-8 w-8 items-center justify-center text-cream-dim transition-colors hover:text-cream cursor-pointer"
      >
        <Plus className="h-3 w-3" aria-hidden="true" />
      </button>
    </div>
  );
}
