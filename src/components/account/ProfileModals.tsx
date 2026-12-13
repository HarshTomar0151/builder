"use client";

import { useState } from "react";
import { Modal } from "@/components/ui/Modal";
import { neighbourhoods, weekDays } from "@/lib/account-data";
import { IChevDown, IX } from "./AccIcons";
import { FCheck } from "./FigmaIcons";
import { ghostBtn, solidBtn } from "./AccountShell";

export function ModalHead({ title, sub, onClose }: { title: string; sub: string; onClose: () => void }) {
  return (
    <div className="flex items-start justify-between">
      <div className="flex flex-col gap-1">
        <h2 className="text-xl font-bold leading-7 text-[#0F172A]">{title}</h2>
        <p className="text-xs leading-[18px] text-[#475569]">{sub}</p>
      </div>
      <button aria-label="Close" onClick={onClose} className="grid h-9 w-9 place-items-center rounded-full bg-[#F1F5F9] text-[#0F172A] transition hover:bg-[#E2E8F0]">
        <IX size={16} strokeWidth={2.2} />
      </button>
    </div>
  );
}

/** Figma Booking/Popover shadow: 0 2 8 rgba(0,0,0,.15) */
const panel = "flex flex-col gap-[22px] rounded-lg p-7 !shadow-[0_2px_8px_rgba(0,0,0,.15)]";
const cancelBtn = `${ghostBtn} h-[46px] border-[#E2E8F0] px-6 leading-5`;
const saveBtn = `${solidBtn} h-[46px] px-6 leading-5`;

/** 1.7 Area of work (600 x 400): padding 28, gap 22, radius/card */
export function AreaModal({ initial, onClose, onSave }: { initial: string[]; onClose: () => void; onSave: (v: string[]) => void }) {
  const [sel, setSel] = useState<string[]>(initial);
  const toggle = (n: string) => setSel((s) => (s.includes(n) ? s.filter((x) => x !== n) : [...s, n]));
  return (
    <Modal onClose={onClose} className={`w-[600px] ${panel}`}>
      <ModalHead title="Area of work" sub="Choose where you operate and which neighbourhoods you cover." onClose={onClose} />
      <div className="flex flex-col gap-2">
        <label className="text-xs font-bold leading-[18px] text-[#0F172A]">City</label>
        <button type="button" className="flex h-[50px] w-full items-center justify-between rounded-xl border border-[#E2E8F0] bg-white px-4 text-sm font-medium leading-5 text-[#0F172A]">
          Tel Aviv-Yafo <IChevDown size={20} />
        </button>
      </div>
      <div className="flex flex-col gap-2">
        <label className="text-xs font-bold leading-[18px] text-[#0F172A]">Neighbourhoods you cover</label>
        <div className="flex flex-wrap gap-2">
          {neighbourhoods.map((n) => {
            const on = sel.includes(n);
            return (
              <button
                key={n}
                type="button"
                onClick={() => toggle(n)}
                className={`inline-flex h-9 items-center gap-1.5 rounded-full border px-[14px] transition ${on ? "border-[#01A3FE] bg-[#CCFAFF] text-xs font-bold leading-[18px] text-[#0284D6]" : "border-[#E2E8F0] bg-white text-sm leading-5 text-[#0F172A] hover:bg-[#F8FAFC]"}`}
              >
                {on && <FCheck size={16} className="text-[#475569]" />} {n}
              </button>
            );
          })}
        </div>
      </div>
      <div className="flex justify-end gap-3">
        <button onClick={onClose} className={cancelBtn}>Cancel</button>
        <button onClick={() => onSave(sel)} className={saveBtn}>Save</button>
      </div>
    </Modal>
  );
}

const times = ["06:00 AM", "07:00 AM", "08:00 AM", "09:00 AM", "10:00 AM", "11:00 AM", "12:00 PM", "01:00 PM", "02:00 PM", "03:00 PM", "04:00 PM", "05:00 PM", "06:00 PM", "07:00 PM", "08:00 PM", "09:00 PM"];

