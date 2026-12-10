import Link from "next/link";
import { navigation, site } from "@/lib/site";
import { PixelButton } from "@/components/ui/pixel-button";

export function SiteHeader() {
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-border/60 bg-night/75 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8">
        <Link href="/" className="group flex items-center gap-3">
          <span className="flex h-9 w-9 items-center justify-center border border-lavender/60 bg-panel font-pixel text-[10px] text-lavender shadow-[3px_3px_0_rgba(5,3,12,0.6)] transition-colors group-hover:border-cyan group-hover:text-cyan">
            H
          </span>
          <span className="font-pixel text-[8px] text-foreground sm:hidden">
            HAMZA
          </span>
          <span className="hidden flex-col sm:flex">
            <span className="font-pixel text-[8px] text-foreground">
              HAMZA BALALA
            </span>
            <span className="pixel-caption mt-1 text-[9px] text-muted">
              Software Engineer
            </span>
          </span>
        </Link>

        <nav
          aria-label="Primary"
          className="hidden items-center gap-7 md:flex"
        >
          {navigation.map((item) => (
            <Link
              key={item.href}
              href={`/${item.href}`}
              className="pixel-caption text-[10px] text-muted transition-colors hover:text-cyan"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <span className="hidden items-center gap-2 lg:flex">
            <span className="h-2 w-2 animate-blink bg-mint" />
            <span className="pixel-caption text-[9px] text-mint">
              {site.availability}
            </span>
          </span>
          <PixelButton href="/#contact" size="small">
            Contact
          </PixelButton>
        </div>
      </div>
    </header>
  );
}
