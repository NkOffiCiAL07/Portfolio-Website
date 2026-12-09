import React, { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import {
  profile,
  stats,
  about,
  education,
  mentoring,
  experience,
  projects,
  playground,
  skills,
  ticker,
  rotating,
} from "./data";
import { FaGithub, FaLinkedin, FaEnvelope } from "react-icons/fa";
import { SiLeetcode } from "react-icons/si";
import avatar from "./assets/1.png";
import "./styles.css";

const NAV = [
  ["about", "About"],
  ["experience", "Experience"],
  ["projects", "Projects"],
  ["playground", "Playground"],
  ["skills", "Skills"],
  ["contact", "Contact"],
];

const PUBLIC = process.env.PUBLIC_URL;

function useReveal() {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    const targets = el.querySelectorAll("[data-reveal]");
    if (!("IntersectionObserver" in window)) {
      targets.forEach((t) => t.classList.add("is-visible"));
      return undefined;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("is-visible");
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    targets.forEach((t) => io.observe(t));
    return () => io.disconnect();
  }, []);
  return ref;
}

function useActiveSection(ids) {
  const [active, setActive] = useState("");
  useEffect(() => {
    if (!("IntersectionObserver" in window)) return undefined;
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id === "top" ? "" : e.target.id);
        });
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, [ids]);
  return active;
}

const ids = ["top", ...NAV.map(([id]) => id)];

const hue = (h) => ({ "--h": h });
const rich = (t) => t.split("**").map((part, i) => (i % 2 ? <strong key={i}>{part}</strong> : part));

const TILT = ".stats li, .about-stats li, .mini, .skill, .avatar-card";
const GLASS = ".nav-inner, .stats li, .about-stats li, .side, .job, .mini, .skill, .avatar-card, .frame, .contact-card, .code-card";

function Effects() {
  const bar = useRef(null);
  useEffect(() => {
    const root = document.documentElement;
    let raf = 0;
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches
      && !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const reset = (el) => ["--rx", "--ry", "--tx", "--ty"].forEach((k) => el.style.removeProperty(k));
    const onOut = (e) => {
      const el = e.target.closest && e.target.closest(`${TILT}, .btn`);
      if (el && !(e.relatedTarget && el.contains(e.relatedTarget))) reset(el);
    };
    const onMove = (e) => {
      if (fine) {
        const tilt = e.target.closest && e.target.closest(TILT);
        if (tilt) {
          const r = tilt.getBoundingClientRect();
          tilt.style.setProperty("--ry", `${((e.clientX - r.left) / r.width - 0.5) * 10}deg`);
          tilt.style.setProperty("--rx", `${-((e.clientY - r.top) / r.height - 0.5) * 10}deg`);
        }
        const btn = e.target.closest && e.target.closest(".btn");
        if (btn) {
          const r = btn.getBoundingClientRect();
          btn.style.setProperty("--tx", `${(e.clientX - (r.left + r.width / 2)) * 0.18}px`);
          btn.style.setProperty("--ty", `${(e.clientY - (r.top + r.height / 2)) * 0.28}px`);
        }
      }
      const glass = e.target.closest && e.target.closest(GLASS);
      if (glass) {
        const r = glass.getBoundingClientRect();
        glass.style.setProperty("--gx", `${e.clientX - r.left}px`);
        glass.style.setProperty("--gy", `${e.clientY - r.top}px`);
      }
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        root.style.setProperty("--mx", `${e.clientX}px`);
        root.style.setProperty("--my", `${e.clientY}px`);
      });
    };
    const onScroll = () => {
      const max = root.scrollHeight - window.innerHeight;
      if (bar.current) bar.current.style.transform = `scaleX(${max > 0 ? window.scrollY / max : 0})`;
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerout", onOut);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerout", onOut);
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);
  return (
    <>
      <div className="spotlight" aria-hidden="true" />
      <div className="progress" ref={bar} aria-hidden="true" />
    </>
  );
}

