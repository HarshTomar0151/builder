"use client";
/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import { useEffect, useState } from "react";
import { Fi } from "../ui/Fi";
import { Pi } from "../property/Pi";
import { ChatIcon, ChevLeft, ChevRight, CloseIcon, StarIcon, Stars, CheckIcon } from "./WeIcons";

export type ListingModalVariant = "oren" | "lowered" | "unrated";

const PHOTOS = ["/figma/f18716219e9dd80b.png", "/figma/property/thumb1.png", "/figma/property/thumb2.png", "/figma/property/thumb3.png", "/figma/property/thumb4.png", "/figma/property/thumb5.png"];
const OREN = "/figma/ad67d24ad849f7c3.png";
const SHARON = "/figma/2ce73d5458f817f3.png";

const roundBtn = "grid h-10 w-10 place-items-center rounded-full bg-white shadow-[0_2px_8px_rgba(0,0,0,.18)] transition hover:scale-105 active:scale-95";

function Chip({ icon, children }: { icon: "roomsSm" | "sqmSm" | "floorSm"; children: React.ReactNode }) {
  return <span className="flex items-center gap-2 rounded-lg bg-[#F1F5F9] px-3 py-1.5 text-xs font-medium leading-[18px] text-[#1E293B]"><Fi name={icon} size={16} />{children}</span>;
}

/**
 * Wishlist 2.1 – 2.3 — "Oren's comment (Sharon's view)". 1180 x 740, gallery 700 | panel 480.
 * Opened from a notification (2.4) or from a card's comments chip.
 */
