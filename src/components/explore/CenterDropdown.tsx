"use client";

import { Fi } from "../ui/Fi";
import { PlaceTypeIcon } from "../ui/PlaceIcons";
import { usePlaces } from "@/lib/places-context";

/**
 * Figma 3.4 "Dropdown — Center point (my places)":
 * 340 wide, hug height, radius 16, border 1px #E2E8F0, padding 12 10, gap 2,
 * shadow 0 12 32 rgba(15,23,41,.14).
 * Option: fill x 52, radius 12, padding 8 10 8 8, gap 12, bg #EBFEFF when selected/hover.
 * Icon tile 36x36 radius 10 bg #F4FAFF. Title 14/500 #0F172A, address 12/400 #475569.
 */
export function CenterDropdown({
  onSelect,
  className = "",
}: {
  onSelect: (id: string) => void;
  className?: string;
}) {
  const { centers, centerId, openAdd } = usePlaces();
  return (
    <div
      className={`flex w-[340px] flex-col gap-0.5 rounded-2xl border border-[#E2E8F0] bg-white px-2.5 py-3 shadow-[0_12px_32px_rgba(15,23,41,.14)] ${className}`}
    >
      <div className="px-2 pb-1 text-[11px] font-semibold leading-[14px] tracking-[0.06em] text-[#64748B]">MY PLACES</div>
      <ul className="flex flex-col gap-0.5">
        {centers.map((c) => {
          const on = c.id === centerId;
          return (
            <li key={c.id}>
              <button
                onClick={() => onSelect(c.id)}
                className={`flex h-[52px] w-full items-center gap-3 rounded-xl py-2 pl-2 pr-2.5 text-left hover:bg-[#EBFEFF] ${on ? "bg-[#EBFEFF]" : ""}`}
              >
                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-[10px] bg-[#F4FAFF] text-brand">
                  <PlaceTypeIcon kind={c.icon} />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-sm font-medium leading-[18px] text-[#0F172A]">{c.name}</span>
                  <span className="block truncate text-xs leading-[15px] text-[#475569]">{c.address}</span>
                </span>
                {on && <Fi name="check" size={14} />}
              </button>
            </li>
          );
        })}
      </ul>
      <div className="mx-1 mt-1 border-t border-[#E2E8F0] pt-1.5">
        <button onClick={openAdd} className="px-2 text-sm font-medium leading-[18px] text-[#0284D6] hover:underline">
          + Add new place
        </button>
      </div>
    </div>
  );
}
