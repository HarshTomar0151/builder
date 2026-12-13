"use client";

import { Suspense, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { AccountShell, cardCls, ghostBtn, solidBtn } from "@/components/account/AccountShell";
import { IAlert, ICheck, IChevLeft } from "@/components/account/AccIcons";
import { account } from "@/lib/account-data";

export default function DeletePage() {
  return (
    <Suspense>
      <Delete />
    </Suspense>
  );
}

function Delete() {
  const q = useSearchParams();
  const [done, setDone] = useState(q.get("done") === "1");
  const [reason, setReason] = useState("");
  const [confirm, setConfirm] = useState(q.get("typed") === "1" ? "DELETE" : "");
  const ok = confirm === "DELETE";

  return (
    <AccountShell active="account" minH={545}>
      <div className="mb-6 flex flex-col gap-1">
        <Link href="/account-settings" className="flex items-center gap-1 text-xs font-medium leading-5 text-[#0284D6]"><IChevLeft size={14} /> Back to account settings</Link>
        <h1 className="text-xl font-bold leading-7 text-[#0F172A]">{done ? "Request received" : "Request Account Deletion"}</h1>
        <p className="text-sm leading-5 text-[#475569]">{done ? "We have started processing your request." : "We are sorry to see you go."}</p>
      </div>

      {done ? (
        <section className={`${cardCls} p-[24.8px]`}>
          <div className="flex min-h-[46px] items-center gap-3 rounded-lg bg-[#E8FBEF] px-4 py-3 text-xs leading-4 text-[#16A34A]">
            <ICheck size={14} /> We will permanently delete your account and all personal data within 30 days. A confirmation email was sent to {account.email}.
          </div>
          <div className="mt-6 flex justify-end gap-3">
            <button onClick={() => setDone(false)} className={`${ghostBtn} h-11 px-5`}>Cancel request</button>
            <Link href="/account-settings" className={`${solidBtn} h-11 px-7`}>Done</Link>
          </div>
        </section>
      ) : (
        <section className={`${cardCls} p-[24.8px]`}>
          <div className="flex h-[46px] items-center gap-3 rounded-lg bg-[#FEE2E2] px-4 text-xs text-[#DC2626]"><IAlert size={15} /> Your account and all personal data will be permanently deleted and cannot be recovered.</div>
          <div className="mt-6 flex flex-col gap-1.5">
            <label className="text-xs font-bold leading-[18px] text-[#0F172A]">Reason (Optional)</label>
            <textarea value={reason} maxLength={300} onChange={(e) => setReason(e.target.value)} placeholder="Help us improve — tell us why you are leaving." className="h-[120px] w-full resize-none rounded-lg border border-[#E2E8F0] p-4 text-sm outline-none placeholder:text-[#0F172A] focus:border-[#01A3FE]" />
            <span className="text-xs leading-[18px] text-[#475569]">{reason.length}/300</span>
          </div>
          <div className="mt-4 flex flex-col gap-1.5">
            <label className="text-xs font-bold leading-[18px] text-[#0F172A]">Type DELETE to confirm</label>
            <input value={confirm} onChange={(e) => setConfirm(e.target.value)} className={`h-[50px] w-full rounded-xl border px-4 text-sm outline-none ${ok ? "border-[#EF4444]" : "border-[#E2E8F0] focus:border-[#01A3FE]"}`} />
          </div>
          <div className="mt-4 flex justify-end gap-3">
            <Link href="/account-settings" className={`${ghostBtn} h-11 px-6`}>Cancel</Link>
            <button disabled={!ok} onClick={() => setDone(true)} className="inline-flex h-11 items-center rounded-full bg-[#DC2626] px-7 text-sm font-medium text-white transition hover:bg-[#B91C1C] disabled:cursor-not-allowed disabled:opacity-40">Delete</button>
          </div>
        </section>
      )}
    </AccountShell>
  );
}
