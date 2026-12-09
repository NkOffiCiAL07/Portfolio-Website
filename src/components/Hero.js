import React from "react";
import { PUBLIC, goTo, hue } from "../constants";
import { profile, stats, rotating } from "../data";
import { FaGithub, FaLinkedin, FaEnvelope } from "react-icons/fa";
import { SiLeetcode } from "react-icons/si";
import CircuitCanvas from "./CircuitCanvas";
import Scramble from "./Scramble";
import CodeCard from "./CodeCard";
import CountUp from "./CountUp";

function Rotator({ words }) {
  const [i, setI] = React.useState(0);
  React.useEffect(() => {
    const t = setInterval(() => setI((n) => (n + 1) % words.length), 2200);
    return () => clearInterval(t);
  }, [words.length]);
  return <span className="rotator" key={i} aria-live="off">{words[i]}</span>;
}

export default function Hero({ ready }) {
  return (
    <section className="hero" id="top">
      <CircuitCanvas />
      <div className="wrap hero-inner">
        <p className="eyebrow"><i className="pulse" />{profile.role} · {profile.company}</p>

        <h1>
          <span className="sr-only">{profile.name}, C++ Developer and Python Automator</span>
          <span className="display" aria-hidden="true">
            <span className="hello">Hi, I'm</span>
            <Scramble text="NISHANT" start={ready} className="d-line" />
            <Scramble text="KUMAR." start={ready} duration={1100} className="d-line outline" />
          </span>
        </h1>

        <div className="hero-cols">
          <div>
            <p className="role-line"><span className="grad">C++ Developer &amp; Python Automator</span></p>
            <p className="lead">
              I work on Tessent DFT at Siemens EDA, where I speed up netlist and RTL
              workloads and cut memory use. On the side I build full-stack products
              end to end.
            </p>
            <p className="now">Right now I'm into <Rotator words={rotating} /></p>
            <div className="cta">
              <a className="btn" href="#projects" onClick={(e) => { e.preventDefault(); goTo("projects"); }}>View projects</a>
              <a className="btn btn-ghost" href={`${PUBLIC}/${profile.resume}`} target="_blank" rel="noopener noreferrer">Download resume</a>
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

        <ul className="stats">
          {stats.map((s, i) => (
            <li key={s.value} style={hue([172, 232, 205][i % 3])}>
              <strong><CountUp value={s.value} /></strong>
              <span>{s.label}</span>
            </li>
          ))}
        </ul>
      </div>
      <p className="scroll-cue" aria-hidden="true">scroll</p>
    </section>
  );
}
