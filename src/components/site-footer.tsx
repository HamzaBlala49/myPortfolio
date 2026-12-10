import Link from "next/link";
import { site } from "@/lib/site";

export function SiteFooter() {
  return (
    <footer className="relative z-10 border-t border-border/60 bg-ink">
      <div className="mx-auto flex max-w-6xl flex-col gap-5 px-5 py-8 sm:flex-row sm:items-center sm:justify-between sm:px-8">
        <div className="flex flex-col gap-2">
          <p className="font-pixel text-[8px] text-lavender">
            HAMZA BALALA
          </p>
          <p className="pixel-caption text-[9px] text-muted">
            Software Engineer · {site.location}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
          <a
            href={`mailto:${site.email}`}
            className="pixel-caption text-[9px] text-muted transition-colors hover:text-cyan"
          >
            Email
          </a>
          <a
            href={site.github}
            target="_blank"
            rel="noreferrer noopener"
            className="pixel-caption text-[9px] text-muted transition-colors hover:text-cyan"
          >
            GitHub
          </a>
          <a
            href={site.linkedin}
            target="_blank"
            rel="noreferrer noopener"
            className="pixel-caption text-[9px] text-muted transition-colors hover:text-cyan"
          >
            LinkedIn
          </a>
          <Link
            href="/work/react-compat-check"
            className="pixel-caption text-[9px] text-muted transition-colors hover:text-cyan"
          >
            Case study
          </Link>
        </div>

        <p className="pixel-caption text-[9px] text-muted">
          © 2026 · Built with Next.js, TypeScript & Motion
        </p>
      </div>
    </footer>
  );
}
