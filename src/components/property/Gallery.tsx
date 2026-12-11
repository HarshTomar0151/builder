"use client";

import { useState } from "react";
import { galleryPhotos, thumbs } from "@/lib/property-data";
import { openDialog } from "./Dialogs";
import { Pi } from "./Pi";
import { PhotoViewer } from "./PhotoViewer";
import { usePlaces } from "@/lib/places-context";

const idxOf = (img: string) => Math.max(0, galleryPhotos.findIndex((p) => p.endsWith(`/${img}.png`)));

/** Figma "Gallery" 1100x500: main photo 676x500 (radius 24) + scrolling thumbnail grid 408x500. */
export function Gallery({ onMap, project }: { onMap?: () => void; project?: boolean }) {
  const { openBigMap } = usePlaces();
  const [i, setI] = useState(0);
  const [viewer, setViewer] = useState(false);
  const n = galleryPhotos.length;
  const step = (d: number) => setI((v) => (v + d + n) % n);
  const roundBtn = "grid h-12 w-12 place-items-center rounded-full bg-[#0B1840] shadow-[0_4px_6px_rgba(15,23,41,.2)] transition hover:scale-105 hover:bg-[#13245f] active:scale-95";

  return (
    <div className="flex h-[500px] w-[1100px] max-w-full gap-4">
      <div className="relative h-[500px] w-[676px] shrink-0 overflow-hidden rounded-3xl bg-slate-200">
        <div className="absolute inset-0 flex transition-transform duration-500 ease-[cubic-bezier(0.22,0.8,0.3,1)]" style={{ transform: `translateX(-${i * 100}%)` }}>
          {galleryPhotos.map((p) => (
            // eslint-disable-next-line @next/next/no-img-element
            <img key={p} src={p} alt="" draggable={false} onClick={() => setViewer(true)} className="h-full w-full shrink-0 cursor-zoom-in object-cover" />
          ))}
        </div>

        <div className="absolute left-6 top-6 flex flex-col gap-3">
          {!project && <button aria-label="Agency and fees" className={roundBtn}><Pi name="agency-fees.svg" size={21.7} /></button>}
          {!project && <button aria-label="Roommates" onClick={() => openDialog("shared")} className={roundBtn}><Pi name="users.svg" size={22} /></button>}
          <button aria-label="Show map" onClick={onMap ?? (() => openBigMap({ variant: "surroundings" }))} className={roundBtn}><Pi name="map.svg" size={22} /></button>
        </div>
        <Pi name="photo-indicator.svg" w={8} h={99} className="absolute left-[44px] top-[200px]" />
        <span className="absolute bottom-[26px] left-6 flex items-center gap-2 rounded-full bg-white py-2 pl-3 pr-3.5 text-sm font-medium leading-5 text-[#1E293B]">
          <Pi name="building.svg" size={16} /> Apartment
        </span>
        <button aria-label="Previous photo" onClick={() => step(-1)} className="absolute bottom-[19px] left-[288px] grid h-11 w-11 place-items-center rounded-full bg-white shadow transition hover:scale-105 active:scale-95">
          <Pi name="chev-left.svg" size={22} />
        </button>
        <button aria-label="Next photo" onClick={() => step(1)} className="absolute bottom-[19px] left-[464px] grid h-11 w-11 place-items-center rounded-full bg-white shadow transition hover:scale-105 active:scale-95">
          <Pi name="chev-right.svg" size={22} />
        </button>
        <button aria-label="Zoom photo" onClick={() => setViewer(true)} className="absolute right-6 top-6 grid h-10 w-10 place-items-center rounded-full bg-[#0B1840] transition hover:scale-105 active:scale-95">
          <Pi name="zoom.svg" size={20} />
        </button>
      </div>

      <div className="lm-scroll relative h-[500px] w-[408px] shrink-0 overflow-y-auto overflow-x-hidden">
        <div className="relative h-[1036px] w-[392px]">
          {thumbs.map((t, k) => (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              key={k}
              src={`/figma/property/${t.img}.png`}
              alt=""
              draggable={false}
              onClick={() => setI(idxOf(t.img))}
              className={`absolute w-[192px] cursor-pointer object-cover transition hover:brightness-95 ${t.border ? "border border-[#E7E7E7]" : ""} ${idxOf(t.img) === i ? "ring-2 ring-[#01A3FE]" : ""}`}
              style={{ left: t.x, top: t.y, height: t.h, borderRadius: t.r }}
            />
          ))}
        </div>
      </div>

      {viewer && <PhotoViewer index={i} onIndex={setI} onClose={() => setViewer(false)} />}
    </div>
  );
}
