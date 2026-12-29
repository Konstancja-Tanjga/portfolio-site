import { useEffect, useRef, useState } from "react";
import { reduced } from "../system/motion";

const TO = "tanjgakonstancja@gmail.com";
const SUBJECTS = ["A lead or IC role", "A project", "Something else"];

const clamp = (v: number) => Math.min(1, Math.max(0, v));

/**
 * The last screen: the one taken apart at the top of the page comes back
 * together here, and it is a message to Konstancja, for the
 * visitor to write. The layers settle as
 * the section reaches the middle of the window. Nothing is sent or stored
 * by this page: the button opens the visitor's own mail program.
 */
export function Compose() {
  const rig = useRef<HTMLFormElement | null>(null);
  const [subject, setSubject] = useState(SUBJECTS[0]);
  const [message, setMessage] = useState("");
  const [copied, setCopied] = useState<"" | "address" | "message" | "failed">("");
  const [opened, setOpened] = useState(false);

  useEffect(() => {
    const el = rig.current, box = el?.parentElement;
    if (!el || !box || reduced()) return;
    let frame = 0, touched = false;
    const measure = () => {
      frame = 0;
      const r = box.getBoundingClientRect();
      const seen = clamp((window.innerHeight - r.top) / (Math.min(r.height, window.innerHeight * 0.7) + window.innerHeight * 0.18));
      const apart = touched ? 0 : (1 - seen) ** 1.5;
      el.style.setProperty("--apart", apart < 0.004 ? "0" : apart.toFixed(4));
      el.classList.toggle("is-whole", apart < 0.004);
    };
    const kick = () => { if (!frame) frame = requestAnimationFrame(measure); };
    // Once someone reaches for the form it lies flat and stays so: a control
    // that moved between press and release would lose the click.
    const touch = () => { if (!touched) { touched = true; el.classList.add("is-touched"); kick(); } };
    measure();
    window.addEventListener("scroll", kick, { passive: true });
    window.addEventListener("resize", kick);
    el.addEventListener("pointerenter", touch);
    el.addEventListener("focusin", touch);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", kick);
      window.removeEventListener("resize", kick);
      el.removeEventListener("pointerenter", touch);
      el.removeEventListener("focusin", touch);
    };
  }, []);

  const open = () => {
    window.location.href = `mailto:${TO}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(message)}`;
    setOpened(true); // a page cannot tell whether a mail program answered
  };
  const copy = async (text: string, what: "address" | "message") => {
    setCopied(""); // so a second copy is announced too
    try {
      await navigator.clipboard.writeText(text);
      setCopied(what);
    } catch (err) {
      console.error("Copying was refused", err);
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
          <button type="button" className="cmp__copy" onClick={() => void copy(TO, "address")}>Copy address</button>
        </div>
        <p className="cmp__said" role="status">
          {copied === "address" && "Address copied."}
          {copied === "message" && "Message copied."}
          {copied === "failed" && "The browser did not allow copying. Select the text instead."}
        </p>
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
          <span role="status">{opened ? "If your mail app did not open, copy the message and write to the address above." : "Nothing is sent from this page."}</span>
          {opened && message && <button type="button" className="cmp__copy" onClick={() => void copy(message, "message")}>Copy message</button>}
        </div>
      </form>
    </div>
  );
}
