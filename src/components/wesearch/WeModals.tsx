"use client";
/* eslint-disable @next/next/no-img-element */
import { useState } from "react";
import { Modal } from "../ui/Modal";
import { members, coverPhotos } from "@/lib/wesearch-data";
import { Avatar } from "./WorkspaceBar";
import { ImageIcon, PlusIcon, MailIcon, LinkIcon, WaMark, ChevDown, CloseIcon, CheckIcon } from "./WeIcons";

const closeBtn = "grid h-10 w-10 place-items-center rounded-full bg-[#EEF2FA] text-[#1E293B] transition hover:bg-[#E2E8F4] active:scale-95";
const ghostBtn = "flex h-[48px] items-center justify-center rounded-full border-[.83px] border-[#CBD5E1] bg-white px-[26.67px] text-sm font-medium leading-5 text-[#475569] transition hover:bg-[#F8FAFC] active:scale-95";
const solidBtn = "flex h-[46.67px] items-center justify-center rounded-full bg-[#01A3FE] px-[30px] text-sm font-medium leading-5 text-white transition hover:bg-[#0291E3] active:scale-95";

function Head({ title, onClose, size = "text-xl" }: { title: string; onClose: () => void; size?: string }) {
  return (
    <div className="flex items-center justify-between border-b border-[#E7E7E7] px-7 py-5">
      <h2 className={`${size} font-bold leading-7 text-[#1E293B]`}>{title}</h2>
      <button aria-label="Close" onClick={onClose} className={closeBtn}><CloseIcon size={16} /></button>
    </div>
  );
}

/** Wishlist 1.5 — "Add a cover photo", opens over 1.4 (z above). */
export function CoverPhotoModal({ onClose, onUse }: { onClose: () => void; onUse: (bg: string) => void }) {
  const [sel, setSel] = useState(2);
  const [uploads, setUploads] = useState<string[]>([]);
  /* uploaded photos come first in the grid, then the gradient presets */
  const tiles = [...uploads.map((u) => `center / cover no-repeat url("${u}")`), ...coverPhotos.map((c) => `linear-gradient(135deg,${c[0]},${c[1]})`)];
  return (
    <Modal onClose={onClose} z="z-[90]" className="w-[640px] rounded-2xl">
      <div className="flex items-center justify-between border-b border-[#E7E7E7] px-7 py-4">
        <h2 className="text-xl font-bold leading-7 text-[#1E293B]">Add a cover photo</h2>
        <button aria-label="Close" onClick={onClose} className="grid h-9 w-9 place-items-center rounded-full bg-[#F1F5F9] transition hover:bg-[#E2E8F0]"><CloseIcon size={14} /></button>
      </div>
      <div className="flex flex-col gap-4 px-7 py-5">
        <label className="flex min-h-[163px] cursor-pointer flex-col items-center justify-center gap-2 rounded-2xl border-[1.5px] border-dashed border-[#01A3FE] bg-[#F8FAFC] px-5 py-7 text-center transition hover:bg-[#F1F9FF]">
          <input type="file" accept="image/png,image/jpeg" className="hidden" onChange={(e) => { const f = e.target.files?.[0]; if (f) { setUploads((u) => [URL.createObjectURL(f), ...u]); setSel(0); } e.target.value = ""; }} />
          <span className="grid h-10 w-10 place-items-center rounded-full bg-[#E6F6FF] text-[#01A3FE]"><PlusIcon size={20} /></span>
          <span className="text-sm font-medium leading-5 text-[#01A3FE]">Upload a photo</span>
          <span className="text-xs leading-[18px] text-[#64748B]">Drag and drop, or browse · JPG or PNG up to 10 MB</span>
        </label>
        <div className="text-xs font-bold uppercase leading-[18px] text-[#64748B]">OR CHOOSE FROM YOUR PHOTOS</div>
        <div className="grid grid-cols-3 gap-2">
          {tiles.map((bg, i) => (
            <button
              key={i}
              aria-label={`Photo ${i + 1}`}
              onClick={() => setSel(i)}
              className={`h-[120px] overflow-hidden rounded-lg border-2 transition ${sel === i ? "border-[#01A3FE]" : "border-transparent hover:opacity-90"}`}
              style={{ background: bg }}
            />
          ))}
        </div>
      </div>
      <div className="flex items-center justify-between px-7 pb-7">
        <button onClick={onClose} className={ghostBtn}>Cancel</button>
        <button onClick={() => onUse(tiles[sel])} className={solidBtn}>Use photo</button>
      </div>
    </Modal>
  );
}

