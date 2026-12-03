"use client";

import { useState } from "react";
import { unlock } from "@/components/quest/store";

/*
  A playable slice of a gamified onboarding programme: quests, XP, levels,
  badges and a team leaderboard that reorders as you climb.
*/

type QuestDef = { id: string; title: string; detail: string; steps: number; xp: number; action: string; badge: string };

const QUESTS: QuestDef[] = [
  { id: "train", title: "Finish product training", detail: "Three short scored modules", steps: 3, xp: 40, action: "Complete module", badge: "Product pro" },
  { id: "crm", title: "Log five customer visits", detail: "Notes and next steps in the CRM", steps: 5, xp: 20, action: "Log a visit", badge: "Road warrior" },
  { id: "pair", title: "Shadow a senior colleague", detail: "One ride-along, one debrief", steps: 1, xp: 90, action: "Book the ride-along", badge: "Fast learner" },
];

const RIVALS = [
  { name: "Team Falcon", xp: 330 },
  { name: "Team Oryx", xp: 280 },
  { name: "Team Dhow", xp: 210 },
];

const BASE_XP = 120;
const BURST = Array.from({ length: 12 }, (_, i) => {
  const a = (i / 12) * Math.PI * 2;
  return { dx: `${Math.cos(a) * 46}px`, dy: `${Math.sin(a) * 46}px` };
});

function Flame() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4" aria-hidden>
      <path d="M12 2c1 4 5 5.5 5 11a5 5 0 0 1-10 0c0-2.5 1.2-3.8 2.2-5 .3 1.6 1 2.6 2 3 0-3.4-.4-6.3.8-9Z" fill="currentColor" />
    </svg>
  );
}

