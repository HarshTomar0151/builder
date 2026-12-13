"use client";

import Link from "next/link";
import { AccountShell, cardCls, PageTitle } from "@/components/account/AccountShell";
import { ITrash } from "@/components/account/AccIcons";

export default function AccountSettingsPage() {
  return (
    <AccountShell active="account" minH={542}>
      <PageTitle title="Account Settings" sub="Manage your data and your account." />
      <section className={`${cardCls} p-[24.8px]`}>
        <h2 className="text-base font-bold leading-6 text-[#0F172A]">Data Management</h2>
        <div className="mt-4 flex h-[56px] items-center gap-4 rounded-lg border-[.8px] border-[#E7E7E7] bg-[#F8FAFC] px-4">
          <ITrash size={16} className="text-[#EF4444]" />
          <div className="flex flex-1 flex-col">
            <span className="text-xs font-medium leading-[18px] text-[#0F172A]">Request Account Deletion</span>
            <span className="text-[11px] leading-4 text-[#475569]">Permanently delete your account and all data</span>
          </div>
          <Link href="/account-settings/delete" className="inline-flex h-9 items-center rounded-full border border-[#EF4444] bg-white px-5 text-xs font-medium text-[#DC2626] transition hover:bg-[#FEF2F2] active:scale-[.98]">Request deletion</Link>
        </div>
      </section>
    </AccountShell>
  );
}
