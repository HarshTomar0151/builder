"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import {
  ArrowRight,
  Building2,
  CalendarDays,
  ChevronDown,
  Crosshair,
  Home,
  KeyRound,
  Search,
} from "@/components/ui/Icons";
import type { StayType } from "@/lib/types";

const options: { key: StayType; label: string; icon: React.ReactNode }[] = [
  { key: "short", label: "Short term", icon: <CalendarDays size={18} /> },
  { key: "rent", label: "Rent", icon: <KeyRound size={18} /> },
  { key: "sale", label: "Buy", icon: <Home size={18} /> },
  { key: "new", label: "New project", icon: <Building2 size={18} /> },
];

/**
 * Figma "Home search card": width 1024, hug height (162), radius xl, padding 2xl (24),
 * gap lg (16), bg #FFFFFF, shadow 0 16 48 rgba(0,0,0,.2)
 */
export function HeroSearch() {
  const router = useRouter();
  const [type, setType] = useState<StayType>("rent");
  const [radiusMode, setRadiusMode] = useState(true);
  const [q, setQ] = useState("");

  const go = () => {
    const params = new URLSearchParams({ type });
    if (q.trim()) params.set("q", q.trim());
    router.push(`/explore?${params}`);
  };

  return (
    <div className="mx-auto flex w-full max-w-[1024px] flex-col gap-4 rounded-3xl bg-white p-6 shadow-[0_16px_48px_rgba(0,0,0,0.2)]">
      {/* row 1 — looking for */}
      <div className="flex flex-wrap items-center gap-3">
        <span className="text-xs font-bold uppercase leading-4 text-[#475569]">Looking for</span>

        {/* Residential: 157x40, pill, bg #EBFEFF */}
        <button className="flex h-10 items-center gap-2 rounded-full bg-[#EBFEFF] px-4 text-sm font-semibold leading-5 text-[#0aa0fc]">
          <Home size={20} /> Residential <ChevronDown size={18} />
        </button>

        <span className="h-6 w-px bg-[#E2E8F0]" />

        {/* Stay type pills: 149x40, pill, 1px border, py 9, px md-plus, gap 8 */}
        <div className="flex flex-wrap items-center gap-2">
          {options.map((o) => {
            const on = type === o.key;
            return (
              <button
                key={o.key}
                onClick={() => setType(o.key)}
                aria-pressed={on}
                className={`flex h-10 items-center gap-2 rounded-full border px-[14px] py-[9px] text-sm font-medium leading-5 text-[#0f172a] ${
                  on ? "border-[#0aa0fc] bg-[#EBFEFF]" : "border-[#E2E8F0] bg-white"
                }`}
              >
                <span className={on ? "text-[#0aa0fc]" : "text-[#475569]"}>{o.icon}</span>
                {o.label}
                <span
                  className={`grid h-5 w-5 place-items-center rounded-full border-[1.5px] ${
                    on ? "border-[#0aa0fc]" : "border-[#CBD5E1]"
                  }`}
                >
                  {on && <span className="h-2.5 w-2.5 rounded-full bg-[#0aa0fc]" />}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* row 2 — switch + search */}
      <div className="flex items-center gap-3">
        {/* Switch to radius search: 173x50, pill, bg #1E293B, py 8, pr 20, pl 8, gap 10 */}
        <button
          onClick={() => setRadiusMode((m) => !m)}
          className="flex h-[50px] shrink-0 items-center gap-2.5 rounded-full bg-[#1E293B] py-2 pl-2 pr-5 text-left"
        >
          {/* Icon circle 34x34, bg white 14% */}
          <span className="grid h-[34px] w-[34px] place-items-center rounded-full bg-white/[0.14] text-white">
            <Crosshair size={18} />
          </span>
          <span>
            <span className="block text-[10px] font-semibold uppercase leading-[14px] text-[#94A3B8]">
              Switch to
            </span>
            <span className="block text-[15px] font-bold leading-5 text-white">
              {radiusMode ? "Radius search" : "City search"}
            </span>
          </span>
        </button>

        <span className="h-6 w-px bg-[#E2E8F0]" />

        {/* Search input: fill x 58, pill, bg #F1F5F9, border #E2E8F0, py 6 pr 6 pl 20, gap 12 */}
        <form
          className="flex h-[58px] min-w-0 flex-1 items-center gap-3 rounded-full border border-[#E2E8F0] bg-[#F1F5F9] py-1.5 pl-5 pr-1.5"
          onSubmit={(e) => {
            e.preventDefault();
            go();
          }}
        >
          <Search size={20} className="shrink-0 text-[#475569]" />
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Enter city or neighborhood to search"
            className="min-w-0 flex-1 bg-transparent text-base leading-6 text-[#0f172a] outline-none placeholder:text-[#94A3B8]"
          />
          <button
            type="submit"
            aria-label="Search"
            className="grid h-[44px] w-[44px] shrink-0 place-items-center rounded-full bg-[#0aa0fc] text-white hover:bg-[#0889d6]"
          >
            <ArrowRight size={20} />
          </button>
        </form>
      </div>
    </div>
  );
}
