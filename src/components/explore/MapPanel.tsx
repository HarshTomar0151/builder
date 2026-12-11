"use client";

import { useEffect, useRef, useState } from "react";
import mapboxgl from "mapbox-gl";
import * as maplibreNs from "maplibre-gl";
import "mapbox-gl/dist/mapbox-gl.css";
import "maplibre-gl/dist/maplibre-gl.css";
import type { Feature, FeatureCollection, Polygon } from "geojson";
import { Minimize2 } from "@/components/ui/Icons";
import { Fi } from "../ui/Fi";
import type { Listing } from "@/lib/types";
import { ListingSplit } from "./ListingCard";

const TOKEN = process.env.NEXT_PUBLIC_MAPBOX_TOKEN;

/**
 * With a Mapbox token -> Mapbox GL. Without one -> MapLibre GL (same API) with free
 * OpenFreeMap tiles, so the map always renders in dev. Both are used through the mapboxgl typings.
 */
// UMD/ESM interop: the library may sit on `.default` depending on the bundler
const unwrap = <T,>(m: T): T => ((m as unknown as { default?: T }).default ?? m) as T;
const gl = (TOKEN ? unwrap(mapboxgl) : unwrap(maplibreNs)) as unknown as typeof mapboxgl;

// Turbopack rewrites import.meta.url, so MapLibre can't find its worker on its own:
// serve it from /public (copied from node_modules/maplibre-gl/dist/maplibre-gl-worker.mjs).
if (!TOKEN && typeof window !== "undefined") {
  unwrap(maplibreNs).setWorkerUrl("/maplibre-gl-worker.mjs");
}
const FALLBACK_STYLE = "https://tiles.openfreemap.org/styles/positron"; // free, no API key

const CENTER: [number, number] = [34.7818, 32.0853]; // Tel Aviv, "My office"

/** listing.pin is a 0-100 % placeholder position -> convert to a lng/lat near the centre */
const toLngLat = (p: { x: number; y: number }): [number, number] => [
  CENTER[0] + (p.x - 50) * 0.0006,
  CENTER[1] - (p.y - 56) * 0.0004,
];

const pois: { id: string; label: string; lngLat: [number, number]; ring: string; size: number; img?: string }[] = [
  { id: "office", label: "My office", lngLat: CENTER, ring: "#16a34a", size: 64, img: "/figma/d4bdebc8dc97139d.png" },
  { id: "gym", label: "Gym", lngLat: [CENTER[0] + 0.0121, CENTER[1] - 0.0083] as [number, number], ring: "#1AC8F5", size: 60, img: "/figma/26c75ce029a34c5d.png" },
  { id: "work", label: "Workplace", lngLat: [CENTER[0] + 0.0104, CENTER[1] + 0.0103] as [number, number], ring: "#1AC8F5", size: 60, img: "/figma/0315afd4e54e0998.png" },
  { id: "lib", label: "Local Library", lngLat: [CENTER[0] + 0.0004, CENTER[1] + 0.0136] as [number, number], ring: "#16a34a", size: 60, img: "/figma/4e4f3dfadfb24184.png" },
  { id: "cafe", label: "Favorite Cafe", lngLat: [CENTER[0] - 0.0074, CENTER[1] - 0.0111] as [number, number], ring: "#ec4899", size: 60, img: "/figma/6101ed0557d8acac.png" },
];

/** GeoJSON polygon approximating a circle of `km` around CENTER */
function circle(km: number): Feature<Polygon> {
  const pts: [number, number][] = [];
  const dLat = km / 110.574;
  const dLng = km / (111.32 * Math.cos((CENTER[1] * Math.PI) / 180));
  for (let i = 0; i <= 64; i++) {
    const a = (i / 64) * 2 * Math.PI;
    pts.push([CENTER[0] + dLng * Math.cos(a), CENTER[1] + dLat * Math.sin(a)]);
  }
  return { type: "Feature", properties: {}, geometry: { type: "Polygon", coordinates: [pts] } };
}

