"use client";

import { Suspense, useEffect, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Fi } from "@/components/ui/Fi";
import { FilterChips, Toolbar } from "@/components/explore/Toolbar";
import { ListingRow, ListingSplit } from "@/components/explore/ListingCard";
import { NearbyPanel } from "@/components/explore/NearbyPanel";
import { MapPanel } from "@/components/explore/MapPanel";
import { FiltersModal } from "@/components/explore/FiltersModal";
import { MySearchesSheet } from "@/components/explore/MySearchesSheet";
import { WorkspaceBar } from "@/components/wesearch/WorkspaceBar";
import { ListsDrawer } from "@/components/wesearch/ListsDrawer";
import { CreateListModal, InviteModal, CoverPhotoModal } from "@/components/wesearch/WeModals";
import { CommentsPanel, CompactComments, SaverStack, SavedStrip } from "@/components/wesearch/CommentsSection";
import { ListingCommentModal, type ListingModalVariant } from "@/components/wesearch/ListingModal";
import { HeartLine } from "@/components/wesearch/WeIcons";
import { defaultFilters, listings as seedListings, nearbyDefault, nearbyWithUniversity } from "@/lib/mock-data";
import { lists } from "@/lib/wesearch-data";
import type { FilterChip, Filters, SortKey, StayType, ViewMode } from "@/lib/types";

const chipsFor = (f: Filters): FilterChip[] => [
  { id: "rooms", label: `${f.bedrooms} rooms` },
  { id: "balcony", label: "Balcony" },
  { id: "budget", label: `Budget range: ${f.budgetMin} - ${f.budgetMax}ILS / month` },
];

export default function WeSearchPage() {
  return (
    <Suspense>
      <WeSearch />
    </Suspense>
  );
}

type Modal = null | "create" | "cover" | "invite" | ListingModalVariant;

