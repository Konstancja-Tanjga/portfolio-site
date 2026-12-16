import { Link } from "react-router-dom";

import type { Route } from "../content/types";
import { Mark } from "../home/marks";
import { useReveal } from "./Reveal";
import { Lane } from "./Wall";

/**
 * Two routes into code, drawn on the sheet's paper.
 *
 * Each route is a row of three tool windows joined by a dimension line.
 * The two rows end in the same place, and that is the drawing's point:
 * whichever tool goes first, the build reads a Figma frame, never a
 * screenshot. A route may carry a return line under its row, drawn from
 * the last window back to the first, for work that goes back into the
 * file after the build.
 *
 * Plain HTML and CSS, as the process board is: the words stay text,
 * reflow at any width, and are read aloud in order. Under reduced
 * motion the rows are drawn complete.
 */

/** The MCP server has no mark in the set; a plug, drawn at the marks' size. */
function Plug() {
  return (
    <svg className="mark" width={16} height={16} viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <path d="M9 2v5M15 2v5M6 7h12v4a6 6 0 0 1-12 0V7ZM12 17v5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function Routes({ routes, caption }: { routes: Route[]; caption?: string }) {
  const { ref, shown } = useReveal<HTMLDivElement>();
  return (
    <Lane width="wall">
      <figure className="routes-fig">
        <div ref={ref} className={shown ? "routes is-shown" : "routes"}>
          {routes.map((route, r) => (
            <section key={route.n} className="routes__route" aria-labelledby={`route-${route.n}`} style={{ "--r": r } as React.CSSProperties}>
              <header className="routes__head">
                <span className="routes__n">{route.n}</span>
                <h3 id={`route-${route.n}`} className="routes__name">{route.name}</h3>
                <p className="routes__when">{route.when}</p>
              </header>

              <ol className="routes__stops">
                {route.stops.map((s, i) => (
                  <li key={s.title + i} className="routes__stop" style={{ "--i": i } as React.CSSProperties}>
                    <div className="routes__win">
                      <span className="routes__tool">
                        {s.mark === "mcp" ? <Plug /> : <Mark name={s.mark} size={16} />}
                        {s.tool}
                      </span>
                      <span className="routes__title">{s.title}</span>
                    </div>
                    <p className="routes__body">{s.body}</p>
                  </li>
                ))}
              </ol>

              {route.back && (
                <p className="routes__back">
                  <span className="routes__back-line" aria-hidden="true" />
                  <span className="routes__back-label">{route.back}</span>
                </p>
              )}

              <p className="routes__seen">
                <span className="routes__seen-label">Seen in</span>{" "}
                {route.seen.map((s, i) => (
                  <span key={s.to}>
                    {i > 0 && ", "}
                    <Link className="hm-link" to={s.to}>{s.label}</Link>
                  </span>
                ))}
              </p>
            </section>
          ))}
        </div>
        {caption && <figcaption className="routes__caption">{caption}</figcaption>}
      </figure>
    </Lane>
  );
}
