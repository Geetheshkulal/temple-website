import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { nav } from "../../data/temple";
import { Brand } from "../ui/Design";
export function Header({ book }: { book: () => void }) {
  const [solid, setSolid] = useState(false),
    [mobile, setMobile] = useState(false),
    [active, setActive] = useState("home");
  const toggle = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    const update = () => {
      setSolid(scrollY > 35);
      setActive(
        [...nav]
          .reverse()
          .find(
            ([, id]) =>
              (document.getElementById(id)?.getBoundingClientRect().top ??
                Infinity) <
              innerHeight * 0.42,
          )?.[1] ?? "home",
      );
      document.documentElement.style.setProperty(
        "--progress",
        String(
          scrollY /
            Math.max(1, document.documentElement.scrollHeight - innerHeight),
        ),
      );
    };
    update();
    addEventListener("scroll", update, { passive: true });
    return () => removeEventListener("scroll", update);
  }, []);
  useEffect(() => {
    if (mobile)
      document.querySelector<HTMLAnchorElement>("#navigation a")?.focus();
  }, [mobile]);
  return (
    <header
      className={solid || mobile ? "solid" : ""}
      onKeyDown={(e) => {
        if (e.key === "Escape" && mobile) {
          setMobile(false);
          toggle.current?.focus();
        }
      }}
    >
      <div className="progress" />
      <div className="navwrap">
        <Brand />
        <nav
          aria-label="Main navigation"
          id="navigation"
          className={mobile ? "expanded" : ""}
        >
          {nav.map(([name, id]) => (
            <a
              key={id}
              aria-current={active === id ? "location" : undefined}
              href={"#" + id}
              onClick={() => setMobile(false)}
            >
              {name}
            </a>
          ))}
        </nav>
        <button
          className="book"
          onClick={() => {
            setMobile(false);
            book();
          }}
        >
          Book Seva <ArrowUpRight size={15} />
        </button>
        <button
          ref={toggle}
          className="hamb"
          aria-label={mobile ? "Close menu" : "Open menu"}
          aria-controls="navigation"
          aria-expanded={mobile}
          onClick={() => setMobile(!mobile)}
        >
          {mobile ? <X /> : <Menu />}
        </button>
      </div>
    </header>
  );
}
