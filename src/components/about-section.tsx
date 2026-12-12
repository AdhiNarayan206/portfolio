import Image from "next/image";
import { existsSync } from "node:fs";
import path from "node:path";
import type { CSSProperties } from "react";
import { Asterisk } from "@/components/icons";
import { about, experience, site, stats } from "@/content/site";

/** Keeps the framed fallback artwork if the portrait file is missing. */
function portraitExists() {
  const relative = site.portrait.replace(/^\//, "");
  return existsSync(path.join(process.cwd(), "public", relative));
}

export function AboutSection() {
  const hasPortrait = portraitExists();

  return (
    <section
      id="about"
      className="relative overflow-hidden bg-void py-20 text-paper md:py-28"
    >
      <div className="grid-lines-light pointer-events-none absolute inset-0 opacity-40" />
      <div className="pointer-events-none absolute -right-40 top-20 size-[30rem] rounded-full bg-accent/10 blur-3xl" />

      <div className="container-page relative">
        <div
          data-reveal
          className="flex flex-wrap items-center justify-between gap-3 border-b border-paper/15 pb-4"
        >
          <span className="label flex items-center gap-2 text-paper/55">
            <span className="size-2 bg-accent" />
            02 — {about.kicker}
          </span>
          <span className="label text-paper/35">
            {site.location} / Open to internships
          </span>
        </div>

        <div className="mt-10 grid gap-14 lg:grid-cols-[1.1fr_0.9fr] lg:gap-20">
          <div>
            <h2
              data-reveal
              className="display text-[clamp(2.7rem,6.4vw,5.6rem)]"
            >
              {about.headline[0]}
              <br />
              {about.headline[1]}{" "}
              <span className="serif block text-[0.82em] text-accent">
                {about.headline[2]}
              </span>
            </h2>

            <div className="mt-8 max-w-xl space-y-5 md:mt-10">
              {about.bio.map((paragraph, index) => (
                <p
                  key={index}
                  data-reveal
                  style={{ "--reveal-delay": `${index * 90}ms` } as CSSProperties}
                  className="pretty text-[0.98rem] leading-[1.75] text-paper/65 md:text-[1.05rem]"
                >
                  {paragraph}
                </p>
              ))}
            </div>

            <div
              data-reveal
              className="mt-8 flex max-w-xl gap-4 border-l-2 border-accent pl-4 md:mt-10"
            >
              <p className="pretty text-[1rem] leading-[1.6] text-paper/85 md:text-[1.12rem]">
                {about.closing}
              </p>
            </div>

            <div
              data-reveal
              className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-paper/15 pt-5"
            >
              <p className="serif text-2xl text-paper/80 md:text-3xl">
                — {site.name}
              </p>
              <a
                href={site.resume}
                target="_blank"
                rel="noreferrer"
                className="group inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.12em] text-paper/55 underline decoration-paper/20 underline-offset-[6px] transition-colors hover:text-accent hover:decoration-accent"
              >
                Full résumé
                <span className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5">
                  ↗
                </span>
              </a>
            </div>
          </div>

          {/* portrait / poster */}
          <div data-reveal className="relative mx-auto w-full max-w-sm lg:mx-0 lg:ml-auto">
            <div className="absolute -right-3 -top-3 z-10 rotate-6 border border-ink bg-accent px-3 py-2 text-ink">
              <p className="font-mono text-[8px] uppercase leading-[1.5] tracking-[0.14em]">
                {site.name}
                <br />
                no. 06 / 2026
              </p>
            </div>

            <div className="border border-paper/20 bg-[#141412] p-3">
              <div className="relative aspect-[4/5] overflow-hidden border border-paper/10 bg-[#141412]">
                {hasPortrait ? (
                  <>
                    <Image
                      src={site.portrait}
                      alt={`${site.name} — ${site.role}`}
                      fill
                      sizes="(min-width: 1024px) 24rem, (min-width: 640px) 24rem, 90vw"
                      className="object-cover object-center"
                    />
                    <div className="pointer-events-none absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-black/70 to-transparent" />
                    <div className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-black/80 to-transparent" />
                    <div className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-white/10" />
                  </>
                ) : (
                  <>
                    <div className="grid-lines-light absolute inset-0 opacity-60" />
                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_38%,rgba(255,145,0,0.16),transparent_60%)]" />

                    <div className="absolute left-1/2 top-[44%] size-[78%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent/15 blur-2xl" />

                    <div className="absolute left-1/2 top-[46%] w-[70%] aspect-square -translate-x-1/2 -translate-y-1/2">
                      <div className="poster-orb absolute inset-0 rounded-full opacity-90" />
                      <div className="spin-slow absolute -inset-[12%] rounded-full border border-dashed border-paper/30" />
                      <div className="absolute inset-0 grid place-items-center">
                        <span className="serif text-[9rem] leading-none text-ink/90">
                          a
                        </span>
                      </div>
                    </div>

                    <div className="halftone absolute inset-0 text-paper/30 opacity-30 [mask-image:linear-gradient(to_top,black,transparent_55%)]" />
                  </>
                )}

                <div className="absolute inset-x-4 top-4 flex items-start justify-between font-mono text-[8px] uppercase leading-[1.6] tracking-[0.14em] text-paper/50">
                  <span>
                    Subject
                    <br />
                    <span className="text-paper/80">CS undergrad</span>
                  </span>
                  <span className="text-right">
                    9.32° N
                    <br />
                    76.61° E
                  </span>
                </div>

                <div className="absolute inset-x-4 bottom-4 flex items-end justify-between gap-3">
                  <div>
                    <p className="font-mono text-[8px] uppercase tracking-[0.14em] text-paper/45">
                      Caption
                    </p>
                    <p className="mt-1 max-w-[13rem] text-[0.72rem] leading-[1.5] text-paper/75">
                      {about.portraitCaption}
                    </p>
                  </div>
                  <Asterisk className="size-8 shrink-0 text-accent" />
                </div>

                {!hasPortrait && (
                  <>
                    <div className="absolute left-1/2 top-0 h-full w-px -translate-x-1/2 bg-paper/10" />
                    <div className="absolute left-0 top-1/2 h-px w-full -translate-y-1/2 bg-paper/10" />
                  </>
                )}
              </div>

              <div className="flex items-center justify-between px-1 pb-0.5 pt-3 font-mono text-[8px] uppercase tracking-[0.14em] text-paper/40">
                <span>Fig. 01 — The human</span>
                <span className="flex items-center gap-1.5">
                  <span className="size-1.5 rounded-full bg-accent" />
                  Available
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* stats */}
        <div className="mt-16 grid grid-cols-2 border-y border-paper/15 md:mt-24 lg:grid-cols-4">
          {stats.map((stat, index) => (
            <div
              key={stat.label}
              data-reveal
              style={{ "--reveal-delay": `${index * 70}ms` } as CSSProperties}
              className="group border-paper/15 px-5 py-6 even:border-l lg:border-l lg:first:border-l-0 lg:px-7 lg:py-8"
            >
              <p className="display text-[clamp(2.4rem,4vw,3.6rem)] transition-colors group-hover:text-accent">
                {stat.value}
              </p>
              <p className="mt-2 max-w-[15ch] font-mono text-[9px] uppercase leading-[1.5] tracking-[0.1em] text-paper/45">
                {stat.label}
              </p>
            </div>
          ))}
        </div>

        {/* experience */}
        <div className="mt-16 grid gap-8 md:mt-24 lg:grid-cols-[0.6fr_1.4fr] lg:gap-16">
          <div data-reveal>
            <p className="label text-paper/40">A short history</p>
            <h3 className="display mt-3 text-3xl md:text-4xl">
              Where I&apos;ve
              <br />
              <span className="serif text-accent">been.</span>
            </h3>
            <p className="mt-4 max-w-xs text-[0.9rem] leading-[1.65] text-paper/50">
              {about.historyNote}
            </p>
          </div>

          <div className="border-t border-paper/15">
            {experience.map((item) => (
              <div
                key={`${item.years}-${item.role}`}
                data-reveal
                className="group grid gap-2 border-b border-paper/15 py-5 transition-colors hover:bg-paper/[0.03] md:grid-cols-[8.5rem_1fr_auto] md:gap-6 md:py-6"
              >
                <span className="font-mono text-[9px] uppercase tracking-[0.1em] text-paper/40">
                  {item.years}
                </span>
                <div>
                  <p className="text-[1.02rem] font-medium leading-snug transition-colors group-hover:text-accent">
                    {item.role}
                  </p>
                  <p className="mt-1 text-[0.85rem] leading-[1.5] text-paper/45">
                    {item.note}
                  </p>
                </div>
                <span className="font-mono text-[9px] uppercase tracking-[0.1em] text-paper/35 md:text-right">
                  {item.company}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
