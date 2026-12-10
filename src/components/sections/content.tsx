import Link from "next/link";
import { expertise, project, site } from "@/lib/site";
import { PixelButton } from "@/components/ui/pixel-button";
import { PixelPanel } from "@/components/ui/pixel-panel";
import { SectionKicker } from "@/components/ui/section-kicker";
import { Terminal } from "@/components/pixel/terminal";
import { cn } from "@/lib/utils";

export function HeroIntro({ className }: { className?: string }) {
  return (
    <div className={cn("max-w-2xl", className)}>
      <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
        <span className="flex items-center gap-2">
          <span className="h-2 w-2 animate-blink bg-mint" />
          <span className="pixel-caption text-[9px] text-mint">
            {site.availability}
          </span>
        </span>
        <span className="hidden h-px w-6 bg-border-bright sm:block" />
        <span className="pixel-caption text-[9px] text-muted">
          {site.location} · {site.timezone}
        </span>
      </div>

      <h1 className="mt-7 font-pixel text-[clamp(2rem,4.8vw,4.2rem)] leading-[1.2] text-foreground">
        HAMZA
        <br />
        <span className="text-lavender">BALALA</span>
      </h1>

      <div className="mt-6 flex items-center gap-3">
        <span className="h-px w-10 bg-cyan" />
        <p className="pixel-label text-[10px] text-cyan">
          {site.role}
        </p>
      </div>

      <p className="mt-6 max-w-xl text-lg leading-relaxed text-foreground/85 sm:text-xl">
        I build fast, accessible web products — and the systems that keep them
        shipping.
      </p>

      <p className="mt-3 max-w-xl text-sm leading-relaxed text-muted sm:text-base">
        Frontend architecture, React and Next.js performance, design systems,
        accessibility, monorepos and CI/CD.
      </p>

      <div className="mt-8 flex flex-wrap items-center gap-4">
        <PixelButton href="/work/react-compat-check">
          Read the case study <span aria-hidden>&gt;</span>
        </PixelButton>
        <PixelButton
          href={`mailto:${site.email}`}
          variant="ghost"
        >
          Get in touch
        </PixelButton>
      </div>
    </div>
  );
}

