"use client";

import { Search } from "@/components/ui/Icons";

/** Figma 6.2 — Empty results: icon 72 (bg-brand-soft), title 20/28 bold, body 14/20, button 116 x 44 */
export function EmptyState({ onClear }: { onClear: () => void }) {
  return (
    <div className="mx-auto flex w-[312px] flex-col items-center py-24 text-center">
      <span className="grid h-[72px] w-[72px] place-items-center rounded-full bg-[#EBFEFF] text-brand">
        <Search size={28} strokeWidth={2} />
      </span>
      <h2 className="mt-4 text-xl font-bold leading-7 text-[#0F172A]">Nothing matches your search</h2>
      <p className="mt-1 text-sm leading-5 text-[#475569]">Try removing a filter or searching a wider area.</p>
      <button onClick={onClear} className="mt-4 h-11 rounded-lg bg-brand px-6 text-sm font-medium leading-5 text-white hover:bg-brand-dark">
        Clear filters
      </button>
    </div>
  );
}

/** Figma 6.3 — Loading skeleton: 4 rows of 1100 x 318 */
export function SkeletonList() {
  const bar = (w: number, h: number, extra = "") => (
    <div className={`animate-pulse rounded-md bg-[#EDF2FA] ${extra}`} style={{ width: w, height: h }} />
  );
  return (
    <div className="space-y-4" aria-busy>
      {[0, 1, 2, 3].map((i) => (
        <div key={i} className="relative h-[318px] rounded-lg border-[0.8px] border-[#E7E7E7] bg-white">
          <div className="absolute left-[14px] top-[13px] h-[295px] w-[275px] animate-pulse rounded-lg bg-[#EDF2FA]" />
          <div className="absolute left-[311px] top-[33px] space-y-[18px]">
            {bar(300, 22)}
            {bar(260, 12)}
            {bar(314, 41, "rounded-lg")}
            {bar(150, 38, "rounded-lg")}
            {bar(120, 12)}
            {bar(364, 60, "rounded-xl")}
          </div>
          <div className="absolute left-[835px] top-[11px] h-[293px] w-[255px] animate-pulse rounded-lg bg-[#EDF2FA]/70">
            <div className="absolute left-[18px] top-[20px]">{bar(96, 12, "!bg-white/70")}</div>
            {[66, 124, 182, 240].map((t) => (
              <div key={t} className="absolute left-[72px]" style={{ top: t - 11 }}>
                {bar(110, 12, "!bg-white/70")}
                <div className="mt-1.5">{bar(60, 10, "!bg-white/70")}</div>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

/** Figma 3.17 — "Updating your radius…" card (the Keren video is replaced by an animated radar) */
export function UpdatingOverlay() {
  return (
    <div className="fixed inset-0 z-[80] grid place-items-center bg-[#0F172A]/75">
      <div className="flex w-[340px] flex-col items-center gap-[14px] rounded-3xl bg-white p-5 text-center shadow-[0_24px_60px_rgba(15,23,41,.25)]">
        <div
          className="relative h-[300px] w-[300px] overflow-hidden rounded-2xl bg-[#CFE0D4] bg-cover bg-center"
          style={{ backgroundImage: "url(/figma/7e2720b876ff902a.png)" }}
        >
          <div className="absolute inset-0 bg-[#7FA3B5]/40" />
          {[0, 1, 2, 3].map((i) => (
            <span
              key={i}
              className="absolute left-1/2 top-1/2 h-[280px] w-[280px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/70 bg-white/20"
              style={{ animation: `lm-ring 2.4s ease-out ${i * 0.6}s infinite` }}
            />
          ))}
          <span className="absolute left-1/2 top-1/2 h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand ring-4 ring-white" />
        </div>
        <div className="text-lg font-bold leading-[23px] text-[#0F172A]">Updating your radius…</div>
        <div className="-mt-1 text-[13px] leading-4 text-[#475569]">Finding listings around your center point</div>
      </div>
    </div>
  );
}
