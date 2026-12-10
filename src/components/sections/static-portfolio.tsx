import Link from "next/link";
import { chapters, site } from "@/lib/site";
import { Character } from "@/components/pixel/character";
import { Particles } from "@/components/pixel/particles";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { PixelButton } from "@/components/ui/pixel-button";
import { PixelPanel } from "@/components/ui/pixel-panel";
import { Reveal } from "@/components/ui/reveal";
import { SectionKicker } from "@/components/ui/section-kicker";
import {
  AboutBlock,
  ContactBlock,
  ExpertiseCards,
  HeroIntro,
  WorkCard,
} from "@/components/sections/content";

function SceneSection({
  id,
  scene,
  children,
  className = "",
  overlay = "scene-overlay-soft",
  backgroundPosition = "center",
}: {
  id?: string;
  scene: string;
  children: React.ReactNode;
  className?: string;
  overlay?: string;
  backgroundPosition?: string;
}) {
  return (
    <section
      id={id}
      className={`relative isolate scroll-mt-24 overflow-hidden border-t border-border/40 ${className}`}
    >
      <div
        aria-hidden
        className="absolute inset-0 -z-20 bg-cover bg-no-repeat"
        style={{
          backgroundImage: `url(${scene})`,
          backgroundPosition,
        }}
      />
      <div aria-hidden className={`absolute inset-0 -z-10 ${overlay}`} />
      <div
        aria-hidden
        className="scanlines pointer-events-none absolute inset-0 -z-10 opacity-60"
      />
      <div className="relative z-10 mx-auto w-full max-w-6xl px-5 py-24 sm:px-8 sm:py-28 lg:py-32">
        {children}
      </div>
    </section>
  );
}

