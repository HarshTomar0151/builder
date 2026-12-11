"use client";

import { useEffect, useRef, useState } from "react";
import { galleryPhotos, windowViews } from "@/lib/property-data";
import { Pi } from "./Pi";

/* ---------------------------------------------------------------------------------------
   Property 5.2 / 5.3  Photo viewer (zoom 100% / 200%)
   Property 5.4 / 5.5  Window view viewer (same frame, + direction chips, degree tag, caption)
   Frame 1100 x 852, photo 1038 x 681 (inset 31 / top 87)
--------------------------------------------------------------------------------------- */

const circleBtn = "grid place-items-center rounded-full bg-white shadow-[0_2px_8px_rgba(15,23,41,.2)] transition duration-150 hover:scale-105 active:scale-95";

function ZoomPill({ zoom, setZoom }: { zoom: number; setZoom: (z: number) => void }) {
  const b = "grid h-9 w-9 place-items-center rounded-full transition duration-150 hover:scale-105 active:scale-90 disabled:opacity-40 disabled:hover:scale-100";
  return (
    <div className="absolute bottom-4 left-1/2 flex h-[44.84px] -translate-x-1/2 items-center gap-1.5 rounded-full border-[0.86px] border-[#E2E8F0] bg-white p-[3px] shadow-[0_3.46px_10.37px_rgba(0,0,0,.15)]">
      <button aria-label="Zoom out" disabled={zoom <= 1} onClick={() => setZoom(Math.max(1, zoom - 0.5))} className={b}><Pi name="zoom-minus.svg" size={36} /></button>
      <span className="min-w-[29px] text-center text-xs font-bold leading-[18px] text-[#0F172A]">{Math.round(zoom * 100)}%</span>
      <button aria-label="Zoom in" disabled={zoom >= 3} onClick={() => setZoom(Math.min(3, zoom + 0.5))} className={b}><Pi name="zoom-plus.svg" size={36} /></button>
      <button aria-label={zoom === 1 ? "Zoom to 200%" : "Reset zoom"} onClick={() => setZoom(zoom === 1 ? 2 : 1)} className={b}><Pi name="zoom-fit.svg" size={36} /></button>
    </div>
  );
}

/** Shared white viewer frame */
function Frame({
  title, counter, onClose, onPrev, onNext, image, zoom, setZoom, overlay, footer,
}: {
  title: string; counter: string; onClose: () => void; onPrev: () => void; onNext: () => void;
  image: string; zoom: number; setZoom: (z: number) => void; overlay?: React.ReactNode; footer: React.ReactNode;
}) {
  // pan offset is tied to the zoom/photo it was made on, so it resets by itself when either changes
  const stamp = `${zoom}|${image}`;
  const [panState, setPan] = useState({ stamp, x: 0, y: 0 });
  const pos = panState.stamp === stamp ? panState : { stamp, x: 0, y: 0 };
  const [dragging, setDragging] = useState(false);
  const drag = useRef<{ x: number; y: number; px: number; py: number } | null>(null);

  useEffect(() => {
    const k = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") onNext();
      if (e.key === "ArrowLeft") onPrev();
    };
    document.addEventListener("keydown", k);
    return () => document.removeEventListener("keydown", k);
  });

  return (
    <div className="fixed inset-0 z-[95] grid place-items-center bg-[#0B1840]/55 p-4" style={{ animation: "lm-fade .18s ease-out" }} onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <div role="dialog" aria-modal="true" aria-label={title} className="relative h-[min(852px,calc(100vh-32px))] w-full max-w-[1100px] overflow-hidden rounded-lg border-[0.86px] border-[#E2E8F0] bg-white shadow-[0_2px_8px_rgba(0,0,0,.15)]" style={{ animation: "lm-fade .22s ease-out" }}>
        <div className="absolute left-[31px] top-[33px] text-xs font-bold leading-[18px] text-[#0F172A]">{title}</div>
        <div className="absolute right-[92px] top-[34px] text-xs leading-[18px] text-[#64748B]">{counter}</div>
        <button aria-label="Close" onClick={onClose} className="absolute right-[31px] top-[23px] transition duration-150 hover:scale-105 active:scale-95">
          <Pi name="viewer-close.svg" size={40} />
        </button>

        <div
          className={`absolute inset-x-[31px] bottom-[84px] top-[87px] overflow-hidden rounded-xl bg-slate-200 ${zoom > 1 ? "cursor-grab active:cursor-grabbing" : ""}`}
          onPointerDown={(e) => { if (zoom > 1) { drag.current = { x: e.clientX, y: e.clientY, px: pos.x, py: pos.y }; setDragging(true); (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId); } }}
          onPointerMove={(e) => { const d = drag.current; if (d) setPan({ stamp, x: d.px + e.clientX - d.x, y: d.py + e.clientY - d.y }); }}
          onPointerUp={() => { drag.current = null; setDragging(false); }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={image} alt="" draggable={false} className="h-full w-full select-none object-cover transition-transform duration-300 ease-out" style={{ transform: `translate(${pos.x}px, ${pos.y}px) scale(${zoom})`, transitionDuration: dragging ? "0s" : undefined }} />
          {overlay}
          <button aria-label="Previous" onClick={onPrev} className={`${circleBtn} absolute left-4 top-1/2 h-[40.4px] w-[40.4px] -translate-y-1/2`}><Pi name="chev-left.svg" size={19} /></button>
          <button aria-label="Next" onClick={onNext} className={`${circleBtn} absolute right-4 top-1/2 h-[40.4px] w-[40.4px] -translate-y-1/2`}><Pi name="chev-right.svg" size={19} /></button>
          <ZoomPill zoom={zoom} setZoom={setZoom} />
        </div>

        <div className="absolute bottom-[30px] left-[31px] flex items-center gap-[11px]">{footer}</div>
      </div>
    </div>
  );
}

