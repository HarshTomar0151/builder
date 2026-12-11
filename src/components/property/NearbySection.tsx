"use client";

import { useState } from "react";
import { landmarks, places } from "@/lib/property-data";
import { Toggle } from "../ui/Toggle";
import { H } from "./Sections";
import { Pi } from "./Pi";
import { usePlaces } from "@/lib/places-context";

const RADII = ["500 m", "1 km", "2 km", "5 km"];

function Badge({ mode, children }: { mode: "walk" | "drive"; children: React.ReactNode }) {
  return (
    <span className="flex items-center gap-1 rounded-full bg-[#EBFEFF] py-1 pl-2 pr-2.5 text-xs font-bold leading-[18px] text-[#0284D6]">
      <Pi name={mode === "walk" ? "walk-badge.svg" : "car-badge.svg"} size={14} /> {children}
    </span>
  );
}

/** Figma "Nearby locations": places panel (CARD) + map 539 x 542.6 (radius 22). */
export function NearbySection({ project }: { project?: boolean }) {
  const { openBigMap, openAdd, openDetails } = usePlaces();
  const subject = project ? "project" : "property";
  const [tab, setTab] = useState<"mine" | "landmarks">("mine");
  const [open, setOpen] = useState<string | null>(null);
  const [active, setActive] = useState<string | null>(null);
  const [radius, setRadius] = useState("2 km");
  const [showRadius, setShowRadius] = useState(false);
  const [liked, setLiked] = useState<Record<string, boolean>>({ office: true, work: true, cafe: true, library: true, gym: true });

  return (
    <div className="flex flex-col gap-5">
      <H>Nearby locations</H>
      <button onClick={() => openBigMap({ variant: "big" })} className="-mt-3 flex w-fit items-center gap-2.5 text-sm font-medium leading-5 text-[#01A3FE] hover:underline">
        Show big map <Pi name="chev-link.svg" size={18} />
      </button>

      <div className="flex gap-5">
        {/* panel */}
        <div className="flex min-w-0 flex-1 flex-col rounded-lg border-[0.8px] border-[#E7E7E7] bg-white">
          <div className="flex gap-3.5 pt-[18px]">
            {([["mine", "My Places"], ["landmarks", "Nearby Landmarks"]] as const).map(([id, label]) => (
              <button key={id} onClick={() => setTab(id)} className="flex flex-1 flex-col items-center gap-3.5">
                <span className={`text-xl font-bold leading-7 transition ${tab === id ? "text-[#1E293B]" : "text-[#475569]"}`}>{label}</span>
                <span className={`h-[3px] w-full transition ${tab === id ? "bg-brand" : "bg-[#E2E8F0]"}`} />
              </button>
            ))}
          </div>

          {tab === "mine" ? (
            <>
              <button onClick={openAdd} className="flex items-center gap-2 px-5 pb-2.5 pt-4 text-sm font-medium leading-5 text-[#01A3FE] hover:underline">
                <Pi name="plus.svg" size={20} /> Add new
              </button>
              <div className="flex flex-col gap-3 px-4 pb-4">
                {places.map((p) => (
                  <div
                    key={p.id}
                    onMouseEnter={() => setActive(p.id)}
                    onMouseLeave={() => setActive(null)}
                    className={`rounded-lg border-[0.8px] bg-white p-3 transition ${active === p.id ? "border-brand shadow-sm" : "border-[#E7E7E7]"}`}
                  >
                    <button onClick={() => setOpen(open === p.id ? null : p.id)} className="flex w-full items-center gap-3 text-left">
                      <span className="relative h-12 w-12 shrink-0">
                        <Pi name={p.photo} w={46} h={46} className="h-[46px] w-[46px] rounded-full object-cover" />
                        {p.cat && (
                          <span className="absolute left-6 top-6 grid h-7 w-7 place-items-center rounded-full" style={{ background: p.cat.bg }}>
                            <Pi name={p.cat.icon} size={16} />
                          </span>
                        )}
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block text-sm font-medium leading-5 text-[#0F172A]">{p.name}</span>
                        <span className="block text-xs leading-[18px] text-[#475569]">{p.address}</span>
                      </span>
                      <Badge mode={p.mode}>{p.badge}</Badge>
                      <Pi name="chevron-down.svg" size={20} className={`transition ${open === p.id ? "rotate-180" : ""}`} />
                    </button>
                    {open === p.id && (
                      <a
                        href="https://www.google.com/maps"
                        target="_blank"
                        rel="noreferrer"
                        className="mt-3 flex h-10 items-center justify-center gap-2 rounded-full border border-[#E2E8F0] text-sm font-medium text-[#0284D6] transition hover:bg-[#EBFEFF]"
                      >
                        Get directions <Pi name="external-link.svg" size={16} />
                      </a>
                    )}
                  </div>
                ))}
              </div>
            </>
          ) : (
            <div className="flex flex-col gap-3 p-4 pt-5">
              {landmarks.map((l) => (
                <div key={l.id} className="flex items-center gap-3 rounded-lg border-[0.8px] border-[#E7E7E7] bg-white p-3">
                  <span className="min-w-0 flex-1">
                    <span className="block text-sm font-medium leading-5 text-[#0F172A]">{l.name}</span>
                    <span className="block text-xs leading-[18px] text-[#475569]">{l.address}</span>
                  </span>
                  <Badge mode={l.mode}>{l.badge}</Badge>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* map */}
        <div className="relative h-[542.6px] w-[539.2px] shrink-0 overflow-hidden rounded-[22px] bg-[#EAF1F6]">
          <Pi name="nearby-map.png" w={539} h={543} className="absolute inset-0 h-full w-full object-cover" />
          {showRadius && (
            <span
              className="absolute rounded-full border border-brand/60 bg-brand/10 transition-all duration-500"
              style={{ left: 311 - r(radius), top: 285 - r(radius), width: r(radius) * 2, height: r(radius) * 2 }}
            />
          )}
          {places.map((p) => (
            <div key={p.id}>
              <button
                aria-label={p.name}
                onMouseEnter={() => setActive(p.id)}
                onMouseLeave={() => setActive(null)}
                onClick={() => openDetails(p.id)}
                className={`absolute h-16 w-16 rounded-full border-4 bg-cover bg-center shadow-md transition-transform ${active === p.id ? "z-10 scale-110" : ""}`}
                style={{ left: p.pin.x, top: p.pin.y, borderColor: p.ring, backgroundImage: `url(/figma/property/${p.photo})` }}
              />
              <button
                aria-label={liked[p.id] ? "Remove from favourites" : "Add to favourites"}
                onClick={() => setLiked((s) => ({ ...s, [p.id]: !s[p.id] }))}
                className="absolute grid h-8 w-8 place-items-center rounded-full border border-[#E2E8F0] bg-white transition hover:scale-110 active:scale-90"
                style={{ left: p.heart.x, top: p.heart.y }}
              >
                <span key={String(liked[p.id])} className={liked[p.id] ? "lm-pop" : ""}>
                  <Pi name="map-heart.svg" size={16} className={liked[p.id] ? "" : "opacity-40 grayscale"} />
                </span>
              </button>
              <div
                className="absolute rounded-[10px] bg-white px-2.5 py-1 text-center shadow-[0_1px_4px_rgba(0,0,0,.18)]"
                style={{ left: p.label.x, top: p.label.y }}
              >
                <div className="text-xs font-bold leading-4 text-[#0F172A]">{p.name}</div>
                <div className="text-xs font-medium leading-[18px] text-[#0284D6]">{p.from} from {subject}</div>
              </div>
            </div>
          ))}
          <Pi name="property-pin.svg" w={48} h={60} className="absolute left-[279px] top-[255px]" />
          {project && (
            <div className="absolute left-[237px] top-[318px] rounded-[10px] bg-white px-2.5 py-1 text-center shadow-[0_1px_4px_rgba(0,0,0,.18)]">
              <div className="text-xs font-bold leading-4 text-[#0F172A]">Skyline Residences</div>
              <div className="text-xs font-medium leading-[18px] text-[#0284D6]">This project</div>
            </div>
          )}

          <div className="absolute bottom-[68px] right-4 grid h-[46px] w-[46px] place-items-center rounded-full bg-[#DCFCE7]">
            <Pi name="crosshair.svg" size={22} />
          </div>
          <div className="absolute bottom-4 left-4 flex items-center gap-2 rounded-3xl bg-white px-3.5 py-2.5 text-sm font-medium shadow-[0_2px_8px_rgba(0,0,0,.15)]">
            <Toggle checked={showRadius} onChange={setShowRadius} label="Show radius" />
            Show radius
          </div>
          <div className="absolute bottom-[14px] left-[178px] flex items-center gap-1.5 rounded-full border border-[#E2E8F0] bg-white py-1.5 pl-3 pr-2 shadow-[0_4px_14px_rgba(0,0,0,.18)]">
            <span className="text-sm font-medium text-[#1E293B]">Radius</span>
            {RADII.map((v) => (
              <button
                key={v}
                onClick={() => {
                  setRadius(v);
                  setShowRadius(true);
                }}
                className={`rounded-full px-3 py-1.5 text-sm font-medium transition ${radius === v ? "bg-brand text-white" : "bg-[#F1F5F9] text-[#1E293B] hover:bg-[#E2E8F0]"}`}
              >
                {v}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

const r = (v: string) => ({ "500 m": 45, "1 km": 90, "2 km": 150, "5 km": 260 })[v] ?? 150;
