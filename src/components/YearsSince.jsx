"use client";

import { useSyncExternalStore } from "react";
import { FOUNDED_YEAR } from "@/data/menu";

const subscribe = () => () => {};

// The prerendered page says 40 (the count when the site was built in 2026); the
// browser then shows the live count, so it goes 41, 42… on its own every year —
// no redeploy needed.
const PRERENDERED_YEARS = 2026 - FOUNDED_YEAR;

export function YearsSince() {
  return useSyncExternalStore(
    subscribe,
    () => new Date().getFullYear() - FOUNDED_YEAR,
    () => PRERENDERED_YEARS
  );
}

// Renders a data string, swapping each "{years}" for the live count.
export function WithYears({ text }) {
  if (typeof text !== "string" || !text.includes("{years}")) return text;
  return text.split("{years}").map((part, i) => (
    <span key={i}>
      {i > 0 && <YearsSince />}
      {part}
    </span>
  ));
}
