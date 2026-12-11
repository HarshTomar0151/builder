"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import type mapboxgl from "mapbox-gl";
import type { Feature, FeatureCollection, LineString, Polygon } from "geojson";
import { gl, HOME, MAP_STYLE } from "@/lib/map-gl";
import { places as mapPlaces } from "@/lib/property-data";
import { categories } from "@/lib/places";
import { Toggle } from "../ui/Toggle";
import { Pi } from "../property/Pi";
import { derive } from "./LocationModals";

/* ----------------------------------------------------------------------------------------
 * Figma 9.4 / 9.11 / 9.13 / 10.1 / 10.2 / 10.3 - "Big map": My Places + Nearby Landmarks.
 * Modal 1240 x 858, left panel 428, right map. Pins are laid out in px around the property at the
 * design zoom (then anchored to the map), rings are real circles around the property.
 * -------------------------------------------------------------------------------------- */

export type BigMapVariant = "big" | "surroundings";
export interface BigMapOpts {
  variant?: BigMapVariant;
  tab?: "mine" | "landmarks";
  /** id of the row that starts expanded (route view) */
  expand?: string;
}

const DESIGN_H = 858;
const Z0 = 14.3;
/** px offsets from the property pin at design size (Figma 10.1) */
const OFFSETS: Record<string, [number, number]> = { work: [4, -346], library: [150, -280], office: [-108, -85], cafe: [148, 172], gym: [-245, 280] };
const RINGS = [0.4, 0.9, 1.6, 2.4];

/* ----- landmarks (Nearby Landmarks tab) ----- */
interface Landmark { id: string; name: string; sub: string; min: number; km: number; off: [number, number]; tint: [string, string] }
const L_OFF: [number, number][] = [[-190, -168], [-226, 85], [-178, 261]];
const LANDMARKS: Record<string, [string, string][]> = {
  beaches: [["Frishman Beach", "Tel Aviv-Yafo"], ["Gordon Beach", "Tel Aviv-Yafo"], ["Banana Beach", "Tel Aviv-Yafo"]],
  lakes: [["Yarkon Park Lake", "Tel Aviv-Yafo"], ["Sportek Pond", "Tel Aviv-Yafo"], ["Ganei Yehoshua Lake", "Tel Aviv-Yafo"]],
  parks: [["Meir Park", "Tel Aviv-Yafo"], ["Independence Park", "Tel Aviv-Yafo"], ["Charles Clore Park", "Tel Aviv-Yafo"]],
  dogs: [["Meir Dog Park", "Tel Aviv-Yafo"], ["Dubnov Dog Park", "Tel Aviv-Yafo"], ["Yarkon Dog Park", "Tel Aviv-Yafo"]],
  restaurants: [["Miznon", "Tel Aviv-Yafo"], ["Cafe Xoho", "Tel Aviv-Yafo"], ["Port Said", "Tel Aviv-Yafo"]],
  cafes: [["Cafe Nachlat", "Tel Aviv-Yafo"], ["Aroma Dizengoff", "Tel Aviv-Yafo"], ["Cafe Xoho", "Tel Aviv-Yafo"]],
  supermarkets: [["Shufersal Deal", "Tel Aviv-Yafo"], ["Rami Levy", "Tel Aviv-Yafo"], ["Tiv Taam", "Tel Aviv-Yafo"]],
  schools: [["Ironi Alef High School", "Tel Aviv-Yafo"], ["Tichon Hadash", "Tel Aviv-Yafo"], ["Ironi Dalet", "Tel Aviv-Yafo"]],
  gyms: [["Holmes Place", "Tel Aviv-Yafo"], ["Space Gym", "Tel Aviv-Yafo"], ["Fitness Time", "Tel Aviv-Yafo"]],
  transit: [["HaShalom Station", "Tel Aviv-Yafo"], ["Arlozorov Terminal", "Tel Aviv-Yafo"], ["Savidor Center", "Tel Aviv-Yafo"]],
  hospitals: [["Ichilov Hospital", "Tel Aviv-Yafo"], ["Assuta Hospital", "Tel Aviv-Yafo"], ["Dana Children's", "Tel Aviv-Yafo"]],
  synagogues: [["Great Synagogue", "Tel Aviv-Yafo"], ["Beit Knesset Ramban", "Tel Aviv-Yafo"], ["Heichal Yehuda", "Tel Aviv-Yafo"]],
};
const TINTS: [string, string][] = [["#BFE4F5", "#F2D9B5"], ["#7FC4E8", "#F0E2C6"], ["#F7C79A", "#E9A36B"]];
const MINS = [12, 15, 21];
const KMS = [0.9, 1.2, 1.7];
const CAT_ICON: Record<string, string> = { beaches: "cat-waves.svg", lakes: "cat-waves.svg", parks: "cat-tree.svg", dogs: "cat-tree.svg", restaurants: "cat-cafe.svg", cafes: "cat-cafe.svg", schools: "cat-school.svg", gyms: "cat-gym.svg", transit: "cat-train.svg" };
const catIconSrc = (id: string) => `/figma/property/${CAT_ICON[id] ?? "cat-pin.svg"}`;

