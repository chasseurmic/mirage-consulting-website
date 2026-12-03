"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState, useSyncExternalStore } from "react";
import { services } from "@/content/services";
import QuestIcon from "./QuestIcon";
import {
  QUESTS,
  TOTAL_XP,
  getServerSnapshot,
  getSnapshot,
  onUnlock,
  reset,
  setHidden,
  subscribe,
  unlock,
  visit,
  xpOf,
  type Quest,
} from "./store";

const BURST = Array.from({ length: 10 }, (_, i) => {
  const a = (i / 10) * Math.PI * 2;
  return { dx: `${Math.cos(a) * 34}px`, dy: `${Math.sin(a) * 34}px` };
});

export default function QuestLog() {
  const state = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [toast, setToast] = useState<Quest | null>(null);

  useEffect(() => {
    visit(pathname, services.length);
  }, [pathname]);

  useEffect(() => {
    const t = setTimeout(() => unlock("arrival"), 4200);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    let hide: ReturnType<typeof setTimeout> | undefined;
    const off = onUnlock((q) => {
      setToast(q);
      if (hide) clearTimeout(hide);
      hide = setTimeout(() => setToast(null), 4600);
    });
    return () => {
      off();
      if (hide) clearTimeout(hide);
    };
  }, []);

  const xp = xpOf(state);
  const level = 1 + Math.floor(xp / 100);
  const inLevel = xp % 100;
  const done = state.unlocked.length;

  if (state.hidden) {
    return (
      <button
        type="button"
        onClick={() => setHidden(false)}
        aria-label="Show quest log"
        className="fixed bottom-4 left-4 z-[45] flex h-8 w-8 items-center justify-center rounded-full border border-line-night bg-night/80 text-ember opacity-50 backdrop-blur transition-opacity hover:opacity-100"
      >
        <span className="block h-2.5 w-2.5 rotate-45 bg-current" />
      </button>
    );
  }

  return (
    <div className="fixed bottom-4 left-4 z-[45] flex flex-col items-start gap-3 text-bone" style={{ ["--line" as string]: "var(--line-night)" }}>
      {/* Toast */}
      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="relative flex w-[19rem] items-center gap-4 rounded-2xl border border-ember/40 bg-night-2/95 p-4 shadow-2xl shadow-black/50 backdrop-blur-xl"
          style={{ animation: "toast-in .5s var(--ease-out) both" }}
        >
          <div className="relative flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-ember text-night" style={{ animation: "pop .6s var(--ease-out) both" }}>
            <QuestIcon id={toast.id} className="h-6 w-6" />
            {BURST.map((b, i) => (
              <span
                key={i}
                className="absolute h-1.5 w-1.5 rounded-full bg-ember"
                style={{ ["--dx" as string]: b.dx, ["--dy" as string]: b.dy, animation: `burst .8s ${0.1 + i * 0.01}s var(--ease-out) both` }}
              />
            ))}
          </div>
          <div className="min-w-0">
            <p className="label text-ember">Achievement unlocked</p>
            <p className="mt-0.5 font-semibold">{toast.name}</p>
            <p className="text-sm text-bone-soft">
              {toast.hint} · <span className="text-ember">+{toast.xp} XP</span>
            </p>
          </div>
        </div>
      )}

      {/* Panel */}
      {open && (
        <div
          id="quest-panel"
          className="w-[21rem] max-w-[calc(100vw-2rem)] rounded-2xl border border-line-night bg-night-2/95 p-5 shadow-2xl shadow-black/60 backdrop-blur-xl"
          style={{ animation: "toast-in .35s var(--ease-out) both" }}
        >
          <div className="flex items-baseline justify-between">
            <p className="label text-ember">Quest log</p>
            <p className="label text-bone-faint">
              {xp} / {TOTAL_XP} XP
            </p>
          </div>
          <p className="mt-3 text-[0.92rem] leading-snug text-bone-soft">
            Yes, this site is gamified. It&apos;s one of the things we build.{" "}
            <Link href="/services/gamification" className="text-bone link-underline" onClick={() => setOpen(false)}>
              See how
            </Link>
          </p>
          <ul className="mt-4 space-y-1.5">
            {QUESTS.map((q) => {
              const got = state.unlocked.includes(q.id);
              return (
                <li key={q.id} className={`flex items-center gap-3 rounded-xl px-2 py-2 ${got ? "" : "opacity-50"}`}>
                  <span className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg ${got ? "bg-ember text-night" : "border border-dashed border-bone-faint text-bone-faint"}`}>
                    <QuestIcon id={q.id} className="h-5 w-5" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-[0.95rem] font-medium leading-tight">{q.name}</span>
                    <span className="block text-[0.8rem] text-bone-soft">{q.hint}</span>
                  </span>
                  <span className="label text-bone-faint">{got ? "✓" : `+${q.xp}`}</span>
                </li>
              );
            })}
          </ul>
          <div className="mt-4 flex items-center justify-between border-t border-line-night pt-3 text-[0.8rem] text-bone-faint">
            <button type="button" className="hover:text-bone" onClick={() => { reset(); }}>
              Reset progress
            </button>
            <button type="button" className="hover:text-bone" onClick={() => { setOpen(false); setHidden(true); }}>
              Hide quest log
            </button>
          </div>
        </div>
      )}

      {/* Pill */}
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-controls="quest-panel"
        className="group flex items-center gap-3 rounded-full border border-line-night bg-night/85 py-2 pl-2.5 pr-4 text-left shadow-lg shadow-black/30 backdrop-blur-xl transition-colors hover:border-ember/50"
      >
        <span className="relative flex h-7 w-7 items-center justify-center">
          <svg viewBox="0 0 36 36" className="absolute inset-0 -rotate-90" aria-hidden>
            <circle cx="18" cy="18" r="15" fill="none" stroke="var(--line-night)" strokeWidth="3" />
            <circle
              cx="18"
              cy="18"
              r="15"
              fill="none"
              stroke="var(--ember)"
              strokeWidth="3"
              strokeLinecap="round"
              strokeDasharray={`${(inLevel / 100) * 94.2} 94.2`}
              style={{ transition: "stroke-dasharray .8s var(--ease-out)" }}
            />
          </svg>
          <span className="block h-2 w-2 rotate-45 bg-ember" />
        </span>
        <span className="label leading-none">
          <span className="text-bone">Lv {level}</span>
          <span className="hidden text-bone-faint sm:inline"> · Quest log </span>
          <span className="text-bone-faint">
            {" "}
            {done}/{QUESTS.length}
          </span>
        </span>
      </button>
    </div>
  );
}
