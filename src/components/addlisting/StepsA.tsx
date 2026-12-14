"use client";
/* eslint-disable @next/next/no-img-element */

import { useState } from "react";
import { bank9, dirs, pic, typeCards, countries, cities, type Dir, type Photo } from "@/lib/addlisting-data";
import { AI, CheckBadge, Crosshair, FileDrop, Fm, Hero, L, Select, Sw, Tip, UploadIc, cx, inputCls } from "./ui";
import { useWiz } from "./state";
import { ViewModal } from "./Modals";

export const bankOf = (photos: Photo[]) => (photos.length ? photos : bank9);

/* ---------------------------------------------------------------- 1 · Property type */
export function TypeStep() {
  const { s, set } = useWiz();
  return (
    <>
      <Hero icon={<AI n="home" s={26} c="#01A3FE" />} title="What are your listing today?" sub={s.flow === "project" ? "Choose what you'd like to list" : "Choose the type of property you'd like to list"} step={1} />
      <div className="grid grid-cols-2 gap-[18px]">
        {typeCards.map((c) => {
          const on = s.flow === c.id;
          return (
            <button
              key={c.id}
              type="button"
              aria-pressed={on}
              onClick={() => set({ flow: c.id, verified: c.id === "project", phone: c.id === "project" ? "054-123-4567" : "", changing: false })}
              className={cx(
                "relative flex h-[241px] flex-col overflow-hidden rounded-[18px] bg-white text-left transition hover:-translate-y-0.5",
                on ? "border-2 border-[#01A3FE] shadow-[0_10px_26px_rgba(1,163,254,.2)]" : "border border-[#E2E8F0] shadow-[0_4px_14px_rgba(15,23,41,.05)] hover:shadow-[0_8px_20px_rgba(15,23,41,.09)]",
              )}
            >
              <div className="relative h-[130px] w-full shrink-0">
                <img src={c.photo} alt="" className="h-full w-full object-cover" />
                {on && <CheckBadge s={26} className="absolute right-2.5 top-2.5 ring-2 ring-white" />}
              </div>
              <div className="flex flex-1 flex-col gap-1 px-4 pt-4">
                <div className="text-[17px] font-bold leading-[21px] text-[#0F172A]">{c.title}</div>
                <div className="text-[13px] leading-4 text-[#475569]">{c.desc}</div>
                <div className="mt-2.5 flex gap-2">
                  {c.tags.map((t) => (
                    <span key={t} className={cx("rounded-full px-2.5 py-1 text-[11px] font-medium leading-[14px]", on ? "bg-[#EBFEFF] text-[#006CE4]" : "bg-[#F1F5F9] text-[#475569]")}>{t}</span>
                  ))}
                </div>
              </div>
            </button>
          );
        })}
      </div>
      <Tip title="This choice is final">The listing type can&apos;t be changed later, so pick the option that fits best.</Tip>
    </>
  );
}

