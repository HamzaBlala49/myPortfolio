import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type PixelPanelProps = {
  children: ReactNode;
  className?: string;
  quiet?: boolean;
};

export function PixelPanel({ children, className, quiet }: PixelPanelProps) {
  return (
    <div className={cn("pixel-panel", quiet && "pixel-panel-quiet", className)}>
      {children}
    </div>
  );
}
