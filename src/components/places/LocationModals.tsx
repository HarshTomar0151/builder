"use client";

import { useEffect, useMemo, useState } from "react";
import { Modal } from "../ui/Modal";
import { Pi } from "../property/Pi";
import { AddPlaceModal } from "./AddPlaceModal";
import { closestInfo, type ClosestInfo, type Place } from "@/lib/places";

/* ------------------------------------------------------------------------------------------
 * Figma 9.2 / 9.3 "Saved place" · 9.5 / 9.9 "Select saved locations" · 9.8 "Remove location"
 * Spacing tokens: xs 4 · sm 8 · sm-plus 10 · md 12 · md-plus 14 · lg 16 · lg-plus 20 · 2xl 24 · 2xl-plus 28
 * ---------------------------------------------------------------------------------------- */

const SHADOW = "shadow-[0_2px_8px_rgba(0,0,0,.15)]";

/** 40 x 40 round close button, bg #F1F5F9 (bg/subtle) */
export function RoundClose({ onClick, className = "" }: { onClick: () => void; className?: string }) {
  return (
    <button
      type="button"
      aria-label="Close"
      onClick={onClick}
      className={`grid h-10 w-10 shrink-0 place-items-center rounded-full bg-[#F1F5F9] transition hover:bg-[#E2E8F0] active:scale-95 ${className}`}
    >
      <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden>
        <path d="M3.5 3.5l9 9M12.5 3.5l-9 9" stroke="#0F172A" strokeWidth="1.6" strokeLinecap="round" />
      </svg>
    </button>
  );
}

/* ------------------------------ "Next place" footer (Locations nearby 3.2 / 3.3) ------------------------------ */
export interface NextNav { label: string; name: string; onPrev: () => void; onNext: () => void }

