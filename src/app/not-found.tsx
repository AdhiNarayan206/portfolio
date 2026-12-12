import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Asterisk } from "@/components/icons";

export const metadata: Metadata = {
  title: "Lost the thread",
  robots: { index: false, follow: false },
};

export default function NotFound() {
  return (
    <main className="relative flex min-h-[100svh] flex-col justify-center overflow-hidden bg-paper py-32">
      <div className="dot-grid pointer-events-none absolute inset-0 opacity-50 [mask-image:radial-gradient(70%_60%_at_50%_40%,black,transparent)]" />
      <Asterisk className="pointer-events-none absolute -right-24 top-1/4 size-96 text-ink/[0.04]" />

      <div className="container-page relative">
        <p className="label flex items-center gap-2 text-ink/45">
          <span className="size-2 bg-accent" />
          Error 404
        </p>
        <h1 className="display mt-6 text-[clamp(4rem,15vw,12rem)]">
          Lost the{" "}
          <span className="serif text-ember">thread.</span>
        </h1>
        <p className="mt-6 max-w-md text-[1rem] leading-[1.7] text-ink/60">
          The page you were looking for has moved, been renamed, or never
          existed in the first place. Let&apos;s get you back to the good stuff.
        </p>
        <div className="mt-8 flex flex-wrap items-center gap-4">
          <Link href="/" className="btn btn--dark">
            Back home
            <ArrowUpRight className="size-4" />
          </Link>
          <Link
            href="/#work"
            className="font-mono text-[10px] uppercase tracking-[0.12em] underline decoration-ink/25 underline-offset-[6px] transition-colors hover:text-ember"
          >
            See the work
          </Link>
        </div>
      </div>
    </main>
  );
}