function landmarksFor(cat: string): Landmark[] {
  return (LANDMARKS[cat] ?? LANDMARKS.beaches).map(([name, sub], i) => ({ id: `${cat}-${i}`, name, sub, min: MINS[i], km: KMS[i], off: L_OFF[i], tint: TINTS[i] }));
}

/* ----- geometry helpers ----- */
const kmToDeg = (km: number, lat = HOME[1]) => ({ dLat: km / 110.574, dLng: km / (111.32 * Math.cos((lat * Math.PI) / 180)) });
function circle(km: number): Feature<Polygon> {
  const { dLat, dLng } = kmToDeg(km);
  const pts: [number, number][] = [];
  for (let i = 0; i <= 90; i++) {
    const a = (i / 90) * 2 * Math.PI;
    pts.push([HOME[0] + dLng * Math.cos(a), HOME[1] + dLat * Math.sin(a)]);
  }
  return { type: "Feature", properties: {}, geometry: { type: "Polygon", coordinates: [pts] } };
}
const fc = (features: Feature[]): FeatureCollection => ({ type: "FeatureCollection", features });
const ringChipPos = (km: number): [number, number] => {
  const { dLat, dLng } = kmToDeg(km);
  const a = (46 * Math.PI) / 180;
  return [HOME[0] + dLng * Math.cos(a), HOME[1] + dLat * Math.sin(a)];
};
const fmtKm = (km: number) => `${km} km`;

function html(markup: string, cls = "") {
  const d = document.createElement("div");
  d.className = cls;
  d.innerHTML = markup;
  return d;
}

/* ============================================================================================ */

