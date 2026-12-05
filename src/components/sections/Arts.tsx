import { lazy, Suspense, useEffect, useRef, useState } from "react";
import { Expand, Flower2 } from "lucide-react";
import { gallery } from "../../data/temple";
import { Label, Photo } from "../ui/Design";
const Rail = lazy(() => import("./FestivalRail"));
export function Arts({ open }: { open: (index: number) => void }) {
  const root = useRef<HTMLElement>(null),
    [near, setNear] = useState(false);
  useEffect(() => {
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setNear(true);
          io.disconnect();
        }
      },
      { rootMargin: "600px" },
    );
    if (root.current) io.observe(root.current);
    return () => io.disconnect();
  }, []);
  return (
    <>
      <section id="festivals" ref={root} className="festival">
        <div className="wrap">
          {near && (
            <Suspense fallback={<p>Loading festival calendar…</p>}>
              <Rail />
            </Suspense>
          )}
        </div>
      </section>
      <section id="gallery" className="wrap">
        <Label>06 / A photographic journal</Label>
        <h2>
          The temple <em>in detail.</em>
        </h2>
        <p>
          Illustrative photographs of architecture, lamplight and celebration.
        </p>
        <div className="bento">
          {gallery.map(([id, title, alt], i) => (
            <button
              key={id}
              onClick={() => open(i)}
              aria-label={`View ${title}`}
            >
              <Photo id={id} alt={alt} />
              <span>
                {title}
                <Expand size={16} />
              </span>
            </button>
          ))}
        </div>
      </section>
      <section className="quote">
        <div className="quote-image" />
        <div className="reveal">
          <Flower2 aria-hidden="true" />
          <blockquote>
            “In the stillness between footsteps, the heart finds room to
            listen.”
          </blockquote>
          <small className="kicker">A temple reflection · original prose</small>
        </div>
      </section>
    </>
  );
}
