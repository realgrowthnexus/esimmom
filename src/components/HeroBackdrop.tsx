/**
 * Living hero background: brand-coloured light that drifts slowly, under a film-grain layer.
 * Decorative only. Motion stops under prefers-reduced-motion (see globals.css).
 */
export function HeroBackdrop() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 overflow-hidden bg-[#ece5fb]">
      <span className="hero-blob hero-blob-a bg-[#4fe0c0]" />
      <span className="hero-blob hero-blob-b bg-[#9a7ff0]" />
      <span className="hero-blob hero-blob-c bg-[#ffc4a6]" />
      <span className="hero-blob hero-blob-d bg-[#8fd3ff]" />
      <span className="hero-grain absolute inset-0" />
    </div>
  );
}
