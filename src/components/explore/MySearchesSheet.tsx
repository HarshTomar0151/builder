"use client";

import { useState } from "react";
import { Trash2, X } from "@/components/ui/Icons";
import { Toggle } from "../ui/Toggle";
import { initialSessions } from "@/lib/places";

/** Figma OV7 — "My searches" side sheet: 467 x 900, left aligned. */
export function MySearchesSheet({ onClose, onNew }: { onClose: () => void; onNew: () => void }) {
  const [sessions, setSessions] = useState(initialSessions);
  return (
    <div className="fixed inset-0 z-[75] bg-[#0F172A]/55" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <aside className="flex h-full w-full max-w-[467px] flex-col bg-white p-4 shadow-2xl">
        <div className="flex items-start justify-between pt-2">
          <div>
            <h2 className="text-xl font-bold leading-7 text-[#0F172A]">My searches</h2>
            <p className="text-xs leading-4 text-[#64748B]">Your saved searches and their alerts</p>
          </div>
          <button aria-label="Close" onClick={onClose} className="grid h-9 w-9 place-items-center rounded-full hover:bg-[#F1F5F9]">
            <X size={18} />
          </button>
        </div>

        <div className="mt-[18px] text-sm font-bold text-[#0F172A]">Sessions ({sessions.length})</div>
        <ul className="mt-3 flex-1 space-y-3 overflow-y-auto">
          {sessions.map((s) => (
            <li key={s.id} className="flex h-[95px] items-center gap-3.5 rounded-xl border border-[#E2E8F0] bg-white px-[15px]">
              <div className="flex w-[47px] shrink-0 flex-col items-center gap-1.5">
                <Toggle
                  checked={s.alerts}
                  onChange={(v) => setSessions((x) => x.map((y) => (y.id === s.id ? { ...y, alerts: v } : y)))}
                  label="Alerts"
                />
                <span className="text-[10px] font-medium text-[#64748B]">{s.alerts ? "Alerts on" : "Alerts off"}</span>
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <div className="text-sm font-bold leading-5 text-[#0F172A]">{s.name}</div>
                    <div className="text-xs leading-4 text-[#64748B]">{s.meta}</div>
                  </div>
                  <span className="mt-1.5 shrink-0 rounded-full border border-[#E2E8F0] px-2.5 py-1 text-[11px] font-semibold text-[#334155]">
                    Filters {s.filters}
                  </span>
                </div>
                <div className="mt-2 flex items-center gap-2">
                  {s.stays.map((st) => (
                    <span
                      key={st}
                      className={`rounded-md px-2 py-0.5 text-[11px] font-semibold ${st === "Sale" ? "bg-[#E4F6FF] text-brand" : "bg-[#DCFCE7] text-[#16A34A]"}`}
                    >
                      {st}
                    </span>
                  ))}
                  <span className="h-px flex-1 bg-[#E2E8F0]" />
                  <span className="text-[11px] text-[#64748B]">{s.when}</span>
                </div>
              </div>
              <button
                aria-label="Delete search"
                onClick={() => setSessions((x) => x.filter((y) => y.id !== s.id))}
                className="grid h-[34px] w-[34px] shrink-0 place-items-center rounded-lg text-[#94A3B8] hover:bg-[#FEE2E2] hover:text-[#DC2626]"
              >
                <Trash2 size={16} />
              </button>
            </li>
          ))}
        </ul>

        <button onClick={onNew} className="mt-3 h-12 w-full rounded-full bg-brand text-sm font-bold text-white hover:bg-brand-dark">
          Initiate a new search
        </button>
      </aside>
    </div>
  );
}
