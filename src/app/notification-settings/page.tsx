"use client";

import { Suspense, useState } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { AccountShell, cardCls, PageTitle, solidBtn } from "@/components/account/AccountShell";
import { IPencil, IPhone, ISearch, ITrash } from "@/components/account/AccIcons";
import { FBell, FInfo, FMessage } from "@/components/account/FigmaIcons";
import { Toggle } from "@/components/ui/Toggle";
import { savedAlerts } from "@/lib/account-data";

export default function NotificationSettingsPage() {
  return (
    <Suspense>
      <Settings />
    </Suspense>
  );
}

function Radio({ on }: { on: boolean }) {
  return (
    <span className={`grid h-5 w-5 shrink-0 place-items-center rounded-full border-2 ${on ? "border-[#01A3FE]" : "border-[#CBD5E1]"}`}>
      {on && <span className="h-2.5 w-2.5 rounded-full bg-[#01A3FE]" />}
    </span>
  );
}

function Settings() {
  const q = useSearchParams();
  const [alerts, setAlerts] = useState(q.get("empty") === "1" ? [] : savedAlerts);
  const [email, setEmail] = useState(true);
  const [app, setApp] = useState(true);
  const [mode, setMode] = useState<"daily" | "every">("daily");

  return (
    <AccountShell active="settings" minH={983}>
      <PageTitle title="Notification Settings" sub="Choose how you want to receive notifications that matter to you." />

      <section className={`${cardCls} flex flex-col gap-4 p-6`}>
        <div className="flex h-7 items-center justify-between">
          <h2 className="text-xl font-bold leading-7 text-[#0F172A]">Your saved alerts</h2>
          <span className="text-xs leading-[18px] text-[#475569]">{alerts.length} alerts</span>
        </div>
        {alerts.length === 0 ? (
          <div className="flex flex-col items-center gap-2 rounded-2xl bg-[#F8FAFC] p-7 text-center">
            <span className="grid h-14 w-14 place-items-center rounded-full bg-white text-[#01A3FE]"><FBell size={22} /></span>
            <div className="text-sm font-medium leading-5 text-[#0F172A]">You don&apos;t have any alerts yet</div>
            <p className="text-xs leading-[18px] text-[#475569]">Run a search on Explore and tap “Create Alert” to get notified about new matches.</p>
            <Link href="/explore" className={`${solidBtn} h-11 px-[22px]`}><ISearch size={16} /> Explore listings</Link>
          </div>
        ) : (
          <div className="flex flex-col gap-4">
            {alerts.map((a) => (
              <div key={a.id} className="flex h-[77.6px] items-center gap-[14px] rounded-lg border-[.8px] border-[#E7E7E7] p-4">
                <FBell size={20} className="text-[#01A3FE]" />
                <div className="flex flex-1 flex-col">
                  <span className="text-sm font-medium leading-5 text-[#0F172A]">{a.title}</span>
                  <span className="text-xs leading-[18px] text-[#475569]">{a.sub}</span>
                </div>
                <button aria-label="Edit alert" className="text-[#475569] hover:text-[#0F172A]"><IPencil size={15} /></button>
                <button aria-label="Delete alert" onClick={() => setAlerts((s) => s.filter((x) => x.id !== a.id))} className="text-[#EF4444]"><ITrash size={15} /></button>
              </div>
            ))}
          </div>
        )}
      </section>

      <section className={`${cardCls} mt-6 flex flex-col gap-4 p-6`}>
        <h2 className="text-xl font-bold leading-7 text-[#0F172A]">Channel preferences</h2>
        <div className="flex flex-col gap-3">
          {([["Email Notifications", "Receive notifications via email", email, setEmail, <FMessage key="c" size={20} />], ["App Notifications", "Receive instant alerts on your phone via app notifications", app, setApp, <IPhone key="p" size={20} />]] as const).map(([t, d, v, set, icon]) => (
            <div key={t} className="flex h-[77.6px] items-center gap-[14px] rounded-lg border-[.8px] border-[#E7E7E7] p-4">
              <span className="grid w-10 place-items-center text-[#01A3FE]">{icon}</span>
              <div className="flex flex-1 flex-col">
                <span className="text-sm font-medium leading-5 text-[#0F172A]">{t}</span>
                <span className="text-xs leading-[18px] text-[#475569]">{d}</span>
              </div>
              <Toggle checked={v} onChange={set} label={t} />
            </div>
          ))}
        </div>
      </section>

      <section className={`${cardCls} mt-6 flex flex-col gap-4 p-6`}>
        <h2 className="text-xl font-bold leading-7 text-[#0F172A]">Delivery mode &amp; frequency</h2>
        <div className="flex flex-col gap-3">
          <button onClick={() => setMode("daily")} className={`flex h-[81px] items-center gap-[14px] rounded-lg border p-4 text-left ${mode === "daily" ? "border-[#01A3FE] bg-[#EBFEFF]" : "border-[#E7E7E7]"}`}>
            <Radio on={mode === "daily"} />
            <span className="flex flex-col gap-0.5">
              <span className="flex items-center gap-2 text-sm font-medium leading-5 text-[#0F172A]">Daily digest <span className="rounded-full bg-[#DCFCE7] px-[10px] py-1 text-xs font-bold leading-[18px] text-[#16A34A]">Recommended</span></span>
              <span className="text-xs leading-[18px] text-[#475569]">One email a day with all of the day&apos;s new matches.</span>
            </span>
          </button>
          <div className="flex h-[74.6px] cursor-default items-center gap-[14px] rounded-lg border-[.8px] border-[#E7E7E7] p-4">
            <Radio on={false} />
            <span className="flex flex-col gap-0.5">
              <span className="flex items-center gap-2 text-sm font-medium leading-5 text-[#0F172A]">Message every time <span className="rounded-full bg-[#FFEDD5] px-[10px] py-1 text-xs font-bold leading-[18px] text-[#EA580C]">Coming soon</span></span>
              <span className="text-xs leading-[18px] text-[#475569]">A separate email each time a new property matches.</span>
            </span>
          </div>
          <div className="flex h-[46px] items-center gap-2.5 rounded-xl bg-[#F8FAFC] p-[14px] text-xs leading-[18px] text-[#475569]"><FInfo size={16} /> You can still receive important account and security alerts even if you turn off promotional notifications.</div>
        </div>
      </section>
    </AccountShell>
  );
}
