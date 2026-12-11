"use client";

import type { NearbyPlace } from "@/lib/types";
import { Fi, FiMask, type FiName } from "../ui/Fi";
import { usePlaces } from "@/lib/places-context";

const icons: Record<NearbyPlace["icon"], FiName> = {
  beach: "beach",
  train: "train",
  school: "school",
  university: "school",
};

const EditBtn = ({ label, onClick, top }: { label: string; onClick: () => void; top: number }) => (
  <button
    aria-label={label}
    title={label}
    onClick={onClick}
    style={{ top }}
    className="absolute right-3 z-10 grid h-[26px] w-[26px] place-items-center rounded-full border border-brand bg-[#EBFEFF] hover:bg-white"
  >
    <Fi name="pencil" size={14} />
  </button>
);

/** distance + route diamond; hovering the diamond shows the "Check directions on Google" tooltip */
function DistanceRow({ d }: { d: string }) {
  return (
    <div className="flex items-center gap-1.5 text-xs leading-[22px] text-[#475569]">
      {d}
      <a
        href="https://www.google.com/maps"
        target="_blank"
        rel="noreferrer"
        onClick={(e) => e.stopPropagation()}
        aria-label="Check directions on Google"
        className="group/dir relative grid h-[22px] w-[22px] place-items-center"
      >
        <Fi name="nav" size={14} />
        <span className="pointer-events-none absolute left-1/2 top-full z-30 mt-1.5 hidden -translate-x-1/2 whitespace-nowrap rounded-lg bg-[#1E293B] px-3 py-2 text-xs font-bold text-white shadow-lg group-hover/dir:block">
          Check directions on Google
        </span>
      </a>
    </div>
  );
}

/** Figma "Locations nearby": 255 wide, radius 8, border #E7E7E7, bg #F8FAFC, padding 18 */
export function NearbyPanel({ places }: { places: NearbyPlace[] }) {
  const { openAdd, openCategories, openClosest, openSelect, openDetails } = usePlaces();
  const saved = places.find((p) => p.icon === "university");
  const rest = places.filter((p) => p.icon !== "university");

  return (
    <aside className="relative h-[293px] w-[255px] shrink-0 rounded-lg border border-[#E7E7E7] bg-[#F8FAFC] p-[18px] [&:has(img)]:bg-[#FBFDFF]">
      <div className="text-xs font-bold leading-[18px] text-[#64748B]">Locations nearby</div>

      <EditBtn label="Edit saved places" top={50} onClick={() => openSelect(!saved)} />
      <EditBtn label="Change categories" top={98} onClick={openCategories} />

      {saved ? (
        <div role="button" tabIndex={0} onClick={() => openDetails("university")} onKeyDown={(e) => e.key === "Enter" && openDetails("university")} className="mt-3 flex cursor-pointer items-center gap-2 pr-10 transition hover:opacity-80">
          <span className="grid h-4 w-4 shrink-0 place-items-center rounded-full bg-[#F59E0B]">
            <Fi name="star" size={9} />
          </span>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/figma/1b78b1677ade5599.png" alt={saved.label} className="h-[41.6px] w-[41.6px] shrink-0 rounded-full object-cover" />
          <span className="min-w-0">
            <span className="block whitespace-nowrap text-xs font-bold leading-[18px] text-[#0F172A]">{saved.label}</span>
            <DistanceRow d={saved.distance} />
          </span>
        </div>
      ) : (
        <div className="mt-3.5 pr-10 text-xs leading-[18px]">
          <div className="font-normal text-[#64748B]">No saved places yet.</div>
          <button onClick={openAdd} className="mt-0.5 flex items-center gap-1 font-bold text-brand">
            <FiMask name="plusSm" size={11} color="#01A3FE" /> Add a place
          </button>
        </div>
      )}

      <ul className={`relative ${saved ? "mt-3" : "mt-3"} space-y-[14px] pl-[16px]`}>
        <span className="absolute bottom-1 left-0 top-1 w-[4.2px] rounded-full bg-[#10D1FC]" />
        {rest.map((p) => (
          <li key={p.id}>
            <div role="button" tabIndex={0} onClick={() => openClosest(p.icon)} onKeyDown={(e) => e.key === "Enter" && openClosest(p.icon)} className="flex w-full cursor-pointer items-center gap-3 text-left">
              <span className="grid h-[46px] w-[46px] shrink-0 place-items-center rounded-full" style={{ background: p.color }}>
                <Fi name={icons[p.icon]} size={23} />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block truncate text-sm font-medium leading-5 text-[#1E293B]">{p.label}</span>
                <DistanceRow d={p.distance} />
              </span>
            </div>
          </li>
        ))}
      </ul>
    </aside>
  );
}
