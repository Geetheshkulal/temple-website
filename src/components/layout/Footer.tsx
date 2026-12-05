import { ArrowUp } from "lucide-react";
import { Brand } from "../ui/Design";
import { developerContact, nav, temple, periods } from "../../data/temple";
export function Footer() {
  return (
    <footer>
      <div className="wrap">
        <div className="foot-grid">
          <div>
            <Brand />
            <p>
              A fictional temple experience.
              <br />
              All photography is illustrative.
            </p>
            <a href="/credits.html">Photographic credits</a>
          </div>
          <div>
            <h3>Explore</h3>
            {nav.map(([n, id]) => (
              <a key={id} href={"#" + id}>
                {n}
              </a>
            ))}
          </div>
          <div>
            <h3>Darshan · sample IST</h3>
            {periods.map((p) => (
              <p key={p.name}>
                {p.name}
                <br />
                {p.start} – {p.end}
              </p>
            ))}
          </div>
          <div>
            <h3>Contact</h3>
            <p>{temple.contact}</p>
            {temple.social.length ? (
              temple.social.map((s) => (
                <a key={s.name} href={s.url}>
                  {s.name}
                </a>
              ))
            ) : (
              <p>Social channels not yet published.</p>
            )}
          </div>
        </div>
        <div className="foot-bottom">
          <span>
            © {new Date().getFullYear()} {temple.name} · Developer contact:{" "}
            <a className="developer-link" href={developerContact.url}>
              {developerContact.name}
            </a>
          </span>
          <a href="#home">
            Back to top <ArrowUp size={14} />
          </a>
        </div>
      </div>
    </footer>
  );
}
