import { useEffect, useMemo, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";

import type { Chapter } from "../content/types";
import { useScroll } from "../system/useScroll";

/** The line down the viewport that decides which chapter you are "in". */
const MARKER = 0.3;

const idFromHash = (hash: string) =>
  hash ? decodeURIComponent(hash.replace(/^#/, "")) : undefined;

/**
 * A sticky index for a long wall. Behance has no equivalent, which is
 * its worst problem: ten screens of scroll and no way back to the
 * part you wanted. Marks the chapter you are in.
 *
 * Position, not intersection. A chapter here is a short heading followed by
 * an image several thousand pixels tall, and only the heading carries the id
 * — the chapter wrapper is display:contents and has no box. So an observer
 * band only ever sees a heading for the moment it crosses, and reports
 * nothing at all for the rest of the chapter. Measuring instead means the
 * answer is derived from where the page actually is, and is therefore right
 * on the first frame, after a reflow, and after a deep link alike.
 */
export function JumpBar({
  title,
  chapters,
  back = { to: "/", label: "Work" },
  label = "Chapters",
  tuck = true,
}: {
  title: string;
  /** Anything with an element id on the page: chapters, or the project tiles on Home. */
  chapters: Pick<Chapter, "id" | "n" | "heading">[];
  /** null leaves the back link out, on the page it would point to. */
  back?: { to: string; label: string } | null;
  /** The name of the nav landmark. */
  label?: string;
  /** Hide while scrolling down. Off where the bar is the way around the page. */
  tuck?: boolean;
}) {
  const { direction } = useScroll();
  const location = useLocation();
  const named = useMemo(() => chapters.filter((c) => c.heading), [chapters]);
  const nav = useRef<HTMLElement | null>(null);

  /**
   * A hash names the chapter outright, so it wins until the reader moves.
   *
   * It has to: the images are lazy and carry no dimensions, so on arrival the
   * wall is collapsed to a fraction of its height and every heading is within
   * a screen of every other. Measuring that layout answers a question about a
   * page that is about to stop existing. Pinning holds the answer the URL
   * gave us across the reflow.
   */
  const pinned = useRef<string | undefined>(idFromHash(location.hash));
  const [active, setActive] = useState<string | undefined>(
    () => pinned.current ?? named[0]?.id,
  );

  useEffect(() => {
    if (!named.length) return;
    let frame = 0;

    const measure = () => {
      frame = 0;
      if (pinned.current) {
        setActive(pinned.current);
        return;
      }
      const marker = window.innerHeight * MARKER;
      // Headings are in document order, so the last one above the marker is
      // the chapter the reader is in. Above the first heading, it is the first.
      let current = named[0].id;
      for (const c of named) {
        const el = document.getElementById(c.id);
        if (!el) continue;
        if (el.getBoundingClientRect().top > marker) break;
        current = c.id;
      }
      setActive(current);
    };

    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(measure);
    };

    /** The reader moved under their own steam, so the URL no longer speaks
        for them. A scroll event alone is not this signal — lazy images firing
        reflows produce plenty of those without anybody touching anything. */
    const release = () => {
      pinned.current = undefined;
      onScroll();
    };

    const onHashChange = () => {
      const id = idFromHash(window.location.hash);
      if (id && named.some((c) => c.id === id)) {
        pinned.current = id;
        setActive(id);
      } else {
        release();
      }
    };

    measure();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    window.addEventListener("hashchange", onHashChange);
    window.addEventListener("wheel", release, { passive: true });
    window.addEventListener("touchmove", release, { passive: true });
    window.addEventListener("keydown", release);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      window.removeEventListener("hashchange", onHashChange);
      window.removeEventListener("wheel", release);
      window.removeEventListener("touchmove", release);
      window.removeEventListener("keydown", release);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [named]);

  /** A router navigation to a hash — hashchange does not fire for those. */
  useEffect(() => {
    const id = idFromHash(location.hash);
    if (id && named.some((c) => c.id === id)) {
      pinned.current = id;
      setActive(id);
    }
  }, [location.key, location.hash, named]);

  /**
   * Twelve chapter names are wider than the bar, so the list scrolls
   * sideways and the current one is kept in view: a map is no use when the
   * "you are here" is off its edge. The bar's own scroll only, never the
   * page's, which is why this is not scrollIntoView.
   */
  useEffect(() => {
    const el = nav.current;
    const current = el?.querySelector<HTMLElement>('[aria-current="true"]');
    if (!el || !current) return;
    // A hand on the list is scrolling it; do not pull it back.
    if (el.matches(":hover")) return;
    const left = current.offsetLeft;
    const right = left + current.offsetWidth;
    const pad = 24;
    if (left < el.scrollLeft + pad || right > el.scrollLeft + el.clientWidth - pad) {
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      el.scrollTo({ left: Math.max(0, left - pad), behavior: reduced ? "instant" : "smooth" });
    }
  }, [active]);

  return (
    <div className={tuck && direction === "down" ? "jump is-tucked" : "jump"}>
      <div className="jump__inner">
        {/* Always present, sticky, first in the tab order after the masthead:
            a project page is long, and browser Back is not an interface. */}
        {back && (
          <Link to={back.to} className="jump__back">
            <span aria-hidden="true">←</span> {back.label}
          </Link>
        )}
        <span className="jump__title">{title}</span>
        {named.length > 0 && (
        <nav ref={nav} className="jump__nav" aria-label={label}>
          {named.map((c) => (
            <a
              key={c.id}
              href={`#${c.id}`}
              aria-current={active === c.id ? "true" : undefined}
            >
              {c.n && <span className="jump__n">{c.n}</span>}
              <span className="jump__label">{c.heading}</span>
            </a>
          ))}
        </nav>
        )}
      </div>
    </div>
  );
}
