"use client";

import { useState } from "react";
import {
  Cart,
  Check,
  ChevronLeft,
  ChevronRight,
  Coffee,
  Drop,
  Dumbbell,
  ExternalLink,
  GraduationCap,
  Heart,
  MedCross,
  Paw,
  Route,
  Ruler,
  StarOfDavid,
  Trash2,
  TrainFront,
  Tree,
  Utensils,
  Waves,
} from "../ui/Icons";
import { ModeIcon } from "../ui/PlaceIcons";
import { CloseButton, Modal } from "../ui/Modal";
import { categories, cafePhoto, closestInfo, defaultCategories } from "@/lib/places";

/* ------------------------------ Delete place (7.4) ------------------------------ */
export function DeletePlaceModal({ name, onCancel, onDelete }: { name: string; onCancel: () => void; onDelete: () => void }) {
  return (
    <Modal onClose={onCancel} className="flex w-full max-w-[480px] flex-col items-center gap-[18px] rounded-xl p-8 text-center shadow-[0_2px_8px_rgba(0,0,0,.15)]">
      <CloseButton onClick={onCancel} className="absolute right-4 top-4 !h-9 !w-9 !rounded-full !bg-[#EDF2FA]" />
      <span className="grid h-14 w-14 place-items-center rounded-full bg-[#FEE2E2] text-[#DC2626]">
        <Trash2 size={24} />
      </span>
      <h2 className="-mb-1.5 text-xl font-bold leading-7 text-[#1E293B]">Delete place?</h2>
      <p className="-mt-2 max-w-[416px] text-sm leading-5 text-[#475569]">
        “{name}” will be removed from My places. This can’t be undone.
      </p>
      <div className="grid w-full grid-cols-2 gap-3">
        <button onClick={onCancel} className="h-[52px] rounded-full border border-[#CBD5E1] text-[15px] font-medium text-[#1E293B] hover:bg-[#F8FAFC]">
          Cancel
        </button>
        <button onClick={onDelete} className="flex h-[52px] items-center justify-center gap-2 rounded-full bg-[#DC2626] text-[15px] font-medium text-white hover:bg-[#B91C1C]">
          <Trash2 size={16} /> Delete
        </button>
      </div>
    </Modal>
  );
}

/* ------------------------------ Change categories (8.2) ------------------------------ */
const catIcon: Record<string, React.ReactNode> = {
  beaches: <Waves size={22} />,
  lakes: <Drop size={22} />,
  parks: <Tree size={22} />,
  dogs: <Paw size={22} />,
  restaurants: <Utensils size={22} />,
  cafes: <Coffee size={22} />,
  supermarkets: <Cart size={22} />,
  schools: <GraduationCap size={22} />,
  gyms: <Dumbbell size={22} />,
  transit: <TrainFront size={22} />,
  hospitals: <MedCross size={22} />,
  synagogues: <StarOfDavid size={22} />,
};

export function CategoriesModal({ selected, onClose, onSave }: { selected: string[]; onClose: () => void; onSave: (s: string[]) => void }) {
  const [sel, setSel] = useState<string[]>(selected);
  const toggle = (id: string) => setSel((s) => (s.includes(id) ? s.filter((x) => x !== id) : [...s, id]));
  return (
    <Modal onClose={onClose} className="w-full max-w-[680px] rounded-3xl p-7">
      <h2 className="text-xl font-bold leading-7 text-[#0F172A]">Change categories</h2>
      <p className="mt-0.5 text-sm text-[#64748B]">Pick the categories you want to see nearby ({sel.length} selected)</p>
      <div className="mt-5 grid grid-cols-2 gap-x-[13px] gap-y-3">
        {categories.map((c) => {
          const on = sel.includes(c.id);
          return (
            <button
              key={c.id}
              type="button"
              onClick={() => toggle(c.id)}
              className={`flex h-[62px] items-center gap-3 rounded-2xl border-2 px-3 text-left text-[15px] font-medium text-[#1E293B] ${
                on ? "border-[#0A9EF0] bg-[#EBFEFF]" : "border-[#E2E8F0] bg-white hover:bg-[#F8FAFC]"
              }`}
            >
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full" style={{ background: c.bg, color: c.color }}>
                {catIcon[c.id]}
              </span>
              <span className="flex-1 truncate">{c.label}</span>
              {on && (
                <span className="grid h-6 w-6 place-items-center rounded-full bg-[#0284D6] text-white">
                  <Check size={12} />
                </span>
              )}
            </button>
          );
        })}
      </div>
      <div className="mt-6 flex items-center justify-between">
        <button type="button" onClick={() => setSel(defaultCategories)} className="text-sm font-medium text-[#0284D6] hover:underline">
          Reset to default
        </button>
        <div className="flex gap-3">
          <button type="button" onClick={onClose} className="h-12 rounded-md border border-[#E2E8F0] bg-white px-7 text-sm font-semibold text-[#1E293B] hover:bg-[#F8FAFC]">
            Cancel
          </button>
          <button type="button" onClick={() => onSave(sel)} className="h-12 rounded-md bg-brand px-8 text-sm font-semibold text-white hover:bg-brand-dark">
            Save
          </button>
        </div>
      </div>
    </Modal>
  );
}

