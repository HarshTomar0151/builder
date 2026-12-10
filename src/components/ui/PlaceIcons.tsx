import type { Center } from "@/lib/places";
import { Building2, Coffee, Dumbbell, Home } from "./Icons";

/**
 * Place-type glyphs for the Figma "Icon tile" (36x36, radius 10, bg #F4FAFF).
 * These were not in the exported asset files, so they are drawn here as 24px-grid
 * outline SVGs (stroke 1.8, brand blue) to match the Figma screenshots.
 */
const base = {
  width: 18,
  height: 18,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.8,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
};

export function BuildingIcon({ size = 18 }: { size?: number }) {
  return (
    <svg {...base} width={size} height={size} aria-hidden>
      <rect x="5" y="3" width="14" height="18" rx="2" />
      <path d="M9 7.5h.01M15 7.5h.01M9 11.5h.01M15 11.5h.01" strokeWidth="2.2" />
      <path d="M10 21v-4h4v4" />
    </svg>
  );
}

export function HomeIcon({ size = 18 }: { size?: number }) {
  return (
    <svg {...base} width={size} height={size} aria-hidden>
      <path d="M3 11.2 12 4l9 7.2" />
      <path d="M5.5 9.8v9.7a1 1 0 0 0 1 1H10v-5.5h4v5.5h3.5a1 1 0 0 0 1-1V9.8" />
    </svg>
  );
}

export function DumbbellIcon({ size = 18 }: { size?: number }) {
  return (
    <svg {...base} width={size} height={size} aria-hidden>
      <path d="M1.8 10.5v3M22.2 10.5v3" />
      <rect x="3.4" y="7.5" width="3" height="9" rx="1" />
      <rect x="17.6" y="7.5" width="3" height="9" rx="1" />
      <path d="M6.4 12h11.2" />
    </svg>
  );
}

export function CupIcon({ size = 18 }: { size?: number }) {
  return (
    <svg {...base} width={size} height={size} aria-hidden>
      <path d="M4.5 10.5h11.2v4.2a4.3 4.3 0 0 1-4.3 4.3H8.8a4.3 4.3 0 0 1-4.3-4.3z" />
      <path d="M15.7 11.8h1.3a2.4 2.4 0 0 1 0 4.8h-1.3" />
      <path d="M8 3.5c0 1.4 1.4 1.4 1.4 2.8M12 3.5c0 1.4 1.4 1.4 1.4 2.8" />
    </svg>
  );
}

export function PlaceTypeIcon({ kind, size = 18 }: { kind: Center["icon"]; size?: number }) {
  if (kind === "home") return <Home size={size} />;
  if (kind === "gym") return <Dumbbell size={size} />;
  if (kind === "cafe") return <Coffee size={size} />;
  return <Building2 size={size} />;
}

/** Travel-mode glyphs used in distance badges (Figma "Distance badge": walk / drive, 14px) */
export function ModeIcon({ mode, size = 14 }: { mode: "walk" | "drive"; size?: number }) {
  const common = { width: size, height: size, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round" as const, strokeLinejoin: "round" as const, "aria-hidden": true };
  return mode === "walk" ? (
    <svg {...common}>
      <circle cx="13" cy="4.5" r="1.8" />
      <path d="M9 21l2.2-6-2.7-2.3 1.7-5.2 3.3-.7 2 3.7 3 .9M8 12.5l-2.5 2M12.5 15l3 2.2 1 3.8" />
    </svg>
  ) : (
    <svg {...common}>
      <path d="M5 11l1.6-4.6A2 2 0 0 1 8.5 5h7a2 2 0 0 1 1.9 1.4L19 11" />
      <rect x="3" y="11" width="18" height="6" rx="2" />
      <path d="M6.5 17v2M17.5 17v2" />
      <circle cx="7.5" cy="14" r=".6" fill="currentColor" />
      <circle cx="16.5" cy="14" r=".6" fill="currentColor" />
    </svg>
  );
}

/** Distance badge: radius pill, bg #EBFEFF, padding 4 / 10 / 4 / 8, gap 4, 12/18 bold #0284D6 */
export function DistanceBadge({ mode, children }: { mode: "walk" | "drive"; children: React.ReactNode }) {
  return (
    <span className="inline-flex items-center gap-1 whitespace-nowrap rounded-full bg-[#EBFEFF] py-1 pl-2 pr-2.5 text-xs font-bold leading-[18px] text-[#0284D6]">
      <ModeIcon mode={mode} /> {children}
    </span>
  );
}
