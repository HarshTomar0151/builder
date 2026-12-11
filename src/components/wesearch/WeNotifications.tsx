"use client";
/* eslint-disable @next/next/no-img-element */
import { useRef, useState } from "react";
import { weNotifications } from "@/lib/wesearch-data";
import { useClickOutside } from "../ui/useClickOutside";

/** Wishlist 2.4 — "WeSearch notifications" dropdown, hangs under the WeSearch nav pill. 300 wide. */
export function WeNotifications({ onClose }: { onClose: () => void }) {
  const [items, setItems] = useState(weNotifications);
  const ref = useRef<HTMLDivElement>(null);
  useClickOutside(ref, onClose, true);
  const unread = items.filter((i) => i.unread).length;
  return (
    <div ref={ref} className="absolute left-[90px] top-full z-50 mt-2 w-[480px] overflow-hidden rounded-lg border-[.8px] border-[#E7E7E7] bg-white text-[#0F172A] shadow-[0_2px_8px_rgba(0,0,0,.15)]">
      <div className="flex h-14 items-center justify-between px-4">
        <div className="flex items-center gap-2 text-sm font-medium leading-5">
          WeSearch notifications
          {unread > 0 && <span className="rounded-[10px] bg-[#EBFEFF] px-2 py-px text-xs font-bold leading-[18px] text-[#0284D6]">{unread} new</span>}
        </div>
        <button onClick={() => setItems(items.map((i) => ({ ...i, unread: false })))} className="text-xs font-normal leading-[18px] text-[#0284D6] hover:underline">
          Mark all as read
        </button>
      </div>
      <ul>
        {items.map((n) => (
          <li key={n.id} onClick={() => { if (n.id === "n1") { window.dispatchEvent(new Event("we-open-listing")); onClose(); } }} className={`relative flex cursor-pointer gap-3 border-t-[.8px] border-[#E7E7E7] px-4 py-4 ${n.unread ? "bg-[#EBFEFF]" : "bg-white"}`}>
            <img src={n.photo} alt="" className="h-10 w-10 shrink-0 rounded-full object-cover" />
            <div className="min-w-0 flex-1 text-sm leading-5">
              <div className="font-medium text-[#0F172A]">{n.title}</div>
              <div className="text-[#475569]">{n.body}</div>
              <div className="mt-0.5 text-xs leading-[18px] text-[#94A3B8]">{n.time}</div>
            </div>
            {n.unread && <span className="absolute right-4 top-1/2 h-2.5 w-2.5 -translate-y-1/2 rounded-full bg-[#01A3FE]" />}
          </li>
        ))}
      </ul>
      <button className="block h-12 w-full border-t-[.8px] border-[#E7E7E7] text-center text-sm font-medium leading-5 text-[#0284D6] hover:bg-[#F8FAFC]">See all WeSearch notifications</button>
    </div>
  );
}
