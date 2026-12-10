import Link from "next/link";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type PixelButtonProps = {
  href: string;
  children: ReactNode;
  variant?: "primary" | "ghost";
  size?: "default" | "small";
  className?: string;
  external?: boolean;
};

export function PixelButton({
  href,
  children,
  variant = "primary",
  size = "default",
  className,
  external,
}: PixelButtonProps) {
  const classes = cn(
    "pixel-btn",
    variant === "primary" ? "pixel-btn-primary" : "pixel-btn-ghost",
    size === "small" && "pixel-btn-small",
    className,
  );

  const isExternal = external ?? /^(https?:|mailto:)/.test(href);

  if (isExternal) {
    return (
      <a
        href={href}
        className={classes}
        target={href.startsWith("http") ? "_blank" : undefined}
        rel={href.startsWith("http") ? "noreferrer noopener" : undefined}
      >
        {children}
      </a>
    );
  }

  return (
    <Link href={href} className={classes}>
      {children}
    </Link>
  );
}
