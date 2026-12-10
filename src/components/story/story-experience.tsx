"use client";

import { useEffect, useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from "motion/react";
import { chapters } from "@/lib/site";
import { Character } from "@/components/pixel/character";
import { Particles } from "@/components/pixel/particles";
import { SiteFooter } from "@/components/site-footer";
import { SectionKicker } from "@/components/ui/section-kicker";
import { StaticPortfolio } from "@/components/sections/static-portfolio";
import {
  AboutBlock,
  ContactBlock,
  ExpertiseCards,
  HeroIntro,
  WorkCard,
} from "@/components/sections/content";

const CHAPTER_COUNT = chapters.length;
const STAGE_HEIGHT = `${CHAPTER_COUNT * 120}vh`;

function useDesktopExperience() {
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const query = window.matchMedia(
      "(min-width: 1024px) and (prefers-reduced-motion: no-preference)",
    );

    const update = () => setEnabled(query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);

  return enabled;
}

export function StoryExperience() {
  const enabled = useDesktopExperience();
  return enabled ? <PinnedStory /> : <StaticPortfolio />;
}

function SceneLayer({
  scene,
  index,
  progress,
}: {
  scene: string;
  index: number;
  progress: MotionValue<number>;
}) {
  const start = index / CHAPTER_COUNT;
  const end = (index + 1) / CHAPTER_COUNT;
  const isFirst = index === 0;
  const isLast = index === CHAPTER_COUNT - 1;

  const opacityInput = isFirst
    ? [0, 0.015, end - 0.035, end]
    : isLast
      ? [start, start + 0.03, 0.985, 1]
      : [start, start + 0.03, end - 0.03, end];
  const opacityOutput = isFirst
    ? [1, 1, 1, 0]
    : isLast
      ? [0, 1, 1, 1]
      : [0, 1, 1, 0];

  const opacity = useTransform(progress, opacityInput, opacityOutput);
  const scale = useTransform(progress, [start, end], [1.04, 1.1]);
  const x = useTransform(progress, [start, end], ["0%", "-2.5%"]);

  return (
    <motion.div
      aria-hidden
      className="absolute inset-0"
      style={{ opacity, scale, x }}
    >
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${scene})` }}
      />
    </motion.div>
  );
}

function SceneStack({ progress }: { progress: MotionValue<number> }) {
  return (
    <div aria-hidden className="absolute inset-0 z-0">
      {chapters.map((chapter, index) => (
        <SceneLayer
          key={chapter.id}
          scene={chapter.scene}
          index={index}
          progress={progress}
        />
      ))}
    </div>
  );
}

function Hud({
  active,
  progress,
}: {
  active: number;
  progress: MotionValue<number>;
}) {
  const scaleX = useTransform(progress, [0, 1], [0, 1]);
  const chapter = chapters[active];

  return (
    <>
      <div className="pointer-events-none absolute inset-x-0 top-0 z-40 border-b border-border/40 bg-gradient-to-b from-night/90 to-transparent px-5 py-5 sm:px-8">
        <div className="mx-auto flex max-w-[1400px] items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <span className="flex h-8 w-8 items-center justify-center border border-lavender/50 bg-panel/70 font-pixel text-[9px] text-lavender">
              H
            </span>
            <div className="hidden flex-col sm:flex">
              <span className="font-pixel text-[8px] text-foreground">
                HAMZA BALALA
              </span>
              <span className="pixel-caption mt-1 text-[8px] text-muted">
                SOFTWARE ENGINEER
              </span>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <span className="pixel-caption hidden text-[9px] text-muted sm:block">
              CHAPTER {String(active + 1).padStart(2, "0")} /{" "}
              {String(CHAPTER_COUNT).padStart(2, "0")}
            </span>
            <span className="pixel-caption text-[9px] text-lavender">
              {chapter.label}
            </span>
            <span className="h-2 w-2 animate-blink bg-mint" />
          </div>
        </div>
      </div>

      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-40 border-t border-border/40 bg-gradient-to-t from-night/95 via-night/60 to-transparent px-5 pb-5 pt-10 sm:px-8">
        <div className="mx-auto max-w-[1400px]">
          <div className="mb-3 flex items-center justify-between gap-4">
            <span className="pixel-caption text-[8px] text-muted">
              {active === CHAPTER_COUNT - 1 ? "SCROLL TO EXIT" : "SCROLL TO MOVE"}{" "}
              <span className="text-cyan">↓</span>
            </span>
            <div className="flex items-center gap-2">
              {chapters.map((item, index) => (
                <span
                  key={item.id}
                  className={`h-1.5 w-4 transition-colors ${
                    index === active ? "bg-lavender" : "bg-border-bright/50"
                  }`}
                />
              ))}
            </div>
            <span className="pixel-caption text-[8px] text-muted">
              {String(active + 1).padStart(2, "0")} /{" "}
              {String(CHAPTER_COUNT).padStart(2, "0")}
            </span>
          </div>
          <div className="h-1 w-full bg-border/70">
            <motion.div
              className="h-full origin-left bg-gradient-to-r from-cyan via-lavender to-pink"
              style={{ scaleX }}
            />
          </div>
        </div>
      </div>
    </>
  );
}

function SystemsPanel() {
  return (
    <div>
      <SectionKicker index="02" label="THE SYSTEMS" tone="gold" />
      <h2 className="mt-5 text-3xl font-semibold leading-tight tracking-[-0.03em] text-foreground sm:text-4xl">
        Built for speed.
        <br />
        <span className="text-lavender">Designed for people.</span>
      </h2>
      <p className="mt-3 max-w-lg text-sm leading-relaxed text-muted">
        The systems I reach for when a product needs to move fast without
        becoming fragile.
      </p>
      <ExpertiseCards compact className="mt-6" />
    </div>
  );
}

function WorkPanel() {
  return (
    <div>
      <SectionKicker index="03" label="THE PROOF" tone="pink" />
      <h2 className="mt-5 text-3xl font-semibold leading-tight tracking-[-0.03em] text-foreground sm:text-4xl">
        One project.
        <br />
        <span className="text-lavender">Shipped end to end.</span>
      </h2>
      <WorkCard compact className="mt-6" />
    </div>
  );
}

const panels = [
  <HeroIntro key="hero" />,
  <AboutBlock key="about" />,
  <SystemsPanel key="systems" />,
  <WorkPanel key="work" />,
  <ContactBlock key="contact" />,
];

function ScrollHint() {
  return (
    <div className="pointer-events-none absolute bottom-28 right-8 z-30 hidden items-center gap-3 lg:flex">
      <span className="pixel-caption text-[8px] text-muted">
        PRESS SCROLL
      </span>
      <span className="flex h-10 w-6 items-start justify-center border border-border-bright/70 p-1">
        <span className="h-2 w-1 animate-bounce bg-lavender" />
      </span>
    </div>
  );
}

function PinnedStory() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end end"],
  });
  const smooth = useSpring(scrollYProgress, {
    stiffness: 110,
    damping: 26,
    mass: 0.3,
  });
  const characterX = useTransform(smooth, [0, 1], ["0vw", "8vw"]);
  const [active, setActive] = useState(0);

  useMotionValueEvent(scrollYProgress, "change", (value) => {
    const index = Math.min(
      CHAPTER_COUNT - 1,
      Math.max(0, Math.floor(value * CHAPTER_COUNT)),
    );
    setActive((current) => (current === index ? current : index));
  });

  return (
    <>
      <main id="main">
        <section ref={ref} className="relative" style={{ height: STAGE_HEIGHT }}>
          <div className="sticky top-0 h-[100svh] overflow-hidden bg-night">
            <SceneStack progress={smooth} />

            <div aria-hidden className="scene-overlay absolute inset-0 z-10" />
            <div
              aria-hidden
              className="absolute inset-0 z-10 bg-gradient-to-b from-night/35 via-transparent to-night/80"
            />
            <div
              aria-hidden
              className="scanlines pointer-events-none absolute inset-0 z-10 opacity-50"
            />
            <Particles className="z-10" />

            <motion.div
              className="absolute bottom-[15.5%] left-[66%] z-20"
              style={{ x: characterX }}
            >
              <Character />
            </motion.div>

            <div className="relative z-30 flex h-full items-center px-5 pb-20 pt-24 sm:px-8 lg:px-16">
              <div className="w-full max-w-[min(760px,58vw)]">
                <div
                  aria-live="polite"
                  aria-atomic="true"
                  className="max-h-[calc(100svh-11rem)] overflow-y-auto pr-2 hide-scrollbar"
                >
                  <AnimatePresence mode="wait" initial={false}>
                    <motion.div
                      key={active}
                      initial={{ opacity: 0, y: 18 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -12 }}
                      transition={{
                        duration: 0.32,
                        ease: [0.16, 1, 0.3, 1],
                      }}
                    >
                      {panels[active]}
                    </motion.div>
                  </AnimatePresence>
                </div>
              </div>
            </div>

            {active < CHAPTER_COUNT - 1 && <ScrollHint />}
            <Hud active={active} progress={smooth} />
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
