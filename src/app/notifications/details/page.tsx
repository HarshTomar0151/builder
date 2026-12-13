"use client";

import Link from "next/link";
import { AccountShell, cardCls, ghostBtn, solidBtn } from "@/components/account/AccountShell";
import { IChevLeft } from "@/components/account/AccIcons";
import { MI } from "@/components/account/MatchIcon";

export default function NotificationDetails() {
  return (
    <AccountShell active="notifications" minH={542}>
      <div className="mb-6 flex flex-col gap-1.5">
        <Link href="/notifications" className="flex items-center gap-1 text-sm font-medium leading-5 text-[#0284D6]"><IChevLeft size={14} /> Back to inbox</Link>
        <h1 className="text-xl font-bold leading-7 text-[#0F172A]">Notification Details</h1>
      </div>
      <section className={`${cardCls} flex flex-col gap-5 p-[28.8px]`}>
        <div className="flex items-center gap-4">
          <MI n="n-check64.svg" s={64} />
          <div className="flex flex-col gap-1">
            <div className="text-xl font-bold leading-7 text-[#0F172A]">Listing Approved!</div>
            <div className="text-xs leading-[18px] text-[#475569]">Today at 9:35 AM</div>
          </div>
        </div>
        <p className="text-sm leading-5 text-[#475569]">Great news! Your property “123 Palm Street, Neve Tzedek” is now live and visible to buyers.</p>
        <div className="flex h-[119.6px] items-center gap-4 rounded-lg border-[.8px] border-[#E7E7E7] p-[14px]">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/figma/matches/photo-mini.png" alt="" width={120} height={90} className="h-[90px] w-[120px] rounded-xl object-cover" />
          <div className="flex flex-1 flex-col gap-1">
            <div className="text-sm font-medium leading-5 text-[#0F172A]">123, Palm Street, Neve Tzedek, Tel Aviv, Israel</div>
            <div className="text-xs leading-[18px] text-[#475569]">3 Rooms, 2 Baths, 324 Sqm</div>
          </div>
          <span className="rounded-full bg-[#DCFCE7] px-2.5 py-1 text-xs font-bold leading-[18px] text-[#16A34A]">Live</span>
        </div>
        <div className="flex h-12 items-center gap-2.5 rounded-xl bg-[#EBFEFF] p-[14px] text-sm font-medium leading-5 text-[#0284D6]"><MI n="info18.svg" s={18} /> Your listing is active and can be found in search results.</div>
        <div className="flex gap-3">
          <Link href="/notifications" className={`${ghostBtn} h-11 !border-[#E2E8F0] px-[22px]`}><MI n="chevleft18.svg" s={18} /> Back to inbox</Link>
          <Link href="/property" className={`${solidBtn} h-11 px-[22px]`}><MI n="external18.svg" s={18} /> View Listing</Link>
        </div>
      </section>
    </AccountShell>
  );
}
