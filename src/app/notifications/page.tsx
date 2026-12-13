"use client";

import { Suspense, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { AccountShell, cardCls, PageTitle } from "@/components/account/AccountShell";
import { ICheck } from "@/components/account/AccIcons";
import { MI } from "@/components/account/MatchIcon";
import { sysNotifications, type SysNotification } from "@/lib/account-data";

export default function NotificationsPage() {
  return (
    <Suspense>
      <Inbox />
    </Suspense>
  );
}


function Row({ n, onRead, onDelete }: { n: SysNotification; onRead: () => void; onDelete: () => void }) {
  const icon = n.icon === "check" ? "n-check44.svg" : n.icon === "clock" ? "n-clock44.svg" : "n-edit44.svg";
  return (
    <div className={`flex gap-[14px] rounded-lg border-[.8px] border-[#E7E7E7] p-[18px] ${n.unread ? "bg-[#EBFEFF]" : "bg-white"}`}>
      <MI n={icon} s={44} />
      <div className="flex flex-1 flex-col gap-1.5">
        <div className="flex items-center justify-between">
          <span className="flex items-center gap-2 text-sm font-medium leading-5 text-[#0F172A]">
            {n.unread && <span className="h-2 w-2 rounded-full bg-[#01A3FE]" />} {n.title}
          </span>
          <span className="text-xs leading-[18px] text-[#475569]">{n.time}</span>
        </div>
        <p className="text-sm leading-5 text-[#475569]">{n.body}</p>
        <div className="flex gap-5 text-xs font-bold leading-[18px]">
          {n.actions.map(([l, red]) =>
            l === "Mark as Read" ? (
              <button key={l} onClick={onRead} className="text-[#475569] hover:underline">{l}</button>
            ) : l === "Delete" ? (
              <button key={l} onClick={onDelete} className="text-[#DC2626] hover:underline">{l}</button>
            ) : (
              <Link key={l} href={n.id === "4" ? "/notifications/details" : "/notifications/details"} className={red ? "text-[#DC2626]" : "text-[#0284D6] hover:underline"}>{l}</Link>
            ),
          )}
        </div>
      </div>
    </div>
  );
}

function Inbox() {
  const q = useSearchParams();
  const [items, setItems] = useState<SysNotification[]>(q.get("empty") === "1" ? [] : sysNotifications);
  const [tab, setTab] = useState<"All" | "System" | "WeSearch" | "Unread">("All");
  const shown = items.filter((n) => (tab === "All" ? true : tab === "Unread" ? n.unread : tab === "System" ? n.kind !== "WeSearch" : n.kind === "WeSearch"));
  const groups = (["TODAY", "YESTERDAY", "EARLIER"] as const).filter((g) => shown.some((n) => n.group === g));

  return (
    <AccountShell active="notifications" minH={900} unread={q.get("empty") === "1" ? 0 : undefined}>
      <PageTitle title="Notifications" sub="Everything in one place: system updates, WeSearch activity and your account." />
      <section className={`${cardCls} flex flex-col gap-[14px] p-6`}>
        <div className="flex h-12 items-center justify-between">
          <div className="inline-flex h-12 items-center gap-1 rounded-full bg-[#F1F5F9] p-1">
            {(["All", "System", "WeSearch", "Unread"] as const).map((t) => (
              <button key={t} onClick={() => setTab(t)} className={`h-10 rounded-full px-5 text-sm font-medium leading-5 transition ${tab === t ? "bg-white text-[#0F172A] shadow-[0_4px_16px_rgba(15,23,41,.06)]" : "text-[#475569] hover:text-[#0F172A]"}`}>{t}</button>
            ))}
          </div>
          <button onClick={() => setItems((s) => s.map((n) => ({ ...n, unread: false })))} className="flex items-center gap-2 text-sm font-medium leading-5 text-[#0284D6] hover:underline"><ICheck size={16} /> Mark all as read</button>
        </div>

        {shown.length === 0 ? (
          <div className="flex flex-col items-center gap-2.5 px-6 py-10 text-center">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/figma/account/bell-empty.svg" alt="" width={72} height={72} />
            <div className="text-xl font-bold leading-7 text-[#0F172A]">You are all caught up</div>
            <p className="text-sm leading-5 text-[#475569]">Updates about your listings, drafts and account will show up here.</p>
          </div>
        ) : (
          groups.map((g) => (
            <div key={g} className="flex flex-col gap-[14px]">
              <div className="text-xs font-bold leading-[18px] text-[#475569]">{g}</div>
              <div className="flex flex-col gap-[14px]">
                {shown.filter((n) => n.group === g).map((n) => (
                  <Row key={n.id} n={n} onRead={() => setItems((s) => s.map((x) => (x.id === n.id ? { ...x, unread: false } : x)))} onDelete={() => setItems((s) => s.filter((x) => x.id !== n.id))} />
                ))}
              </div>
            </div>
          ))
        )}
      </section>
    </AccountShell>
  );
}
