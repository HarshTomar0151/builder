"use client";

import { useEffect, useState } from "react";
import { X } from "@/components/ui/Icons";
import { H } from "./Sections";
import { Pi } from "./Pi";

/** Street Walk section (card h200, photo + "Open Street View") */
export function StreetWalkSection() {
  const [open, setOpen] = useState(false);
  return (
    <div className="flex flex-col gap-5">
      <H>Street Walk</H>
      <div className="relative h-[200px] overflow-hidden rounded-lg border-[0.8px] border-[#E7E7E7] bg-slate-200">
        <Pi name="street-route.png" w={1100} h={200} className="h-full w-full object-cover" />
        <button
          onClick={() => setOpen(true)}
          className="absolute left-1/2 top-[77px] flex h-[46px] -translate-x-1/2 items-center gap-2.5 rounded-full bg-white px-5 py-3 text-sm font-bold text-[#0B1840] shadow-[0_6px_18px_rgba(0,0,0,.28)] transition hover:-translate-y-0.5 hover:shadow-[0_10px_24px_rgba(0,0,0,.32)] active:scale-95"
        >
          <Pi name="walk.svg" size={20} /> Open Street View <Pi name="arrow-right.svg" size={18} />
        </button>
      </div>
      {open && <StreetWalkModal onClose={() => setOpen(false)} />}
    </div>
  );
}

const PROPERTY = { lat: 32.0853, lng: 34.7818 }; // TODO: take from the listing / API
const START = { lat: 32.0809, lng: 34.7806 }; // "I am here" (TODO: user's location)

/** Walking distance estimate (straight line x 1.25), 80 m/min */
function walk() {
  const r = Math.PI / 180, R = 6371000;
  const dLat = (PROPERTY.lat - START.lat) * r, dLng = (PROPERTY.lng - START.lng) * r;
  const a = Math.sin(dLat / 2) ** 2 + Math.cos(START.lat * r) * Math.cos(PROPERTY.lat * r) * Math.sin(dLng / 2) ** 2;
  const dist = Math.round((2 * R * Math.asin(Math.sqrt(a)) * 1.25) / 10) * 10;
  return { dist, mins: Math.max(1, Math.round(dist / 80)) };
}