/** Wishlist 1.4 — Create new list (560). */
export function CreateListModal({ onClose, onCreate }: { onClose: () => void; onCreate: (name: string) => void }) {
  const [name, setName] = useState("");
  const [desc, setDesc] = useState("");
  const [cover, setCover] = useState<string | null>(null);
  const [picker, setPicker] = useState(false);
  return (
    <>
      <Modal onClose={onClose} className="w-[560px] rounded-2xl">
        <Head title="Create new list" onClose={onClose} />
        <div className="flex flex-col gap-[27.5px] px-7 py-6">
          <div className="flex flex-col items-center gap-3">
            <button
              aria-label="Add cover photo"
              onClick={() => setPicker(true)}
              className="grid h-[112px] w-[112px] place-items-center overflow-hidden rounded-full bg-[#E8D5D2] text-[#334155] transition hover:brightness-95"
              style={cover !== null ? { background: cover } : undefined}
            >
              {cover === null && <ImageIcon size={44} />}
            </button>
            <button onClick={() => setPicker(true)} className="text-xs font-bold leading-[18px] text-[#01A3FE] hover:underline">Add a photo of you &amp; your people</button>
          </div>
          <label className="flex flex-col gap-2">
            <span className="text-sm font-medium leading-5 text-[#0F1729]">List name</span>
            <input value={name} onChange={(e) => setName(e.target.value)} placeholder="e.g. Trip to Tel Aviv" className="h-[52px] rounded-xl border border-[#E3E8F0] bg-white px-4 text-sm text-[#0F172A] outline-none placeholder:text-[#94A3B8] focus:border-[#01A3FE]" />
          </label>
          <label className="flex flex-col gap-2">
            <span className="flex items-baseline gap-2 text-sm font-medium leading-5 text-[#1E293B]">Description <span className="text-xs font-normal leading-[18px] text-[#64748B]">Optional · 2 lines</span></span>
            <textarea value={desc} onChange={(e) => setDesc(e.target.value)} placeholder="Add a short note about this list" rows={2} className="h-[84px] resize-none rounded-2xl border-[.8px] border-[#E7E7E7] bg-white px-4 py-3.5 text-sm text-[#0F172A] outline-none placeholder:text-[#94A3B8] focus:border-[#01A3FE]" />
          </label>
        </div>
        <div className="flex items-center justify-between border-t border-[#E7E7E7] px-7 py-5">
          <button onClick={onClose} className={ghostBtn}>Cancel</button>
          <button onClick={() => onCreate(name.trim() || "New list")} className={solidBtn}>Create list</button>
        </div>
      </Modal>
      {picker && <CoverPhotoModal onClose={() => setPicker(false)} onUse={(bg) => { setCover(bg); setPicker(false); }} />}
    </>
  );
}

