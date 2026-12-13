/* eslint-disable @next/next/no-img-element */
/** Figma-exported icon from public/figma/matches (colours are baked into the file). */
export function MI({ n, s, className = "" }: { n: string; s: number; className?: string }) {
  return <img src={`/figma/matches/${n}`} alt="" width={s} height={s} draggable={false} className={`inline-block shrink-0 ${className}`} style={{ width: s, height: s }} />;
}
