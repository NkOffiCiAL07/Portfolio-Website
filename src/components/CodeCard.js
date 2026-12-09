import React, { useEffect, useState } from "react";
import { prefersReducedMotion } from "../constants";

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

export default function CodeCard() {
  const [i, setI] = useState(0);
  useEffect(() => {
    if (prefersReducedMotion()) return undefined;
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
