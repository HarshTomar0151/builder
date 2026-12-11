"use client";
/* eslint-disable @next/next/no-img-element */
import { useRef, useState } from "react";
import { cardComments, quickComments, type Comment } from "@/lib/wesearch-data";
import { ChevDown, ChevUp, ImageIcon, SmileIcon, StarIcon, Stars } from "./WeIcons";

const SAVERS = [
  { c: "#FB923C", photo: "/figma/2ce73d5458f817f3.png" },
  { c: "#34D399", photo: "/figma/ad67d24ad849f7c3.png" },
  { c: "#A78BFA", photo: "" },
];

export function SaverStack({ size = 24, n = 3 }: { size?: number; n?: number }) {
  return (
    <span className="flex shrink-0 -space-x-1.5">
      {SAVERS.slice(0, n).map((s, i) =>
        s.photo ? (
          <img key={i} src={s.photo} alt="" style={{ width: size, height: size }} className="rounded-full border-2 border-white object-cover" />
        ) : (
          <span key={i} style={{ width: size, height: size, background: s.c }} className="rounded-full border-2 border-white" />
        ),
      )}
    </span>
  );
}

/** "Saved by 3 people in your lists · comments and ratings below" */
export function SavedStrip() {
  return (
    <div className="mx-3.5 mb-3 flex h-[41px] items-center gap-2.5 rounded-lg bg-[#F8FAFC] px-3.5 text-xs leading-none">
      <SaverStack size={22} />
      <span className="font-bold text-[#0F172A]">Saved by 3 people in your lists</span>
      <span className="font-normal text-[#64748B]">· comments and ratings below</span>
    </div>
  );
}

function Letter({ c, ch, size = 40 }: { c: string; ch: string; size?: number }) {
  return (
    <span className="grid shrink-0 place-items-center rounded-full font-bold text-white" style={{ width: size, height: size, background: c, fontSize: size * 0.4 }}>
      {ch}
    </span>
  );
}

function Bubble({ c, small, onReply }: { c: Comment; small?: boolean; onReply: () => void }) {
  const [likes, setLikes] = useState(c.likes);
  const [liked, setLiked] = useState(false);
  return (
    <div className="flex gap-3">
      <Letter c={c.color} ch={c.initial} size={small ? 32 : 44} />
      <div className="min-w-0 flex-1">
        <div className="flex flex-col gap-1.5 rounded-2xl bg-[#F1F5F9] px-[18px] py-3.5">
          <div className="flex items-center gap-2 text-sm leading-5">
            <span className="font-medium text-[#0F172A]">{c.who}</span>
            {c.role && (
              <span className={`rounded-2xl px-2 py-0.5 text-xs font-bold leading-[18px] ${c.role === "Owner" ? "bg-[#EBFEFF] text-[#0284D6]" : "bg-white text-[#475569]"}`}>{c.role}</span>
            )}
            {c.stars ? <Stars value={c.stars} size={12} /> : null}
          </div>
          <p className="text-sm font-normal leading-5 text-[#0F172A]">{c.text}</p>
          <div className="flex items-center gap-3 text-xs leading-[18px] text-[#475569]">
            <span>{c.ago}</span>
            <button onClick={() => { setLiked((x) => !x); setLikes((n) => n + (liked ? -1 : 1)); }} className={`font-bold hover:underline ${liked ? "text-[#0284D6]" : "text-[#475569]"}`}>Like · {likes}</button>
            <button onClick={onReply} className="font-bold text-[#475569] hover:underline">Reply</button>
          </div>
        </div>
        {c.replies?.map((r) => (
          <div key={r.id} className="relative mt-2 border-l-2 border-[#E2E8F0] pl-3">
            <Bubble c={r} small onReply={onReply} />
          </div>
        ))}
      </div>
    </div>
  );
}

/** your-rating stars + comment box */
function Composer({ rating, onRate, inputRef, onSend }: { rating: number; onRate: (n: number) => void; inputRef: React.RefObject<HTMLInputElement | null>; onSend: (t: string) => void }) {
  const [hover, setHover] = useState(0);
  const [text, setText] = useState("");
  const send = () => { if (text.trim()) { onSend(text.trim()); setText(""); } };
  return (
    <div className="flex flex-col gap-3 px-5 pb-4">
      <div className="flex items-center gap-2 text-xs font-bold leading-[18px] text-[#0F172A]">
        Your rating for this place
        <span className="flex gap-0.5" onMouseLeave={() => setHover(0)}>
          {[1, 2, 3, 4, 5].map((i) => (
            <button key={i} aria-label={`${i} star`} onMouseEnter={() => setHover(i)} onClick={() => onRate(i === rating ? 0 : i)} className="transition active:scale-90">
              <StarIcon size={20} filled={(hover || rating) >= i} />
            </button>
          ))}
        </span>
      </div>
      <div className="flex items-center gap-3">
        <Letter c="#01A3FE" ch="N" size={44} />
        <label className="flex h-[50px] flex-1 items-center gap-3 rounded-3xl border border-[#E2E8F0] bg-[#F1F5F9] py-[7px] pl-5 pr-2.5 text-[#334155]">
          <input ref={inputRef} value={text} onChange={(e) => setText(e.target.value)} onKeyDown={(e) => e.key === "Enter" && send()} placeholder="Write a comment, ask the group or share a visit tip…" className="min-w-0 flex-1 bg-transparent text-sm text-[#0F172A] outline-none placeholder:text-[#64748B]" />
          <ImageIcon size={16} /> <SmileIcon size={16} />
        </label>
        <button onClick={send} className="h-12 w-[120px] rounded-3xl bg-[#01A3FE] text-sm font-medium leading-5 text-white transition hover:bg-[#0291E3] active:scale-95">Comment</button>
      </div>
    </div>
  );
}

