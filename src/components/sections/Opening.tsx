import { ArrowDown, ArrowRight, Clock3, Flower2, Sunrise } from "lucide-react";
import { Label, Photo } from "../ui/Design";
import { temple } from "../../data/temple";
export function Opening() {
  return (
    <>
      <section className="hero" id="home" aria-labelledby="hero-title">
        <div className="hero-media">
          <img
            className="hero-photo"
            src="/images/dawn-1920.webp"
            srcSet="/images/dawn-720.webp 720w,/images/dawn-1100.webp 1100w,/images/dawn-1920.webp 1920w"
            sizes="100vw"
            fetchPriority="high"
            alt="Illustrative sunrise photograph of the carved temple tower at Thanjavur"
          />
        </div>
        <div className="veil" />
        <div className="dust" aria-hidden="true">
          {Array.from({ length: 12 }, (_, i) => (
            <i
              key={i}
              style={{
                left: `${9 + i * 7}%`,
                top: `${22 + ((i * 19) % 62)}%`,
                animationDelay: `-${i * 0.8}s`,
              }}
            />
          ))}
        </div>
        <div className="hero-copy">
          <Label>A sanctuary of devotion</Label>
          <h1 id="hero-title">
            Where Faith
            <br />
            Meets <em>Eternity</em>
          </h1>
          <p>
            Experience divine peace, timeless traditions and the sacred beauty
            of devotion.
          </p>
          <div className="actions">
            <a className="btn gold" href="#about">
              Explore the Temple <ArrowRight size={17} />
            </a>
            <a className="btn ghost" href="#darshan">
              <Clock3 size={17} /> Darshan Timings
            </a>
          </div>
        </div>
        <div className="herobase">
          <a href="#about">
            <span className="round">
              <ArrowDown size={15} />
            </span>{" "}
            Scroll to discover
          </a>
          <span>
            <Sunrise size={19} /> The temple at dawn
          </span>
        </div>
      </section>
      <section className="wrap intro" id="about">
        <figure className="intro-img">
          <Photo
            id="stone"
            alt="Stone reliefs along a temple courtyard at Thanjavur"
          />
          <figcaption>
            Fig. 01 &nbsp; / &nbsp; Studies in sacred stone
          </figcaption>
        </figure>
        <div className="editorial reveal">
          <Label>01 &nbsp;/&nbsp; The welcome</Label>
          <h2>
            A place to pause.
            <br />
            <em>A space to belong.</em>
          </h2>
          <p>
            Welcome to {temple.name}. Step out of the rush of the everyday and
            into a quieter rhythm of stone, light and devotion.
          </p>
          <blockquote>
            <Flower2 size={23} />
            “Sometimes, a journey begins by standing still.”
          </blockquote>
          <a className="textlink" href="#heritage">
            Discover the heritage <ArrowRight size={16} />
          </a>
        </div>
      </section>
    </>
  );
}
