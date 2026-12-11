"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { AddPlaceModal, type PlaceDraft } from "@/components/places/AddPlaceModal";
import { CategoriesModal, ClosestPlaceModal, DeletePlaceModal, SetupLifeMapModal } from "@/components/places/PlaceModals";
import { BigMapModal, type BigMapOpts } from "@/components/places/BigMapModal";
import { catFor, PlaceDetailsModal, RemoveLocationModal, SelectLocationsModal, Toast, type PlaceInfo } from "@/components/places/LocationModals";
import { places as mapPlaces } from "@/lib/property-data";
import {
  cafePhoto,
  defaultCategories,
  initialCenters,
  initialPlaces,
  type Center,
  type Place,
} from "@/lib/places";

type ModalState =
  | { k: "none" }
  | { k: "add" }
  | { k: "edit"; id: string }
  | { k: "delete"; id: string }
  | { k: "categories" }
  | { k: "closest"; kind: string }
  | { k: "setup" }
  | { k: "details"; id: string }
  | { k: "select"; empty?: boolean }
  | { k: "remove"; id: string };

interface Ctx {
  places: Place[];
  centers: Center[];
  centerId: string;
  setCenterId: (id: string) => void;
  categories: string[];
  openAdd: () => void;
  openEdit: (id: string) => void;
  openDelete: (id: string) => void;
  openCategories: () => void;
  openClosest: (kind: string) => void;
  openSetup: () => void;
  /** Figma 9.2 / 9.3 saved-place details */
  openDetails: (id: string) => void;
  /** Figma 9.5 / 9.9 select saved locations */
  openSelect: (empty?: boolean) => void;
  /** Figma 9.4 / 9.11 / 9.13 / 10.x big map */
  openBigMap: (o?: BigMapOpts) => void;
  /** wipe the list (used by the empty state preview) */
  clearPlaces: () => void;
}

const PlacesContext = createContext<Ctx | null>(null);

export function usePlaces() {
  const c = useContext(PlacesContext);
  if (!c) throw new Error("usePlaces must be used inside <PlacesProvider>");
  return c;
}

