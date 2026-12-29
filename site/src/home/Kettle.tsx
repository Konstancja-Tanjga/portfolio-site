import { useEffect, useRef, useState } from "react";
import { reduced } from "../system/motion";
import { raptors } from "./raptors";

/**
 * A kettle: raptors circling up on one thermal, drawn to one scale, so a
 * kestrel is as small beside a vulture as it is in the sky. Pointing at a
 * bird, or reaching it with the keyboard, holds it still and says how to
 * tell it apart. The sky has a pause button, because it never stops by
 * itself; with reduced motion the birds are placed and stay there.
 */

/** Where each bird circles: centre and radii as shares of the sky, seconds per circle, starting phase. */
const ORBITS = [
  { x: 0.3, y: 0.5, rx: 0.17, ry: 0.16, turn: 46, at: 0.1 },
  { x: 0.67, y: 0.46, rx: 0.17, ry: 0.17, turn: 40, at: 0.62 },
  { x: 0.5, y: 0.3, rx: 0.15, ry: 0.1, turn: 34, at: 0.3 },
  { x: 0.82, y: 0.66, rx: 0.09, ry: 0.1, turn: 30, at: 0.85 },
  { x: 0.16, y: 0.24, rx: 0.08, ry: 0.07, turn: 26, at: 0.45 },
];
/** Pixels per centimetre of wingspan, by the width of the sky. */
const scale = (width: number) => Math.min(0.62, Math.max(0.3, width / 1900));

export function Kettle() {
  const sky = useRef<HTMLDivElement | null>(null);
  const birds = useRef<(HTMLButtonElement | null)[]>([]);
  const [held, setHeld] = useState<number | null>(null);
  const [paused, setPaused] = useState(false);
  const [still] = useState(reduced);
  const stop = useRef({ held, paused });
  stop.current = { held, paused };

  useEffect(() => {
    const el = sky.current;
    if (!el) return;
    const phase = ORBITS.map((o) => o.at);
    let raf = 0, last = 0;
    /** The drawings differ in width, so each is measured: the wings, not the box, are to scale. */
    const fit = birds.current.map((b) => 216 / (b?.querySelector("path")?.getBBox().width || 200));
    const place = () => {
      const W = el.clientWidth, H = el.clientHeight;
      ORBITS.forEach((o, i) => {
        const b = birds.current[i];
        if (!b) return;
        const a = phase[i] * Math.PI * 2;
        const x = (o.x + Math.cos(a) * o.rx) * W, y = (o.y + Math.sin(a) * o.ry) * H;
        // the head (negative y) points along the circle
        const heading = Math.atan2(Math.cos(a) * o.ry * H, -Math.sin(a) * o.rx * W) + Math.PI / 2;
        const [low, high] = raptors[i].span;
        b.style.width = `${(((low + high) / 2) * scale(W) * fit[i]).toFixed(1)}px`;
        b.style.transform = `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px) translate(-50%, -50%)`;
        // banked into the turn: the inner wing is lower, nearer to the reader below
        (b.firstElementChild as SVGElement).style.transform = `rotate(${heading.toFixed(3)}rad) rotateY(-24deg)`;
      });
    };
    const step = (now: number) => {
      const dt = last ? Math.min(0.1, (now - last) / 1000) : 0;
      last = now;
      if (!stop.current.paused) ORBITS.forEach((o, i) => { if (stop.current.held !== i) phase[i] = (phase[i] + dt / o.turn) % 1; });
      place();
      raf = requestAnimationFrame(step);
    };
    place();
    const size = new ResizeObserver(place);
    size.observe(el);
    // circling only while the sky is on screen
    const seen = new IntersectionObserver(([e]) => {
      cancelAnimationFrame(raf);
      raf = 0;
      last = 0;
      if (e.isIntersecting && !still) raf = requestAnimationFrame(step);
    });
    seen.observe(el);
    return () => { cancelAnimationFrame(raf); size.disconnect(); seen.disconnect(); };
  }, [still]);

  const bird = held === null ? null : raptors[held];
  return (
    <div className="ket">
      <div className="ket__sky" ref={sky} role="group" aria-label="Five birds of prey, drawn to one scale">
        {raptors.map((r, i) => (
          <button
            key={r.id}
            type="button"
            className={held === i ? "ket__bird is-held" : "ket__bird"}
            ref={(el) => { birds.current[i] = el; }}
            aria-label={`${r.name}, ${r.latin}. ${r.span[0]} to ${r.span[1]} cm. ${r.cue}`}
            onPointerEnter={(e) => { if (e.pointerType === "mouse") setHeld(i); }}
            onPointerLeave={(e) => { if (e.pointerType !== "mouse") return; const f = birds.current.indexOf(document.activeElement as HTMLButtonElement); setHeld(f < 0 ? null : f); }}
            onFocus={() => setHeld(i)}
            onBlur={() => setHeld((h) => (h === i ? null : h))}
            onClick={() => setHeld(i)}
          >
            <svg viewBox="-108 -60 216 160" aria-hidden="true"><path d={r.path} /></svg>
          </button>
        ))}
      </div>
      <div className="ket__foot">
        <p className="ket__cue" aria-hidden="true">
          {bird ? (
            <><strong>{bird.name}</strong> <i>{bird.latin}</i> <span>{bird.span[0]} to {bird.span[1]} cm. {bird.cue}</span></>
          ) : (
            <span>Choose a bird to see how to tell it apart.</span>
          )}
        </p>
        {!still && <button type="button" className="ket__pause" onClick={() => setPaused((p) => !p)}>{paused ? "Let them circle" : "Hold the birds"}</button>}
      </div>
    </div>
  );
}