/** Property 7.1 — full-screen Street Walk modal: street photo panel 1000x900 with route card + controls */
function StreetWalkModal({ onClose }: { onClose: () => void }) {
  // Google Street View (keyless embed): heading / zoom are encoded in the embed URL
  const [zoom, setZoom] = useState(0);
  const [heading, setHeading] = useState(90);
  const [full, setFull] = useState(false);
  const { dist, mins } = walk();

  useEffect(() => {
    const k = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", k);
    return () => document.removeEventListener("keydown", k);
  }, [onClose]);

  const round = "grid h-11 w-11 place-items-center rounded-full bg-white text-[#0B1840] shadow transition hover:scale-105 active:scale-95";
  const ctl = "grid h-10 w-10 place-items-center rounded-full text-[#0B1840] transition hover:bg-[#EBFEFF] active:scale-90";
  const svg = { width: 24, height: 24, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } as const;
  const dbl = (up: boolean) => (
    <svg width="62" height="38" viewBox="0 0 62 38" fill="none" stroke="white" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" style={{ filter: "drop-shadow(0 1px 3px rgba(0,0,0,.35))" }}>
      {up ? (<><path d="M6 20 31 4l25 16" /><path d="M6 34 31 18l25 16" /></>) : (<><path d="M6 4l25 16L56 4" /><path d="M6 18l25 16 25-16" /></>)}
    </svg>
  );
  return (
    <div className="fixed inset-0 z-[80] grid place-items-center bg-[#0E1729]">
      <div className={`relative h-full max-h-[900px] w-full overflow-hidden ${full ? "" : "max-w-[1000px]"}`}>
        <iframe
          key={`${heading}-${zoom}`}
          title="Google Street View"
          className="absolute inset-0 h-full w-full border-0"
          loading="lazy"
          allowFullScreen
          referrerPolicy="no-referrer-when-downgrade"
          src={`https://www.google.com/maps?layer=c&cbll=${PROPERTY.lat},${PROPERTY.lng}&cbp=12,${heading},0,${zoom},0&output=svembed`}
        />

        <div className="absolute right-5 top-5 flex gap-3">
          <button aria-label="Full width" onClick={() => setFull((f) => !f)} className={round}>
            <svg {...svg} width={22} height={22}><path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5" /></svg>
          </button>
          <button aria-label="Close" onClick={onClose} className={round}>
            <svg {...svg} width={22} height={22} stroke="#EF4444"><path d="m6 6 12 12M18 6 6 18" /></svg>
          </button>
        </div>

        {/* route card */}
        <div className="absolute bottom-10 left-5 h-[271px] w-[273px] overflow-hidden rounded-xl bg-white shadow-[0_8px_24px_rgba(0,0,0,.28)]">
          <div className="relative flex h-10 items-center justify-between bg-brand pl-3 pr-3 text-xs font-bold text-white">
            <span className="flex items-center gap-1.5"><Pi name="walk.svg" size={16} className="brightness-0 invert" />I am here</span>
            <span className="mr-6">{dist} m</span>
            <span className="absolute right-3 top-1/2 h-[22px] w-[22px] -translate-y-1/2 rounded-full bg-white" />
          </div>
          <div className="relative h-[175px]">
            <iframe
              title="Walking route"
              className="absolute left-0 top-0 h-[250px] w-[390px] origin-top-left scale-[0.7] border-0"
              loading="lazy"
              src={`https://www.google.com/maps?saddr=${START.lat},${START.lng}&daddr=${PROPERTY.lat},${PROPERTY.lng}&dirflg=w&output=embed`}
            />
          </div>
          <div className="grid h-[56px] grid-cols-2 divide-x divide-[#E2E8F0] border-t border-[#E2E8F0] text-center text-xs text-[#475569]">
            <div className="flex flex-col justify-center">Distance<span className="text-sm font-medium text-brand">{dist} meters</span></div>
            <div className="flex flex-col justify-center">Walk<span className="text-sm font-medium text-brand">{mins} minutes</span></div>
          </div>
        </div>

        {/* controls */}
        <div className="absolute bottom-10 right-[30px] flex h-[73px] items-center gap-2 rounded-full bg-white px-[18px] shadow-[0_8px_24px_rgba(0,0,0,.28)]">
          <button aria-label="Forward" className={ctl} onClick={() => setZoom((z) => Math.min(z + 1, 4))}><svg {...svg}><path d="M12 19V5M5 12l7-7 7 7" /></svg></button>
          <button aria-label="Back" className={ctl} onClick={() => setZoom((z) => Math.max(z - 1, 0))}><svg {...svg}><path d="M12 5v14M19 12l-7 7-7-7" /></svg></button>
          <span className="mx-1 h-6 w-px bg-[#E2E8F0]" />
          <button aria-label="Look left" className={ctl} onClick={() => setHeading((h) => (h + 330) % 360)}><svg {...svg}><path d="m15 5-7 7 7 7" /></svg></button>
          <button aria-label="Rotate" className={ctl} onClick={() => setHeading((h) => (h + 180) % 360)}><svg {...svg}><path d="M20 12a8 8 0 1 1-2.5-5.8M20 4v5h-5" /></svg></button>
          <button aria-label="Look right" className={ctl} onClick={() => setHeading((h) => (h + 30) % 360)}><svg {...svg}><path d="m9 5 7 7-7 7" /></svg></button>
          <span className="mx-1 h-6 w-px bg-[#E2E8F0]" />
          <button aria-label="Zoom in" className={ctl} onClick={() => setZoom((z) => Math.min(z + 1, 4))}><svg {...svg}><path d="M12 5v14M5 12h14" /></svg></button>
          <button aria-label="Zoom out" className={ctl} onClick={() => setZoom((z) => Math.max(z - 1, 0))}><svg {...svg}><path d="M5 12h14" /></svg></button>
          <button aria-label="Reset view" className="ml-1 grid h-14 w-14 place-items-center rounded-full bg-brand transition hover:bg-[#0284D6] active:scale-90" onClick={() => { setZoom(0); setHeading(90); }}>
            <svg {...svg} stroke="white"><path d="M3 11 12 3l9 8M5 10v10h14V10" /><path d="M10 20v-6h4v6" /></svg>
          </button>
        </div>
      </div>
    </div>
  );
}
