"use client";

import { useState } from "react";
import { Modal } from "@/components/ui/Modal";
import { Fi, FiMask } from "@/components/ui/Fi";
import { ghostBtn, solidBtn } from "./AccountShell";
import { MI } from "./MatchIcon";

const MAXB = 5000;
const THUMB = 16.67;

/** 45 histogram bars (4.17 wide, 4 gap, tallest 54.94) shaped like a bell curve. */
const bars = Array.from({ length: 45 }, (_, i) => {
  const bell = Math.exp(-(((i - 22) / 10.5) ** 2));
  const noise = 0.86 + 0.14 * Math.sin(i * 2.1 + 0.6);
  return Math.round(Math.min(54.94, Math.max(4.17, 4.17 + 50.8 * bell * noise)) * 100) / 100;
});

const thumb =
  "pointer-events-none absolute left-0 top-[67.91px] h-[16.67px] w-full appearance-none bg-transparent outline-none " +
  "[&::-webkit-slider-thumb]:pointer-events-auto [&::-webkit-slider-thumb]:h-[16.67px] [&::-webkit-slider-thumb]:w-[16.67px] [&::-webkit-slider-thumb]:cursor-pointer [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:border-[2.5px] [&::-webkit-slider-thumb]:border-white [&::-webkit-slider-thumb]:bg-[#10D1FC] [&::-webkit-slider-thumb]:shadow-[0_1px_3px_rgba(15,23,41,.25)] " +
  "[&::-moz-range-thumb]:pointer-events-auto [&::-moz-range-thumb]:h-[16.67px] [&::-moz-range-thumb]:w-[16.67px] [&::-moz-range-thumb]:cursor-pointer [&::-moz-range-thumb]:rounded-full [&::-moz-range-thumb]:border-[2.5px] [&::-moz-range-thumb]:border-white [&::-moz-range-thumb]:bg-[#10D1FC]";

function Switch({ on, set, label }: { on: boolean; set: (v: boolean) => void; label: string }) {
  return (
    <button type="button" role="switch" aria-checked={on} aria-label={label} onClick={() => set(!on)} className={`relative h-6 w-10 shrink-0 rounded-full transition-colors ${on ? "bg-[#10D1FC]" : "bg-[#CBD5E1]"}`}>
      <span className={`absolute top-0.5 h-5 w-5 rounded-full bg-white shadow-[0_1px_3px_rgba(15,23,41,.25)] transition-all ${on ? "left-5" : "left-0.5"}`} />
    </button>
  );
}

function Stepper({ label, v, set }: { label: string; v: number; set: (n: number) => void }) {
  return (
    <div className="flex items-center justify-between">
      <span className="text-xs leading-[18px] text-[#1E293B]">{label}</span>
      <span className="flex h-9 w-[100px] items-center justify-between rounded-full border border-[#E2E8F0] px-1.5">
        <button aria-label="less" onClick={() => set(Math.max(0, v - 1))} className="grid h-6 w-6 place-items-center rounded-full bg-[#F1F5F9] transition hover:bg-[#E2E8F0]"><FiMask name="minus" size={12} color="#475569" /></button>
        <span className="text-sm font-medium leading-5 text-[#0F172A]">{v}</span>
        <button aria-label="more" onClick={() => set(v + 1)} className="grid h-6 w-6 place-items-center rounded-full bg-[#F1F5F9] transition hover:bg-[#E2E8F0]"><FiMask name="plus" size={12} color="#475569" /></button>
      </span>
    </div>
  );
}

const label = "text-xs font-bold leading-[18px] text-[#475569]";

