"use client";

import { useCallback, useSyncExternalStore } from "react";

function formatTime(timeZone: string) {
  return new Intl.DateTimeFormat("en-GB", {
    timeZone,
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  }).format(new Date());
}

// Re-read the clock every 30s. The prerender uses the server snapshot instead,
// so no `new Date()` runs at build time.
const subscribe = (onChange: () => void) => {
  const id = window.setInterval(onChange, 30_000);
  return () => window.clearInterval(id);
};

const getServerSnapshot = () => "--:--";

export function LocalTime({
  timeZone,
  className,
}: {
  timeZone: string;
  className?: string;
}) {
  const getSnapshot = useCallback(() => formatTime(timeZone), [timeZone]);
  const time = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  return (
    <span className={className} suppressHydrationWarning>
      {time}
    </span>
  );
}
