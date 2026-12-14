"use client";

import { Suspense, useEffect, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import { Coffee, Dumbbell, GraduationCap, Pencil, Trash2 } from "@/components/ui/Icons";
import { Header } from "@/components/layout/Header";
import { Fi } from "@/components/ui/Fi";
import { DistanceBadge } from "@/components/ui/PlaceIcons";
import { LifeMapCanvas } from "@/components/places/LifeMapCanvas";
import { useClickOutside } from "@/components/ui/useClickOutside";
import { MK } from "@/components/account/MatchIcon";
import { usePlaces } from "@/lib/places-context";
import type { Place } from "@/lib/places";

/** Figma "Category badge": 28 x 28 pill at (24, 24) of the avatar, tint per category */
const badgeCls = "absolute -bottom-2 -right-2 grid h-7 w-7 place-items-center rounded-full border-2 border-white";
const badge = (b?: Place["badge"]) =>
  b === "cafe" ? (
    <span className={`${badgeCls} bg-[#FFEDD5] text-[#EA580C]`}>
      <Coffee size={14} />
    </span>
  ) : b === "library" ? (
    <span className={`${badgeCls} bg-[#E4F6FF] text-brand`}>
      <GraduationCap size={14} />
    </span>
  ) : b === "gym" ? (
    <span className={`${badgeCls} bg-[#FCE7F3] text-[#DB2777]`}>
      <Dumbbell size={14} />
    </span>
  ) : null;

/** dashed 1px border with Figma's 6 / 4 dash pattern */
function DashedBox({ className = "", color = "#0284D6", children, ...rest }: React.ButtonHTMLAttributes<HTMLButtonElement> & { color?: string }) {
  return (
    <button {...rest} className={`relative ${className}`}>
      <svg aria-hidden className="pointer-events-none absolute inset-0 h-full w-full">
        <rect x=".5" y=".5" rx="7.5" fill="none" stroke={color} strokeDasharray="6 4" style={{ width: "calc(100% - 1px)", height: "calc(100% - 1px)" }} />
      </svg>
      {children}
    </button>
  );
}

export default function LifeMapPage() {
  return (
    <Suspense>
      <LifeMap />
    </Suspense>
  );
}

/** Figma 5.9 "My places — empty": template rows to start from */
const starters = [
  { name: "My office", icon: "/figma/addlisting/building.svg", bg: "#EBFEFF", color: "#01A3FE" },
  { name: "My university", icon: "/figma/property/cat-school.svg", bg: "#F3E8FF", color: "#9333EA", img: "/figma/places/university.svg" },
  { name: "Favorite beach", icon: "/figma/property/cat-waves.svg", bg: "#EBFEFF", color: "#0891B2" },
  { name: "Favorite cafe", icon: "/figma/property/cat-cafe.svg", bg: "#FFEDD5", color: "#EA580C" },
];

function LifeMap() {
  const params = useSearchParams();
  const { places, openAdd, openEdit, openDelete, openSetup } = usePlaces();
  const [selected, setSelected] = useState<string | null>(params.get("menu") ? "work" : null);
  const [menuFor, setMenuFor] = useState<string | null>(params.get("menu") ? "work" : null);
  const [menuPos, setMenuPos] = useState<{ top: number; left: number } | null>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  useClickOutside(menuRef, () => setMenuFor(null), menuFor !== null);

  // 7.8 first visit: ?setup=1 opens the "Set up your LifeMap" modal
  const setup = params.get("setup");
  useEffect(() => {
    // 7.8 shows on the very first visit; ?setup=1 forces it
    const seen = typeof window !== "undefined" && localStorage.getItem("lm-setup-seen");
    if (setup || !seen) {
      localStorage.setItem("lm-setup-seen", "1");
      openSetup();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [setup]);

  const list = params.get("empty") ? [] : places;

  return (
    <>
      <Header active="lifemap" compact />
      <main className="relative flex h-[calc(100vh-176px)] min-h-[640px] flex-1 bg-white">
        {/* My places panel: 440 wide */}
        <aside className="relative z-10 h-full w-[440px] shrink-0 overflow-y-auto bg-white p-6">
          <h1 className="text-xl font-bold leading-7 text-[#1E293B]">My places</h1>
          <DashedBox onClick={openAdd} className="mt-4 h-11 w-full rounded-lg text-sm font-medium leading-5 text-[#0284D6] hover:bg-[#EBFEFF]">
            + Add new place
          </DashedBox>

          {list.length === 0 ? (
            <div className="mt-5">
              <h2 className="text-sm font-bold leading-[18px] text-[#0F172A]">Start with these places</h2>
              <p className="mt-0.5 text-xs leading-[15px] text-[#475569]">Just add the address and a photo — we show routes and travel time from every listing.</p>
              <ul className="mt-3 flex flex-col gap-2.5">
                {starters.map((s) => (
                  <li key={s.name} className="flex h-[58px] items-center gap-3 rounded-lg border border-dashed border-[#CBD5E1] bg-white px-3">
                    {"img" in s && s.img ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img src={s.img} alt="" width={36} height={36} className="h-9 w-9 shrink-0" />
                    ) : (
                      <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full" style={{ background: s.bg }}>
                        <MK src={s.icon} s={18} color={s.color} />
                      </span>
                    )}
                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-sm font-medium leading-[18px] text-[#0F172A]">{s.name}</span>
                      <span className="block truncate text-xs leading-[15px] text-[#64748B]">No address or photo yet</span>
                    </span>
                    <button onClick={openAdd} className="flex h-7 items-center gap-1 rounded-full bg-[#EBFEFF] px-3 text-xs font-medium text-[#0284D6] transition hover:bg-[#D5F6FF] active:scale-[.97]">
                      + Add
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          ) : (
            <ul className="mt-4 space-y-3">
              {list.map((p) => {
                const on = selected === p.id;
                return (
                  <li key={p.id} className="relative">
                    <div
                      role="button"
                      tabIndex={0}
                      onClick={() => setSelected(p.id)}
                      onKeyDown={(e) => e.key === "Enter" && setSelected(p.id)}
                      className={`flex h-[73.6px] cursor-pointer items-center gap-3 rounded-lg border-[0.8px] bg-white px-3 ${
                        on ? "border-brand" : "border-[#E7E7E7] hover:border-[#B3E4FF]"
                      }`}
                    >
                      <span className="relative h-11 w-11 shrink-0">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src={p.photo} alt="" className="h-11 w-11 rounded-full object-cover" />
                        {badge(p.badge)}
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block truncate text-sm font-medium leading-5 text-[#0F172A]">{p.name}</span>
                        <span className="block truncate text-xs leading-[18px] text-[#475569]">{p.address}</span>
                      </span>
                      <DistanceBadge mode={p.mode}>
                        {p.min} min · {p.dist}
                      </DistanceBadge>
                      <button
                        aria-label="Place options"
                        onClick={(e) => {
                          e.stopPropagation();
                          setSelected(p.id);
                          const r = e.currentTarget.getBoundingClientRect();
                          setMenuPos({ top: r.bottom + 6, left: Math.max(8, r.right - 172) });
                          setMenuFor(menuFor === p.id ? null : p.id);
                        }}
                        className="grid h-8 w-8 shrink-0 place-items-center rounded-full hover:bg-[#F1F5F9]"
                      >
                        <Fi name="chevronDownLg" size={12} height={7} />
                      </button>
                    </div>

                    {menuFor === p.id && (
                      <div ref={menuRef} style={{ top: menuPos?.top ?? 440, left: menuPos?.left ?? 236 }} className="fixed z-50 flex w-[180px] flex-col gap-1 rounded-lg border border-[#E2E8F0] bg-white p-2 shadow-[0_2px_8px_rgba(0,0,0,.15)]">
                        <button
                          onClick={() => {
                            setMenuFor(null);
                            openEdit(p.id);
                          }}
                          className="flex h-11 w-full items-center gap-3 rounded-xl bg-[#EBFEFF] px-3.5 text-sm font-medium leading-5 text-brand"
                        >
                          <Pencil size={15} /> Edit
                        </button>
                        <button
                          onClick={() => {
                            setMenuFor(null);
                            openDelete(p.id);
                          }}
                          className="flex h-11 w-full items-center gap-3 rounded-xl bg-[#FEF2F2] px-3.5 text-sm font-medium leading-5 text-[#DC2626]"
                        >
                          <Trash2 size={15} /> Delete
                        </button>
                      </div>
                    )}
                  </li>
                );
              })}
            </ul>
          )}
        </aside>

        <section className="relative flex-1">
          <LifeMapCanvas places={list} selectedId={selected} />
        </section>
      </main>
    </>
  );
}
