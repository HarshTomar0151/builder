"use client";

import { useRef, useState } from "react";
import { Fi, FiMask, type FiName } from "../ui/Fi";
import type { FilterChip, SortKey, ViewMode } from "@/lib/types";
import { sortOptions } from "@/lib/mock-data";
import { Toggle } from "../ui/Toggle";
import { useClickOutside } from "../ui/useClickOutside";

interface Props {
  title: string;
  subtitle: string;
  alerts: boolean;
  /** clicking the "Alerts on" text opens the My searches sheet (OV7) */
  onOpenSearches?: () => void;
  onAlerts: (v: boolean) => void;
  view: ViewMode;
  onView: (v: ViewMode) => void;
  sort: SortKey;
  onSort: (s: SortKey) => void;
  chips: FilterChip[];
  onRemoveChip: (id: string) => void;
  onOpenFilters: () => void;
}

const views: { key: ViewMode; label: string; icon: FiName }[] = [
  { key: "list", label: "List", icon: "list" },
  { key: "split", label: "Split", icon: "mapGray" },
  { key: "map", label: "Map", icon: "grid" },
];

export function Toolbar(p: Props) {
  const [sortOpen, setSortOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  useClickOutside(ref, () => setSortOpen(false), sortOpen);
  const sortLabel = sortOptions.find((o) => o.key === p.sort)!.label;

  return (
    <div className="mx-auto w-full max-w-[1100px] px-6 lg:px-0">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          {/* Booking/Heading 20/28 bold #1E293B */}
          <h1 className="text-xl font-bold leading-7 text-[#1E293B]">
            {p.title}
          </h1>
          {/* 14/20 500 #475569 */}
          <p className="text-sm font-medium leading-5 text-[#475569]">
            {p.subtitle}
          </p>
        </div>

        <div className="flex items-center gap-3 text-sm font-medium">
          {/* Alerts toggle: 139x44, radius 999, 1px #CBD5E1, pl 12 pr 16, gap 10 */}
          <div className="flex h-11 items-center gap-2.5 rounded-full border border-[#CBD5E1] bg-white pl-3 pr-4 leading-none text-[#334155]">
            <Toggle checked={p.alerts} onChange={p.onAlerts} label="Alerts" />
            <button type="button" onClick={p.onOpenSearches} className="hover:text-brand">
              Alerts {p.alerts ? "on" : "off"}
            </button>
          </div>

          {/* View toggle: 277x46, radius 14, padding 4, gap 2, bg #F1F5F9 */}
          <div className="flex items-center gap-0.5 rounded-[14px] bg-[#F1F5F9] p-1">
            {views.map((v) => {
              const on = p.view === v.key;
              return (
                <button
                  key={v.key}
                  onClick={() => p.onView(v.key)}
                  className={`flex h-[38px] items-center gap-2 rounded-[11px] py-[9px] pl-4 pr-[18px] leading-5 ${
                    on
                      ? "bg-white text-brand shadow-[0_4px_14px_rgba(15,23,41,0.08)]"
                      : "text-[#64748B] hover:text-[#1E293B]"
                  }`}
                >
                  <FiMask name={v.icon} size={18} color={on ? "#01A3FE" : "#64748B"} />
                  {v.label}
                </button>
              );
            })}
          </div>

          <div ref={ref} className="relative">
            <button
              onClick={() => setSortOpen((o) => !o)}
              className="flex h-11 items-center gap-2 rounded-full border border-[#CBD5E1] bg-white px-4 leading-5 text-[#334155]"
            >
              <Fi name="sort" size={16} />
              Sort by: {sortLabel.startsWith("Price") ? "Price" : sortLabel}
              <Fi name="chevronDown" size={16} />
            </button>
            {sortOpen && (
              <ul className="absolute right-0 top-full z-40 mt-2 flex w-[240px] flex-col gap-0.5 rounded-xl border border-[#CBD5E1] bg-white p-2 shadow-xl">
                {sortOptions.map((o) => (
                  <li key={o.key}>
                    <button
                      onClick={() => {
                        p.onSort(o.key);
                        setSortOpen(false);
                      }}
                      className={`flex w-full items-center justify-between rounded-lg px-3 py-2.5 text-left text-[#334155] hover:bg-[#F1F3F6] ${
                        o.key === p.sort ? "bg-[#F1F3F6] font-semibold" : ""
                      }`}
                    >
                      {o.label}
                      {o.key === p.sort && <Fi name="check" size={16} />}
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </div>

      <FilterChips {...p} />
    </div>
  );
}

export function FilterChips({
  chips,
  onRemoveChip,
  onOpenFilters,
  floating,
}: Pick<Props, "chips" | "onRemoveChip" | "onOpenFilters"> & { floating?: boolean }) {
  return (
    <div className={`flex flex-wrap items-center gap-3 text-sm font-medium ${floating ? "" : "mt-2"}`}>
      <button
        onClick={onOpenFilters}
        className="flex h-11 items-center gap-2 rounded-full border border-[#CBD5E1] bg-white pl-4 pr-3.5 leading-5 text-[#334155]"
      >
        <Fi name="sliders" size={18} /> Filters
        <span className="grid h-5 min-w-5 place-items-center rounded-full bg-brand px-1 text-xs font-bold text-white">
          {chips.length}
        </span>
      </button>
      {chips.map((c) => (
        <span
          key={c.id}
          className="flex h-11 items-center gap-2 rounded-full border border-[#CBD5E1] bg-white pl-4 pr-3.5 leading-5 text-[#334155]"
        >
          {c.label}
          <button aria-label={`Remove ${c.label}`} onClick={() => onRemoveChip(c.id)}>
            <Fi name="x" size={16} />
          </button>
        </span>
      ))}
    </div>
  );
}
