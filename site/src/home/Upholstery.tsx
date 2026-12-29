import { useEffect, useRef, useState } from "react";
import type { KeyboardEvent, PointerEvent } from "react";
import { Link } from "react-router-dom";
import { asset } from "../system/asset";
import { reduced } from "../system/motion";
import type { Armchair, Fabric } from "./armchair";

const F = asset("/work/studiobukle/fabrics");
const FABRICS: (Fabric & { name: string })[] = [
  { name: "Peacocks, printed", src: `${F}/tkanina-pawie.jpg`, kind: "print" },
  { name: "Bouclé, sage", src: `${F}/tkanina-boucle.jpg`, kind: "boucle" },
  { name: "Velour, bottle green", src: `${F}/tkanina-aksamit-zielen.jpg`, kind: "velour" },
  { name: "Velour, mustard", src: `${F}/tkanina-aksamit.jpg`, kind: "velour" },
  { name: "Check, cotton", src: `${F}/tkanina-krata-zielona.jpg`, kind: "print" },
];
const REST = -0.5;
const STEP = Math.PI / 8;

/**
 * The armchair from studiobukle.pl, on the home page: a swatch upholsters
 * it, a drag or the two buttons turn it. The viewer and three.js load when
 * the section comes near the screen. If the viewer cannot start, or loses
 * its graphics context, a screenshot from the case study stands in.
 */
