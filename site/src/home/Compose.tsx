import { useEffect, useRef, useState } from "react";
import { reduced } from "../system/motion";

const TO = "tanjgakonstancja@gmail.com";
const SUBJECTS = ["A lead or IC role", "A project", "Something else"];

const clamp = (v: number) => Math.min(1, Math.max(0, v));

/**
 * The last screen: the one taken apart at the top of the page comes back
 * together here, and it is addressed to the visitor. The layers settle as
 * the section reaches the middle of the window. Nothing is sent or stored
 * by this page: the button opens the visitor's own mail program.
 */
export function Compose() {
  const rig = useRef<HTMLFormElement | null>(null);
  const [subject, setSubject] = useState(SUBJECTS[0]);
  const [message, setMessage] = useState("");
  const [copied, setCopied] = useState<"" | "done" | "failed">("");

  useEffect(() => {
    const el = rig.current, box = el?.parentElement;
    if (!el || !box || reduced()) return;
    let frame = 0;
    const measure = () => {
      frame = 0;
      const r = box.getBoundingClientRect();
      const seen = clamp((window.innerHeight - r.top) / (Math.min(r.height, window.innerHeight * 0.7) + window.innerHeight * 0.18));
      // someone typing gets a flat, sharp form wherever the page stands
      const apart = el.contains(document.activeElement) ? 0 : (1 - seen) ** 1.5;
      el.style.setProperty("--apart", apart < 0.004 ? "0" : apart.toFixed(4));
      el.classList.toggle("is-whole", apart < 0.004);
    };
    const kick = () => { if (!frame) frame = requestAnimationFrame(measure); };
    measure();
    window.addEventListener("scroll", kick, { passive: true });
    window.addEventListener("resize", kick);
    el.addEventListener("focusin", kick);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", kick);
      window.removeEventListener("resize", kick);
      el.removeEventListener("focusin", kick);
    };
  }, []);

  const open = () => {
    window.location.href = `mailto:${TO}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(message)}`;
  };
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(TO);
      setCopied("done");
    } catch (err) {
      console.error("The address was not copied", err);
      setCopied("failed");
    }
  };

  return (
    <div className="cmp">
      <form className="cmp__rig" ref={rig} aria-label="Write to Konstancja" onSubmit={(e) => { e.preventDefault(); open(); }}>
        <div className="cmp__window" aria-hidden="true"><span>New message</span><i /><i /><i /></div>
        <div className="cmp__row" style={{ "--z": 70 } as React.CSSProperties}>
          <span className="cmp__key">To</span>
          <a className="cmp__to" href={`mailto:${TO}`}>{TO}</a>
          <button type="button" className="cmp__copy" onClick={() => void copy()}>Copy address</button>
          <span className="sr-only" role="status">{copied === "done" ? "Address copied" : ""}</span>
        </div>
        {copied && <p className="cmp__said" aria-hidden={copied === "done"}>{copied === "done" ? "Copied." : "The browser did not allow copying. Select the address instead."}</p>}
        <fieldset className="cmp__row cmp__subjects" style={{ "--z": 140 } as React.CSSProperties}>
          <legend className="cmp__key">About</legend>
          {SUBJECTS.map((s) => (
            <label key={s} className="cmp__subject">
              <input type="radio" name="subject" checked={subject === s} onChange={() => setSubject(s)} />
              <span>{s}</span>
            </label>
          ))}
        </fieldset>
        <div className="cmp__body" style={{ "--z": 210 } as React.CSSProperties}>
          <label className="cmp__key" htmlFor="cmp-message">Message</label>
          <textarea id="cmp-message" rows={4} value={message} onChange={(e) => setMessage(e.target.value)} />
        </div>
        <div className="cmp__send" style={{ "--z": 290 } as React.CSSProperties}>
          <button type="submit">Open in your mail app</button>
          <span>Nothing is sent from this page.</span>
        </div>
      </form>
    </div>
  );
}
