import { cn } from "@/lib/utils";

type SectionKickerProps = {
  index: string;
  label: string;
  className?: string;
  tone?: "cyan" | "pink" | "gold" | "mint" | "lavender";
};

const tones = {
  cyan: "text-cyan",
  pink: "text-pink",
  gold: "text-gold",
  mint: "text-mint",
  lavender: "text-lavender",
};

export function SectionKicker({
  index,
  label,
  className,
  tone = "cyan",
}: SectionKickerProps) {
  return (
    <div className={cn("flex items-center gap-3", className)}>
      <span className={cn("pixel-label", tones[tone])}>{index}</span>
      <span className="h-px w-8 bg-border-bright" />
      <span className="pixel-label text-muted">{label}</span>
    </div>
  );
}