export function StaticPortfolio() {
  return (
    <>
      <SiteHeader />
      <main id="main">
        {/* HERO */}
        <section className="relative isolate flex min-h-[100svh] items-center overflow-hidden pt-16">
          <div
            aria-hidden
            className="absolute inset-0 -z-20 bg-cover bg-center bg-no-repeat"
            style={{ backgroundImage: `url(${chapters[0].scene})` }}
          />
          <div aria-hidden className="absolute inset-0 -z-10 scene-overlay" />
          <div
            aria-hidden
            className="scanlines pointer-events-none absolute inset-0 -z-10 opacity-60"
          />
          <Particles className="-z-10" />
          <Character className="absolute bottom-[15.5%] left-[70%] hidden sm:block" />

          <div className="relative z-10 mx-auto w-full max-w-6xl px-5 pb-28 pt-16 sm:px-8 sm:pb-24">
            <HeroIntro />
          </div>

          <div className="absolute inset-x-0 bottom-0 z-10 border-t border-border/40 bg-night/35 backdrop-blur-[2px]">
            <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4 sm:px-8">
              <span className="pixel-caption text-[9px] text-muted">
                SCROLL TO MOVE <span className="text-cyan">↓</span>
              </span>
              <span className="hidden items-center gap-2 sm:flex">
                <span className="h-1.5 w-1.5 bg-cyan" />
                <span className="pixel-caption text-[8px] text-muted">
                  {site.location}
                </span>
              </span>
            </div>
          </div>
        </section>

        {/* ABOUT */}
        <SceneSection id="about" scene={chapters[1].scene} overlay="bg-night/90" backgroundPosition="center">
          <div className="grid gap-10 lg:grid-cols-[1fr_0.62fr] lg:items-start">
            <Reveal>
              <AboutBlock />
            </Reveal>

            <Reveal delay={0.12}>
              <PixelPanel className="p-5 sm:p-6">
                <div className="flex items-center justify-between gap-4">
                  <span className="pixel-caption text-[9px] text-cyan">
                    CURRENTLY
                  </span>
                  <span className="h-2 w-2 animate-blink bg-mint" />
                </div>
                <p className="mt-4 text-lg font-medium leading-snug text-foreground">
                  Building open-source tooling that makes software delivery
                  safer.
                </p>
                <p className="mt-3 text-sm leading-relaxed text-muted">
                  Currently focused on{" "}
                  <Link
                    href="/work/react-compat-check"
                    className="text-lavender underline decoration-lavender/40 underline-offset-4 transition-colors hover:text-cyan"
                  >
                    react-compat-check
                  </Link>
                  , a pre-flight compatibility tool for React upgrades.
                </p>

                <div className="mt-6 space-y-3 border-t border-border/70 pt-5">
                  {[
                    "Measure before optimizing.",
                    "Accessibility is part of quality.",
                    "Ship with tests and CI, not hope.",
                  ].map((line) => (
                    <div key={line} className="flex gap-3">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 bg-mint" />
                      <p className="text-sm leading-relaxed text-foreground/75">
                        {line}
                      </p>
                    </div>
                  ))}
                </div>

                <div className="mt-6 border-t border-border/70 pt-5">
                  <PixelButton
                    href="/work/react-compat-check"
                    variant="ghost"
                    size="small"
                  >
                    See the case study <span aria-hidden>&gt;</span>
                  </PixelButton>
                </div>
              </PixelPanel>
            </Reveal>
          </div>
        </SceneSection>

        {/* SYSTEMS */}
        <SceneSection
          id="systems"
          scene={chapters[2].scene}
          overlay="bg-night/88"
          backgroundPosition="center"
        >
          <Reveal>
            <SectionKicker index="02" label="THE SYSTEMS" tone="gold" />
            <div className="mt-6 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
              <h2 className="max-w-2xl text-3xl font-semibold leading-tight tracking-[-0.03em] text-foreground sm:text-4xl lg:text-5xl">
                Built for speed.
                <br />
                <span className="text-lavender">Designed for people.</span>
              </h2>
              <p className="max-w-sm text-sm leading-relaxed text-muted sm:text-base">
                The systems I reach for when a product needs to move fast
                without becoming fragile.
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.1} className="mt-10">
            <ExpertiseCards />
          </Reveal>
        </SceneSection>

        {/* WORK */}
        <SceneSection
          id="work"
          scene={chapters[3].scene}
          overlay="bg-night/80"
          backgroundPosition="center"
        >
          <Reveal>
            <SectionKicker index="03" label="THE PROOF" tone="pink" />
            <div className="mt-6 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
              <h2 className="max-w-2xl text-3xl font-semibold leading-tight tracking-[-0.03em] text-foreground sm:text-4xl lg:text-5xl">
                One project.
                <br />
                <span className="text-lavender">Shipped end to end.</span>
              </h2>
              <p className="max-w-sm text-sm leading-relaxed text-muted sm:text-base">
                A public example of how I think about developer experience,
                compatibility, and release quality.
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.1} className="mt-10">
            <WorkCard />
          </Reveal>
        </SceneSection>

        {/* CONTACT */}
        <SceneSection
          id="contact"
          scene={chapters[4].scene}
          overlay="scene-overlay-soft"
          backgroundPosition="center"
        >
          <div className="grid gap-10 lg:grid-cols-[1fr_0.55fr] lg:items-end">
            <Reveal>
              <ContactBlock />
            </Reveal>
            <Reveal delay={0.12}>
              <div className="border-l border-border/60 pl-5 lg:pl-8">
                <p className="pixel-caption text-[9px] text-muted">NEXT MOVE</p>
                <p className="mt-3 font-mono text-sm leading-relaxed text-foreground/80">
                  &gt; Bring a hard problem.
                  <br />
                  &gt; Expect a clear plan.
                  <br />
                  &gt; Ship something worth keeping.
                </p>
                <div className="mt-6 flex flex-wrap gap-3">
                  <PixelButton
                    href={site.github}
                    variant="ghost"
                    size="small"
                    external
                  >
                    GitHub <span aria-hidden>&gt;</span>
                  </PixelButton>
                  <PixelButton
                    href={site.linkedin}
                    variant="ghost"
                    size="small"
                    external
                  >
                    LinkedIn <span aria-hidden>&gt;</span>
                  </PixelButton>
                </div>
              </div>
            </Reveal>
          </div>
        </SceneSection>
      </main>
      <SiteFooter />
    </>
  );
}