function Rotator({ words }) {
  const [i, setI] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setI((n) => (n + 1) % words.length), 2200);
    return () => clearInterval(t);
  }, [words.length]);
  return (
    <span className="rotator" key={i} aria-live="off">
      {words[i]}
    </span>
  );
}

function Ticker() {
  const items = [...ticker, ...ticker];
  return (
    <div className="ticker" aria-hidden="true">
      <div className="ticker-track">
        {items.map((t, i) => (
          <span key={i} style={hue([265, 330, 38, 190, 150][i % 5])}>
            <b>✦</b> {t}
          </span>
        ))}
      </div>
    </div>
  );
}

function Nav() {
  const [open, setOpen] = useState(false);
  const active = useActiveSection(ids);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => { if (e.key === "Escape") setOpen(false); };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return (
    <header className={scrolled ? "nav scrolled" : "nav"}>
      <div className="wrap">
       <div className="nav-inner">
        <a className="brand" href="#top" onClick={() => setOpen(false)}>
          <span className="brand-mark" aria-hidden="true">NK<span>.</span></span>
          <span className="brand-name">Nishant Kumar</span>
        </a>
        <button
          className="nav-toggle"
          aria-label="Toggle menu"
          aria-expanded={open}
          aria-controls="site-nav"
          onClick={() => setOpen((o) => !o)}
        >
          <span /><span /><span />
        </button>
        <nav id="site-nav" aria-label="Primary" className={open ? "nav-links open" : "nav-links"}>
          {NAV.map(([id, label]) => (
            <a
              key={id}
              href={`#${id}`}
              className={active === id ? "active" : ""}
              onClick={() => setOpen(false)}
            >
              {label}
            </a>
          ))}
          <a className="btn btn-small" href={`${PUBLIC}/${profile.resume}`} target="_blank" rel="noopener noreferrer">
            Resume
          </a>
        </nav>
       </div>
      </div>
    </header>
  );
}

const SNIPPETS = [
  {
    file: "optimization.cpp",
    cap: "Avoid reallocations and copies",
    code: `// one allocation, no temporaries
std::vector<std::string> v;
v.reserve(n);

for (int i = 0; i < n; ++i)
  v.emplace_back(names[i]);`,
  },
  {
    file: "hash_lookup.cpp",
    cap: "O(1) average lookups",
    code: `// hash map instead of a linear scan
std::unordered_map<std::string, Inst*> idx;
idx.reserve(n);

if (auto it = idx.find(key); it != idx.end())
  return it->second;`,
  },
  {
    file: "move_semantics.cpp",
    cap: "Move and borrow, don't copy",
    code: `// move instead of copy
auto a = build_netlist();
auto b = std::move(a);

// borrow big objects by reference
void scan(const Netlist& nl);`,
  },
];