export function NextFooter({ nav, className = "-mx-6 -mb-2 px-6" }: { nav: NextNav; className?: string }) {
  return (
    <div className={`flex items-center justify-between gap-3 border-t border-[#E2E8F0] pt-3 ${className}`}>
      <button type="button" aria-label="Previous place" onClick={nav.onPrev} className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-[#F1F5F9] transition hover:bg-[#E2E8F0] active:scale-95">
        <Pi name="chev-left.svg" size={14} />
      </button>
      <div className="min-w-0 flex-1 text-center">
        <div className="text-xs leading-[15px] text-[#94A3B8]">{nav.label}</div>
        <div className="truncate text-sm leading-[18px] text-[#0F172A]">{nav.name}</div>
      </div>
      <button type="button" aria-label="Next place" onClick={nav.onNext} className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-brand transition hover:bg-brand-dark active:scale-95">
        <Pi name="chev-right.svg" size={14} className="brightness-0 invert" />
      </button>
    </div>
  );
}

/* ------------------------------ Saved place (9.2 / 9.3) ------------------------------ */

export interface PlaceInfo {
  id: string;
  name: string;
  address: string;
  /** full url; empty -> "no photo yet" (9.3) */
  photo: string;
  /** small round badge on the avatar */
  cat?: { icon: string; bg: string };
  mode: "walk" | "drive";
  /** distance in km (route distance for the chosen mode) */
  km: number;
  /** label shown in the badge / walk cube, e.g. "0.9 km" or "600 m" */
  label?: string;
  min: number;
}

const catIcon = { cafe: { icon: "cat-cafe.svg", bg: "#FFEDD5" }, library: { icon: "cat-school.svg", bg: "#EBFEFF" }, gym: { icon: "cat-gym.svg", bg: "#FCE7F3" } };
export const catFor = (badge?: string) => (badge ? catIcon[badge as keyof typeof catIcon] : undefined);

const fmtKm = (km: number) => (km < 1 ? `${Math.round(km * 1000)} m` : `${+km.toFixed(1)} km`);
/** the Figma numbers for the cafe are straight 0.7 km / drive 4 min (3.2 km) / walk 12 min (0.9 km) */
export const derive = (km: number) => ({ straight: +(km * 0.78).toFixed(1), driveKm: +(km * 3.55).toFixed(1), drive: Math.max(2, Math.round(km * 4.4)), walk: Math.max(1, Math.round(km * 13.4)) });

function Cube({ label, value, note, color, border, bg, icon }: { label: string; value: string; note: string; color: string; border: string; bg: string; icon: string }) {
  return (
    <div className="flex h-[83px] min-w-0 flex-1 flex-col items-center justify-center rounded-[14px] px-3 text-center" style={{ border: `1.5px solid ${border}`, background: bg }}>
      <div className="flex items-center gap-1 text-xs leading-[18px]" style={{ color }}>
        <Pi name={icon} size={12} /> {label}
      </div>
      <div className="text-[22px] font-bold leading-5" style={{ color }}>{value}</div>
      <div className="text-xs leading-[18px] text-[#475569]">{note}</div>
    </div>
  );
}

export function PlaceDetailsModal({
  place,
  property = { title: "Private house, The old north", address: "Gordon St 47, Tel Aviv-Yafo" },
  onClose,
  onEdit,
  nav,
  z,
}: {
  place: PlaceInfo;
  property?: { title: string; address: string };
  onClose: () => void;
  onEdit?: () => void;
  nav?: NextNav;
  z?: string;
}) {
  const hasPhoto = !!place.photo;
  return (
    <Modal onClose={onClose} z={z} className={`flex w-full max-w-[560px] flex-col gap-4 rounded-3xl p-6 ${SHADOW}`}>
      <div className="flex items-start gap-3">
        <div className="min-w-0 flex-1">
          <h2 className="text-[22px] font-bold leading-7 text-[#0F172A]">Saved place</h2>
          <p className="text-sm leading-[18px] text-[#475569]">{hasPhoto ? `Distance from ${property.title}` : "No photo yet · tap Edit to add one"}</p>
        </div>
        <RoundClose onClick={onClose} />
      </div>

      <SavedPlaceCard place={place} property={property} onEdit={onEdit} />
      {nav && <NextFooter nav={nav} />}
    </Modal>
  );
}


/** the bordered "Saved place" card body (modal 3.2 and big-map side panel 4.2) */
export function SavedPlaceCard({ place, property = { title: "Private house, The old north", address: "Gordon St 47, Tel Aviv-Yafo" }, onEdit }: { place: PlaceInfo; property?: { title: string; address: string }; onEdit?: () => void }) {
  const d = derive(place.km);
  const hasPhoto = !!place.photo;
  return (
    <div className="flex flex-col gap-3 rounded-2xl border border-brand p-3">
      {/* header row */}
      <div className="flex items-center gap-3">
        <span className="relative h-12 w-12 shrink-0">
          {hasPhoto ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={place.photo} alt="" className="h-12 w-12 rounded-full object-cover" />
          ) : (
            <span className="block h-12 w-12 rounded-full bg-[#E2E8F0]" />
          )}
          {place.cat && (
            <span className="absolute -bottom-0.5 -right-0.5 grid h-[26px] w-[26px] place-items-center rounded-full border-2 border-white" style={{ background: place.cat.bg }}>
              <Pi name={place.cat.icon} size={14} />
            </span>
          )}
        </span>
        <span className="min-w-0 flex-1">
          <span className="block truncate text-sm font-medium leading-5 text-[#0F172A]">{place.name}</span>
          <span className="block truncate text-xs leading-[18px] text-[#475569]">{place.address}</span>
        </span>
        <span className="flex items-center gap-1 rounded-full bg-[#EBFEFF] py-1 pl-2 pr-2.5 text-xs font-bold leading-[18px] text-[#0284D6]">
          <Pi name={place.mode === "walk" ? "walk-14.png" : "car-badge.svg"} size={14} />
          {place.min} min · {place.label ?? fmtKm(place.km)}
        </span>
      </div>

      {/* photo / placeholder */}
      <div className="relative h-[148px] overflow-hidden rounded-xl bg-[#F1F5F9]">
        {hasPhoto && (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={place.photo} alt={place.name} className="h-full w-full object-cover" />
        )}
        <span className="absolute left-2.5 top-2.5 flex h-[26px] items-center gap-1.5 rounded-full bg-white py-1 pl-2.5 pr-3 text-xs font-bold leading-[18px] text-[#0F172A]">
          <span className="h-2 w-2 rounded-full bg-brand" /> {place.cat?.icon === "cat-gym.svg" ? "Gym" : place.cat?.icon === "cat-school.svg" ? "Library" : "Cafe"}
        </span>
      </div>

      {/* route */}
      <div className="flex h-[116px] gap-2.5 rounded-lg bg-[#F1F5F9] px-3 py-2.5">
        <div className="relative w-3 shrink-0">
          <span className="absolute left-1/2 top-[11px] h-[46px] w-0.5 -translate-x-1/2 rounded-sm" style={{ background: "linear-gradient(#01A3FE,#16A34A)" }} />
          <span className="absolute left-0 top-[5px] h-3 w-3 rounded-full border-2 border-white bg-brand" />
          <span className="absolute left-0 top-[57px] h-3 w-3 rounded-full border-2 border-white bg-[#16A34A]" />
        </div>
        <div className="flex min-w-0 flex-1 flex-col justify-between">
          <div>
            <div className="text-xs leading-[18px] text-[#94A3B8]">Property</div>
            <div className="truncate text-sm leading-5 text-[#0F172A]">{property.address}</div>
          </div>
          <div>
            <div className="text-xs leading-[18px] text-[#94A3B8]">Destination</div>
            <div className="truncate text-sm leading-5 text-[#0F172A]">{place.name}, {place.address.replace(/^\d+,\s*/, (m) => m)}</div>
          </div>
        </div>
      </div>

      {/* cubes */}
      <div className="flex gap-2">
        <Cube label="Distance" value={`${d.straight} km`} note="straight line" color="#006CE4" border="#006CE4" bg="#F1F5F9" icon="cube-ruler.svg" />
        <Cube label="Drive" value={`${d.drive} min`} note={`${d.driveKm} km`} color="#804DD9" border="#804DD9" bg="#F1F5F9" icon="cube-car.svg" />
        <Cube label="Walk" value={`${d.walk} min`} note={place.label ?? fmtKm(place.km)} color="#16A34A" border="#BBF7D0" bg="#F1F5F9" icon="cube-walk.svg" />
      </div>

      {/* actions */}
      <div className="flex gap-2">
        <a
          href={`https://www.google.com/maps/dir/?api=1&origin=${encodeURIComponent(property.address)}&destination=${encodeURIComponent(place.name + ", " + place.address)}`}
          target="_blank"
          rel="noreferrer"
          className="flex h-[42px] min-w-0 flex-1 items-center justify-center gap-2 rounded-md bg-brand px-4 text-sm font-medium leading-5 text-white transition hover:bg-brand-dark hover:shadow-md active:scale-[.99]"
        >
          <Pi name="directions.svg" size={16} /> Directions on Google Maps
        </a>
        <button
          type="button"
          onClick={onEdit}
          className="flex h-[42px] items-center justify-center gap-2 rounded-md border border-[#CBD5E1] bg-white px-3.5 text-sm font-medium leading-5 text-[#0F172A] transition hover:border-[#94A3B8] hover:bg-[#F8FAFC] active:scale-[.98]"
        >
          <Pi name="pencil-16.svg" size={16} /> Edit
        </button>
      </div>
    </div>
  );
}

