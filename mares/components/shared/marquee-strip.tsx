import { cn } from "@/lib/utils";

type Props = {
  items: readonly string[];
  className?: string;
};

export function MarqueeStrip({ items, className }: Props) {
  const doubled = [...items, ...items];
  return (
    <div
      className={cn(
        "overflow-hidden border-y border-line bg-bg-soft py-4",
        className,
      )}
      role="presentation"
    >
      <div className="flex w-max animate-marquee gap-16 whitespace-nowrap font-display italic text-cream-dim text-sm">
        {doubled.map((item, i) => (
          <span key={`${item}-${i}`} className="flex items-center gap-16">
            <span aria-hidden="true" className="text-green-light">
              ◇
            </span>
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}
