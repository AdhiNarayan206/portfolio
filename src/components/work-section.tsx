"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { gsap } from "gsap";
import { ArrowUpRight, Asterisk } from "@/components/icons";
import { ProjectArt } from "@/components/project-art";
import { projects, site, type Project } from "@/content/site";
import { cn } from "@/lib/utils";

export function WorkSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const previewRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState<Project | null>(null);
  const [canPreview, setCanPreview] = useState(false);

  useEffect(() => {
    const query = window.matchMedia("(hover: hover) and (pointer: fine)");
    const update = () => setCanPreview(query.matches && window.innerWidth >= 960);
    update();
    query.addEventListener("change", update);
    window.addEventListener("resize", update);
    return () => {
      query.removeEventListener("change", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  useEffect(() => {
    const section = sectionRef.current;
    const preview = previewRef.current;
    if (!section || !preview) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const xTo = gsap.quickTo(preview, "x", {
      duration: 0.7,
      ease: "power3",
    });
    const yTo = gsap.quickTo(preview, "y", {
      duration: 0.7,
      ease: "power3",
    });
    const rotateTo = gsap.quickTo(preview, "rotate", {
      duration: 0.8,
      ease: "power3",
    });

    const onPointerMove = (event: PointerEvent) => {
      const width = preview.offsetWidth;
      const height = preview.offsetHeight;
      xTo(event.clientX - width / 2);
      yTo(event.clientY - height / 2);
      rotateTo(gsap.utils.clamp(-7, 7, event.movementX * 0.55));
    };

    section.addEventListener("pointermove", onPointerMove);
    return () => section.removeEventListener("pointermove", onPointerMove);
  }, []);

  return (
    <section
      ref={sectionRef}
      id="work"
      className="relative overflow-hidden bg-paper py-20 md:py-28"
      onPointerLeave={() => setActive(null)}
    >
      <Asterisk className="pointer-events-none absolute -right-20 top-16 size-72 text-ink/[0.035]" />

      <div className="container-page">
        <div
          data-reveal
          className="flex flex-wrap items-center justify-between gap-3 border-b border-ink/15 pb-4"
        >
          <span className="label flex items-center gap-2 text-ink/50">
            <span className="size-2 bg-accent" />
            01 — Selected work
          </span>
          <span className="label text-ink/35">
            {projects.length.toString().padStart(2, "0")} case studies / 2024—26
          </span>
        </div>

        <div className="mt-8 grid gap-6 md:mt-10 lg:grid-cols-[1fr_20rem] lg:items-end lg:gap-12">
          <h2
            data-reveal
            className="display max-w-4xl text-[clamp(2.8rem,7.2vw,6.5rem)]"
          >
            Work that
            <br />
            <span className="serif text-ember">holds up.</span>
          </h2>
          <p
            data-reveal
            style={{ "--reveal-delay": "120ms" } as CSSProperties}
            className="pretty max-w-sm justify-self-end text-[0.92rem] leading-[1.65] text-ink/60"
          >
            Three projects where the schema, the API and the model all had to
            agree. Each case study explains the decisions — not just the
            screenshots.
          </p>
        </div>

        <div className="mt-12 md:mt-16">
          {projects.map((project, index) => (
            <Link
              key={project.slug}
              href={`/work/${project.slug}`}
              className="work-row group grid-cols-[1fr_auto] items-start lg:grid-cols-[2.5rem_1fr_15rem_4rem_3rem] lg:items-center lg:gap-6"
              onPointerEnter={() => setActive(project)}
              aria-label={`${project.name} — ${project.tagline}. View case study.`}
            >
              <span className="label hidden text-ink/35 transition-colors group-hover:text-paper/45 lg:block">
                {String(index + 1).padStart(2, "0")}
              </span>

              <div className="min-w-0">
                <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
                  <h3 className="work-row__title display text-[clamp(2.3rem,5.2vw,4.6rem)]">
                    {project.name}
                  </h3>
                  <span className="label text-ink/40 transition-colors group-hover:text-paper/45 lg:hidden">
                    {project.year}
                  </span>
                </div>
                <p className="mt-1.5 text-[0.9rem] text-ink/55 transition-colors group-hover:text-paper/60 md:text-[0.98rem]">
                  {project.tagline}
                </p>

                <div className="work-row__thumb mt-5 max-w-sm border border-ink/10 md:hidden">
                  <div className="aspect-[4/3]">
                    <ProjectArt project={project} compact />
                  </div>
                </div>
              </div>

              <div className="work-row__tags hidden items-center gap-2 font-mono text-[9px] uppercase tracking-[0.12em] text-ink/40 transition-colors md:flex">
                {project.stack.slice(0, 3).map((item) => (
                  <span
                    key={item}
                    className="rounded-full border border-ink/15 px-2.5 py-1 group-hover:border-paper/25"
                  >
                    {item}
                  </span>
                ))}
              </div>

              <span className="label hidden text-ink/35 transition-colors group-hover:text-paper/45 lg:block">
                {project.year}
              </span>

              <span className="work-row__arrow grid size-10 place-items-center justify-self-end rounded-full border border-ink/25 md:size-12">
                <ArrowUpRight className="size-4 md:size-[1.1rem]" />
              </span>
            </Link>
          ))}
        </div>

        <div className="mt-9 flex flex-wrap items-center justify-between gap-4">
          <p
            data-reveal
            className="font-mono text-[9px] uppercase tracking-[0.12em] text-ink/40"
          >
            Source for all three is on GitHub — schema, APIs and the parts that
            broke.
          </p>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            <a
              href={site.github}
              target="_blank"
              rel="noreferrer"
              className="group inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.12em] underline decoration-ink/25 underline-offset-[6px] transition-colors hover:text-ember"
            >
              Browse the repos
              <ArrowUpRight className="size-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>
            <Link
              href="/#contact"
              className="group inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.12em] underline decoration-ink/25 underline-offset-[6px] transition-colors hover:text-ember"
            >
              Hiring for 2026?
              <ArrowUpRight className="size-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </Link>
          </div>
        </div>
      </div>

      {/* cursor-following preview */}
      <div
        ref={previewRef}
        className={cn(
          "pointer-events-none fixed left-0 top-0 z-30 w-[25rem] will-change-transform",
          canPreview ? "lg:block" : "hidden",
        )}
        aria-hidden="true"
      >
        <div
          className={cn(
            "origin-center rotate-[-4deg] border border-ink/20 bg-paper p-2 shadow-[14px_14px_0_rgba(35,35,35,0.12)] transition-all duration-300",
            active ? "scale-100 opacity-100" : "scale-90 opacity-0",
          )}
        >
          <div className="relative aspect-[4/3] overflow-hidden">
            {active && <ProjectArt project={active} />}
            <span className="absolute bottom-2 left-2 z-10 flex items-center gap-1.5 bg-paper px-2.5 py-1.5 font-mono text-[8px] uppercase tracking-[0.12em]">
              View case study
              <ArrowUpRight className="size-2.5" />
            </span>
          </div>
          <div className="flex items-center justify-between px-1 pb-1 pt-2.5 font-mono text-[8px] uppercase tracking-[0.12em] text-ink/50">
            <span>{active?.sector ?? "Selected work"}</span>
            <span>{active?.year ?? "2024—26"}</span>
          </div>
        </div>
      </div>
    </section>
  );
}
