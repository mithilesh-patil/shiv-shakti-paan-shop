"use client";

import { useSyncExternalStore } from "react";
import { Languages } from "lucide-react";

export const LANG_STORAGE_KEY = "lang";

// Gujarati is the default. Runs in <head> before first paint so a visitor who
// picked Hinglish never sees Gujarati flash.
export const LANG_INIT_SCRIPT = `try{if(localStorage.getItem("${LANG_STORAGE_KEY}")==="hi"){var d=document.documentElement;d.dataset.lang="hi";d.lang="en-IN"}}catch(e){}`;

function subscribe(onChange) {
  window.addEventListener("langchange", onChange);
  return () => window.removeEventListener("langchange", onChange);
}
const getLang = () => document.documentElement.dataset.lang ?? "gu";
const getServerLang = () => "gu";

export function setLang(lang) {
  const root = document.documentElement;
  if (lang === "hi") root.dataset.lang = "hi";
  else delete root.dataset.lang;
  root.lang = lang === "gu" ? "gu-IN" : "en-IN";
  try {
    localStorage.setItem(LANG_STORAGE_KEY, lang);
  } catch {}
  window.dispatchEvent(new Event("langchange"));
}

export function useLang() {
  return useSyncExternalStore(subscribe, getLang, getServerLang);
}

export function LangToggle({ className = "" }) {
  const lang = useLang();
  const isGu = lang === "gu";
  return (
    <button
      type="button"
      onClick={() => setLang(isGu ? "hi" : "gu")}
      aria-label={isGu ? "Switch to Hinglish" : "ગુજરાતીમાં જુઓ"}
      className={`flex shrink-0 cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-full border border-emerald-400/35 bg-emerald-500/10 px-3 py-2 text-xs font-semibold text-emerald-200 transition hover:border-emerald-300 hover:bg-emerald-500/20 ${className}`}
    >
      <Languages className="h-3.5 w-3.5 shrink-0" />
      <span lang={isGu ? undefined : "gu"}>{isGu ? "Hinglish" : "ગુજરાતી"}</span>
    </button>
  );
}
