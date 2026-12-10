import type { Metadata } from "next";
import Link from "next/link";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { PixelButton } from "@/components/ui/pixel-button";

export const metadata: Metadata = {
  title: "Page not found",
};

export default function NotFound() {
  return (
    <>
      <SiteHeader />
      <main
        id="main"
        className="relative flex min-h-[100svh] items-center overflow-hidden pt-16"
      >
        <div
          aria-hidden
          className="absolute inset-0 -z-20 bg-cover bg-center opacity-50"
          style={{ backgroundImage: "url(/pixel/scene-portal.svg)" }}
        />
        <div
          aria-hidden
          className="absolute inset-0 -z-10 bg-gradient-to-r from-night via-night/80 to-night/40"
        />
        <div className="relative mx-auto w-full max-w-6xl px-5 py-24 sm:px-8">
          <p className="pixel-caption text-[9px] text-pink">SIGNAL LOST</p>
          <h1 className="mt-6 font-pixel text-[clamp(2.2rem,6vw,5rem)] leading-[1.2] text-foreground">
            404
          </h1>
          <p className="mt-4 max-w-xl text-xl leading-relaxed text-foreground/80">
            This room was never built. Or it moved to another level.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <PixelButton href="/">Return to the start</PixelButton>
            <PixelButton href="/#contact" variant="ghost">
              Get in touch
            </PixelButton>
          </div>
          <Link
            href="/work/react-compat-check"
            className="mt-8 inline-block pixel-caption text-[9px] text-muted transition-colors hover:text-cyan"
          >
            Or read the case study →
          </Link>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
