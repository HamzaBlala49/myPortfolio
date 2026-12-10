import { cn } from "@/lib/utils";

export function Character({ className }: { className?: string }) {
  return (
    <div
      aria-hidden
      className={cn("pointer-events-none z-20", className)}
    >
      <div className="character-sprite" />
      <div className="character-shadow mx-auto mt-1" />
    </div>
  );
}
