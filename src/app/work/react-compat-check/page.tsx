import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { caseStudyMeta, project, site } from "@/lib/site";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { PixelButton } from "@/components/ui/pixel-button";
import { PixelPanel } from "@/components/ui/pixel-panel";
import { Reveal } from "@/components/ui/reveal";
import { SectionKicker } from "@/components/ui/section-kicker";

export const metadata: Metadata = {
  title: "react-compat-check — case study",
  description:
    "How react-compat-check catches React upgrade breakage at the dependency layer, before it reaches CI.",
  openGraph: {
    title: "react-compat-check — case study",
    description:
      "How react-compat-check catches React upgrade breakage at the dependency layer, before it reaches CI.",
    images: ["/og.png"],
  },
};

const approach = [
  {
    index: "01",
    title: "Make the invisible visible",
    body: "Read the project and lockfile, resolve the installed React versions, and compare every React-related package against the target.",
  },
  {
    index: "02",
    title: "Classify, don't guess",
    body: "Mark each package compatible or incompatible, then calculate the nearest and latest safe upgrade targets.",
  },
  {
    index: "03",
    title: "Respect the workspace",
    body: "Follow workspace boundaries so a monorepo gets one coherent answer instead of a pile of per-package surprises.",
  },
  {
    index: "04",
    title: "Leave a clean exit",
    body: "Report the findings, suggest the fix, and let the developer apply it with confidence — or hand it to their own tooling.",
  },
];

const architecture = [
  {
    label: "CLI",
    detail: "Commands, flags, readable output",
    tone: "text-cyan",
  },
  {
    label: "Analyzer",
    detail: "Peer ranges, versions, compatibility",
    tone: "text-gold",
  },
  {
    label: "Workspace",
    detail: "Packages, lockfiles, resolution",
    tone: "text-pink",
  },
  {
    label: "Report",
    detail: "Status, fixes, AI review prompt",
    tone: "text-mint",
  },
];

