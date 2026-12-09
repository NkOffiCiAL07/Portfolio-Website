import React, { useEffect, useState } from "react";
import { NAV, PUBLIC, goTo } from "../constants";
import { useActiveSection } from "../hooks";
import { profile } from "../data";

const ids = ["top", ...NAV.map(([id]) => id)];

function useClock() {
  const read = () =>
    new Date().toLocaleTimeString("en-GB", { timeZone: "Asia/Kolkata", hour: "2-digit", minute: "2-digit" });
  const [t, setT] = useState(read);
  useEffect(() => {
    const i = setInterval(() => setT(read()), 20000);
    return () => clearInterval(i);
  }, []);
  return t;
}

export default function Nav({ onPalette, modKey }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const active = useActiveSection(ids);
  const clock = useClock();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => { if (e.key === "Escape") setOpen(false); };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  const jump = (id) => (e) => {
    e.preventDefault();
    setOpen(false);
    goTo(id);
  };

  return (
    <header className={scrolled ? "nav scrolled" : "nav"}>
      <div className="wrap nav-inner">
        <a className="brand" href="#top" onClick={jump("top")}>
          <span className="brand-mark" aria-hidden="true">NK</span>
          <span className="brand-name">Nishant Kumar</span>
        </a>

        <nav id="site-nav" aria-label="Primary" className={open ? "nav-links open" : "nav-links"}>
          {NAV.map(([id, label]) => (
            <a key={id} href={`#${id}`} className={active === id ? "active" : ""} onClick={jump(id)}>
              {label}
            </a>
          ))}
        </nav>

        <div className="nav-tools">
          <span className="clock" title="Local time in Noida">
            <i className="pulse" aria-hidden="true" />
            Noida <b>{clock}</b>
          </span>
          <button type="button" className="kbd-btn" onClick={onPalette} aria-label="Open command palette">
            <kbd>{modKey}</kbd><kbd>K</kbd>
          </button>
          <a className="btn btn-small" href={`${PUBLIC}/${profile.resume}`} target="_blank" rel="noopener noreferrer">Resume</a>
          <button
            type="button"
            className="nav-toggle"
            aria-label="Toggle menu"
            aria-expanded={open}
            aria-controls="site-nav"
            onClick={() => setOpen((o) => !o)}
          >
            <span /><span /><span />
          </button>
        </div>
      </div>
    </header>
  );
}
