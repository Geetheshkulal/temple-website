import mark from "../../assets/mark.svg";
import { temple } from "../../data/temple";
export function Brand() {
  return (
    <a href="#home" className="brand" aria-label={`${temple.name} home`}>
      <img src={mark} width="47" height="47" alt="" />
      <span>
        {temple.shortName}
        <small>T E M P L E</small>
      </span>
    </a>
  );
}
export function Label({ children }: { children: React.ReactNode }) {
  return (
    <div className="label">
      <i />
      {children}
    </div>
  );
}
export function Photo({
  id,
  alt,
  className = "",
}: {
  id: string;
  alt: string;
  className?: string;
}) {
  const small = id === "dawn" ? 720 : 640;
  return (
    <img
      loading="lazy"
      decoding="async"
      className={className}
      src={`/images/${id}-1100.webp`}
      srcSet={`/images/${id}-${small}.webp ${small}w, /images/${id}-1100.webp 1100w`}
      sizes="(max-width:700px) 100vw, 50vw"
      width="1100"
      height="740"
      alt={alt}
    />
  );
}
