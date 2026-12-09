import React, { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { PUBLIC } from "../constants";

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

export function Gallery({ media, title }) {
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