/* ------------------------------ Remove location (9.8) ------------------------------ */

export function RemoveLocationModal({ name, onCancel, onRemove, z }: { name: string; onCancel: () => void; onRemove: () => void; z?: string }) {
  return (
    <Modal onClose={onCancel} z={z} className={`flex w-full max-w-[424px] flex-col items-center gap-3 rounded-lg p-7 text-center ${SHADOW}`}>
      <span className="grid h-14 w-14 place-items-center rounded-full bg-[#FEE2E2]">
        <Pi name="trash-red.svg" size={24} />
      </span>
      <h2 className="mt-1 text-xl font-bold leading-7 text-[#0F172A]">Remove {name}?</h2>
      <p className="max-w-[364px] text-xs leading-[18px] text-[#475569]">It will disappear from the Locations nearby panel on all your cards. You can add it again later.</p>
      <div className="mt-2 grid w-full grid-cols-2 gap-3">
        <button onClick={onCancel} className="h-11 rounded-full border border-[#E2E8F0] bg-white text-sm font-medium text-[#0F172A] transition hover:bg-[#F8FAFC] active:scale-[.98]">
          Cancel
        </button>
        <button onClick={onRemove} className="h-11 rounded-full bg-[#DC2626] text-sm font-medium text-white transition hover:bg-[#B91C1C] active:scale-[.98]">
          Remove
        </button>
      </div>
    </Modal>
  );
}

/* ------------------------------ Toast ("Saved") ------------------------------ */

