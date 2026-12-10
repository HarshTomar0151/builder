"use client";

import { Suspense, useEffect, useMemo, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { SearchBar, type SearchMode } from "@/components/explore/SearchBar";
import { FilterChips, Toolbar } from "@/components/explore/Toolbar";
import { ListingRow, ListingSplit } from "@/components/explore/ListingCard";
import { NearbyPanel } from "@/components/explore/NearbyPanel";
import { MapPanel } from "@/components/explore/MapPanel";
import { FiltersModal } from "@/components/explore/FiltersModal";
import { EmptyState, SkeletonList, UpdatingOverlay } from "@/components/explore/States";
import { MySearchesSheet } from "@/components/explore/MySearchesSheet";
import { usePlaces } from "@/lib/places-context";
import { projects } from "@/lib/places";
import {
  defaultFilters,
  listings as seedListings,
  nearbyDefault,
  nearbyWithUniversity,
  stayTypeLabels,
} from "@/lib/mock-data";
import type { FilterChip, Filters, SortKey, StayType, ViewMode } from "@/lib/types";

function buildChips(f: Filters): FilterChip[] {
  return [
    { id: "rooms", label: `${f.bedrooms} rooms` },
    { id: "balcony", label: "Balcony" },
    { id: "budget", label: `Budget range: ${f.budgetMin} - ${f.budgetMax}ILS / month` },
  ];
}

/** slider ticks (km): 1 / 2 / 5 / 10 / max — "the slider scales to fit your maximum" */
function stepsFor(max: number): number[] {
  if (max === 20) return [1, 2, 5, 10, 20];
  return [...[1, 2, 5, 10].filter((v) => v < max), max];
}

export default function ExplorePage() {
  return (
    <Suspense>
      <Explore />
    </Suspense>
  );
}

function Explore() {
  const params = useSearchParams();
  const { centers, centerId } = usePlaces();
  const initialType = params.get("type");
  const [stayType, setStayType] = useState<StayType>(
    initialType && initialType in stayTypeLabels ? (initialType as StayType) : "rent",
  );
  const [mode, setMode] = useState<SearchMode>(params.get("mode") === "city" ? "city" : "radius");
  const [city, setCity] = useState("");
  const [maxRadius, setMaxRadius] = useState(20);
  const [radiusKm, setRadiusKm] = useState(2);
  const initialView = params.get("view");
  const [view, setView] = useState<ViewMode>(
    initialView === "map" || initialView === "split" ? initialView : "list",
  );
  const [fullscreen, setFullscreen] = useState(false);
  const [alerts, setAlerts] = useState(true);
  const [sort, setSort] = useState<SortKey>("popularity");
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [filters, setFilters] = useState<Filters>({ ...defaultFilters, budgetMin: 0, budgetMax: 4500 });
  const [chips, setChips] = useState<FilterChip[]>(() =>
    buildChips({ ...defaultFilters, bedrooms: 2, budgetMin: 0, budgetMax: 4500 }),
  );
  const [total, setTotal] = useState(4927);
  const [items, setItems] = useState(seedListings);
  const [searchesOpen, setSearchesOpen] = useState(params.get("panel") === "searches");
  const [stuck, setStuck] = useState(false);

  /* review helpers: ?state=empty | loading | updating */
  const forced = params.get("state");
  const [phase, setPhase] = useState<"idle" | "updating" | "loading">(
    forced === "updating" ? "updating" : forced === "loading" ? "loading" : "idle",
  );
  const [empty, setEmpty] = useState(forced === "empty");
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const run = (p: "updating" | "loading", ms: number) => {
    if (timer.current) clearTimeout(timer.current);
    setPhase(p);
    timer.current = setTimeout(() => setPhase("idle"), ms);
  };

  useEffect(() => {
    const onScroll = () => setStuck(window.scrollY >= 186);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const steps = useMemo(() => stepsFor(maxRadius), [maxRadius]);
  const center = centers.find((c) => c.id === centerId) ?? centers[0];
  const isProject = stayType === "new" && filters.viewAs === "projects";
  const stayLabel = stayType === "new" ? (filters.viewAs === "projects" ? "Project" : "Units") : stayTypeLabels[stayType];
  const loading = phase === "loading";

  const title = loading
    ? "Searching…"
    : empty
      ? "0 results found"
      : isProject
        ? `${total} projects found`
        : `${total.toLocaleString()} Results found`;
  const subtitle =
    mode === "radius"
      ? `Around ${center.name} · Radius ${radiusKm.toFixed(1)} km · ${stayLabel}`
      : `${city || "All cities"} · ${stayLabel}`;

  const sorted = useMemo(() => {
    const arr = [...items];
    switch (sort) {
      case "price-asc":
        return arr.sort((a, b) => a.price - b.price);
      case "price-desc":
        return arr.sort((a, b) => b.price - a.price);
      case "closest":
        return arr.sort((a, b) => a.distanceKm - b.distanceKm);
      case "newest":
        return arr.reverse();
      default:
        return arr;
    }
  }, [items, sort]);

  const toggleLike = (id: string) =>
    setItems((prev) => prev.map((l) => (l.id === id ? { ...l, liked: !l.liked } : l)));

  const clearFilters = () => {
    setChips([]);
    setEmpty(false);
  };

  const common = {
    chips,
    onRemoveChip: (id: string) => setChips((c) => c.filter((x) => x.id !== id)),
    onOpenFilters: () => setFiltersOpen(true),
  };

  const searchBar = (floating?: boolean) => (
    <SearchBar
      stayType={stayType}
      onStayType={(t) => {
        setStayType(t);
        setTotal(t === "sale" ? 412 : 4927);
      }}
      mode={mode}
      onMode={setMode}
      steps={steps}
      radiusKm={radiusKm}
      onRadius={setRadiusKm}
      onMaxRadius={(max) => {
        setMaxRadius(max);
        setRadiusKm((r) => Math.min(r, max));
        run("updating", 1400);
      }}
      city={city}
      onCity={setCity}
      onSearch={() => run("updating", 1400)}
      floating={floating}
    />
  );

  const modal = (
    <FiltersModal
      open={filtersOpen}
      stayType={stayType}
      onStayType={setStayType}
      filters={filters}
      defaults={defaultFilters}
      onClose={() => setFiltersOpen(false)}
      onReset={() => setChips([])}
      onApply={(f, count) => {
        setFilters(f);
        setChips(buildChips(f));
        setTotal(count);
        setEmpty(false);
        setFiltersOpen(false);
        run("loading", 800);
      }}
    />
  );

  const overlays = (
    <>
      {phase === "updating" && <UpdatingOverlay />}
      {searchesOpen && <MySearchesSheet onClose={() => setSearchesOpen(false)} onNew={() => setSearchesOpen(false)} />}
    </>
  );

  /* ---------- full-screen map ---------- */
  if (view === "map" && fullscreen) {
    return (
      <div className="fixed inset-0 z-50 bg-white">
        <MapPanel
          listings={sorted}
          radiusKm={radiusKm}
          className="h-full w-full !rounded-none !border-0"
          fullscreen
          onToggleFullscreen={() => setFullscreen(false)}
          onShowList={() => {
            setFullscreen(false);
            setView("list");
          }}
          popupEnabled
          onLike={toggleLike}
          overlay={
            <div className="w-[min(1100px,calc(100vw-120px))] space-y-3">
              <div className="relative z-40">{searchBar(true)}</div>
              <FilterChips {...common} floating />
            </div>
          }
        />
        {modal}
        {overlays}
      </div>
    );
  }

  const rows = isProject
    ? projects.map((pr, i) => (
        <ListingRow
          key={pr.id}
          l={sorted[i % sorted.length]}
          project={pr}
          onLike={() => toggleLike(sorted[i % sorted.length].id)}
          nearby={<NearbyPanel places={i % 2 === 0 ? nearbyWithUniversity : nearbyDefault} />}
        />
      ))
    : sorted.slice(0, 4).map((l, i) => (
        <ListingRow
          key={l.id}
          l={l}
          onLike={() => toggleLike(l.id)}
          nearby={<NearbyPanel places={i % 2 === 0 ? nearbyWithUniversity : nearbyDefault} />}
        />
      ));

  return (
    <>
      <Header active="explore" />
      {stuck && <div className="fixed inset-x-0 top-0 z-20 h-[113px] bg-white shadow-[0_4px_12px_rgba(15,23,41,0.06)]" />}
      <main className="flex-1">
        <div className="sticky top-3 z-30 px-6 lg:px-0">{searchBar()}</div>

        <div className="mt-7">
          <Toolbar
            title={title}
            subtitle={subtitle}
            alerts={alerts}
            onAlerts={setAlerts}
            onOpenSearches={() => setSearchesOpen(true)}
            view={view}
            onView={setView}
            sort={sort}
            onSort={setSort}
            {...common}
          />
        </div>

        <div className="mx-auto mt-[26px] max-w-[1100px] px-6 lg:px-0">
          {loading ? (
            <SkeletonList />
          ) : empty ? (
            <EmptyState onClear={clearFilters} />
          ) : (
            <>
              {view === "list" && <div className="space-y-4">{rows}</div>}

              {view === "split" && (
                <div className="grid grid-cols-[447px_1fr] items-start gap-5">
                  <div className="space-y-4">
                    {sorted.slice(0, 3).map((l) => (
                      <ListingSplit key={l.id} l={l} onLike={() => toggleLike(l.id)} />
                    ))}
                  </div>
                  <MapPanel
                    listings={sorted}
                    radiusKm={radiusKm}
                    className="sticky top-[129px] h-[590px]"
                    onToggleFullscreen={() => {
                      setView("map");
                      setFullscreen(true);
                    }}
                    onLike={toggleLike}
                  />
                </div>
              )}

              {view === "map" && (
                <MapPanel
                  listings={sorted}
                  radiusKm={radiusKm}
                  className="h-[590px] !rounded-lg !border-[0.8px] !border-[#E7E7E7]"
                  onToggleFullscreen={() => setFullscreen(true)}
                  onShowList={() => setView("list")}
                  popupEnabled
                  onLike={toggleLike}
                  overlay={<FilterChips {...common} floating />}
                />
              )}
            </>
          )}
        </div>
      </main>
      <Footer />
      {modal}
      {overlays}
    </>
  );
}
