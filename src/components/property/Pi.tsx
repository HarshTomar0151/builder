/* eslint-disable @next/next/no-img-element */
/** Property-flow icon / image from /public/figma/property */
export function Pi({ name, size, w, h, className = "", style }: { name: string; size?: number; w?: number; h?: number; className?: string; style?: React.CSSProperties }) {
  return <img src={`/figma/property/${name}`} width={w ?? size} height={h ?? size} alt="" draggable={false} className={`shrink-0 select-none ${className}`} style={style} />;
}