/* ------------------------------ "Closest" place card (8.1 / 8.1b) ------------------------------ */
function Cube({ label, value, note, color, border, bg, icon }: { label: string; value: string; note: string; color: string; border: string; bg: string; icon: React.ReactNode }) {
  return (
    <div className="flex h-[83px] flex-1 flex-col items-center justify-center gap-0.5 rounded-xl p-2.5 text-center" style={{ border: `1.5px solid ${border}`, background: bg }}>
      <div className="flex items-center justify-center gap-1 text-xs leading-[18px]" style={{ color }}>
        {icon}
        {label}
      </div>
      <div className="text-[22px] font-bold leading-7" style={{ color }}>
        {value}
      </div>
      <div className="text-xs leading-[18px] text-[#475569]">{note}</div>
    </div>
  );
}

export function ClosestPlaceModal({
  kind,
  saved,
  onSave,
  onClose,
}: {
  kind: string;
  saved: boolean;
  onSave: () => void;
  onClose: () => void;
}) {
  const info = closestInfo[kind] ?? closestInfo.default;
  const [slide, setSlide] = useState(1);
  const total = 8;
  return (
    <Modal onClose={onClose} className="w-full max-w-[440px] overflow-hidden rounded-lg pb-6 shadow-[0_2px_8px_rgba(0,0,0,.15)]">
      <div className="relative h-[190px] bg-cover bg-center" style={{ backgroundImage: `url(${cafePhoto})` }}>
        <button aria-label="Previous" onClick={() => setSlide((s) => (s === 1 ? total : s - 1))} className="absolute left-3 top-1/2 grid h-9 w-9 -translate-y-1/2 place-items-center rounded-full bg-white text-[#0F172A] shadow">
          <ChevronLeft size={16} />
        </button>
        <button aria-label="Next" onClick={() => setSlide((s) => (s === total ? 1 : s + 1))} className="absolute right-3 top-1/2 grid h-9 w-9 -translate-y-1/2 place-items-center rounded-full bg-white text-[#0F172A] shadow">
          <ChevronRight size={16} />
        </button>
        <div className="absolute bottom-3 left-1/2 flex -translate-x-1/2 gap-1.5">
          {Array.from({ length: 5 }, (_, i) => (
            <span key={i} className={`h-1.5 w-1.5 rounded-full ${i === (slide - 1) % 5 ? "bg-white" : "bg-white/50"}`} />
          ))}
        </div>
        <span className="absolute bottom-3 right-3 rounded-full bg-[#1E293B] px-2.5 py-1 text-xs text-white">
          {slide}/{total}
        </span>
      </div>
      <div className="flex flex-col gap-4 px-6 pt-4">
        <div>
          <h2 className="text-xl font-bold leading-7 text-[#0F172A]">{info.name}</h2>
          <p className="text-sm leading-5 text-[#475569]">
            {info.rating} · {info.kind}
          </p>
          <p className="text-sm leading-5 text-[#16A34A]">{info.hours}</p>
        </div>

        <div className="flex h-[116px] gap-3 rounded-lg bg-[#F1F5F9] px-4 py-3">
          <div className="relative w-3 shrink-0">
            <span className="absolute left-1/2 top-[18px] h-[46px] w-0.5 -translate-x-1/2" style={{ background: "linear-gradient(#01A3FE,#16A34A)" }} />
            <span className="absolute left-0 top-1 h-3 w-3 rounded-full border-2 border-white bg-brand" />
            <span className="absolute bottom-1 left-0 h-3 w-3 rounded-full border-2 border-white bg-[#16A34A]" />
          </div>
          <div className="flex min-w-0 flex-col justify-between">
            <div>
              <div className="text-xs leading-[18px] text-[#94A3B8]">Property</div>
              <div className="text-sm leading-5 text-[#0F172A]">{info.from}</div>
            </div>
            <div>
              <div className="text-xs leading-[18px] text-[#94A3B8]">Destination</div>
              <div className="text-sm leading-5 text-[#0F172A]">{info.to}</div>
            </div>
          </div>
        </div>

        <div className="flex gap-2">
          <Cube label="Distance" value={`${info.km} km`} note="straight line" color="#006CE4" border="#006CE4" bg="#F1F5F9" icon={<Ruler size={14} />} />
          <Cube label="Drive" value={`${info.drive} min`} note={`${info.km} km`} color="#804DD9" border="#804DD9" bg="#F1F5F9" icon={<ModeIcon mode="drive" size={14} />} />
          <Cube label="Walk" value={`${info.walk} min`} note={`${info.km} km`} color="#16A34A" border="#BBF7D0" bg="#F1F5F9" icon={<ModeIcon mode="walk" size={14} />} />
        </div>

        <div className="flex gap-2">
          <button className="flex h-[46px] flex-1 items-center justify-center gap-2 whitespace-nowrap rounded-md border border-[#E2E8F0] bg-white px-3 text-sm font-medium text-[#0F172A] hover:bg-[#F8FAFC] hover:border-[#CBD5E1] active:scale-[.98] transition">
            <Route size={16} /> Route
          </button>
          <a
            href="https://www.google.com/maps"
            target="_blank"
            rel="noreferrer"
            className="flex h-[46px] flex-1 items-center justify-center gap-2 whitespace-nowrap rounded-md border border-[#E2E8F0] bg-white px-3 text-sm font-medium text-[#0F172A] transition hover:border-[#CBD5E1] hover:bg-[#F8FAFC] active:scale-[.98]"
          >
            <ExternalLink size={16} /> More info on Google
          </a>
        </div>

        {saved ? (
          <div className="flex h-11 items-center justify-center gap-2 rounded-md border border-[#BBF7D0] bg-[#DCFCE7] text-sm font-medium text-[#15803D]">
            <Check size={14} /> Saved to My Places
          </div>
        ) : (
          <button onClick={onSave} className="flex h-11 w-full items-center justify-center gap-2 rounded-md bg-brand text-sm font-medium text-white transition hover:bg-brand-dark hover:shadow-md active:scale-[.98]">
            <Heart size={16} /> Save to My Places
          </button>
        )}
      </div>
    </Modal>
  );
}

