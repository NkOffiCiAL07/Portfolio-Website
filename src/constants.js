import React from "react";

export const PUBLIC = process.env.PUBLIC_URL;

export const NAV = [
  ["about", "About"],
  ["experience", "Experience"],
  ["projects", "Projects"],
  ["playground", "Playground"],
  ["skills", "Skills"],
  ["contact", "Contact"],
];

export const hue = (h) => ({ "--h": h });
export const rich = (t) => t.split("**").map((part, i) => (i % 2 ? <strong key={i}>{part}</strong> : part));

export const prefersReducedMotion = () =>
  typeof window !== "undefined" && window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export const finePointer = () =>
  typeof window !== "undefined" && window.matchMedia && window.matchMedia("(hover: hover) and (pointer: fine)").matches;

export function goTo(id) {
  if (id === "top") {
    window.scrollTo({ top: 0, behavior: prefersReducedMotion() ? "auto" : "smooth" });
    return;
  }
  const el = document.getElementById(id);
  if (el) el.scrollIntoView({ behavior: prefersReducedMotion() ? "auto" : "smooth", block: "start" });
}
