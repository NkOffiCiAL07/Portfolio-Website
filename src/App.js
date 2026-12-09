import React, { useCallback, useEffect, useMemo, useState } from "react";
import { NAV, PUBLIC, finePointer, goTo, prefersReducedMotion } from "./constants";
import { useActiveSection, useReveal } from "./hooks";
import { profile, projects } from "./data";
import Boot from "./components/Boot";
import Cursor from "./components/Cursor";
import CommandPalette from "./components/CommandPalette";
import Nav from "./components/Nav";
import Hero from "./components/Hero";
import { About, Contact, Experience, Footer, Playground, Projects, Rail, Skills, Ticker } from "./components/Sections";
import "./styles.css";

const ids = ["top", ...NAV.map(([id]) => id)];

const shouldBoot = () => {
  try {
    return !prefersReducedMotion() && !window.sessionStorage.getItem("nk-booted");
  } catch (err) {
    return false;
  }
};

function Effects() {
  useEffect(() => {
    const root = document.documentElement;
    const bar = document.querySelector(".progress");
    let raf = 0;
    const onScroll = () => {
      const max = root.scrollHeight - window.innerHeight;
      if (bar) bar.style.transform = `scaleX(${max > 0 ? window.scrollY / max : 0})`;
    };
    const fine = finePointer() && !prefersReducedMotion();
    const onMove = (e) => {
      if (fine) {
        const btn = e.target.closest && e.target.closest(".btn");
        if (btn) {
          const r = btn.getBoundingClientRect();
          btn.style.setProperty("--tx", `${(e.clientX - (r.left + r.width / 2)) * 0.16}px`);
          btn.style.setProperty("--ty", `${(e.clientY - (r.top + r.height / 2)) * 0.26}px`);
        }
      }
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        root.style.setProperty("--mx", `${e.clientX}px`);
        root.style.setProperty("--my", `${e.clientY}px`);
      });
    };
    const onOut = (e) => {
      const btn = e.target.closest && e.target.closest(".btn");
      if (btn && !(e.relatedTarget && btn.contains(e.relatedTarget))) {
        btn.style.removeProperty("--tx");
        btn.style.removeProperty("--ty");
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerout", onOut);
    onScroll();
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerout", onOut);
      cancelAnimationFrame(raf);
    };
  }, []);
  return (
    <>
      <div className="spotlight" aria-hidden="true" />
      <div className="progress" aria-hidden="true" />
    </>
  );
}

export default function App() {
  const ref = useReveal();
  const active = useActiveSection(ids);
  const [booting, setBooting] = useState(shouldBoot);
  const [palette, setPalette] = useState(false);
  const isMac = typeof navigator !== "undefined" && /Mac|iPhone|iPad/.test(navigator.platform || navigator.userAgent);
  const modKey = isMac ? "⌘" : "Ctrl";

  const finishBoot = useCallback(() => {
    try { window.sessionStorage.setItem("nk-booted", "1"); } catch (err) { /* private mode */ }
    setBooting(false);
  }, []);

  useEffect(() => {
    const onKey = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setPalette((p) => !p);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const items = useMemo(() => {
    const open = (url) => () => window.open(url, "_blank", "noopener,noreferrer");
    const list = [
      ...[["top", "Top"], ...NAV].map(([id, label]) => ({ group: "Go to", label: label === "Top" ? "Home" : label, hint: id === "top" ? "" : `#${id}`, run: () => goTo(id) })),
      ...projects.filter((p) => p.live).map((p) => ({ group: "Projects", label: `${p.title}: live demo`, hint: "opens new tab", run: open(p.live) })),
      ...projects.filter((p) => p.code).map((p) => ({ group: "Projects", label: `${p.title}: source code`, hint: "GitHub", run: open(p.code) })),
      { group: "Actions", label: "Download resume", hint: "PDF", run: open(`${PUBLIC}/${profile.resume}`) },
      { group: "Actions", label: "Copy email address", hint: profile.email, run: () => navigator.clipboard && navigator.clipboard.writeText(profile.email) },
      { group: "Actions", label: "Send an email", hint: "mailto", run: () => { window.location.href = `mailto:${profile.email}`; } },
      { group: "Links", label: "GitHub", hint: "profile", run: open(profile.github) },
      { group: "Links", label: "LinkedIn", hint: "profile", run: open(profile.linkedin) },
      { group: "Links", label: "LeetCode", hint: "profile", run: open(profile.leetcode) },
    ];
    return list;
  }, []);

  return (
    <div ref={ref}>
      {booting && <Boot onDone={finishBoot} />}
      <Effects />
      <Cursor />
      <a className="skip" href="#main">Skip to content</a>
      <Nav onPalette={() => setPalette(true)} modKey={modKey} />
      <Rail active={active} />
      <main id="main">
        <Hero ready={!booting} />
        <Ticker />
        <About />
        <Experience />
        <Projects />
        <Playground />
        <Skills />
        <Contact />
      </main>
      <Footer />
      <CommandPalette open={palette} onClose={() => setPalette(false)} items={items} />
    </div>
  );
}
