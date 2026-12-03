// A tiny achievement system: the site practises the gamification it sells.
// State lives in localStorage; components read it through useSyncExternalStore.

export type QuestId = "arrival" | "scout" | "cartographer" | "builder" | "player-one" | "process" | "signal";

export interface Quest {
  id: QuestId;
  name: string;
  hint: string;
  xp: number;
}

export const QUESTS: Quest[] = [
  { id: "arrival", name: "Mirage spotted", hint: "Arrive on mirage.consulting", xp: 10 },
  { id: "scout", name: "Scout", hint: "Open three capability pages", xp: 30 },
  { id: "builder", name: "World builder", hint: "Play with the 3D city", xp: 40 },
  { id: "player-one", name: "Player one", hint: "Finish the quest demo", xp: 50 },
  { id: "process", name: "Know the drill", hint: "Read how we work", xp: 20 },
  { id: "cartographer", name: "Cartographer", hint: "Open all ten capability pages", xp: 100 },
  { id: "signal", name: "Signal sent", hint: "Find the way to contact us", xp: 20 },
];

export const TOTAL_XP = QUESTS.reduce((a, q) => a + q.xp, 0);

export interface QuestState {
  unlocked: QuestId[];
  visited: string[];
  hidden: boolean;
}

const KEY = "mc-quest-v1";
const EMPTY: QuestState = { unlocked: [], visited: [], hidden: false };

let state: QuestState = EMPTY;
let loaded = false;
const listeners = new Set<() => void>();
const unlockListeners = new Set<(q: Quest) => void>();

function load() {
  if (loaded || typeof window === "undefined") return;
  loaded = true;
  try {
    const raw = window.localStorage.getItem(KEY);
    if (raw) state = { ...EMPTY, ...JSON.parse(raw) };
  } catch {
    /* private mode — play without saving */
  }
}

function commit(next: QuestState) {
  state = next;
  try {
    window.localStorage.setItem(KEY, JSON.stringify(state));
  } catch {
    /* ignore */
  }
  listeners.forEach((l) => l());
}

export function subscribe(l: () => void) {
  listeners.add(l);
  return () => {
    listeners.delete(l);
  };
}

export function getSnapshot(): QuestState {
  load();
  return state;
}

export function getServerSnapshot(): QuestState {
  return EMPTY;
}

export function onUnlock(cb: (q: Quest) => void) {
  unlockListeners.add(cb);
  return () => {
    unlockListeners.delete(cb);
  };
}

export function unlock(id: QuestId) {
  load();
  if (state.unlocked.includes(id)) return;
  commit({ ...state, unlocked: [...state.unlocked, id] });
  const q = QUESTS.find((x) => x.id === id);
  if (q) unlockListeners.forEach((cb) => cb(q));
}

export function visit(path: string, serviceCount: number) {
  load();
  if (!state.visited.includes(path)) commit({ ...state, visited: [...state.visited, path] });
  const services = state.visited.filter((p) => p.startsWith("/services/")).length;
  if (services >= 3) unlock("scout");
  if (services >= serviceCount) unlock("cartographer");
  if (path === "/approach") unlock("process");
  if (path === "/contact") unlock("signal");
}

export function setHidden(hidden: boolean) {
  load();
  commit({ ...state, hidden });
}

export function reset() {
  commit({ ...EMPTY });
}

export function xpOf(s: QuestState) {
  return QUESTS.filter((q) => s.unlocked.includes(q.id)).reduce((a, q) => a + q.xp, 0);
}
