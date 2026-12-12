"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Close, DitherMark, MenuIcon } from "@/components/icons";
import { LocalTime } from "@/components/local-time";
import { nav, site } from "@/content/site";
import { cn } from "@/lib/utils";

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const [menuPath, setMenuPath] = useState(pathname);
  if (pathname !== menuPath) {
    setMenuPath(pathname);
    setOpen(false);
  }

  useEffect(() => {
    if (!open) return;

    document.body.classList.add("no-scroll");
    closeButtonRef.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.classList.remove("no-scroll");
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50">
        <div className="container-page pt-3 md:pt-5">
          <div
            data-scrolled={scrolled}
            className="header-shell flex items-center justify-between gap-3 rounded-full border border-ink/15 bg-paper/75 px-2 py-2 backdrop-blur-md md:px-3"
          >
            <Link
              href="/"
              className="group flex min-w-0 items-center gap-2.5 rounded-full py-1 pl-1 pr-2 md:gap-3"
              aria-label={`${site.name} — home`}
            >
              <span className="relative grid size-9 shrink-0 place-items-center overflow-hidden rounded-full bg-ink text-paper md:size-10">
                <DitherMark className="size-full opacity-70 transition-transform duration-700 group-hover:rotate-90" />
                <span className="absolute size-2 rounded-full bg-accent" />
              </span>
              <span className="flex min-w-0 flex-col leading-none">
                <span className="font-mono text-[11px] uppercase tracking-[0.16em]">
                  {site.name}
                </span>
                <span className="mt-1 truncate font-mono text-[8px] uppercase tracking-[0.14em] text-ink/55 md:text-[9px]">
                  {site.role}
                </span>
              </span>
            </Link>

            <nav
              aria-label="Primary"
              className="hidden items-center gap-1 lg:flex"
            >
              {nav.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="group relative rounded-full px-3.5 py-2 font-mono text-[10px] uppercase tracking-[0.12em] text-ink/70 transition-colors hover:text-ink"
                >
                  <span className="mr-1.5 inline-block size-1 rounded-full bg-accent opacity-0 transition-opacity group-hover:opacity-100" />
                  {item.label}
                </Link>
              ))}
            </nav>

            <div className="flex items-center gap-2">
              <span className="hidden items-center gap-2 px-3 font-mono text-[9px] uppercase tracking-[0.12em] text-ink/60 xl:flex">
                <span className="status-dot" />
                {site.availability}
              </span>

              <a
                href={site.resume}
                target="_blank"
                rel="noreferrer"
                className="hidden items-center gap-1.5 rounded-full px-3.5 py-2 font-mono text-[10px] uppercase tracking-[0.12em] text-ink/70 underline decoration-ink/25 underline-offset-[6px] transition-colors hover:text-ink hover:decoration-ink md:inline-flex"
              >
                Résumé
                <ArrowUpRight className="size-3" />
              </a>

              <Link
                href="/#contact"
                className="hidden items-center gap-2 rounded-full bg-ink px-4 py-2.5 font-mono text-[10px] uppercase tracking-[0.12em] text-paper transition-colors hover:bg-accent hover:text-ink sm:inline-flex"
              >
                Let&apos;s talk
                <ArrowUpRight className="size-3.5" />
              </Link>

              <button
                ref={closeButtonRef}
                type="button"
                onClick={() => setOpen((value) => !value)}
                aria-expanded={open}
                aria-controls="mobile-menu"
                aria-label={open ? "Close menu" : "Open menu"}
                className="grid size-10 place-items-center rounded-full border border-ink/20 transition-colors hover:bg-ink hover:text-paper lg:hidden"
              >
                {open ? (
                  <Close className="size-4" />
                ) : (
                  <MenuIcon className="size-4" />
                )}
              </button>
            </div>
          </div>
        </div>
      </header>

      <div
        id="mobile-menu"
        data-open={open}
        aria-hidden={!open}
        className={cn(
          "menu-panel fixed inset-0 z-40 flex flex-col bg-paper lg:hidden",
          open ? "pointer-events-auto" : "pointer-events-none",
        )}
      >
        <div className="pointer-events-none absolute inset-0 opacity-70">
          <div className="dot-grid absolute inset-0 [mask-image:radial-gradient(90%_70%_at_50%_100%,black,transparent)]" />
          <div className="absolute -right-24 top-24 size-72 rounded-full bg-accent/20 blur-3xl" />
        </div>

        <div className="container-page relative flex flex-1 flex-col justify-between overflow-y-auto pb-8 pt-32">
          <nav aria-label="Mobile">
            <ul className="border-t border-ink/15">
              {nav.map((item, index) => (
                <li key={item.href} className="border-b border-ink/15">
                  <Link
                    href={item.href}
                    onClick={() => setOpen(false)}
                    tabIndex={open ? 0 : -1}
                    className="menu-link flex items-baseline justify-between py-4"
                  >
                    <span className="flex items-baseline gap-4">
                      <span className="font-mono text-[10px] tracking-[0.12em] text-ink/45">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <span className="display text-5xl sm:text-6xl">
                        {item.label}
                      </span>
                    </span>
                    <ArrowUpRight className="size-5 text-ink/40" />
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="mt-10 grid gap-8 sm:grid-cols-2">
            <div>
              <p className="label mb-3 text-ink/45">Get in touch</p>
              <a
                href={`mailto:${site.email}`}
                className="text-xl underline decoration-ink/25 underline-offset-4 transition-colors hover:text-accent hover:decoration-accent sm:text-2xl"
              >
                {site.email}
              </a>
              <p className="mt-4 flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.12em] text-ink/60">
                <span className="status-dot" />
                {site.availability}
              </p>
            </div>

            <div className="sm:text-right">
              <p className="label mb-3 text-ink/45">Elsewhere</p>
              <ul className="flex flex-wrap gap-x-4 gap-y-2 sm:justify-end">
                {site.socials.map((social) => (
                  <li key={social.label}>
                    <a
                      href={social.href}
                      target="_blank"
                      rel="noreferrer"
                      tabIndex={open ? 0 : -1}
                      className="font-mono text-[10px] uppercase tracking-[0.12em] underline decoration-ink/20 underline-offset-4 hover:text-accent"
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
                    tabIndex={open ? 0 : -1}
                    className="font-mono text-[10px] uppercase tracking-[0.12em] underline decoration-ink/20 underline-offset-4 hover:text-accent"
                  >
                    Résumé
                  </a>
                </li>
              </ul>
              <p className="mt-6 font-mono text-[10px] uppercase tracking-[0.12em] text-ink/45">
                {site.location} —{" "}
                <LocalTime timeZone={site.timeZone} /> local
              </p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
