"use client";

import { useRef, useState } from "react";
import { Fi } from "../ui/Fi";
import type { StayType } from "@/lib/types";
import { stayTypeLabels } from "@/lib/mock-data";
import { cities, lastSearches } from "@/lib/places";
import { usePlaces } from "@/lib/places-context";
import { useClickOutside } from "../ui/useClickOutside";
import { CenterDropdown } from "./CenterDropdown";

export type SearchMode = "radius" | "city";

interface Props {
  stayType: StayType;
  onStayType: (t: StayType) => void;
  mode: SearchMode;
  onMode: (m: SearchMode) => void;
  /** slider ticks (km) and the current value */
  steps: number[];
  radiusKm: number;
  onRadius: (km: number) => void;
  /** "Edit radius" popover: new max (km) */
  onMaxRadius: (max: number) => void;
  city: string;
  onCity: (c: string) => void;
  onSearch: () => void;
  floating?: boolean;
  /** Home variant: 3px #10D1FC border with glow */
  home?: boolean;
}

type Open = null | "stay" | "mode" | "center" | "radius" | "city";

/** Segment: 40px icon circle (bg #F1F5F9) + title 14/20 500 #1E293B + sub 14/20 500 #64748B */
function Segment({ icon, title, sub }: { icon: React.ReactNode; title: string; sub: string }) {
  return (
    <div className="flex min-w-0 flex-1 items-center gap-3 px-[18px]">
      <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-[#F1F5F9]">{icon}</span>
      <div className="min-w-0 flex-1 text-left text-sm font-medium leading-5">
        <div className="truncate text-[#1E293B]">{title}</div>
        <div className="truncate text-[#64748B]">{sub}</div>
      </div>
      <Fi name="chevronSm" size={11} height={6} />
    </div>
  );
}

const menu =
  "absolute z-50 rounded-xl bg-white shadow-[0_2px_8px_rgba(0,0,0,.15)]";

/**
 * Figma "Search by Radius / City": 1100 x 89, radius 24, 2px #01A3FE border, padding 8 / 24.
 * Segments are 200 / 255 / 250 wide with 2px brand dividers; Search button 110 x 56.
 * Overlaps the 234px header by 36px (top 198).
 */
export function SearchBar(p: Props) {
  const { centers, centerId, setCenterId } = usePlaces();
  const [open, setOpen] = useState<Open>(null);
  const [maxDraft, setMaxDraft] = useState("");
  const ref = useRef<HTMLDivElement>(null);
  useClickOutside(ref, () => setOpen(null), open !== null);
  const toggle = (o: Exclude<Open, null>) => setOpen((x) => (x === o ? null : o));

  const center = centers.find((c) => c.id === centerId) ?? centers[0];
  const idx = Math.max(0, p.steps.findIndex((s) => s >= p.radiusKm));
  const q = p.city.trim().toLowerCase();
  const found = q ? cities.filter((c) => c.name.toLowerCase().includes(q.slice(0, 3))) : [];

  return (
    <div
      ref={ref}
      className={`relative mx-auto flex h-[89px] w-full max-w-[1100px] items-stretch rounded-3xl bg-white px-6 py-2 ${
        p.home ? "lm-home-search border-[3px] border-[#10D1FC] shadow-[0_0_18px_#10D1FC]" : "border-2 border-brand shadow-lg"
      } ${
        p.floating ? "" : "-mt-9"
      }`}
    >
      {/* Stay type — 200 */}
      <button className="flex w-[199px] shrink-0 items-center border-r-2 border-brand" onClick={() => toggle("stay")}>
        <Segment icon={<Fi name="key" size={18} />} title={p.stayType === "new" ? "Project" : stayTypeLabels[p.stayType]} sub="Stay type" />
      </button>
      {open === "stay" && (
        <div className={`${menu} left-6 top-[82px] w-[260px] border border-[#B3E4FF] p-[9px]`}>
          <div className="px-2 pb-1.5 pt-1 text-[11px] font-bold tracking-wide text-[#64748B]">STAY TYPE</div>
          {(["rent", "sale"] as StayType[]).map((t) => {
            const on = t === p.stayType;
            return (
              <button
                key={t}
                onClick={() => {
                  p.onStayType(t);
                  setOpen(null);
                }}
                className={`mb-1 flex h-[48px] w-full items-center gap-3 rounded-lg border px-2 text-left text-sm ${
                  on ? "border-brand bg-[#EBFEFF] font-bold text-[#0F172A]" : "border-transparent font-medium text-[#1E293B] hover:bg-[#F8FAFC]"
                }`}
              >
                <span className={`grid h-8 w-8 place-items-center rounded-lg ${on ? "bg-white" : "bg-[#F1F5F9]"}`}>
                  <Fi name={t === "rent" ? "key" : "homeBlue"} size={16} />
                </span>
                <span className="flex-1">{stayTypeLabels[t]}</span>
                {on && <Fi name="check" size={14} />}
              </button>
            );
          })}
          <div className="mt-1 rounded-[10px] bg-[#EAF7FF] p-2.5 text-[11px] leading-4 text-[#475569]">
            <div className="text-xs font-bold text-[#0A78E0]">+ Coming soon to the platform</div>
            <div className="mt-1 pl-3">
              Soon, you’ll also find new developments, short-term rentals, sublets, and homes offered in exchange for pet care.
            </div>
          </div>
        </div>
      )}

      {/* Search mode — 255 */}
      <button className="flex w-[255px] shrink-0 items-center border-r-2 border-brand" onClick={() => toggle("mode")}>
        <Segment
          icon={<Fi name="swap" size={15} height={14} />}
          title={p.mode === "radius" ? "Search by Radius" : "Search by City"}
          sub="Search mode"
        />
      </button>
      {open === "mode" && (
        <div className={`${menu} left-[254px] top-[82px] w-[290px] border border-[#E2E8F0] p-[9px]`}>
          <div className="px-2 pb-1.5 pt-1 text-[11px] font-bold tracking-wide text-[#64748B]">SEARCH MODE</div>
          {(
            [
              ["radius", "Search by Radius", "Around one center point"],
              ["city", "Search by Cities", "Pick one or more cities"],
            ] as const
          ).map(([k, t, s]) => {
            const on = p.mode === k;
            return (
              <button
                key={k}
                onClick={() => {
                  p.onMode(k);
                  setOpen(null);
                }}
                className={`mb-1 flex h-[50px] w-full items-center gap-3 rounded-lg border px-2 text-left ${
                  on ? "border-brand bg-[#EBFEFF]" : "border-transparent hover:bg-[#F8FAFC]"
                }`}
              >
                <span className="grid h-8 w-8 place-items-center rounded-lg bg-white shadow-[0_0_0_1px_#E2E8F0]">
                  <Fi name={k === "radius" ? "swap" : "pin"} size={k === "radius" ? 15 : 12} height={k === "radius" ? 14 : 16} />
                </span>
                <span className="flex-1">
                  <span className="block text-sm font-bold leading-[18px] text-[#0F172A]">{t}</span>
                  <span className="block text-xs leading-[15px] text-[#64748B]">{s}</span>
                </span>
                {on && <Fi name="check" size={14} />}
              </button>
            );
          })}
        </div>
      )}

      {p.mode === "radius" ? (
        <>
          {/* Center point — 250 */}
          <button className="flex w-[250px] shrink-0 items-center border-r-2 border-brand" onClick={() => toggle("center")}>
            <Segment icon={<Fi name="pin" size={12} height={16} />} title={`Around ${center.name}`} sub="Center point · radius" />
          </button>
          {open === "center" && (
            <CenterDropdown
              className="absolute left-[479px] top-[82px] z-50"
              onSelect={(id) => {
                setCenterId(id);
                setOpen(null);
              }}
            />
          )}

          {/* radius slider */}
          <div className="relative flex min-w-0 flex-1 items-center gap-4 pl-6">
            <div className="flex-1">
              <div className="flex items-center justify-between leading-4">
                <span className="text-xs font-bold text-[#1E293B]">Radius</span>
                <button
                  type="button"
                  onClick={() => {
                    setMaxDraft(String(p.steps[p.steps.length - 1]));
                    toggle("radius");
                  }}
                  className="text-base font-medium leading-5 text-brand hover:underline"
                >
                  {p.radiusKm.toFixed(1)} km
                </button>
              </div>
              <input
                aria-label="Radius"
                type="range"
                min={0}
                max={p.steps.length - 1}
                step={1}
                value={idx}
                onChange={(e) => p.onRadius(p.steps[+e.target.value])}
                className="lm-range my-1.5 block w-full"
                style={{ ["--p" as string]: `${(idx / Math.max(1, p.steps.length - 1)) * 100}%` }}
              />
              <div className="flex justify-between text-xs leading-[18px] text-[#64748B]">
                {p.steps.map((r, i) => (
                  <span key={r} className={i === idx ? "font-bold text-[#1E293B]" : ""}>
                    {r} km
                  </span>
                ))}
              </div>
            </div>
            <button
              onClick={p.onSearch}
              className="h-14 w-[110px] shrink-0 rounded-full bg-brand text-sm font-bold text-white hover:bg-brand-dark"
            >
              Search
            </button>
          </div>

          {open === "radius" && (
            <div className={`${menu} right-[203px] top-[80px] w-[260px] border border-[#E2E8F0] p-[17px]`}>
              <div className="text-[11px] font-bold tracking-wide text-[#64748B]">MAX RADIUS</div>
              <div className="mt-2.5 flex h-12 items-center rounded-xl border-2 border-brand px-3.5">
                <input
                  autoFocus
                  inputMode="numeric"
                  value={maxDraft}
                  onChange={(e) => setMaxDraft(e.target.value.replace(/[^0-9.]/g, ""))}
                  className="min-w-0 flex-1 bg-transparent text-lg font-medium text-[#0F172A] outline-none"
                />
                <span className="text-sm text-[#64748B]">km</span>
              </div>
              <p className="mt-2.5 text-[11px] leading-[15px] text-[#475569]">
                Type any distance, up to 50 km. The slider scales to fit your maximum.
              </p>
              <button
                onClick={() => {
                  const v = Math.min(50, Math.max(1, Math.round(parseFloat(maxDraft) || 20)));
                  p.onMaxRadius(v);
                  setOpen(null);
                }}
                className="mt-3 h-11 w-full rounded-full bg-brand text-sm font-bold text-white hover:bg-brand-dark"
              >
                Apply
              </button>
            </div>
          )}
        </>
      ) : (
        <>
          {/* city field */}
          <div className="flex min-w-0 flex-1 items-center gap-3 pl-6 pr-4">
            <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-[#F1F5F9]">
              <Fi name="pin" size={12} height={16} />
            </span>
            <div className="min-w-0 flex-1">
              <input
                value={p.city}
                onFocus={() => setOpen("city")}
                onChange={(e) => {
                  p.onCity(e.target.value);
                  setOpen("city");
                }}
                placeholder="Search city or neighborhood"
                className="block w-full bg-transparent text-sm font-medium leading-5 text-[#1E293B] outline-none placeholder:text-[#1E293B]"
              />
              {p.city ? (
                <div className="text-sm font-medium leading-5 text-[#64748B]">City</div>
              ) : (
                <div className="mt-0.5 flex items-center gap-1.5 text-[10px] leading-4 text-[#64748B]">
                  Last searches
                  {lastSearches.map((s) => (
                    <button
                      key={s}
                      onClick={() => {
                        p.onCity(s);
                        setOpen(null);
                      }}
                      className="flex items-center gap-1 rounded-full border border-[#B3E4FF] bg-[#EBFEFF] px-2 py-px font-medium text-brand"
                    >
                      <Fi name="pin" size={7} height={9} /> {s}
                    </button>
                  ))}
                </div>
              )}
            </div>
            <button onClick={p.onSearch} className="h-14 w-[110px] shrink-0 rounded-full bg-brand text-sm font-bold text-white hover:bg-brand-dark">
              Search
            </button>
          </div>
          {open === "city" && found.length > 0 && (
            <div className={`${menu} left-[479px] top-[66px] w-[487px] border border-[#E2E8F0] p-[9px]`}>
              <div className="px-2 pb-1.5 pt-1 text-[11px] font-bold tracking-wide text-[#64748B]">CITIES</div>
              {found.map((c, i) => (
                <button
                  key={c.id}
                  onClick={() => {
                    p.onCity(c.name);
                    setOpen(null);
                  }}
                  className={`mb-1 flex h-[49px] w-full items-center gap-3 rounded-lg border px-2 text-left ${
                    i === 0 ? "border-brand bg-[#EBFEFF]" : "border-transparent hover:bg-[#F8FAFC]"
                  }`}
                >
                  <span className="grid h-8 w-8 place-items-center rounded-lg bg-white shadow-[0_0_0_1px_#E2E8F0]">
                    <Fi name="pin" size={12} height={16} />
                  </span>
                  <span>
                    <span className="block text-sm font-bold leading-[18px] text-[#1E293B]">{c.name}</span>
                    <span className="block text-xs leading-[15px] text-[#64748B]">{c.meta}</span>
                  </span>
                </button>
              ))}
            </div>
          )}
        </>
      )}
    </div>
  );
}
