"use client";
/* eslint-disable @next/next/no-img-element */

import { useEffect, useRef, useState } from "react";
import { roomFeatures, roomTypes, windowViews, type Dir, type Room, type Unit } from "@/lib/addlisting-data";
import { AI, Cur, Dd, FileDrop, Fm, L, UploadIc, cx, inputCls, Select } from "./ui";
import { toggle, useWiz } from "./state";
import { bankOf, toPhotos } from "./StepsA";

/** Dimmed scrim (#0F172A @ 55%) + panel placed `top` px from the top, centred horizontally */
export function Overlay({ children, onClose, top = 140 }: { children: React.ReactNode; onClose: () => void; top?: number }) {
  useEffect(() => {
    const esc = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", esc);
    return () => document.removeEventListener("keydown", esc);
  }, [onClose]);
  return (
    <div className="fixed inset-0 z-[70] flex items-start justify-center overflow-y-auto bg-[#0F172A]/55 pb-10" style={{ paddingTop: top }} onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <div role="dialog" aria-modal>{children}</div>
    </div>
  );
}

export const CloseBtn = ({ onClick }: { onClick: () => void }) => (
  <button type="button" aria-label="Close" onClick={onClick} className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-[#F1F5F9] text-[#475569] transition hover:bg-[#E2E8F0]">
    <Fm name="x" s={14} c="#475569" />
  </button>
);

const cancelBtn = "inline-flex h-[46px] items-center justify-center rounded-xl border border-[#CBD5E1] bg-white px-[22px] text-sm font-semibold text-[#0F172A] transition hover:bg-[#F8FAFC] active:scale-[.98]";
const primaryBtn = "inline-flex h-[46px] items-center justify-center rounded-xl bg-[#01A3FE] px-[22px] text-sm font-semibold text-white transition hover:bg-[#0284D6] active:scale-[.98] disabled:opacity-50";

/** Photo grid used by the Views and Add-room modals: 4 columns, 126 × 96 */
function PhotoGrid({ photos, sel, onToggle }: { photos: { id: string; src: string }[]; sel: string[]; onToggle: (src: string) => void }) {
  return (
    <div className="grid grid-cols-4 gap-[13px]">
      {photos.map((p) => {
        const on = sel.includes(p.src);
        return (
          <button key={p.id} type="button" aria-pressed={on} onClick={() => onToggle(p.src)} className="relative h-24 overflow-hidden rounded-xl">
            <img src={p.src} alt="" className="h-full w-full object-cover" />
            {on && (
              <>
                <span className="absolute inset-0 rounded-xl ring-[3px] ring-inset ring-[#01A3FE]" />
                <span className="absolute right-1.5 top-1.5 grid h-5 w-5 place-items-center rounded-full bg-[#01A3FE] shadow-[0_2px_6px_rgba(1,163,254,.4)]"><AI n="check" s={11} c="#fff" /></span>
              </>
            )}
          </button>
        );
      })}
    </div>
  );
}

/* ---------------------------------------------------------------- 1.8 / 1.9 Add a North view */
export function ViewModal({ dir, onClose, onAdd }: { dir: Dir; onClose: () => void; onAdd: (srcs: string[]) => void }) {
  const { s, set, q } = useWiz();
  const [tab, setTab] = useState<"bank" | "upload">(q.get("modal") === "north-upload" ? "upload" : "bank");
  const bank = bankOf(s.photos);
  const [sel, setSel] = useState<string[]>(s.views[dir].length ? s.views[dir] : q.get("modal") === "north" ? [bank[1].src, bank[4].src] : []);
  const pick = (src: string) => setSel((c) => (c.includes(src) ? c.filter((x) => x !== src) : c.length >= 5 ? c : [...c, src]));
  const onFiles = (files: File[]) => {
    if (!files.length) return;
    const fresh = toPhotos(files);
    set({ photos: [...s.photos, ...fresh] });
    setSel((c) => [...c, ...fresh.map((p) => p.src)].slice(0, 5));
    setTab("bank");
  };
  return (
    <Overlay onClose={onClose}>
      <div className="flex w-[600px] flex-col gap-4 rounded-[20px] bg-white px-7 py-6 shadow-[0_24px_60px_rgba(15,23,41,.2)]">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h2 className="text-xl font-bold leading-7 text-[#0F172A]">Add a {dir} view</h2>
            <p className="text-[13px] leading-[18px] text-[#475569]">Choose photos of what you see to the {dir.toLowerCase()}.</p>
          </div>
          <CloseBtn onClick={onClose} />
        </div>
        <div className="flex gap-1 rounded-xl bg-[#F1F5F9] p-1">
          {([["bank", `Photo bank (${bank.length})`], ["upload", "Upload"]] as const).map(([k, l]) => (
            <button key={k} type="button" onClick={() => setTab(k)} className={cx("h-[38px] flex-1 rounded-[10px] text-sm transition", tab === k ? "bg-white font-semibold text-[#0284D6] shadow-[0_1px_3px_rgba(15,23,41,.1)]" : "font-medium text-[#475569]")}>{l}</button>
          ))}
        </div>
        {tab === "bank" ? (
          <>
            <PhotoGrid photos={bank.slice(0, 8)} sel={sel} onToggle={pick} />
            <div className="text-[13px] font-medium leading-[18px] text-[#475569]">{sel.length} selected · up to 5 photos for this view</div>
            <div className="flex justify-end gap-3">
              <button type="button" onClick={onClose} className={cancelBtn}>Cancel</button>
              <button type="button" disabled={!sel.length} onClick={() => onAdd(sel)} className={`${primaryBtn} w-[150px]`}>{sel.length ? `Add ${sel.length} photo${sel.length > 1 ? "s" : ""}` : "Add photos"}</button>
            </div>
          </>
        ) : (
          <>
            <FileDrop onFiles={onFiles} className="flex h-[238px] flex-col items-center justify-center gap-2 rounded-[18px] border-2 border-dashed border-[#01A3FE] bg-[#F8FAFC] px-6" >
              {(open) => (
                <>
                  <UploadIc size={28} className="text-[#01A3FE]" />
                  <div className="text-base font-semibold leading-5 text-[#0F172A]">Drag photos here</div>
                  <div className="text-[13px] leading-4 text-[#475569]">or</div>
                  <button type="button" onClick={open} className="h-[42px] w-[140px] rounded-full bg-[#01A3FE] text-sm font-semibold text-white transition hover:bg-[#0284D6]">Browse files</button>
                </>
              )}
            </FileDrop>
            <div className="text-xs leading-[18px] text-[#64748B]">JPG or PNG, up to 10 MB each.</div>
            <div className="flex justify-end"><button type="button" onClick={onClose} className={`${cancelBtn} !h-11`}>Cancel</button></div>
          </>
        )}
      </div>
    </Overlay>
  );
}

/* ---------------------------------------------------------------- 1.11b / 1.11c Add a room */
export function RoomModal({ onClose, onSave, initial, openType }: { onClose: () => void; onSave: (r: Room) => void; initial?: Room; openType?: boolean }) {
  const { s } = useWiz();
  const bank = bankOf(s.photos);
  const [type, setType] = useState(initial?.type ?? "");
  const [other, setOther] = useState(initial && !roomTypes.some((r) => r.v === initial.type) ? initial.name : "");
  const [photos, setPhotos] = useState<string[]>(initial?.photos ?? [bank[1].src, bank[4].src]);
  const [win, setWin] = useState(initial?.window ?? "");
  const [feats, setFeats] = useState<string[]>(initial?.features ?? ["Air conditioning", "Natural light", "Furnished"]);
  const name = type === "Other" ? other.trim() || "Other" : type;
  return (
    <Overlay onClose={onClose} top={70}>
      <div className="flex w-[600px] flex-col gap-4 rounded-[20px] bg-white px-7 py-6 shadow-[0_24px_60px_rgba(15,23,41,.2)]">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h2 className="text-xl font-bold leading-7 text-[#0F172A]">{initial ? "Edit room" : "Add a room"}</h2>
            <p className="text-[13px] leading-[18px] text-[#475569]">Pick the room type, its photos and the window view.</p>
          </div>
          <CloseBtn onClick={onClose} />
        </div>
        <div className="flex flex-col gap-2">
          <L req>Room type</L>
          <Dd value={type} onChange={setType} placeholder="Select a room type" options={roomTypes.map((r) => ({ v: r.v, hint: r.hint }))} forceOpen={openType} hintLeft menuCls="!px-0 !gap-0" rowCls="!h-[43px] !rounded-none !px-4" selCls="bg-[#F1F5F9]" />
          {type === "Other" && <input value={other} onChange={(e) => setOther(e.target.value)} placeholder="Call it by name" className={inputCls} />}
        </div>
        <div className="flex flex-col gap-2">
          <L>Choose this room&apos;s photos</L>
          <PhotoGrid photos={bank.slice(0, 8)} sel={photos} onToggle={(src) => setPhotos((c) => toggle(c, src))} />
          <div className="text-[13px] font-medium leading-[18px] text-[#475569]">{photos.length} selected · from your photo bank</div>
        </div>
        <div className="flex flex-col gap-2">
          <L>Window view</L>
          <div className="flex gap-2">
            {windowViews.map((w) => (
              <button key={w} type="button" aria-pressed={win === w} onClick={() => setWin(w)} className={cx("h-[33px] rounded-full border px-3.5 text-xs font-medium transition", win === w ? "border-[#01A3FE] bg-[#EBFEFF] text-[#0284D6]" : "border-[#CBD5E1] bg-white text-[#0F172A] opacity-55 hover:bg-[#F8FAFC] hover:opacity-100")}>{w}</button>
            ))}
          </div>
        </div>
        <div className="flex flex-col gap-2">
          <L>Room features · tick what this room has</L>
          <div className="flex flex-wrap gap-2">
            {roomFeatures.map((f) => {
              const on = feats.includes(f);
              return (
                <button key={f} type="button" aria-pressed={on} onClick={() => setFeats((c) => toggle(c, f))} className={cx("h-[33px] rounded-full border px-3.5 text-xs font-medium transition", on ? "border-[#01A3FE] bg-[#EBFEFF] text-[#0284D6] opacity-55" : "border-[#CBD5E1] bg-white text-[#0F172A] opacity-55 hover:bg-[#F8FAFC] hover:opacity-100")}>{f}</button>
              );
            })}
          </div>
        </div>
        <div className="flex justify-end gap-3">
          <button type="button" onClick={onClose} className={cancelBtn}>Cancel</button>
          <button type="button" disabled={!type} onClick={() => onSave({ id: initial?.id ?? `r${Date.now()}`, type, name, photos, window: win, features: feats })} className={`${primaryBtn} w-[150px]`}>Save room</button>
        </div>
      </div>
    </Overlay>
  );
}

/* ---------------------------------------------------------------- 3.9b Add New Unit */
const Lbl = ({ children, req }: { children: React.ReactNode; req?: boolean }) => (
  <span className="text-xs font-bold leading-[18px] text-[#0F172A]">{children}{req && <span className="text-[#EF4444]"> *</span>}</span>
);
const smInput = "h-[50px] w-full rounded-xl border border-[#CBD5E1] bg-white px-4 text-[15px] text-[#0F172A] outline-none transition placeholder:text-[#94A3B8] focus:border-[#01A3FE] focus:shadow-[0_0_0_1px_#01A3FE,0_0_0_4px_rgba(1,163,254,.2)]";

export function UnitModal({ onClose, onSave, initial, q }: { onClose: () => void; onSave: (u: Unit) => void; initial?: Unit; q?: URLSearchParams }) {
  const m = q?.get("modal");
  const [code, setCode] = useState(initial?.code ?? "");
  const [type, setType] = useState<string>(initial?.type ?? "Residential");
  const [avail, setAvail] = useState<string>(initial?.status ?? "Available");
  const [floor, setFloor] = useState(initial?.floor ?? "");
  const [size, setSize] = useState(initial?.size ?? "");
  const [rooms, setRooms] = useState(initial?.rooms ?? "");
  const [balc, setBalc] = useState(initial ? (initial.balcony ? "Yes" : "No") : "Yes");
  const [park, setPark] = useState<string>(initial?.parking ? "1" : "");
  const [price, setPrice] = useState(initial?.price ?? "");
  const [cur, setCur] = useState<string>(initial?.cur ?? "ILS");
  const [air, setAir] = useState<Dir[]>(initial?.air ?? []);
  const [sketch, setSketch] = useState<{ name: string; kb: number; src?: string } | null>(m === "unit-sketch" ? { name: "A-004-floor-plan.png", kb: 182 } : null);
  const inp = useRef<HTMLInputElement>(null);
  const ok = floor && size && rooms && air.length;
  return (
    <Overlay onClose={onClose} top={100}>
      <div className="flex w-[860px] flex-col gap-5 rounded-[20px] bg-white px-7 py-6 shadow-[0_24px_60px_rgba(15,23,41,.2)]">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-bold leading-7 text-[#0F172A]">{initial ? "Edit Unit" : "Add New Unit"}</h2>
          <CloseBtn onClick={onClose} />
        </div>
        <h3 className="text-[22px] font-semibold leading-7 text-[#1E293B]">Basic Information</h3>
        <div className="grid grid-cols-3 gap-x-6 gap-y-5">
          <label className="flex flex-col gap-1.5"><Lbl>Unit Number</Lbl>
            <div className={`${smInput} flex items-center gap-2`}><span className="text-sm font-bold text-[#0F172A]">#</span><input value={code} onChange={(e) => setCode(e.target.value)} placeholder="e.g, A-101" className="min-w-0 flex-1 bg-transparent outline-none placeholder:text-[#94A3B8]" /></div></label>
          <label className="flex flex-col gap-1.5"><Lbl>Unit Type</Lbl><Select h={50} value={type} onChange={setType} options={["Residential", "Commercial"]} className="[&_select]:text-[15px]" /></label>
          <label className="flex flex-col gap-1.5"><Lbl>Availability</Lbl><Select h={50} value={avail} onChange={setAvail} options={["Available", "Reserved", "Sold"]} className="[&_select]:text-[15px]" /></label>
          <label className="flex flex-col gap-1.5"><Lbl req>Floor Number</Lbl>
            <div className={`${smInput} flex items-center gap-2`}><span className="text-sm font-bold text-[#0F172A]">#</span><input value={floor} onChange={(e) => setFloor(e.target.value)} placeholder="e.g, 1" className="min-w-0 flex-1 bg-transparent outline-none placeholder:text-[#94A3B8]" /></div></label>
          <label className="flex flex-col gap-1.5"><Lbl req>Unit Size</Lbl><input value={size} onChange={(e) => setSize(e.target.value.replace(/\D/g, ""))} placeholder="e.g, 1200" className={smInput} /></label>
          <label className="flex flex-col gap-1.5"><Lbl req>Rooms</Lbl><input value={rooms} onChange={(e) => setRooms(e.target.value)} placeholder="e.g, 2" className={smInput} /></label>
          <label className="flex flex-col gap-1.5"><Lbl>Balcony</Lbl><Select h={50} value={balc} onChange={setBalc} options={["Yes", "No"]} className="[&_select]:text-[15px]" /></label>
          <div className="flex flex-col gap-1.5"><Lbl>Parking</Lbl>
            <Dd value={park} onChange={setPark} placeholder="Select number (1-10)" forceOpen={m === "unit-parking"} options={Array.from({ length: 10 }, (_, i) => ({ v: String(i + 1) }))} btnCls={`${smInput} flex items-center justify-between text-left`} menuCls="!p-2 !shadow-[0_8px_24px_rgba(0,0,0,.14)]" rowCls="!h-[34px] !rounded-lg !px-3 !text-sm" selCls="!bg-[#F1F5F9] font-semibold !text-[#01A3FE]" />
          </div>
          <div className="flex flex-col gap-1.5"><Lbl>Price</Lbl>
            <div className={`${smInput} flex items-center gap-2`}>
              <input value={price} onChange={(e) => setPrice(e.target.value.replace(/[^\d.,]/g, ""))} placeholder="Price" className="min-w-0 flex-1 bg-transparent outline-none placeholder:text-[#94A3B8]" />
              <Cur value={cur} onChange={setCur} plain />
            </div>
          </div>
        </div>
        <div className="flex flex-col gap-1.5">
          <span className="text-sm font-bold leading-5 text-[#1E293B]">Sketch</span>
          <input ref={inp} type="file" hidden accept="image/png,image/jpeg,video/mp4" onChange={(e) => { const f = e.target.files?.[0]; if (f) setSketch({ name: f.name, kb: Math.max(1, Math.round(f.size / 1024)), src: f.type.startsWith("image/") ? URL.createObjectURL(f) : undefined }); e.target.value = ""; }} />
          {sketch ? (
            <div className="flex items-center gap-3 rounded-xl border-[1.5px] border-[#9FF3FF] bg-[#F8FAFC] px-3 py-2">
              <span className="grid h-12 w-12 shrink-0 place-items-center overflow-hidden rounded-lg bg-white">{sketch.src ? <img src={sketch.src} alt="" className="h-full w-full object-cover" /> : <img src="/figma/addlisting/sketch-uploaded.svg" alt="" className="h-full w-full" />}</span>
              <div className="min-w-0 flex-1">
                <div className="truncate text-[13px] font-semibold leading-[18px] text-[#0F172A]">{sketch.name}</div>
                <div className="text-xs leading-[18px] text-[#475569]">{sketch.kb} KB · Uploaded · will show in the unit list</div>
              </div>
              <button type="button" onClick={() => inp.current?.click()} className="text-[13px] font-semibold text-[#01A3FE] hover:underline">Replace</button>
              <button type="button" aria-label="Remove sketch" onClick={() => setSketch(null)} className="grid h-6 w-6 place-items-center rounded-full hover:bg-white"><AI n="close" s={14} c="#475569" /></button>
            </div>
          ) : (
            <button type="button" onClick={() => inp.current?.click()} className="flex h-12 items-center gap-3 rounded-xl border-[1.5px] border-dashed border-[#CBD5E1] bg-white p-3.5 text-left text-sm font-semibold text-[#0F172A] transition hover:border-[#01A3FE] hover:bg-[#F5FBFF]">
              <span className="grid h-6 w-6 place-items-center rounded-full bg-[#E4F6FF]"><UploadIc size={13} className="text-[#01A3FE]" /></span> Upload Sketch (PNG, JPG or MP4)
            </button>
          )}
        </div>
        <div className="flex flex-col gap-2">
          <h3 className="text-[22px] font-bold leading-7 text-[#1E293B]">Air Direction <span className="text-[#EF4444]">*</span></h3>
          <div className="grid grid-cols-2 gap-x-6 gap-y-4">
            {(["North", "South", "East", "West"] as Dir[]).map((d) => {
              const on = air.includes(d);
              return (
                <label key={d} className="flex cursor-pointer items-center gap-3 text-base font-bold leading-6 text-[#475569]">
                  <input type="checkbox" checked={on} onChange={() => setAir((c) => toggle(c, d))} className="sr-only" />
                  <span className={cx("grid h-6 w-6 place-items-center rounded-md border-[1.5px] transition", on ? "border-[#01A3FE] bg-[#01A3FE]" : "border-[#CBD5E1] bg-white")}>{on && <AI n="check" s={13} c="#fff" />}</span>
                  {d}
                </label>
              );
            })}
          </div>
        </div>
        <div className="flex justify-end gap-3">
          <button type="button" onClick={onClose} className={`${cancelBtn} !h-[44px] rounded-full`}>Cancel</button>
          <button
            type="button"
            disabled={!ok}
            onClick={() => onSave({ id: initial?.id ?? `u${Date.now()}`, code: code || `U-${Math.floor(Math.random() * 900 + 100)}`, type: type as Unit["type"], floor, rooms, size, balcony: balc === "Yes", parking: !!park, air, price: price || "—", cur: cur as Unit["cur"], status: avail as Unit["status"], sketch: sketch?.src })}
            className={`${primaryBtn} !h-[44px] w-[130px] rounded-full`}
          >
            {initial ? "Save Unit" : "Add Unit"}
          </button>
        </div>
      </div>
    </Overlay>
  );
}

/* ---------------------------------------------------------------- 3.10d Enter the code */
export function CodeModal({ phone, onClose, onVerify, initial = "" }: { phone: string; onClose: () => void; onVerify: () => void; initial?: string }) {
  const [d, setD] = useState<string[]>(() => Array.from({ length: 6 }, (_, i) => initial[i] ?? ""));
  const [left, setLeft] = useState(24);
  const refs = useRef<(HTMLInputElement | null)[]>([]);
  useEffect(() => {
    const t = setInterval(() => setLeft((l) => (l > 0 ? l - 1 : 0)), 1000);
    return () => clearInterval(t);
  }, []);
  const set = (i: number, v: string) => {
    const c = v.replace(/\D/g, "").slice(-1);
    setD((a) => a.map((x, j) => (j === i ? c : x)));
    if (c && i < 5) refs.current[i + 1]?.focus();
  };
  const full = d.every(Boolean);
  const first = d.findIndex((x) => !x);
  return (
    <Overlay onClose={onClose} top={250}>
      <div className="flex w-[480px] flex-col gap-4 rounded-[20px] bg-white px-8 pb-7 pt-8 shadow-[0_24px_60px_rgba(15,23,41,.2)]">
        <h2 className="text-[22px] font-bold leading-7 text-[#0F172A]">Enter the code</h2>
        <p className="text-sm leading-[18px] text-[#475569]">We sent a 6-digit code to {phone}.</p>
        <div className="flex gap-2.5">
          {d.map((x, i) => (
            <input
              key={i}
              ref={(el) => { refs.current[i] = el; }}
              value={x}
              autoFocus={i === (first < 0 ? 5 : first)}
              inputMode="numeric"
              onChange={(e) => set(i, e.target.value)}
              onKeyDown={(e) => e.key === "Backspace" && !x && i > 0 && refs.current[i - 1]?.focus()}
              aria-label={`Digit ${i + 1}`}
              className="h-16 w-14 rounded-xl border border-[#E2E8F0] bg-white text-center text-2xl font-bold text-[#0F172A] outline-none transition focus:border-[#01A3FE] focus:shadow-[0_0_0_1px_#01A3FE,0_0_0_4px_rgba(1,163,254,.2)]"
            />
          ))}
        </div>
        <p className="text-[13px] leading-4 text-[#94A3B8]">
          Didn&apos;t get it?{" "}
          {left > 0 ? `Resend code in 0:${String(left).padStart(2, "0")}` : <button type="button" onClick={() => setLeft(30)} className="font-bold text-[#0284D6] hover:underline">Resend code</button>}
        </p>
        <div className="flex justify-end gap-3">
          <button type="button" onClick={onClose} className={`${cancelBtn} !h-12 !rounded-full !px-6 !text-[15px]`}>Cancel</button>
          <button type="button" onClick={() => full && onVerify()} className={`${primaryBtn} !h-12 !rounded-full !px-6 !text-[15px] !font-bold`}>Verify and save</button>
        </div>
      </div>
    </Overlay>
  );
}

