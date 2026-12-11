import mapboxgl from "mapbox-gl";
import * as maplibreNs from "maplibre-gl";
import "mapbox-gl/dist/mapbox-gl.css";
import "maplibre-gl/dist/maplibre-gl.css";

/** Mapbox GL when NEXT_PUBLIC_MAPBOX_TOKEN is set, otherwise MapLibre GL + free OpenFreeMap tiles (same API). */
export const TOKEN = process.env.NEXT_PUBLIC_MAPBOX_TOKEN;
const unwrap = <T,>(m: T): T => ((m as unknown as { default?: T }).default ?? m) as T;
export const gl = (TOKEN ? unwrap(mapboxgl) : unwrap(maplibreNs)) as unknown as typeof mapboxgl;
if (typeof window !== "undefined") {
  if (TOKEN) mapboxgl.accessToken = TOKEN;
  else unwrap(maplibreNs).setWorkerUrl("/maplibre-gl-worker.mjs");
}
export const MAP_STYLE = TOKEN ? "mapbox://styles/mapbox/streets-v12" : "https://tiles.openfreemap.org/styles/positron";
/** Tel Aviv: the property */
export const HOME: [number, number] = [34.7818, 32.0853];