export default function QuestDemo({ className = "" }: { className?: string }) {
  const [progress, setProgress] = useState<Record<string, number>>({ train: 0, crm: 0, pair: 0 });
  const [burstKey, setBurstKey] = useState(0);
  const [lastGain, setLastGain] = useState<number | null>(null);

  const earned = QUESTS.reduce((a, q) => a + progress[q.id] * q.xp, 0);
  const xp = BASE_XP + earned;
  const level = 1 + Math.floor(xp / 100);
  const inLevel = xp % 100;
  const allDone = QUESTS.every((q) => progress[q.id] >= q.steps);

  const board = [...RIVALS.map((r) => ({ ...r, you: false })), { name: "You", xp, you: true }].sort((a, b) => b.xp - a.xp);
  const rankOf = (name: string) => board.findIndex((b) => b.name === name);

  function act(q: QuestDef) {
    const cur = progress[q.id];
    if (cur >= q.steps) return;
    const next = { ...progress, [q.id]: cur + 1 };
    const before = 1 + Math.floor(xp / 100);
    const after = 1 + Math.floor((xp + q.xp) / 100);
    setProgress(next);
    setLastGain(q.xp);
    if (after > before || cur + 1 === q.steps) setBurstKey((k) => k + 1);
    if (QUESTS.every((x) => next[x.id] >= x.steps)) unlock("player-one");
  }

  function restart() {
    setProgress({ train: 0, crm: 0, pair: 0 });
    setLastGain(null);
  }

  return (
    <div className={`relative overflow-hidden rounded-[1.75rem] border border-line-night bg-night-2 text-bone ${className}`}>
      <div className="flex items-center justify-between border-b border-line-night px-5 py-4 sm:px-7">
        <p className="label flex items-center gap-2">
          <span className="h-1.5 w-1.5 rounded-full bg-ember" style={{ animation: "pulse-dot 1.6s ease-in-out infinite" }} />
          Interactive demo · sales onboarding season
        </p>
        <p className="label hidden items-center gap-1.5 text-ember sm:flex">
          <Flame /> 4-day streak
        </p>
      </div>

      <div className="grid gap-0 lg:grid-cols-[1.35fr_1fr]">
        {/* Player + quests */}
        <div className="p-5 sm:p-7">
          <div className="flex items-center gap-4">
            <div className="relative flex h-16 w-16 shrink-0 items-center justify-center">
              <svg viewBox="0 0 64 64" className="absolute inset-0 -rotate-90" aria-hidden>
                <circle cx="32" cy="32" r="28" fill="none" stroke="var(--line-night)" strokeWidth="5" />
                <circle
                  cx="32"
                  cy="32"
                  r="28"
                  fill="none"
                  stroke="var(--ember)"
                  strokeWidth="5"
                  strokeLinecap="round"
                  strokeDasharray={`${(inLevel / 100) * 175.9} 175.9`}
                  style={{ transition: "stroke-dasharray .7s var(--ease-out)" }}
                />
              </svg>
              <span key={burstKey} className="display text-2xl" style={{ animation: burstKey ? "pop .6s var(--ease-out) both" : undefined }}>
                {level}
              </span>
              {burstKey > 0 &&
                BURST.map((b, i) => (
                  <span
                    key={`${burstKey}-${i}`}
                    className="absolute left-1/2 top-1/2 h-1.5 w-1.5 rounded-full bg-ember"
                    style={{ ["--dx" as string]: b.dx, ["--dy" as string]: b.dy, animation: `burst .9s ${i * 0.012}s var(--ease-out) both` }}
                  />
                ))}
            </div>
            <div className="min-w-0 flex-1">
              <p className="font-semibold">
                Level {level} · {level >= 4 ? "Closer" : level >= 3 ? "Explorer" : "Rookie"}
              </p>
              <div className="mt-2 h-2 overflow-hidden rounded-full bg-night-3">
                <div className="h-full rounded-full bg-ember" style={{ width: `${inLevel}%`, transition: "width .7s var(--ease-out)" }} />
              </div>
              <p className="label mt-2 text-bone-faint">
                {xp} XP · {100 - inLevel} to level {level + 1}
                {lastGain && (
                  <span key={xp} className="ml-2 text-ember" style={{ animation: "toast-in .4s var(--ease-out) both" }}>
                    +{lastGain}
                  </span>
                )}
              </p>
            </div>
          </div>

          <ul className="mt-6 space-y-3">
            {QUESTS.map((q) => {
              const p = progress[q.id];
              const complete = p >= q.steps;
              return (
                <li key={q.id} className={`rounded-2xl border p-4 transition-colors ${complete ? "border-ember/50 bg-ember/[0.07]" : "border-line-night"}`}>
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="font-medium">{q.title}</p>
                      <p className="text-sm text-bone-soft">{q.detail}</p>
                    </div>
                    <span className="label shrink-0 text-ember">+{q.xp} XP</span>
                  </div>
                  <div className="mt-3 flex items-center gap-3">
                    <div className="flex flex-1 gap-1.5">
                      {Array.from({ length: q.steps }, (_, i) => (
                        <span key={i} className={`h-1.5 flex-1 rounded-full transition-colors duration-500 ${i < p ? "bg-ember" : "bg-night-3"}`} />
                      ))}
                    </div>
                    <button
                      type="button"
                      disabled={complete}
                      onClick={() => act(q)}
                      className={`rounded-full px-3.5 py-1.5 text-[0.82rem] font-medium transition-colors ${
                        complete ? "cursor-default text-ember" : "bg-bone text-night hover:bg-ember"
                      }`}
                    >
                      {complete ? `✓ ${q.badge}` : q.action}
                    </button>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>

        {/* Leaderboard + badges */}
        <div className="border-t border-line-night p-5 sm:p-7 lg:border-l lg:border-t-0">
          <p className="label text-bone-faint">Team leaderboard</p>
          <div className="relative mt-4" style={{ height: `${board.length * 3.4}rem` }}>
            {[...RIVALS.map((r) => r.name), "You"].map((name) => {
              const row = board[rankOf(name)];
              const rank = rankOf(name);
              return (
                <div
                  key={name}
                  className={`absolute inset-x-0 flex h-[3rem] items-center gap-3 rounded-xl px-3 ${row.you ? "bg-ember text-night" : "bg-night-3/60"}`}
                  style={{ transform: `translateY(${rank * 3.4}rem)`, transition: "transform .7s var(--ease-out)" }}
                >
                  <span className="label w-5">{rank + 1}</span>
                  <span className="flex-1 font-medium">{name}</span>
                  <span className="label">{row.xp} XP</span>
                </div>
              );
            })}
          </div>

          <p className="label mt-7 text-bone-faint">Badges</p>
          <div className="mt-3 grid grid-cols-3 gap-2">
            {QUESTS.map((q) => {
              const got = progress[q.id] >= q.steps;
              return (
                <div
                  key={q.id}
                  className={`flex flex-col items-center gap-2 rounded-xl border px-2 py-3 text-center transition-all duration-500 ${
                    got ? "border-ember/60 text-bone" : "border-dashed border-line-night text-bone-faint"
                  }`}
                >
                  <span
                    className={`flex h-9 w-9 items-center justify-center rounded-full ${got ? "bg-ember text-night" : "bg-night-3"}`}
                    style={got ? { animation: "pop .6s var(--ease-out) both" } : undefined}
                  >
                    <span className="block h-3 w-3 rotate-45 bg-current" />
                  </span>
                  <span className="text-[0.72rem] leading-tight">{got ? q.badge : "Locked"}</span>
                </div>
              );
            })}
          </div>

          {allDone ? (
            <div className="mt-6 rounded-2xl border border-ember/50 p-4" style={{ animation: "toast-in .5s var(--ease-out) both" }}>
              <p className="font-semibold text-ember">Season complete.</p>
              <p className="mt-1 text-sm text-bone-soft">
                In a real programme, this is where the manager dashboard lights up and the next season starts.
              </p>
              <button type="button" onClick={restart} className="mt-3 text-sm text-bone link-underline">
                Play again
              </button>
            </div>
          ) : (
            <p className="mt-6 text-sm text-bone-soft">Complete the quests to climb past the other teams.</p>
          )}
        </div>
      </div>
    </div>
  );
}
