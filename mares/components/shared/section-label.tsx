import { cn } from "@/lib/utils";

type Props = {
  children: React.ReactNode;
  className?: string;
  as?: keyof React.JSX.IntrinsicElements;
};

export function SectionLabel({ children, className, as: Tag = "p" }: Props) {
  return (
    <Tag
      className={cn(
        "inline-flex items-center gap-3 text-[0.7rem] uppercase tracking-[0.3em] text-green-light",
        "before:h-px before:w-7 before:bg-green-light",
        className,
      )}
    >
      <span className="contents">{children}</span>
    </Tag>
  );
}
