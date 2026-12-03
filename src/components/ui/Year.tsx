"use client";

import { useSyncExternalStore } from "react";

const noop = () => () => {};

/** Current year, resolved on the client so prerendered pages never go stale. */
export default function Year() {
  const year = useSyncExternalStore(
    noop,
    () => new Date().getFullYear(),
    () => 2026,
  );
  return <>{year}</>;
}
