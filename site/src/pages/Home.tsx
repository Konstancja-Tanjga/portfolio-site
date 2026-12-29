import type { CSSProperties, MouseEvent, RefObject } from "react";
import { useState } from "react";
import { flushSync } from "react-dom";
import { Link, useNavigate } from "react-router-dom";
import { useReveal } from "../system/Reveal";
import { reduced, useTilt } from "../system/motion";
import { Counter } from "../system/Data";
import { JourneyGap, JourneyReadout, JourneyRuler, ScaleJourney } from "../system/ScaleJourney";
import { Layers, TypeCover, firstDevice } from "../system/Cover";
import { byGroup, findCase } from "../content";
import type { CaseStudy } from "../content/types";
import { asset } from "../system/asset";
import { offScreen, sheet } from "../home/story";
import { clients } from "../home/clients";
import { Upholstery } from "../home/Upholstery";
import { Kettle } from "../home/Kettle";
import { Compose } from "../home/Compose";
import { Sheet } from "../home/Sheet";
import { QuickNav } from "../components/QuickNav";
import { JumpBar } from "../components/JumpBar";
import { Exploded } from "../system/Exploded";
import { analyticsExploded } from "../home/exploded";

/**
 * The home page.
 *
 * Image first: the product screens beside the claim, then one screen
 * taken apart into its layers, then the work as large tiles
 * that carry the colour, then the numbers, then who she is and how she
 * works, then a way to write. Every section is readable by its heading.
 */
