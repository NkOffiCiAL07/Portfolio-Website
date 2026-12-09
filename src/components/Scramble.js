import React, { useEffect, useState } from "react";
import { prefersReducedMotion } from "../constants";

const GLYPHS = "01#<>/\\|_+*";
const noise = (text) => text.split("").map((c) => (c === " " ? " " : GLYPHS[Math.floor(Math.random() * GLYPHS.length)])).join("");

/* Decodes from noise to the real text. Decorative: the real text is exposed elsewhere (sr-only). */
export default function Scramble({ text, start = true, duration = 900, className }) {
  const animate = !prefersReducedMotion();
  const [out, setOut] = useState(() => (animate ? noise(text) : text));

  useEffect(() => {
    if (!animate) {
      setOut(text);
      return undefined;
    }
    if (!start) return undefined;
    let raf = 0;
    let t0 = 0;
    const step = (t) => {
      if (!t0) t0 = t;
      const p = Math.min(1, (t - t0) / duration);
      const reveal = Math.floor(p * text.length);
      setOut(text.split("").map((c, i) => (c === " " || i < reveal ? c : GLYPHS[Math.floor(Math.random() * GLYPHS.length)])).join(""));
      if (p < 1) raf = requestAnimationFrame(step);
      else setOut(text);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [start, text, duration, animate]);

  return <span className={className} aria-hidden="true">{out}</span>;
}
