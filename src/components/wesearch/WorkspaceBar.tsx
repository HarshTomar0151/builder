"use client";
/* eslint-disable @next/next/no-img-element */
import { Fi } from "../ui/Fi";
import { members } from "@/lib/wesearch-data";
import { PlusIcon } from "./WeIcons";

/** Avatar with a coloured letter or photo + presence dot. */
export function Avatar({ m, size = 36, ring = true, dot = true }: { m: { name: string; color: string; photo?: string; online?: boolean }; size?: number; ring?: boolean; dot?: boolean }) {
  return (
    <span className="relative inline-block shrink-0" style={{ width: size, height: size }}>
      {m.photo ? (
        <img src={m.photo} alt={m.name} className={`h-full w-full rounded-full object-cover ${ring ? "ring-2 ring-white/90" : ""}`} />
      ) : (
        <span className={`grid h-full w-full place-items-center rounded-full font-bold text-white ${ring ? "ring-2 ring-white/90" : ""}`} style={{ background: m.color, fontSize: size * 0.4 }}>
          {m.name[0]}
        </span>
      )}
      {dot && <span className={`absolute -bottom-px -right-px h-3 w-3 rounded-full border-2 border-[#0A4D8C] ${m.online ? "bg-[#34D399]" : "bg-[#94A3B8]"}`} />}
    </span>
  );
}

/**
 * Wishlist 1.1 — workspace bar under the hero: 69px high, navy → blue gradient.
 * burger (opens the lists drawer) · cover · "Dream Home" · presence pill · avatars · Invite User.
 */
export function WorkspaceBar({ onBurger, onInvite, drawerOpen }: { onBurger: () => void; onInvite: () => void; drawerOpen: boolean }) {
  const shown = [
    { name: "Priya", color: "#FB923C", photo: "/figma/2ce73d5458f817f3.png", online: true },
    { name: "Karan", color: "#10B981", photo: "/figma/ad67d24ad849f7c3.png", online: true },
    { ...members[2], photo: undefined },
    { ...members[3], photo: undefined },
  ];
  return (
    <div className="relative h-[69px] w-full border-b border-white/10" style={{ background: "linear-gradient(90deg,#0B1840 0%,#0B2F63 50%,#0A6FB8 100%)" }}>
      <div className="mx-auto flex h-full max-w-[1100px] items-center justify-between px-6 text-white lg:px-0">
        <div className="flex items-center gap-3.5">
          <button
            aria-label="Open my lists"
            aria-expanded={drawerOpen}
            onClick={onBurger}
            className={`grid h-10 w-10 place-items-center rounded-[10px] border transition hover:bg-white/20 active:scale-95 ${drawerOpen ? "border-white/50 bg-white/25" : "border-white/20 bg-white/10"}`}
          >
            <Fi name="listWhite" size={20} />
          </button>
          <img src="/figma/ad67d24ad849f7c3.png" alt="" className="h-12 w-12 rounded-[10px] border-2 border-white object-cover" />
          <div>
            <div className="text-xl font-bold leading-7 text-white">Dream Home</div>
            <div className="text-xs leading-none text-[#B9CBEA]">15 listings · 4 members</div>
          </div>
        </div>
        <div className="flex items-center gap-3.5">
          <span className="flex h-[29px] items-center gap-1.5 rounded-full border border-white/[.28] bg-white/[.12] py-1.5 pl-2.5 pr-3 text-xs font-bold leading-none">
            <span className="h-2 w-2 rounded-full bg-[#34D399] shadow-[0_0_6px_1px_rgba(52,211,153,.8)]" />2 online · 2 offline
          </span>
          <div className="flex items-center -space-x-1.5">
            {shown.map((m, i) => (
              <Avatar key={i} m={m} size={40} />
            ))}
          </div>
          <button onClick={onInvite} className="flex h-[42px] items-center gap-2 rounded-[10px] border border-white/35 bg-[#01A3FE] px-4 text-sm font-medium leading-5 shadow-[0_4px_12px_rgba(1,163,254,.45)] transition hover:bg-[#0291E3] active:scale-95">
            <PlusIcon size={16} /> Invite User
          </button>
        </div>
      </div>
    </div>
  );
}
