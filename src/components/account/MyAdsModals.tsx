"use client";

import { useState } from "react";
import { Modal } from "@/components/ui/Modal";
import { photoSrc } from "@/components/explore/ListingPhoto";
import { phases, units } from "@/lib/account-data";
import { IBank, IBuilding, ICheck, ICopy, ICrane, IChevDown, IFile, IKey, IMapPin, IPencil, IPlus, ITrash, IX, IClock } from "./AccIcons";
import { ghostBtn, solidBtn } from "./AccountShell";

const closeBtn = "grid h-9 w-9 place-items-center rounded-full bg-[#F1F5F9] text-[#0F172A] transition hover:bg-[#E2E8F0]";

/** Profile 4.5 / 4.10b · delete confirmation (520 wide) */
export function DeleteAdModal({ kind, onClose, onConfirm }: { kind: "listing" | "project"; onClose: () => void; onConfirm: () => void }) {
  const p = kind === "project";
  return (
    <Modal onClose={onClose} className="w-[520px] rounded-[20px] p-7">
      <span className="grid h-12 w-12 place-items-center rounded-full bg-[#FEE2E2] text-[#DC2626]"><ITrash size={22} /></span>
      <h2 className="mt-5 text-xl font-bold leading-7 text-[#0F172A]">{p ? "Delete this project?" : "Delete this listing?"}</h2>
      <p className="mt-3 text-xs leading-5 text-[#475569]">{p ? "This action cannot be undone. The project and its units will be removed from search, wishlists and your statistics." : "This action cannot be undone. The listing will be removed from search, wishlists and your statistics."}</p>
      <div className="mt-5 flex h-[119.6px] items-center gap-4 rounded-xl border-[.8px] border-[#E7E7E7] px-[14.8px]">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={photoSrc.green} alt="" className="h-[90px] w-[120px] rounded-lg object-cover" />
        <div className="flex flex-col gap-1">
          <span className="text-sm font-medium leading-5 text-[#0F172A]">{p ? "123 Yefet Street" : "346 Jacob Street"}</span>
          <span className="text-xs leading-[18px] text-[#475569]">{p ? "Tel Aviv, Israel" : "Neve Tzedek, Tel Aviv"}</span>
          <span className="text-xs leading-[18px] text-[#475569]">{p ? "From $850K · 3–4 rooms" : "$48 /month · 1 Room · 45 Sqm"}</span>
        </div>
      </div>
      <div className="mt-5 flex justify-end gap-3">
        <button onClick={onClose} className={`${ghostBtn} h-11 px-6`}>Cancel</button>
        <button onClick={onConfirm} className="inline-flex h-11 items-center rounded-full bg-[#DC2626] px-6 text-sm font-medium text-white transition hover:bg-[#B91C1C] active:scale-[.98]">{p ? "Delete project" : "Delete listing"}</button>
      </div>
    </Modal>
  );
}

function Plan({ k }: { k: number }) {
  return (
    <svg width="40" height="36" viewBox="0 0 40 36" fill="none" stroke="#0F172A" strokeWidth=".8" className="rounded bg-[#E6FBFF]" aria-hidden>
      <rect x="3" y="3" width="34" height="30" />
      <path d={["M3 16h16M19 3v30M19 20h18", "M3 12h20M23 3v30M23 22h14", "M3 18h34M14 3v15M26 18v15", "M3 10h14M17 3v30M17 22h20", "M3 14h22M25 3v30M25 18h12M12 14v19", "M3 20h18M21 3v30M21 12h16"][k % 6]} />
    </svg>
  );
}

const stTone: Record<string, string> = { Available: "bg-[#DCFCE7] text-[#16A34A]", Reserved: "bg-[#FFEDD5] text-[#C2410C]", Sold: "bg-[#E2E8F0] text-[#475569]" };

function Summary() {
  return (
    <div className="flex gap-2 px-7 pb-3">
      <span className="rounded-full bg-[#DCFCE7] px-3 py-1 text-xs font-medium text-[#16A34A]">62% sold</span>
      <span className="rounded-full bg-[#FFEDD5] px-3 py-1 text-xs font-medium text-[#C2410C]">20% reserved</span>
      <span className="rounded-full bg-[#E0F2FE] px-3 py-1 text-xs font-medium text-[#0284D6]">18% available</span>
    </div>
  );
}

