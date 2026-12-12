"use client";

import { useLayoutEffect, useRef } from "react";
import { gsap } from "gsap";
import { ArrowDown, ArrowUpRight, Asterisk } from "@/components/icons";
import { LocalTime } from "@/components/local-time";
import { Magnetic } from "@/components/magnetic";
import { RotatingBadge } from "@/components/rotating-badge";
import { hero, site } from "@/content/site";

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    if (reduced) return;

    const finePointer = window.matchMedia(
      "(hover: hover) and (pointer: fine)",
    ).matches;

    if (!finePointer) return;

    const layers = Array.from(
      section.querySelectorAll<HTMLElement>("[data-depth]"),
    ).map((node) => ({
      depth: Number(node.dataset.depth ?? 1),
      x: gsap.quickTo(node, "x", { duration: 0.9, ease: "power3" }),
      y: gsap.quickTo(node, "y", { duration: 0.9, ease: "power3" }),
    }));

    const onPointerMove = (event: PointerEvent) => {
      const rect = section.getBoundingClientRect();
      const x = (event.clientX - rect.left) / rect.width - 0.5;
      const y = (event.clientY - rect.top) / rect.height - 0.5;

      layers.forEach((layer) => {
        layer.x(x * 18 * layer.depth);
        layer.y(y * 18 * layer.depth);
      });
    };

    section.addEventListener("pointermove", onPointerMove);

    return () => {
      section.removeEventListener("pointermove", onPointerMove);
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      id="home"
      className="relative flex min-h-[100svh] flex-col overflow-hidden pt-24 md:pt-28"
    >
      {/* atmosphere */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="dot-grid absolute inset-0 opacity-60 [mask-image:radial-gradient(90%_80%_at_50%_20%,black,transparent_78%)]" />
        <div className="hero-glow absolute -right-40 top-0 h-[38rem] w-[38rem] rounded-full opacity-60 md:-right-20" />
        <div className="absolute left-[6%] top-[18%] size-2 rounded-full bg-accent" />
        <div className="absolute left-[52%] top-[12%] hidden size-1.5 rounded-full bg-ink/25 md:block" />
        <div className="absolute bottom-[22%] left-[44%] size-1 rounded-full bg-ink/30" />
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-b from-transparent to-paper" />
        <Asterisk className="absolute -bottom-10 -left-12 size-64 text-ink/[0.045]" />
      </div>

      <div className="container-page relative flex flex-1 flex-col justify-center gap-14 pb-10 pt-8 lg:grid lg:grid-cols-[1.08fr_0.92fr] lg:items-center lg:gap-8 lg:pb-14 lg:pt-6">
        <div className="relative z-10 max-w-2xl">
          <div
            data-hero-fade
            style={{ animationDelay: "0.45s" }}
            className="flex flex-wrap items-center gap-x-4 gap-y-2"
          >
            <span className="label flex items-center gap-2 text-ink/55">
              <span className="size-2 bg-accent" />
              {hero.kicker}
            </span>
            <span className="hidden h-px w-10 bg-ink/20 sm:block" />
            <span className="label hidden text-ink/45 sm:block">
              Portfolio / 2026
            </span>
          </div>

          <h1 className="display mt-6 text-[clamp(3.5rem,11vw,8.75rem)] md:mt-8">
            <span className="block overflow-hidden pb-[0.06em]">
              <span className="hero-line-inner block">
                {hero.headline[0]}
              </span>
            </span>
            <span className="mt-1 block overflow-hidden pb-[0.12em] md:mt-2">
              <span className="hero-line-inner hero-line--2 serif block text-[0.66em] leading-[0.92] tracking-[-0.035em] text-ember">
                {hero.headline[1]}
              </span>
            </span>
          </h1>

          <p
            data-hero-fade
            style={{ animationDelay: "0.55s" }}
            className="pretty mt-6 max-w-[46ch] text-[0.95rem] leading-[1.65] text-ink/70 md:mt-8 md:text-[1.06rem]"
          >
            {hero.intro}
          </p>

          <div
            data-hero-fade
            style={{ animationDelay: "0.68s" }}
            className="mt-8 flex flex-wrap items-center gap-3 md:mt-10"
          >
            <Magnetic strength={8}>
              <a href={hero.primaryCta.href} className="btn btn--dark">
                {hero.primaryCta.label}
                <ArrowDown className="size-4" />
              </a>
            </Magnetic>
            <Magnetic strength={8}>
              <a
                href={site.resume}
                target="_blank"
                rel="noreferrer"
                className="group inline-flex items-center gap-2 px-2 py-3 font-mono text-[10px] uppercase tracking-[0.12em] underline-offset-[6px] transition-colors hover:text-ember hover:underline"
              >
                <span className="size-1.5 rounded-full bg-accent" />
                {hero.secondaryCta.label}
                <ArrowUpRight className="size-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </a>
            </Magnetic>
          </div>

          <div
            data-hero-fade
            style={{ animationDelay: "0.8s" }}
            className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-ink/10 pt-5 md:mt-10"
          >
            <span className="flex items-center gap-2 font-mono text-[9px] uppercase tracking-[0.12em] text-ink/60">
              <span className="status-dot" />
              {site.availabilityNote}
            </span>
            <span className="font-mono text-[9px] uppercase tracking-[0.12em] text-ink/40">
              Replies within 48 hours
            </span>
          </div>
        </div>

        {/* poster */}
        <div className="relative mx-auto w-full max-w-[24rem] pb-10 lg:mr-4 lg:max-w-[26rem] lg:pb-8">
          <div
            data-hero-art
            className="relative rounded-[2px] border border-ink bg-ink p-2.5 text-paper shadow-[14px_14px_0_rgba(35,35,35,0.09)] md:p-3"
          >
            <div className="border border-paper/15">
              <div className="flex items-center justify-between border-b border-paper/15 px-3 py-2.5 md:px-4">
                <span className="font-mono text-[9px] uppercase tracking-[0.16em]">
                  {site.name}®
                </span>
                <span className="font-mono text-[8px] uppercase tracking-[0.16em] text-paper/45">
                  Portfolio — 2026
                </span>
              </div>

              <div className="relative overflow-hidden">
                <div
                  className="relative aspect-[4/5]"
                  style={{ containerType: "inline-size" }}
                >
                  <div className="dot-grid-light absolute inset-0 opacity-30" />
                  <div className="absolute inset-x-3 top-3 flex items-start justify-between">
                    <span className="art-label text-paper/55">
                      APIs
                      <br />
                      Schemas
                      <br />
                      Models
                    </span>
                    <Asterisk className="size-4 text-accent" />
                  </div>

                  <div
                    data-depth="1.6"
                    className="absolute left-1/2 top-[46%] aspect-square w-[64%] -translate-x-1/2 -translate-y-1/2"
                  >
                    <div className="poster-orb absolute inset-0 rounded-full" />
                    <div className="spin-slow-reverse absolute -inset-[9%] rounded-full border border-dashed border-paper/20" />
                  </div>

                  <span
                    data-depth="2.2"
                    className="pointer-events-none absolute left-1/2 top-[45%] -translate-x-1/2 -translate-y-1/2 font-serif italic leading-none text-ink"
                    style={{ fontSize: "40cqw" }}
                    aria-hidden="true"
                  >
                    a.
                  </span>

                  <div className="absolute inset-x-3 bottom-3">
                    <div className="flex items-end justify-between gap-3">
                      <div>
                        <p className="font-mono text-[8px] uppercase tracking-[0.16em] text-paper/45">
                          Computer science
                        </p>
                        <p className="mt-1 text-[1.05rem] font-medium leading-[1.05] tracking-[-0.03em] md:text-[1.2rem]">
                          Backend
                          <br />
                          <span className="font-serif italic text-accent">
                            &amp; ML
                          </span>
                        </p>
                      </div>
                      <div className="flex items-end gap-[3px]" aria-hidden="true">
                        {[10, 18, 8, 24, 14, 6, 20, 12, 26, 9, 16, 7].map(
                          (height, index) => (
                            <span
                              key={index}
                              className="w-[2px] bg-paper/55"
                              style={{ height }}
                            />
                          ),
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-between border-t border-paper/15 px-3 py-2.5 md:px-4">
                <span className="font-mono text-[8px] uppercase tracking-[0.14em] text-paper/45">
                  {site.location}
                </span>
                <span className="font-mono text-[8px] uppercase tracking-[0.14em] text-paper/45">
                  9.32° N / 76.61° E
                </span>
              </div>
            </div>
          </div>

          <div
            data-depth="2.8"
            className="
              bob absolute right-2 top-10 rotate-[-6deg] border border-ink bg-paper px-3 py-2 text-ink shadow-[4px_4px_0_rgba(35,35,35,0.14)] md:-right-8
            "
          >
            <p className="font-mono text-[8px] uppercase leading-[1.5] tracking-[0.14em]">
              <span className="mr-1.5 inline-block size-1.5 rounded-full bg-accent" />
              Open to
              <br />
              internships
            </p>
          </div>

          <RotatingBadge className="absolute -bottom-2 left-2 shadow-[6px_6px_0_rgba(35,35,35,0.08)] md:-left-8" />

          <div
            data-depth="1.2"
            className="absolute -bottom-6 right-0 hidden w-32 rotate-[3deg] border border-ink/20 bg-paper-dim/80 px-3 py-2 backdrop-blur-sm sm:block"
          >
            <p className="font-mono text-[8px] uppercase leading-[1.6] tracking-[0.12em] text-ink/55">
              Currently
              <br />
              <span className="text-ink">Third year, CSE</span>
              <br />
              in Kerala
            </p>
          </div>
        </div>
      </div>

      <div className="container-page relative mt-auto">
        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-ink/15 py-5">
          <span className="flex items-center gap-2.5 font-mono text-[9px] uppercase tracking-[0.14em] text-ink/50">
            <ArrowDown className="scroll-cue size-3.5 text-ink" />
            {hero.note}
          </span>
          <span className="hidden font-mono text-[9px] uppercase tracking-[0.14em] text-ink/40 md:block">
            Backend / Data / ML
          </span>
          <span className="flex items-center gap-2 font-mono text-[9px] uppercase tracking-[0.14em] text-ink/50">
            {site.location}
            <span className="text-ink/20">—</span>
            <LocalTime timeZone={site.timeZone} /> local
          </span>
        </div>
      </div>
    </section>
  );
}
