"use client";
import { useState } from "react";
import { Modal } from "../ui/Modal";
import { groupComments, groupRatings } from "@/lib/wesearch-data";
import { ChatIcon, CloseIcon, StarIcon, Stars } from "./WeIcons";

/**
 * Wishlist 3.2 – 3.4 — "Comments" modal over the Property page.
 * 3.2 not rated → 3.3 pick stars (Save your rating) → 3.4 saved (Edit your rating).
 */
export function CommentsRatingModal({ onClose, initial = 0 }: { onClose: () => void; initial?: number }) {
  const [stars, setStars] = useState(initial);
  const [saved, setSaved] = useState(false);
  const [hover, setHover] = useState(0);
  const [editing, setEditing] = useState(true);
  const [text, setText] = useState("");
  const [mine, setMine] = useState<string[]>([]);

  const all = saved ? [...groupRatings.map((r) => r.stars), stars] : groupRatings.map((r) => r.stars);
  const avg = all.reduce((a, b) => a + b, 0) / all.length;
  const shownStars = hover || stars;

  return (
    <Modal onClose={onClose} className="w-[600px] rounded-2xl">
      <div className="flex items-center justify-between border-b border-[#E7E7E7] px-6 py-4">
        <h2 className="flex items-center gap-2.5 text-lg font-bold leading-7 text-[#1E293B]"><ChatIcon size={18} /> Comments</h2>
        <button aria-label="Close" onClick={onClose} className="grid h-10 w-10 place-items-center rounded-full bg-[#F1F5F9] transition hover:bg-[#E2E8F0]"><CloseIcon size={14} /></button>
      </div>
      <div className="lm-scroll max-h-[min(640px,calc(100vh-160px))] overflow-y-auto px-6 py-4">
        <div className="flex flex-col gap-3.5">
          {groupComments.map((c) => (
            <div key={c.who} className="flex gap-3">
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full text-base font-bold text-white" style={{ background: c.color }}>{c.initial}</span>
              <div>
                <div className="flex items-baseline gap-2 text-sm"><span className="font-medium text-[#0F172A]">{c.who}</span><span className="text-xs text-[#94A3B8]">{c.ago}</span></div>
                <p className="text-sm leading-5 text-[#1E293B]">{c.text}</p>
                <button className="text-xs font-medium text-[#0284D6] hover:underline">Like</button>
              </div>
            </div>
          ))}
          {mine.map((t, i) => (
            <div key={i} className="flex gap-3">
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-[#DB2777] text-base font-bold text-white">Y</span>
              <div><div className="flex items-baseline gap-2 text-sm"><span className="font-medium">You</span><span className="text-xs text-[#94A3B8]">now</span></div><p className="text-sm leading-5">{t}</p></div>
            </div>
          ))}
        </div>

        <div className="mt-4 rounded-xl border border-[#E2E8F0] p-5">
          <div className="flex items-center gap-3">
            <span className="text-[22px] font-bold leading-7 text-[#0F172A]">{avg.toFixed(1)}</span>
            <div>
              <Stars value={avg} size={16} />
              <div className="text-[11px] leading-4 text-[#64748B]">{saved ? `Group average · ${all.length} ratings` : "Average rating of the group"}</div>
            </div>
          </div>

          <div className="mt-4 text-[11px] font-bold leading-4 tracking-wide text-[#64748B]">WHO RATED</div>
          <div className="mt-2.5 flex flex-col gap-3">
            {[...groupRatings, ...(saved ? [{ who: "You", initial: "Y", color: "#2B9BEA", stars }] : [])].map((r) => (
              <div key={r.who} className="flex items-center gap-3">
                <span className="grid h-7 w-7 place-items-center rounded-full text-xs font-bold text-white" style={{ background: r.color }}>{r.initial}</span>
                <span className="flex-1 text-sm text-[#1E293B]">{r.who}</span>
                <Stars value={r.stars} size={14} />
              </div>
            ))}
          </div>

          <div className="mt-4 border-t border-[#E7E7E7] pt-4">
            <div className="text-[11px] font-bold leading-4 tracking-wide text-[#64748B]">YOUR RATING</div>
            <div className="mt-3 flex items-center gap-3" onMouseLeave={() => setHover(0)}>
              <span className="flex gap-2">
                {[1, 2, 3, 4, 5].map((i) => (
                  <button key={i} aria-label={`${i} star`} disabled={saved && !editing} onMouseEnter={() => (!saved || editing) && setHover(i)} onClick={() => { setStars(i); setSaved(false); setEditing(true); }} className="transition active:scale-90 disabled:cursor-default">
                    <StarIcon size={28} filled={shownStars >= i} />
                  </button>
                ))}
              </span>
              <span className="text-xs text-[#64748B]">{stars === 0 ? "Not rated yet" : saved ? `${stars} / 5 · Saved` : `${stars} / 5`}</span>
            </div>
            {saved && !editing ? (
              <button onClick={() => { setEditing(true); setSaved(false); }} className="mt-4 flex h-11 w-full items-center justify-center gap-2 rounded-full border border-[#01A3FE] text-sm font-semibold text-[#0284D6] transition hover:bg-[#EBFEFF] active:scale-[.99]">
                <StarIcon size={14} color="#0284D6" /> Edit your rating
              </button>
            ) : stars === 0 ? (
              <button className="mt-4 flex h-11 w-full items-center justify-center gap-2 rounded-full border border-[#01A3FE] text-sm font-semibold text-[#0284D6] transition hover:bg-[#EBFEFF]" onClick={() => setStars(5)}>
                <StarIcon size={14} color="#0284D6" /> Rate this property
              </button>
            ) : (
              <button onClick={() => { setSaved(true); setEditing(false); }} className="mt-4 flex h-12 w-full items-center justify-center gap-2 rounded-full bg-[#00A3FF] text-sm font-semibold text-white shadow-[0_4px_10px_rgba(0,163,255,.3)] transition hover:bg-[#0291E3] active:scale-[.99]">
                <StarIcon size={14} color="#fff" /> Save your rating
              </button>
            )}
          </div>
        </div>
      </div>
      <div className="px-6 pb-5">
        <label className="flex h-12 items-center gap-3 rounded-full bg-[#F8FAFC] px-3">
          <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-[#DB2777] text-sm font-bold text-white">Y</span>
          <input value={text} onChange={(e) => setText(e.target.value)} onKeyDown={(e) => { if (e.key === "Enter" && text.trim()) { setMine((m) => [...m, text.trim()]); setText(""); } }} placeholder="Add a comment… @ to tag" className="min-w-0 flex-1 bg-transparent text-sm outline-none placeholder:text-[#64748B]" />
        </label>
      </div>
    </Modal>
  );
}
