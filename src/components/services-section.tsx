import Link from "next/link";
import type { CSSProperties } from "react";
import { ArrowUpRight, Asterisk } from "@/components/icons";
import { learning, services, site, toolkit } from "@/content/site";

export function ServicesSection() {
  return (
    <section id="stack" className="relative overflow-hidden bg-paper py-20 md:py-28">
      <div className="dot-grid pointer-events-none absolute inset-0 opacity-30 [mask-image:radial-gradient(80%_60%_at_20%_20%,black,transparent)]" />

      <div className="container-page relative">
        <div
          data-reveal
          className="flex flex-wrap items-center justify-between gap-3 border-b border-ink/15 pb-4"
        >
          <span className="label flex items-center gap-2 text-ink/50">
            <span className="size-2 bg-accent" />
            03 — Stack
          </span>
          <span className="label text-ink/35">Backend first, ML close behind</span>
        </div>

        <div className="mt-8 grid gap-6 md:mt-10 lg:grid-cols-[1fr_20rem] lg:items-end lg:gap-12">
          <h2
            data-reveal
            className="display max-w-4xl text-[clamp(2.8rem,7.2vw,6.5rem)]"
          >
            Tools I
            <br />
            <span className="serif text-ember">reach for.</span>
          </h2>
          <p
            data-reveal
            style={{ "--reveal-delay": "120ms" } as CSSProperties}
            className="pretty max-w-sm justify-self-end text-[0.92rem] leading-[1.65] text-ink/60"
          >
            Not a list copied from a job ad — the things I actually ship with,
            from the schema to the model to the endpoint that serves it.
          </p>
        </div>

        <div className="mt-14 grid gap-12 lg:mt-20 lg:grid-cols-[0.72fr_1.28fr] lg:gap-20">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <div className="availability-card relative border border-ink/20 bg-paper-dim/70 p-6">
              <span className="absolute -right-3 -top-3 rotate-6 border border-ink bg-accent px-3 py-1.5 font-mono text-[8px] uppercase tracking-[0.12em] text-ink">
                Open to internships
              </span>
              <Asterisk className="size-8 text-ember" />
              <p className="mt-6 text-[1.35rem] font-medium leading-[1.15] tracking-[-0.03em]">
                Good systems are a series of small, boring decisions.
              </p>
              <p className="mt-3 text-[0.9rem] leading-[1.65] text-ink/55">
                A schema that says what it means, one obvious way to do a thing,
                and logs that tell the truth. The interesting work is in the
                edges — double writes, expiry dates, the second approval.
              </p>

              <div className="mt-6 flex items-center gap-2 border-t border-ink/10 pt-4">
                <span className="status-dot" />
                <span className="font-mono text-[9px] uppercase tracking-[0.1em] text-ink/55">
                  {site.availabilityNote}
                </span>
              </div>

              <Link
                href="/#work"
                className="group mt-6 inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.12em] underline decoration-ink/25 underline-offset-[6px] transition-colors hover:text-ember"
              >
                See it in the projects
                <ArrowUpRight className="size-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </Link>
            </div>

            <div className="mt-8 border-t border-ink/15">
              <p className="label pb-2 pt-4 text-ink/40">Learning next</p>
              {learning.map((item, index) => (
                <div
                  key={item}
                  className="group flex items-baseline gap-4 border-b border-ink/10 py-2.5"
                >
                  <span className="font-mono text-[9px] tracking-[0.1em] text-ink/30">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="text-[0.9rem] font-medium transition-colors group-hover:text-ember">
                    {item}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="border-t border-ink/15">
            {services.map((service, index) => (
              <article
                key={service.title}
                data-reveal
                style={{ "--reveal-delay": `${index * 60}ms` } as CSSProperties}
                className="group grid gap-4 border-b border-ink/15 py-7 transition-colors hover:bg-ink/[0.025] md:grid-cols-[3rem_1fr_9rem] md:gap-6 md:py-9"
              >
                <span className="font-mono text-[9px] tracking-[0.1em] text-ink/30">
                  {String(index + 1).padStart(2, "0")}
                </span>

                <div>
                  <h3 className="text-[1.65rem] font-medium leading-[1.05] tracking-[-0.035em] transition-colors group-hover:text-ember md:text-[2rem]">
                    {service.title}
                  </h3>
                  <p className="pretty mt-3 max-w-xl text-[0.92rem] leading-[1.7] text-ink/55">
                    {service.body}
                  </p>
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {service.tags.map((tag) => (
                      <span key={tag} className="chip text-ink/55">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                <span className="hidden justify-self-end md:block">
                  <span className="grid size-10 place-items-center rounded-full border border-ink/20 transition-all duration-300 group-hover:rotate-45 group-hover:border-accent group-hover:bg-accent">
                    <ArrowUpRight className="size-4" />
                  </span>
                </span>
              </article>
            ))}
          </div>
        </div>

        {/* full toolkit */}
        <div
          data-reveal
          className="mt-16 border-t border-ink/15 pt-6 md:mt-24"
        >
          <div className="flex flex-wrap items-center justify-between gap-3">
            <p className="label text-ink/40">Also in the toolkit</p>
            <p className="font-mono text-[9px] uppercase tracking-[0.1em] text-ink/30">
              Working knowledge / 2026
            </p>
          </div>
          <ul className="mt-5 grid grid-cols-2 border-t border-ink/10 sm:grid-cols-4 lg:grid-cols-7">
            {toolkit.map((tool) => (
              <li
                key={tool}
                className="group flex items-center justify-between border-b border-ink/10 px-1 py-3.5 even:border-l sm:border-l sm:first:border-l-0"
              >
                <span className="font-mono text-[9px] uppercase tracking-[0.08em] text-ink/60 transition-colors group-hover:text-ink">
                  {tool}
                </span>
                <span className="font-mono text-[8px] text-ink/20 transition-colors group-hover:text-accent">
                  ✳
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
