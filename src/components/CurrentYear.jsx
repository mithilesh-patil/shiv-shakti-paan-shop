"use client";

import { useSyncExternalStore } from "react";

const subscribe = () => () => {};

// Reads the year in the browser only, so the prerendered page never bakes in a stale year.
export function CurrentYear() {
  const year = useSyncExternalStore(
    subscribe,
    () => new Date().getFullYear(),
    () => null
  );
  return year;
}
