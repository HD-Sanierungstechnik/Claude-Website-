import Link from "next/link";

export default function NotFound() {
  return (
    <div className="container" style={{ paddingBlock: "var(--s-10)", display: "grid", gap: "var(--s-5)", maxWidth: 760 }}>
      <p className="eyebrow">404</p>
      <h1 style={{ fontFamily: "var(--font-display)", fontWeight: 400, fontSize: "clamp(48px, 8vw, 96px)", lineHeight: 0.95 }}>
        Diese Seite gibt es nicht.
      </h1>
      <p style={{ color: "var(--ink-muted)" }}>Vielleicht wurde das Projekt umbenannt oder der Link ist unvollständig.</p>
      <Link href="/" style={{ justifySelf: "start", borderBottom: "1px solid var(--ink)" }}>Zur Projektübersicht</Link>
    </div>
  );
}
