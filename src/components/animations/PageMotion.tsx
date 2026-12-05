import { useEffect } from "react";
export function PageMotion() {
  useEffect(() => {
    let stop: undefined | (() => void),
      disposed = false,
      version = 0;
    const media = matchMedia("(prefers-reduced-motion: reduce)");
    async function init() {
      const current = ++version;
      stop?.();
      stop = undefined;
      if (media.matches) return;
      const [{ default: Lenis }, { gsap }, { ScrollTrigger }] =
        await Promise.all([
          import("lenis"),
          import("gsap"),
          import("gsap/ScrollTrigger"),
        ]);
      if (disposed || current !== version) return;
      gsap.registerPlugin(ScrollTrigger);
      const lenis = new Lenis({
        autoRaf: true,
        anchors: true,
        prevent: (el) => el.tagName === "DIALOG",
      });
      lenis.on("scroll", ScrollTrigger.update);
      const moves = new AbortController();
      const ctx = gsap.context(() => {
        if (matchMedia("(hover:hover) and (pointer:fine)").matches) {
          document
            .querySelectorAll<HTMLElement>(".hero .btn")
            .forEach((btn) => {
              btn.addEventListener(
                "pointermove",
                (e) => {
                  const r = btn.getBoundingClientRect();
                  btn.style.transform =
                    "translate(" +
                    (e.clientX - r.left - r.width / 2) * 0.06 +
                    "px," +
                    (e.clientY - r.top - r.height / 2) * 0.08 +
                    "px)";
                },
                { signal: moves.signal },
              );
              btn.addEventListener(
                "pointerleave",
                () => btn.style.removeProperty("transform"),
                { signal: moves.signal },
              );
            });
        }
        gsap.from(".intro-img img", {
          clipPath: "inset(0% 0% 7% 0%)",
          duration: 0.8,
          scrollTrigger: {
            trigger: ".intro-img",
            start: "top 90%",
            once: true,
          },
        });
        for (const [selector, trigger] of [
          [".quote-image", ".quote"],
          [".heritage-photo", "#heritage"],
        ])
          gsap.to(selector, {
            yPercent: 4,
            ease: "none",
            scrollTrigger: {
              trigger,
              start: "top bottom",
              end: "bottom top",
              scrub: true,
            },
          });
        gsap.to(".hero-media", {
          yPercent: 8,
          ease: "none",
          scrollTrigger: {
            trigger: ".hero",
            start: "top top",
            end: "bottom top",
            scrub: true,
          },
        });
        for (const el of document.querySelectorAll(".reveal"))
          gsap.from(el, {
            y: 16,
            duration: 0.65,
            scrollTrigger: { trigger: el, start: "top 95%", once: true },
          });
      });
      stop = () => {
        moves.abort();
        document
          .querySelectorAll<HTMLElement>(` .hero .btn`)
          .forEach((el) => el.style.removeProperty(`transform`));
        ctx.revert();
        lenis.destroy();
      };
    }
    void init();
    media.addEventListener("change", init);
    return () => {
      disposed = true;
      stop?.();
      media.removeEventListener("change", init);
    };
  }, []);
  return null;
}
