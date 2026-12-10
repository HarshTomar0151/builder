import Image from "next/image";
import type { PhotoKind } from "@/lib/types";

/** Real photos exported from Figma (npm run assets -> public/figma). */
export const photoSrc: Record<PhotoKind, string> = {
  sunset: "/figma/f18716219e9dd80b.png",
  map: "/figma/7e2720b876ff902a.png",
  green: "/figma/d4bdebc8dc97139d.png",
  interior: "/figma/6101ed0557d8acac.png",
  kitchen: "/figma/6101ed0557d8acac.png",
};

export const AGENT_AVATAR = "/figma/2ce73d5458f817f3.png";
export const USER_AVATAR = "/figma/ad67d24ad849f7c3.png";
export const UNIVERSITY_THUMB = "/figma/1b78b1677ade5599.png";

export function ListingPhoto({
  kind,
  className = "",
  sizes = "280px",
  children,
}: {
  kind: PhotoKind;
  className?: string;
  sizes?: string;
  children?: React.ReactNode;
}) {
  return (
    <div className={`relative overflow-hidden bg-slate-200 ${className}`}>
      <Image
        src={photoSrc[kind]}
        alt=""
        fill
        sizes={sizes}
        className="object-cover"
      />
      {children}
    </div>
  );
}

/** Sliding gallery: all photos sit in a track that translates on index change. */
export function PhotoSlider({
  kinds,
  index,
  className = "",
  sizes = "280px",
  children,
}: {
  kinds: PhotoKind[];
  index: number;
  className?: string;
  sizes?: string;
  children?: React.ReactNode;
}) {
  return (
    <div className={`relative overflow-hidden bg-slate-200 ${className}`}>
      <div
        className="absolute inset-0 flex transition-transform duration-500 ease-[cubic-bezier(0.22,0.8,0.3,1)]"
        style={{ transform: `translateX(-${(index % kinds.length) * 100}%)` }}
      >
        {kinds.map((k, i) => (
          <div key={i} className="relative h-full w-full shrink-0">
            <Image src={photoSrc[k]} alt="" fill sizes={sizes} className="object-cover" />
          </div>
        ))}
      </div>
      {children}
    </div>
  );
}