/** Shared "My places" state + the modals that edit it (used by Explore and My LifeMap). */
export function PlacesProvider({ children }: { children: React.ReactNode }) {
  const [places, setPlaces] = useState<Place[]>(initialPlaces);
  const [centers, setCenters] = useState<Center[]>(initialCenters);
  const [centerId, setCenterId] = useState("office");
  const [cats, setCats] = useState<string[]>(defaultCategories);
  const [modal, setModal] = useState<ModalState>({ k: "none" });
  const [savedClosest, setSavedClosest] = useState<string[]>([]);
  const [bigMap, setBigMap] = useState<BigMapOpts | null>(null);
  const [toast, setToast] = useState<{ title: string; text: string } | null>(null);
  const closeBigMap = useCallback(() => setBigMap(null), []);
  const closeToast = useCallback(() => setToast(null), []);

  /* dev / review links: ?modal=details | details-nophoto | select | select-empty | remove | bigmap | surroundings | bigmap-route | bigmap-landmarks | categories */
  useEffect(() => {
    const m = new URLSearchParams(window.location.search).get("modal");
    if (!m) return;
    const t = setTimeout(() => {
      if (m === "details") setModal({ k: "details", id: "cafe" });
      else if (m === "details-nophoto") setModal({ k: "details", id: "nophoto" });
      else if (m === "select") setModal({ k: "select" });
      else if (m === "select-empty") setModal({ k: "select", empty: true });
      else if (m === "remove") setModal({ k: "remove", id: "mae" });
      else if (m === "categories") setModal({ k: "categories" });
      else if (m === "bigmap") setBigMap({ variant: "big" });
      else if (m === "surroundings") setBigMap({ variant: "surroundings" });
      else if (m === "bigmap-route") setBigMap({ variant: "big", expand: "cafe" });
      else if (m === "bigmap-landmarks") setBigMap({ variant: "big", tab: "landmarks" });
    }, 0);
    return () => clearTimeout(t);
  }, []);

  const close = useCallback(() => setModal({ k: "none" }), []);

  const addPlace = (d: PlaceDraft) => {
    const id = `p-${Date.now()}`;
    const base: [number, number] = [34.7818, 32.0853];
    setPlaces((p) => [
      ...p,
      {
        id,
        name: d.name,
        address: d.address || "Tel Aviv-Yafo, Israel",
        photo: d.photo ?? cafePhoto,
        ring: "#0aa0f5",
        mode: "walk",
        min: 10,
        dist: "1.2 km",
        lngLat: [base[0] + (Math.random() - 0.5) * 0.02, base[1] + (Math.random() - 0.5) * 0.02],
      },
    ]);
    setCenters((c) => [...c, { id, name: d.name, address: d.address || "Tel Aviv-Yafo", icon: "building", dist: "1.2 km" }]);
    close();
  };

  const value = useMemo<Ctx>(
    () => ({
      places,
      centers,
      centerId,
      setCenterId,
      categories: cats,
      openAdd: () => setModal({ k: "add" }),
      openEdit: (id) => setModal({ k: "edit", id }),
      openDelete: (id) => setModal({ k: "delete", id }),
      openCategories: () => setModal({ k: "categories" }),
      openClosest: (kind) => setModal({ k: "closest", kind }),
      openSetup: () => setModal({ k: "setup" }),
      openDetails: (id) => setModal({ k: "details", id }),
      openSelect: (empty) => setModal({ k: "select", empty }),
      openBigMap: (o) => setBigMap(o ?? {}),
      clearPlaces: () => setPlaces([]),
    }),
    [places, centers, centerId, cats],
  );

  /** details modal data: bigmap pins (property-data), user places, or the demo "no photo" place */
  const detailInfo = (id: string): PlaceInfo | null => {
    const mp = mapPlaces.find((x) => x.id === id);
    if (mp) {
      const km = parseFloat(mp.from) / (mp.from.endsWith(" m") ? 1000 : 1);
      const [min] = mp.badge.split(" · ");
      return { id, name: mp.name, address: mp.address, photo: `/figma/property/${mp.photo}`, cat: mp.cat ? { icon: mp.cat.icon, bg: mp.cat.bg } : undefined, mode: mp.mode, km, min: parseInt(min), label: mp.badge.split(" · ")[1] };
    }
    if (id === "nophoto") return { id, name: "Favorite Cafe", address: "78, Market St, Israel", photo: "", cat: catFor("cafe"), mode: "walk", km: 0.9, min: 12 };
    if (id === "university") return { id, name: "My university", address: "Ramat Aviv, Tel Aviv", photo: "/figma/1b78b1677ade5599.png", mode: "walk", km: 0.8, min: 11 };
    const up = places.find((x) => x.id === id);
    if (!up) return null;
    const km = parseFloat(up.dist) / (up.dist.endsWith(" m") ? 1000 : 1);
    return { id, name: up.name, address: up.address, photo: up.photo, cat: catFor(up.badge), mode: up.mode, km, min: up.min };
  };
  const detail = modal.k === "details" ? detailInfo(modal.id) : null;
  const editing = modal.k === "edit" || modal.k === "delete" ? places.find((p) => p.id === modal.id) : undefined;

  return (
    <PlacesContext.Provider value={value}>
      {children}
      {bigMap && (
        <BigMapModal
          opts={bigMap}
          cats={cats}
          onClose={closeBigMap}
          onOpenPlace={(id) => setModal({ k: "details", id })}
          onOpenCategories={() => setModal({ k: "categories" })}
          onAdd={() => setModal({ k: "add" })}
        />
      )}
      {modal.k === "details" && detail && <PlaceDetailsModal place={detail} onClose={close} onEdit={() => (places.some((x) => x.id === detail.id) ? setModal({ k: "edit", id: detail.id }) : close())} />}
      {modal.k === "select" && (
        <SelectLocationsModal
          empty={modal.empty}
          onClose={close}
          onApply={() => {
            close();
            setToast({ title: "Saved", text: "Your locations have been updated." });
          }}
          onAdd={() => setModal({ k: "add" })}
          onTemplates={() => setModal({ k: "setup" })}
        />
      )}
      {modal.k === "remove" && <RemoveLocationModal name="Mae Cafe" onCancel={close} onRemove={close} />}
      {toast && <Toast title={toast.title} text={toast.text} onDone={closeToast} />}
      {modal.k === "add" && <AddPlaceModal onClose={close} onSave={addPlace} />}
      {modal.k === "edit" && editing && (
        <AddPlaceModal
          edit={editing}
          onClose={close}
          onSave={(d) => {
            setPlaces((p) => p.map((x) => (x.id === editing.id ? { ...x, name: d.name, address: d.address, photo: d.photo ?? x.photo } : x)));
            close();
          }}
          onRemove={() => setModal({ k: "delete", id: editing.id })}
        />
      )}
      {modal.k === "delete" && editing && (
        <DeletePlaceModal
          name={editing.name}
          onCancel={close}
          onDelete={() => {
            setPlaces((p) => p.filter((x) => x.id !== editing.id));
            setCenters((c) => c.filter((x) => x.id !== editing.id));
            close();
          }}
        />
      )}
      {modal.k === "categories" && (
        <CategoriesModal
          selected={cats}
          onClose={close}
          onSave={(s) => {
            setCats(s);
            close();
          }}
        />
      )}
      {modal.k === "closest" && (
        <ClosestPlaceModal
          kind={modal.kind}
          saved={savedClosest.includes(modal.kind)}
          onSave={() => setSavedClosest((s) => [...s, modal.kind])}
          onClose={close}
        />
      )}
      {modal.k === "setup" && (
        <SetupLifeMapModal
          onSkip={close}
          onContinue={(names) => {
            names.forEach((n) =>
              setPlaces((p) => [
                ...p,
                {
                  id: `t-${n}`,
                  name: n,
                  address: "Tel Aviv-Yafo, Israel",
                  photo: cafePhoto,
                  ring: "#0aa0f5",
                  mode: "walk",
                  min: 10,
                  dist: "1 km",
                  lngLat: [34.7818 + (Math.random() - 0.5) * 0.02, 32.0853 + (Math.random() - 0.5) * 0.02],
                },
              ]),
            );
            close();
          }}
        />
      )}
    </PlacesContext.Provider>
  );
}
