import React, { useEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";

export default function CommandPalette({ open, onClose, items }) {
  const [q, setQ] = useState("");
  const [idx, setIdx] = useState(0);
  const input = useRef(null);
  const listRef = useRef(null);

  const list = useMemo(() => {
    const needle = q.trim().toLowerCase();
    if (!needle) return items;
    return items.filter((i) => `${i.label} ${i.hint || ""} ${i.group}`.toLowerCase().includes(needle));
  }, [items, q]);

  useEffect(() => {
    if (!open) return undefined;
    setQ("");
    setIdx(0);
    const prevFocus = document.activeElement;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const t = setTimeout(() => input.current && input.current.focus(), 0);
    return () => {
      clearTimeout(t);
      document.body.style.overflow = prevOverflow;
      if (prevFocus && prevFocus.focus) prevFocus.focus();
    };
  }, [open]);

  useEffect(() => {
    const el = listRef.current && listRef.current.querySelector("[aria-selected='true']");
    if (el && el.scrollIntoView) el.scrollIntoView({ block: "nearest" });
  }, [idx]);

  if (!open) return null;

  const run = (item) => {
    onClose();
    if (item) setTimeout(item.run, 60);
  };
  const onKey = (e) => {
    if (e.key === "Escape") onClose();
    else if (e.key === "ArrowDown") { e.preventDefault(); setIdx((i) => Math.min(list.length - 1, i + 1)); }
    else if (e.key === "ArrowUp") { e.preventDefault(); setIdx((i) => Math.max(0, i - 1)); }
    else if (e.key === "Enter") { e.preventDefault(); run(list[idx]); }
  };

  let lastGroup = "";
  return createPortal(
    <div className="pal" role="dialog" aria-modal="true" aria-label="Command palette" onClick={onClose}>
      <div className="pal-box" onClick={(e) => e.stopPropagation()}>
        <input
          ref={input}
          className="pal-input"
          value={q}
          placeholder="Type a command or search…"
          aria-label="Search commands"
          aria-controls="pal-list"
          onChange={(e) => { setQ(e.target.value); setIdx(0); }}
          onKeyDown={onKey}
        />
        <ul className="pal-list" id="pal-list" role="listbox" ref={listRef}>
          {list.length === 0 && <li className="pal-empty">No matches</li>}
          {list.map((item, n) => {
            const head = item.group !== lastGroup ? <li className="pal-group" role="presentation" key={`g-${item.group}`}>{item.group}</li> : null;
            lastGroup = item.group;
            return (
              <React.Fragment key={`${item.group}-${item.label}`}>
                {head}
                <li
                  role="option"
                  aria-selected={n === idx}
                  className={n === idx ? "pal-item on" : "pal-item"}
                  onMouseEnter={() => setIdx(n)}
                  onClick={() => run(item)}
                >
                  <span>{item.label}</span>
                  {item.hint && <em>{item.hint}</em>}
                </li>
              </React.Fragment>
            );
          })}
        </ul>
        <p className="pal-foot"><kbd>↑</kbd><kbd>↓</kbd> navigate <kbd>↵</kbd> run <kbd>esc</kbd> close</p>
      </div>
    </div>,
    document.body
  );
}
