import React, { useEffect, useRef, useState } from "react";
import { prefersReducedMotion } from "../constants";

const NUM = /(\d[\d,]*\.?\d*)/g;

/* "6.5 h -> 30 min" counts every number up from zero once it scrolls into view. */
export default function CountUp({ value }) {
  const ref = useRef(null);
  const parts = value.split(NUM);
  const [p, setP] = useState(prefersReducedMotion() ? 1 : 0);

  useEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion()) return undefined;
    let raf = 0;
    let backstop = 0;
    const io = new IntersectionObserver(([en]) => {
      if (!en.isIntersecting) return;
      io.disconnect();
      const t0 = performance.now();
      const step = () => {
        const k = Math.max(0, Math.min(1, (performance.now() - t0) / 1400));
        setP(1 - (1 - k) ** 3);
        if (k < 1) raf = requestAnimationFrame(step);
      };
      raf = requestAnimationFrame(step);
      /* if frames are throttled (background tab, slow device), still land on the real numbers */
      backstop = setTimeout(() => { cancelAnimationFrame(raf); setP(1); }, 1800);
    }, { threshold: 0.6 });
    io.observe(el);
    return () => { io.disconnect(); cancelAnimationFrame(raf); clearTimeout(backstop); };
  }, []);

  return (
    <span ref={ref}>
      <span className="sr-only">{value}</span>
      <span aria-hidden="true">
        {parts.map((part, i) => {
          if (i % 2 === 0) return part;
          const target = parseFloat(part.replace(/,/g, ""));
          const decimals = (part.split(".")[1] || "").length;
          const cur = target * p;
          const txt = decimals ? cur.toFixed(decimals) : Math.round(cur).toString();
          return part.includes(",") ? Number(txt).toLocaleString("en-US") : txt;
        })}
      </span>
    </span>
  );
}
