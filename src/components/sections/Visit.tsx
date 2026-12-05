import { ArrowUpRight, MapPin, Flower2 } from "lucide-react";
import { periods, temple } from "../../data/temple";
import { Label } from "../ui/Design";
export function Visit({
  donate,
  directions,
}: {
  donate: () => void;
  directions: () => void;
}) {
  return (
    <>
      <section className="support">
        <div className="wrap split">
          <div>
            <Label>07 / A shared offering</Label>
            <h2>
              Care for what <em>endures.</em>
            </h2>
          </div>
          <div>
            <p>
              Help preserve the temple grounds, sustain community service and
              share meals through Annadanam.
            </p>
            <button onClick={donate} className="btn darkbtn">
              Donate <ArrowUpRight size={16} />
            </button>
            <small>Demonstration only · no payments</small>
          </div>
        </div>
      </section>
      <section className="wrap split" id="contact">
        <div>
          <Label>08 / Visitor information</Label>
          <h2>
            Plan your <em>visit.</em>
          </h2>
          <dl className="visit-list">
            {[
              ["Address", temple.address],
              [
                "Visiting hours",
                periods
                  .slice(0, 3)
                  .map((p) => `${p.start}–${p.end}`)
                  .join(" · ") + " IST (sample)",
              ],
              ["Getting here", temple.travel],
              ["Dress & entry", temple.dress],
              ["Contact", temple.contact],
            ].map(([k, v]) => (
              <div key={k}>
                <dt>{k}</dt>
                <dd>{v}</dd>
              </div>
            ))}
          </dl>
        </div>
        <div className="map">
          <Flower2 size={86} strokeWidth={0.7} />
          <MapPin size={22} />
          <h3>Location to be confirmed</h3>
          <p>Map placeholder · no verified address yet</p>
          {temple.mapUrl ? (
            <a className="textlink" href={temple.mapUrl}>
              Directions <ArrowUpRight size={16} />
            </a>
          ) : (
            <button className="textlink" onClick={directions}>
              Directions <ArrowUpRight size={16} />
            </button>
          )}
        </div>
      </section>
    </>
  );
}