/** Profile 4.12 / 5.7 · Units management (860 wide) */
export function UnitsModal({ empty, onClose }: { empty?: boolean; onClose: () => void }) {
  const [rows, setRows] = useState(empty ? [] : units);
  return (
    <Modal onClose={onClose} className="w-[860px] rounded-[20px]">
      <div className="flex items-start justify-between px-7 pb-[14px] pt-[14px]">
        <div className="flex flex-col">
          <h2 className="text-[22px] font-semibold leading-7 text-[#0F172A]">Units management</h2>
          <p className="text-[13px] font-medium leading-4 text-[#63748B]">{rows.length ? "Project · 123 Yefet Street · change price, availability or edit each unit" : "Project · 123 Yefet Street · no units added yet"}</p>
        </div>
        <button aria-label="Close" onClick={onClose} className={`${closeBtn} mt-1`}><IX size={16} strokeWidth={2.2} /></button>
      </div>
      {rows.length > 0 && <Summary />}
      <div className="flex items-center gap-2 px-7 pb-[14px]">
        <button className="inline-flex h-12 items-center gap-2 rounded-xl bg-[#01A3FE] px-5 text-sm font-bold leading-none text-white transition hover:bg-[#0284D6] active:scale-[.98]"><IPlus size={14} strokeWidth={2.2} /> Add Unit</button>
        <button className="inline-flex h-12 items-center rounded-xl border border-[#E2E8F0] bg-white px-5 text-sm font-bold leading-none text-[#1E293B] transition hover:bg-[#F8FAFC]">Upload CSV</button>
        <button aria-label="Help" className="grid h-10 w-10 place-items-center rounded-full border border-[#E2E8F0] bg-white text-sm font-bold leading-none text-[#475569] hover:bg-[#F8FAFC]">?</button>
        <button className="inline-flex h-12 items-center rounded-xl border border-[#E2E8F0] bg-white px-5 text-sm font-bold leading-none text-[#1E293B] transition hover:bg-[#F8FAFC]">Download Template</button>
      </div>
      <div className="mx-7 flex flex-col gap-[14px] rounded-2xl border border-[#E2E8F0] bg-white p-6">
        <div className="flex items-center justify-between">
          <span className="flex items-center gap-2 text-[17px] font-bold leading-none text-[#0F172A]">Added units <span className="grid h-[19px] min-w-[25px] place-items-center rounded-full bg-[#EBFEFF] px-2 text-xs font-bold leading-none text-[#01A3FE]">{rows.length}</span></span>
          {rows.length > 0 && <button className="inline-flex h-8 items-center gap-1.5 rounded-full border border-[#01A3FE] px-3.5 text-xs font-medium text-[#0284D6] hover:bg-[#E6FBFF]"><IPencil size={12} /> Edit all units</button>}
        </div>
        {rows.length === 0 ? (
          <div className="flex h-[109px] flex-col items-center justify-center gap-1.5 text-center">
            <div className="text-[17px] font-bold leading-none text-[#0F172A]">No units yet</div>
            <p className="text-[11px] leading-none text-[#475569]">Add a unit or upload a CSV file to start managing your inventory.</p>
          </div>
        ) : (
          <div className="mt-3">
            <div className="grid grid-cols-[1.7fr_.6fr_.7fr_.8fr_.8fr_.8fr_.5fr_1.1fr_1fr_1.3fr] px-3 pb-2 text-[10px] font-bold uppercase tracking-wide text-[#475569]">
              {["Unit", "Floor", "Rooms", "Size", "Balcony", "Parking", "Air", "Price", "Status", "Actions"].map((h) => <span key={h}>{h}</span>)}
            </div>
            <div className="flex flex-col gap-1.5">
              {rows.map((u, i) => (
                <div key={u.id} className="grid h-[52px] grid-cols-[1.7fr_.6fr_.7fr_.8fr_.8fr_.8fr_.5fr_1.1fr_1fr_1.3fr] items-center rounded-lg border-[.8px] border-[#E7E7E7] px-3 text-xs text-[#0F172A]">
                  <span className="flex items-center gap-2"><Plan k={i} /><span className="flex flex-col"><b className="text-xs font-bold leading-4">{u.id}</b><span className="text-[10px] leading-3 text-[#475569]">{u.kind}</span></span></span>
                  <span>{u.floor}</span><span>{u.rooms}</span><span>{u.size}</span>
                  <span>{u.balcony ? <span className="grid h-5 w-5 place-items-center rounded-full bg-[#DCFCE7] text-[#16A34A]"><ICheck size={11} strokeWidth={2.6} /></span> : <span className="grid h-5 w-5 place-items-center rounded-full bg-[#E2E8F0] text-[#475569]">–</span>}</span>
                  <span>{u.parking ? <span className="grid h-5 w-5 place-items-center rounded-full bg-[#DCFCE7] text-[#16A34A]"><ICheck size={11} strokeWidth={2.6} /></span> : <span className="grid h-5 w-5 place-items-center rounded-full bg-[#E2E8F0] text-[#475569]">–</span>}</span>
                  <span><b className="grid h-5 w-5 place-items-center rounded-full bg-[#E0F2FE] text-[10px] text-[#0284D6]">{u.air}</b></span>
                  <span className="font-medium">{u.price}</span>
                  <span><span className={`rounded-full px-2 py-[2px] text-[10px] font-bold ${stTone[u.status]}`}>{u.status}</span></span>
                  <span className="flex gap-1.5">
                    <button aria-label="Edit" className="grid h-6 w-6 place-items-center rounded-md bg-[#E6FBFF] text-[#0284D6] hover:bg-[#CCFAFF]"><IPencil size={12} /></button>
                    <button aria-label="Duplicate" className="grid h-6 w-6 place-items-center rounded-md bg-[#F1F5F9] text-[#475569] hover:bg-[#E2E8F0]"><ICopy size={12} /></button>
                    <button aria-label="Delete" onClick={() => setRows((r) => r.filter((x) => x.id !== u.id))} className="grid h-6 w-6 place-items-center rounded-md bg-[#FEE2E2] text-[#DC2626] hover:bg-[#FECACA]"><ITrash size={12} /></button>
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
      <div className="mt-[14px] flex h-[60px] items-center justify-between border-t border-[#E5EBF2] px-7">
        <span className="text-[13px] font-medium leading-none text-[#63748B]">{rows.length ? "Changes apply to all buyers immediately" : "Units appear here once added"}</span>
        <div className="flex gap-3">
          <button onClick={onClose} className="inline-flex h-11 items-center rounded-full border border-[#E2E8F0] bg-white px-[22px] text-sm font-semibold leading-none text-[#0F172A] transition hover:bg-[#F8FAFC]">Cancel</button>
          <button onClick={onClose} className="inline-flex h-[42px] items-center rounded-full bg-[#01A3FE] px-6 text-sm font-semibold leading-none text-white transition hover:bg-[#0284D6] active:scale-[.98]">{rows.length ? "Save changes" : "Add units"}</button>
        </div>
      </div>
    </Modal>
  );
}

const phaseIcon = { pin: IMapPin, file: IFile, bank: IBank, crane: ICrane, building: IBuilding, key: IKey } as const;

/** Profile 4.14 · Update project popup (860 wide) */
export function UpdateProjectModal({ stage, onClose }: { stage: string; onClose: () => void }) {
  const [on, setOn] = useState<Record<string, boolean>>(() => Object.fromEntries(phases.map((p) => [p.id, p.on])));
  const [year, setYear] = useState("2036");
  const done = Object.values(on).filter(Boolean).length + 1;
  const pct = Math.round((done / (phases.length + 1)) * 100);
  const [prices, setPrices] = useState<Record<string, string>>({ "A-101": "$850,000", "A-204": "$890,000", "B-302": "$1,120,000" });
  const mini = [
    { id: "A-101", layout: "3 rooms · 78 sqm", av: "Available", c: "#01A3FE" },
    { id: "A-204", layout: "3 rooms · 82 sqm", av: "Reserved", c: "#F97316" },
    { id: "B-302", layout: "4 rooms · 104 sqm", av: "Sold", c: "#16A34A" },
  ];
  return (
    <Modal onClose={onClose} className="w-[860px] rounded-3xl">
      <div className="flex items-start justify-between px-7 pb-2 pt-3.5">
        <div className="flex flex-col gap-1">
          <h2 className="text-xl font-bold leading-7 text-[#0F172A]">Update project</h2>
          <p className="text-xs leading-4 text-[#475569]">Project · 123 Yefet Street · stage changed — update the phases and the units</p>
        </div>
        <button aria-label="Close" onClick={onClose} className={`${closeBtn} mt-1`}><IX size={16} strokeWidth={2.2} /></button>
      </div>
      <div className="px-7 pb-4">
        <div className="pt-3 text-sm font-bold leading-5 text-[#0F172A]">Project phases</div>
        <div className="mt-3 flex flex-col gap-1.5">
          <span className="text-xs font-bold leading-4 text-[#0F172A]">Select project stage <span className="text-[#DC2626]">*</span></span>
          <div className="flex h-[52px] items-center justify-between rounded-xl border border-[#E2E8F0] bg-white px-4 text-sm text-[#94A3B8]">{stage} <IChevDown size={16} className="text-[#0F172A]" /></div>
        </div>
        <div className="mt-5 flex flex-col gap-3">
          {phases.map((p) => {
            const Ic = phaseIcon[p.icon as keyof typeof phaseIcon];
            const v = on[p.id];
            return (
              <div key={p.id} className="flex items-center gap-3">
                <button aria-label={p.title} onClick={() => setOn((s) => ({ ...s, [p.id]: !s[p.id] }))} className={`grid h-8 w-8 shrink-0 place-items-center rounded-full border-2 ${v ? "border-[#01A3FE] bg-[#01A3FE] text-white" : "border-[#CBD5E1] bg-white"}`}>{v && <ICheck size={14} strokeWidth={2.8} />}</button>
                <div className={`flex h-[72px] flex-1 items-center gap-3 rounded-xl border px-3.5 ${v ? "border-[#7DD3FC] bg-[#E6FBFF]" : "border-[#E7E7E7] bg-[#F8FAFC] opacity-70"}`}>
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-[#F1F5F9] text-[#475569]"><Ic size={18} /></span>
                  <span className="flex flex-col">
                    <span className="text-xs font-bold leading-[18px] text-[#0F172A]">{p.title}</span>
                    <span className="text-[11px] leading-4 text-[#475569]">{p.sub}</span>
                  </span>
                </div>
              </div>
            );
          })}
          <div className="flex items-center gap-3">
            <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full border-2 border-[#01A3FE] bg-[#01A3FE] text-white"><ICheck size={14} strokeWidth={2.8} /></span>
            <div className="flex h-[102px] flex-1 items-start justify-between rounded-xl border border-[#7DD3FC] bg-[#E6FBFF] p-3.5">
              <span className="flex items-center gap-3">
                <span className="grid h-10 w-10 place-items-center rounded-lg bg-[#F1F5F9] text-[#475569]"><IClock size={18} /></span>
                <span className="flex flex-col"><span className="text-xs font-bold leading-[18px] text-[#0F172A]">Estimate completion date</span><span className="text-[11px] leading-4 text-[#475569]">Project completion and unit handover</span></span>
              </span>
              <span className="flex w-[180px] flex-col gap-1">
                <span className="text-[11px] font-bold leading-4 text-[#0F172A]">Estimated Year of Completion <span className="text-[#DC2626]">*</span></span>
                <span className="relative flex h-10 items-center rounded-lg border border-[#E2E8F0] bg-white">
                  <select value={year} onChange={(e) => setYear(e.target.value)} className="h-full w-full cursor-pointer appearance-none bg-transparent px-3 text-sm outline-none">{["2030", "2032", "2034", "2036", "2038"].map((y) => <option key={y}>{y}</option>)}</select>
                  <IChevDown size={14} className="pointer-events-none absolute right-3" />
                </span>
              </span>
            </div>
          </div>
        </div>
        <div className="mt-4 h-2 w-full overflow-hidden rounded-full bg-[#CCFAFF]"><div className="h-full rounded-full bg-[#01A3FE] transition-all" style={{ width: `${pct}%` }} /></div>

        <div className="mt-5 flex items-center justify-between">
          <span className="text-sm font-bold leading-5 text-[#0F172A]">Unit inventory</span>
          <span className="flex gap-2">
            <button className={`${ghostBtn} h-[38px] rounded-lg px-4 text-xs`}>Upload CSV</button>
            <button className={`${solidBtn} h-[38px] rounded-lg px-4 text-xs`}>Add Unit</button>
          </span>
        </div>
        <Summary />
        <div className="rounded-lg border-[.8px] border-[#E7E7E7]">
          <div className="grid grid-cols-[1fr_1.3fr_1.7fr_1.4fr_1fr] px-3 py-2 text-[10px] font-bold uppercase tracking-wide text-[#475569]">{["Unit", "Layout", "Price", "Availability", ""].map((h, i) => <span key={i}>{h}</span>)}</div>
          {mini.map((u) => (
            <div key={u.id} className="grid h-[60px] grid-cols-[1fr_1.3fr_1.7fr_1.4fr_1fr] items-center border-t-[.8px] border-[#E7E7E7] px-3 text-xs text-[#0F172A]">
              <b>{u.id}</b><span className="text-[#475569]">{u.layout}</span>
              <input value={prices[u.id]} onChange={(e) => setPrices((s) => ({ ...s, [u.id]: e.target.value }))} className="h-9 w-[130px] rounded-lg border border-[#E2E8F0] px-3 text-xs outline-none focus:border-[#01A3FE]" />
              <span className="flex items-center gap-2"><span className="h-2 w-2 rounded-full" style={{ background: u.c }} />{u.av}</span>
              <button className="h-8 w-fit rounded-full border border-[#CBD5E1] px-4 text-xs font-medium hover:bg-[#F8FAFC]">Edit</button>
            </div>
          ))}
        </div>
      </div>
      <div className="flex h-[60px] items-center justify-between border-t-[.8px] border-[#E7E7E7] px-7">
        <span className="text-xs text-[#475569]">Changes apply to all buyers immediately</span>
        <div className="flex gap-3">
          <button onClick={onClose} className={`${ghostBtn} h-11 px-6`}>Cancel</button>
          <button onClick={onClose} className={`${solidBtn} h-[42px] px-6`}>Save changes</button>
        </div>
      </div>
    </Modal>
  );
}
