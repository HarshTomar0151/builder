"use client";

import { Suspense, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { AccountShell, cardCls } from "@/components/account/AccountShell";
import { MI, MK } from "@/components/account/MatchIcon";
import { account } from "@/lib/account-data";

export default function DeletePage() {
  return (
    <Suspense>
      <Delete />
    </Suspense>
  );
}

/** Figma buttons here: Hug × 44, radius 99, padding 0/22, Booking/Button 14/20 500. */
const btn = "inline-flex h-11 items-center justify-center gap-2 rounded-full px-[22px] text-sm font-medium leading-5 transition active:scale-[.98]";

function Delete() {
  const q = useSearchParams();
  const [done, setDone] = useState(q.get("done") === "1");
  const [reason, setReason] = useState("");
  const [confirm, setConfirm] = useState(q.get("typed") === "1" ? "DELETE" : "");
  const ok = confirm === "DELETE";

  return (
    <AccountShell active="account" minH={545}>
      <div className="mb-5 flex flex-col">
        <Link href="/account-settings" className="flex w-fit items-center text-sm font-medium leading-5 text-[#0284D6]"><MI n="chevleft18.svg" s={18} className="mr-1" /> Back to account settings</Link>
        <h1 className="text-xl font-bold leading-7 text-[#0F172A]">{done ? "Request received" : "Request Account Deletion"}</h1>
        <p className="text-sm leading-5 text-[#475569]">{done ? "We have started processing your request." : "We are sorry to see you go."}</p>
      </div>

      {done ? (
        <section className={`${cardCls} flex flex-col gap-5 p-6`}>
          {/* Figma "Note": Fill × 64, radius 12, padding 14, gap 10, bg/success-soft */}
          <div className="flex items-start gap-2.5 rounded-xl bg-[#DCFCE7] p-[14px] text-xs leading-[18px] text-[#16A34A]">
            <MI n="check18.svg" s={18} className="" />
            <span>We will permanently delete your account and all personal data within 30 days. A confirmation email was sent to {account.email}.</span>
          </div>
          <div className="flex justify-end gap-3">
            <button onClick={() => setDone(false)} className={`${btn} border border-[#E2E8F0] bg-white text-[#0F172A] hover:bg-[#F8FAFC]`}>Cancel request</button>
            <Link href="/account-settings" className={`${btn} bg-[#01A3FE] text-white hover:bg-[#0284D6]`}>Done</Link>
          </div>
        </section>
      ) : (
        <section className={`${cardCls} flex flex-col gap-5 p-6`}>
          {/* Figma "Note": Fill × 46, radius 12, padding 14, gap 10, bg/danger-soft, Booking/Small text/danger */}
          <div className="flex items-center gap-2.5 rounded-xl bg-[#FEE2E2] p-[14px] text-xs leading-[18px] text-[#DC2626]">
            <MK src="/figma/account/info.svg" s={18} color="#DC2626" />
            Your account and all personal data will be permanently deleted and cannot be recovered.
          </div>
          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-bold leading-[18px] text-[#475569]">Reason (Optional)</label>
            <textarea
              value={reason}
              maxLength={300}
              onChange={(e) => setReason(e.target.value)}
              placeholder="Help us improve — tell us why you are leaving."
              className="h-[120px] w-full resize-none rounded-lg border-[.8px] border-[#E7E7E7] bg-white px-4 py-[14px] text-sm leading-5 text-[#0F172A] outline-none placeholder:text-[#475569] focus:border-[#01A3FE]"
            />
            <span className="text-xs leading-[18px] text-[#475569]">{reason.length}/300</span>
          </div>
          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-bold leading-[18px] text-[#475569]">Type DELETE to confirm</label>
            {/* Figma "Input": Fill × 50, radius 12, border 1px text/danger, padding 0/16 */}
            <input value={confirm} onChange={(e) => setConfirm(e.target.value)} className={`h-[50px] w-full rounded-xl border bg-white px-4 text-sm font-medium leading-5 text-[#0F172A] outline-none ${ok ? "border-[#DC2626]" : "border-[#E2E8F0] focus:border-[#01A3FE]"}`} />
          </div>
          <div className="flex justify-end gap-3">
            <Link href="/account-settings" className={`${btn} border border-[#E2E8F0] bg-white text-[#0F172A] hover:bg-[#F8FAFC]`}>Cancel</Link>
            <button disabled={!ok} onClick={() => setDone(true)} className={`${btn} bg-[#DC2626] text-white hover:bg-[#B91C1C] disabled:cursor-not-allowed disabled:opacity-40`}>Delete</button>
          </div>
        </section>
      )}
    </AccountShell>
  );
}