export interface DayHours { on: boolean; from: string; to: string }
export const defaultHours: DayHours[] = weekDays.map((_, i) => ({ on: i < 5, from: "09:00 AM", to: "06:00 PM" }));

/** Figma "Time": Hug 105 x 36, radius 10, border 1px, padding 8/12, gap 8, text 12/18 */
function TimeSelect({ v, onChange }: { v: string; onChange: (v: string) => void }) {
  return (
    <span className="relative inline-flex h-9 w-[105px] shrink-0 items-center rounded-[10px] border border-[#E2E8F0] bg-white">
      <select value={v} onChange={(e) => onChange(e.target.value)} className="h-full w-full cursor-pointer appearance-none bg-transparent pl-2 pr-7 text-xs leading-[18px] text-[#0F172A] outline-none">
        {times.map((t) => <option key={t}>{t}</option>)}
      </select>
      <IChevDown size={16} className="pointer-events-none absolute right-3 text-[#0F172A]" />
    </span>
  );
}

/** 40 x 24 switch: on = bg/brand, off = #CBD5E1 */
function Switch({ on, label, onChange }: { on: boolean; label: string; onChange: () => void }) {
  return (
    <button type="button" role="switch" aria-checked={on} aria-label={label} onClick={onChange} className={`relative h-6 w-10 shrink-0 rounded-full transition-colors ${on ? "bg-[#01A3FE]" : "bg-[#CBD5E1]"}`}>
      <span className={`absolute top-0.5 h-5 w-5 rounded-full bg-white shadow transition-all ${on ? "left-[18px]" : "left-0.5"}`} />
    </button>
  );
}

/** 1.8 Working hours (640 x 612): rows Fill 584, enabled 56 high (bg/subtle), closed 44 high (border), radius 12, padding 10/16, gap 14 */
export function HoursModal({ initial, onClose, onSave }: { initial: DayHours[]; onClose: () => void; onSave: (v: DayHours[]) => void }) {
  const [days, setDays] = useState(initial);
  const patch = (i: number, p: Partial<DayHours>) => setDays((d) => d.map((x, k) => (k === i ? { ...x, ...p } : x)));
  return (
    <Modal onClose={onClose} className={`w-[640px] ${panel}`}>
      <ModalHead title="Working Hours" sub="Let your clients know when you are available to connect." onClose={onClose} />
      <div className="flex flex-col gap-2">
        {weekDays.map((d, i) => {
          const x = days[i];
          return x.on ? (
            <div key={d} className="flex h-14 items-center gap-[14px] rounded-xl bg-[#F1F5F9] px-4">
              <Switch on label={d} onChange={() => patch(i, { on: false })} />
              <span className="w-[110px] text-sm font-medium leading-5 text-[#0F172A]">{d}</span>
              <div className="ml-auto flex items-center gap-[14px]">
                <TimeSelect v={x.from} onChange={(v) => patch(i, { from: v })} />
                <span className="text-xs leading-[18px] text-[#475569]">to</span>
                <TimeSelect v={x.to} onChange={(v) => patch(i, { to: v })} />
              </div>
            </div>
          ) : (
            <div key={d} className="flex h-11 items-center gap-[14px] rounded-xl border border-[#E2E8F0] bg-white px-4">
              <Switch on={false} label={d} onChange={() => patch(i, { on: true })} />
              <span className="w-[110px] text-sm font-medium leading-5 text-[#94A3B8]">{d}</span>
              <span className="ml-auto text-xs leading-[18px] text-[#94A3B8]">Closed</span>
            </div>
          );
        })}
      </div>
      <div className="flex justify-end gap-3">
        <button onClick={onClose} className={cancelBtn}>Cancel</button>
        <button onClick={() => onSave(days)} className={saveBtn}>Save</button>
      </div>
    </Modal>
  );
}