export function Home() {
  const products = byGroup("product");
  // Practice is not on Home (Konstancja, 16 December 2026): it lives on
  // /practice only, reached from the navigation. The exception is the three
  // courses, listed under Off screen (Konstancja, 29 December 2026).
  const courses = ["reading-the-sky", "world-of-turtles", "world-of-sketches"]
    .map((slug) => findCase(slug))
    .filter((c): c is CaseStudy => c?.status.state === "live");
  const identity = byGroup("identity");
  const websites = byGroup("website");
  const award = findCase("erp-of-the-year");
  // The bar over the work: every tile on this page, in the order shown, so a
  // reader can jump between projects without scrolling back to the top.
  const onPage = [...products, ...identity, ...websites].map((c, i) => ({
    id: tileId(c),
    n: String(i + 1).padStart(2, "0"),
    heading: c.title,
  }));

  return (
    <div className="hm">
      <ScaleJourney />
      <JourneyRuler />
      <div className="hm-readout"><JourneyReadout /></div>
      <section id="stop-hero" className="hm-hero" aria-labelledby="hero-claim">
        <div className="hm-hero__aurora" aria-hidden="true" />
        <div className="hm-hero__stage" aria-hidden="true">
          <Layers
            motif={null}
            within=".hm-hero"
            layers={[
              { src: "/work/applus-analytics/device/dashboards-2400.webp", label: "APplus Analytics" },
              { src: "/work/elly-ai-assistant/device/answer-desktop-2400.webp", label: "Elly, the AI assistant" },
              { src: "/work/applus-analytics/device/analyst-chat-2400.webp", label: "AI Data Analyst" },
              { src: "/work/applus-best-practice-hub/device/grid-2400.webp", label: "Best Practice Hub" },
              { src: "/work/bighat-design-system/device/kanban-2400.webp", label: "Big Hat design system" },
            ]}
          />
        </div>
        <div className="hm-hero__text">
          <p className="hm-hero__status" aria-label="Status">
            <span className="hm-hero__rec" aria-hidden="true" />
            <span>Lead Designer, UX Engineer</span>
            <span>Warsaw 52.2°N 21.0°E</span>
            <span>CET</span>
            <span>Open to lead and IC roles, remote, B2B</span>
          </p>
          <h1 id="hero-claim" className="hm-hero__claim">
            <span className="hm-hero__mask"><span className="hm-hero__line">Enterprise software,</span></span>
            <span className="hm-hero__mask"><span className="hm-hero__line">designed from zero</span></span>
            <span className="hm-hero__mask"><span className="hm-hero__line hm-hero__line--quiet">and built to be used.</span></span>
          </h1>
          <p className="hm-hero__lead">
            I am Konstancja, Lead Designer and UX Engineer for APplus ERP at Asseco
            Solutions. I lead a team of two, own a design system that six products
            install as code, and run the research myself. I design for Salesforce
            too: SLDS, Lightning Experience, and Agentforce.
          </p>
          <ul className="hm-chips">
            <li className="hm-chip">
              <strong>Gold, twice</strong>
              <span>
                {award ? (
                  <Link to={`/work/${award.slug}`}>ERP-System des Jahres, User Experience, 2025 and 2026</Link>
                ) : (
                  "ERP-System des Jahres, User Experience, 2025 and 2026"
                )}
              </span>
            </li>
            <li className="hm-chip">
              <strong>Eight years</strong>
              <span>in data-dense, regulated software</span>
            </li>
            <li className="hm-chip">
              <strong>Salesforce</strong>
              <span>SLDS and Lightning Experience behind APplus</span>
            </li>
          </ul>
        </div>
      </section>

      <Exploded screen={analyticsExploded} />

      <Clients />

      {/* The wrapper bounds the sticky bar: it shows while the work is on screen, and leaves with it. */}
      <div className="hm-workwrap">
      <JumpBar title="Projects" chapters={onPage} back={null} label="Projects" tuck={false} />
      <section id="stop-work" className="page hm-work" aria-labelledby="work-heading">
        <h2 id="work-heading" className="hm-h2">Selected work</h2>
        <p className="hm-note">Shipped products. Each page is the reasoning, the screens and the numbers.</p>
        <div className="hm-tiles">
          {products.map((c, i) => (
            <Tile key={c.slug} study={c} index={i} />
          ))}
        </div>

        {identity.length > 0 && (
          <>
            <h2 className="hm-h2" style={{ marginTop: "var(--bh-space-8)" }}>Visual identity</h2>
            <p className="hm-note">A mark, its brand book, and everything printed and posted with it.</p>
            <div className="hm-tiles">
              {identity.map((c, i) => (
                <Tile key={c.slug} study={c} index={i} />
              ))}
            </div>
          </>
        )}

        {websites.length > 0 && (
          <>
            <h2 className="hm-h2" style={{ marginTop: "var(--bh-space-8)" }}>Websites</h2>
            <p className="hm-note">Sites for clients, from the audit to the launch on their own hosting.</p>
            <div className="hm-tiles">
              {websites.map((c, i) => (
                <Tile key={c.slug} study={c} index={i} />
              ))}
            </div>
          </>
        )}

        <Upholstery />

        <Numbers />
      </section>
      </div>

      <JourneyGap from="component" to="token" />

      <section id="stop-how" className="page hm-how" aria-labelledby="about-heading">
        <div className="hm-how__head">
          <div>
            <h2 id="about-heading" className="hm-h2">How I work</h2>
            <p className="hm-about__claim">
              Design, the design system, and the code that proves it are one job on my desk.
            </p>
          </div>
          <p className="hm-note hm-how__note">
            One component, drawn through every tool it passes between the first option and the shipped screen.{" "}
            <Link className="hm-link" to="/about">More about how I work</Link>
          </p>
        </div>
        <Sheet data={sheet} />
      </section>

      <JourneyGap from="token" to="pixel" />

      <section id="stop-off" className="page hm-off" aria-labelledby="off-heading">
        <h2 id="off-heading" className="hm-h2">Off screen</h2>
        <p className="hm-note">
          Watercolour, mostly on location. Birds of prey, and a course on telling them
          apart in flight. Botanical illustration.{" "}
          <Link className="hm-link" to="/watercolours">The paintings</Link>
        </p>
        <Kettle />
        <ul className="hm-plates">
          {offScreen.map((p) => (
            <li key={p.src} className="hm-plate">
              <img src={asset(p.src)} alt={p.alt} loading="lazy" decoding="async" />
              <span className="hm-plate__caption">{p.caption}</span>
            </li>
          ))}
        </ul>
        <h3 className="hm-courses__title">Three courses of my own</h3>
        <ul className="hm-courses">
          {courses.map((c) => (
            <li key={c.slug}>
              <Link className="hm-course" to={`/work/${c.slug}`}>
                {c.cover.shot.src && <img src={asset(c.cover.shot.src)} alt="" loading="lazy" decoding="async" />}
                <span className="hm-course__name">{c.title}</span>
                <span className="hm-course__what">{c.what}</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section id="stop-contact" className="page hm-contact" aria-labelledby="contact-heading">
        <h2 id="contact-heading" className="hm-contact__claim">
          Open to a lead or IC role, remote, B2B.
        </h2>
        <Compose />
        <p className="hm-contact__links">
          <a href="https://linkedin.com/in/konstancja-tanjga">LinkedIn</a>
          <a href="https://github.com/konstancja-tanjga">GitHub</a>
          <a href="https://konstancja-tanjga.github.io/bighat-design-system/">Design system in Storybook</a>
        </p>
      </section>
      <QuickNav stops={[{ id: "stop-work", label: "Selected work" }, { id: "stop-how", label: "How I work" }, { id: "stop-off", label: "Off screen" }, { id: "stop-contact", label: "Contact" }]} />
    </div>
  );
}

/**
 * The logos run twice, so the strip can loop without a seam. The second run
 * is a copy for the eye only: a screen reader gets the list once, and with
 * reduced motion the copy is gone and the logos stand still, wrapped.
 */
function Clients() {
  return (
    <section className="hm-marquee" aria-label="Companies and clients I have worked with">
      <div className="hm-marquee__track">
        {[false, true].map((copy) => (
          <ul key={String(copy)} className="hm-marquee__run" aria-hidden={copy || undefined}>
            {clients.map((c) => (
              <li key={c.name} className="hm-marquee__item">
                <span
                  className="hm-marquee__logo"
                  role="img"
                  aria-label={c.name}
                  style={{ "--logo": `url("${asset(c.src)}")`, "--ratio": c.ratio, "--scale": c.scale } as CSSProperties}
                />
                {c.text && <span className="hm-marquee__name" aria-hidden="true">{c.text}</span>}
              </li>
            ))}
          </ul>
        ))}
      </div>
    </section>
  );
}

function Numbers() {
  const { ref, shown } = useReveal<HTMLDListElement>();
  const items: [string, string][] = [
    ["2", "Golds in User Experience, ERP-System des Jahres 2025 and 2026"],
    ["4", "products designed from zero at Asseco: Elly, Best Practice Hub, Documents, Analytics"],
    ["6", "products that install the FOX design system as a versioned package"],
    ["8", "years in ERP, insurance and healthcare, legal, industrial energy"],
  ];
  return (
    <dl ref={ref} className={shown ? "hm-numbers is-shown" : "hm-numbers"}>
      {items.map(([v, l], i) => (
        <div key={l} style={{ transitionDelay: `${i * 100}ms` }}>
          <dd><Counter value={v} run={shown} /></dd>
          <dt>{l}</dt>
        </div>
      ))}
    </dl>
  );
}


/**
 * Carries the cover into the case: where the browser has view
 * transitions, the cover and the case hero share a name, so the cover
 * grows into the hero, image and all, while the page behind falls back.
 * Elsewhere, and with a modifier key or reduced motion, the link
 * navigates as any link does.
 */
function useCoverTransition(to: string, cover: RefObject<HTMLElement>) {
  const navigate = useNavigate();
  return (e: MouseEvent<HTMLAnchorElement>) => {
    if (!("startViewTransition" in document) || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    if (reduced()) return;
    const el = cover.current;
    if (!el) return;
    e.preventDefault();
    el.style.setProperty("view-transition-name", "case-cover");
    // Relies on BrowserRouter applying the location update synchronously
    // (no v7_startTransition), so flushSync puts the case page in place
    // before the browser takes the new snapshot.
    const update = () => {
      flushSync(() => navigate(to));
      // the transition carries the entrance; the page's own must not play as well
      document.querySelectorAll<HTMLElement>(".route, .cover__art").forEach((n) => { n.style.animation = "none"; });
    };
    try {
      document.startViewTransition(update).finished.finally(() => el.style.removeProperty("view-transition-name"));
    } catch (err) {
      el.style.removeProperty("view-transition-name");
      console.error(err);
      navigate(to);
    }
  };
}

/**
 * One work tile. The grid breaks its own rhythm: tiles alternate between
 * wide and narrow and the narrow one sits lower, so two rows never look
 * the same. On hover the cover drifts under the cursor and a "View" pill
 * follows it; keyboard focus shows the same pill, pinned.
 */
/** The element id of a project's tile on Home, which the projects bar links to. */
const tileId = (c: CaseStudy) => `p-${c.slug}`;

function Tile({ study, index = 0, compact }: { study: CaseStudy; index?: number; compact?: boolean }) {
  const year = study.cover.credit.match(/\d{4}(?:[–-]\d{4})?/)?.[0];
  const { ref, shown } = useReveal<HTMLAnchorElement>();
  const cover = useTilt<HTMLSpanElement>(3);
  // each visit of the pointer swaps the sign's keyframes, which replays it
  const [again, setAgain] = useState(false);
  const carry = useCoverTransition(`/work/${study.slug}`, cover);

  const follow = (e: MouseEvent<HTMLAnchorElement>) => {
    const el = cover.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    el.style.setProperty("--mx", `${(((e.clientX - r.left) / r.width) * 100).toFixed(1)}%`);
    el.style.setProperty("--my", `${(((e.clientY - r.top) / r.height) * 100).toFixed(1)}%`);
  };

  const shape = compact ? "" : index % 4 === 0 || index % 4 === 3 ? " hm-tile--wide" : " hm-tile--narrow";
  return (
    <Link
      ref={ref}
      to={`/work/${study.slug}`}
      id={tileId(study)}
      className={`hm-tile${shape}${shown ? " is-shown" : ""}${again ? " is-again" : ""}`}
      onMouseEnter={() => setAgain((v) => !v)}
      style={{ transitionDelay: `${(index % 2) * 120}ms` }}
      onMouseMove={follow}
      onClick={carry}
    >
      <span className="hm-tile__cover" ref={cover}>
        <TypeCover cover={study.cover} device={firstDevice(study)} sign />
        <span className="hm-tile__scan" aria-hidden="true" />
        <span className="hm-tile__view" aria-hidden="true">View</span>
      </span>
      <span className="hm-tile__text">
        <span className="hm-tile__title">{study.title}</span>
        {year && <span className="hm-tile__meta">{year}</span>}
        {!compact && <span className="hm-tile__what">{study.what}</span>}
      </span>
    </Link>
  );
}
