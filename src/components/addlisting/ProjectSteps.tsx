"use client";
/* eslint-disable @next/next/no-img-element */

import { useRef, useState } from "react";
import { developers, projCity, projFeatures, stages, timeline, dirs, type Dir, type Unit } from "@/lib/addlisting-data";
import { AI, Dd, Fm, Hero, L, Select, cx } from "./ui";
import { useClickOutside } from "@/components/ui/useClickOutside";
import { toggle, useWiz } from "./state";
import { Mini, MiniNum, Row, Tile, featIcon, nums } from "./StepsB";
import { UnitModal } from "./Modals";

/* ---------------------------------------------------------------- 3.2 Developer & project */
const listCls = "relative z-20 mt-2 flex flex-col gap-2 rounded-xl border border-[#E2E8F0] bg-white p-2 shadow-[0_8px_24px_rgba(15,23,41,.08)]";
const rowBase = "flex h-16 items-center gap-3 rounded-xl px-4 py-3 text-left transition";
const Radio = ({ on }: { on: boolean }) => (
  <span className={cx("grid h-5 w-5 shrink-0 place-items-center rounded-full border-2", on ? "border-[#01A3FE] bg-[#01A3FE]" : "border-[#CBD5E1] bg-white")}>{on && <span className="h-1.5 w-1.5 rounded-full bg-white" />}</span>
);
export function DeveloperStep() {
  const { s, set, q } = useWiz();
  const [open, setOpen] = useState(q.get("menu") === "dev");
  const [popen, setPopen] = useState(q.get("menu") === "proj");
  const [term, setTerm] = useState("");
  const ref = useRef<HTMLDivElement>(null);
  const pref = useRef<HTMLDivElement>(null);
  useClickOutside(ref, () => setOpen(false), open);
  useClickOutside(pref, () => setPopen(false), popen);
  const dev = developers.find((d) => d.name === s.dev);
  const list = developers.filter((d) => `${d.name} ${d.cid}`.toLowerCase().includes(term.toLowerCase()));
  const field = "flex h-[52px] items-center gap-2.5 rounded-xl border border-[#CBD5E1] bg-white px-4 transition focus-within:border-[#01A3FE] focus-within:shadow-[0_0_0_1px_#01A3FE,0_0_0_4px_rgba(1,163,254,.22)]";
  return (
    <>
      <Hero icon={<AI n="home" s={26} c="#01A3FE" />} title="Developer & project" sub="Choose the developer, then the project you are uploading" step={2} />
      <div className="flex flex-col gap-2" ref={ref}>
        <L req>Developer</L>
        <div className="relative">
          <div className={field}>
            {dev && !open ? (
              <button type="button" onClick={() => setOpen(true)} className="flex min-w-0 flex-1 items-center gap-2 text-left text-[15px] text-[#0F172A]"><span className="font-semibold">{dev.name}</span><span className="text-[#64748B]">· Company ID {dev.cid}</span></button>
            ) : (
              <input
                value={open ? term : s.dev}
                onFocus={() => setOpen(true)}
                onChange={(e) => { setTerm(e.target.value); setOpen(true); }}
                placeholder="Search developer by name or company ID"
                className="min-w-0 flex-1 bg-transparent text-[15px] text-[#0F172A] outline-none placeholder:text-[#64748B]"
              />
            )}
            <button type="button" aria-label="Toggle developers" onClick={() => setOpen((o) => !o)}><Fm name="chevronDown" s={16} c="#475569" className={open ? "rotate-180" : ""} /></button>
          </div>
          {open && (
            <div className={listCls}>
              {list.length === 0 && <div className="px-3 py-4 text-sm text-[#64748B]">No developer matches “{term}”.</div>}
              {list.map((d) => {
                const on = d.name === s.dev;
                return (
                  <button key={d.cid} type="button" onClick={() => { set({ dev: d.name, proj: "" }); setOpen(false); setTerm(""); }} className={cx(rowBase, "border-[1.5px]", on ? "border-[#01A3FE] bg-[#EBFEFF]" : "border-transparent hover:bg-[#F8FAFC]")}>
                    <span className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-[#EBFEFF] text-sm font-bold text-[#0284D6]">{d.ini}</span>
                    <span className="flex-1"><span className="block text-sm font-semibold leading-5 text-[#1E293B]">{d.name}</span><span className="block text-xs leading-[18px] text-[#64748B]">Company ID {d.cid}</span></span>
                    <Radio on={on} />
                  </button>
                );
              })}
            </div>
          )}
        </div>
      </div>
      <div className="flex flex-col gap-2" ref={pref}>
        <L req>Project</L>
        <div className="relative">
          <button
            type="button"
            disabled={!dev}
            onClick={() => setPopen((o) => !o)}
            className={cx("flex h-[52px] w-full items-center justify-between gap-2.5 rounded-xl border px-4 text-left text-[15px] transition", dev ? "border-[#CBD5E1] bg-white focus:border-[#01A3FE]" : "border-[#CBD5E1] bg-[#E2E8F0]")}
          >
            <span className={s.proj ? "text-[#0F172A]" : "text-[#64748B]"}>{s.proj || (dev ? `Select a project of ${dev.name}` : "Select the developer first")}</span>
            <Fm name="chevronDown" s={16} c="#475569" className={popen ? "rotate-180" : ""} />
          </button>
          {popen && dev && (
            <div className={listCls}>
              {dev.projects.map((n) => {
                const on = n === s.proj;
                return (
                  <button key={n} type="button" onClick={() => { set({ proj: n }); setPopen(false); }} className={cx(rowBase, "border-[1.5px]", on ? "border-[#01A3FE] bg-[#EBFEFF]" : "border-transparent hover:bg-[#F8FAFC]")}>
                    <img src="/figma/addlisting/dev-logo.svg" alt="" width={40} height={40} className="shrink-0" />
                    <span className="flex-1"><span className="block text-sm font-semibold leading-5 text-[#1E293B]">{n}</span><span className="block text-xs leading-[18px] text-[#64748B]">{projCity[n] ?? "Israel"}</span></span>
                    <Radio on={on} />
                  </button>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </>
  );
}

/* ---------------------------------------------------------------- 3.7 Project details */
export function ProjectDetailsStep() {
  const { s, set } = useWiz();
  return (
    <>
      <Hero icon={<AI n="building" s={26} c="#01A3FE" />} title="Tell us about the project" sub="Help buyers understand your development" step={7} />
      <div className="flex flex-col gap-2.5">
        <L>Buildings and units</L>
        <div className="flex flex-col gap-2">
          <Row label="Number of buildings" req h={58}><Mini value={s.buildings} onChange={(v) => set({ buildings: v })} options={nums(20)} w={96} h={36} /></Row>
          <Row label="Total floors" hint="optional" h={58}><Mini value={s.pfloors} onChange={(v) => set({ pfloors: v })} options={nums(60)} w={96} h={36} /></Row>
          <Row label="Total units" req h={58}><MiniNum value={s.punits} onChange={(v) => set({ punits: v })} suffix="units" w={96} h={36} /></Row>
          <Row label="Rooms range (from – to)" hint="optional" h={58}>
            <span className="flex items-center gap-2">
              <Mini value={s.from} onChange={(v) => set({ from: v })} options={nums(8).map((n) => `From ${n} rooms`)} placeholder="From 2 rooms" w={140} h={36} />
              <Fm name="arrowRight" s={14} c="#475569" />
              <Mini value={s.to} onChange={(v) => set({ to: v })} options={nums(10).map((n) => `To ${n} rooms`)} placeholder="To 6 rooms" w={140} h={36} />
            </span>
          </Row>
          <Row label="Elevators count" hint="optional" h={58}><Mini value={s.pelev} onChange={(v) => set({ pelev: v })} options={nums(10, 0)} w={96} h={36} /></Row>
        </div>
      </div>
      <div className="flex flex-col gap-2.5">
        <L hint="optional">Features</L>
        <div className="grid grid-cols-2 gap-2">{projFeatures.map((t) => <Tile key={t} h={100} on={s.pfeat.includes(t)} label={t} icon={featIcon[t]} onClick={() => set({ pfeat: toggle(s.pfeat, t) })} />)}</div>
      </div>
    </>
  );
}

/* ---------------------------------------------------------------- 3.8 Timeline */
export function TimelineStep() {
  const { s, set } = useWiz();
  const staged = !!s.stage;
  const pick = (v: string) => {
    const t = [false, false, false, false, false, false, false, false, true];
    if (v === "Occupancy") t.fill(true);
    else { t[0] = t[1] = t[2] = true; }
    set({ stage: v, tsteps: t, year: v === "Occupancy" ? "Now" : "2036" });
  };
  const flip = (i: number) => set({ tsteps: s.tsteps.map((x, j) => (j === i ? !x : x)) });
  const pct = Math.round((s.tsteps.filter(Boolean).length / s.tsteps.length) * 100);
  const years = ["Now", ...Array.from({ length: 15 }, (_, i) => String(2026 + i))];
  return (
    <>
      {staged ? (
        <Hero icon={<AI n="building" s={26} c="#01A3FE" />} title="Mark the steps you have reached" sub="Track your project’s progress through each development phase" step={8} />
      ) : (
        <Hero icon={<AI n="building" s={26} c="#01A3FE" />} title="Project stage" sub="Where is your project in its lifecycle right now?" step={8} />
      )}
      <div className="flex flex-col gap-2 rounded-xl border-[1.5px] border-[#01A3FE] bg-[#EBFEFF] p-3">
        <span className="text-[13px] font-bold leading-4 text-[#0F172A]">Select project stage <span className="text-[#EF4444]">*</span></span>
        <Select value={s.stage} onChange={pick} options={stages} placeholder="Select a stage (Planning, Marketing, Occupancy)" ph="#64748B" />
      </div>
      {staged && (
        <div className="flex flex-col gap-2">
          {timeline.map((t, i) => {
            const on = s.tsteps[i];
            const locked = i === 7 && s.stage !== "Occupancy";
            return (
              <div key={t.t} className="flex items-center gap-3">
                <button type="button" aria-label={`${on ? "Unmark" : "Mark"} ${t.t}`} disabled={locked} onClick={() => flip(i)} className={cx("grid h-8 w-8 shrink-0 place-items-center rounded-full transition", !on && "border-2 border-[#01A3FE] bg-white", locked && "opacity-60")}>{on && <img src="/figma/addlisting/phase-check.svg" alt="" width={32} height={32} />}</button>
                <button type="button" disabled={locked} onClick={() => flip(i)} className={cx("flex min-h-[54px] flex-1 flex-col justify-center rounded-xl border px-4 py-2 text-left transition", on ? "border-[#BDEBFA] bg-[#EBFEFF]" : locked ? "border-[#E2E8F0] bg-[#F1F5F9]" : "border-[#E2E8F0] bg-white hover:bg-[#F8FAFC]")}>
                  <span className={cx("text-base font-bold leading-5", locked ? "text-[#94A3B8]" : "text-[#1A2138]")}>{t.t}</span>
                  <span className={cx("text-xs leading-[18px]", locked ? "text-[#94A3B8]" : "text-[#475569]")}>{t.s}</span>
                </button>
              </div>
            );
          })}
          <div className="flex items-center gap-3">
            <button type="button" aria-label="Toggle completion estimate" onClick={() => flip(8)} className={cx("grid h-8 w-8 shrink-0 place-items-center rounded-full transition", !s.tsteps[8] && "border-2 border-[#01A3FE] bg-white")}>{s.tsteps[8] && <img src="/figma/addlisting/phase-check.svg" alt="" width={32} height={32} />}</button>
            <div className={cx("flex min-h-[72px] flex-1 items-center justify-between gap-4 rounded-xl border px-4 py-2", s.tsteps[8] ? "border-[#BDEBFA] bg-[#EBFEFF]" : "border-[#E2E8F0] bg-white")}>
              <span><span className="block text-base font-bold leading-5 text-[#1A2138]">Estimate completion date</span><span className="block text-xs leading-[18px] text-[#475569]">Project completion and unit handover</span></span>
              <label className="flex w-[260px] flex-col gap-1.5"><span className="text-[13px] font-bold leading-4 text-[#0F172A]">Estimated Year of Completion <span className="text-[#EF4444]">*</span></span><Select value={s.year} onChange={(v) => set({ year: v })} options={years} h={52} className="[&_select]:!text-[#1A2138]" /></label>
            </div>
          </div>
          <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-[#E2E8F0]"><div className="h-full rounded-full bg-[#01A3FE] transition-all" style={{ width: `${pct}%` }} aria-label={`${pct}% of steps reached`} /></div>
        </div>
      )}
    </>
  );
}

/* ---------------------------------------------------------------- 3.9 Upload units */
const sym = { USD: "$", ILS: "₪", EUR: "€" } as const;

const Dot = ({ on }: { on: boolean }) => (
  <img src={`/figma/addlisting/${on ? "yes" : "no"}.svg`} alt={on ? "Yes" : "No"} width={20} height={20} />
);
const statusTxt: Record<Unit["status"], string> = { Available: "#16A34A", Reserved: "#EA580C", Sold: "#475569" };
const statusCls: Record<Unit["status"], string> = { Available: "bg-[#DCFCE7] text-[#16A34A]", Reserved: "bg-[#FFEDD5] text-[#EA580C]", Sold: "bg-[#E2E8F0] text-[#475569]" };
export const CopyIc = ({ c = "#475569", s = 14 }: { c?: string; s?: number }) => (
  <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden><rect x="8" y="8" width="12" height="12" rx="2.5" /><path d="M16 8V6.500A2.500 2.500 0 0 0 13.500 4h-7A2.500 2.500 0 0 0 4 6.500v7A2.500 2.500 0 0 0 6.500 16H8" /></svg>
);

const template = "unit,type,floor,rooms,size,price,status\nA-101,Residential,3,3,92,250000,Available\nB-204,Commercial,G,,120,410000,Available\n";

export function UnitsStep({ onEditAll }: { onEditAll: () => void }) {
  const { s, set, q } = useWiz();
  const m = q.get("modal");
  const [modal, setModal] = useState<"add" | string | null>(m?.startsWith("unit") ? "add" : null);
  const csv = useRef<HTMLInputElement>(null);
  const [note, setNote] = useState("");
  const editing = s.units.find((u) => u.id === modal);
  const upload = async (f: File | undefined) => {
    if (!f) return;
    const rows = (await f.text()).split(/\r?\n/).slice(1).filter(Boolean);
    const add: Unit[] = rows.map((r, i) => {
      const [code, type, floor, rooms, size, price, status] = r.split(",").map((x) => x.trim());
      return { id: `c${Date.now()}${i}`, code: code || `U-${i + 1}`, type: type === "Commercial" ? "Commercial" : "Residential", floor: floor || "—", rooms: rooms || "—", size: size || "—", balcony: false, parking: false, air: ["North"], price: price ? Number(price).toLocaleString("en-US") : "—", cur: "USD", status: status === "Reserved" || status === "Sold" ? status : "Available" };
    });
    set({ units: [...s.units, ...add] });
    setNote(`${add.length} unit${add.length === 1 ? "" : "s"} imported from ${f.name}`);
  };
  const dl = () => {
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([template], { type: "text/csv" }));
    a.download = "lifematch-units-template.csv";
    a.click();
  };
  const btn = "inline-flex h-11 items-center gap-2 rounded-xl border border-[#E2E8F0] bg-white px-[18px] text-sm font-bold text-[#1E293B] transition hover:bg-[#F8FAFC] active:scale-[.98]";
  return (
    <>
      <Hero icon={<img src="/figma/addlisting/wrap-26.svg" alt="" width={60} height={60} className="shrink-0" />} title="Unit Inventory" sub="Add your available units or upload a CSV file" step={9} />
      <div className="flex flex-wrap items-center gap-3">
        <button type="button" onClick={() => setModal("add")} className="inline-flex h-11 items-center gap-2 rounded-xl bg-[#01A3FE] px-[18px] text-sm font-semibold text-white transition hover:bg-[#0284D6] active:scale-[.98]"><Fm name="plusSm" s={12} c="#fff" /> Add Unit</button>
        <input ref={csv} type="file" accept=".csv,text/csv" hidden onChange={(e) => { upload(e.target.files?.[0]); e.target.value = ""; }} />
        <button type="button" onClick={() => csv.current?.click()} className={btn}>Upload CSV</button>
        <button type="button" aria-label="CSV format help" title="Columns: unit, type, floor, rooms, size, price, status" className="grid h-11 w-11 place-items-center rounded-full border border-[#E2E8F0] bg-white text-sm font-semibold text-[#475569] transition hover:bg-[#F8FAFC]">?</button>
        <button type="button" onClick={dl} className={btn}>Download Template <AI n="download" s={16} c="#0F172A" /></button>
      </div>
      {note && <div className="-mt-2 text-xs font-medium text-[#16A34A]" role="status">{note}</div>}
      {s.units.length === 0 ? (
        <div className="grid place-items-center rounded-2xl border border-[#E2E8F0] bg-white px-6 py-12 text-[13px] leading-4 text-[#475569]">No units added yet. Click &quot;Add Unit&quot; to get started.</div>
      ) : (
        <div className="flex flex-col gap-3.5 rounded-2xl border border-[#E2E8F0] bg-white p-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-[17px] font-bold leading-6 text-[#0F172A]">Added units <span className="grid h-5 min-w-5 place-items-center rounded-full bg-[#EBFEFF] px-1.5 text-[11px] font-bold text-[#01A3FE]">{s.units.length}</span></div>
            <button type="button" onClick={onEditAll} className="inline-flex h-[34px] items-center justify-center gap-1.5 rounded-full border border-[#01A3FE] bg-white px-3.5 text-[13px] font-semibold text-[#01A3FE] transition hover:bg-[#F2FAFF]"><AI n="edit" s={14} c="#01A3FE" /> Edit all units</button>
          </div>
          <div className="grid grid-cols-[1.9fr_.5fr_.55fr_.65fr_.7fr_.7fr_.4fr_1.1fr_.95fr_1.25fr] h-8 items-center gap-2 rounded-[10px] border border-[#E2E8F0] bg-[#F8FAFC] px-3 text-[10px] font-semibold uppercase leading-4 text-[#475569]">
            <span>Unit</span><span>Floor</span><span>Rooms</span><span>Size</span><span>Balcony</span><span>Parking</span><span>Air</span><span>Price</span><span>Status</span><span>Actions</span>
          </div>
          <div className="flex flex-col gap-2">
            {s.units.map((u) => (
              <div key={u.id} className="grid min-h-14 grid-cols-[1.9fr_.5fr_.55fr_.65fr_.7fr_.7fr_.4fr_1.1fr_.95fr_1.25fr] items-center gap-2 rounded-xl border border-[#E7E7E7] bg-white px-3 py-1.5 text-xs font-medium text-[#0F172A]">
                <span className="flex items-center gap-2.5">{u.sketch ? <img src={u.sketch} alt="" className="h-10 w-10 rounded-md object-cover" /> : <img src="/figma/addlisting/sketch-plain.svg" alt="" width={40} height={40} />}<span><span className="block text-[13px] font-semibold leading-4">{u.code}</span><span className="block text-[11px] font-normal leading-[14px] text-[#475569]">{u.type}</span></span></span>
                <span>{u.floor}</span><span>{u.rooms}</span><span>{u.size === "—" ? "—" : `${u.size} m²`}</span>
                <span><Dot on={u.balcony} /></span><span><Dot on={u.parking} /></span>
                <span className="flex gap-0.5">{u.air.map((a) => <span key={a} className="grid h-[22px] w-[22px] place-items-center rounded-full bg-[#EBFEFF] text-[10px] font-bold text-[#01A3FE]">{a[0]}</span>)}</span>
                <span className="text-[13px] font-bold">{sym[u.cur]}{u.price}</span>
                <span><span className={cx("inline-flex items-center rounded-full px-2 py-0.5 text-[11px] font-semibold leading-[14px]", statusCls[u.status])}>{u.status}</span></span>
                <span className="flex gap-1.5">
                  <button type="button" aria-label={`Edit ${u.code}`} onClick={() => setModal(u.id)} className="grid h-[26px] w-[26px] place-items-center rounded-lg bg-[#EBFEFF] transition hover:bg-[#CFEBFB]"><AI n="edit" s={13} c="#01A3FE" /></button>
                  <button type="button" aria-label={`Duplicate ${u.code}`} onClick={() => { const i = s.units.findIndex((x) => x.id === u.id); const c = { ...u, id: `d${Date.now()}`, code: `${u.code}-2` }; set({ units: [...s.units.slice(0, i + 1), c, ...s.units.slice(i + 1)] }); }} className="shrink-0 transition hover:opacity-80"><img src="/figma/addlisting/act-dup.svg" alt="" width={26} height={26} /></button>
                  <button type="button" aria-label={`Delete ${u.code}`} onClick={() => set({ units: s.units.filter((x) => x.id !== u.id) })} className="shrink-0 transition hover:opacity-80"><img src="/figma/addlisting/act-delete.svg" alt="" width={26} height={26} /></button>
                </span>
              </div>
            ))}
          </div>
        </div>
      )}
      {modal && (
        <UnitModal
          key={modal}
          q={q}
          initial={editing}
          onClose={() => setModal(null)}
          onSave={(u) => { set({ units: editing ? s.units.map((x) => (x.id === u.id ? u : x)) : [...s.units, u] }); setModal(null); }}
        />
      )}
    </>
  );
}

/* ---------------------------------------------------------------- 3.9d Edit all units (full page) */
const cell = "h-9 rounded-lg border bg-white px-2.5 text-[13px] font-medium text-[#0F172A] outline-none transition focus:border-[#01A3FE]";
const ySeg = "grid h-7 w-9 place-items-center rounded-md text-xs font-semibold transition";
export function EditAllUnits({ onCancel, onSave }: { onCancel: () => void; onSave: (u: Unit[]) => void }) {
  const { s, q } = useWiz();
  const orig = s.units;
  const [draft, setDraft] = useState<(Unit & { dup?: boolean })[]>(() => {
    const d = orig.map((u) => ({ ...u }));
    if (q.get("edit") === "demo" && d.length >= 3) { d[1] = { ...d[1], floor: "9", air: ["South"] }; d[4] = { ...d[4], price: "349,000" }; }
    return d;
  });
  const [curOpen, setCurOpen] = useState<string | null>(q.get("edit") === "demo" ? "u3" : null);
  const patch = (id: string, p: Partial<Unit>) => setDraft((d) => d.map((u) => (u.id === id ? { ...u, ...p } : u)));
  const base = (id: string) => orig.find((u) => u.id === id);
  const dirty = (u: Unit, k: keyof Unit) => { const b = base(u.id); return !!b && JSON.stringify(b[k]) !== JSON.stringify(u[k]); };
  const changes = draft.reduce((n, u) => n + ((u as { dup?: boolean }).dup ? 1 : (["code", "type", "floor", "rooms", "size", "balcony", "parking", "air", "price", "cur", "status"] as (keyof Unit)[]).filter((k) => dirty(u, k)).length), 0);
  const ring = (u: Unit, k: keyof Unit) => (dirty(u, k) ? "border-[#01A3FE] shadow-[0_0_0_2px_rgba(1,163,254,.18)]" : "border-[#E2E8F0]");
  const Seg = ({ u, k }: { u: Unit; k: "balcony" | "parking" }) => (
    <span className={cx("inline-flex h-8 w-20 items-center gap-0.5 rounded-lg bg-[#E2E8F0] p-0.5", dirty(u, k) && "ring-2 ring-[#01A3FE]/40")}>
      {([true, false] as const).map((v) => (
        <button key={String(v)} type="button" onClick={() => patch(u.id, { [k]: v })} className={cx(ySeg, u[k] === v ? (v ? "bg-[#16A34A] text-white" : "bg-[#475569] text-white") : "text-[#475569]")}>{v ? "Yes" : "No"}</button>
      ))}
    </span>
  );
  const cols = "grid grid-cols-[46px_82px_114px_44px_44px_50px_80px_80px_108px_148px_104px_60px] items-center gap-1.5";
  return (
    <div className="mx-auto flex w-[1100px] flex-col gap-4 pb-16 pt-7">
      <div className="flex h-[92px] items-center gap-4 rounded-[18px] border border-[#E2E8F0] bg-white px-6 py-5">
        <button type="button" aria-label="Back" onClick={onCancel} className="shrink-0 transition hover:opacity-80"><img src="/figma/addlisting/back.svg" alt="" width={40} height={40} /></button>
        <div className="flex-1">
          <div className="flex items-center gap-3"><h1 className="text-2xl font-bold leading-[30px] text-[#0F172A]">Edit all units</h1>
            <span className="inline-flex items-center gap-1.5 rounded-xl bg-[#FFEDD5] px-2.5 py-1 text-[11px] font-semibold leading-[14px] text-[#EA580C]"><span className="h-[7px] w-[7px] rounded-full bg-[#CC9A02]" />Edit mode · {changes} unsaved change{changes === 1 ? "" : "s"}</span></div>
          <p className="text-[13px] leading-4 text-[#475569]">Every parameter is editable right here. Change a value, then save all at once.</p>
        </div>
        <button type="button" onClick={onCancel} className="h-[42px] rounded-full border border-[#CBD5E1] bg-white px-[22px] text-sm font-semibold text-[#0F172A] transition hover:bg-[#F8FAFC]">Cancel</button>
        <button type="button" onClick={() => onSave(draft.map((u) => { const c = { ...u }; delete (c as { dup?: boolean }).dup; return c; }))} className="inline-flex h-[42px] w-[179px] items-center justify-center gap-2 rounded-[20px] bg-[#01A3FE] px-[22px] text-sm font-semibold text-white transition hover:bg-[#0284D6] active:scale-[.98]"><AI n="check" s={14} c="#fff" /> Save all changes</button>
      </div>
      <div className="flex flex-col gap-2.5 rounded-[18px] border border-[#E2E8F0] bg-white p-6">
        <div className={`${cols} h-8 rounded-[10px] border border-[#E2E8F0] bg-[#F8FAFC] px-3 text-[10px] font-semibold uppercase leading-4 text-[#475569]`}>
          <span>Unit</span><span /><span>Type</span><span>Floor</span><span>Rooms</span><span>Size (m²)</span><span>Balcony</span><span>Parking</span><span>Air</span><span>Price</span><span>Status</span><span>Actions</span>
        </div>
        <div className="flex flex-col gap-2">
          {draft.map((u) => (
            <div key={u.id} className={cx(cols, "rounded-xl border px-3 py-2", u.dup ? "border-[#16A34A] shadow-[0_0_0_1px_#16A34A]" : "border-[#E7E7E7]")}>
              <img src="/figma/addlisting/sketch-thumb.svg" alt="" width={40} height={40} />
              <input aria-label="Unit code" value={u.code} onChange={(e) => patch(u.id, { code: e.target.value })} className={cx(cell, "w-[82px] rounded-lg !px-2.5 font-medium", ring(u, "code"))} />
              <Dd className="w-[114px]" value={u.type} onChange={(v) => patch(u.id, { type: v as Unit["type"] })} options={[{ v: "Residential" }, { v: "Commercial" }]} menuCls="!w-[150px]" rowCls="!h-8 !text-[13px]" btnStyle={{ height: 36 }} btnCls={cx(cell, "flex w-full items-center justify-between text-left", ring(u, "type"))} />
              <input aria-label="Floor" value={u.floor} onChange={(e) => patch(u.id, { floor: e.target.value })} className={cx(cell, "w-[44px] !px-0 text-center", ring(u, "floor"))} />
              <input aria-label="Rooms" value={u.rooms} onChange={(e) => patch(u.id, { rooms: e.target.value })} className={cx(cell, "w-[44px] !px-0 text-center", ring(u, "rooms"))} />
              <input aria-label="Size" value={u.size} onChange={(e) => patch(u.id, { size: e.target.value.replace(/\D/g, "") })} className={cx(cell, "w-[50px] !px-0 text-center", ring(u, "size"))} />
              <Seg u={u} k="balcony" /><Seg u={u} k="parking" />
              <span className="flex gap-1">
                {dirs.map((d: Dir) => {
                  const on = u.air.includes(d);
                  return <button key={d} type="button" aria-label={`${d} ${on ? "on" : "off"}`} aria-pressed={on} onClick={() => patch(u.id, { air: toggle(u.air, d) })} className={cx("grid h-6 w-6 place-items-center rounded-md text-[11px] font-bold transition", on ? "bg-[#01A3FE] text-white" : "bg-[#E2E8F0] text-[#64748B] hover:bg-[#D5DCE6]", dirty(u, "air") && "ring-1 ring-[#01A3FE]/50")}>{d[0]}</button>;
                })}
              </span>
              <span className={cx("relative flex h-9 w-[148px] items-center gap-1.5 rounded-lg border py-1.5 pl-1.5 pr-2.5", dirty(u, "price") || dirty(u, "cur") ? "border-[1.5px] border-[#01A3FE] bg-[#EBFEFF]" : "border-[#E2E8F0] bg-white")}>
                <button type="button" onClick={() => setCurOpen(curOpen === u.id ? null : u.id)} className="flex h-6 shrink-0 items-center gap-0.5 rounded-lg bg-[#F1F5F9] pl-1.5 pr-1 text-[13px] font-medium text-[#0F172A]"><span style={{ fontFamily: "Arial, sans-serif" }}>{sym[u.cur]}</span><Fm name="chevronDown" s={9} c="#475569" /></button>
                <input aria-label="Price" value={u.price} onChange={(e) => patch(u.id, { price: e.target.value.replace(/[^\d,]/g, "") })} className="min-w-0 flex-1 bg-transparent pr-2 text-[13px] font-medium text-[#0F172A] outline-none" />
                {curOpen === u.id && (
                  <span className="absolute left-0 top-full z-30 mt-1 flex w-[176px] flex-col gap-0.5 rounded-xl border border-[#E2E8F0] bg-white p-1.5 shadow-[0_6px_16px_rgba(0,0,0,.12)]">
                    {([["USD", "US dollar"], ["ILS", "Israeli shekel"], ["EUR", "Euro"]] as const).map(([c, n]) => (
                      <button key={c} type="button" onClick={() => { patch(u.id, { cur: c }); setCurOpen(null); }} className={cx("flex h-[34px] w-full items-center gap-2 rounded-lg p-2.5 text-left text-xs hover:bg-[#F1F5F9]", u.cur === c && "bg-[#EBFEFF]")}><b className={cx("w-9 text-sm font-medium", u.cur === c ? "text-[#01A3FE]" : "text-[#0F172A]")}>{c}</b><span className="text-[#64748B]">{n}</span></button>
                    ))}
                  </span>
                )}
              </span>
              <Dd className="w-full" value={u.status} onChange={(v) => patch(u.id, { status: v as Unit["status"] })} options={[{ v: "Available" }, { v: "Reserved" }, { v: "Sold" }]} menuCls="!w-[130px]" rowCls="!h-8 !text-[13px]" btnStyle={{ height: 36, borderColor: dirty(u, "status") ? statusTxt[u.status] : "transparent" }} btnCls={cx("flex w-full items-center justify-between rounded-lg border pl-2.5 pr-2 text-left text-[13px] font-semibold", statusCls[u.status])} />
              <span className="flex gap-1.5">
                <button type="button" aria-label={`Duplicate ${u.code}`} onClick={() => { const i = draft.findIndex((x) => x.id === u.id); setDraft([...draft.slice(0, i + 1), { ...u, id: `d${Date.now()}`, code: `${u.code}-2`, dup: true }, ...draft.slice(i + 1)]); }} className="shrink-0 transition hover:opacity-80"><img src="/figma/addlisting/act-dup.svg" alt="" width={26} height={26} /></button>
                <button type="button" aria-label={`Delete ${u.code}`} onClick={() => setDraft(draft.filter((x) => x.id !== u.id))} className="shrink-0 transition hover:opacity-80"><img src="/figma/addlisting/act-delete.svg" alt="" width={26} height={26} /></button>
              </span>
            </div>
          ))}
        </div>
        <p className="mt-3 text-xs leading-[18px] text-[#475569]">Edited fields are outlined in blue · The duplicated unit is outlined in green</p>
      </div>
    </div>
  );
}
