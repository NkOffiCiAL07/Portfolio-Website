import React, { useEffect, useState } from "react";

const LINES = [
  "$ g++ -std=c++17 -O3 portfolio.cpp -o nishant",
  "[1/4] parsing RTL ................ ok",
  "[2/4] elaborating netlist ........ ok",
  "[3/4] place and route ............ ok",
  "[4/4] linking .................... ok",
  "build finished in 0.31s  ->  launching",
];

export default function Boot({ onDone }) {
  const [shown, setShown] = useState(0);
  const [leaving, setLeaving] = useState(false);

  useEffect(() => {
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = prev; };
  }, []);

  useEffect(() => {
    if (leaving) {
      const t = setTimeout(onDone, 520);
      return () => clearTimeout(t);
    }
    if (shown >= LINES.length) {
      const t = setTimeout(() => setLeaving(true), 260);
      return () => clearTimeout(t);
    }
    const t = setTimeout(() => setShown((n) => n + 1), shown === 0 ? 180 : 190);
    return () => clearTimeout(t);
  }, [shown, leaving, onDone]);

  useEffect(() => {
    const skip = () => setLeaving(true);
    window.addEventListener("keydown", skip);
    return () => window.removeEventListener("keydown", skip);
  }, []);

  return (
    <div className={leaving ? "boot leaving" : "boot"} aria-hidden="true" onClick={() => setLeaving(true)}>
      <pre>
        {LINES.slice(0, shown).map((l, i) => (
          <span key={l} className={i === LINES.length - 1 ? "ok" : undefined}>{l}{"\n"}</span>
        ))}
        <span className="caret" />
      </pre>
      <p>press any key to skip</p>
    </div>
  );
}