const ringsFor = (km: number): FeatureCollection<Polygon> => ({
  type: "FeatureCollection",
  features: [circle(km), circle(km / 4)],
});

const ringLabel = (km: number) => (km < 1 ? `${Math.round(km * 1000)} m` : `${Number.isInteger(km) ? km : km.toFixed(1)} km`);
const ringTop = (km: number): [number, number] => [CENTER[0], CENTER[1] + km / 110.574];

const PIN_BASE =
  "flex h-9 min-w-[87px] items-center justify-center whitespace-nowrap rounded-[10px] border-2 px-3 text-[18px] font-medium leading-none shadow-[0_3px_8px_rgba(15,23,41,.18)] font-sans";
const PIN_IDLE = "border-[#01A3FE] bg-white text-[#0F172A]";
const PIN_ACTIVE = "border-[#0284D6] bg-[#01A3FE] text-white";
const TAIL_IDLE = "/figma/79a5edc201e81314.svg";
const TAIL_ACTIVE = "/figma/84a6d363fc39898f.svg";

interface Props {
  listings: Listing[];
  radiusKm: number;
  className?: string;
  fullscreen?: boolean;
  onToggleFullscreen?: () => void;
  /** map-only view: floating "Show list" button */
  onShowList?: () => void;
  /** top-left overlay (filter chips) */
  overlay?: React.ReactNode;
  popupEnabled?: boolean;
  /** extra block under the popup card (WeSearch comments) + the extra height it adds, in px (after the 0.62 scale) */
  popupBottom?: React.ReactNode;
  popupExtraH?: number;
  onLike: (id: string) => void;
}

