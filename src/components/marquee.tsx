import { Asterisk } from "@/components/icons";
import { cn } from "@/lib/utils";

export function Marquee({
  items,
  className,
  reverse = false,
  variant = "dark",
}: {
  items: string[];
  className?: string;
  reverse?: boolean;
  variant?: "dark" | "paper" | "accent";
}) {
  return (
    <div
      className={cn(
        "marquee border-y border-ink py-4 md:py-5",
        variant === "dark" && "bg-ink text-paper",
        variant === "paper" && "bg-paper-dim text-ink",
        variant === "accent" && "bg-accent text-ink",
        reverse && "marquee--reverse",
        className,
      )}
      aria-hidden="true"
    >
      <div className="marquee__track">
        {[0, 1].map((copy) => (
          <div className="marquee__group" key={copy}>
            {items.map((item) => (
              <span
                key={`${copy}-${item}`}
                className="flex items-center gap-8 whitespace-nowrap font-mono text-[10px] uppercase tracking-[0.16em] md:text-[11px]"
              >
                {item}
                <Asterisk
                  className={cn(
                    "size-3",
                    variant === "dark" ? "text-accent" : "text-ink/60",
                  )}
                />
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