/** Profile 2.3 · Edit alert filters (820 x 700, radius/card, Booking/Popover shadow) */
export function AlertFiltersModal({ onClose, onSave }: { onClose: () => void; onSave: () => void }) {
  const [min, setMin] = useState(20);
  const [max, setMax] = useState(3000);
  const [bed, setBed] = useState(3);
  const [bath, setBath] = useState(2);
  const [brokers, setBrokers] = useState(true);
  const [priv, setPriv] = useState(true);
  const [types, setTypes] = useState<string[]>(["Apartment"]);
  const [fmin, setFmin] = useState(0);
  const [fmax, setFmax] = useState(12);
  const reset = () => { setMin(20); setMax(3000); setBed(3); setBath(2); setBrokers(true); setPriv(true); setTypes(["Apartment"]); setFmin(0); setFmax(12); };
  const lo = Math.min(min, max), hi = Math.max(min, max);
  /** native range thumbs are inset by half a thumb at the ends, mirror that for the fill */
  const pos = (v: number) => `calc(${(v / MAXB) * 100}% + ${(0.5 - v / MAXB) * THUMB}px)`;

  const sec = (t: string) => (
    <div className="flex items-center justify-between text-sm font-medium leading-5 text-[#1E293B]">{t} <FiMask name="chevronUp" size={16} color="#475569" /></div>
  );
  const money = (v: number, set: (n: number) => void) => (
    <div className="flex h-[45px] w-full overflow-hidden rounded-xl border border-[#E2E8F0] bg-white">
      <span className="grid w-[38px] shrink-0 place-items-center bg-[#F1F5F9] text-sm leading-5 text-[#475569]">$</span>
      <input value={v} onChange={(e) => set(Number(e.target.value.replace(/\D/g, "")) || 0)} className="h-full w-full min-w-0 px-[15px] text-sm text-[#0F172A] outline-none" />
    </div>
  );

  return (
    <Modal onClose={onClose} className="flex h-[700px] w-[820px] flex-col rounded-lg !shadow-[0_2px_8px_rgba(0,0,0,.15)]">
      {/* header */}
      <div className="flex h-[120px] shrink-0 items-start gap-5 border-b border-[#E2E8F0] px-[26.67px] pt-[22px]">
        <div className="flex h-[53px] items-center gap-2.5">
          <MI n="sliders22.svg" s={22} />
          <span className="text-xl font-bold leading-7 text-[#0F172A]">Edit filters</span>
        </div>
        <button className="flex h-[52.86px] flex-1 items-center gap-[9.91px] rounded-[13.21px] border-[.83px] border-[#5DE8FF] bg-[#EBFEFF] px-[9.91px] text-left shadow-[0_.83px_1.65px_rgba(23,23,23,.05)]">
          <span className="grid h-[33px] w-[33px] place-items-center rounded-full border border-[#5DE8FF]/60 bg-[#CCFAFF]"><Fi name="homeBlue" size={16} /></span>
          <span className="flex-1 text-xs font-bold leading-[18px] text-[#334155]">For Sale</span>
          <FiMask name="chevronDown" size={18} color="#0F172A" />
        </button>
        <button aria-label="Close" onClick={onClose} className="grid h-10 w-10 place-items-center rounded-[14px] bg-[#EDF2FA] transition hover:bg-[#E2E8F0]"><FiMask name="x" size={16} color="#0F172A" /></button>
      </div>

      {/* body */}
      <div className="grid flex-1 grid-cols-2 gap-x-10 px-[26.67px] pt-[53px]">
        <div className="flex flex-col gap-10">
          <div className="flex flex-col gap-1.5">
            {sec("Budget range")}
            <div className="relative h-[85px]">
              <div className="absolute inset-x-0 top-[10.06px] flex h-[54.94px] items-end gap-1">
                {bars.map((h, i) => {
                  const val = (i / (bars.length - 1)) * MAXB;
                  const inside = val >= lo && val <= hi;
                  return <span key={i} className={`flex-1 rounded-[1.67px] ${inside ? "bg-[#10D1FC]" : "bg-[#BDF3FF]"}`} style={{ height: h }} />;
                })}
              </div>
              <div className="absolute inset-x-0 top-[75px] h-[2.5px] rounded-[1.67px] bg-[#BDF3FF]" />
              <div className="absolute top-[75px] h-[2.5px] rounded-[1.67px] bg-[#10D1FC]" style={{ left: pos(lo), right: `calc(100% - ${pos(hi)})` }} />
              <input type="range" min={0} max={MAXB} value={min} onChange={(e) => setMin(+e.target.value)} className={thumb} aria-label="Minimum" />
              <input type="range" min={0} max={MAXB} value={max} onChange={(e) => setMax(+e.target.value)} className={thumb} aria-label="Maximum" />
            </div>
            <div className="mt-2.5 grid grid-cols-2 gap-3">
              <div className="flex flex-col gap-2"><span className={label}>Minimum</span>{money(min, setMin)}</div>
              <div className="flex flex-col gap-2"><span className={label}>Maximum</span>{money(max, setMax)}</div>
            </div>
          </div>
          <div className="flex flex-col gap-4">
            {sec("Property layout")}
            <div className="flex flex-col gap-[18px]">
              <Stepper label="Bedrooms" v={bed} set={setBed} />
              <Stepper label="Bathrooms" v={bath} set={setBath} />
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-10">
          <div className="flex flex-col gap-4">
            <label className="flex items-center gap-3 text-xs leading-[18px] text-[#1E293B]"><Switch on={brokers} set={setBrokers} label="Brokers" /> Don&apos;t show listings by brokers</label>
            <label className="flex items-center gap-3 text-xs leading-[18px] text-[#1E293B]"><Switch on={priv} set={setPriv} label="Private" /> Show only private listings</label>
          </div>
          <div className="flex flex-col gap-3">
            {sec("Property type")}
            <div className="flex flex-wrap gap-x-2 gap-y-1.5">
              {["Apartment", "Duplex", "Penthouse", "Private house"].map((t) => {
                const on = types.includes(t);
                return (
                  <button key={t} onClick={() => setTypes((s) => (on ? s.filter((x) => x !== t) : [...s, t]))} className={`h-[38px] rounded-full border px-5 text-sm font-medium leading-5 transition ${on ? "border-[#01A3FE] bg-[#01A3FE] text-white" : "border-[#CBD5E1] bg-white text-[#0F172A] hover:bg-[#F8FAFC]"}`}>{t}</button>
                );
              })}
            </div>
          </div>
          <div className="flex flex-col gap-4">
            {sec("Floor level")}
            <div className="grid grid-cols-2 gap-3">
              {([["Min floor number", fmin, setFmin], ["Max floor number", fmax, setFmax]] as const).map(([l, v, set]) => (
                <div key={l} className="flex flex-col gap-2">
                  <span className={label}>{l}</span>
                  <div className="flex h-[49px] items-center rounded-xl border border-[#E2E8F0] bg-white px-3.5 text-sm text-[#0F172A]">
                    <input value={v} onChange={(e) => set(Number(e.target.value.replace(/\D/g, "")) || 0)} className="w-full min-w-0 outline-none" />
                    <span className="flex flex-col gap-0.5">
                      <button aria-label="up" onClick={() => set(v + 1)}><FiMask name="chevronUpSm" size={12} color="#475569" /></button>
                      <button aria-label="down" onClick={() => set(Math.max(0, v - 1))}><FiMask name="chevronDownSm" size={12} color="#475569" /></button>
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* footer */}
      <div className="flex h-[102px] shrink-0 items-center justify-between border-t border-[#E2E8F0] px-[26.67px]">
        <button onClick={reset} className={`${ghostBtn} h-12 !border-[#E2E8F0] px-7`}>Reset filters</button>
        <button onClick={onSave} className={`${solidBtn} h-[47px] px-[30px]`}>Save alert filters <MI n="arrow17.svg" s={17} /></button>
      </div>
    </Modal>
  );
}
