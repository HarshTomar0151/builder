/* eslint-disable @next/next/no-img-element */
/** Figma-exported icon from public/figma/matches (colours are baked into the file). */
export function MI({ n, s, className = "" }: { n: string; s: number; className?: string }) {
  return <img src={`/figma/matches/${n}`} alt="" width={s} height={s} draggable={false} className={`inline-block shrink-0 ${className}`} style={{ width: s, height: s }} />;
}

/** Any exported Figma SVG (public/figma/<dir>/<n>) re-coloured with a CSS mask ("fill colour" variant of the icon). */
export function MK({ src, s, color, className = "" }: { src: string; s: number; color: string; className?: string }) {
  const m = `url(${src}) center / contain no-repeat`;
  return <span aria-hidden className={`inline-block shrink-0 ${className}`} style={{ width: s, height: s, background: color, WebkitMask: m, mask: m }} />;
}
