import React, { useEffect, useRef } from "react";
import { finePointer, prefersReducedMotion } from "../constants";

const PITCH = 44;
const rand = (a, b) => a + Math.random() * (b - a);

function buildTraces(cols, rows, count) {
  const traces = [];
  for (let t = 0; t < count; t += 1) {
    let x = Math.floor(rand(0, cols));
    let y = Math.floor(rand(0, rows));
    const pts = [[x, y]];
    let horizontal = Math.random() < 0.5;
    const segs = 3 + Math.floor(Math.random() * 4);
    for (let s = 0; s < segs; s += 1) {
      const len = 2 + Math.floor(Math.random() * 7);
      const dir = Math.random() < 0.5 ? -1 : 1;
      if (horizontal) x = Math.max(0, Math.min(cols, x + dir * len));
      else y = Math.max(0, Math.min(rows, y + dir * len));
      const last = pts[pts.length - 1];
      if (last[0] !== x || last[1] !== y) pts.push([x, y]);
      horizontal = !horizontal;
    }
    if (pts.length < 3) continue;
    const px = pts.map(([a, b]) => [a * PITCH, b * PITCH]);
    const lens = [];
    let total = 0;
    for (let i = 1; i < px.length; i += 1) {
      const l = Math.abs(px[i][0] - px[i - 1][0]) + Math.abs(px[i][1] - px[i - 1][1]);
      lens.push(l);
      total += l;
    }
    const warm = Math.random() < 0.18;
    const pulses = Array.from({ length: Math.random() < 0.5 ? 1 : 2 }, () => ({ d: rand(0, total), v: rand(70, 150) }));
    traces.push({ px, lens, total, warm, pulses });
  }
  return traces;
}

function pointAt(trace, d) {
  let rest = d;
  for (let i = 0; i < trace.lens.length; i += 1) {
    if (rest <= trace.lens[i]) {
      const k = trace.lens[i] ? rest / trace.lens[i] : 0;
      const a = trace.px[i];
      const b = trace.px[i + 1];
      return [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k];
    }
    rest -= trace.lens[i];
  }
  const end = trace.px[trace.px.length - 1];
  return [end[0], end[1]];
}

export default function CircuitCanvas() {
  const ref = useRef(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return undefined;
    const ctx = canvas.getContext("2d");
    const reduced = prefersReducedMotion();
    const fine = finePointer();
    let w = 0;
    let h = 0;
    let traces = [];
    let raf = 0;
    let last = 0;
    let running = false;
    let visible = true;
    const mouse = { x: -9999, y: -9999 };

    const build = () => {
      const parent = canvas.parentElement;
      w = parent.clientWidth;
      h = parent.clientHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = Math.round(Math.min(46, Math.max(16, (w * h) / 26000)));
      traces = buildTraces(Math.ceil(w / PITCH), Math.ceil(h / PITCH), count);
    };

    const glowOf = (trace) => {
      if (mouse.x < -999) return 0;
      let best = 1e9;
      for (let i = 0; i < trace.px.length; i += 1) {
        const dx = trace.px[i][0] - mouse.x;
        const dy = trace.px[i][1] - mouse.y;
        const d = Math.hypot(dx, dy);
        if (d < best) best = d;
      }
      return Math.max(0, 1 - best / 260);
    };

    const draw = (dt) => {
      ctx.clearRect(0, 0, w, h);
      for (let t = 0; t < traces.length; t += 1) {
        const tr = traces[t];
        const glow = glowOf(tr);
        const rgb = tr.warm ? "255,180,84" : "98,245,195";
        ctx.lineWidth = 1;
        ctx.strokeStyle = `rgba(${rgb},${0.09 + 0.4 * glow})`;
        ctx.beginPath();
        ctx.moveTo(tr.px[0][0], tr.px[0][1]);
        for (let i = 1; i < tr.px.length; i += 1) ctx.lineTo(tr.px[i][0], tr.px[i][1]);
        ctx.stroke();
        for (let i = 0; i < tr.px.length; i += 2) {
          ctx.beginPath();
          ctx.arc(tr.px[i][0], tr.px[i][1], 2.6, 0, 6.2832);
          ctx.strokeStyle = `rgba(${rgb},${0.22 + 0.6 * glow})`;
          ctx.stroke();
        }
        if (!reduced) {
          for (let p = 0; p < tr.pulses.length; p += 1) {
            const pulse = tr.pulses[p];
            pulse.d += pulse.v * dt * (1 + glow * 3.2);
            if (pulse.d > tr.total + 90) pulse.d = -rand(0, 120);
            for (let k = 0; k < 12; k += 1) {
              const dd = pulse.d - k * 7;
              if (dd < 0 || dd > tr.total) continue;
              const [x, y] = pointAt(tr, dd);
              const a = (1 - k / 12) * (0.55 + 0.45 * glow);
              ctx.beginPath();
              ctx.arc(x, y, 2.5 - k * 0.14, 0, 6.2832);
              ctx.fillStyle = `rgba(${rgb},${a})`;
              ctx.fill();
            }
          }
        }
      }
    };

    const frame = (now) => {
      if (!running) return;
      const dt = Math.min(0.05, (now - last) / 1000 || 0.016);
      last = now;
      draw(dt);
      raf = requestAnimationFrame(frame);
    };
    const start = () => {
      if (running || reduced || !visible || document.hidden) return;
      running = true;
      last = performance.now();
      raf = requestAnimationFrame(frame);
    };
    const stop = () => {
      running = false;
      cancelAnimationFrame(raf);
    };

    build();
    draw(0);

    const onMove = (e) => {
      const r = canvas.getBoundingClientRect();
      mouse.x = e.clientX - r.left;
      mouse.y = e.clientY - r.top;
    };
    const onLeave = () => { mouse.x = -9999; mouse.y = -9999; };
    if (fine) {
      window.addEventListener("pointermove", onMove, { passive: true });
      document.addEventListener("pointerleave", onLeave);
    }
    const io = new IntersectionObserver(([en]) => {
      visible = en.isIntersecting;
      if (visible) start(); else stop();
    });
    io.observe(canvas);
    const onVis = () => (document.hidden ? stop() : start());
    document.addEventListener("visibilitychange", onVis);
    let rt = 0;
    const ro = new ResizeObserver(() => {
      clearTimeout(rt);
      rt = setTimeout(() => { build(); draw(0); }, 150);
    });
    ro.observe(canvas.parentElement);
    start();

    return () => {
      stop();
      io.disconnect();
      ro.disconnect();
      clearTimeout(rt);
      document.removeEventListener("visibilitychange", onVis);
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return <canvas ref={ref} className="circuit" aria-hidden="true" />;
}
