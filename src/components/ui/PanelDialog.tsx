import { useRef, useEffect, useState } from "react";
import { X, ArrowLeft, ArrowRight } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { gallery, sevas, temple } from "../../data/temple";
import type { Panel } from "../../types/content";
import { Label, Photo } from "./Design";
export default function PanelDialog({
  panel,
  close,
}: {
  panel: Panel;
  close: () => void;
}) {
  const ref = useRef<HTMLDialogElement>(null),
    [name, setName] = useState(panel.kind === "seva" ? panel.name : ""),
    [index, setIndex] = useState(panel.kind === "photo" ? panel.index : 0),
    reduce = useReducedMotion();
  const photo = panel.kind === "photo";
  const step = (n: number) =>
    setIndex((i) => (i + n + gallery.length) % gallery.length);
  useEffect(() => {
    const el = ref.current!,
      trigger = document.activeElement as HTMLElement,
      overflow = document.body.style.overflow;
    el.showModal();
    document.body.style.overflow = "hidden";
    return () => {
      el.close();
      document.body.style.overflow = overflow;
      trigger?.focus({ preventScroll: true });
    };
  }, []);
  return (
    <dialog
      ref={ref}
      aria-labelledby="panel-title"
      data-lenis-prevent=""
      className={photo ? "lightbox" : ""}
      onCancel={(e) => {
        e.preventDefault();
        close();
      }}
      onClick={(e) => {
        if (e.target === ref.current) close();
      }}
      onKeyDown={(e) => {
        if (photo && ["ArrowLeft", "ArrowRight"].includes(e.key)) {
          e.preventDefault();
          step(e.key === "ArrowLeft" ? -1 : 1);
        }
      }}
    >
      <motion.div
        className="dialog-body"
        initial={reduce ? false : { opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <button className="close" aria-label="Close dialog" onClick={close}>
          <X />
        </button>
        {photo ? (
          <>
            <Label>
              Gallery / {index + 1} of {gallery.length}
            </Label>
            <h2 id="panel-title" aria-live="polite">
              {gallery[index][1]}
            </h2>
            <Photo id={gallery[index][0]} alt={gallery[index][2]} />
            <div className="gallery-controls">
              <button onClick={() => step(-1)}>
                <ArrowLeft /> Previous
              </button>
              <button onClick={() => step(1)}>
                Next <ArrowRight />
              </button>
            </div>
          </>
        ) : (
          <>
            <Label>Demonstration only</Label>
            <h2 id="panel-title">
              {panel.kind === "seva"
                ? "Seva enquiry"
                : panel.kind === "donate"
                  ? "Support the temple"
                  : "Plan your route"}
            </h2>
            {panel.kind === "seva" ? (
              <>
                <label htmlFor="seva-choice">Selected seva</label>
                <select
                  id="seva-choice"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                >
                  {sevas.map((s) => (
                    <option key={s.title}>{s.title}</option>
                  ))}
                </select>
                <p>
                  This is a preview of an enquiry for {name}. No request is sent
                  and no booking is made.
                </p>
              </>
            ) : (
              <p>
                {panel.kind === "donate"
                  ? "This donation preview does not collect money or payment details. No transaction will take place."
                  : `${temple.address}. Verified directions are not yet available.`}
              </p>
            )}
            <button className="btn gold" onClick={close}>
              Return to the page
            </button>
          </>
        )}
      </motion.div>
    </dialog>
  );
}
