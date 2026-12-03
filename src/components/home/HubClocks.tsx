"use client";

import { useSyncExternalStore } from "react";
import { hubs } from "@/content/site";

function subscribe(cb: () => void) {
  const id = setInterval(cb, 15_000);
  return () => clearInterval(id);
}
const minuteNow = () => Math.floor(Date.now() / 60_000);

export default function HubClocks() {
  const minute = useSyncExternalStore(subscribe, minuteNow, () => 0);

  return (
    <ul className="grid gap-px overflow-hidden rounded-[1.5rem] border border-line-night bg-line-night sm:grid-cols-3">
      {hubs.map((h) => {
        const time = minute
          ? new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit", timeZone: h.tz }).format(new Date(minute * 60_000))
          : "--:--";
        return (
          <li key={h.name} className="bg-night/80 p-6 backdrop-blur">
            <p className="label flex items-center gap-2 text-bone-faint">
              <span className="h-1.5 w-1.5 rounded-full bg-ember" style={{ animation: "pulse-dot 2.4s ease-in-out infinite" }} />
              {h.tzLabel}
            </p>
            <p className="display mt-4 text-[2.6rem] tabular-nums">{time}</p>
            <p className="mt-3 font-medium">{h.name}</p>
            <p className="text-sm text-bone-soft">{h.role}</p>
          </li>
        );
      })}
    </ul>
  );
}
