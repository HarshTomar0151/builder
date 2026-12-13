"use client";

import { FiMask } from "../ui/Fi";

/** Icons for Profile & Account. Hand drawn on a 24px grid from the Figma screenshots (no icon library). */
type P = { size?: number; className?: string; strokeWidth?: number };

function S({ size = 20, className = "", strokeWidth = 1.7, children }: P & { children: React.ReactNode }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={`shrink-0 ${className}`} aria-hidden>
      {children}
    </svg>
  );
}

export const IUser = (p: P) => (
  <S {...p}>
    <circle cx="12" cy="8" r="3.6" />
    <path d="M5 20c0-3.9 3.1-6.700 7-6.700s7 2.800 7 6.700" />
  </S>
);
export const IChat = (p: P) => (
  <S {...p}>
    <path d="M4.500 5h15A1.500 1.500 0 0 1 21 6.500v8A1.500 1.500 0 0 1 19.500 16H10l-4.500 3.800V16h-1A1.500 1.500 0 0 1 3 14.500v-8A1.500 1.500 0 0 1 4.500 5z" />
  </S>
);
export const ILock = (p: P) => (
  <S {...p}>
    <rect x="5" y="11" width="14" height="9.500" rx="2" />
    <path d="M8 11V8a4 4 0 0 1 8 0v3" />
  </S>
);
export const IPlus = (p: P) => (
  <S {...p}>
    <path d="M12 5v14M5 12h14" />
  </S>
);
export const IMinus = (p: P) => (
  <S {...p}>
    <path d="M5 12h14" />
  </S>
);
export const IBell = (p: P) => (
  <S {...p}>
    <path d="M6 17V11a6 6 0 0 1 12 0v6l1.500 2h-15L6 17z" />
    <path d="M10 21h4" />
  </S>
);
export const IBuilding = (p: P) => (
  <S {...p}>
    <rect x="5" y="3" width="14" height="18" rx="1.500" />
    <path d="M9 7.500h2M13 7.500h2M9 11.500h2M13 11.500h2M10 21v-4h4v4" />
  </S>
);
export const IEye = (p: P) => (
  <S {...p}>
    <path d="M2.500 12S6 5.500 12 5.500 21.500 12 21.500 12 18 18.500 12 18.500 2.500 12 2.500 12z" />
    <circle cx="12" cy="12" r="2.800" />
  </S>
);
export const IKey = (p: P) => (
  <S {...p}>
    <circle cx="8" cy="15" r="3.800" />
    <path d="M10.800 12.200 20 3m-3 3 2.500 2.500M14 9l2 2" />
  </S>
);
export const IExternal = (p: P) => (
  <S {...p}>
    <path d="M13 4h7v7M20 4l-9 9" />
    <path d="M18 14v4a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4" />
  </S>
);
export const IChevDown = (p: P) => (
  <S {...p}>
    <path d="M6 9l6 6 6-6" />
  </S>
);
export const IChevUp = (p: P) => (
  <S {...p}>
    <path d="M6 15l6-6 6 6" />
  </S>
);
export const IChevLeft = (p: P) => (
  <S {...p}>
    <path d="M15 6l-6 6 6 6" />
  </S>
);
export const IChevRight = (p: P) => (
  <S {...p}>
    <path d="M9 6l6 6-6 6" />
  </S>
);
export const IX = (p: P) => (
  <S {...p}>
    <path d="M6 6l12 12M18 6 6 18" />
  </S>
);
export const ICheck = (p: P) => (
  <S {...p}>
    <path d="M5 12.500l4.500 4.500L19 7.500" />
  </S>
);
export const IUpload = (p: P) => (
  <S {...p}>
    <path d="M12 16V4M7 8.500 12 4l5 4.500" />
    <path d="M4 15v3a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-3" />
  </S>
);
export const ICamera = (p: P) => (
  <S {...p}>
    <path d="M4.500 8h2.600l1.400-2.200h7L16.900 8h2.600A1.500 1.500 0 0 1 21 9.500v8a1.500 1.500 0 0 1-1.500 1.500h-15A1.500 1.500 0 0 1 3 17.500v-8A1.500 1.500 0 0 1 4.500 8z" />
    <circle cx="12" cy="13" r="3.400" />
  </S>
);
export const IMail = (p: P) => (
  <S {...p}>
    <rect x="3" y="5.500" width="18" height="13" rx="2" />
    <path d="M3.500 7l8.500 6 8.500-6" />
  </S>
);
export const IPhone = (p: P) => (
  <S {...p}>
    <path d="M5 4h3.500l1.600 4-2 1.300a11 11 0 0 0 5.600 5.600l1.300-2 4 1.600V18a2 2 0 0 1-2 2A14 14 0 0 1 3 6a2 2 0 0 1 2-2z" />
  </S>
);
export const ISmartphone = (p: P) => (
  <S {...p}>
    <rect x="7" y="3" width="10" height="18" rx="2" />
    <path d="M11 18h2" />
  </S>
);
export const ISearch = (p: P) => (
  <S {...p}>
    <circle cx="11" cy="11" r="6.500" />
    <path d="M16 16l4.500 4.500" />
  </S>
);
export const IHome = (p: P) => (
  <S {...p}>
    <path d="M4 11 12 4l8 7v8.500a.5.500 0 0 1-.5.500H4.500a.5.500 0 0 1-.5-.5V11z" />
    <path d="M10 20v-5h4v5" />
  </S>
);
export const IInfo = (p: P) => (
  <S {...p}>
    <circle cx="12" cy="12" r="9" />
    <path d="M12 11v5.500M12 7.800v.2" />
  </S>
);
export const IClock = (p: P) => (
  <S {...p}>
    <circle cx="12" cy="12" r="9" />
    <path d="M12 7v5l3.200 2" />
  </S>
);
export const IPencil = (p: P) => (
  <S {...p}>
    <path d="M4 20h4L19 9a2.100 2.100 0 0 0-3-3L5 17v3z" />
    <path d="M14 8l3 3" />
  </S>
);
export const ITrash = (p: P) => (
  <S {...p}>
    <path d="M4 7h16M10 11v6M14 11v6" />
    <path d="M6 7l1 12a2 2 0 0 0 2 1.800h6a2 2 0 0 0 2-1.800L18 7" />
    <path d="M9 7V4.800A.8.800 0 0 1 9.800 4h4.400a.8.800 0 0 1 .8.800V7" />
  </S>
);
export const IHeart = (p: P) => (
  <S {...p}>
    <path d="M12 20s-7.500-4.600-7.500-10A4.300 4.300 0 0 1 12 7.500 4.300 4.300 0 0 1 19.500 10c0 5.400-7.500 10-7.500 10z" />
  </S>
);
export const IShare = (p: P) => (
  <S {...p}>
    <circle cx="18" cy="5.500" r="2.500" />
    <circle cx="6" cy="12" r="2.500" />
    <circle cx="18" cy="18.500" r="2.500" />
    <path d="M8.200 10.800l7.600-4M8.200 13.200l7.600 4" />
  </S>
);
export const ICopy = (p: P) => (
  <S {...p}>
    <rect x="8.500" y="8.500" width="11" height="11" rx="2" />
    <path d="M15.500 8.500V6.500a2 2 0 0 0-2-2h-7a2 2 0 0 0-2 2v7a2 2 0 0 0 2 2h2" />
  </S>
);
export const IStar = (p: P) => (
  <S {...p}>
    <path d="M12 3.800l2.600 5.300 5.800.8-4.200 4.100 1 5.800L12 17l-5.200 2.800 1-5.800-4.200-4.100 5.800-.8L12 3.800z" />
  </S>
);
export const IHeadset = (p: P) => (
  <S {...p}>
    <path d="M4 14v-2a8 8 0 0 1 16 0v2" />
    <rect x="3" y="13" width="4" height="6" rx="1.500" />
    <rect x="17" y="13" width="4" height="6" rx="1.500" />
    <path d="M19 19c0 1.500-2 2.500-5 2.500" />
  </S>
);
export const IAlert = (p: P) => (
  <S {...p}>
    <circle cx="12" cy="12" r="9" />
    <path d="M12 7.500v5M12 15.800v.2" />
  </S>
);
export const ICursor = (p: P) => (
  <S {...p}>
    <path d="M6 4l12 6.500-5.200 1.600L11 18 6 4z" />
  </S>
);
export const IPercent = (p: P) => (
  <S {...p}>
    <path d="M18 6 6 18" />
    <circle cx="7.500" cy="7.500" r="2" />
    <circle cx="16.500" cy="16.500" r="2" />
  </S>
);
export const ITarget = (p: P) => (
  <S {...p}>
    <circle cx="12" cy="12" r="8.500" />
    <circle cx="12" cy="12" r="4.500" />
    <circle cx="12" cy="12" r=".8" />
  </S>
);
export const ILayers = (p: P) => (
  <S {...p}>
    <path d="M12 3.500l9 4.500-9 4.500L3 8l9-4.500z" />
    <path d="M3 12.500l9 4.500 9-4.500M3 16.500l9 4.500 9-4.500" />
  </S>
);
export const IMap = (p: P) => (
  <S {...p}>
    <path d="M3.500 6.500 9 4l6 2.500L20.500 4v13.500L15 20l-6-2.500L3.500 20V6.500z" />
    <path d="M9 4v13.500M15 6.500V20" />
  </S>
);
export const IUsers = (p: P) => (
  <S {...p}>
    <circle cx="9" cy="8.500" r="3.200" />
    <path d="M3 20c0-3.300 2.700-5.800 6-5.800s6 2.500 6 5.800" />
    <path d="M16 5.500a3.200 3.200 0 0 1 0 6.200M18.500 14.600c1.600.9 2.500 2.600 2.500 5.400" />
  </S>
);
export const IFile = (p: P) => (
  <S {...p}>
    <path d="M7 3h7l4 4v13a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1z" />
    <path d="M14 3v4h4M9 12h6M9 16h6" />
  </S>
);
export const IBank = (p: P) => (
  <S {...p}>
    <path d="M3 9.500 12 4l9 5.500H3zM5.500 12v6M10 12v6M14 12v6M18.500 12v6M3.500 20.500h17" />
  </S>
);
export const ICrane = (p: P) => (
  <S {...p}>
    <path d="M4 20h16M6 20V9l6-5 6 5v11M10 20v-5h4v5" />
  </S>
);
export const ISliders = (p: P) => (
  <S {...p}>
    <path d="M4 7h9M17 7h3M4 17h3M11 17h9" />
    <circle cx="15" cy="7" r="2" />
    <circle cx="9" cy="17" r="2" />
  </S>
);
export const IArrowRight = (p: P) => (
  <S {...p}>
    <path d="M5 12h14M13 6l6 6-6 6" />
  </S>
);
export const IMapPin = (p: P) => (
  <S {...p}>
    <path d="M12 21s-6.500-5.600-6.500-11a6.500 6.500 0 0 1 13 0c0 5.400-6.500 11-6.500 11z" />
    <circle cx="12" cy="10" r="2.400" />
  </S>
);
export const IArchive = (p: P) => (
  <S {...p}>
    <rect x="3.500" y="4.500" width="17" height="4" rx="1" />
    <path d="M5 8.500V19a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V8.500M10 12.500h4" />
  </S>
);
export const IPhoneMask = ({ size = 20, color = "currentColor" }: { size?: number; color?: string }) => <FiMask name="phone" size={size} color={color} />;
export const ICalendar = (p: P) => (
  <S {...p}>
    <rect x="4" y="5.500" width="16" height="14.500" rx="2" />
    <path d="M4 10h16M8.500 3.500v4M15.500 3.500v4" />
  </S>
);