export function Upholstery() {
  const root = useRef<HTMLDivElement | null>(null);
  const canvas = useRef<HTMLCanvasElement | null>(null);
  const old = useRef<HTMLCanvasElement | null>(null);
  const chair = useRef<Armchair | null>(null);
  const angle = useRef(REST);
  const goal = useRef(REST);
  const spin = useRef(0);
  const drag = useRef<{ x: number; from: number } | null>(null);
  const chosen = useRef(0);
  const dressed = useRef(false);
  const [state, setState] = useState<"waiting" | "ready" | "failed">("waiting");
  const [fabric, setFabric] = useState(0);
  /** The fabric on the chair; it follows `fabric` once the image has loaded. */
  const [worn, setWorn] = useState<number | null>(null);
  const [missing, setMissing] = useState(false);

  useEffect(() => {
    const el = root.current, cv = canvas.current;
    if (!el || !cv) return;
    let gone = false;
    const fail = (err: unknown) => {
      if (gone) return;
      console.error("The armchair did not start or stopped", err);
      resize.disconnect();
      chair.current?.dispose();
      chair.current = null;
      setState("failed");
    };
    const resize = new ResizeObserver(() => chair.current?.resize());
    const near = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      near.disconnect();
      import("./armchair")
        .then(({ createArmchair }) => {
          if (gone) return;
          const made = createArmchair(cv, () => fail(new Error("The graphics context was lost")));
          chair.current = made;
          made.turn(angle.current);
          made.resize();
          resize.observe(cv);
          void dress(chosen.current);
        })
        .catch(fail);
    }, { rootMargin: "600px 0px" });
    near.observe(el);
    return () => {
      gone = true;
      dressed.current = false;
      near.disconnect();
      resize.disconnect();
      cancelAnimationFrame(spin.current);
      spin.current = 0;
      chair.current?.dispose();
      chair.current = null;
    };
  }, []);

  /** Turn to an angle, easing there unless the reader asked for less motion. */
  const turnTo = (to: number) => {
    goal.current = to;
    if (reduced()) { angle.current = to; chair.current?.turn(to); return; }
    const step = () => {
      const left = goal.current - angle.current;
      angle.current = Math.abs(left) < 0.002 ? goal.current : angle.current + left * 0.14;
      chair.current?.turn(angle.current);
      spin.current = angle.current === goal.current ? 0 : requestAnimationFrame(step);
    };
    if (!spin.current) spin.current = requestAnimationFrame(step);
  };

  /** The old fabric, kept as a picture on top, rolls away like a blind. */
  const dress = async (i: number) => {
    chosen.current = i;
    setFabric(i);
    setMissing(false);
    const c = chair.current, cv = canvas.current, top = old.current;
    if (!c || !cv || !top) return;
    const first = !dressed.current;
    try {
      const applied = await c.dress(FABRICS[i], () => {
        top.width = cv.width;
        top.height = cv.height;
        top.getContext("2d")?.drawImage(cv, 0, 0);
      });
      if (!applied) return; // a later swatch was chosen meanwhile
    } catch (err) {
      if (chair.current !== c) return;
      console.error("The fabric did not load", err);
      if (chosen.current === i) setMissing(true);
      return;
    }
    dressed.current = true;
    setWorn(i);
    setState("ready");
    if (!first && !reduced()) {
      top.animate(
        [{ clipPath: "inset(0 0 0 0)", opacity: 1 }, { clipPath: "inset(100% 0 0 0)", opacity: 1 }],
        { duration: 750, easing: "cubic-bezier(.65,0,.25,1)" },
      );
    }
  };

  const down = (e: PointerEvent<HTMLCanvasElement>) => {
    if (state !== "ready") return;
    e.currentTarget.setPointerCapture(e.pointerId);
    drag.current = { x: e.clientX, from: goal.current };
  };
  const move = (e: PointerEvent<HTMLCanvasElement>) => {
    if (drag.current) turnTo(drag.current.from + (e.clientX - drag.current.x) * 0.01);
  };
  const up = () => { drag.current = null; };

  /** Arrow keys move through the swatches, as in any radio group. */
  const keys = (e: KeyboardEvent<HTMLDivElement>) => {
    const by = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key];
    if (!by) return;
    e.preventDefault();
    const next = (fabric + by + FABRICS.length) % FABRICS.length;
    void dress(next);
    e.currentTarget.querySelectorAll<HTMLButtonElement>("button")[next]?.focus();
  };

  return (
    <div className="uph" ref={root}>
      <div className="uph__room">
        {state === "failed" ? (
          <img className="uph__still" src={asset("/work/studiobukle/new-desk-fabrics-pattern.jpg")} alt="The site of studiobukle: fabric swatches beside an armchair in the chosen pattern" loading="lazy" />
        ) : (
          <>
            <canvas
              ref={canvas}
              className={state === "ready" ? "uph__canvas is-ready" : "uph__canvas"}
              role="img"
              aria-label={worn === null ? "An armchair in 3D, loading" : `An armchair in 3D, upholstered in ${FABRICS[worn].name}`}
              onPointerDown={down}
              onPointerMove={move}
              onPointerUp={up}
              onPointerCancel={up}
            />
            <canvas ref={old} className="uph__old" aria-hidden="true" />
            <span className="uph__hint" aria-hidden="true">{state === "ready" ? "Drag to turn" : missing ? "" : "Loading the armchair"}</span>
            <div className="uph__turn">
              <button type="button" onClick={() => turnTo(goal.current - STEP)} disabled={state !== "ready"} aria-label="Turn the armchair left"><span aria-hidden="true">←</span></button>
              <button type="button" onClick={() => turnTo(goal.current + STEP)} disabled={state !== "ready"} aria-label="Turn the armchair right"><span aria-hidden="true">→</span></button>
            </div>
          </>
        )}
      </div>
      <div className="uph__text">
        <h3 className="uph__title">Choose a fabric. The chair wears it.</h3>
        <p className="uph__note">
          An interior designer has to see the fabric on the furniture before a client pays for it. The chair is a model
          built in code for studiobukle, an upholstery studio, and it runs on their site.
        </p>
        {state === "failed" && <p className="uph__name">The 3D chair could not start here, so this is a picture of it. Reload the page to try again.</p>}
        {state !== "failed" && (
          <>
            <div className="uph__swatches" role="radiogroup" aria-label="Fabric" onKeyDown={keys}>
              {FABRICS.map((f, i) => (
                <button key={f.src} type="button" role="radio" aria-checked={i === fabric} tabIndex={i === fabric ? 0 : -1} aria-label={f.name} onClick={() => void dress(i)}>
                  <img src={f.src} alt="" loading="lazy" decoding="async" />
                </button>
              ))}
            </div>
            <p className="uph__name" role="status">{missing ? "This fabric did not load. Choose it again to retry." : FABRICS[fabric].name}</p>
          </>
        )}
        <Link className="hm-link" to="/work/studiobukle">How the studio got its name and site</Link>
      </div>
    </div>
  );
}
