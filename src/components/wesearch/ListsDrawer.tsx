"use client";
/* eslint-disable @next/next/no-img-element */
import { useState } from "react";
import { lists, members, type WishList } from "@/lib/wesearch-data";
import { StarIcon, ChevRight, ClockIcon, HeartFill, EditIcon, PlusIcon } from "./WeIcons";

function Cover({ l, size = 52 }: { l: WishList; size?: number }) {
  return (
    <span className="relative shrink-0" style={{ width: size, height: size }}>
      <span className="block h-full w-full rounded-[10px]" style={{ background: `linear-gradient(135deg,${l.tint[0]},${l.tint[1]})`, opacity: l.removed ? 0.55 : 1 }} />
      {l.id === "dream" && <img src="/figma/ad67d24ad849f7c3.png" alt="" className="absolute inset-0 h-full w-full rounded-[10px] object-cover" />}
      {l.badge ? (
        <span className="absolute -right-1.5 -top-1.5 grid h-4 min-w-4 place-items-center rounded-full border border-white bg-[#EF4444] px-1 text-[9px] font-bold leading-none text-white">{l.badge}</span>
      ) : null}
    </span>
  );
}

const chip = "rounded-full px-2 py-0.5 text-[11px] font-semibold leading-none";

function People({ n }: { n: number }) {
  if (!n) return null;
  return (
    <span className="flex items-center">
      <span className="flex -space-x-1.5">
        {members.slice(0, n).map((m) => (
          <span key={m.id} className="grid h-7 w-7 place-items-center rounded-full border-2 border-white text-[10px] font-bold text-white" style={{ background: m.color }}>
            {m.name[0]}
          </span>
        ))}
      </span>
      <span className="ml-1.5 grid h-7 w-7 place-items-center rounded-full border border-dashed border-[#01A3FE] text-[#01A3FE]">
        <PlusIcon size={11} />
      </span>
    </span>
  );
}

/**
 * Wishlist 1.2 — lists drawer. Hangs under the workspace bar, 360 wide,
 * opened with the burger button. "Create New List" opens modal 1.4.
 */
export function ListsDrawer({ activeId, onPick, onCreate, onClose }: { activeId: string; onPick: (id: string) => void; onCreate: () => void; onClose: () => void }) {
  const [def, setDef] = useState(activeId);
  return (
    <>
      <div className="absolute inset-0 z-30 bg-[#0F172A]/40" onClick={onClose} />
      <aside className="absolute left-0 top-0 z-40 flex h-[664px] w-[360px] flex-col gap-4 rounded-br-2xl bg-white p-6 shadow-[0_2px_8px_rgba(0,0,0,.15)]">
        <div className="grid grid-cols-2 gap-3">
          <div className="relative h-[112px] rounded-2xl border border-[#E2E8F0] bg-[#EBFEFF] p-4">
            <span className="absolute right-3 top-3 grid h-7 w-7 place-items-center rounded-full bg-white shadow-sm"><HeartFill size={14} /></span>
            <div className="mt-3 text-[28px] font-bold leading-9 text-[#0284D6]">89</div>
            <div className="text-xs leading-[18px] text-black">Total saved</div>
          </div>
          <div className="relative h-[112px] rounded-2xl border border-[#E2E8F0] bg-white p-4">
            <span className="absolute right-3 top-3 text-[#475569]"><ClockIcon size={18} /></span>
            <div className="mt-3 text-[28px] font-bold leading-9 text-black">2,340</div>
            <div className="text-xs leading-[18px] text-black">Recently visited</div>
          </div>
        </div>

        <div>
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-bold leading-4 tracking-wide text-[#475569]">MY LISTS</span>
            <button className="flex items-center gap-1 text-xs font-medium leading-4 text-[#0284D6] hover:underline"><EditIcon size={12} /> Edit</button>
          </div>
          <div className="mt-2 text-[11px] leading-4 text-[#64748B]">
            Default list: {lists.find((l) => l.id === def)?.name} · <button onClick={() => setDef(activeId)} className="font-medium text-[#0284D6] hover:underline">Change</button>
          </div>
        </div>

        <div className="flex min-h-0 flex-1 flex-col gap-2.5 overflow-y-auto">
          {lists.map((l) => {
            const on = l.id === activeId;
            return (
              <button
                key={l.id}
                disabled={l.removed}
                onClick={() => onPick(l.id)}
                className={`flex h-20 shrink-0 items-center gap-3 rounded-2xl border p-3 text-left transition ${on ? "border-[#01A3FE] bg-[#EBFEFF]" : "border-[#E2E8F0] bg-white hover:bg-[#F8FAFC]"} ${l.removed ? "cursor-not-allowed opacity-70" : ""}`}
              >
                <Cover l={l} />
                <span className="min-w-0 flex-1">
                  <span className={`block truncate text-sm font-semibold leading-[22px] ${l.removed ? "text-[#64748B]" : "text-[#0F172A]"}`}>{l.name}</span>
                  <span className="mt-1 flex items-center gap-1.5">
                    {l.removed ? (
                      <>
                        <span className={`${chip} bg-[#FEE2E2] text-[#DC2626]`}>Removed</span>
                        <span className="text-[10px] leading-4 text-[#94A3B8]">No access</span>
                      </>
                    ) : (
                      <>
                        <span className={`${chip} ${l.role === "Admin" ? "bg-[#EDE9FE] text-[#7C3AED]" : "bg-[#E0F2FE] text-[#0284D6]"}`}>{l.role}</span>
                        {l.isPrivate ? <span className="text-[10px] leading-4 text-[#64748B]">Private</span> : <People n={l.people} />}
                      </>
                    )}
                  </span>
                </span>
                <span className="flex flex-col items-end gap-1.5">
                  <span className={`grid h-[22px] w-7 place-items-center rounded-full text-[11px] font-bold leading-none ${on ? "bg-[#CCFAFF] text-[#0284D6]" : "bg-[#CCFAFF] text-[#0284D6]"}`}>{l.count}</span>
                  <StarIcon size={16} filled={def === l.id} color={def === l.id ? "#F59E0B" : "#94A3B8"} />
                </span>
                <ChevRight size={14} className="text-[#94A3B8]" />
              </button>
            );
          })}
        </div>

        <button onClick={onCreate} className="flex h-12 shrink-0 items-center justify-center gap-2 rounded-xl bg-[#01A3FE] text-sm font-medium leading-5 text-white transition hover:bg-[#0291E3] active:scale-[.98]">
          <PlusIcon size={16} /> Create New List
        </button>
      </aside>
    </>
  );
}