/* ---------------------------------------------------------------- Location */
export function LocationStep() {
  const { s, set } = useWiz();
  const project = s.flow === "project";
  const ok = s.street.trim() && s.house.trim();
  const addr = `${s.house}, ${s.street}, ${s.city}`;
  return (
    <>
      <Hero icon={<img src="/figma/addlisting/wrap-1.svg" alt="" width={60} height={60} className="shrink-0" />} title={project ? "Where is your project located?" : "Where is your property located?"} sub="Enter the complete address so we can pinpoint it on the map" step={project ? 3 : 2} />
      <div className="grid grid-cols-2 gap-x-4 gap-y-4">
        <label className="flex flex-col gap-2"><L req>Country</L><Select value={s.country} onChange={(v) => set({ country: v })} options={countries} /></label>
        <label className="flex flex-col gap-2"><L req>City</L><Select value={s.city} onChange={(v) => set({ city: v })} options={cities} /></label>
        <label className="flex flex-col gap-2"><L req>Street / Road</L><input value={s.street} onChange={(e) => set({ street: e.target.value })} placeholder="Street name" className={inputCls} /></label>
        <label className="flex flex-col gap-2"><L req>House / Unit number</L><input value={s.house} onChange={(e) => set({ house: e.target.value })} placeholder="e.g. 12" className={inputCls} /></label>
      </div>
      {ok ? (
        <span className="-mt-2 inline-flex h-[26px] w-fit items-center gap-1.5 rounded-full bg-[#DCFCE7] px-3 text-xs font-bold leading-[18px] text-[#166534]">
          <AI n="check" s={12} c="#16A34A" /> Address confirmed on the map
        </span>
      ) : (
        <span className="-mt-2 inline-flex h-[26px] w-fit items-center gap-1.5 rounded-full bg-[#F1F5F9] px-3 text-xs font-bold leading-[18px] text-[#475569]">Enter the street and number to pin it on the map</span>
      )}
      <div className="relative h-[210px] w-full overflow-hidden rounded-2xl border border-[#E2E8F0] bg-[#EAF2EE]">
        <img src={pic.map} alt="" className="absolute inset-0 h-full w-full object-cover" style={{ objectPosition: "50% 38%" }} />
        <div className="absolute left-3 top-3 flex h-[34px] items-center gap-2 rounded-full bg-white px-3 text-[13px] font-bold text-[#0F172A] shadow-[0_2px_8px_rgba(15,23,41,.18)]">
          <Crosshair size={14} className="text-[#01A3FE]" /> {ok ? addr : "Pin your address"}
        </div>
        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
          <span className="absolute left-1/2 top-1/2 h-[84px] w-[84px] -translate-x-1/2 -translate-y-1/2 animate-pulse rounded-full bg-[#01A3FE]/25" />
          <span className="relative grid h-10 w-10 place-items-center rounded-full bg-[#01A3FE] shadow-[0_4px_12px_rgba(1,163,254,.5)] ring-2 ring-white"><AI n="home" s={20} c="#fff" /></span>
        </div>
        <div className="absolute bottom-3 right-3 flex flex-col gap-2">
          {(["plus", "minus"] as const).map((n) => (
            <span key={n} className="grid h-10 w-10 place-items-center rounded-full bg-white shadow-[0_2px_8px_rgba(15,23,41,.2)]"><Fm name={n} s={16} c="#1E293B" /></span>
          ))}
        </div>
      </div>
      <div className="flex h-[78px] items-center gap-4 rounded-2xl border border-[#E2E8F0] bg-white px-5 py-4">
        <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-[#F1F5F9]"><LockIc /></span>
        <div className="min-w-0 flex-1">
          <div className="text-[15px] font-bold leading-[19px] text-[#0F172A]">Hide exact house number from public view</div>
          <div className="text-xs leading-[15px] text-[#475569]">Protect your privacy while still showing the general area</div>
        </div>
        <Sw on={s.hideNo} onChange={(v) => set({ hideNo: v })} label="Hide exact house number" />
      </div>
    </>
  );
}

export function LockIc({ c = "#475569", s = 18 }: { c?: string; s?: number }) {
  return (
    <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <rect x="4.5" y="10.5" width="15" height="10" rx="2.2" /><path d="M8 10.5V8a4 4 0 0 1 8 0v2.5" />
    </svg>
  );
}

/* ---------------------------------------------------------------- Upload media */
let uid = 0;
export const toPhotos = (files: File[]): Photo[] => files.map((f) => ({ id: `u${++uid}-${f.name}`, src: URL.createObjectURL(f), name: f.name }));

export function MediaStep() {
  const { s, set } = useWiz();
  const project = s.flow === "project";
  const add = (files: File[]) => {
    if (!files.length) return;
    set({ photos: [...s.photos, ...toPhotos(files)].slice(0, 30) });
  };
  const cover = s.cover ?? s.photos[0]?.src;
  return (
    <>
      <Hero icon={<img src="/figma/addlisting/wrap-10.svg" alt="" width={60} height={60} className="shrink-0" />} title={project ? "Upload your project media" : "Upload your property media"} sub={`Add all your photos at once. You will ${project ? "assign them to buildings and units" : "assign them to rooms"} later.`} step={4} />
      {s.photos.length === 0 ? (
        <>
          <FileDrop onFiles={add} className="flex flex-col items-center gap-2.5 rounded-[18px] border-[1.5px] border-dashed border-[#01A3FE] bg-[linear-gradient(180deg,#F2FBFF,#FFFFFF)] px-6 py-12" >
            {(open) => (
              <>
                <img src="/figma/addlisting/wrap-11.svg" alt="" width={72} height={72} className="shrink-0" />
                <div className="text-lg font-bold leading-[23px] text-[#0F172A]">Drag &amp; drop your photos here</div>
                <div className="text-[13px] leading-4 text-[#475569]">then arrange them into the right sections later. No need to upload multiple times!</div>
                <button type="button" onClick={open} className="inline-flex h-[42px] items-center gap-2 rounded-full px-[22px] text-sm font-bold text-white shadow-[0_6px_14px_rgba(1,163,254,.3)] transition hover:brightness-105 active:scale-[.98]" style={{ background: "linear-gradient(90deg,#01A3FE,#0A78E0)" }}>
                  <img src="/figma/addlisting/image-w.svg" alt="" width={16} height={16} /> Browse files
                </button>
                <div className="text-xs leading-[15px] text-[#94A3B8]">JPG or PNG · up to 10 MB each · up to 30 photos</div>
              </>
            )}
          </FileDrop>
          <div className="flex gap-4">
            {[0, 1, 2, 3, 4].map((i) => (
              <div key={i} className="grid h-[92px] w-[132px] place-items-center rounded-xl border border-dashed border-[#CBD5E1] bg-[#F8FAFC]"><img src="/figma/addlisting/image.svg" alt="" width={22} height={22} /></div>
            ))}
          </div>
          <Tip title="Photo tip">{project ? "Bright photos taken in daylight, of the building, lobby and common areas, work best." : "Bright photos taken in daylight, from the corners of each room, work best."}</Tip>
        </>
      ) : (
        <div className="rounded-2xl border border-[#E2E8F0] bg-white p-6">
          <div className="mb-4 text-sm font-bold leading-5 text-[#0F172A]">Uploaded Photos ({s.photos.length})</div>
          <div className="grid grid-cols-5 gap-x-3.5 gap-y-3">
            <FileDrop onFiles={add} className="flex h-[98px] cursor-pointer flex-col items-center justify-center gap-1 rounded-xl border border-dashed border-[#CBD5E1] bg-[#F8FAFC] text-xs font-medium text-[#475569]">
              {(open) => (
                <button type="button" onClick={open} className="flex h-full w-full flex-col items-center justify-center gap-1 hover:text-[#0284D6]">
                  <UploadIc size={16} /> Upload here
                </button>
              )}
            </FileDrop>
            {s.photos.map((p, pi) => {
              const isCover = pi === Math.max(0, s.photos.findIndex((x) => x.src === cover));
              return (
                <div key={p.id} className="flex flex-col gap-1">
                  <button type="button" onClick={() => set({ cover: p.src })} title="Set as cover" className={cx("relative h-[98px] w-full overflow-hidden rounded-xl", isCover && "ring-2 ring-[#01A3FE]")}>
                    <img src={p.src} alt="" className="h-full w-full object-cover" />
                    {isCover && <span className="absolute left-1.5 top-1.5 rounded bg-[#16A34A] px-1.5 py-[1px] text-[9px] font-bold leading-[14px] text-white">COVER</span>}
                  </button>
                  <div className="truncate text-[11px] font-medium leading-[14px] text-[#475569]">{p.name}</div>
                  <div className="flex items-center gap-1 text-[10px] font-medium leading-[13px] text-[#16A34A]"><AI n="check" s={9} c="#16A34A" /> Uploaded</div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </>
  );
}

/* ---------------------------------------------------------------- Overview */
export function OverviewStep() {
  const { s, set } = useWiz();
  const project = s.flow === "project";
  const cover = s.cover ?? s.photos[0]?.src ?? pic.living;
  const desc = project && s.desc.startsWith("bright 4 room") ? "A new residential development of three buildings in the heart of Tel Aviv, close to the beach and cafes. Apartments from 3 to 5 rooms with private balconies, a shared rooftop terrace and an underground parking." : s.desc;
  const tidy = () => {
    const t = desc.trim().replace(/\s+/g, " ");
    set({ desc: t.replace(/(^\s*|[.!?]\s+)([a-z])/g, (_m, a: string, b: string) => a + b.toUpperCase()).replace(/([^.!?])$/, "$1.") });
  };
  return (
    <>
      <Hero icon={<Fm name="image" s={26} c="#01A3FE" />} title="Create your first impression" sub="This is what potential buyers will see first" step={5} />
      <div className="flex flex-col gap-2">
        <L req>Cover photo</L>
        <div className="relative h-[250px] w-full overflow-hidden rounded-[18px]">
          <img src={cover} alt="" className="h-full w-full object-cover" />
          <FileDrop onFiles={(f) => f[0] && set({ cover: URL.createObjectURL(f[0]) })} multiple={false} className="absolute bottom-4 right-4">
            {(open) => (
              <button type="button" onClick={open} className="inline-flex h-10 items-center gap-2 rounded-full bg-[#01A3FE] px-5 text-sm font-bold leading-5 text-white shadow-[0_6px_14px_rgba(1,163,254,.4)] transition hover:bg-[#0284D6] active:scale-[.98]">
                <UploadIc size={16} /> Change cover photo
              </button>
            )}
          </FileDrop>
        </div>
      </div>
      {project && (
        <label className="flex flex-col gap-2">
          <L req>Project name</L>
          <input value={s.pname} onChange={(e) => set({ pname: e.target.value })} placeholder="e.g. Azrieli Towers" className={inputCls} />
        </label>
      )}
      <div className="flex flex-col gap-2">
        <div className="flex items-center justify-between">
          <L req>{project ? "Project description" : "Property description"}</L>
          <div className="flex items-center gap-3">
            <button type="button" onClick={tidy} className="inline-flex h-6 items-center gap-1.5 rounded-full bg-[#EAF7FF] px-3 text-xs font-bold leading-[18px] text-[#0284D6] transition hover:bg-[#D6EFFF]">
              <Fm name="sparkle" s={12} c="#0284D6" /> Clean up with AI
            </button>
            <span className="text-xs leading-[18px] text-[#475569]">{desc.length} / 1000</span>
          </div>
        </div>
        <textarea
          value={desc}
          maxLength={1000}
          onChange={(e) => set({ desc: e.target.value })}
          className="h-40 w-full resize-none rounded-2xl border border-[#CBD5E1] bg-white px-4 py-3 text-sm leading-5 text-[#0F172A] outline-none transition placeholder:text-[#94A3B8] focus:border-[#01A3FE] focus:shadow-[0_0_0_1px_#01A3FE,0_0_0_4px_rgba(1,163,254,.22)]"
        />
      </div>
      <Tip title="Make it personal">A clear cover photo and a friendly description help people picture themselves living there.</Tip>
    </>
  );
}

/* ---------------------------------------------------------------- Views (compass) */
const pos: Record<Dir, [number, number]> = { North: [0, -144], South: [0, 144], West: [-222, 0], East: [222, 0] };

export function ViewsStep() {
  const { s, set, q } = useWiz();
  const project = s.flow === "project";
  const init = q.get("modal") as string | null;
  const [open, setOpen] = useState<Dir | null>(init === "north" || init === "north-upload" ? "North" : null);
  const added = dirs.filter((d) => s.views[d].length);
  const last = added[added.length - 1];
  return (
    <>
      <Hero icon={<Fm name="eye" s={26} c="#01A3FE" />} title={project ? "What are the views from the project?" : "What are the views from the property?"} sub="Help buyers visualize the surroundings from each direction" step={6} />
      <div className="relative h-[390px] w-full overflow-hidden rounded-3xl border-8 border-white shadow-[0_0_0_1px_#E8EEF5]" style={{ background: "linear-gradient(180deg,#F7FCFF,#FFFFFF)" }}>
        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-[52%]">
          <div className="grid h-[260px] w-[260px] place-items-center rounded-full border-[1.5px] border-[#CBD5E1] bg-[#EBFEFF]">
            <div className="grid h-[176px] w-[176px] place-items-center rounded-full border-[1.5px] border-[#01A3FE]" style={{ background: "linear-gradient(180deg,#D9F1FC,#C2E8FB)" }}>
              <span className="grid h-20 w-20 place-items-center rounded-full border-[1.5px] border-[#01A3FE] bg-white shadow-[0_4px_14px_rgba(1,163,254,.2)]"><img src="/figma/addlisting/locate.svg" alt="" width={32} height={32} /></span>
            </div>
          </div>
        </div>
        {dirs.map((d) => {
          const [dx, dy] = pos[d];
          const n = s.views[d].length;
          return (
            <button
              key={d}
              type="button"
              onClick={() => setOpen(d)}
              className={cx("absolute z-10 flex h-10 w-[150px] items-center justify-center gap-1.5 rounded-full border bg-white px-2.5 text-xs font-bold leading-4 text-[#0F172A] shadow-[0_3px_10px_rgba(15,23,41,.1)] transition hover:-translate-y-[1px] hover:shadow-[0_6px_14px_rgba(15,23,41,.14)]", n ? "border-[#01A3FE]" : "border-[#CBD5E1]")}
              style={{ left: "50%", top: "calc(50% - 10px)", transform: `translate(calc(-50% + ${dx}px), calc(-50% + ${dy}px))` }}
            >
              {n ? (
                <>
                  <img src={s.views[d][0]} alt="" className="h-6 w-6 rounded-full object-cover" /> {d} · {n} photo{n > 1 ? "s" : ""}
                  <img src="/figma/addlisting/added-check.svg" alt="" width={22} height={22} className="absolute -right-1.5 -top-2 h-[22px] w-[22px]" />
                </>
              ) : (
                <><img src="/figma/addlisting/plus.svg" alt="" width={12} height={12} /> Add media · {d}</>
              )}
            </button>
          );
        })}
        <p className="absolute bottom-2 left-0 right-0 text-center text-xs leading-[18px] text-[#475569]">
          {last ? `${last} view added · tap any direction to add another` : "Tap a direction to add a photo of the view from that side"}
        </p>
      </div>
      {open && <ViewModal dir={open} onClose={() => setOpen(null)} onAdd={(srcs) => { set({ views: { ...s.views, [open]: srcs } }); setOpen(null); }} />}
    </>
  );
}
