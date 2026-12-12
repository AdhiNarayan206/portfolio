"use client";

import { useState, type CSSProperties, type FormEvent } from "react";
import { ArrowUpRight, Asterisk } from "@/components/icons";
import { CopyEmail } from "@/components/copy-email";
import { LocalTime } from "@/components/local-time";
import { contact, site } from "@/content/site";
import { cn } from "@/lib/utils";

export function ContactSection() {
  const [topic, setTopic] = useState(contact.budgets[0]);
  const [status, setStatus] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const name = String(data.get("name") ?? "");
    const email = String(data.get("email") ?? "");
    const message = String(data.get("message") ?? "");

    const subject = `Portfolio enquiry — ${name || "hello"}`;
    const body = [
      `Hi ${site.name},`,
      "",
      message,
      "",
      `${contact.budgetLabel}: ${topic}`,
      `From: ${name} (${email})`,
    ].join("\n");

    setStatus("Opening your email app…");
    window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(
      subject,
    )}&body=${encodeURIComponent(body)}`;
    window.setTimeout(() => setStatus(""), 4000);
  }

  return (
    <section
      id="contact"
      className="relative overflow-hidden border-t border-ink/20 bg-accent py-20 text-ink md:py-28"
    >
      <div className="dot-grid pointer-events-none absolute inset-0 opacity-20 [mask-image:linear-gradient(to_bottom,black,transparent_70%)]" />
      <Asterisk className="pointer-events-none absolute -bottom-24 -right-16 size-[26rem] text-ink/[0.06]" />

      <div className="container-page relative">
        <div
          data-reveal
          className="flex flex-wrap items-center justify-between gap-3 border-b border-ink/25 pb-4"
        >
          <span className="label flex items-center gap-2 text-ink/65">
            <span className="size-2 bg-ink" />
            04 — {contact.kicker}
          </span>
          <span className="label text-ink/45">
            {site.location} /{" "}
            <LocalTime timeZone={site.timeZone} />
          </span>
        </div>

        <div className="mt-10 grid gap-12 lg:grid-cols-[1.08fr_0.92fr] lg:gap-20">
          <div>
            <h2
              data-reveal
              className="display max-w-2xl text-[clamp(2.9rem,7.4vw,6.6rem)]"
            >
              {contact.headline[0]}
              <br />
              <span className="serif text-[0.78em]">{contact.headline[1]}</span>
            </h2>

            <p
              data-reveal
              className="pretty mt-6 max-w-md text-[0.98rem] leading-[1.7] text-ink/70 md:mt-8 md:text-[1.05rem]"
            >
              {contact.body}
            </p>

            <div data-reveal className="mt-10 md:mt-14">
              <p className="label text-ink/45">The direct line</p>
              <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-3">
                <a
                  href={`mailto:${site.email}`}
                  className="group inline-flex items-baseline gap-2 text-[clamp(1.45rem,3.4vw,2.6rem)] font-medium tracking-[-0.04em]"
                >
                  <span className="bg-[linear-gradient(currentColor,currentColor)] bg-[length:100%_1px] bg-left-bottom bg-no-repeat pb-1 transition-[background-size] duration-500 group-hover:bg-[length:0%_1px]">
                    {site.email}
                  </span>
                  <ArrowUpRight className="size-5 shrink-0 transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 md:size-6" />
                </a>
                <CopyEmail email={site.email} className="border-ink/35" />
              </div>
            </div>

            <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4">
              <div>
                <p className="label text-ink/45">Availability</p>
                <p className="mt-2 flex items-center gap-2 text-[0.9rem] font-medium">
                  <span className="status-dot" />
                  {site.availabilityNote}
                </p>
              </div>
              <div>
                <p className="label text-ink/45">Elsewhere</p>
                <ul className="mt-2 flex flex-wrap gap-x-4 gap-y-1">
                  {site.socials.map((social) => (
                    <li key={social.label}>
                      <a
                        href={social.href}
                        target="_blank"
                        rel="noreferrer"
                        className="font-mono text-[9px] uppercase tracking-[0.1em] underline decoration-ink/30 underline-offset-4 transition-colors hover:decoration-ink"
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
                      className="font-mono text-[9px] uppercase tracking-[0.1em] underline decoration-ink/30 underline-offset-4 transition-colors hover:decoration-ink"
                    >
                      Résumé
                    </a>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          <div data-reveal style={{ "--reveal-delay": "120ms" } as CSSProperties}>
            {/* Swap the mailto behaviour for a POST endpoint here if you want a real backend. */}
            <form
              onSubmit={handleSubmit}
              className="contact-panel border border-ink bg-paper p-5 md:p-7"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="label text-ink/45">Get in touch</p>
                  <p className="mt-1 text-[1.25rem] font-medium tracking-[-0.03em]">
                    Tell me the short version.
                  </p>
                </div>
                <span className="grid size-9 place-items-center rounded-full border border-ink/20">
                  <Asterisk className="size-4" />
                </span>
              </div>

              <div className="mt-6 grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="name" className="label text-ink/45">
                    Your name
                  </label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    required
                    autoComplete="name"
                    placeholder="Your name"
                    className="field mt-1"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="label text-ink/45">
                    Email
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    autoComplete="email"
                    placeholder="you@company.com"
                    className="field mt-1"
                  />
                </div>
              </div>

              <fieldset className="mt-6">
                <legend className="label text-ink/45">{contact.budgetLabel}</legend>
                <div className="mt-2.5 flex flex-wrap gap-2">
                  {contact.budgets.map((option) => (
                    <button
                      key={option}
                      type="button"
                      onClick={() => setTopic(option)}
                      data-active={topic === option}
                      aria-pressed={topic === option}
                      className="budget-chip"
                    >
                      {option}
                    </button>
                  ))}
                </div>
              </fieldset>

              <div className="mt-6">
                <label htmlFor="message" className="label text-ink/45">
                  What&apos;s the role, or what are you building?
                </label>
                <textarea
                  id="message"
                  name="message"
                  required
                  rows={4}
                  placeholder="An internship, a backend to build, or an ML problem worth a look…"
                  className="field mt-1 resize-none"
                />
              </div>

              <button
                type="submit"
                className={cn(
                  "btn btn--dark mt-7 w-full justify-between",
                  status && "pointer-events-none",
                )}
              >
                {status || "Send the message"}
                <ArrowUpRight className="size-4" />
              </button>

              <p className="mt-3 text-center font-mono text-[8px] uppercase leading-[1.6] tracking-[0.1em] text-ink/40">
                Opens your email app with everything filled in.
                <br />
                No forms disappearing into the void.
              </p>
              <p aria-live="polite" className="sr-only">
                {status}
              </p>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