const Avatar = () => <span className="grid h-[34.22px] w-[34.22px] place-items-center rounded-full bg-brand text-xs font-bold leading-[18px] text-white">LA</span>;

/** Property 5.2 / 5.3 */
export function PhotoViewer({ index, onIndex, onClose }: { index: number; onIndex: (i: number) => void; onClose: () => void }) {
  const [zoom, setZoom] = useState(1);
  const n = galleryPhotos.length;
  const step = (d: number) => { setZoom(1); onIndex((index + d + n) % n); };
  return (
    <Frame
      title="Apartment photos" counter={`${index + 1} / ${n}`} onClose={onClose} onPrev={() => step(-1)} onNext={() => step(1)}
      image={galleryPhotos[index]} zoom={zoom} setZoom={setZoom}
      footer={<><Avatar /><div className="text-xs leading-[18px]"><div className="font-bold text-[#0F172A]">Lisa Anderson</div><div className="text-[#64748B]">Uploaded 3 days ago · Living room</div></div></>}
    />
  );
}

/** Image used for each direction in the room dialog / window viewer (East = Figma photo (window-view-photo.jpg), others are stand-ins) */
export const windowImg = (dir: string) => (dir === "East" ? "/figma/property/window-view-photo.jpg" : windowViews.find((w) => w.dir === dir)?.img ?? windowViews[0].img);

/** Property 5.4 / 5.5 — Window view viewer */
export function WindowViewer({ dir, onDir, onClose }: { dir: string; onDir: (d: string) => void; onClose: () => void }) {
  const [zoom, setZoom] = useState(1);
  const i = Math.max(0, windowViews.findIndex((w) => w.dir === dir));
  const w = windowViews[i];
  const go = (d: number) => { setZoom(1); onDir(windowViews[(i + d + windowViews.length) % windowViews.length].dir); };
  return (
    <Frame
      title="Window view" counter={`${w.dir} · ${i + 1} / ${windowViews.length}`} onClose={onClose} onPrev={() => go(-1)} onNext={() => go(1)}
      image={windowImg(w.dir)} zoom={zoom} setZoom={setZoom}
      overlay={
        <>
          <div className="absolute left-5 top-5 flex flex-col gap-1">
            {windowViews.map((v) => (
              <button key={v.dir} onClick={() => { setZoom(1); onDir(v.dir); }} className={`h-10 min-w-[74px] rounded-full px-4 text-sm font-medium leading-5 shadow-[0_2px_8px_rgba(15,23,41,.15)] transition active:scale-95 ${v.dir === w.dir ? "bg-[#01A3FE] text-white" : "bg-white text-[#0F172A] hover:bg-[#F1F5F9]"}`}>{v.dir}</button>
            ))}
          </div>
          <span className="pointer-events-none absolute left-[82%] top-[70%] rounded-lg bg-white px-3 py-1.5 text-xs font-bold leading-[18px] text-[#0F172A] shadow-[0_2px_8px_rgba(15,23,41,.2)]">{w.deg}° {w.short}</span>
          <span className="pointer-events-none absolute bottom-[125px] left-11 text-xs leading-[18px] text-white/55">{w.caption}</span>
        </>
      }
      footer={<><Avatar /><span className="text-xs font-bold leading-[18px] text-[#0F172A]">Lisa Anderson</span></>}
    />
  );
}
