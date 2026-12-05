import { ArrowUpRight, Clock3 } from "lucide-react";
import { heritage, periods, sevas, gallery } from "../../data/temple";
import { isOpen } from "../../utils/time";
import { useClock } from "../../hooks/useClock";
import { Label, Photo } from "../ui/Design";
function Schedule() {
  const now = useClock();
  return (
    <section id="darshan" className="maroon">
      <div className="wrap split">
        <div>
          <Label>03 / Daily worship</Label>
          <h2>Darshan timings</h2>
          <p>
            A quiet moment, morning or evening. All times shown in Indian
            Standard Time.
          </p>
          <small className="badge">
            <Clock3 size={14} /> Demo schedule:{" "}
            {isOpen(new Date(now), periods) ? "open" : "closed"}
          </small>
        </div>
        <div>
          <table>
            <caption>Demonstration timings · not verified</caption>
            <thead>
              <tr>
                <th>Observance</th>
                <th>Time · IST</th>
              </tr>
            </thead>
            <tbody>
              {periods.map((p) => (
                <tr key={p.name}>
                  <th scope="row">{p.name}</th>
                  <td>
                    {p.start} – {p.end}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
export function Worship({ book }: { book: (name: string) => void }) {
  return (
    <>
      <section id="heritage" className="heritage">
        <div className="wrap split">
          <div>
            <Label>02 / The heritage folio</Label>
            <h2>
              Written in <em>stone.</em>
            </h2>
            <p>Editorial placeholders for the temple’s verified story.</p>
            <Photo
              id="dusk"
              className="heritage-photo"
              alt="Temple silhouette beneath a broad dawn sky"
            />
          </div>
          <ol className="timeline">
            {heritage.map(([title, text], i) => (
              <li key={title}>
                <small>0{i + 1} / Heritage note</small>
                <h3>{title}</h3>
                <p>{text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>
      <Schedule />
      <section id="sevas" className="wrap">
        <Label>04 / Sacred offerings</Label>
        <h2>
          Sevas &amp; <em>poojas.</em>
        </h2>
        <p>
          Explore five ways to participate. All enquiries below are
          demonstrations.
        </p>
        <div className="offerings">
          {sevas.map((s) => (
            <article key={s.title}>
              <Photo
                id={s.image}
                alt={gallery.find((g) => g[0] === s.image)?.[2] ?? ""}
              />
              <h3>{s.title}</h3>
              <p>{s.text}</p>
              <button
                className="textlink"
                aria-label={`Enquire about ${s.title}`}
                onClick={() => book(s.title)}
              >
                Enquire <ArrowUpRight size={16} />
              </button>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