/** Wishlist 1.1 / 1.9 / 1.10 — group rating header + comments, collapsible. */
export function CommentsPanel({ defaultOpen = false }: { defaultOpen?: boolean }) {
  const [open, setOpen] = useState(defaultOpen);
  const [list, setList] = useState<Comment[]>(cardComments);
  const [rating, setRating] = useState(0);
  const ref = useRef<HTMLInputElement>(null);
  const shown = open ? list : list.slice(0, 2);
  const focus = () => { setOpen(true); setTimeout(() => ref.current?.focus(), 0); };
  return (
    <div className="border-t border-[#E7E7E7]">
      <div className="flex h-14 items-center gap-3 px-4">
        <SaverStack size={24} />
        <span className="text-sm font-medium leading-5 text-[#0F172A]">3 comments</span>
        <span className="flex h-[26px] items-center gap-1 rounded-full border border-[#FBD366] bg-[#FFF7E0] px-2.5 py-1 text-[13px] font-bold leading-none text-[#B46200]">
          <StarIcon size={12} filled /> 4.0 <span className="text-[11px] opacity-80">group rating</span>
        </span>
        <span className="ml-auto flex items-center gap-4">
          <button onClick={focus} className="h-[34px] rounded border border-[#0284D6] px-3.5 text-sm font-medium leading-5 text-[#0284D6] transition hover:bg-[#EBFEFF] active:scale-95">Rate</button>
          <button aria-label={open ? "Collapse comments" : "Expand comments"} onClick={() => setOpen((o) => !o)} className="text-[#334155] transition hover:text-[#01A3FE]">
            {open ? <ChevUp size={18} /> : <ChevDown size={18} />}
          </button>
        </span>
      </div>
      <div className="flex flex-col gap-3 px-5 pb-3 pt-1">
        {open && (
          <div className="flex items-center gap-2 rounded-lg bg-[#EBFEFF] px-3 py-2.5 text-xs font-bold leading-[18px] text-[#0F172A]">
            <span className="flex -space-x-1.5">
              {[["#FB923C", "P"], ["#34D399", "R"], ["#A78BFA", "N"]].map(([c, ch]) => (
                <span key={ch} className="grid h-[22px] w-[22px] place-items-center rounded-full border-2 border-white text-[10px] font-bold text-white" style={{ background: c }}>{ch}</span>
              ))}
            </span>
            Saved by Priya, Rahul and Neha
          </div>
        )}
        {shown.map((c) => <Bubble key={c.id} c={c} onReply={focus} />)}
        {!open && <button onClick={() => setOpen(true)} className="w-fit text-xs font-bold leading-[18px] text-[#0284D6] hover:underline">View more</button>}
        {open && list[0].replies && <button className="ml-14 w-fit text-xs font-bold leading-[18px] text-[#0284D6] hover:underline">View 2 more replies</button>}
      </div>
      <Composer
        rating={rating}
        onRate={setRating}
        inputRef={ref}
        onSend={(t) => setList((l) => [...l, { id: `n${l.length}`, who: "You", initial: "N", color: "#01A3FE", role: "Member", ago: "now", likes: 0, text: t }])}
      />
    </div>
  );
}

/** Wishlist 1.6 / 1.7 — compact comments block for Split cards and the map popup. */
export function CompactComments({ lines = 2, map }: { lines?: 1 | 2; map?: boolean }) {
  const [rating, setRating] = useState(0);
  const q = map
    ? [{ who: "Karan", initial: "K", color: "#10B981", text: "Can we ask about parking?", ago: "5m" }]
    : quickComments.slice(0, lines);
  return (
    <div className="flex flex-col gap-2.5">
      <div className="flex items-center gap-2 text-xs leading-4">
        <span className="flex items-center gap-1 rounded-full border border-[#FCD34D] bg-[#FFFBEB] px-2.5 py-1 text-[11px] font-bold text-[#B45309]">
          <StarIcon size={11} filled /> 4.0 <span className="text-[10px]">group rating</span>
        </span>
        <span className="font-bold text-[#0F172A]">3 comments</span>
        <button className="ml-auto h-7 rounded-md border border-[#01A3FE] px-4 text-xs font-medium text-[#0284D6] hover:bg-[#EBFEFF]">Rate</button>
      </div>
      {q.map((c) => (
        <div key={c.who} className="flex items-center gap-2 text-xs leading-4">
          <Letter c={c.color} ch={c.initial} size={20} />
          <span className="font-bold text-[#0F172A]">{c.who}</span>
          <span className="truncate text-[#475569]">{c.text}</span>
          <span className="ml-auto shrink-0 text-[#94A3B8]">{c.ago}</span>
        </div>
      ))}
      {!map && <button className="w-fit text-xs font-medium leading-4 text-[#0284D6] hover:underline">View all 3 comments</button>}
      {!map && (
        <div className="flex items-center gap-2">
          <Letter c="#0A9BEF" ch="N" size={22} />
          <label className="flex h-8 flex-1 items-center gap-2 rounded-full bg-[#F1F5F9] pl-3 pr-2.5">
            <input placeholder="Write a comment…" className="min-w-0 flex-1 bg-transparent text-[11px] outline-none placeholder:text-[#94A3B8]" />
            <span className="flex gap-px" onMouseLeave={() => undefined}>
              {[1, 2, 3, 4, 5].map((i) => (
                <button key={i} aria-label={`${i} star`} onClick={() => setRating(i === rating ? 0 : i)}><StarIcon size={11} filled={rating >= i} /></button>
              ))}
            </span>
          </label>
        </div>
      )}
    </div>
  );
}