export function BigMapModal({
  opts,
  cats,
  onClose,
  onOpenPlace,
  onOpenCategories,
  onAdd,
}: {
  opts: BigMapOpts;
  /** selected category ids (from Change categories) */
  cats: string[];
  onClose: () => void;
  onOpenPlace: (id: string) => void;
  onOpenCategories: () => void;
  onAdd: () => void;
}) {
  const variant = opts.variant ?? "big";
  const [tab, setTab] = useState<"mine" | "landmarks">(opts.tab ?? "mine");
  const [open, setOpen] = useState<string | null>(opts.expand ?? null);
  const [radius, setRadius] = useState(!opts.expand);
  const [catSel, setCat] = useState<string>("beaches");
  const [liked, setLiked] = useState<Record<string, boolean>>({ office: true, work: true, cafe: true, library: true, gym: true });
  const box = useRef<HTMLDivElement>(null);
  const mapRef = useRef<mapboxgl.Map | null>(null);
  const pos = useRef<Record<string, [number, number]>>({});
  const [ready, setReady] = useState(false);
  const markers = useRef<mapboxgl.Marker[]>([]);
  const scale = useRef(1);

  const activeCats = categories.filter((c) => cats.includes(c.id));
  const cat = cats.includes(catSel) ? catSel : (cats[0] ?? catSel);
  const lms = useMemo(() => landmarksFor(cat), [cat]);

  /* Esc closes (unless a modal is stacked above) */
  useEffect(() => {
    const k = (e: KeyboardEvent) => e.key === "Escape" && !document.querySelector('[role="dialog"]') && onClose();
    document.addEventListener("keydown", k);
    return () => document.removeEventListener("keydown", k);
  }, [onClose]);

  /* ---- create map ---- */
  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const s = Math.min(1, el.clientHeight / DESIGN_H) || 1;
    scale.current = s;
    const map = new gl.Map({ container: el, style: MAP_STYLE, center: HOME, zoom: Z0 + Math.log2(s), attributionControl: false, dragRotate: false });
    mapRef.current = map;
    map.addControl(new gl.AttributionControl({ compact: true }), "bottom-right");
    map.on("load", () => {
      const w = el.clientWidth;
      const h = el.clientHeight;
      Object.entries(OFFSETS).forEach(([id, [dx, dy]]) => {
        const ll = map.unproject([w / 2 + dx * s, h / 2 + dy * s]);
        pos.current[id] = [ll.lng, ll.lat];
      });
      lmPos.current = L_OFF.map(([dx, dy]) => {
        const ll = map.unproject([w / 2 + dx * s, h / 2 + dy * s]);
        return [ll.lng, ll.lat] as [number, number];
      });
      map.addSource("rings", { type: "geojson", data: fc([]) });
      map.addLayer({ id: "rings-fill", type: "fill", source: "rings", paint: { "fill-color": "#0A9EF0", "fill-opacity": variant === "big" ? 0.075 : 0.11 } });
      if (variant === "big") map.addLayer({ id: "rings-line", type: "line", source: "rings", paint: { "line-color": "#0A9EF0", "line-width": 1.2, "line-dasharray": [3, 3] } });
      map.addSource("route", { type: "geojson", data: fc([]) });
      map.addLayer({ id: "route-casing", type: "line", source: "route", layout: { "line-cap": "round" }, paint: { "line-color": "#0A9EF0", "line-width": 12 } });
      map.addLayer({ id: "route-core", type: "line", source: "route", layout: { "line-cap": "round" }, paint: { "line-color": "#FFFFFF", "line-width": 3 } });
      map.addSource("links", { type: "geojson", data: fc([]) });
      map.addLayer({ id: "links-line", type: "line", source: "links", paint: { "line-color": "#0A9EF0", "line-width": 2, "line-dasharray": [2.5, 2] } });
      setReady(true);
    });
    const ro = new ResizeObserver(() => map.resize());
    ro.observe(el);
    return () => {
      ro.disconnect();
      markers.current.forEach((m) => m.remove());
      map.remove();
      mapRef.current = null;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  const lmPos = useRef<[number, number][]>([]);

  /* ---- layers + markers follow the state ---- */
  useEffect(() => {
    const map = mapRef.current;
    if (!map || !ready) return;
    markers.current.forEach((m) => m.remove());
    markers.current = [];
    const add = (el: HTMLElement, ll: [number, number], anchor: "center" | "bottom" = "center") => {
      markers.current.push(new gl.Marker({ element: el, anchor }).setLngLat(ll).addTo(map));
    };
    const src = (id: string) => map.getSource(id) as mapboxgl.GeoJSONSource;
    const set = (id: string, data: FeatureCollection) => src(id)?.setData(data);

    const routeMode = tab === "mine" && !!open && !!pos.current[open];
    const showRings = tab === "mine" && radius && !routeMode;

    set("rings", showRings ? fc(RINGS.slice().reverse().map(circle)) : fc([]));
    set("route", routeMode ? fc([{ type: "Feature", properties: {}, geometry: { type: "LineString", coordinates: [HOME, pos.current[open!]] } } as Feature<LineString>]) : fc([]));
    set(
      "links",
      tab === "landmarks"
        ? fc(lms.map((l, i) => ({ type: "Feature", properties: {}, geometry: { type: "LineString", coordinates: [HOME, lmPos.current[i]] } }) as Feature<LineString>))
        : fc([]),
    );

    /* property pin */
    const pin = html(`<img src="/figma/property/property-pin.svg" width="48" height="60" alt="" draggable="false" />`, "cursor-default drop-shadow-md");
    add(pin, HOME, "bottom");

    if (showRings) {
      RINGS.forEach((km) =>
        add(html(`${fmtKm(km)}`, "rounded-full border border-[#E2E8F0] bg-white px-2 py-0.5 text-xs font-medium leading-[18px] text-[#475569] shadow-sm"), ringChipPos(km)),
      );
    }

    if (tab === "mine") {
      mapPlaces
        .filter((p) => !routeMode || p.id === open)
        .forEach((p) => {
          const ring = routeMode ? "#16A34A" : p.ring;
          const el = html(
            `<span data-open class="block h-16 w-16 cursor-pointer rounded-full border-4 bg-slate-200 bg-cover bg-center shadow-md transition-transform hover:scale-105" style="border-color:${ring};background-image:url(/figma/property/${p.photo})"></span>
             <button data-heart aria-label="Favourite" class="absolute -right-3.5 -top-1 grid h-7 w-7 place-items-center rounded-full border border-[#E2E8F0] bg-white shadow-sm"><img src="/figma/property/pin-red-heart.svg" width="14" height="14" alt="" style="${liked[p.id] ? "" : "opacity:.3;filter:grayscale(1)"}" /></button>
             ${routeMode ? "" : `<div class="pointer-events-none absolute left-1/2 top-[68px] -translate-x-1/2 whitespace-nowrap rounded-[10px] bg-white px-2.5 py-1 text-center shadow-[0_1px_4px_rgba(0,0,0,.18)]"><div class="text-xs font-bold leading-4 text-[#0F172A]">${p.name}</div><div class="text-xs font-medium leading-[18px] text-[#0284D6]">${p.from} from property</div></div>`}`,
            "relative h-16 w-16",
          );
          el.querySelector("[data-open]")?.addEventListener("click", () => onOpenPlace(p.id));
          el.querySelector("[data-heart]")?.addEventListener("click", (e) => {
            e.stopPropagation();
            setLiked((s) => ({ ...s, [p.id]: !s[p.id] }));
          });
          add(el, pos.current[p.id]);
        });
      if (routeMode) {
        const a = pos.current[open!];
        const mid: [number, number] = [(HOME[0] + a[0]) / 2, (HOME[1] + a[1]) / 2];
        const p = mapPlaces.find((x) => x.id === open)!;
        add(html(`${p.from.replace(" km", "")} km · ${p.badge.split(" · ")[0].replace(" min", "")} min`.replace(/^(\d+ m) km/, "$1"), "rounded-full border border-[#E2E8F0] bg-white px-3 py-1 text-xs font-medium leading-[18px] text-[#0284D6] shadow-sm"), mid);
      }
    } else {
      lms.forEach((l, i) => {
        const el = html(
          `<span class="grid h-8 w-8 place-items-center rounded-full bg-[#EBFEFF] shadow-sm"><img src="${catIconSrc(cat)}" width="18" height="18" alt="" /></span>
           <div class="pointer-events-none absolute left-9 top-0 whitespace-nowrap rounded-lg bg-white px-2.5 py-1 shadow-[0_1px_4px_rgba(0,0,0,.18)]"><div class="text-xs font-bold leading-4 text-[#0F172A]">${l.name}</div><div class="text-xs leading-[18px] text-[#475569]">${l.km} km</div></div>`,
          "relative h-8 w-8",
        );
        add(el, lmPos.current[i]);
      });
    }

    /* camera */
    if (routeMode) {
      const a = pos.current[open!];
      map.fitBounds([[Math.min(HOME[0], a[0]), Math.min(HOME[1], a[1])], [Math.max(HOME[0], a[0]), Math.max(HOME[1], a[1])]], { padding: { top: 150, bottom: 170, left: 120, right: 120 }, duration: 700, maxZoom: 16 });
    } else {
      map.easeTo({ center: HOME, zoom: Z0 + Math.log2(scale.current), duration: 600 });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ready, tab, open, radius, liked, lms, cat]);

  /* tab / chip changes reset the expanded row */
  const goTab = (t: "mine" | "landmarks") => {
    setTab(t);
    setOpen(null);
    if (t === "landmarks") setRadius(true);
  };

  const zoom = (d: number) => mapRef.current?.easeTo({ zoom: (mapRef.current?.getZoom() ?? Z0) + d, duration: 250 });
  const locate = () => mapRef.current?.easeTo({ center: HOME, zoom: Z0 + Math.log2(scale.current), duration: 500 });

  const routeMode = tab === "mine" && !!open;
  const headTitle = `Closest ${(categories.find((c) => c.id === cat)?.label ?? "beaches").toLowerCase()}`;

  return (
    <div
      className="fixed inset-0 z-[60] grid place-items-center bg-[#0F172A]/55 p-6"
      onMouseDown={(e) => e.target === e.currentTarget && onClose()}
    >
      <div role="dialog" aria-label="Locations map" className="relative flex h-[min(858px,calc(100vh-48px))] w-[min(1240px,calc(100vw-48px))] overflow-hidden rounded-[20px] bg-white shadow-[0_2px_8px_rgba(0,0,0,.15)]">
        {/* ---------------- left panel ---------------- */}
        <div className="flex w-[428px] shrink-0 flex-col border-r border-[#E2E8F0]">
          <div className="flex shrink-0 border-b border-[#E2E8F0]">
            {([["mine", "My Places"], ["landmarks", "Nearby Landmarks"]] as const).map(([id, label]) => (
              <button key={id} onClick={() => goTab(id)} className="relative flex h-[58px] flex-1 items-center justify-center">
                <span className={`text-lg font-bold leading-6 transition ${tab === id ? "text-[#0F172A]" : "text-[#475569]"}`}>{label}</span>
                <span className={`absolute inset-x-0 -bottom-px h-[3px] transition ${tab === id ? "bg-brand" : "bg-transparent"}`} />
              </button>
            ))}
          </div>
          <button onClick={onAdd} className="flex h-11 shrink-0 items-center gap-2 px-4 text-sm font-medium leading-5 text-brand hover:underline">
            <Pi name="plus.svg" size={20} /> Add new
          </button>

          <div className="flex min-h-0 flex-1 flex-col gap-3 overflow-y-auto px-[18px] pb-4">
            {tab === "landmarks" && <div className="text-xs font-bold leading-[18px] text-[#0F172A]">{headTitle}</div>}

            {tab === "mine" &&
              mapPlaces.map((p) => {
                const on = open === p.id;
                const km = parseFloat(p.from) / (p.from.endsWith(" m") ? 1000 : 1);
                const d = derive(km);
                return (
                  <div key={p.id} className={`shrink-0 rounded-lg border bg-white transition ${on ? "border-brand" : "border-[#E7E7E7] hover:border-[#CBD5E1]"} ${on ? "border-[1px]" : "border-[0.8px]"}`}>
                    <button onClick={() => setOpen(on ? null : p.id)} className="flex w-full items-center gap-3 px-3 py-2 text-left">
                      <RowAvatar photo={`/figma/property/${p.photo}`} cat={p.cat} />
                      <span className="min-w-0 flex-1">
                        <span className="block truncate text-sm font-medium leading-5 text-[#0F172A]">{p.name}</span>
                        <span className="block truncate text-xs leading-[18px] text-[#475569]">{p.address}</span>
                      </span>
                      <Badge mode={p.mode}>{p.badge}</Badge>
                      <Pi name="chevron-down.svg" size={20} className={`transition ${on ? "rotate-180" : ""}`} />
                    </button>
                    {on && (
                      <div className="flex flex-col gap-3 px-3 pb-3">
                        <div className="relative h-[142px] overflow-hidden rounded-lg bg-slate-200">
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img src={`/figma/property/${p.photo}`} alt={p.name} className="h-full w-full object-cover" />
                          <span className="absolute left-2 top-2 flex h-6 items-center gap-1.5 rounded-full bg-white py-1 pl-2 pr-2.5 text-xs font-bold leading-[18px] text-[#0F172A]">
                            <span className="h-2 w-2 rounded-full bg-brand" /> {p.id === "gym" ? "Gym" : p.id === "library" ? "Library" : p.id === "cafe" ? "Cafe" : "Office"}
                          </span>
                        </div>
                        <Route />
                        <Cubes d={d} walkKm={fmtKm(+km.toFixed(1))} />
                        <Actions place={p.name} onEdit={() => onOpenPlace(p.id)} />
                      </div>
                    )}
                  </div>
                );
              })}

            {tab === "landmarks" &&
              lms.map((l) => {
                const on = open === l.id;
                return (
                  <div key={l.id} className={`shrink-0 rounded-lg border bg-white transition ${on ? "border-brand" : "border-[#E7E7E7] hover:border-[#CBD5E1]"} ${on ? "border-[1px]" : "border-[0.8px]"}`}>
                    <button onClick={() => setOpen(on ? null : l.id)} className="flex w-full items-center gap-3 px-3 py-2 text-left">
                      <RowAvatar tint={l.tint} cat={{ icon: "", bg: "#EBFEFF" }} src={catIconSrc(cat)} />
                      <span className="min-w-0 flex-1">
                        <span className="block truncate text-sm font-medium leading-5 text-[#0F172A]">{l.name}</span>
                        <span className="block truncate text-xs leading-[18px] text-[#475569]">{l.sub}</span>
                      </span>
                      <Badge mode="walk">{`${l.min} min · ${l.km} km`}</Badge>
                      <Pi name="chevron-down.svg" size={20} className={`transition ${on ? "rotate-180" : ""}`} />
                    </button>
                    {on && (
                      <div className="flex flex-col gap-3 px-3 pb-3">
                        <Cubes d={derive(l.km)} walkKm={fmtKm(l.km)} />
                        <a href={`https://www.google.com/maps/search/${encodeURIComponent(l.name)}`} target="_blank" rel="noreferrer" className="flex h-[42px] items-center justify-center gap-2 rounded-md bg-brand text-sm font-medium text-white transition hover:bg-brand-dark">
                          <Pi name="directions.svg" size={16} /> Directions on Google Maps
                        </a>
                      </div>
                    )}
                  </div>
                );
              })}
          </div>
        </div>

        {/* ---------------- map ---------------- */}
        <div className="relative min-w-0 flex-1 bg-[#EAF1F6]">
          <div ref={box} className="absolute inset-0 [&_.mapboxgl-ctrl-bottom-right]:!right-[290px] [&_.maplibregl-ctrl-bottom-right]:!right-[290px]" style={{ position: "absolute", inset: 0 }} />

          {tab === "landmarks" && (
            <div className="absolute left-4 top-4 flex gap-2">
              <Chip on={false} onClick={() => setOpen(null)}>Show me the Closest</Chip>
              {activeCats.slice(0, 2).map((c) => (
                <Chip key={c.id} on={cat === c.id} onClick={() => { setCat(c.id); setOpen(null); }}>{c.label}</Chip>
              ))}
              <button onClick={onOpenCategories} className="flex h-9 items-center gap-2 rounded-full bg-[#0AA0F5] px-4 text-sm font-medium leading-5 text-white shadow-[0_2px_8px_rgba(0,0,0,.15)] transition hover:bg-brand-dark active:scale-[.98]">
                <Pi name="layers.svg" size={16} className="brightness-0 invert" /> Change categories
              </button>
            </div>
          )}
          {routeMode && (
            <button onClick={() => setOpen(null)} className="absolute left-4 top-4 flex h-9 items-center gap-2 rounded-full bg-white px-4 text-sm font-medium leading-5 text-[#0F172A] shadow-[0_2px_8px_rgba(0,0,0,.15)] transition hover:bg-[#F8FAFC]">
              <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden><path d="M2.5 2.5l7 7M9.5 2.5l-7 7" stroke="#0F172A" strokeWidth="1.5" strokeLinecap="round" /></svg>
              Show all places
            </button>
          )}

          <button aria-label="Close" onClick={onClose} className="absolute right-4 top-4 grid h-10 w-10 place-items-center rounded-lg bg-white shadow-[0_2px_8px_rgba(0,0,0,.15)] transition hover:bg-[#F1F5F9] active:scale-95">
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden><path d="M3.5 3.5l9 9M12.5 3.5l-9 9" stroke="#0F172A" strokeWidth="1.6" strokeLinecap="round" /></svg>
          </button>

          <div className="absolute bottom-[92px] right-3 flex flex-col gap-3">
            <RoundBtn label="Zoom in" onClick={() => zoom(1)}><path d="M10 4v12M4 10h12" /></RoundBtn>
            <RoundBtn label="Zoom out" onClick={() => zoom(-1)}><path d="M4 10h12" /></RoundBtn>
            <RoundBtn label="My location" onClick={locate}><><circle cx="10" cy="10" r="4" /><path d="M10 2v3M10 15v3M2 10h3M15 10h3" /></></RoundBtn>
          </div>

          {tab === "mine" && (
            <div className="absolute bottom-4 left-4 flex h-10 items-center gap-2.5 rounded-3xl bg-white pl-3 pr-4 text-sm font-medium leading-5 text-[#0F172A] shadow-[0_2px_8px_rgba(0,0,0,.15)]">
              <Toggle checked={radius && !routeMode} onChange={(v) => { setRadius(v); if (v) setOpen(null); }} label="Show radius" />
              {radius && !routeMode ? "Show radius" : "Radius"}
            </div>
          )}

          <div className="absolute bottom-4 right-4 flex w-[266px] items-center gap-3 rounded-lg bg-white p-2 shadow-[0_2px_8px_rgba(0,0,0,.15)]">
            <Pi name="room2.png" w={72} h={64} className="h-16 w-[72px] rounded-md object-cover" />
            <div className="min-w-0">
              <div className="text-base font-bold leading-6 text-[#0F172A]">$4,200 / mo</div>
              <div className="truncate text-xs font-bold leading-[18px] text-[#0F172A]">Gordon St 47, Tel Aviv-Yafo</div>
              <div className="text-xs leading-[18px] text-[#475569]">2 bd · 1 ba · 85 m²</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ----- small pieces ----- */
function Badge({ mode, children }: { mode: "walk" | "drive"; children: React.ReactNode }) {
  return (
    <span className="flex shrink-0 items-center gap-1 rounded-full bg-[#EBFEFF] py-1 pl-2 pr-2.5 text-xs font-bold leading-[18px] text-[#0284D6]">
      <Pi name={mode === "walk" ? "walk-badge.svg" : "car-badge.svg"} size={14} /> {children}
    </span>
  );
}

function RowAvatar({ photo, cat, tint, src }: { photo?: string; cat?: { icon: string; bg: string }; tint?: [string, string]; src?: string }) {
  return (
    <span className="relative h-[46px] w-[46px] shrink-0">
      {photo ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={photo} alt="" className="h-[46px] w-[46px] rounded-full object-cover" />
      ) : (
        <span className="block h-[46px] w-[46px] rounded-full" style={{ background: `linear-gradient(160deg, ${tint?.[0]}, ${tint?.[1]})` }} />
      )}
      {cat && (
        <span className="absolute -bottom-1 -right-1 grid h-6 w-6 place-items-center rounded-full border-2 border-white" style={{ background: cat.bg }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          {src ? <img src={src} alt="" width={13} height={13} /> : cat.icon ? <Pi name={cat.icon} size={13} /> : null}
        </span>
      )}
    </span>
  );
}

/** green dot (property) -> blue dot (destination), as drawn in the 9.4 / 9.13 row */
function Route() {
  return (
    <div className="flex gap-2.5 rounded-lg bg-[#F1F5F9] px-3 py-2.5">
      <div className="flex w-3 shrink-0 flex-col items-center py-1.5">
        <span className="h-2.5 w-2.5 rounded-full bg-[#16A34A]" />
        <span className="my-0.5 w-px flex-1 bg-[#CBD5E1]" />
        <span className="h-2.5 w-2.5 rounded-full bg-brand" />
      </div>
      <div className="flex min-w-0 flex-1 flex-col gap-3">
        <div>
          <div className="text-xs leading-[18px] text-[#94A3B8]">Property</div>
          <div className="truncate text-xs leading-[18px] text-[#0F172A]">Gordon St 47, Tel Aviv-Yafo</div>
        </div>
        <div>
          <div className="text-xs leading-[18px] text-[#94A3B8]">Destination</div>
          <div className="truncate text-xs leading-[18px] text-[#0F172A]">Favorite Cafe, 78, Market St, Israel</div>
        </div>
      </div>
    </div>
  );
}

function Cubes({ d, walkKm }: { d: ReturnType<typeof derive>; walkKm: string }) {
  const cube = (label: string, value: string, note: string, color: string, border: string, icon: string) => (
    <div className="flex h-[66px] min-w-0 flex-1 flex-col items-center justify-center rounded-lg bg-[#F1F5F9] text-center" style={{ border: `1.2px solid ${border}` }}>
      <div className="flex items-center gap-1 text-[10px] leading-4" style={{ color }}>
        <Pi name={icon} size={10} /> {label}
      </div>
      <div className="text-lg font-bold leading-6" style={{ color }}>{value}</div>
      <div className="text-[10px] leading-4 text-[#475569]">{note}</div>
    </div>
  );
  return (
    <div className="flex gap-2">
      {cube("Distance", `${d.straight} km`, "straight line", "#006CE4", "#006CE4", "cube-ruler.svg")}
      {cube("Drive", `${d.drive} min`, `${d.driveKm} km`, "#804DD9", "#804DD9", "cube-car.svg")}
      {cube("Walk", `${d.walk} min`, walkKm, "#16A34A", "#BBF7D0", "cube-walk.svg")}
    </div>
  );
}

function Actions({ place, onEdit }: { place: string; onEdit: () => void }) {
  return (
    <div className="flex gap-2">
      <a href={`https://www.google.com/maps/dir/?api=1&origin=${encodeURIComponent("Gordon St 47, Tel Aviv-Yafo")}&destination=${encodeURIComponent(place)}`} target="_blank" rel="noreferrer" className="flex h-9 min-w-0 flex-1 items-center justify-center gap-2 rounded-md bg-brand px-3 text-xs font-medium leading-[18px] text-white transition hover:bg-brand-dark hover:shadow-md active:scale-[.99]">
        <Pi name="directions.svg" size={14} /> Directions on Google Maps
      </a>
      <button onClick={onEdit} className="flex h-9 items-center justify-center gap-1.5 rounded-md border border-[#CBD5E1] bg-white px-3 text-xs font-medium leading-[18px] text-[#0F172A] transition hover:bg-[#F8FAFC] active:scale-[.98]">
        <Pi name="pencil-16.svg" size={14} /> Edit
      </button>
    </div>
  );
}

function Chip({ on, onClick, children }: { on: boolean; onClick: () => void; children: React.ReactNode }) {
  return (
    <button onClick={onClick} className={`h-9 rounded-full px-4 text-sm font-medium leading-5 shadow-[0_2px_8px_rgba(0,0,0,.15)] transition active:scale-[.98] ${on ? "bg-[#0A7CCB] text-white" : "bg-white text-[#0F172A] hover:bg-[#F8FAFC]"}`}>
      {children}
    </button>
  );
}

function RoundBtn({ label, onClick, children }: { label: string; onClick: () => void; children: React.ReactNode }) {
  return (
    <button aria-label={label} onClick={onClick} className="grid h-10 w-10 place-items-center rounded-full bg-white shadow-[0_2px_8px_rgba(0,0,0,.15)] transition hover:bg-[#F1F5F9] active:scale-95">
      <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="#0F172A" strokeWidth="1.6" strokeLinecap="round" aria-hidden>{children}</svg>
    </button>
  );
}
