"use client";

import { useEffect, useState } from "react";
import { X } from "@/components/ui/Icons";
import { Toggle } from "../ui/Toggle";
import { initialSessions } from "@/lib/places";

/* eslint-disable @next/next/no-img-element */
/** Figma OV7 — "My searches" side sheet: 467 wide, full height, left aligned (padding 16, session cards 435 x 95). */
export function MySearchesSheet({ onClose, onNew }: { onClose: () => void; onNew: () => void }) {
  const [sessions, setSessions] = useState(initialSessions);
  useEffect(() => {
    const k = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", k);
    return () => document.removeEventListener("keydown", k);
  }, [onClose]);
  return (
    <div className="fixed inset-0 z-[75] bg-[#0F172A]/55" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <aside className="flex h-full w-full max-w-[467px] flex-col bg-white p-4 shadow-2xl">
        <div className="flex items-start justify-between pt-1">
          <div className="flex flex-col gap-1.5">
            <h2 className="text-[22px] font-bold leading-none text-[#0F172A]">My searches</h2>
            <p className="text-[13px] leading-none text-[#475569]">Your saved searches and their alerts</p>
          </div>
          <button aria-label="Close" onClick={onClose} className="grid h-10 w-10 place-items-center rounded-full bg-[#F1F5F9] transition hover:bg-[#E2E8F0] active:scale-90">
            <X size={18} />
          </button>
        </div>

        <div className="mt-4 text-sm font-medium leading-5 text-[#475569]">Sessions ({sessions.length})</div>
        <ul className="mt-3 flex flex-1 flex-col gap-3 overflow-y-auto">
          {sessions.map((s) => (
            <li key={s.id} className="flex min-h-[95px] items-center gap-3.5 rounded-xl border border-[#E2E8F0] bg-white p-3.5 transition hover:shadow-sm">
              <div className="flex w-[47px] shrink-0 flex-col items-center gap-1.5 overflow-visible">
                <Toggle
                  checked={s.alerts}
                  onChange={(v) => setSessions((x) => x.map((y) => (y.id === s.id ? { ...y, alerts: v } : y)))}
                  label="Alerts"
                />
                <span className={`whitespace-nowrap text-[11px] font-medium leading-none ${s.alerts ? "text-[#0284D6]" : "text-[#94A3B8]"}`}>{s.alerts ? "Alerts on" : "Alerts off"}</span>
              </div>
              <div className="flex min-w-0 flex-1 flex-col gap-2">
                <div className="flex items-start justify-between gap-2">
                  <div className="flex min-w-0 flex-col gap-1">
                    <div className="truncate text-base font-semibold leading-none text-[#0F172A]">{s.name}</div>
                    <div className="text-[13px] leading-none text-[#475569]">{s.meta}</div>
                  </div>
                  <span className="flex shrink-0 items-center gap-1.5 rounded-full bg-[#EAF7FF] px-2.5 py-[5px] text-xs font-semibold leading-none text-[#0284D6]">
                    <img src="/figma/home/filter.svg" alt="" width={14} height={14} />
                    Filters {s.filters}
                  </span>
                </div>
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    {s.stays.map((st) => (
                      <span key={st} className="rounded-full bg-[#F1F5F9] px-[9px] py-[3px] text-xs font-medium leading-[15px] text-[#475569]">
                        {st}
                      </span>
                    ))}
                  </div>
                  <span className="text-xs leading-none text-[#94A3B8]">{s.when}</span>
                </div>
              </div>
              <button
                aria-label="Delete search"
                onClick={() => setSessions((x) => x.filter((y) => y.id !== s.id))}
                className="shrink-0 transition hover:scale-110 active:scale-90"
              >
                <img src="/figma/home/delete.svg" alt="" width={36} height={36} />
              </button>
            </li>
          ))}
        </ul>

        <button onClick={onNew} className="mt-3 flex h-12 w-full items-center justify-center gap-2.5 rounded-xl bg-brand py-3.5 text-[15px] font-semibold leading-none text-white transition hover:bg-[#0284D6] active:scale-[.99]">
          <img src="/figma/home/search.svg" alt="" width={20} height={20} />
          Initiate a new search
        </button>
      </aside>
    </div>
  );
}
