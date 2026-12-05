import { useRef, useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import type { Swiper as Controller } from "swiper";
import { A11y } from "swiper/modules";
import "swiper/css";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { festivals, gallery } from "../../data/temple";
import { nextFestival, formatDate } from "../../utils/time";
import { useClock } from "../../hooks/useClock";
import { Photo, Label } from "../ui/Design";
function Countdown() {
  const now = useClock(),
    next = nextFestival(now, festivals);
  if (!next) return <p>No upcoming sample festivals are scheduled.</p>;
  const mins = Math.ceil((Date.parse(next.date) - now) / 60000);
  return (
    <p className="countdown">
      Next gathering · {next.title}{" "}
      <strong>
        {Math.floor(mins / 1440)}d &nbsp;{Math.floor(mins / 60) % 24}h &nbsp;
        {mins % 60}m
      </strong>
    </p>
  );
}
export default function FestivalRail() {
  const ref = useRef<Controller | null>(null),
    [slide, setSlide] = useState(0);
  return (
    <>
      <Label>05 / The festival calendar</Label>
      <h2>
        Days of <em>celebration.</em>
      </h2>
      <p>
        Illustrative programmes and sample dates, not confirmed observances.
      </p>
      <Countdown />
      <Swiper
        modules={[A11y]}
        slidesPerView={1}
        speed={matchMedia("(prefers-reduced-motion:reduce)").matches ? 0 : 350}
        onSwiper={(s) => {
          ref.current = s;
        }}
        onSlideChange={(s) => setSlide(s.activeIndex)}
      >
        {festivals.map((f) => (
          <SwiperSlide key={f.title}>
            <article className="festival-slide">
              <Photo
                id={f.image}
                alt={gallery.find((g) => g[0] === f.image)?.[2] ?? ""}
              />
              <div>
                <time className="kicker" dateTime={f.date}>
                  {formatDate(f.date)} · Sample
                </time>
                <h3>{f.title}</h3>
                <p>{f.text}</p>
              </div>
            </article>
          </SwiperSlide>
        ))}
      </Swiper>
      <div className="rail-controls">
        <button
          aria-label="Previous festival"
          disabled={!slide}
          onClick={() => ref.current?.slidePrev()}
        >
          <ChevronLeft />
        </button>
        <span aria-live="polite">
          0{slide + 1} / 0{festivals.length}
        </span>
        <button
          aria-label="Next festival"
          disabled={slide === festivals.length - 1}
          onClick={() => ref.current?.slideNext()}
        >
          <ChevronRight />
        </button>
      </div>
    </>
  );
}
