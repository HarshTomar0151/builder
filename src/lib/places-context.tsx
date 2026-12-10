"use client";

import { createContext, useCallback, useContext, useMemo, useState } from "react";
import { AddPlaceModal, type PlaceDraft } from "@/components/places/AddPlaceModal";
import { CategoriesModal, ClosestPlaceModal, DeletePlaceModal, SetupLifeMapModal } from "@/components/places/PlaceModals";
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
  | { k: "setup" };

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
      clearPlaces: () => setPlaces([]),
    }),
    [places, centers, centerId, cats],
  );

  const editing = modal.k === "edit" || modal.k === "delete" ? places.find((p) => p.id === modal.id) : undefined;

  return (
    <PlacesContext.Provider value={value}>
      {children}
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
