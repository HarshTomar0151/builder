"use client";
/* eslint-disable @next/next/no-img-element */

import { useState } from "react";
import { Modal } from "../ui/Modal";
import { Pi } from "../property/Pi";
import { usePlaces } from "@/lib/places-context";

/**
 * Figma "Locations nearby 2.2 · Center point: choose from saved places / live location / add new".
 * 480 wide, radius 16, padding 24, gap 14. Rows hug 73.6, radius 8, border 0.8 #E7E7E7; hover = brand border + #EBFEFF.
 */
const photoOf: Record<string, string> = {
  live: "/figma/property/place-workplace.png",
  office: "/figma/property/place-office.png",
  university: "/figma/1b78b1677ade5599.png",
  home: "/figma/property/thumb1.png",
  gym: "/figma/property/place-gym.png",
  cafe: "/figma/property/place-cafe.png",
};
const badgeOf: Record<string, { icon: string; bg: string }> = {
  cafe: { icon: "cat-cafe.svg", bg: "#FFEDD5" },
  gym: { icon: "cat-gym.svg", bg: "#FCE7F3" },
};

export function CenterPointModal({ onClose, onApply }: { onClose: () => void; onApply: (id: string) => void }) {
  const { centers, centerId, openAdd } = usePlaces();
  const [sel, setSel] = useState(centerId);
  const [q, setQ] = useState("");
  const list = centers.filter((c) => `${c.name} ${c.address}`.toLowerCase().includes(q.trim().toLowerCase()));
  return (
    <Modal onClose={onClose} className="flex w-full max-w-[480px] flex-col gap-3.5 rounded-2xl p-6 shadow-[0_2px_8px_rgba(0,0,0,.15)]">
      <div>
        <h2 className="text-xl font-bold leading-7 text-[#0F172A]">Select center point</h2>
        <p className="text-xs leading-[18px] text-[#475569]">Choose 1 place to search around</p>
      </div>
      <input
        value={q}
        onChange={(e) => setQ(e.target.value)}
        placeholder="Search your saved places"
        className="h-10 w-full rounded-lg bg-[#F1F5F9] px-3 py-2.5 text-sm leading-5 text-[#0F172A] outline-none placeholder:text-[#94A3B8] focus:ring-2 focus:ring-brand/30"
      />
      <ul className="flex max-h-[380px] flex-col gap-3.5 overflow-y-auto">
        {list.length === 0 && <li className="py-4 text-center text-xs text-[#64748B]">No saved place matches “{q}”.</li>}
        {list.map((c) => {
          const on = c.id === sel;
          const b = badgeOf[c.id];
          return (
            <li key={c.id}>
              <button
                type="button"
                aria-pressed={on}
                onClick={() => setSel(c.id)}
                className="flex w-full items-center gap-3 rounded-lg border-[0.8px] border-[#E7E7E7] bg-white p-3 text-left transition hover:border-brand hover:bg-[#EBFEFF]"
              >
                <span className="relative h-12 w-12 shrink-0">
                  <img src={photoOf[c.id] ?? "/figma/property/place-cafe.png"} alt="" className="h-12 w-12 rounded-full object-cover" />
                  {b && (
                    <span className="absolute -bottom-1 -right-1 grid h-[22px] w-[22px] place-items-center rounded-full border-2 border-white" style={{ background: b.bg }}>
                      <Pi name={b.icon} size={12} />
                    </span>
                  )}
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-sm font-medium leading-5 text-[#0F172A]">{c.name}</span>
                  <span className="block truncate text-xs leading-[18px] text-[#475569]">{c.address}</span>
                </span>
                <span className={`grid h-[22px] w-[22px] shrink-0 place-items-center rounded-[4px] border-[1.5px] transition ${on ? "border-brand bg-brand" : "border-[#CBD5E1] bg-white"}`}>
                  {on && (
                    <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden>
                      <path d="M2.5 6.2 5 8.6l4.5-5" stroke="#fff" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  )}
                </span>
              </button>
            </li>
          );
        })}
      </ul>
      <button
        type="button"
        onClick={() => {
          onClose();
          openAdd();
        }}
        className="h-11 w-full rounded-lg border border-dashed border-[#0284D6] px-4 text-sm font-medium leading-5 text-[#0284D6] transition hover:bg-[#EBFEFF]"
      >
        + Add new place
      </button>
      <div className="flex items-center justify-between">
        <span className="text-xs leading-[18px] text-[#475569]">1 of {centers.length} selected</span>
        <button type="button" onClick={() => onApply(sel)} className="h-11 rounded-[4px] bg-brand px-5 text-sm font-medium leading-5 text-white transition hover:bg-brand-dark active:scale-[.98]">
          Apply
        </button>
      </div>
    </Modal>
  );
}