export function ListingCommentModal({ variant = "oren", onClose }: { variant?: ListingModalVariant; onClose: () => void }) {
  const [idx, setIdx] = useState(0);
  const [rating, setRating] = useState(variant === "lowered" ? 4.5 : 0);
  const [hover, setHover] = useState(0);
  const [text, setText] = useState("");
  const [extra, setExtra] = useState<string[]>([]);
  const lowered = variant === "lowered";
  const unrated = variant === "unrated";

  useEffect(() => {
    const k = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") setIdx((i) => (i + 1) % PHOTOS.length);
      if (e.key === "ArrowLeft") setIdx((i) => (i - 1 + PHOTOS.length) % PHOTOS.length);
    };
    document.addEventListener("keydown", k);
    return () => document.removeEventListener("keydown", k);
  }, [onClose]);

  const commentsCount = (unrated ? 0 : lowered ? 3 : 1) + extra.length;

  return (
    <div className="fixed inset-0 z-[70] flex items-center justify-center bg-[#0F172A]/55 p-4" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <div role="dialog" aria-modal aria-label="Listing comments" className="relative flex h-[min(740px,calc(100vh-32px))] w-[min(1180px,calc(100vw-32px))] overflow-hidden rounded-2xl bg-white shadow-[0_2px_8px_rgba(0,0,0,.15)]">
        {/* ---------- gallery ---------- */}
        <div className="relative w-[700px] min-w-0 shrink-0 bg-[#0F172A]">
          <img src={PHOTOS[idx]} alt="" className="absolute inset-0 h-full w-full object-cover" />
          <span className="absolute left-4 top-4 flex h-7 items-center rounded-[14px] bg-[#0F172A]/70 px-3 text-xs font-bold leading-[18px] text-white">{idx + 1} / 24</span>
          <div className="absolute right-4 top-4 flex gap-2">
            <button aria-label="Map" className={roundBtn}><Fi name="mapSm" size={20} /></button>
            <button aria-label="Agency and fees" className={roundBtn}><Fi name="docSm" size={20} /></button>
            <button aria-label="Roommates" className={roundBtn}><Fi name="usersSm" size={20} /></button>
          </div>
          <button aria-label="Previous photo" onClick={() => setIdx((i) => (i - 1 + PHOTOS.length) % PHOTOS.length)} className={`${roundBtn} absolute left-4 top-1/2 -translate-y-1/2`}><ChevLeft size={18} /></button>
          <button aria-label="Next photo" onClick={() => setIdx((i) => (i + 1) % PHOTOS.length)} className={`${roundBtn} absolute right-4 top-1/2 -translate-y-1/2`}><ChevRight size={18} /></button>
          <div className="absolute inset-x-4 bottom-4 flex justify-between gap-2">
            {PHOTOS.map((p, i) => (
              <button key={p} aria-label={`Photo ${i + 1}`} onClick={() => setIdx(i)} className={`relative h-16 w-24 shrink-0 overflow-hidden rounded-lg border-2 border-white transition ${i === idx ? "" : "opacity-90 hover:opacity-100"}`}>
                <img src={p} alt="" className="h-full w-full object-cover" />
                {i === PHOTOS.length - 1 && <span className="absolute inset-0 grid place-items-center bg-[#0F172A]/60 text-xs font-bold leading-[18px] text-white">+18</span>}
              </button>
            ))}
          </div>
        </div>

        {/* ---------- panel ---------- */}
        <div className="flex w-[480px] shrink-0 flex-col">
          <div className="flex h-14 shrink-0 items-center justify-between border-b-[.8px] border-[#E2E8F0] pl-6 pr-16">
            <button onClick={onClose} className="flex items-center gap-1.5 text-sm font-medium leading-5 text-[#0F172A] hover:text-[#01A3FE]"><ChevLeft size={14} /> Back</button>
            <div className="flex items-center gap-3">
              <Link href="/property" className="flex items-center gap-1 text-sm font-medium leading-5 text-[#0284D6] hover:underline">Full listing details <ChevRight size={14} /></Link>
              <button aria-label="Close" onClick={onClose} className="absolute right-4 top-2.5 grid h-9 w-9 place-items-center rounded-full bg-[#F1F5F9] transition hover:bg-[#E2E8F0]"><CloseIcon size={14} /></button>
            </div>
          </div>

          <div className="lm-scroll flex-1 overflow-y-auto px-6 py-5">
            <h2 className="text-xl font-bold leading-7 text-[#0F172A]">Private house, The old north</h2>
            <p className="text-xs leading-[18px] text-[#475569]">Israelis 22, Tel-Aviv, Israel · 10.8 km from my office</p>
            <div className="mt-3 flex gap-2"><Chip icon="roomsSm">4 rooms</Chip><Chip icon="sqmSm">45 Sqm</Chip><Chip icon="floorSm">3/7 Floor</Chip></div>

            <div className="mt-4 flex items-center gap-3">
              <span className="text-[28px] font-bold leading-9 text-[#0B1220]">{lowered ? "$4,600" : "$4,800"}</span>
              {lowered && <span className="text-sm text-[#94A3B8] line-through">$4,800</span>}
              <span className="rounded-md bg-[#EBFEFF] px-2 py-0.5 text-xs font-bold text-[#0284D6]">For Rent</span>
              {lowered && <span className="rounded-md bg-[#DCFCE7] px-2 py-0.5 text-xs font-bold text-[#15803D]">-$200 / month</span>}
            </div>

            <div className="mt-4 flex items-center gap-2.5 rounded-lg bg-[#F8FAFC] px-3.5 py-2.5">
              <span className="flex -space-x-1.5"><img src={OREN} alt="" className="h-6 w-6 rounded-full border-2 border-white object-cover" /><img src={SHARON} alt="" className="h-6 w-6 rounded-full border-2 border-white object-cover" /></span>
              <span className="text-xs font-bold leading-[18px] text-[#0F172A]">Saved by Oren, Sharon</span>
              <span className="ml-auto flex items-center gap-1.5">
                {unrated ? (
                  <><Stars value={0} size={16} /><span className="text-xs text-[#64748B]">No ratings yet</span></>
                ) : (
                  <><Stars value={lowered ? 4.8 : 5} size={16} /><span className="text-sm font-bold text-[#0F172A]">{lowered ? "4.8" : "5.0"}</span><span className="text-xs text-[#64748B]">{lowered ? "2 ratings" : "1 rating"}</span></>
                )}
              </span>
            </div>

            <div className="mt-5 flex items-center gap-2 text-sm font-medium leading-5 text-[#0F172A]">
              Comments <span className="grid h-5 min-w-5 place-items-center rounded-full bg-[#E0F2FE] px-1.5 text-[11px] font-bold text-[#0284D6]">{commentsCount}</span>
            </div>

            {unrated && extra.length === 0 ? (
              <div className="mt-8 flex flex-col items-center gap-2 text-center">
                <span className="grid h-10 w-10 place-items-center rounded-full bg-[#E6F6FF] text-[#01A3FE]"><ChatIcon size={20} /></span>
                <div className="text-sm font-medium text-[#1E293B]">Be the first to comment</div>
                <div className="text-xs leading-4 text-[#64748B]">Rate this place and tell Oren and Sharon what you think.</div>
              </div>
            ) : (
              <div className="mt-3 flex flex-col gap-3">
                {!unrated && (
                  <div className="flex gap-2.5">
                    <img src={OREN} alt="" className="h-8 w-8 shrink-0 rounded-full border-2 border-white object-cover" />
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-col gap-1 rounded-lg bg-[#F1F5F9] px-3 py-2.5">
                        <div className="flex items-center gap-2 text-xs leading-[18px]"><span className="font-bold text-[#0F172A]">Oren</span><span className="text-[#94A3B8]">Saved this listing</span><Stars value={5} size={14} className="ml-auto" /></div>
                        <p className="text-sm leading-5 text-[#0F172A]">This looks amazing, love the sea view and big balcony <span className="font-medium text-[#0284D6]">@sharon</span> what do you think?</p>
                      </div>
                      <div className="mt-1 pl-1 text-xs leading-[18px] text-[#94A3B8]">2 hours ago · Like · Reply</div>
                      {lowered && (
                        <>
                          <button className="ml-4 mt-2 text-xs font-medium text-[#0284D6] hover:underline">View 1 earlier reply</button>
                          <div className="mt-2 flex gap-2 border-l-2 border-[#E2E8F0] pl-3">
                            <img src={SHARON} alt="" className="h-7 w-7 shrink-0 rounded-full object-cover" />
                            <div>
                              <div className="rounded-lg bg-[#F1F5F9] px-3 py-2"><div className="text-xs"><span className="font-bold">Sharon</span> <span className="text-[#94A3B8]">You</span></div><p className="mt-0.5 text-sm leading-5">Yes! He lowered it by $200/month - we can take it now</p></div>
                              <div className="mt-1 pl-1 text-xs leading-[18px] text-[#94A3B8]">Just now · Like · Reply</div>
                            </div>
                          </div>
                        </>
                      )}
                    </div>
                  </div>
                )}
                {extra.map((t, i) => (
                  <div key={i} className="flex gap-2.5">
                    <img src={SHARON} alt="" className="h-8 w-8 shrink-0 rounded-full object-cover" />
                    <div className="rounded-lg bg-[#F1F5F9] px-3 py-2.5"><div className="text-xs font-bold">Sharon <span className="font-normal text-[#94A3B8]">You</span></div><p className="mt-1 text-sm leading-5">{t}</p></div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* rating + composer */}
          <div className="shrink-0 border-t border-[#E7E7E7] px-6 pb-3 pt-3">
            <div className="flex items-center gap-2 text-xs font-bold leading-[18px] text-[#0F172A]">
              Your rating
              <span className="flex gap-0.5" onMouseLeave={() => setHover(0)}>
                {[1, 2, 3, 4, 5].map((i) => (
                  <button key={i} aria-label={`${i} star`} onMouseEnter={() => setHover(i)} onClick={() => setRating(i === rating ? 0 : i)} className="transition active:scale-90"><StarIcon size={18} filled={(hover || rating) >= i - 0.25} /></button>
                ))}
              </span>
              {lowered && rating === 4.5 && <span className="font-normal text-[#64748B]">You rated 4.5</span>}
            </div>
            <div className="mt-2.5 flex items-center gap-2.5">
              <img src={SHARON} alt="" className="h-8 w-8 rounded-full object-cover" />
              <input value={text} onChange={(e) => setText(e.target.value)} onKeyDown={(e) => { if (e.key === "Enter" && text.trim()) { setExtra((x) => [...x, text.trim()]); setText(""); } }} placeholder="Write a comment…" className="h-10 min-w-0 flex-1 rounded-lg bg-[#F1F5F9] px-3 text-sm outline-none placeholder:text-[#64748B]" />
              <button onClick={() => { if (text.trim()) { setExtra((x) => [...x, text.trim()]); setText(""); } }} className="h-10 w-[100px] rounded bg-[#01A3FE] text-sm font-medium leading-5 text-white transition hover:bg-[#0291E3] active:scale-95">Comment</button>
            </div>
          </div>
          <div className="flex shrink-0 items-center gap-3 border-t border-[#E7E7E7] px-6 py-3">
            <img src="/figma/2ce73d5458f817f3.png" alt="" className="h-10 w-10 rounded-full object-cover" />
            <div className="min-w-0 flex-1">
              <div className="text-sm font-bold leading-5 text-[#0F172A]">Mark Johnson</div>
              {lowered ? <div className="flex items-center gap-1 text-xs leading-4 text-[#16A34A]"><CheckIcon size={11} /> Called · 2 min ago</div> : <div className="text-xs leading-4 text-[#64748B]">Owner · Agent</div>}
            </div>
            <button className="flex h-11 items-center gap-2 rounded bg-[#01A3FE] px-4 text-sm font-medium leading-5 text-white transition hover:bg-[#0291E3] active:scale-95"><Pi name="phone-bar.svg" size={16} /> Call owner</button>
            <button className="flex h-11 items-center gap-2 rounded border border-[#01A3FE] bg-white px-4 text-sm font-medium leading-5 text-[#01A3FE] transition hover:bg-[#EBFEFF] active:scale-95"><ChatIcon size={16} /> Chat</button>
          </div>
        </div>
      </div>
    </div>
  );
}