export function Toast({ title, text, onDone }: { title: string; text: string; onDone: () => void }) {
  useEffect(() => {
    const t = setTimeout(onDone, 3200);
    return () => clearTimeout(t);
  }, [onDone]);
  return (
    <div role="status" className={`lm-fade fixed bottom-8 right-8 z-[95] flex items-center gap-3 rounded-lg bg-white py-3 pl-3.5 pr-6 ${SHADOW}`}>
      <span className="grid h-6 w-6 place-items-center rounded-full bg-[#16A34A]">
        <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden><path d="M2.5 6.2l2.4 2.4 4.6-5" stroke="#fff" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" /></svg>
      </span>
      <span>
        <span className="block text-sm font-medium leading-5 text-[#0F172A]">{title}</span>
        <span className="block text-xs leading-[18px] text-[#475569]">{text}</span>
      </span>
    </div>
  );
}

/* ------------------------------ Select saved locations (9.5 / 9.9) ------------------------------ */

interface Saved {
  id: string;
  name: string;
  address: string;
  photo?: string;
  letter?: string;
  color?: string;
  on: boolean;
}

const initialSaved: Saved[] = [
  { id: "train", name: "Train Station Bnei Brak", address: "Bnei Brak, Israel", photo: "/figma/property/loc-train.png", on: false },
  { id: "home", name: "Home", address: "Israelis 22, Tel Aviv-Yafo, Israel", photo: "/figma/property/room3.png", on: true },
  { id: "mae", name: "Mae Cafe", address: "Rehov Ha-Gan 12, Tel Aviv-Yafo", photo: "/figma/property/place-cafe.png", on: true },
  { id: "work", name: "Work", address: "Green Building, Yigal Alon St, Tel Aviv", photo: "/figma/property/place-office.png", on: true },
  { id: "mom", name: "Mom", address: "Haifa, Israel", letter: "M", color: "#804DD9", on: true },
  { id: "chacho", name: "Chacho's Cafe Geula", address: "Tel Aviv-Yafo, Israel", photo: "/figma/property/place-cafe.png", on: false },
];

const MAX = 5;

