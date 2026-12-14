"use client";

import { useState } from "react";
import {
  Cart,
  Check,
  Coffee,
  Drop,
  Dumbbell,
  GraduationCap,
  MedCross,
  Paw,
  StarOfDavid,
  Trash2,
  TrainFront,
  Tree,
  Utensils,
  Waves,
} from "../ui/Icons";
import { CloseButton, Modal } from "../ui/Modal";
import { categories, defaultCategories } from "@/lib/places";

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
    <Modal onClose={onClose} className="flex w-full max-w-[600px] flex-col gap-3.5 rounded-2xl p-6 shadow-[0_2px_8px_rgba(0,0,0,.15)]">
      <div>
        <h2 className="text-xl font-bold leading-7 text-[#0F172A]">Change categories</h2>
        <p className="text-xs leading-[18px] text-[#475569]">Pick the categories you want to see nearby ({sel.length} selected)</p>
      </div>
      <div className="grid grid-cols-2 gap-x-3 gap-y-2.5">
        {categories.map((c) => {
          const on = sel.includes(c.id);
          return (
            <button
              key={c.id}
              type="button"
              onClick={() => toggle(c.id)}
              className={`flex h-14 items-center gap-2.5 rounded-lg border px-3 py-2.5 text-left text-sm font-medium leading-5 text-[#0F172A] ${
                on ? "border-brand bg-[#EBFEFF]" : "border-[#E2E8F0] bg-white hover:bg-[#F8FAFC]"
              }`}
            >
              <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full" style={{ background: c.bg, color: c.color }}>
                {catIcon[c.id]}
              </span>
              <span className="flex-1 truncate">{c.label}</span>
              {on && (
                <span className="grid h-5 w-5 place-items-center rounded-full bg-[#0284D6] text-white">
                  <Check size={12} />
                </span>
              )}
            </button>
          );
        })}
      </div>
      <div className="flex items-center justify-between">
        <button type="button" onClick={() => setSel(defaultCategories)} className="text-sm font-medium leading-5 text-[#0284D6] hover:underline">
          Reset to default
        </button>
        <div className="flex gap-2">
          <button type="button" onClick={onClose} className="h-11 rounded-[4px] border border-[#E2E8F0] bg-white px-5 text-sm font-medium leading-5 text-[#0F172A] hover:bg-[#F8FAFC]">
            Cancel
          </button>
          <button type="button" onClick={() => onSave(sel)} className="h-11 rounded-[4px] bg-brand px-5 text-sm font-medium leading-5 text-white hover:bg-brand-dark">
            Save
          </button>
        </div>
      </div>
    </Modal>
  );
}

/* ------------------------------ "Closest" place card (8.1 / 8.1b) ------------------------------ */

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
    <Modal onClose={onSkip} className="flex w-full max-w-[760px] flex-col gap-5 rounded-lg border border-[#E7E7E7] p-8 shadow-[0_2px_8px_rgba(0,0,0,.15)]">
      <CloseButton onClick={onSkip} className="absolute right-6 top-6 !h-11 !w-11 !rounded-full !bg-[#F1F5F9]" />
      <h2 className="text-[22px] font-bold leading-7 text-[#111827]">Set up your LifeMap</h2>
      <p className="-mt-1 max-w-[694px] text-[15px] leading-6 text-[#6B7280]">
        Add the places that matter to you. We use them to show travel time on every listing. Pick a template to start, you can edit or remove it later.
      </p>
      <div className="grid gap-3 sm:grid-cols-2">
        {templates.map((t) => {
          const on = added.includes(t.name);
          return (
            <div key={t.id} className="flex h-[77.6px] items-center gap-3.5 rounded-lg border-[0.8px] border-[#E7E7E7] bg-[#F8FAFC] p-4">
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-[#EBFEFF] text-xl font-bold leading-7 text-brand">{t.id}</span>
              <div className="min-w-0 flex-1">
                <div className="truncate text-sm font-medium leading-5 text-[#111827]">{t.name}</div>
                <div className="truncate text-[13px] leading-[18px] text-[#6B7280]">{t.sub}</div>
              </div>
              <button
                onClick={() => toggle(t.name)}
                className={`rounded-full border px-3.5 py-2 text-xs font-bold leading-[18px] ${
                  on ? "border-brand bg-brand text-white" : "border-brand bg-white text-brand hover:bg-[#EBFEFF]"
                }`}
              >
                {on ? "✓ Added" : "+ Add"}
              </button>
            </div>
          );
        })}
      </div>
      <div className="flex items-center justify-end gap-3">
        <button onClick={onSkip} className="px-2 text-sm font-medium leading-5 text-[#64748B] hover:underline">
          Skip for now
        </button>
        <button onClick={() => onContinue(added)} className="h-12 rounded-full bg-brand px-7 text-base font-medium text-white hover:bg-brand-dark">
          Continue
        </button>
      </div>
    </Modal>
  );
}
