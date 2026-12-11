"use client";

import { useEffect, useState } from "react";
import { X } from "@/components/ui/Icons";
import { windowViews } from "@/lib/property-data";
import { H } from "./Sections";
import { Pi } from "./Pi";

const handle = "h-[70.6px] w-[8.8px] rounded-full border border-[#64748B] bg-[#0F172A]";

/** Window view section: closed shutters in a 1100x560 box. Click the zoom button to open the modal. */
export function WindowViewSection() {
  const [open, setOpen] = useState(false);
  return (
    <div className="flex flex-col gap-5">
      <H>Window view</H>
      <div className="relative h-[560px] overflow-hidden rounded-3xl bg-[#0F172A]">
        <div className="absolute inset-0 border-[10.6px] border-[#1E293B]" />
        <div className="absolute inset-[10.6px] flex">
          {[0, 1].map((i) => (
            <div key={i} className="relative flex-1 bg-gradient-to-b from-[#1E293B] to-[#172033]">
              <span className={`absolute top-1/2 -translate-y-1/2 ${handle} ${i === 0 ? "right-6" : "left-6"}`} />
            </div>
          ))}
        </div>
        <button
          aria-label="Open window view"
          onClick={() => setOpen(true)}
          className="absolute bottom-6 left-6 grid h-10 w-10 place-items-center rounded-full bg-[#0B1840] transition hover:scale-110 hover:bg-[#13245f] active:scale-95"
        >
          <Pi name="zoom.svg" size={20} />
        </button>
      </div>
      {open && <WindowViewModal onClose={() => setOpen(false)} />}
    </div>
  );
}

/** Property 6.x — Window view modal: shutters slide open, then a compass picks N / E / S / W */
function WindowViewModal({ onClose }: { onClose: () => void }) {
  const [opened, setOpened] = useState(false);
  const [i, setI] = useState(0);
  const v = windowViews[i];
  const go = (d: number) => setI((x) => (x + d + windowViews.length) % windowViews.length);

  useEffect(() => {
    const k = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft") go(-1);
      if (e.key === "ArrowRight") go(1);
      if (e.key === "Enter" || e.key === " ") setOpened(true);
    };
    document.addEventListener("keydown", k);
    return () => document.removeEventListener("keydown", k);
  }, [onClose]);

  const arrow = "absolute top-[406px] z-20 h-[40.4px] w-[40.4px] transition hover:scale-110 active:scale-90";
  const chip = (s: string, left: number, top: number, idx: number) => (
    <button
      key={s}
      onClick={() => setI(idx)}
      className={`absolute z-20 flex h-9 items-center justify-center rounded-full px-4 py-2 text-sm font-medium leading-5 shadow transition hover:-translate-y-0.5 active:scale-95 ${i === idx ? "bg-brand text-white" : "bg-white text-[#1E293B]"}`}
      style={{ left, top, minWidth: 71 }}
    >
      {s}
    </button>
  );

  return (
    <div className="fixed inset-0 z-[80] grid place-items-center overflow-auto" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <Pi name="window-backdrop.png" w={1440} h={900} className="absolute inset-0 h-full w-full scale-105 object-cover blur-md" />
      <div className="absolute inset-0 bg-[#0B1530]/70" />

      <div className="relative h-[852px] w-[1100px] max-w-full overflow-hidden rounded-3xl bg-[#0F172A] shadow-[0_24px_80px_rgba(0,0,0,.5)]">
        <img key={v.img} src={v.img} alt={v.caption} className="absolute inset-0 h-full w-full animate-[lm-fade_.5s_ease] object-cover" />

        <span className="absolute left-8 top-[26px] z-20 text-xs font-semibold text-white/85">Window view</span>
        <button aria-label="Close" onClick={onClose} className="absolute left-[1036px] top-[18px] z-30 h-10 w-10 transition hover:scale-110 active:scale-90">
          <Pi name="win-close.png" size={40} />
        </button>

        {opened && (
          <>
            <button aria-label="Previous view" onClick={() => go(-1)} className={arrow} style={{ left: 24 }}><Pi name="win-prev.png" size={40.4} /></button>
            <button aria-label="Next view" onClick={() => go(1)} className={arrow} style={{ left: 1035.6 }}><Pi name="win-next.png" size={40.4} /></button>
          </>
        )}

        {/* shutters */}
        {[0, 1].map((s) => (
          <div
            key={s}
            className="absolute top-4 z-10 h-[820px] w-[550px] bg-gradient-to-b from-[#1E293B] to-[#172033] shadow-[inset_0_0_0_10px_#1E293B] transition-transform duration-[900ms] ease-[cubic-bezier(.65,0,.35,1)]"
            style={{ left: s === 0 ? 0 : 550, transform: opened ? `translateX(${s === 0 ? -561.5 : 563.9}px)` : "none" }}
          >
            <span className={`absolute top-1/2 -translate-y-1/2 ${handle} ${s === 0 ? "right-8" : "left-8"}`} />
          </div>
        ))}

        {!opened && (
          <button
            onClick={() => setOpened(true)}
            className="absolute left-[462.5px] top-[407px] z-20 h-[38px] w-[175px] rounded-full bg-[#0F172A]/90 text-xs font-semibold text-white ring-1 ring-white/20 transition hover:bg-black active:scale-95"
          >
            Tap to open the window
          </button>
        )}

        {opened && (
          <>
            <div className="absolute z-20 h-0 w-0" style={{ left: 550.5, top: 591.5 }}>
              <div className="absolute -left-[37px] -top-[37px] h-[74px] w-[74px] rounded-full border border-[#CCD6E5] bg-[#EDF5FC]">
                <span className="absolute left-[10px] top-[10px] h-[52px] w-[52px] rounded-full bg-white" />
                {[45, 135, 225, 315].map((a) => (
                  <span key={a} className="absolute left-1/2 top-1/2 -ml-[0.75px] -mt-[2.5px] h-[5px] w-[1.5px] bg-[#9EADC2]" style={{ transform: `rotate(${a}deg) translateY(-31px)` }} />
                ))}
                <span className="absolute left-0 top-[21px] w-full text-center text-[17px] font-bold leading-7 text-[#0F1729]">{v.deg}°</span>
                <span className="absolute left-0 top-[41px] w-full text-center text-[10px] font-bold leading-[18px] text-[#00A3FC]">{v.short}</span>
              </div>
              {/* orange needle rides the dial edge */}
              <span className="absolute left-0 top-0 h-0 w-0 transition-transform duration-500" style={{ transform: `rotate(${v.deg}deg)` }}>
                <span className="absolute -left-[4.5px] -top-[45px] h-0 w-0 border-x-[4.5px] border-b-[8px] border-x-transparent border-b-[#FFA626]" />
              </span>
              <span className="absolute -left-1 -top-[59px] text-[10px] font-bold leading-[18px] text-[#F0578A]">N</span>
              <span className="absolute -left-1 top-[42px] text-[10px] font-bold leading-[18px] text-white">S</span>
              <span className="absolute -left-[74px] -top-[9px] text-[10px] font-bold leading-[18px] text-white">W</span>
              <span className="absolute left-[64px] -top-[9px] text-[10px] font-bold leading-[18px] text-white">E</span>
            </div>
            {chip("North", 515, 485, 0)}
            {chip("East", 660, 574, 1)}
            {chip("South", 514, 662, 2)}
            {chip("West", 374, 574, 3)}
            <div className="absolute bottom-5 left-1/2 z-20 -translate-x-1/2 rounded-full bg-black/55 px-4 py-2 text-xs font-medium text-white">{v.caption}</div>
          </>
        )}
      </div>
    </div>
  );
}