export function SelectLocationsModal({
  empty,
  onClose,
  onApply,
  onAdd,
  onTemplates,
}: {
  /** start with no saved places (9.9) */
  empty?: boolean;
  onClose: () => void;
  onApply: () => void;
  onAdd: () => void;
  onTemplates: () => void;
}) {
  const [items, setItems] = useState<Saved[]>(empty ? [] : initialSaved);
  const [q, setQ] = useState("");
  const [removing, setRemoving] = useState<Saved | null>(null);
  const [editing, setEditing] = useState<Saved | null>(null);
  const count = items.filter((i) => i.on).length;
  const shown = useMemo(() => items.filter((i) => (i.name + i.address).toLowerCase().includes(q.trim().toLowerCase())), [items, q]);

  const toggle = (id: string) =>
    setItems((s) => s.map((i) => (i.id === id ? { ...i, on: i.on ? false : count < MAX } : i)));

  return (
    <>
      <Modal onClose={onClose} className={`flex w-full max-w-[520px] flex-col gap-[18px] rounded-lg p-7 ${SHADOW}`}>
        <div className="flex items-start gap-3">
          <div className="min-w-0 flex-1">
            <h2 className="text-xl font-bold leading-7 text-[#0F172A]">Select saved locations</h2>
            <p className="mt-0.5 text-xs leading-[18px] text-[#64748B]">Choose up to {MAX} places to show on your listing cards</p>
          </div>
          <RoundClose onClick={onClose} className="-mt-0.5" />
        </div>

        {items.length === 0 ? (
          <>
            <div className="flex flex-col items-center gap-2.5 rounded-2xl bg-[#F1F5F9] px-6 py-6">
              <img src="/figma/places/locate-circle.svg" alt="" width={56} height={56} />
              <div className="text-sm font-medium leading-5 text-[#0F172A]">No saved places yet.</div>
              <p className="max-w-[380px] text-center text-xs leading-[18px] text-[#64748B]">Add your home, work or any place you visit often. We will show distance and travel time on every listing.</p>
            </div>
            <AddNew onClick={onAdd} />
            <button disabled className="flex h-12 w-full cursor-not-allowed items-center justify-center rounded-full bg-[#CCFAFF] text-sm font-medium leading-5 text-white">
              Apply changes
            </button>
            <button onClick={onTemplates} className="h-5 text-center text-sm font-medium leading-5 text-brand hover:underline">
              Or start from templates (Home, Work, School…)
            </button>
          </>
        ) : (
          <>
            <label className="flex h-11 items-center gap-2.5 rounded-[14px] bg-[#F1F5F9] px-4 focus-within:ring-2 focus-within:ring-brand/40">
              <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden><circle cx="8" cy="8" r="5.2" stroke="#64748B" strokeWidth="1.4" /><path d="M12 12l3.2 3.2" stroke="#64748B" strokeWidth="1.4" strokeLinecap="round" /></svg>
              <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search your saved places" className="min-w-0 flex-1 bg-transparent text-sm leading-5 text-[#0F172A] outline-none placeholder:text-[#64748B]" />
            </label>

            <ul className="-my-1 flex max-h-[372px] flex-col gap-1 overflow-y-auto">
              {shown.map((i) => (
                <li key={i.id} className={`flex h-[60px] shrink-0 items-center gap-3.5 rounded-[14px] px-3 transition-colors ${i.on ? "bg-[#EBFEFF]" : "hover:bg-[#F8FAFC]"}`}>
                  <button
                    role="checkbox"
                    aria-checked={i.on}
                    aria-label={`Select ${i.name}`}
                    onClick={() => toggle(i.id)}
                    className={`grid h-6 w-6 shrink-0 place-items-center rounded-md border-[1.5px] transition ${i.on ? "border-brand bg-brand" : "border-[#CBD5E1] bg-white"}`}
                  >
                    {i.on && <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden><path d="M2.5 6.2l2.4 2.4 4.6-5" stroke="#fff" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" /></svg>}
                  </button>
                  <button onClick={() => toggle(i.id)} className="flex min-w-0 flex-1 items-center gap-3.5 text-left">
                    {i.photo ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img src={i.photo} alt="" className="h-10 w-10 shrink-0 rounded-full object-cover" />
                    ) : (
                      <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full text-lg font-bold text-white" style={{ background: i.color }}>{i.letter}</span>
                    )}
                    <span className="min-w-0">
                      <span className="block truncate text-sm font-medium leading-5 text-[#0F172A]">{i.name}</span>
                      <span className="block truncate text-xs leading-[18px] text-[#64748B]">{i.address}</span>
                    </span>
                  </button>
                  <button aria-label={`Edit ${i.name}`} onClick={() => setEditing(i)} className={`grid h-8 w-8 shrink-0 place-items-center rounded-full transition hover:bg-[#E2E8F0] ${i.on ? "bg-white" : "bg-[#F1F5F9]"}`}>
                    <Pi name="pencil-16.svg" size={16} />
                  </button>
                  <button aria-label={`Remove ${i.name}`} onClick={() => setRemoving(i)} className="shrink-0 rounded-full transition hover:opacity-80">
                    <Pi name="row-trash.svg" size={32} className={i.on ? "rounded-full bg-white" : ""} />
                  </button>
                </li>
              ))}
              {shown.length === 0 && <li className="py-6 text-center text-sm text-[#64748B]">No place matches “{q}”.</li>}
            </ul>

            <AddNew onClick={onAdd} />
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold leading-[18px] text-[#64748B]">{count} of {MAX} selected</span>
              <button onClick={onApply} className="h-11 rounded-full bg-brand px-10 text-sm font-medium leading-5 text-white transition hover:bg-brand-dark hover:shadow-md active:scale-[.98]">
                Apply changes
              </button>
            </div>
          </>
        )}
      </Modal>

      {removing && (
        <RemoveLocationModal
          z="z-[80]"
          name={removing.name}
          onCancel={() => setRemoving(null)}
          onRemove={() => {
            setItems((s) => s.filter((x) => x.id !== removing.id));
            setRemoving(null);
          }}
        />
      )}
      {editing && (
        <AddPlaceModal
          edit={{ id: editing.id, name: editing.name, address: editing.address, photo: editing.photo ?? "", ring: "#0aa0f5", mode: "walk", min: 10, dist: "1 km", lngLat: [34.78, 32.08] } as Place}
          onClose={() => setEditing(null)}
          onSave={(d) => {
            setItems((s) => s.map((x) => (x.id === editing.id ? { ...x, name: d.name, address: d.address, photo: d.photo ?? x.photo } : x)));
            setEditing(null);
          }}
          onRemove={() => {
            setRemoving(editing);
            setEditing(null);
          }}
        />
      )}
    </>
  );
}

function AddNew({ onClick }: { onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      className="flex h-[51px] w-full items-center justify-center rounded-[14px] text-sm font-medium leading-5 text-brand transition hover:bg-[#EBFEFF]"
      style={{ backgroundImage: "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='100%25' height='100%25'%3E%3Crect x='.75' y='.75' width='calc(100%25 - 1.5px)' height='calc(100%25 - 1.5px)' rx='13.25' fill='none' stroke='%2301A3FE' stroke-width='1.5' stroke-dasharray='6 4'/%3E%3C/svg%3E\")" }}
    >
      + Add new place
    </button>
  );
}

/* ------------------------------ The closest beach / train / school (Locations nearby 3.3) ------------------------------ */
export function ClosestPlaceModal({
  kind,
  saved,
  onSave,
  onClose,
  nav,
  property = { title: "Private house, The old north" },
}: {
  kind: string;
  saved: boolean;
  onSave: () => void;
  onClose: () => void;
  nav?: NextNav;
  property?: { title: string };
}) {
  const info = closestInfo[kind] ?? closestInfo.default;
  return (
    <Modal onClose={onClose} className={`flex w-full max-w-[424px] flex-col gap-4 rounded-3xl p-6 ${SHADOW}`}>
      <div className="flex items-start gap-3">
        <div className="min-w-0 flex-1">
          <h2 className="text-[22px] font-bold leading-7 text-[#0F172A]">{info.title}</h2>
          <p className="text-sm leading-[18px] text-[#475569]">Distance from {property.title}</p>
        </div>
        <RoundClose onClick={onClose} />
      </div>

      <ClosestCard info={info} saved={saved} onSave={onSave} />
      {nav && <NextFooter nav={nav} />}
    </Modal>
  );
}

/** the bordered "closest place" card body (modal 3.3 and big-map side panel 4.4) */
export function ClosestCard({ info, saved, onSave, propertyCard }: { info: ClosestInfo; saved: boolean; onSave: () => void; propertyCard?: boolean }) {
  const [slide, setSlide] = useState(1);
  const total = 8;
  const google = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(info.to)}`;
  return (
    <div className="flex flex-col gap-3 rounded-lg border-[1.5px] border-brand p-3">
      <div className="flex items-center gap-3">
        <span className="relative h-12 w-12 shrink-0">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={info.photo} alt="" className="h-12 w-12 rounded-full object-cover" />
          {info.cat.src ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={info.cat.src} alt="" width={22} height={22} className="absolute -bottom-0.5 -right-0.5 h-[22px] w-[22px] rounded-full border-2 border-white" />
          ) : (
            <span className="absolute -bottom-0.5 -right-0.5 grid h-[22px] w-[22px] place-items-center rounded-full border-2 border-white" style={{ background: info.cat.bg }}>
              <Pi name={info.cat.icon} size={12} />
            </span>
          )}
        </span>
        <span className="min-w-0 flex-1">
          <span className="block truncate text-sm font-medium leading-5 text-[#0F172A]">{info.name}</span>
          <span className="block truncate text-xs leading-[18px] text-[#475569]">{info.rating} · {info.kind}</span>
          <span className="block truncate text-xs leading-5 text-[#16A34A]">{info.hours}</span>
        </span>
        <span className="flex shrink-0 items-center gap-1 self-start rounded-full bg-[#EBFEFF] py-1 pl-2 pr-2.5 text-xs font-bold leading-[18px] text-[#0284D6]">
          <Pi name="walk-14.png" size={14} /> {info.walk} min · {info.walkKm} km
        </span>
      </div>

      <div className="relative h-[150px] overflow-hidden rounded-lg bg-[#F1F5F9]">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={info.photo} alt={info.name} className="h-full w-full object-cover" />
        <span className="absolute left-2.5 top-2.5 flex h-[26px] items-center gap-1.5 rounded-full bg-white py-1 pl-2.5 pr-3 text-xs font-bold leading-[18px] text-[#0F172A]">
          <span className="h-2 w-2 rounded-full bg-brand" /> {info.kind}
        </span>
        <button type="button" aria-label="Previous photo" onClick={() => setSlide((s) => (s === 1 ? total : s - 1))} className="absolute left-2.5 top-1/2 grid h-8 w-8 -translate-y-1/2 place-items-center rounded-full bg-white shadow transition hover:scale-105">
          <Pi name="chev-left.svg" size={14} />
        </button>
        <button type="button" aria-label="Next photo" onClick={() => setSlide((s) => (s === total ? 1 : s + 1))} className="absolute right-2.5 top-1/2 grid h-8 w-8 -translate-y-1/2 place-items-center rounded-full bg-white shadow transition hover:scale-105">
          <Pi name="chev-right.svg" size={14} />
        </button>
        <span className="absolute bottom-2.5 right-2.5 rounded-full bg-[#1E293B] px-2 py-0.5 text-[11px] font-medium leading-[14px] text-white">{slide}/{total}</span>
      </div>

      <div className="flex gap-2">
        <Cube label="Distance" value={`${info.km} km`} note="straight line" color="#006CE4" border="#006CE4" bg="#F1F5F9" icon="cube-ruler.svg" />
        <Cube label="Walk" value={`${info.walk} min`} note={`${info.walkKm} km`} color="#16A34A" border="#BBF7D0" bg="#F1F5F9" icon="cube-walk.svg" />
        <Cube label="Drive" value={`${info.drive} min`} note={`${info.driveKm} km`} color="#804DD9" border="#804DD9" bg="#F1F5F9" icon="cube-car.svg" />
      </div>

      <div className="flex gap-2.5 rounded-lg bg-[#F1F5F9] px-3 py-2.5">
        <div className="relative w-3 shrink-0">
          <span className="absolute left-1/2 top-[11px] bottom-[11px] w-0.5 -translate-x-1/2 rounded-sm" style={{ background: "linear-gradient(#01A3FE,#16A34A)" }} />
          <span className="absolute left-0 top-[5px] h-3 w-3 rounded-full border-2 border-white bg-brand" />
          <span className="absolute bottom-[5px] left-0 h-3 w-3 rounded-full border-2 border-white bg-[#16A34A]" />
        </div>
        <div className="flex min-w-0 flex-1 flex-col gap-3">
          <div>
            <div className="text-xs font-bold leading-[18px] text-[#0F172A]">From Property</div>
            {propertyCard ? (
              <div className="mt-1 flex items-center gap-2.5 rounded-[10px] border border-brand bg-white p-2">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/figma/property/room2.png" alt="" className="h-[66px] w-[58px] shrink-0 rounded-md object-cover" />
                <span className="min-w-0">
                  <span className="block text-base font-bold leading-5 text-[#0F172A]">$4,200 / mo</span>
                  <span className="block truncate text-sm leading-5 text-[#0F172A]">{info.from}</span>
                  <span className="block text-xs leading-5 text-[#94A3B8]">2 bd · 1 ba · 85 m²</span>
                </span>
              </div>
            ) : (
              <div className="truncate text-sm leading-[18px] text-[#0F172A]">{info.from}</div>
            )}
          </div>
          <div>
            <div className="text-xs font-bold leading-[18px] text-[#0F172A]">{info.toLabel}</div>
            <div className="truncate text-sm leading-5 text-[#0F172A]">{info.to}</div>
          </div>
        </div>
      </div>

      <div className="flex gap-2">
        {saved ? (
          <span className="flex h-11 min-w-0 flex-1 items-center justify-center gap-2 whitespace-nowrap rounded-[4px] border border-[#BBF7D0] bg-[#DCFCE7] text-sm font-medium leading-5 text-[#16A34A]">
            <Pi name="heart-bar.svg" size={16} /> Saved to My Places
          </span>
        ) : (
          <button type="button" onClick={onSave} className="flex h-11 min-w-0 flex-1 items-center justify-center gap-2 whitespace-nowrap rounded-[4px] bg-brand px-2 text-sm font-medium leading-5 text-white transition hover:bg-brand-dark hover:shadow-md active:scale-[.99]">
            <Pi name="heart-bar.svg" size={16} className="brightness-0 invert" /> Save to My Places
          </button>
        )}
        <a href={google} target="_blank" rel="noreferrer" className="flex h-11 min-w-0 flex-1 items-center justify-center gap-2 whitespace-nowrap rounded-[4px] border border-[#E2E8F0] bg-white px-2 py-3 text-sm font-medium leading-5 text-[#0F172A] transition hover:border-[#94A3B8] hover:bg-[#F8FAFC] active:scale-[.98]">
          <Pi name="external-link.svg" size={16} /> More info on Google
        </a>
      </div>
    </div>
  );
}
