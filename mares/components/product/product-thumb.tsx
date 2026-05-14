import { cn } from "@/lib/utils";

type Props = {
  name: string;
  side?: string;
  className?: string;
};

const TONE_BY_SIDE: Record<string, string> = {
  "Tmavá oceán": "from-[#1A4D40] via-[#0F2A22] to-[#060C09]",
  "Písek": "from-[#C9B696] via-[#8D7E63] to-[#3F392E]",
  "Mech": "from-[#2A4A3E] via-[#162A23] to-[#08110D]",
  "Krémová": "from-[#E5DDC8] via-[#9F9882] to-[#363127]",
};

const DEFAULT_TONE = "from-[#1A2C24] via-[#0F1B17] to-[#060C09]";

export function ProductThumb({ name, side, className }: Props) {
  const tone = side ? TONE_BY_SIDE[side] ?? DEFAULT_TONE : DEFAULT_TONE;
  return (
    <div
      aria-hidden="true"
      className={cn(
        "relative overflow-hidden rounded-md border border-line bg-gradient-to-br",
        tone,
        className,
      )}
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_85%,rgba(0,0,0,0.5),transparent_45%)]" />
      <div className="absolute inset-0 flex items-center justify-center text-script text-cream/20 -rotate-3 text-2xl">
        {name.split(" ")[0]}
      </div>
    </div>
  );
}