function WeSearch() {
  const params = useSearchParams();
  const q = params.get("modal");
  const [view, setView] = useState<ViewMode>(params.get("view") === "split" ? "split" : params.get("view") === "map" ? "map" : "list");
  const [alerts, setAlerts] = useState(true);
  const [sort, setSort] = useState<SortKey>("popularity");
  const [stayType, setStayType] = useState<StayType>("rent");
  const [filters, setFilters] = useState<Filters>({ ...defaultFilters, bedrooms: 2, budgetMin: 0, budgetMax: 4500 });
  const [chips, setChips] = useState<FilterChip[]>(() => chipsFor({ ...defaultFilters, bedrooms: 2, budgetMin: 0, budgetMax: 4500 }));
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [searchesOpen, setSearchesOpen] = useState(false);
  const [items, setItems] = useState(seedListings);
  const [drawer, setDrawer] = useState(params.get("drawer") === "1");
  const [listId, setListId] = useState(params.get("empty") === "1" ? "paris" : "dream");
  const [modal, setModal] = useState<Modal>(q === "create" || q === "cover" || q === "invite" || q === "oren" || q === "lowered" || q === "unrated" ? (q as Modal) : null);
  const [stuck, setStuck] = useState(false);

  useEffect(() => {
    const onScroll = () => setStuck(window.scrollY >= 245);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    const open = () => setModal("oren");
    window.addEventListener("we-open-listing", open);
    return () => { window.removeEventListener("scroll", onScroll); window.removeEventListener("we-open-listing", open); };
  }, []);

  const list = lists.find((l) => l.id === listId) ?? lists[0];
  const empty = list.count === 0;
  const total = empty ? 0 : list.count;
  const sorted = useMemo(() => {
    const a = [...items];
    if (sort === "price-asc") return a.sort((x, y) => x.price - y.price);
    if (sort === "price-desc") return a.sort((x, y) => y.price - x.price);
    if (sort === "closest") return a.sort((x, y) => x.distanceKm - y.distanceKm);
    return a;
  }, [items, sort]);
  const toggleLike = (id: string) => setItems((p) => p.map((l) => (l.id === id ? { ...l, liked: !l.liked } : l)));
  const common = { chips, onRemoveChip: (id: string) => setChips((c) => c.filter((x) => x.id !== id)), onOpenFilters: () => setFiltersOpen(true) };

  const expandBtn = (
    <button className="flex h-9 items-center gap-2 rounded-full bg-white px-4 text-xs font-medium text-[#0284D6] shadow-[0_2px_8px_rgba(15,23,41,.18)] transition hover:bg-[#F8FAFC] active:scale-95">
      <Fi name="expand" size={14} /> Expand map
    </button>
  );

  return (
    <>
      <Header active="wesearch" compact />
      {stuck && <div className="fixed inset-x-0 top-0 z-20 h-[69px] bg-white shadow-[0_4px_12px_rgba(15,23,41,0.06)]" />}
      <WorkspaceBar drawerOpen={drawer} onBurger={() => setDrawer((d) => !d)} onInvite={() => setModal("invite")} />

      <main className="relative flex-1 bg-[#F8FAFC] pb-10">
        {drawer && (
          <ListsDrawer
            activeId={listId}
            onPick={(id) => { setListId(id); setDrawer(false); }}
            onCreate={() => { setDrawer(false); setModal("create"); }}
            onClose={() => setDrawer(false)}
          />
        )}

        <div className="pt-8">
          <Toolbar
            title={`${total} Results found`}
            subtitle="Around My office · Radius 2 km"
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
          {empty ? (
            <div className="mx-auto flex w-[312px] flex-col items-center pb-20 pt-[72px] text-center">
              <span className="grid h-14 w-14 place-items-center rounded-full bg-[#EBFEFF] text-[#01A3FE]"><HeartLine size={22} /></span>
              <h2 className="mt-4 text-xl font-bold leading-7 text-[#0F172A]">No listings in this list yet</h2>
              <p className="mt-1 text-sm leading-5 text-[#475569]">Tap the heart on any listing to save it here.</p>
              <a href="/explore" className="mt-4 flex h-11 items-center rounded-full bg-[#01A3FE] px-10 text-sm font-medium leading-5 text-white transition hover:bg-[#0291E3] active:scale-95">Explore listings</a>
            </div>
          ) : (
            <>
              {view === "list" && (
                <div className="space-y-4">
                  {sorted.slice(0, 2).map((l, i) => (
                    <div key={l.id} className="overflow-hidden rounded-lg border-[0.8px] border-[#E7E7E7] bg-white">
                      <ListingRow bare l={l} onLike={() => toggleLike(l.id)} nearby={<NearbyPanel places={i % 2 === 0 ? nearbyWithUniversity : nearbyDefault} />} />
                      <SavedStrip />
                      <CommentsPanel defaultOpen={params.get("expand") === "1" && i === 0} />
                    </div>
                  ))}
                </div>
              )}

              {view === "split" && (
                <div className="grid grid-cols-[447px_1fr] items-start gap-5">
                  <div className="space-y-4">
                    {sorted.slice(0, 3).map((l) => (
                      <ListingSplit key={l.id} l={l} onLike={() => toggleLike(l.id)} top={<SaverStack size={22} n={3} />} bottom={<div className="border-t border-[#E7E7E7] pt-3"><CompactComments /></div>} />
                    ))}
                  </div>
                  <MapPanel listings={sorted} radiusKm={2} className="sticky top-[129px] h-[590px]" overlay={expandBtn} onToggleFullscreen={() => setView("map")} onLike={toggleLike} />
                </div>
              )}

              {view === "map" && (
                <MapPanel
                  listings={sorted}
                  radiusKm={2}
                  className="h-[590px] !rounded-lg !border-[0.8px] !border-[#E7E7E7]"
                  overlay={expandBtn}
                  onShowList={() => setView("list")}
                  popupEnabled
                  popupBottom={<div className="border-t border-[#E7E7E7] px-5 pb-4 pt-3"><CompactComments map /></div>}
                  popupExtraH={68}
                  onLike={toggleLike}
                />
              )}
            </>
          )}
        </div>
      </main>
      <Footer />

      <FiltersModal
        open={filtersOpen}
        stayType={stayType}
        onStayType={setStayType}
        filters={filters}
        defaults={defaultFilters}
        onClose={() => setFiltersOpen(false)}
        onReset={() => setChips([])}
        onApply={(f) => { setFilters(f); setChips(chipsFor(f)); setFiltersOpen(false); }}
      />
      {searchesOpen && <MySearchesSheet onClose={() => setSearchesOpen(false)} onNew={() => setSearchesOpen(false)} />}
      {modal === "create" && <CreateListModal onClose={() => setModal(null)} onCreate={() => setModal(null)} />}
      {modal === "cover" && <CoverPhotoModal onClose={() => setModal(null)} onUse={() => setModal(null)} />}
      {modal === "invite" && <InviteModal onClose={() => setModal(null)} />}
      {(modal === "oren" || modal === "lowered" || modal === "unrated") && <ListingCommentModal variant={modal} onClose={() => setModal(null)} />}
    </>
  );
}
