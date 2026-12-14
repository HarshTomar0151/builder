"use client";

import Link from "next/link";
import { AccountShell, cardCls, PageTitle } from "@/components/account/AccountShell";
import { MK } from "@/components/account/MatchIcon";

export default function AccountSettingsPage() {
  return (
    <AccountShell active="account" minH={542}>
      <PageTitle title="Account Settings" sub="Manage your data and your account." />
      <section className={`${cardCls} p-6`}>
        <h2 className="text-base font-bold leading-6 text-[#0F172A]">Data Management</h2>
        {/* Figma "Row Request Data Deletion": Fill × 81.6, radius/card, stroke/card, padding 18, gap 14 */}
        <div className="mt-4 flex items-center gap-[14px] rounded-lg border-[.8px] border-[#E7E7E7] bg-[#F8FAFC] p-[18px]">
          <MK src="/figma/matches/trash18.svg" s={18} color="#DC2626" className="mx-1" />
          <div className="flex flex-1 flex-col">
            <span className="text-sm font-medium leading-5 text-[#0F172A]">Request Account Deletion</span>
            <span className="text-xs leading-[18px] text-[#475569]">Permanently delete your account and all data</span>
          </div>
          {/* Figma "Button Request deletion": Hug × 44, radius 99, border 1px text/danger, padding 0/22, gap 8 */}
          <Link href="/account-settings/delete" className="inline-flex h-11 items-center justify-center gap-2 rounded-full border border-[#DC2626] bg-white px-[22px] text-sm font-medium leading-5 text-[#DC2626] transition hover:bg-[#FEF2F2] active:scale-[.98]">Request deletion</Link>
        </div>
      </section>
    </AccountShell>
  );
}
