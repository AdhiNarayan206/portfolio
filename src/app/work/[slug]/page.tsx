import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { CSSProperties } from "react";
import { ArrowUpRight, Asterisk } from "@/components/icons";
import { Marquee } from "@/components/marquee";
import { ProjectArt } from "@/components/project-art";
import {
  getNextProject,
  getProject,
  projects,
  site,
  type Project,
} from "@/content/site";

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

// Every case study is fully driven by its slug, so let this route block
// instead of trying to build a shared instant-navigation shell.
export const instant = false;

export async function generateMetadata({
  params,
}: PageProps<"/work/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);

  if (!project) return { title: "Case study not found" };

  return {
    title: `${project.name} — ${project.tagline}`,
    description: project.summary,
    alternates: { canonical: `/work/${project.slug}` },
    openGraph: {
      title: `${project.name} — ${project.tagline}`,
      description: project.summary,
      type: "article",
      url: `/work/${project.slug}`,
    },
  };
}

function MetaItem({ label, value }: { label: string; value: string }) {
  return (
    <div className="border-ink/15 px-0 py-4 md:border-l md:px-6 md:first:border-l-0 md:first:pl-0">
      <p className="label text-ink/40">{label}</p>
      <p className="mt-1.5 text-[0.92rem] leading-[1.45]">{value}</p>
    </div>
  );
}