/** Wishlist 1.8 — Invite people (560). */
export function InviteModal({ onClose }: { onClose: () => void }) {
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);
  const [copied, setCopied] = useState(false);
  const [roles, setRoles] = useState<Record<string, string>>({ karan: "Guest", sara: "Guest" });
  const [menu, setMenu] = useState<string | null>(null);
  const link = "wesearch.app/l/dream-home";
  const people = [members[0], members[1], members[2]];
  return (
    <Modal onClose={onClose} className="w-[560px] rounded-2xl">
      <Head title="Invite" onClose={onClose} />
      <div className="flex flex-col gap-5 px-7 py-6">
        <div className="flex items-center gap-3.5 rounded-2xl border-[.8px] border-[#E7E7E7] bg-[#F8FAFC] px-3.5 py-3">
          <img src="/figma/ad67d24ad849f7c3.png" alt="" className="h-14 w-14 rounded-xl object-cover" />
          <div>
            <div className="text-xl font-bold leading-7 text-[#1E293B]">Dream Home</div>
            <div className="text-sm font-medium leading-5 text-[#334155]">15 listings · 4 members</div>
          </div>
        </div>

        <div className="flex flex-col gap-2">
          <div className="text-xs font-bold uppercase leading-[18px] text-[#64748B]">INVITE BY EMAIL</div>
          <div className="flex gap-3">
            <label className="flex h-[50px] flex-1 items-center gap-2.5 rounded-[14px] border border-[#E2E8F0] bg-[#F8FAFC] p-3.5 text-[#64748B] focus-within:border-[#01A3FE]">
              <MailIcon size={18} />
              <input value={email} onChange={(e) => { setEmail(e.target.value); setSent(false); }} placeholder="Enter email address" className="min-w-0 flex-1 bg-transparent text-sm text-[#0F172A] outline-none placeholder:text-[#64748B]" />
            </label>
            <button onClick={() => email.includes("@") && setSent(true)} className="h-12 rounded-[14px] bg-[#01A3FE] px-[18px] text-sm font-medium leading-5 text-white transition hover:bg-[#0291E3] active:scale-95">
              {sent ? "Invitation sent" : "Send invitation"}
            </button>
          </div>
          <div className="text-xs leading-none text-[#475569]">We&apos;ll email them an invitation link to join this list.</div>
        </div>

        <a href={`https://wa.me/?text=${encodeURIComponent(link)}`} target="_blank" rel="noreferrer" className="flex h-12 items-center justify-center gap-2.5 rounded-xl border-[1.5px] border-[#16A34A] text-sm font-medium leading-5 text-[#15803D] transition hover:bg-[#F0FDF4] active:scale-[.99]">
          <WaMark size={18} /> Share on WhatsApp
        </a>

        <div className="flex gap-3">
          <div className="flex h-[46px] flex-1 items-center gap-2 rounded-[14px] border border-[#E2E8F0] bg-[#F8FAFC] px-3.5 py-3 text-sm font-medium leading-5 text-[#334155]">
            <LinkIcon size={16} className="text-[#475569]" /> {link}
          </div>
          <button
            onClick={() => { navigator.clipboard?.writeText(link); setCopied(true); setTimeout(() => setCopied(false), 1600); }}
            className="h-11 rounded-[14px] bg-[#01A3FE] px-5 text-sm font-medium leading-5 text-white transition hover:bg-[#0291E3] active:scale-95"
          >
            {copied ? "Copied" : "Copy link"}
          </button>
        </div>

        <div className="flex flex-col gap-3">
          <div className="text-xs font-bold uppercase leading-[18px] text-[#64748B]">PEOPLE WITH ACCESS</div>
          {people.map((m) => (
            <div key={m.id} className="relative flex items-center gap-3">
              <Avatar m={{ name: m.name, color: m.color }} size={40} ring={false} dot={false} />
              <span className="absolute left-7 top-6 h-0 w-0" />
              <div className="min-w-0 flex-1">
                <div className="text-sm font-medium leading-5 text-[#1E293B]">{m.name}</div>
                <div className="text-xs leading-[18px] text-[#64748B]">{m.email}</div>
              </div>
              {m.role === "Owner" ? (
                <span className="text-sm font-medium leading-5 text-[#64748B]">Owner</span>
              ) : (
                <div className="relative">
                  <button onClick={() => setMenu(menu === m.id ? null : m.id)} className="flex h-[38px] items-center gap-1.5 rounded-[10px] border border-[#E2E8F0] bg-white px-3.5 py-2 text-sm font-medium leading-5 text-[#334155] hover:bg-[#F8FAFC]">
                    {roles[m.id]} <ChevDown size={14} />
                  </button>
                  {menu === m.id && (
                    <ul className="absolute right-0 top-full z-10 mt-1 w-[130px] rounded-lg border border-[#E2E8F0] bg-white p-1 shadow-lg">
                      {["Guest", "Member", "Remove access"].map((r) => (
                        <li key={r}>
                          <button onClick={() => { if (r !== "Remove access") setRoles((s) => ({ ...s, [m.id]: r })); setMenu(null); }} className={`flex w-full items-center justify-between rounded-md px-2.5 py-2 text-left text-sm hover:bg-[#F1F5F9] ${r === "Remove access" ? "text-[#DC2626]" : "text-[#1E293B]"}`}>
                            {r} {roles[m.id] === r && <CheckIcon size={12} />}
                          </button>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              )}
            </div>
          ))}
        </div>

        <button onClick={onClose} className="flex h-[58px] items-center justify-center rounded-full bg-[#01A3FE] text-xl font-bold leading-7 text-white transition hover:bg-[#0291E3] active:scale-[.99]">Done</button>
      </div>
    </Modal>
  );
}