export function MapPanel({
  listings,
  radiusKm,
  className = "",
  fullscreen,
  onToggleFullscreen,
  onShowList,
  overlay,
  popupEnabled = false,
  popupBottom,
  popupExtraH = 0,
  onLike,
}: Props) {
  const box = useRef<HTMLDivElement>(null);
  const mapRef = useRef<mapboxgl.Map | null>(null);
  const [ready, setReady] = useState(false); // style loaded (rings layer)
  const [created, setCreated] = useState(false); // map instance exists (markers)
  const [hover, setHover] = useState<string | null>(null);
  const [hoverPos, setHoverPos] = useState<{ x: number; y: number } | null>(null);
  const [size, setSize] = useState({ w: 0, h: 0 });
  const popupHovered = useRef(false);

  /* ---- create the map once ---- */
  useEffect(() => {
    if (!box.current) return;
    if (TOKEN) mapboxgl.accessToken = TOKEN;
    const map = new gl.Map({
      container: box.current,
      style: TOKEN ? "mapbox://styles/mapbox/streets-v12" : FALLBACK_STYLE,
      center: CENTER,
      zoom: 13.2,
      attributionControl: !TOKEN,
    });
    mapRef.current = map;
    setCreated(true);

    map.on("load", () => {
      map.addSource("rings", { type: "geojson", data: ringsFor(radiusKm) });
      map.addLayer({
        id: "rings-fill",
        type: "fill",
        source: "rings",
        paint: { "fill-color": "#0aa0f5", "fill-opacity": 0.1 },
      });
      map.addLayer({
        id: "rings-line",
        type: "line",
        source: "rings",
        paint: { "line-color": "#0aa0f5", "line-opacity": 0.45, "line-width": 1 },
      });
      setReady(true);
    });

    const ro = new ResizeObserver(() => {
      map.resize();
      if (box.current) setSize({ w: box.current.clientWidth, h: box.current.clientHeight });
    });
    ro.observe(box.current);

    return () => {
      ro.disconnect();
      map.remove();
      mapRef.current = null;
      setReady(false);
      setCreated(false);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  /* ---- radius rings + fit ---- */
  useEffect(() => {
    const map = mapRef.current;
    if (!map || !ready) return;
    (map.getSource("rings") as mapboxgl.GeoJSONSource | undefined)?.setData(ringsFor(radiusKm));
    const dLat = radiusKm / 110.574;
    const dLng = radiusKm / (111.32 * Math.cos((CENTER[1] * Math.PI) / 180));
    map.fitBounds(
      [
        [CENTER[0] - dLng, CENTER[1] - dLat],
        [CENTER[0] + dLng, CENTER[1] + dLat],
      ],
      { padding: fullscreen ? 215 : 60, duration: 500, maxZoom: 15 },
    );
  }, [radiusKm, ready, fullscreen]);

  /* ---- ring labels ("2 km" / "500 m" chips on top of each ring) ---- */
  useEffect(() => {
    const map = mapRef.current;
    if (!map || !created) return;
    const markers = [radiusKm, radiusKm / 4].map((km) => {
      const el = document.createElement("div");
      el.className = "pointer-events-none rounded-full bg-white px-2 py-0.5 font-sans text-[11px] font-semibold leading-4 text-brand shadow-[0_1px_4px_rgba(15,23,41,.2)]";
      el.textContent = ringLabel(km);
      return new gl.Marker({ element: el, anchor: "center" }).setLngLat(ringTop(km)).addTo(map);
    });
    return () => markers.forEach((m) => m.remove());
  }, [radiusKm, created]);

  /* ---- POI markers (static) ---- */
  useEffect(() => {
    const map = mapRef.current;
    if (!map || !created) return;
    const markers = pois.map((p) => {
      const el = document.createElement("div");
      el.className = "lm-poi flex flex-col items-center font-sans";
      el.innerHTML = `<span style="width:${p.size}px;height:${p.size}px;border:4px solid ${p.ring};${p.img ? `background-image:url(${p.img})` : ""}" class="block rounded-full bg-slate-300 bg-cover bg-center shadow-md" ></span><span class="mt-1 rounded-full bg-white px-2.5 py-0.5 text-[13px] font-semibold leading-4 text-[#0F172A] shadow-[0_2px_6px_rgba(15,23,41,.18)]">${p.label}</span>`;
      return new gl.Marker({ element: el, anchor: "center" }).setLngLat(p.lngLat).addTo(map);
    });
    return () => markers.forEach((m) => m.remove());
  }, [created]);

  /* ---- price pins ---- */
  useEffect(() => {
    const map = mapRef.current;
    if (!map || !created) return;
    const markers = listings.map((l) => {
      // wrapper = positioned by the map lib; box + tail are Figma-style price pin
      const el = document.createElement("div");
      el.className = "lm-marker flex cursor-pointer flex-col items-center";
      const box = document.createElement("div");
      box.className = `${PIN_BASE} ${PIN_IDLE}`;
      box.textContent = `$${l.price.toLocaleString()}`;
      const tail = document.createElement("img");
      tail.src = TAIL_IDLE;
      tail.width = 20;
      tail.height = 12;
      tail.draggable = false;
      tail.style.marginTop = "-2px";
      el.append(box, tail);
      el.addEventListener("mouseenter", () => {
        box.className = `${PIN_BASE} ${PIN_ACTIVE}`;
        tail.src = TAIL_ACTIVE;
        el.style.zIndex = "10";
        const pt = map.project(toLngLat(l.pin));
        setHoverPos({ x: pt.x, y: pt.y });
        setHover(l.id);
      });
      el.addEventListener("mouseleave", () => {
        box.className = `${PIN_BASE} ${PIN_IDLE}`;
        tail.src = TAIL_IDLE;
        el.style.zIndex = "";
        // popup keeps itself open while hovered (see onMouseEnter on popup)
        setTimeout(() => setHover((h) => (h === l.id && !popupHovered.current ? null : h)), 120);
      });
      return new gl.Marker({ element: el, anchor: "bottom" }).setLngLat(toLngLat(l.pin)).addTo(map);
    });
    return () => markers.forEach((m) => m.remove());
  }, [listings, created]);

  const active = listings.find((l) => l.id === hover);

  // keep popup anchored while the map moves/zooms
  useEffect(() => {
    const map = mapRef.current;
    if (!map || !active) return;
    const update = () => {
      const pt = map.project(toLngLat(active.pin));
      setHoverPos({ x: pt.x, y: pt.y });
    };
    map.on("move", update);
    return () => {
      map.off("move", update);
    };
  }, [active]);

  const POP_W = 278; // split card (448) scaled to 0.62
  const POP_H = 354 + popupExtraH;
  const left = hoverPos ? Math.min(Math.max(8, hoverPos.x - POP_W - 16), Math.max(8, size.w - POP_W - 8)) : 0;
  const top = hoverPos ? Math.min(Math.max(60, hoverPos.y - 150), Math.max(60, size.h - POP_H - 8)) : 0;

  return (
    <div className={`relative overflow-hidden rounded-xl border border-line ${className}`}>
      {/* inline style: the map libs ship unlayered CSS (position: relative) that beats Tailwind v4's layered utilities */}
      <div ref={box} style={{ position: "absolute", inset: 0 }} />

      {overlay &&
        (fullscreen ? (
          <div className="pointer-events-none absolute inset-x-0 top-6 z-30 flex justify-center">
            <div className="pointer-events-auto">{overlay}</div>
          </div>
        ) : (
          <div className="absolute left-4 top-4 z-30">{overlay}</div>
        ))}

      {popupEnabled && active && hoverPos && (
        <div
          className="absolute z-40"
          style={{ left, top, width: POP_W }}
          onMouseEnter={() => {
            popupHovered.current = true;
          }}
          onMouseLeave={() => {
            popupHovered.current = false;
            setHover(null);
          }}
        >
          <div style={{ width: POP_W, height: POP_H }} className="rounded-lg shadow-[0_8px_24px_rgba(15,23,41,.22)]">
            <div style={{ width: 448, transform: "scale(0.62)", transformOrigin: "top left" }}>
              <ListingSplit l={active} popup onLike={() => onLike(active.id)} bottom={popupBottom} />
            </div>
          </div>
        </div>
      )}

      {onShowList && (
        <button
          onClick={onShowList}
          className="absolute left-4 top-1/2 z-30 flex h-[46px] -translate-y-1/2 items-center gap-2 rounded-full bg-brand px-5 text-sm font-medium text-white shadow-lg"
        >
          <Fi name="listWhite" size={18} /> Show list
        </button>
      )}

      {onToggleFullscreen && (
        <button
          aria-label={fullscreen ? "Exit full screen" : "Full screen"}
          onClick={onToggleFullscreen}
          className="absolute right-[21px] top-6 z-30 grid h-11 w-11 place-items-center rounded-full bg-white shadow-[0_3.5px_6.2px_rgba(15,23,41,.15)]"
        >
          {fullscreen ? <Minimize2 size={16} /> : <Fi name="expand" size={18} />}
        </button>
      )}

      <div className="absolute bottom-6 right-[21px] z-30 flex flex-col gap-2">
        <button aria-label="Zoom in" onClick={() => mapRef.current?.zoomIn()} className="grid h-11 w-11 place-items-center rounded-full bg-white shadow-[0_3.5px_6.2px_rgba(15,23,41,.15)]">
          <Fi name="zoomIn" size={18} />
        </button>
        <button aria-label="Zoom out" onClick={() => mapRef.current?.zoomOut()} className="grid h-11 w-11 place-items-center rounded-full bg-white shadow-[0_3.5px_6.2px_rgba(15,23,41,.15)]">
          <Fi name="zoomOut" size={18} />
        </button>
      </div>
    </div>
  );
}