export function AboutBlock({ className }: { className?: string }) {
  return (
    <div className={cn("max-w-2xl", className)}>
      <SectionKicker index="01" label="THE ENGINEER" tone="pink" />
      <h2 className="mt-6 max-w-xl text-3xl font-semibold leading-tight tracking-[-0.03em] text-foreground sm:text-4xl lg:text-5xl">
        Engineering is a craft,
        <br />
        not a checklist.
      </h2>

      <div className="mt-6 space-y-4 text-base leading-relaxed text-foreground/80 sm:text-lg">
        <p>
          I&apos;m a software engineer focused on the frontend: architecture,
          performance, accessibility, and the systems that let teams ship with
          confidence.
        </p>
        <p>
          My work sits where product quality meets engineering discipline —
          clear boundaries, measurable performance, and interfaces that feel
          simple because the complexity is handled underneath.
        </p>
      </div>

      <div className="mt-8 grid gap-3 sm:grid-cols-2">
        {[
          ["BASED IN", "Mukalla, Yemen"],
          ["AVAILABILITY", "Remote roles"],
          ["CURRENT FOCUS", "Developer tooling"],
          ["WORKING STYLE", "Clear, measured, shipped"],
        ].map(([label, value]) => (
          <div
            key={label}
            className="border border-border/70 bg-panel/60 px-4 py-3"
          >
            <p className="pixel-caption text-[8px] text-muted">{label}</p>
            <p className="mt-2 text-sm text-foreground/90">{value}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export function ExpertiseCards({
  compact = false,
  className,
}: {
  compact?: boolean;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "grid gap-3 sm:grid-cols-2",
        className,
      )}
    >
      {expertise.map((item) => (
        <div
          key={item.title}
          className={cn(
            "group relative border border-border/75 bg-panel/75 p-4 transition-colors hover:border-border-bright hover:bg-panel-soft/80",
            compact ? "sm:p-4" : "sm:p-5",
          )}
          style={{ borderLeftColor: item.accent }}
        >
          <div className="flex items-start gap-3">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={item.icon}
              alt=""
              width={28}
              height={28}
              className="mt-0.5 h-7 w-7 shrink-0"
            />
            <div>
              <h3 className="text-sm font-semibold leading-snug text-foreground">
                {item.title}
              </h3>
              <p
                className={cn(
                  "mt-2 text-xs leading-relaxed text-muted",
                  compact && "text-[11px]",
                )}
              >
                {item.description}
              </p>
            </div>
          </div>
          <span
            className="absolute inset-y-0 left-0 w-0.5 opacity-70"
            style={{ backgroundColor: item.accent }}
          />
        </div>
      ))}
    </div>
  );
}

export function WorkCard({
  compact = false,
  className,
}: {
  compact?: boolean;
  className?: string;
}) {
  return (
    <PixelPanel className={cn("overflow-hidden p-5 transition-transform duration-200 hover:-translate-y-1 sm:p-7", className)}>
      <div className="grid gap-7 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
        <div>
          <div className="flex flex-wrap items-center gap-3">
            <span className="pixel-caption text-[9px] text-cyan">
              CASE STUDY 01
            </span>
            <span className="h-px w-6 bg-border-bright" />
            <span className="pixel-caption text-[9px] text-muted">
              OPEN SOURCE
            </span>
          </div>

          <h2 className="mt-4 font-mono text-2xl font-semibold tracking-[-0.04em] text-foreground sm:text-3xl">
            {project.name}
          </h2>
          <p className="mt-2 text-base font-medium text-lavender">
            {project.tagline}
          </p>
          <p
            className={cn(
              "mt-4 max-w-xl text-sm leading-relaxed text-foreground/75",
              compact && "text-[13px]",
            )}
          >
            {project.description}
          </p>

          <div className="mt-5 flex flex-wrap gap-2">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="border border-border bg-night/60 px-2.5 py-1 font-mono text-[10px] text-muted"
              >
                {tag}
              </span>
            ))}
          </div>

          <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2">
            <span className="pixel-caption text-[9px] text-gold">
              ★ {project.stars} GITHUB STARS
            </span>
            <span className="pixel-caption text-[9px] text-muted">
              MIT · npm
            </span>
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <PixelButton
              href={`/work/${project.slug}`}
              size="small"
            >
              Open case study <span aria-hidden>&gt;</span>
            </PixelButton>
            <Link
              href={project.github}
              target="_blank"
              rel="noreferrer noopener"
              className="pixel-caption text-[9px] text-muted underline decoration-border-bright underline-offset-4 transition-colors hover:text-cyan"
            >
              GitHub
            </Link>
            <Link
              href={project.npm}
              target="_blank"
              rel="noreferrer noopener"
              className="pixel-caption text-[9px] text-muted underline decoration-border-bright underline-offset-4 transition-colors hover:text-cyan"
            >
              npm
            </Link>
          </div>
        </div>

        <div className="relative">
          <div className="absolute -inset-3 bg-lavender/5 blur-2xl" aria-hidden />
          <Terminal compact={compact} className="relative" />
        </div>
      </div>
    </PixelPanel>
  );
}

export function ContactBlock({ className }: { className?: string }) {
  return (
    <div className={cn("max-w-2xl", className)}>
      <SectionKicker index="04" label="THE PORTAL" tone="mint" />
      <h2 className="mt-6 max-w-xl text-3xl font-semibold leading-tight tracking-[-0.03em] text-foreground sm:text-4xl lg:text-5xl">
        Let&apos;s build the
        <br />
        <span className="text-lavender">next level.</span>
      </h2>
      <p className="mt-6 max-w-xl text-base leading-relaxed text-foreground/80 sm:text-lg">
        I&apos;m open to remote software engineering roles and select
        collaborations. If you&apos;re building something ambitious and care
        about the details, let&apos;s talk.
      </p>

      <div className="mt-8 flex flex-wrap items-center gap-4">
        <PixelButton
          href={`mailto:${site.email}`}
          className="pixel-btn-plain"
        >
          {site.email}
        </PixelButton>
        <PixelButton href={site.linkedin} variant="ghost" external>
          LinkedIn <span aria-hidden>&gt;</span>
        </PixelButton>
      </div>

      <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-border/70 pt-5">
        <span className="pixel-caption text-[9px] text-muted">
          {site.location} · {site.timezone}
        </span>
        <Link
          href={site.github}
          target="_blank"
          rel="noreferrer noopener"
          className="pixel-caption text-[9px] text-muted transition-colors hover:text-cyan"
        >
          GitHub ↗
        </Link>
        <Link
          href={site.linkedin}
          target="_blank"
          rel="noreferrer noopener"
          className="pixel-caption text-[9px] text-muted transition-colors hover:text-cyan"
        >
          LinkedIn ↗
        </Link>
      </div>
    </div>
  );
}