export default function ReactCompatCheckCaseStudy() {
  return (
    <>
      <SiteHeader />
      <main id="main" className="relative overflow-hidden pt-16">
        <div
          aria-hidden
          className="absolute inset-x-0 top-0 -z-10 h-[900px] bg-cover bg-center opacity-30"
          style={{ backgroundImage: "url(/pixel/scene-gallery.svg)" }}
        />
        <div
          aria-hidden
          className="absolute inset-x-0 top-0 -z-10 h-[900px] bg-gradient-to-b from-night/20 via-night/70 to-night"
        />
        <div
          aria-hidden
          className="scanlines pointer-events-none absolute inset-0 -z-10 opacity-40"
        />

        <article className="mx-auto max-w-6xl px-5 pb-24 pt-14 sm:px-8 sm:pt-20">
          <Link
            href="/"
            className="pixel-caption text-[9px] text-muted transition-colors hover:text-cyan"
          >
            ← BACK TO PORTFOLIO
          </Link>

          <header className="mt-10 grid gap-10 lg:grid-cols-[1fr_0.46fr] lg:items-end">
            <div>
              <SectionKicker index="CASE 01" label="OPEN SOURCE" tone="cyan" />
              <h1 className="mt-6 font-mono text-4xl font-semibold tracking-[-0.05em] text-foreground sm:text-5xl lg:text-6xl">
                react-compat-check
              </h1>
              <p className="mt-4 max-w-2xl text-xl leading-snug text-lavender sm:text-2xl">
                Pre-flight compatibility checks for React upgrades.
              </p>
              <p className="mt-5 max-w-2xl text-base leading-relaxed text-foreground/75 sm:text-lg">
                A CLI that catches upgrade breakage at the dependency layer —
                before it reaches CI.
              </p>
            </div>

            <div className="flex flex-wrap gap-3 lg:justify-end">
              <PixelButton href={project.site} external>
                Live site <span aria-hidden>&gt;</span>
              </PixelButton>
              <PixelButton href={project.github} variant="ghost" external>
                GitHub <span aria-hidden>&gt;</span>
              </PixelButton>
              <PixelButton href={project.npm} variant="ghost" external>
                npm <span aria-hidden>&gt;</span>
              </PixelButton>
            </div>
          </header>

          <div className="mt-10 grid gap-3 border-y border-border/70 py-5 sm:grid-cols-2 lg:grid-cols-4">
            {[
              ["ROLE", caseStudyMeta.role],
              ["YEAR", caseStudyMeta.year],
              ["TYPE", caseStudyMeta.type],
              ["STACK", caseStudyMeta.stack],
            ].map(([label, value]) => (
              <div key={label}>
                <p className="pixel-caption text-[8px] text-muted">{label}</p>
                <p className="mt-2 text-sm text-foreground/85">{value}</p>
              </div>
            ))}
          </div>

          <Reveal className="mt-10">
            <PixelPanel className="overflow-hidden p-2 sm:p-3">
              <div className="border border-border/60 bg-[#070b15]">
                <Image
                  src="/work/react-compat-check/screenshot-report.png"
                  alt="react-compat-check compatibility report showing incompatible packages and upgrade targets"
                  width={2360}
                  height={1325}
                  priority
                  className="h-auto w-full"
                  sizes="(min-width: 1024px) 1024px, 100vw"
                />
              </div>
            </PixelPanel>
            <p className="mt-3 pixel-caption text-[9px] text-muted">
              FIG. 01 — A real compatibility report: current and target
              versions, package status and the nearest safe upgrades.
            </p>
          </Reveal>

          <section className="mt-24 grid gap-10 lg:grid-cols-[0.38fr_1fr]">
            <Reveal>
              <div>
                <p className="pixel-caption text-[9px] text-cyan">CONTEXT</p>
                <h2 className="mt-4 text-3xl font-semibold tracking-[-0.03em] text-foreground sm:text-4xl">
                  Upgrades fail in the dependency graph.
                </h2>
              </div>
            </Reveal>
            <Reveal delay={0.08}>
              <div className="max-w-2xl space-y-5 text-base leading-relaxed text-foreground/75 sm:text-lg">
                <p>
                  React upgrades rarely fail in application code first. They
                  fail in the dependency graph: a package that still declares
                  support for React 17 or 18, a peer range that silently blocks
                  the target version, a workspace package that resolves a
                  different React copy.
                </p>
                <p>
                  By the time those problems reach CI, the upgrade has already
                  become a debugging session. I wanted the opposite: a fast,
                  readable pre-flight check that turns a risky upgrade into a
                  checklist.
                </p>
              </div>
            </Reveal>
          </section>

          <section className="mt-24">
            <Reveal>
              <p className="pixel-caption text-[9px] text-cyan">APPROACH</p>
              <h2 className="mt-4 max-w-2xl text-3xl font-semibold tracking-[-0.03em] text-foreground sm:text-4xl">
                A tool that respects the developer&apos;s next step.
              </h2>
            </Reveal>
            <div className="mt-10 grid gap-3 sm:grid-cols-2">
              {approach.map((item, index) => (
                <Reveal key={item.index} delay={index * 0.06}>
                  <div className="h-full border border-border/75 bg-panel/70 p-5 sm:p-6">
                    <span className="font-pixel text-[9px] text-lavender">
                      {item.index}
                    </span>
                    <h3 className="mt-4 text-lg font-semibold text-foreground">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted">
                      {item.body}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
          </section>

          <section className="mt-24 grid gap-10 lg:grid-cols-[0.38fr_1fr]">
            <Reveal>
              <div>
                <p className="pixel-caption text-[9px] text-cyan">
                  UNDER THE HOOD
                </p>
                <h2 className="mt-4 text-3xl font-semibold tracking-[-0.03em] text-foreground sm:text-4xl">
                  Small surface. Clear boundaries.
                </h2>
                <p className="mt-5 max-w-sm text-sm leading-relaxed text-muted">
                  The CLI stays thin. The analysis lives in the core, so the
                  same logic can serve a single project, a monorepo, or an
                  automated check.
                </p>
              </div>
            </Reveal>
            <Reveal delay={0.08}>
              <div className="space-y-3">
                {architecture.map((item, index) => (
                  <div
                    key={item.label}
                    className="flex items-center gap-4 border border-border/70 bg-panel/60 p-4 sm:p-5"
                  >
                    <span className="font-pixel text-[9px] text-muted">
                      0{index + 1}
                    </span>
                    <span className={`w-28 shrink-0 font-mono text-sm ${item.tone}`}>
                      {item.label}
                    </span>
                    <span className="h-px flex-1 bg-border-bright/60" />
                    <span className="max-w-[220px] text-right text-xs text-muted">
                      {item.detail}
                    </span>
                  </div>
                ))}
              </div>
            </Reveal>
          </section>

          <Reveal className="mt-10">
            <PixelPanel className="p-2 sm:p-3">
              <div className="border border-border/60 bg-[#070b15]">
                <Image
                  src="/work/react-compat-check/screenshot-workspace.png"
                  alt="Workspace report showing a monorepo compatibility check"
                  width={2360}
                  height={1239}
                  className="h-auto w-full"
                  sizes="(min-width: 1024px) 1024px, 100vw"
                />
              </div>
            </PixelPanel>
            <p className="mt-3 pixel-caption text-[9px] text-muted">
              FIG. 02 — Workspace mode: one answer across packages, with root
              overrides kept in view.
            </p>
          </Reveal>

          <section className="mt-24 grid gap-10 lg:grid-cols-[0.38fr_1fr]">
            <Reveal>
              <div>
                <p className="pixel-caption text-[9px] text-cyan">RESULT</p>
                <h2 className="mt-4 text-3xl font-semibold tracking-[-0.03em] text-foreground sm:text-4xl">
                  A useful public tool, not a demo.
                </h2>
              </div>
            </Reveal>
            <Reveal delay={0.08}>
              <div className="space-y-5 text-base leading-relaxed text-foreground/75 sm:text-lg">
                <p>
                  react-compat-check is published on npm, tested, and documented
                  with a real landing page. It supports single projects and
                  monorepos, reports actionable upgrade targets, and can apply
                  compatible fixes.
                </p>
                <div className="grid gap-3 sm:grid-cols-3">
                  {[
                    ["PUBLISHED", "npm package"],
                    ["OPEN SOURCE", "MIT licensed"],
                    ["COMMUNITY", `${project.stars} GitHub stars`],
                  ].map(([label, value]) => (
                    <div
                      key={label}
                      className="border border-border/70 bg-panel/60 p-4"
                    >
                      <p className="pixel-caption text-[8px] text-muted">
                        {label}
                      </p>
                      <p className="mt-2 text-sm text-foreground/90">{value}</p>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>
          </section>

          <Reveal className="mt-10">
            <PixelPanel className="p-2 sm:p-3">
              <div className="border border-border/60 bg-[#070b15]">
                <Image
                  src="/work/react-compat-check/screenshot-ai-prompt.png"
                  alt="A copy-ready AI review prompt generated by react-compat-check"
                  width={2360}
                  height={1800}
                  className="h-auto w-full"
                  sizes="(min-width: 1024px) 1024px, 100vw"
                />
              </div>
            </PixelPanel>
            <p className="mt-3 pixel-caption text-[9px] text-muted">
              FIG. 03 — A clean handoff: findings and a copy-ready review prompt
              for the next step.
            </p>
          </Reveal>

          <section className="mt-24 grid gap-10 border-t border-border/70 pt-10 lg:grid-cols-[0.38fr_1fr]">
            <Reveal>
              <div>
                <p className="pixel-caption text-[9px] text-cyan">
                  WHAT I TOOK FORWARD
                </p>
                <h2 className="mt-4 text-3xl font-semibold tracking-[-0.03em] text-foreground sm:text-4xl">
                  Developer experience is product quality.
                </h2>
              </div>
            </Reveal>
            <Reveal delay={0.08}>
              <div className="max-w-2xl space-y-5 text-base leading-relaxed text-foreground/75 sm:text-lg">
                <p>
                  A CLI is an interface. The output has to be readable at a
                  glance, the failure states have to be honest, and the next
                  action has to be obvious. That is the same discipline I bring
                  to frontend architecture and design systems.
                </p>
                <p>
                  The next step is deeper framework coverage and a tighter
                  feedback loop between the report, the fix, and the migration
                  guide.
                </p>
              </div>
            </Reveal>
          </section>

          <div className="mt-16 flex flex-wrap items-center gap-3 border-t border-border/70 pt-8">
            <PixelButton href="/">Back to portfolio</PixelButton>
            <PixelButton href={project.github} variant="ghost" external>
              View source <span aria-hidden>&gt;</span>
            </PixelButton>
            <PixelButton href={`mailto:${site.email}`} variant="ghost">
              Talk about a project
            </PixelButton>
          </div>
        </article>
      </main>
      <SiteFooter />
    </>
  );
}
