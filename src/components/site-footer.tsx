import Link from "next/link";
import { ArrowUpRight, DitherMark } from "@/components/icons";
import { LocalTime } from "@/components/local-time";
import { nav, site } from "@/content/site";

export function SiteFooter() {
  return (
    <footer className="relative overflow-hidden bg-void text-paper">
      <div className="grid-lines-light pointer-events-none absolute inset-0 opacity-20" />
      <div className="pointer-events-none absolute -left-24 top-0 size-80 rounded-full bg-accent/10 blur-3xl" />

      <div className="container-page relative">
        <div className="grid gap-10 border-b border-paper/10 py-12 md:grid-cols-[1.2fr_0.6fr_1fr] md:gap-8 md:py-16">
          <div>
            <Link href="/" className="group inline-flex items-center gap-3">
              <span className="relative grid size-11 place-items-center overflow-hidden rounded-full bg-paper text-void">
                <DitherMark className="size-full opacity-80 transition-transform duration-700 group-hover:rotate-90" />
                <span className="absolute size-2 rounded-full bg-accent" />
              </span>
              <span>
                <span className="block font-mono text-[11px] uppercase tracking-[0.16em]">
                  {site.name}
                </span>
                <span className="mt-1 block font-mono text-[8px] uppercase tracking-[0.14em] text-paper/45">
                  {site.role}
                </span>
              </span>
            </Link>
            <p className="mt-5 max-w-xs text-[0.9rem] leading-[1.65] text-paper/50">
              {site.tagline} Third-year CS (AI &amp; ML), currently looking for
              an internship.
            </p>
            <p className="mt-5 flex items-center gap-2 font-mono text-[9px] uppercase tracking-[0.12em] text-paper/45">
              <span className="status-dot" />
              {site.availability}
            </p>
          </div>

          <nav aria-label="Footer" className="flex flex-col gap-2.5">
            <p className="label mb-1 text-paper/30">Index</p>
            {nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="w-fit text-[0.9rem] text-paper/60 transition-colors hover:text-accent"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div>
            <p className="label mb-3 text-paper/30">Say hello</p>
            <a
              href={`mailto:${site.email}`}
              className="group inline-flex items-center gap-2 text-[1.05rem] underline decoration-paper/20 underline-offset-4 transition-colors hover:text-accent hover:decoration-accent md:text-[1.2rem]"
            >
              {site.email}
              <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>
            <ul className="mt-5 flex flex-wrap gap-x-4 gap-y-2">
              {site.socials.map((social) => (
                <li key={social.label}>
                  <a
                    href={social.href}
                    target="_blank"
                    rel="noreferrer"
                    className="font-mono text-[9px] uppercase tracking-[0.1em] text-paper/45 underline decoration-paper/15 underline-offset-4 transition-colors hover:text-paper"
                  >
                    {social.label}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href={site.resume}
                  target="_blank"
                  rel="noreferrer"
                  className="font-mono text-[9px] uppercase tracking-[0.1em] text-paper/45 underline decoration-paper/15 underline-offset-4 transition-colors hover:text-paper"
                >
                  Résumé
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-b border-paper/10 py-8 md:py-10">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <p className="label text-paper/35">Let&apos;s build something that holds up</p>
            <Link
              href="/#contact"
              className="group inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.12em] text-paper/70 transition-colors hover:text-accent"
            >
              Get in touch
              <ArrowUpRight className="size-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </Link>
          </div>

          <div className="relative mt-6 flex items-end justify-between gap-4">
            <p className="footer-word whitespace-nowrap uppercase">
              {site.name.split(" ")[0]}
              <span className="text-accent">.</span>
            </p>
            <div className="mb-3 hidden shrink-0 flex-col items-end gap-1 text-right md:flex">
              <span className="font-mono text-[8px] uppercase tracking-[0.14em] text-paper/35">
                Class of 2028
              </span>
              <span className="font-mono text-[8px] uppercase tracking-[0.14em] text-paper/35">
                Chengannur, IN
              </span>
              <span className="mt-2 rounded-full border border-paper/15 px-2.5 py-1 font-mono text-[8px] uppercase tracking-[0.14em] text-paper/50">
                © 2026
              </span>
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 py-5 font-mono text-[8px] uppercase tracking-[0.12em] text-paper/35">
          <span>
            © 2026 {site.name}. All rights reserved.
          </span>
          <span className="hidden md:inline">
            Built in Kerala — Next.js, TypeScript, Tailwind
          </span>
          <span className="flex items-center gap-4">
            <span className="flex items-center gap-1.5">
              <span className="size-1.5 rounded-full bg-accent/80" />
              <LocalTime timeZone={site.timeZone} /> IST
            </span>
            <a
              href="#home"
              className="underline decoration-paper/20 underline-offset-4 transition-colors hover:text-paper"
            >
              Back to top ↑
            </a>
          </span>
        </div>
      </div>
    </footer>
  );
}
