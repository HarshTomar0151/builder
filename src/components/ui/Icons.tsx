"use client";

import { FiMask, type FiName } from "./Fi";

/**
 * Icon set for the app (no icon library).
 * - glyphs that exist in the Figma export are the exported SVGs themselves, tinted with `currentColor`
 * - the few glyphs that were not exported are drawn here on a 24px grid, copied from the Figma screenshots
 */
type P = { size?: number; className?: string; strokeWidth?: number };

const fromFi = (name: FiName) =>
  function FiIcon({ size = 16, className = "" }: P) {
    return <FiMask name={name} size={size} color="currentColor" className={className} />;
  };

function S({ size = 16, className = "", strokeWidth = 1.8, children }: P & { children: React.ReactNode }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={`shrink-0 ${className}`}
      aria-hidden
    >
      {children}
    </svg>
  );
}

/* ---------- exported from Figma ---------- */
export const X = fromFi("x");
export const Check = fromFi("check");
export const Search = fromFi("search");
export const MapPin = fromFi("pin");
export const Pencil = fromFi("pencil");
export const Phone = fromFi("phone");
export const Bell = fromFi("bell");
export const Building2 = fromFi("building");
export const Home = fromFi("homeOutline");
export const KeyRound = fromFi("key");
export const ChevronDown = fromFi("chevronDown");
export const ArrowRight = fromFi("arrowRight");
export const ChevronLeft = fromFi("chevL");
export const ChevronRight = fromFi("chevR");
export const Heart = fromFi("heartOutline");
export const Coffee = fromFi("cup");
export const Dumbbell = fromFi("dumbbell");
export const GraduationCap = fromFi("school");
export const Waves = fromFi("beach");
export const TrainFront = fromFi("train");

/* ---------- drawn from the screenshots ---------- */
export const Trash2 = (p: P) => (
  <S {...p}>
    <path d="M4 7h16M10 11v6M14 11v6" />
    <path d="M6 7l1 12a2 2 0 0 0 2 1.8h6a2 2 0 0 0 2-1.8L18 7" />
    <path d="M9 7V4.8A.8.8 0 0 1 9.8 4h4.4a.8.8 0 0 1 .8.8V7" />
  </S>
);
export const Camera = (p: P) => (
  <S {...p}>
    <path d="M4.5 8h2.6l1.4-2.2h7L16.9 8h2.6A1.5 1.5 0 0 1 21 9.5v8a1.5 1.5 0 0 1-1.5 1.5h-15A1.5 1.5 0 0 1 3 17.500v-8A1.500 1.500 0 0 1 4.500 8z" />
    <circle cx="12" cy="13" r="3.4" />
  </S>
);
export const Upload = (p: P) => (
  <S {...p}>
    <path d="M12 15V4M7.500 8.500 12 4l4.500 4.500" />
    <path d="M4 15v3.500A1.500 1.500 0 0 0 5.500 20h13a1.500 1.500 0 0 0 1.500-1.500V15" />
  </S>
);
export const Mail = (p: P) => (
  <S {...p}>
    <rect x="3" y="5.500" width="18" height="13" rx="2" />
    <path d="m3.500 7.500 8.500 6 8.500-6" />
  </S>
);
export const Info = (p: P) => (
  <S {...p}>
    <circle cx="12" cy="12" r="9" />
    <path d="M12 11v5.500M12 7.800v.2" />
  </S>
);
export const Minimize2 = (p: P) => (
  <S {...p}>
    <path d="M10 4v5a1 1 0 0 1-1 1H4M14 20v-5a1 1 0 0 1 1-1h5" />
  </S>
);
export const ExternalLink = (p: P) => (
  <S {...p}>
    <path d="M13 4h7v7M20 4l-9 9" />
    <path d="M18 14v4a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4" />
  </S>
);
export const Route = (p: P) => (
  <S {...p}>
    <circle cx="6" cy="18" r="2.200" />
    <circle cx="18" cy="6" r="2.200" />
    <path d="M8.200 18H15a3 3 0 0 0 0-6H9a3 3 0 0 1 0-6h6.800" />
  </S>
);
export const Ruler = (p: P) => (
  <S {...p}>
    <rect x="2.500" y="8" width="19" height="8" rx="1.500" />
    <path d="M7 8v3M11 8v4M15 8v3M19 8v4" />
  </S>
);
export const CalendarDays = (p: P) => (
  <S {...p}>
    <rect x="3.500" y="5" width="17" height="15.500" rx="2" />
    <path d="M3.500 10h17M8 3v4M16 3v4M8 14h.01M12 14h.01M16 14h.01M8 17.500h.01M12 17.500h.01" />
  </S>
);
export const Crosshair = (p: P) => (
  <S {...p}>
    <circle cx="12" cy="12" r="8" />
    <path d="M12 2v5M12 17v5M2 12h5M17 12h5" />
  </S>
);

/* ---------- category glyphs (Change categories) ---------- */
export const Drop = (p: P) => (
  <S {...p}>
    <path d="M12 3.500s6 6.200 6 10.500a6 6 0 0 1-12 0C6 9.700 12 3.500 12 3.500z" />
  </S>
);
export const Tree = (p: P) => (
  <S {...p}>
    <circle cx="12" cy="9" r="5.500" />
    <path d="M12 14.500V21M9 21h6" />
  </S>
);
export const Paw = (p: P) => (
  <S {...p}>
    <path d="M8.500 19c-1.800 0-2.800-1.700-1.700-3.300l2-2.700a3.600 3.600 0 0 1 6.400 0l2 2.700c1.100 1.600.1 3.300-1.700 3.300-1.500 0-2.200-.8-3.500-.8S10 19 8.500 19z" />
    <circle cx="5.500" cy="10.500" r="1.500" />
    <circle cx="9.200" cy="6.200" r="1.500" />
    <circle cx="14.800" cy="6.200" r="1.500" />
    <circle cx="18.500" cy="10.500" r="1.500" />
  </S>
);
export const Utensils = (p: P) => (
  <S {...p}>
    <path d="M6 3v6a2 2 0 0 0 4 0V3M8 3v18M17 21V3c-2.200 1.500-3 4-3 7 0 1.800.900 2.500 3 2.500" />
  </S>
);
export const Cart = (p: P) => (
  <S {...p}>
    <path d="M3 4h2.500l2 11h10l2-8H7" />
    <circle cx="9" cy="19" r="1.300" />
    <circle cx="17" cy="19" r="1.300" />
  </S>
);
export const MedCross = (p: P) => (
  <S {...p}>
    <rect x="3.500" y="3.500" width="17" height="17" rx="3" />
    <path d="M12 8v8M8 12h8" />
  </S>
);
export const StarOfDavid = (p: P) => (
  <S {...p}>
    <path d="M12 3.500 19 16H5zM12 20.500 5 8h14z" />
  </S>
);
