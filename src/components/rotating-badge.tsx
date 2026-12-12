"use client";

import { useId } from "react";
import { Asterisk } from "@/components/icons";
import { cn } from "@/lib/utils";

export function RotatingBadge({
  text = "Open to internships — say hello — ",
  className,
}: {
  text?: string;
  className?: string;
}) {
  const id = useId().replace(/:/g, "");

  return (
    <div
      className={cn(
        "relative grid size-28 place-items-center rounded-full border border-ink/20 bg-paper text-ink md:size-32",
        className,
      )}
    >
      <svg
        viewBox="0 0 120 120"
        className="spin-slow absolute inset-0 size-full"
        aria-hidden="true"
      >
        <defs>
          <path
            id={id}
            d="M60,60 m-45,0 a45,45 0 1,1 90,0 a45,45 0 1,1 -90,0"
            fill="none"
          />
        </defs>
        <text
          fill="currentColor"
          fontFamily="var(--font-geist-mono)"
          fontSize="7.1"
          letterSpacing="1.9"
        >
          <textPath href={`#${id}`} startOffset="0">
            {text.toUpperCase()}
          </textPath>
        </text>
      </svg>
      <span className="grid size-11 place-items-center rounded-full bg-accent text-ink md:size-12">
        <Asterisk className="size-5" />
      </span>
    </div>
  );
}
