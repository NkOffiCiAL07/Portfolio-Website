import React, { useState } from "react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { SiLeetcode } from "react-icons/si";
import { NAV, PUBLIC, goTo, hue, rich } from "../constants";
import { profile, about, education, mentoring, experience, projects, playground, skills, ticker } from "../data";
import avatar from "../assets/1.png";
import { Gallery } from "./Gallery";

export function Heading({ n, title, sub }) {
  return (
    <div className="heading" data-reveal>
      <span className="num">{n}</span>
      <h2><span>{title}</span></h2>
      {sub && <p>{sub}</p>}
    </div>
  );
}

export function Ticker() {
  const items = [...ticker, ...ticker];
  return (
    <div className="ticker" aria-hidden="true">
      <div className="ticker-track">
        {items.map((t, i) => (
          <span key={`${t}-${i}`}><b>/</b> {t}</span>
        ))}
      </div>
    </div>
  );
}

const highlights = [
  ["2023", "IIT Goa graduate"],
  ["7.54", "CGPA, B.Tech Maths and Computing"],
  ["4", "side projects shipped"],
  ["Mentor", "Siemens Mentorship Program"],
];

export function About() {
  return (
    <section id="about" className="section">
      <div className="wrap">
        <Heading n="01" title="About" />
        <div className="about-grid">
          <aside className="about-side" data-reveal>
            <figure className="avatar-card">
              <img src={avatar} alt="Illustration of Nishant Kumar waving" width="360" height="360" loading="lazy" />
              <figcaption>{profile.location}</figcaption>
            </figure>
            <ul className="facts">
              {highlights.map(([v, l]) => (
                <li key={l}><strong>{v}</strong><span>{l}</span></li>
              ))}
            </ul>
          </aside>
          <div className="about-text" data-reveal>
            <p className="about-lead">{about[0]}</p>
            {about.slice(1).map((p) => <p key={p.slice(0, 20)}>{p}</p>)}
          </div>
        </div>

        <div className="ledgers">
          <div data-reveal>
            <h3 className="mono-label">Education</h3>
            <ul className="ledger">
              {education.map((e) => (
                <li key={e.school}>
                  <em>{e.years}</em>
                  <div><strong>{e.school}</strong><span>{e.detail}</span></div>
                </li>
              ))}
            </ul>
          </div>
          <div data-reveal>
            <h3 className="mono-label amber">Mentoring and volunteering</h3>
            <ul className="ledger">
              {mentoring.map((m) => (
                <li key={m.title}>
                  <em>{m.when}</em>
                  <div><strong>{m.title}</strong></div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

function Job({ job, defaultOpen }) {
  const [open, setOpen] = useState(!!defaultOpen);
  const id = `job-${job.when.replace(/\W+/g, "")}`;
  return (
    <li className={open ? "job open" : "job"} style={hue(job.hue)} data-reveal>
      <button type="button" className="job-head" aria-expanded={open} aria-controls={id} onClick={() => setOpen((o) => !o)}>
        <span className="when">{job.when}</span>
        <span className="job-title">
          <strong>{job.role}</strong>
          <span>{job.company} · {job.place}</span>
        </span>
        <span className="chev" aria-hidden="true" />
      </button>
      <div className="job-body" id={id} role="region">
        <div>
          <ul className="points">
            {job.points.map((p) => <li key={p}>{rich(p)}</li>)}
          </ul>
          <ul className="tags">
            {job.stack.map((t) => <li key={t}>{t}</li>)}
          </ul>
        </div>
      </div>
    </li>
  );
}

export function Experience() {
  return (
    <section id="experience" className="section">
      <div className="wrap">
        <Heading n="02" title="Experience" sub="Click a role to open the details." />
        <ol className="jobs">
          {experience.map((job, i) => <Job key={job.role + job.when} job={job} defaultOpen={i === 0} />)}
        </ol>
      </div>
    </section>
  );
}

function ProjectCard({ p, i, total }) {
  const [open, setOpen] = useState(false);
  return (
    <article className={open ? "proj details-open" : "proj"} data-reveal style={hue(p.hue)}>
      <span className="proj-bignum" aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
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

export function Projects() {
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

export function Playground() {
  return (
    <section id="playground" className="section">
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
                  <a className="text-link" href={`${PUBLIC}/${p.live}`} target="_blank" rel="noopener noreferrer">Open it →</a>
                )}
                {p.code && (
                  <a className={p.live ? "text-link quiet" : "text-link"} href={p.code} target="_blank" rel="noopener noreferrer">View code</a>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Skills() {
  return (
    <section id="skills" className="section">
      <div className="wrap">
        <Heading n="05" title="Skills" />
        <ul className="skill-list">
          {skills.map((g) => (
            <li key={g.group} className="skill" data-reveal style={hue(g.hue)}>
              <h3>{g.group}</h3>
              <ul className="tags">
                {g.items.map((i) => <li key={i}>{i}</li>)}
              </ul>
            </li>
          ))}
        </ul>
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

export function Contact() {
  return (
    <section id="contact" className="section contact">
      <div className="wrap">
        <div data-reveal>
          <p className="eyebrow">Get in touch</p>
          <h2 className="big">Have a role or a<br /><span className="grad">project in mind?</span></h2>
          <a className="mail" href={`mailto:${profile.email}`} data-cursor>{profile.email}</a>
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

export function Footer() {
  return (
    <footer className="footer">
      <div className="wrap footer-grid">
        <div>
          <strong>{profile.name}</strong>
          <span>{profile.role}, {profile.company}</span>
        </div>
        <nav aria-label="Footer">
          {NAV.map(([id, label]) => (
            <a key={id} href={`#${id}`} onClick={(e) => { e.preventDefault(); goTo(id); }}>{label}</a>
          ))}
        </nav>
        <div className="footer-end">
          <span>© {new Date().getFullYear()} · Built with React · press ⌘K</span>
          <a href="#top" onClick={(e) => { e.preventDefault(); goTo("top"); }}>Back to top ↑</a>
        </div>
      </div>
    </footer>
  );
}

export function Rail({ active }) {
  return (
    <nav className="rail" aria-label="Sections">
      <ul>
        {[["top", "Top"], ...NAV].map(([id, label]) => (
          <li key={id}>
            <button type="button" className={active === (id === "top" ? "" : id) ? "on" : ""} onClick={() => goTo(id)} aria-label={`Go to ${label}`}>
              <span>{label}</span>
              <i />
            </button>
          </li>
        ))}
      </ul>
    </nav>
  );
}
