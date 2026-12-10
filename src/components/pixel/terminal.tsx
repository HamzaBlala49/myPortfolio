import { cn } from "@/lib/utils";
import { terminalLines } from "@/lib/site";

type TerminalProps = {
  className?: string;
  compact?: boolean;
};

const toneClasses: Record<string, string> = {
  ok: "text-mint",
  bad: "text-pink",
  muted: "text-muted",
  plain: "text-foreground/85",
};

export function Terminal({ className, compact }: TerminalProps) {
  return (
    <div
      className={cn(
        "overflow-hidden border border-border-bright bg-[#070b15] shadow-[6px_6px_0_rgba(5,3,12,0.45)]",
        className,
      )}
    >
      <div className="flex items-center gap-2 border-b border-border bg-panel px-4 py-3">
        <span className="h-2.5 w-2.5 bg-pink" />
        <span className="h-2.5 w-2.5 bg-gold" />
        <span className="h-2.5 w-2.5 bg-mint" />
        <span className="ml-2 font-mono text-[11px] text-muted">
          react-compat-check
        </span>
        <span className="ml-auto hidden font-pixel text-[7px] text-lavender/70 sm:block">
          zsh
        </span>
      </div>
      <div
        className={cn(
          "overflow-x-auto p-4 font-mono text-[11px] leading-6 sm:p-5 sm:text-[12px]",
          compact && "p-4 text-[10px] leading-5 sm:text-[11px]",
        )}
      >
        {terminalLines.map((line, index) => (
          <div
            key={`${line.text}-${index}`}
            className={cn(
              "whitespace-pre",
              "tone" in line && line.tone
                ? toneClasses[line.tone]
                : "text-foreground/85",
            )}
          >
            {"prompt" in line && line.prompt ? (
              <span>
                <span className="text-mint">$ </span>
                {line.text}
              </span>
            ) : (
              line.text || "\u00a0"
            )}
          </div>
        ))}
        <div className="mt-1 flex items-center gap-1 text-muted">
          <span className="text-mint">$</span>
          <span className="inline-block h-3.5 w-2 animate-blink bg-lavender" />
        </div>
      </div>
    </div>
  );
}
