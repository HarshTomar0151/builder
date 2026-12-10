"use client";

import { useEffect, useRef } from "react";
import mapboxgl from "mapbox-gl";
import * as maplibreNs from "maplibre-gl";
import "mapbox-gl/dist/mapbox-gl.css";
import "maplibre-gl/dist/maplibre-gl.css";
import type { Place } from "@/lib/places";

const TOKEN = process.env.NEXT_PUBLIC_MAPBOX_TOKEN;
const unwrap = <T,>(m: T): T => ((m as unknown as { default?: T }).default ?? m) as T;
const gl = (TOKEN ? unwrap(mapboxgl) : unwrap(maplibreNs)) as unknown as typeof mapboxgl;
if (!TOKEN && typeof window !== "undefined") unwrap(maplibreNs).setWorkerUrl("/maplibre-gl-worker.mjs");

const CENTER: [number, number] = [34.7818, 32.0853];

/** My LifeMap (Figma 7.x): full-bleed map with photo pins for every saved place + the user's avatar. */
export function LifeMapCanvas({ places, selectedId }: { places: Place[]; selectedId?: string | null }) {
  const box = useRef<HTMLDivElement>(null);
  const mapRef = useRef<mapboxgl.Map | null>(null);
  const markers = useRef<mapboxgl.Marker[]>([]);

  useEffect(() => {
    if (!box.current) return;
    if (TOKEN) mapboxgl.accessToken = TOKEN;
    const map = new gl.Map({
      container: box.current,
      style: TOKEN ? "mapbox://styles/mapbox/streets-v12" : "https://tiles.openfreemap.org/styles/positron",
      center: CENTER,
      zoom: 13.4,
      attributionControl: !TOKEN,
    });
    mapRef.current = map;
    const ro = new ResizeObserver(() => map.resize());
    ro.observe(box.current);

    // the user (avatar + online dot)
    const me = document.createElement("div");
    me.style.cssText =
      "width:56px;height:56px;border-radius:9999px;border:4px solid #fff;background:url(/figma/ad67d24ad849f7c3.png) center/cover;box-shadow:0 4px 12px rgba(15,23,42,.3);position:relative";
    me.innerHTML = '<span style="position:absolute;right:-2px;top:-2px;width:14px;height:14px;border-radius:9999px;background:#16a34a;border:2px solid #fff"></span>';
    const meMarker = new gl.Marker({ element: me }).setLngLat(CENTER).addTo(map);

    return () => {
      meMarker.remove();
      ro.disconnect();
      map.remove();
      mapRef.current = null;
    };
  }, []);

  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;
    markers.current.forEach((m) => m.remove());
    markers.current = places.map((p) => {
      const el = document.createElement("div");
      const on = p.id === selectedId;
      el.style.cssText = `position:relative;width:${on ? 54 : 46}px;height:${on ? 54 : 46}px;border-radius:9999px;border:4px solid ${p.ring};background:url(${p.photo}) center/cover;box-shadow:0 4px 10px rgba(15,23,42,.28);cursor:pointer`;
      el.title = p.name;
      el.innerHTML =
        '<span style="position:absolute;right:-8px;top:-6px;width:20px;height:20px;border-radius:9999px;background:#fff;display:grid;place-items:center;box-shadow:0 1px 4px rgba(0,0,0,.25)"><svg width="12" height="12" viewBox="0 0 24 24" fill="#EF4444"><path d="M12 21s-7.5-4.6-9.6-9.2C.9 8.4 3 5 6.4 5c2 0 3.7 1.1 4.6 2.7h2C13.900 6.100 15.600 5 17.600 5 21 5 23.100 8.400 21.600 11.800 19.500 16.400 12 21 12 21z"/></svg></span>';
      return new gl.Marker({ element: el }).setLngLat(p.lngLat).addTo(map);
    });
  }, [places, selectedId]);

  useEffect(() => {
    const p = places.find((x) => x.id === selectedId);
    if (p) mapRef.current?.easeTo({ center: p.lngLat, duration: 500 });
  }, [selectedId, places]);

  // inline style: the map libs ship unlayered CSS that beats Tailwind's layered utilities
  return <div ref={box} style={{ position: "absolute", inset: 0 }} />;
}