export default async function CaseStudyPage({
  params,
}: PageProps<"/work/[slug]">) {
  const { slug } = await params;
  const project = getProject(slug);

  if (!project) notFound();

  const next = getNextProject(slug);

  return (
    <main className="bg-paper">
      <article>
        <header className="container-page pt-28 md:pt-36">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-ink/15 pb-4">
            <Link
              href="/#work"
              className="group inline-flex items-center gap-2 font-mono text-[9px] uppercase tracking-[0.12em] text-ink/50 transition-colors hover:text-ink"
            >
              <span className="transition-transform duration-300 group-hover:-translate-x-1">
                ←
              </span>
              All work
            </Link>
            <span className="label text-ink/35">
              Case study — {project.year}
            </span>
          </div>

          <div className="mt-9 grid gap-6 lg:grid-cols-[1fr_22rem] lg:items-end lg:gap-12">
            <h1 className="display text-[clamp(3.6rem,11vw,9rem)]">
              {project.name}
              <span className="text-ember">.</span>
            </h1>
            <div className="lg:pb-2">
              <p className="serif text-[clamp(1.6rem,3vw,2.2rem)] leading-[1.15] text-ember">
                {project.tagline}
              </p>
              <p className="pretty mt-3 text-[0.92rem] leading-[1.65] text-ink/55">
                {project.summary}
              </p>
            </div>
          </div>

          <div className="mt-9 grid grid-cols-2 border-y border-ink/15 md:mt-12 md:grid-cols-4">
            <MetaItem label="Role" value={project.role} />
            <MetaItem label="Timeline" value={project.timeline} />
            <MetaItem label="Sector" value={project.sector} />
            <MetaItem label="Stack" value={project.stack.join(" / ")} />
          </div>

          <div className="case-art-frame mt-10 overflow-hidden md:mt-14">
            <div className="aspect-[4/3] md:aspect-[16/11]">
              <ProjectArt project={project} compact className="md:hidden" />
              <ProjectArt project={project} className="hidden md:block" />
            </div>
          </div>
          <div className="mt-3 flex flex-wrap items-center justify-between gap-2 font-mono text-[8px] uppercase tracking-[0.12em] text-ink/35">
            <span>
              Fig. 01 — {project.name} / {project.sector}
            </span>
            <span>Built, tested, written up</span>
          </div>
        </header>

        <Marquee
          items={[project.sector, project.role, ...project.stack, project.year]}
          variant="paper"
          className="mt-14 md:mt-20"
        />

        <div className="container-page">
          <section className="mt-16 grid gap-8 md:mt-24 lg:grid-cols-[13rem_1fr] lg:gap-16">
            <div data-reveal>
              <p className="label flex items-center gap-2 text-ink/40">
                <span className="size-2 bg-accent" />
                01 — The brief
              </p>
            </div>
            <div data-reveal style={{ "--reveal-delay": "80ms" } as CSSProperties}>
              <p className="pretty max-w-3xl text-[clamp(1.35rem,2.8vw,2.15rem)] leading-[1.4] tracking-[-0.03em] text-ink/85">
                {project.challenge}
              </p>
            </div>
          </section>

          <section className="mt-16 grid gap-8 md:mt-24 lg:grid-cols-[13rem_1fr] lg:gap-16">
            <div data-reveal>
              <p className="label flex items-center gap-2 text-ink/40">
                <span className="size-2 bg-accent" />
                02 — The approach
              </p>
              <p className="mt-4 max-w-[16rem] text-[0.85rem] leading-[1.6] text-ink/45">
                Three decisions that did most of the work.
              </p>
            </div>

            <div className="border-t border-ink/15">
              {project.approach.map((step, index) => (
                <div
                  key={step.title}
                  data-reveal
                  style={{ "--reveal-delay": `${index * 70}ms` } as CSSProperties}
                  className="group grid gap-3 border-b border-ink/15 py-7 transition-colors hover:bg-ink/[0.025] md:grid-cols-[3rem_1fr] md:gap-6 md:py-9"
                >
                  <span className="font-mono text-[9px] tracking-[0.1em] text-ink/30">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <h2 className="text-[1.5rem] font-medium leading-[1.1] tracking-[-0.035em] transition-colors group-hover:text-ember md:text-[1.9rem]">
                      {step.title}
                    </h2>
                    <p className="pretty mt-3 max-w-2xl text-[0.92rem] leading-[1.7] text-ink/55 md:text-[0.98rem]">
                      {step.body}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>

        <section className="mt-16 bg-void py-16 text-paper md:mt-24 md:py-24">
          <div className="container-page">
            <div className="grid gap-10 lg:grid-cols-[13rem_1fr] lg:gap-16">
              <div data-reveal>
                <p className="label flex items-center gap-2 text-paper/40">
                  <span className="size-2 bg-accent" />
                  03 — The outcome
                </p>
              </div>

              <div>
                <div className="grid grid-cols-1 border-t border-paper/15 sm:grid-cols-3">
                  {project.outcomes.map((outcome, index) => (
                    <div
                      key={outcome.label}
                      data-reveal
                      style={{ "--reveal-delay": `${index * 80}ms` } as CSSProperties}
                      className="border-b border-paper/15 py-6 sm:border-b-0 sm:border-l sm:px-7 sm:first:border-l-0 sm:first:pl-0"
                    >
                      <p className="display text-[clamp(3rem,6vw,5rem)] text-accent">
                        {outcome.value}
                      </p>
                      <p className="mt-2 max-w-[16ch] font-mono text-[9px] uppercase leading-[1.5] tracking-[0.1em] text-paper/50">
                        {outcome.label}
                      </p>
                    </div>
                  ))}
                </div>

                <figure
                  data-reveal
                  className="mt-12 border-t border-paper/15 pt-8 md:mt-16"
                >
                  <Asterisk className="size-8 text-accent" />
                  <p className="mt-5 font-mono text-[9px] uppercase tracking-[0.12em] text-paper/45">
                    {project.reflection.label}
                  </p>
                  <blockquote className="serif mt-3 max-w-3xl text-[clamp(1.5rem,3.2vw,2.6rem)] leading-[1.25] text-paper/90">
                    “{project.reflection.text}”
                  </blockquote>
                  <figcaption className="mt-5 font-mono text-[9px] uppercase tracking-[0.12em] text-paper/45">
                    {site.name} — {project.role}
                  </figcaption>
                </figure>
              </div>
            </div>
          </div>
        </section>

        <section className="container-page pb-20 pt-16 md:pb-28 md:pt-24">
          <div
            data-reveal
            className="flex flex-wrap items-center justify-between gap-3 border-b border-ink/15 pb-4"
          >
            <span className="label text-ink/40">Next case study</span>
            <span className="label text-ink/30">
              {String(
                projects.findIndex((item) => item.slug === next.slug) + 1,
              ).padStart(2, "0")}{" "}
              / {String(projects.length).padStart(2, "0")}
            </span>
          </div>

          <NextProjectLink project={next} />

          <div className="mt-12 flex flex-wrap items-center justify-between gap-4">
            <Link
              href="/#work"
              className="group inline-flex items-center gap-2 font-mono text-[9px] uppercase tracking-[0.12em] text-ink/50 transition-colors hover:text-ink"
            >
              <span className="transition-transform duration-300 group-hover:-translate-x-1">
                ←
              </span>
              Back to all work
            </Link>
            <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
              {project.url && (
                <a
                  href={project.url}
                  target="_blank"
                  rel="noreferrer"
                  className="group inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.12em] underline decoration-ink/25 underline-offset-[6px] transition-colors hover:text-ember"
                >
                  Source on GitHub
                  <ArrowUpRight className="size-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </a>
              )}
              <Link
                href="/#contact"
                className="group inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.12em] underline decoration-ink/25 underline-offset-[6px] transition-colors hover:text-ember"
              >
                Get in touch
                <ArrowUpRight className="size-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </Link>
            </div>
          </div>
        </section>
      </article>
    </main>
  );
}

function NextProjectLink({ project }: { project: Project }) {
  return (
    <Link
      href={`/work/${project.slug}`}
      className="group mt-8 grid items-center gap-6 md:grid-cols-[1fr_18rem] md:gap-10"
    >
      <div>
        <h2 className="display text-[clamp(3rem,9vw,7rem)] transition-colors group-hover:text-ember">
          {project.name}
        </h2>
        <p className="mt-2 text-[0.95rem] text-ink/55">{project.tagline}</p>
        <span className="mt-5 inline-flex items-center gap-2 font-mono text-[9px] uppercase tracking-[0.12em] text-ink/40">
          View case study
          <span className="grid size-8 place-items-center rounded-full border border-ink/20 transition-all duration-300 group-hover:rotate-45 group-hover:border-accent group-hover:bg-accent group-hover:text-ink">
            <ArrowUpRight className="size-3.5" />
          </span>
        </span>
      </div>

      <div className="hidden border border-ink/15 md:block">
        <div className="aspect-[4/3]">
          <ProjectArt project={project} />
        </div>
      </div>
    </Link>
  );
}
