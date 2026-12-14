"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Modal } from "../ui/Modal";
import { useClickOutside } from "../ui/useClickOutside";

export interface WishList { id: string; name: string; sub: string }
export const initialLists: WishList[] = [
  { id: "dream", name: "Dream Home", sub: "Default list" },
  { id: "work", name: "Near work", sub: "5 places" },
  { id: "tlv", name: "Tel Aviv · 4 rooms", sub: "3 places" },
];

/** Figma "2.1c · Saved toast — default list · Change list / View list" (anchored under the heart) */
export function SavedPopover({ at, list, onChange, onClose }: { at: { x: number; y: number }; list: string; onChange: () => void; onClose: () => void }) {
  const ref = useRef<HTMLDivElement>(null);
  useClickOutside(ref, onClose, true);
  useEffect(() => {
    const t = setTimeout(onClose, 6000);
    const off = () => onClose();
    window.addEventListener("scroll", off, { passive: true });
    return () => {
      clearTimeout(t);
      window.removeEventListener("scroll", off);
    };
  }, [onClose]);
  const left = Math.min(Math.max(12, at.x - 150), window.innerWidth - 312);
  return (
    <div ref={ref} role="status" style={{ top: at.y + 10, left }} className="lm-pop fixed z-[65] flex w-[300px] flex-col gap-2.5 rounded-xl border border-[#E2E8F0] bg-white p-3 shadow-[0_8px_24px_rgba(15,23,41,.14)]">
      <div className="flex items-center gap-2.5">
        <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-[#16A34A]">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
            <path d="M5 12.5l4.5 4.5L19 7.5" />
          </svg>
        </span>
        <span className="min-w-0">
          <span className="block truncate text-[13px] font-bold leading-4 text-[#0F172A]">Saved to {list}</span>
          <span className="block truncate text-[11px] leading-[14px] text-[#475569]">Added to your default list · {list}</span>
        </span>
      </div>
      <div className="grid grid-cols-2 gap-2">
        <button type="button" onClick={onChange} className="h-[30px] rounded-md border border-[#CBD5E1] bg-white text-xs font-medium text-[#0F172A] transition hover:bg-[#F8FAFC] active:scale-[.98]">
          Change list
        </button>
        <Link href="/wesearch" onClick={onClose} className="grid h-[30px] place-items-center rounded-md bg-brand text-xs font-medium text-white transition hover:bg-brand-dark active:scale-[.98]">
          View list
        </Link>
      </div>
    </div>
  );
}

/** Figma "2.1d · Save to list — pick default list or change" */
export function SaveToListModal({ lists, current, onClose, onSave, onCreate }: { lists: WishList[]; current: string; onClose: () => void; onSave: (id: string) => void; onCreate: (name: string) => void }) {
  const [sel, setSel] = useState(current);
  const [adding, setAdding] = useState(false);
  const [name, setName] = useState("");
  return (
    <Modal onClose={onClose} className="flex w-full max-w-[400px] flex-col gap-4 rounded-2xl p-6 shadow-[0_2px_8px_rgba(0,0,0,.15)]">
      <div className="flex items-start gap-3">
        <div className="min-w-0 flex-1">
          <h2 className="text-lg font-bold leading-[23px] text-[#0F172A]">Save to list</h2>
          <p className="mt-1.5 text-[13px] leading-4 text-[#64748B]">Choose where this listing is saved</p>
        </div>
        <button type="button" aria-label="Close" onClick={onClose} className="grid h-6 w-6 place-items-center rounded-full transition hover:bg-[#F1F5F9]">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/figma/places/close.svg" alt="" width={13} height={13} />
        </button>
      </div>
      <div className="flex flex-col gap-2">
        {lists.map((l) => {
          const on = l.id === sel;
          return (
            <button key={l.id} type="button" aria-pressed={on} onClick={() => setSel(l.id)} className={`flex h-[52px] items-center gap-3 rounded-lg border px-3.5 text-left transition ${on ? "border-brand bg-[#EBFEFF]" : "border-[#E2E8F0] bg-white hover:bg-[#F8FAFC]"}`}>
              <span className={`grid h-5 w-5 shrink-0 place-items-center rounded-full border-[1.5px] ${on ? "border-brand" : "border-[#94A3B8]"}`}>{on && <span className="h-2.5 w-2.5 rounded-full bg-brand" />}</span>
              <span className="min-w-0">
                <span className="block truncate text-sm font-medium leading-[18px] text-[#0F172A]">{l.name}</span>
                <span className="mt-0.5 block truncate text-xs leading-[15px] text-[#64748B]">{l.sub}</span>
              </span>
            </button>
          );
        })}
        {adding ? (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (name.trim()) {
                onCreate(name.trim());
                setAdding(false);
                setName("");
              }
            }}
            className="flex h-[52px] items-center gap-2 rounded-lg border border-brand px-3.5"
          >
            <input autoFocus value={name} onChange={(e) => setName(e.target.value)} placeholder="List name" className="min-w-0 flex-1 bg-transparent text-xs outline-none placeholder:text-[#94A3B8]" />
            <button type="submit" className="text-xs font-medium text-brand">Add</button>
          </form>
        ) : (
          <button type="button" onClick={() => setAdding(true)} className="flex h-[52px] items-center rounded-lg border border-[#E2E8F0] px-3.5 text-sm font-medium leading-[18px] text-brand transition hover:bg-[#F8FAFC]">
            + Create new list
          </button>
        )}
      </div>
      <div className="grid grid-cols-2 gap-3">
        <button type="button" onClick={onClose} className="h-11 rounded-[4px] border border-[#CBD5E1] bg-white text-sm font-medium leading-[18px] text-[#0F172A] transition hover:bg-[#F8FAFC]">Cancel</button>
        <button type="button" onClick={() => onSave(sel)} className="h-11 rounded-[4px] bg-brand text-sm font-medium leading-[18px] text-white transition hover:bg-brand-dark active:scale-[.98]">Save</button>
      </div>
    </Modal>
  );
}