/* ------------------------------ First visit: Set up your LifeMap (7.8) ------------------------------ */
const templates = [
  { id: "H", name: "Home", sub: "Where you live now" },
  { id: "W", name: "Work", sub: "Office or workplace" },
  { id: "S", name: "School / College", sub: "Kids or your own" },
  { id: "P", name: "Parents", sub: "Family you visit often" },
  { id: "G", name: "Gym", sub: "Daily workout spot" },
  { id: "M", name: "Market", sub: "Groceries and daily needs" },
];

export function SetupLifeMapModal({ onSkip, onContinue }: { onSkip: () => void; onContinue: (names: string[]) => void }) {
  const [added, setAdded] = useState<string[]>([]);
  const toggle = (n: string) => setAdded((a) => (a.includes(n) ? a.filter((x) => x !== n) : [...a, n]));
  return (
    <Modal onClose={onSkip} className="flex w-full max-w-[760px] flex-col gap-5 rounded-xl border border-[#E5E7EB] p-8 shadow-[0_2px_8px_rgba(0,0,0,.15)]">
      <CloseButton onClick={onSkip} className="absolute right-6 top-6 !h-11 !w-11 !rounded-full !bg-[#F1F5F9]" />
      <h2 className="text-[22px] font-bold leading-7 text-[#111827]">Set up your LifeMap</h2>
      <p className="-mt-1 max-w-[694px] text-[15px] leading-6 text-[#6B7280]">
        Add the places that matter to you. We use them to show travel time on every listing. Pick a template to start, you can edit or remove it later.
      </p>
      <div className="grid gap-3 sm:grid-cols-2">
        {templates.map((t) => {
          const on = added.includes(t.name);
          return (
            <div key={t.id} className="flex h-[77.6px] items-center gap-3.5 rounded-lg border-[0.8px] border-[#E7E7E7] bg-[#F9FAFB] p-4">
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-[#E8F6FF] text-xl font-medium text-brand">{t.id}</span>
              <div className="min-w-0 flex-1">
                <div className="truncate text-sm font-medium leading-5 text-[#111827]">{t.name}</div>
                <div className="truncate text-[13px] leading-[18px] text-[#6B7280]">{t.sub}</div>
              </div>
              <button
                onClick={() => toggle(t.name)}
                className={`h-[34px] rounded-[18px] border px-3.5 py-[7px] text-sm font-medium leading-5 ${
                  on ? "border-brand bg-brand text-white" : "border-brand bg-white text-brand hover:bg-[#EBFEFF]"
                }`}
              >
                {on ? "✓ Added" : "+ Add"}
              </button>
            </div>
          );
        })}
      </div>
      <div className="flex items-center justify-end gap-5">
        <button onClick={onSkip} className="text-base text-[#64748B] hover:underline">
          Skip for now
        </button>
        <button onClick={() => onContinue(added)} className="h-12 rounded-full bg-brand px-7 text-base font-medium text-white hover:bg-brand-dark">
          Continue
        </button>
      </div>
    </Modal>
  );
}