const TOKEN = /(\/\/.*$|\b(?:const|auto|for|int|return|if|void)\b|\b\w+(?=\())/gm;

function highlight(code) {
  return code.split("\n").map((line, n) => (
    <React.Fragment key={n}>
      {line.split(TOKEN).map((t, i) => {
        if (i % 2 === 0) return t;
        if (t.startsWith("//")) return <span key={i} className="c">{t}</span>;
        return <span key={i} className={/^(const|auto|for|int|return|if|void)$/.test(t) ? "k" : "f"}>{t}</span>;
      })}
      {"\n"}
    </React.Fragment>
  ));
}

function CodeCard() {
  const [i, setI] = useState(0);
  useEffect(() => {
    if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined;
    const t = setInterval(() => setI((n) => (n + 1) % SNIPPETS.length), 5000);
    return () => clearInterval(t);
  }, []);
  const sn = SNIPPETS[i];
  return (
    <figure className="code-card" aria-hidden="true">
      <div className="code-bar"><i /><i /><i /><span>{sn.file}</span></div>
      <pre key={i} className={i ? "swap" : undefined}>{highlight(sn.code)}</pre>
      <figcaption>
        <span>{sn.cap}</span>
        <span className="dots">{SNIPPETS.map((x, n) => <i key={x.file} className={n === i ? "on" : ""} />)}</span>
      </figcaption>
    </figure>
  );
}

function Hero() {
  return (
    <section className="hero" id="top">
      <div className="wrap hero-grid">
        <div>
          <p className="eyebrow"><i className="pulse" />{profile.role} · {profile.company}</p>
          <h1>
            <span className="hello">Hi, I'm</span>
            <span className="nowrap">{profile.name}.</span>
            <span className="grad role">C++ Developer &amp; Python Automator</span>
          </h1>
          <p className="lead">
            I work on Tessent DFT at Siemens EDA, where I speed up netlist and RTL
            workloads and cut memory use. On the side I build full-stack products
            end to end.
          </p>
          <p className="now">
            Right now I'm into <Rotator words={rotating} />
          </p>
          <div className="cta">
            <a className="btn" href="#projects">View projects</a>
            <a className="btn btn-ghost" href={`${PUBLIC}/${profile.resume}`} target="_blank" rel="noopener noreferrer">
              Download resume
            </a>
          </div>
          <ul className="socials">
            <li><a href={profile.github} target="_blank" rel="noopener noreferrer"><FaGithub aria-hidden="true" />GitHub</a></li>
            <li><a href={profile.linkedin} target="_blank" rel="noopener noreferrer"><FaLinkedin aria-hidden="true" />LinkedIn</a></li>
            <li><a href={profile.leetcode} target="_blank" rel="noopener noreferrer"><SiLeetcode aria-hidden="true" />LeetCode</a></li>
            <li><a href={`mailto:${profile.email}`}><FaEnvelope aria-hidden="true" />Email</a></li>
          </ul>
        </div>

        <CodeCard />
      </div>

      <div className="wrap">
        <ul className="stats">
          {stats.map((s, i) => (
            <li key={s.value} style={hue([172, 232, 205][i % 3])}>
              <strong>{s.value}</strong>
              <span>{s.label}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function Heading({ n, title, sub }) {
  return (
    <div className="heading" data-reveal>
      <span className="num">{n}</span>
      <h2>{title}</h2>
      {sub && <p>{sub}</p>}
    </div>
  );
}

function About() {
  return (
    <section id="about" className="section">
      <div className="wrap">
        <Heading n="01" title="About" />
        <div className="about-top">
          <figure className="avatar-card" data-reveal>
            <img src={avatar} alt="Illustration of Nishant Kumar waving" width="360" height="360" loading="lazy" />
            <figcaption>{profile.location}</figcaption>
          </figure>
          <div className="prose" data-reveal>
            {about.map((p) => <p key={p.slice(0, 20)}>{p}</p>)}
            <ul className="tags focus">
              {rotating.map((r) => <li key={r}>{r}</li>)}
            </ul>
          </div>
        </div>
        <ul className="about-stats" data-reveal>
          {highlights.map(([v, l]) => (
            <li key={l}><strong>{v}</strong><span>{l}</span></li>
          ))}
        </ul>
        <div className="about-bottom">
          <div className="side" data-reveal>
            <h3>Education</h3>
            <ul className="plain">
              {education.map((e) => (
                <li key={e.school}>
                  <strong>{e.school}</strong>
                  <span>{e.detail}</span>
                  <em>{e.years}</em>
                </li>
              ))}
            </ul>
          </div>
          <div className="side" data-reveal>
            <h3>Mentoring and volunteering</h3>
            <ul className="plain">
              {mentoring.map((m) => (
                <li key={m.title}>
                  <strong>{m.title}</strong>
                  <em>{m.when}</em>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

const highlights = [
  ["2023", "IIT Goa graduate"],
  ["7.54", "CGPA, B.Tech Maths and Computing"],
  ["4", "side projects shipped"],
  ["Mentor", "Siemens Mentorship Program"],
];

const SHOWN = 3;

function Job({ job }) {
  const [open, setOpen] = useState(false);
  const extra = job.points.length - SHOWN;
  const visible = open || extra <= 0 ? job.points : job.points.slice(0, SHOWN);
  return (
    <li className="job" data-reveal style={hue(job.hue)}>
      <div className="job-head">
        <div>
          <h3>{job.role}</h3>
          <p className="co">{job.company} · {job.place}</p>
        </div>
        <span className="when">{job.when}</span>
      </div>
      <ul className="points">
        {visible.map((p) => <li key={p}>{rich(p)}</li>)}
      </ul>
      {extra > 0 && (
        <button type="button" className="more-btn" aria-expanded={open} onClick={() => setOpen((o) => !o)}>
          {open ? "Show less" : `Show ${extra} more`}
        </button>
      )}
      <ul className="tags">
        {job.stack.map((t) => <li key={t}>{t}</li>)}
      </ul>
    </li>
  );
}

function Experience() {
  return (
    <section id="experience" className="section alt">
      <div className="wrap">
        <Heading n="02" title="Experience" />
        <ol className="timeline">
          {experience.map((job) => <Job key={job.role + job.when} job={job} />)}
        </ol>
      </div>
    </section>
  );
}

function Lightbox({ shots, index, setIndex, onClose, title, wide }) {
  const root = useRef(null);
  const many = shots.length > 1;
  useEffect(() => {
    const prevFocus = document.activeElement;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const first = root.current && root.current.querySelector("button");
    if (first) first.focus();
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
      else if (e.key === "ArrowRight" && many) setIndex((i) => (i + 1) % shots.length);
      else if (e.key === "ArrowLeft" && many) setIndex((i) => (i - 1 + shots.length) % shots.length);
      else if (e.key === "Tab" && root.current) {
        const f = [...root.current.querySelectorAll("button")];
        if (!f.length) return;
        const firstEl = f[0];
        const lastEl = f[f.length - 1];
        if (e.shiftKey && document.activeElement === firstEl) { e.preventDefault(); lastEl.focus(); }
        else if (!e.shiftKey && document.activeElement === lastEl) { e.preventDefault(); firstEl.focus(); }
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
      if (prevFocus && prevFocus.focus) prevFocus.focus();
    };
  }, [many, onClose, setIndex, shots.length]);

  const shot = shots[index];
  return createPortal(
    <div className="lb" role="dialog" aria-modal="true" aria-label={`${title} screenshots`} ref={root} onClick={onClose}>
      <button type="button" className="lb-close" aria-label="Close" onClick={onClose}>✕</button>
      {many && (
        <button type="button" className="lb-nav prev" aria-label="Previous screenshot" onClick={(e) => { e.stopPropagation(); setIndex((i) => (i - 1 + shots.length) % shots.length); }}>‹</button>
      )}
      <figure className="lb-fig" onClick={(e) => e.stopPropagation()}>
        <div className={wide ? "lb-scroll wide" : "lb-scroll"}>
          <img src={`${PUBLIC}/${shot.src}`} alt={shot.alt} />
        </div>
        <figcaption>
          {title}{shot.label ? ` · ${shot.label}` : ""}{many ? `  (${index + 1} / ${shots.length})` : ""}
        </figcaption>
      </figure>
      {many && (
        <button type="button" className="lb-nav next" aria-label="Next screenshot" onClick={(e) => { e.stopPropagation(); setIndex((i) => (i + 1) % shots.length); }}>›</button>
      )}
    </div>,
    document.body
  );
}

function Gallery({ media, title }) {
  const [i, setI] = useState(0);
  const [zoom, setZoom] = useState(null);
  const shots = media.shots;
  const closeZoom = () => {
    if (zoom !== null && media.type === "browser") setI(zoom);
    setZoom(null);
  };
  const lightbox =
    zoom !== null ? <Lightbox shots={shots} index={zoom} setIndex={setZoom} onClose={closeZoom} title={title} wide={media.type === "browser"} /> : null;

  if (media.type === "phones") {
    return (
      <>
        <div className="phones">
          {shots.map((sh, n) => (
            <button key={sh.src} type="button" aria-label={`Enlarge: ${sh.alt}`} onClick={() => setZoom(n)}>
              <img src={`${PUBLIC}/${sh.src}`} alt={sh.alt} loading="lazy" decoding="async" />
            </button>
          ))}
        </div>
        {lightbox}
      </>
    );
  }
  return (
    <div className="frame-wrap">
      <div className="frame">
        <div className="frame-bar">
          <i /><i /><i />
          <span>{media.url}</span>
        </div>
        <div className="stage" style={{ aspectRatio: media.ratio }}>
          {shots.map((sh, n) => (
            <img
              key={sh.src}
              src={`${PUBLIC}/${sh.src}`}
              alt={sh.alt}
              loading={n === 0 ? "eager" : "lazy"}
              decoding="async"
              className={n === i ? "on" : ""}
              aria-hidden={n !== i}
            />
          ))}
          <button type="button" className="zoom-btn" aria-label={`Enlarge ${title} screenshot`} onClick={() => setZoom(i)}>
            <span className="zoom-hint">Enlarge ⤢</span>
          </button>
        </div>
      </div>
      {shots.length > 1 && (
        <div className="shots" role="group" aria-label={`${title} screenshots`}>
          {shots.map((sh, n) => (
            <button key={sh.src} type="button" className={n === i ? "on" : ""} aria-pressed={n === i} onClick={() => setI(n)}>
              {sh.label}
            </button>
          ))}
        </div>
      )}
      {lightbox}
    </div>
  );
}

function ProjectCard({ p, i, total }) {
  const [open, setOpen] = useState(false);
  return (
    <article className={open ? "proj details-open" : "proj"} data-reveal style={hue(p.hue)}>
      <div className="proj-media">
        <Gallery media={p.media} title={p.title} />
      </div>
      <div className="proj-info">
        <p className="proj-no" aria-hidden="true"><b>{String(i + 1).padStart(2, "0")}</b> / {String(total).padStart(2, "0")}</p>
        <ul className="badges">
          {p.status.map((st) => (
            <li key={st} className={st.startsWith("Live") ? "badge live" : "badge"}>{st}</li>
          ))}
        </ul>
        <h3>{p.title}</h3>
        <p className="tagline">{p.tagline}</p>
        {p.metric && <p className="metric"><strong>{p.metric.value}</strong><span>{p.metric.label}</span></p>}
        <p className="summary">{p.summary}</p>
        <ul className="points">
          {p.points.map((pt) => <li key={pt}>{pt}</li>)}
        </ul>
        <button type="button" className="more-btn proj-toggle" aria-expanded={open} onClick={() => setOpen(!open)}>
          {open ? "Hide details" : "Show details"}
        </button>
        <ul className="tags">
          {p.tags.map((t) => <li key={t}>{t}</li>)}
        </ul>
        <div className="links">
          {p.live && <a className="btn btn-small" href={p.live} target="_blank" rel="noopener noreferrer">Live demo ↗</a>}
          {p.code && <a className="btn btn-small btn-ghost" href={p.code} target="_blank" rel="noopener noreferrer">Code ↗</a>}
        </div>
      </div>
    </article>
  );
}

function Projects() {
  return (
    <section id="projects" className="section">
      <div className="wrap">
        <Heading n="03" title="Projects" sub="Four products I've built and shipped. Open the live app or read the code." />
        <div className="proj-list">
          {projects.map((p, i) => <ProjectCard key={p.title} p={p} i={i} total={projects.length} />)}
        </div>
        <p className="more">
          More on <a href={profile.github} target="_blank" rel="noopener noreferrer">GitHub ↗</a>
        </p>
      </div>
    </section>
  );
}

function Playground() {
  return (
    <section id="playground" className="section alt">
      <div className="wrap">
        <Heading n="04" title="Playground" sub="Smaller projects built for practice and for fun." />
        <div className="mini-grid">
          {playground.map((p) => (
            <article key={p.title} className="mini" data-reveal style={hue(p.hue)}>
              <h3>{p.title}</h3>
              <p>{p.text}</p>
              <ul className="tags">
                {p.tags.map((t) => <li key={t}>{t}</li>)}
              </ul>
              <div className="mini-links">
                {p.live && (
                  <a className="text-link" href={`${PUBLIC}/${p.live}`} target="_blank" rel="noopener noreferrer">
                    Open it →
                  </a>
                )}
                {p.code && (
                  <a className={p.live ? "text-link quiet" : "text-link"} href={p.code} target="_blank" rel="noopener noreferrer">
                    View code
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Skills() {
  return (
    <section id="skills" className="section">
      <div className="wrap">
        <Heading n="05" title="Skills" />
        <div className="skill-grid">
          {skills.map((g) => (
            <div key={g.group} className="skill" data-reveal style={hue(g.hue)}>
              <h3>{g.group}</h3>
              <ul className="tags">
                {g.items.map((i) => <li key={i}>{i}</li>)}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function CopyEmail() {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
    } catch (err) {
      const t = document.createElement("textarea");
      t.value = profile.email;
      document.body.appendChild(t);
      t.select();
      document.execCommand("copy");
      document.body.removeChild(t);
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };
  return (
    <button type="button" className="btn btn-ghost" onClick={copy}>
      {copied ? "Copied ✓" : "Copy email"}
      <span className="sr-only" role="status">{copied ? "Email address copied to clipboard" : ""}</span>
    </button>
  );
}

function Contact() {
  return (
    <section id="contact" className="section contact">
      <div className="wrap">
        <div className="contact-card" data-reveal>
          <p className="eyebrow">Get in touch</p>
          <h2 className="big">Have a role or a <span className="grad">project in mind?</span></h2>
          <p className="contact-sub">I'm based in {profile.location}. The quickest way to reach me is email.</p>
          <a className="btn btn-big" href={`mailto:${profile.email}`}>{profile.email}</a>
          <div className="contact-actions">
            <CopyEmail />
            <a className="btn btn-ghost" href={`${PUBLIC}/${profile.resume}`} target="_blank" rel="noopener noreferrer">Download resume</a>
          </div>
          <ul className="socials">
            <li><a href={profile.linkedin} target="_blank" rel="noopener noreferrer"><FaLinkedin aria-hidden="true" />LinkedIn</a></li>
            <li><a href={profile.github} target="_blank" rel="noopener noreferrer"><FaGithub aria-hidden="true" />GitHub</a></li>
            <li><a href={profile.leetcode} target="_blank" rel="noopener noreferrer"><SiLeetcode aria-hidden="true" />LeetCode</a></li>
            <li><a href={profile.phoneHref}>{profile.phone}</a></li>
          </ul>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="footer">
      <div className="wrap footer-grid">
        <div>
          <strong>{profile.name}</strong>
          <span>{profile.role}, {profile.company}</span>
        </div>
        <nav aria-label="Footer">
          {NAV.map(([id, label]) => <a key={id} href={`#${id}`}>{label}</a>)}
        </nav>
        <div className="footer-end">
          <span>© {new Date().getFullYear()} · Built with React</span>
          <a href="#top">Back to top ↑</a>
        </div>
      </div>
    </footer>
  );
}

export default function App() {
  const ref = useReveal();
  return (
    <div ref={ref}>
      <Effects />
      <a className="skip" href="#main">Skip to content</a>
      <Nav />
      <main id="main">
        <Hero />
        <Ticker />
        <About />
        <Experience />
        <Projects />
        <Playground />
        <Skills />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
