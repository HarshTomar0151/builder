"use client";

import { useEffect, useState } from "react";
import { moreInfo, similarProjects, stages, steps, units, type Unit } from "@/lib/property-variants";
import { H } from "./Sections";
import { Pi } from "./Pi";

const CARD = "rounded-lg border-[0.8px] border-[#E7E7E7] bg-white";

/* ---------------------------------- More information ---------------------------------- */
export function MoreInfo() {
  return (
    <div className="flex flex-col gap-5">
      <H>More information</H>
      <div className="grid grid-cols-3 gap-4">
        {moreInfo.map((m) => (
          <div key={m.label} className={`${CARD} flex min-h-[60px] items-center gap-3 px-4 py-3`}>
            <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-[#EBFEFF]">
              <Pi name={m.icon} size={18} />
            </span>
            <span className="w-[72px] shrink-0 text-sm leading-5 text-[#1E293B]">{m.label}</span>
            <span className="ml-auto text-right text-sm font-medium leading-5 text-[#475569]">{m.value}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ---------------------------------- Floor plan (placeholder drawing until real plans are supplied) ---------------------------------- */
export function FloorPlan({ kind, size = 92 }: { kind: Unit["plan"]; size?: number }) {
  const line = "#2C4A7C";
  const rooms: Record<number, [number, number, number, number, string][]> = {
    0: [[8, 10, 50, 62, "Living"], [58, 10, 26, 34, "Bed"], [58, 44, 26, 28, "Bath"]],
    1: [[8, 10, 34, 30, "Living"], [42, 10, 42, 30, "Bed 1"], [8, 40, 22, 32, "Bed 2"], [30, 40, 22, 32, "Bath"], [52, 40, 32, 32, "Kitchen"]],
    2: [[8, 10, 24, 30, "Bed 1"], [32, 10, 24, 30, "Bed 2"], [56, 10, 28, 30, "Bed 3"], [8, 40, 46, 32, "Living"], [54, 40, 15, 32, "Bath"], [69, 40, 15, 32, "Kit."]],
    3: [[8, 10, 76, 62, "Open space"]],
  };
  return (
    <svg width={size} height={size} viewBox="0 0 92 82" className="shrink-0 rounded-xl border border-[#E7E7E7] bg-[#F8FAFC]">
      {rooms[kind].map(([x, y, w, h, n], i) => (
        <g key={i}>
          <rect x={x} y={y} width={w} height={h} fill={n === "Bath" ? "#DCFCE7" : "#E8F2FF"} stroke={line} strokeWidth="1.2" />
          <text x={x + w / 2} y={y + h / 2 + 2} fontSize="6" textAnchor="middle" fill="#1E293B">{n}</text>
        </g>
      ))}
    </svg>
  );
}

const statusCls: Record<Unit["status"], string> = {
  Available: "bg-[#DCFCE7] text-[#16A34A]",
  Reserved: "bg-[#FFEDD5] text-[#EA580C]",
  Sold: "bg-[#F1F5F9] text-[#64748B]",
};
const Dir = ({ active }: { active: string }) => (
  <span className="flex items-center gap-1.5 text-xs leading-[18px] text-[#475569]">
    Air direction
    {["N", "E", "S", "W"].map((d) => (
      <span key={d} className={`grid h-[18px] w-[18px] place-items-center rounded text-[10px] font-bold ${d === active ? "bg-brand text-white" : "bg-[#E2E8F0] text-[#64748B]"}`}>{d}</span>
    ))}
  </span>
);
function Tag({ on, label }: { on: boolean; label: string }) {
  return <span className={`text-xs font-medium leading-[18px] ${on ? "text-[#16A34A]" : "text-[#DC2626]"}`}>{on ? label : `No ${label.toLowerCase()}`}</span>;
}
function ActionPill() {
  const [liked, setLiked] = useState(false);
  const b = "grid h-9 w-10 place-items-center transition hover:bg-[#EBFEFF] active:scale-90";
  return (
    <div className="flex h-9 overflow-hidden rounded-full border border-brand bg-white">
      <button aria-label="Save unit" onClick={() => setLiked((l) => !l)} className={b}>
        <svg width="16" height="16" viewBox="0 0 24 24" fill={liked ? "#EF4444" : "none"} stroke={liked ? "#EF4444" : "#01A3FE"} strokeWidth="2" strokeLinejoin="round"><path d="M12 21s-8-5.3-8-11a4.5 4.5 0 0 1 8-2.8A4.5 4.5 0 0 1 20 10c0 5.7-8 11-8 11Z" /></svg>
      </button>
      <button aria-label="Share unit" className={b}>
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#01A3FE" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="18" cy="5" r="3" /><circle cx="6" cy="12" r="3" /><circle cx="18" cy="19" r="3" /><path d="m8.6 13.5 6.8 4M15.4 6.5l-6.8 4" /></svg>
      </button>
      <button aria-label="Call" className="grid h-9 w-11 place-items-center bg-brand transition hover:bg-[#0284D6] active:scale-90">
        <Pi name="phone-agent.svg" size={16} />
      </button>
    </div>
  );
}

/* ---------------------------------- Units ---------------------------------- */
export function UnitsSection() {
  const [all, setAll] = useState(false);
  return (
    <div className="flex flex-col gap-5">
      <div className="flex items-center justify-between">
        <H>Units</H>
        <button onClick={() => setAll(true)} className="text-sm font-bold leading-5 text-[#0F172A] hover:text-brand hover:underline">Show all units on market (48)</button>
      </div>
      <div className="grid grid-cols-2 gap-x-5 gap-y-4">
        {units.slice(0, 6).map((u) => (
          <div key={u.id} className={`${CARD} flex gap-4 p-4 transition hover:shadow-md`}>
            <FloorPlan kind={u.plan} size={92} />
            <div className="flex min-w-0 flex-1 flex-col gap-1">
              <div className="flex items-start justify-between gap-2">
                <h3 className="truncate text-sm font-bold leading-5 text-[#0F172A]">{u.kind} – {u.code}</h3>
                <ActionPill />
              </div>
              <div className="flex items-center gap-2.5">
                <span className="text-xl font-bold leading-7 text-brand">{u.price}</span>
                <span className={`rounded-full px-2.5 py-0.5 text-xs font-medium leading-[18px] ${statusCls[u.status]}`}>{u.status}</span>
              </div>
              <div className="text-xs leading-[18px] text-[#475569]">{u.rooms} · {u.sqm} Sqm · {u.floor}</div>
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                <Tag on={u.balcony} label="Balcony" />
                <Tag on={u.parking} label="Parking" />
                <Dir active={u.dir} />
              </div>
            </div>
          </div>
        ))}
      </div>
      {all && <AllUnitsModal onClose={() => setAll(false)} />}
    </div>
  );
}

/** "All units on market" modal (860 wide) */
function AllUnitsModal({ onClose }: { onClose: () => void }) {
  const [q, setQ] = useState("");
  const [asc, setAsc] = useState(true);
  useEffect(() => {
    const k = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", k);
    return () => document.removeEventListener("keydown", k);
  }, [onClose]);
  const num = (u: Unit) => Number(u.price.replace(/[^0-9]/g, "")) || Infinity;
  const list = units
    .filter((u) => `${u.rooms} ${u.sqm} ${u.floor}`.toLowerCase().includes(q.toLowerCase()))
    .sort((a, b) => (asc ? num(a) - num(b) : num(b) - num(a)));
  return (
    <div className="fixed inset-0 z-[80] grid place-items-center bg-[#0F172A]/60 p-4" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <div className="flex max-h-[92vh] w-[860px] max-w-full flex-col overflow-hidden rounded-3xl border border-[#E7E7E7] bg-white shadow-[0_24px_80px_rgba(0,0,0,.35)]">
        <div className="flex h-[72px] shrink-0 items-center gap-3 px-7">
          <h2 className="text-xl font-bold leading-7 text-[#0F172A]">All units on market (48)</h2>
          <button aria-label="Close" onClick={onClose} className="grid h-8 w-8 place-items-center rounded-full text-[#475569] transition hover:bg-[#F1F5F9] active:scale-90">✕</button>
        </div>
        <div className="flex h-[54px] shrink-0 items-start gap-3 px-7">
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search by rooms, size or floor"
            className="h-[38px] flex-1 rounded-full border border-[#E2E8F0] px-[17px] text-xs text-[#0F172A] outline-none placeholder:text-[#64748B] focus:border-brand"
          />
          <button onClick={() => setAsc((a) => !a)} className="h-[38px] rounded-full border border-[#E2E8F0] px-[17px] text-xs font-medium text-[#1E293B] transition hover:bg-[#F8FAFC] active:scale-95">
            Sort: Price {asc ? "low to high" : "high to low"}
          </button>
          <button className="h-[38px] rounded-full border border-[#E2E8F0] px-[17px] text-xs font-medium text-[#1E293B] transition hover:bg-[#F8FAFC] active:scale-95">All filters</button>
        </div>
        <div className="flex flex-col gap-3 overflow-y-auto px-7 pb-7 pt-1">
          {list.map((u) => (
            <div key={u.id} className={`${CARD} flex min-h-[132px] gap-4 p-4 transition hover:shadow-md`}>
              <div className="relative">
                <FloorPlan kind={u.plan} size={82} />
                <svg className="absolute bottom-1.5 right-1.5" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#64748B" strokeWidth="2.5" strokeLinecap="round"><path d="M4 9V4h5M20 15v5h-5" /></svg>
              </div>
              <div className="flex min-w-0 flex-1 flex-col gap-1.5">
                <h3 className="text-sm font-bold leading-5 text-[#0F172A]">{u.rooms} · {u.sqm} Sqm</h3>
                <div className="text-xs leading-[18px] text-[#475569]">{u.floor} · {u.balcony ? "Balcony" : "No balcony"} · {u.parking ? "Parking" : "No parking"}</div>
                <Dir active={u.dir} />
              </div>
              <div className="flex shrink-0 flex-col items-end justify-between">
                <div className="flex items-center gap-2.5">
                  {u.price ? <span className="text-xl font-bold leading-7 text-[#0F172A]">{u.price}</span> : <span className="text-xs font-bold leading-[18px] text-brand">{u.priceNote}</span>}
                  <span className={`rounded-full px-2.5 py-0.5 text-xs font-medium leading-[18px] ${statusCls[u.status]}`}>{u.status}</span>
                </div>
                <ActionPill />
              </div>
            </div>
          ))}
          {!list.length && <p className="py-10 text-center text-sm text-[#64748B]">No units match your search.</p>}
        </div>
      </div>
    </div>
  );
}

/* ---------------------------------- Timeline ---------------------------------- */
export function Timeline() {
  const done = steps.filter((s) => s.done).length;
  return (
    <div className="flex flex-col gap-5">
      <H>Timeline</H>
      <div className={`${CARD} flex flex-col gap-5 p-6`}>
        <div className="grid grid-cols-3 gap-4">
          {stages.map((s) => (
            <div
              key={s.name}
              className={`flex h-[84px] items-center justify-between rounded-xl border px-5 ${
                s.state === "current" ? "border-brand bg-brand text-white" : s.state === "done" ? "border-[#BFEFFF] bg-[#EBFEFF]" : "border-[#E2E8F0] bg-[#F1F5F9]"
              }`}
            >
              <div>
                <div className={`text-xl font-bold leading-7 ${s.state === "next" ? "text-[#94A3B8]" : s.state === "current" ? "text-white" : "text-[#0F172A]"}`}>{s.name}</div>
                <div className={`text-xs font-medium leading-[18px] ${s.state === "done" ? "text-[#16A34A]" : s.state === "current" ? "text-white/90" : "text-[#64748B]"}`}>{s.note}</div>
              </div>
              <span className={`grid h-10 w-10 place-items-center rounded-full ${s.state === "current" ? "bg-white/20" : "bg-white"}`}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke={s.state === "current" ? "#fff" : s.state === "done" ? "#0284D6" : "#94A3B8"} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  {s.name === "Planning" ? <><rect x="5" y="3" width="14" height="18" rx="2" /><path d="M9 8h6M9 12h6M9 16h3" /></> : s.name === "Marketing" ? <path d="M3 11v2a1 1 0 0 0 1 1h3l7 4V6L7 10H4a1 1 0 0 0-1 1ZM17 9a4 4 0 0 1 0 6" /> : <><circle cx="8" cy="15" r="4" /><path d="m11 12 9-9M16 7l3 3" /></>}
                </svg>
              </span>
            </div>
          ))}
        </div>
        <div>
          <div className="flex items-center justify-between text-sm leading-5">
            <span className="font-bold text-[#0F172A]">Overall progress</span>
            <span className="font-bold text-brand">88%</span>
          </div>
          <div className="mt-2 h-2 w-full rounded-full bg-[#E2E8F0]"><div className="h-2 rounded-full bg-brand" style={{ width: "88%" }} /></div>
          <div className="mt-1.5 text-xs leading-[18px] text-[#475569]">{done} of 8 steps completed · estimated occupancy Dec 2028</div>
        </div>
        <div className="grid grid-cols-2 gap-x-4">
          {[0, 1].map((col) => (
            <div key={col} className="flex flex-col gap-3">
              {steps.filter((_, i) => i % 2 === col).map((s) => (
                <div key={s.t} className={`flex items-center gap-3 rounded-lg border px-3.5 py-3 ${s.done ? "border-[#BFEFFF] bg-[#EBFEFF]" : "border-[#E2E8F0] bg-white"}`}>
                  <span className={`grid h-8 w-8 shrink-0 place-items-center rounded-full ${s.done ? "bg-white" : "bg-[#F1F5F9]"}`}>
                    <span className={`h-2.5 w-2.5 rounded-full ${s.done ? "bg-brand" : "bg-[#94A3B8]"}`} />
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="truncate text-sm font-bold leading-5 text-[#0F172A]">{s.t}</div>
                    <div className="truncate text-xs leading-[18px] text-[#475569]">{s.d}</div>
                  </div>
                  {s.done && <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#01A3FE" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="m5 12 5 5L20 7" /></svg>}
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ---------------------------------- About the developer ---------------------------------- */
export function DeveloperAbout() {
  const info: [string, string][] = [["Agency", "Delta Cartel\nTel Aviv Office"], ["Service areas", "Tel Aviv, Jerusalem + 2 more"], ["Availability", "Mon – Fri, 09:00 AM – 05:00 PM"]];
  return (
    <div className="flex flex-col gap-5">
      <H>About the developer</H>
      <div className={`${CARD} flex gap-10 p-8`}>
        <div className="flex w-[480px] shrink-0 flex-col gap-3.5">
          <div className="flex items-center gap-4">
            <span className="grid h-[72px] w-[72px] place-items-center rounded-full border border-[#BFEFFF] bg-[#EBFEFF] text-xl font-bold text-brand">DC</span>
            <div>
              <div className="flex items-center gap-3">
                <span className="text-xl font-bold leading-7 text-[#0F172A]">Delta Cartel</span>
                <span className="rounded-full bg-[#DCFCE7] px-2.5 py-0.5 text-xs font-medium leading-[18px] text-[#16A34A]">Verified developer</span>
              </div>
              <div className="text-sm leading-5 text-[#475569]">2 Projects · 2 Cities</div>
            </div>
          </div>
          <p className="text-sm leading-5 text-[#475569]">Supporting buyers and sellers throughout Tel Aviv and Jerusalem. Expert in luxury condominiums, commercial investments, and family residences with over a decade of local market experience.</p>
          <div className="flex gap-2.5">
            <button className="flex h-9 items-center gap-1.5 rounded-lg bg-[#16A34A] px-3.5 text-xs font-bold text-white transition hover:bg-[#15803D] active:scale-95"><Pi name="whatsapp-bar.svg" size={14} /> Whatsapp</button>
            <button className="h-9 rounded-lg bg-brand px-5 text-xs font-bold text-white transition hover:bg-[#0284D6] active:scale-95">Call</button>
          </div>
        </div>
        <div className="flex flex-1 flex-col">
          {info.map(([k, v], i) => (
            <div key={k} className={`py-3 ${i ? "border-t border-[#E2E8F0]" : ""}`}>
              <div className="text-xs font-medium uppercase leading-[18px] tracking-wide text-[#94A3B8]">{k}</div>
              <div className="whitespace-pre-line text-sm font-bold leading-5 text-[#0F172A]">{v}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ---------------------------------- Similar projects ---------------------------------- */
function Skyline() {
  const b = [[26, 62, 38], [76, 36, 64], [112, 20, 80], [160, 52, 48], [204, 66, 34]];
  return (
    <svg viewBox="0 0 260 120" className="h-full w-full" preserveAspectRatio="xMidYMax slice">
      <rect width="260" height="120" fill="#E0F2FE" />
      {b.map(([x, y, w], i) => (
        <g key={i}>
          <rect x={x} y={y} width={w} height={120 - y - 8} fill="#fff" stroke="#334155" strokeWidth="1.5" />
          {Array.from({ length: 4 }).map((_, r) => Array.from({ length: Math.max(2, Math.floor(w / 14)) }).map((__, c) => (
            <rect key={`${r}-${c}`} x={x + 6 + c * 12} y={y + 8 + r * 14} width="6" height="7" fill={(r + c + i) % 3 === 0 ? "#01A3FE" : "#BAE6FD"} />
          )))}
        </g>
      ))}
      <path d="M0 112h260" stroke="#334155" strokeWidth="1.5" />
    </svg>
  );
}
export function SimilarProjects() {
  return (
    <div className="flex flex-col gap-3">
      <h2 className="text-xl font-bold leading-7 text-[#0F172A]">Similar projects</h2>
      <div className="flex justify-between">
        {similarProjects.map((p, k) => (
          <div key={k} className="w-[353px] overflow-hidden rounded-lg border-[0.63px] border-[#E7E7E7] bg-white transition hover:shadow-md">
            <div className="relative h-[170px]">
              <Skyline />
              <span className="absolute left-3 top-3 flex items-center gap-2 rounded-full bg-white py-1 pl-1 pr-3 text-xs font-bold text-[#0F172A]"><Pi name="agent-avatar.png" w={28} h={28} className="h-7 w-7 rounded-full object-cover" />My Office</span>
              <span className="absolute right-3 top-3 rounded-full bg-white px-3 py-1.5 text-xs font-bold text-[#0F172A]">Viewed</span>
              <span className="absolute bottom-3 left-1/2 -translate-x-1/2 rounded-full bg-white px-3 py-1 text-xs font-bold text-[#0F172A]">3 comments · ★ 4.0</span>
            </div>
            <div className="flex flex-col gap-3 p-4">
              <h3 className="text-xl font-bold leading-7 text-[#0F172A]">{p.name}</h3>
              <div className="flex items-center gap-2 text-xs leading-[18px]"><span className="font-bold text-brand">{p.address}</span><span className="text-[#475569]">· {p.away}</span></div>
              <div className="flex items-center gap-4 rounded-lg border-[0.8px] border-[#E7E7E7] px-3.5 py-2.5 text-xs text-[#1E293B]"><span>{p.rooms}</span><span>{p.units}</span><span>{p.floors}</span></div>
              <div className="flex items-center gap-2.5"><span className="text-[28px] font-bold leading-9 text-[#1E293B]">{p.price}</span><span className="rounded-full bg-[#EBFEFF] px-2.5 py-0.5 text-xs font-bold text-brand">{p.stage}</span></div>
              <div className="text-xs leading-[18px] text-[#475569]">{p.ready}</div>
              <div className="flex items-center gap-3 rounded-lg border-[0.8px] border-[#E7E7E7] p-2.5">
                <Pi name="agent-avatar.png" w={32} h={32} className="h-8 w-8 rounded-full object-cover" />
                <div className="min-w-0 flex-1 text-xs leading-4"><div className="font-bold text-[#0F172A]">{p.dev}</div><div className="text-[#64748B]">Developer</div></div>
                <div className="flex overflow-hidden rounded-full text-xs font-bold text-white">
                  <button className="flex items-center gap-1.5 bg-[#16A34A] px-3 py-2 transition hover:bg-[#15803D]"><Pi name="whatsapp-bar.svg" size={12} />WhatsApp</button>
                  <button className="flex items-center gap-1.5 bg-brand px-3 py-2 transition hover:bg-[#0284D6]"><Pi name="phone-agent.svg" size={12} />Call</button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
