import type { CSSProperties } from "react";
import type { CoverTone } from "../content/types";

/**
 * One small drawing per project, in the tile's own colour: what the product
 * does, in one movement. A chart draws itself, a code is scanned, a bar
 * slides in to ∀ and ∃. It plays once when the tile arrives and again when
 * the reader points at it. With reduced motion it is a still.
 *
 * Classes: `d` is a line that draws itself, `r` rises from its foot, `p`
 * appears; `scan`, `slide`, `column` and `bar` each move in their own sign.
 * `is-soft` and `is-full` set the weight of the colour. `--at` is the delay in ms. The colours live in brand.css.
 */
const at = (n: number) => ({ "--at": `${n}ms` }) as CSSProperties;
const Line = ({ d, t = 0, soft }: { d: string; t?: number; soft?: boolean }) => (
  <path className={soft ? "d is-soft" : "d"} d={d} pathLength={1} style={at(t)} />
);

const SIGNS: Record<CoverTone, () => JSX.Element> = {
  /* bars rise, the trend draws over them */
  analytics: () => (
    <>
      {[18, 30, 24, 42, 36, 54].map((h, i) => <rect key={i} className="r" x={6 + i * 19} y={70 - h} width="11" height={h} rx="2" style={at(i * 70)} />)}
      <Line d="M11 46 L30 34 L49 40 L68 22 L87 27 L108 8" t={450} />
    </>
  ),
  /* three versions, the newest on top */
  documents: () => (
    <>
      <Line d="M30 18 h34 v46 h-34 z" soft />
      <Line d="M40 12 h34 v46 h-34 z" t={150} soft />
      <Line d="M50 6 h24 l10 10 v36 h-34 z M74 6 v10 h10" t={300} />
      <Line d="M57 26 h20 M57 34 h20 M57 42 h12" t={650} />
    </>
  ),
  /* a code in the viewfinder, and the line that reads it */
  scan: () => (
    <>
      <Line d="M22 20 v-12 h12 M86 8 h12 v12 M98 58 v12 h-12 M34 70 h-12 v-12" />
      {[34, 40, 49, 54, 62, 71, 76, 84].map((x, i) => <rect key={x} className="p" x={x} y="22" width={i % 3 ? 3 : 6} height="34" style={at(200 + i * 40)} />)}
      <rect className="scan" x="18" y="12" width="84" height="2.5" />
    </>
  ),
  /* the catalogue: one template picked from the grid */
  catalogue: () => (
    <>
      {Array.from({ length: 8 }, (_, i) => <rect key={i} className={i === 5 ? "p is-full" : "p"} x={10 + (i % 4) * 26} y={12 + Math.floor(i / 4) * 32} width="20" height="25" rx="3" style={at(i * 60)} />)}
      <Line d="M41 56 l5 5 l9 -11" t={650} />
    </>
  ),
  /* a question, and an answer that cites its source */
  chat: () => (
    <>
      <Line d="M66 8 h34 a6 6 0 0 1 6 6 v8 a6 6 0 0 1 -6 6 h-34 a6 6 0 0 1 -6 -6 v-8 a6 6 0 0 1 6 -6 z" soft />
      <Line d="M20 36 h56 a6 6 0 0 1 6 6 v22 a6 6 0 0 1 -6 6 h-56 a6 6 0 0 1 -6 -6 v-22 a6 6 0 0 1 6 -6 z" t={250} />
      <Line d="M23 46 h46 M23 54 h34" t={550} />
      <rect className="p" x="23" y="60" width="9" height="5" rx="1.5" style={at(950)} /><rect className="p" x="35" y="60" width="9" height="5" rx="1.5" style={at(1050)} />
    </>
  ),
  /* the navigation opens beside the page */
  navigation: () => (
    <>
      <Line d="M12 8 h96 v62 h-96 z" soft />
      <rect className="slide" x="12" y="8" width="28" height="62" />
      <Line d="M50 22 h46 M50 32 h36 M50 48 h46 M50 58 h28" t={450} />
    </>
  ),
  /* a report: one column moves into place */
  report: () => (
    <>
      <Line d="M10 10 h100 v58 h-100 z M10 24 h100 M35 10 v58 M60 10 v58 M85 10 v58" soft />
      <rect className="column" x="60" y="10" width="25" height="58" />
      <Line d="M16 34 h12 M16 44 h9 M16 54 h12 M91 34 h12 M91 44 h8 M91 54 h12" t={450} />
    </>
  ),
  /* the rings of the 3D navigation */
  rings: () => (
    <>
      <Line d="M14 54 a46 16 0 1 0 92 0 a46 16 0 1 0 -92 0" soft />
      <Line d="M26 40 a34 12 0 1 0 68 0 a34 12 0 1 0 -68 0" t={180} />
      <Line d="M40 26 a20 7 0 1 0 40 0 a20 7 0 1 0 -40 0" t={360} />
      <circle className="p" cx="80" cy="26" r="4" style={at(800)} />
    </>
  ),
  /* wells flow into one line */
  wells: () => (
    <>
      {[10, 26, 42, 58].map((y, i) => <Line key={y} d={`M12 ${y} C40 ${y} 44 38 70 38`} t={i * 110} soft={i % 2 === 1} />)}
      <Line d="M70 38 H108" t={500} />
      {[10, 26, 42, 58].map((y, i) => <circle key={y} className="p" cx="12" cy={y} r="3.5" style={at(i * 110)} />)}
      <circle className="p" cx="108" cy="38" r="5" style={at(950)} />
    </>
  ),
  /* cover: a shield, and the check on it */
  shield: () => (
    <>
      <Line d="M60 6 L88 15 V38 C88 54 76 65 60 72 C44 65 32 54 32 38 V15 Z" />
      <Line d="M47 38 l9 9 l18 -19" t={550} />
    </>
  ),
  /* ∀ and ∃ on the grid of the brand book: stroke 12, bar 56 */
  quantifiers: () => (
    <g transform="translate(6 4) scale(0.72)">
      <path className="p is-full" fillRule="evenodd" d="M2 14 L15 14 L23 30 L53 30 L61 14 L74 14 L66 30 L76 30 L76 42 L60 42 L38 86 L16 42 L0 42 L0 30 L10 30 Z M29 42 L47 42 L38 60 Z" />
      <path className="p is-full" style={at(250)} transform="translate(88 0)" d="M64 6 L76 6 L76 94 L64 94 L64 86 L24 86 L24 74 L64 74 L64 26 L24 26 L24 14 L64 14 Z" />
      <rect className="bar" x="88" y="44" width="56" height="12" />
    </g>
  ),
  /* the loop of thread under the studio's name */
  thread: () => <Line d="M4 56 H58 C78 56 78 24 64 24 C50 24 50 56 70 56 H116" />,
  /* a month, and one day taken */
  calendar: () => (
    <>
      <Line d="M22 14 h76 v56 h-76 z M22 28 h76 M38 8 v10 M82 8 v10" />
      {Array.from({ length: 10 }, (_, i) => <circle key={i} className={i === 7 ? "p is-full" : "p"} cx={33 + (i % 5) * 13.5} cy={40 + Math.floor(i / 5) * 16} r={i === 7 ? 5.5 : 2.5} style={at(300 + i * 50)} />)}
    </>
  ),
};

export function CoverSign({ tone }: { tone: CoverTone }) {
  const Draw = SIGNS[tone];
  return <svg className="sign" viewBox="0 0 120 78" aria-hidden="true"><Draw /></svg>;
}
