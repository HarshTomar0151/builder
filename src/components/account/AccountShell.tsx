"use client";

import Link from "next/link";
import { useSyncExternalStore } from "react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { account } from "@/lib/account-data";
import { FBell, FBuilding, FEye, FKey, FLock, FMessage, FPlus } from "./FigmaIcons";

/** Shared look of every Profile & Account screen (Figma "04 · Profile"): 1440 frame, 1100 column, body starts 24px under the 176px hero. */
export type NavKey = "notifications" | "help" | "account" | "myads" | "profile" | "settings" | null;

/** Figma radius/card + stroke/card (0.8px #E7E7E7) */
export const cardCls = "rounded-lg border-[.8px] border-[#E7E7E7] bg-white";
export const ghostBtn = "inline-flex items-center justify-center gap-2 rounded-full border border-[#CBD5E1] bg-white text-sm font-medium text-[#0F172A] transition hover:bg-[#F8FAFC] active:scale-[.98]";
export const solidBtn = "inline-flex items-center justify-center gap-2 rounded-full bg-[#01A3FE] text-sm font-medium text-white transition hover:bg-[#0284D6] active:scale-[.98]";

/** Photo chosen with "Upload New Photo": kept for the session so every Account screen shows it. */
let photo: string | null = null;
const subs = new Set<() => void>();
export function setProfilePhoto(url: string | null) {
  if (photo && photo !== url) URL.revokeObjectURL(photo);
  photo = url;
  subs.forEach((f) => f());
}
const subscribe = (cb: () => void) => { subs.add(cb); return () => { subs.delete(cb); }; };

export function Avatar({ size = 56, className = "" }: { size?: number; className?: string }) {
  const src = useSyncExternalStore(subscribe, () => photo, () => null);
  // eslint-disable-next-line @next/next/no-img-element
  return <img src={src ?? "/figma/account/avatar.svg"} alt="" width={size} height={size} className={`shrink-0 rounded-full object-cover ${className}`} style={{ width: size, height: size }} />;
}

export function RoleBadge({ role = "Agent" }: { role?: "Agent" | "Owner" }) {
  return <span className="rounded-full bg-[#EBFEFF] px-2 py-[2px] text-xs font-bold leading-[18px] text-[#01A3FE]">{role}</span>;
}

/** Figma "Nav …" row: Fill × 46, radius 12, padding 0/14, gap 12, Booking/Button 14/20 weight 500. */
function NavRow({ href, icon, label, active, chip, soon, dashed }: { href?: string; icon: React.ReactNode; label: string; active?: boolean; chip?: number; soon?: boolean; dashed?: boolean }) {
  const cls = `flex h-[46px] w-full items-center gap-3 rounded-xl px-[14px] text-sm font-medium leading-5 transition ${
    soon ? "cursor-default text-[#475569]" : active ? "bg-[#EBFEFF] text-[#0284D6]" : dashed ? "text-[#0F172A] hover:bg-[#F8FAFC]" : "text-[#475569] hover:bg-[#F8FAFC]"
  } ${dashed ? "border border-dashed border-[#CBD5E1]" : ""}`;
  const inner = (
    <>
      <span className={active && !soon ? "text-[#01A3FE]" : ""}>{icon}</span>
      <span className={`flex-1 text-left ${soon ? "opacity-45" : ""}`}>{label}</span>
      {!!chip && <span className="grid h-6 min-w-6 place-items-center rounded-full bg-[#01A3FE] px-1.5 text-xs font-bold leading-none text-white">{chip}</span>}
      {soon && <span className="rounded-full bg-[#FFEDD5] px-[10px] py-1 text-xs font-bold leading-[18px] text-[#EA580C]">Coming soon</span>}
    </>
  );
  if (soon || !href) return <div className={cls}>{inner}</div>;
  return <Link href={href} className={cls}>{inner}</Link>;
}

const divider = <div className="h-px bg-[#E2E8F0]" />;

/** Figma "Account sidebar": 340 × 542.6, padding 20, gap 6, radius/card, stroke/card. */
export function AccountSidebar({ active, role = "Agent", unread = account.unreadSystem }: { active: NavKey; role?: "Agent" | "Owner"; unread?: number }) {
  return (
    <aside className={`${cardCls} flex h-fit w-[340px] shrink-0 flex-col gap-[6px] p-5`}>
      <div className="flex h-16 items-center gap-3">
        <Avatar size={56} />
        <div className="flex flex-col">
          <div className="flex items-center gap-2 text-sm font-medium leading-5 text-[#0F172A]">
            {account.name} <RoleBadge role={role} />
          </div>
          <div className="text-xs leading-[18px] text-[#475569]">{account.email}</div>
        </div>
      </div>
      {divider}
      <NavRow href="/notifications" icon={<FBell size={20} />} label="System notifications" chip={unread} active={active === "notifications"} />
      <NavRow href="/help" icon={<FMessage size={20} />} label="Help & Support" active={active === "help"} />
      <NavRow href="/account-settings" icon={<FLock size={20} />} label="Account Settings" active={active === "account"} />
      {divider}
      <NavRow href="/add-listing" icon={<FPlus size={20} />} label="Add New Listing" dashed />
      <NavRow href="/my-ads" icon={<FBuilding size={20} />} label="My Ads" active={active === "myads"} />
      <NavRow icon={<FEye size={20} />} label="Ad Boost Center" soon />
      <NavRow icon={<FKey size={20} />} label="Billing & Limits" soon />
      {divider}
      <NavRow href="/" icon={/* eslint-disable-next-line @next/next/no-img-element */ <img src="/figma/myads/external-link.svg" alt="" width={20} height={20} />} label="Logout" />
    </aside>
  );
}

/** Page frame: Header(176) + body + Footer(69). `sidebar=false` = full width column (New matches). */
export function AccountShell({
  active,
  header = "account",
  sidebar = true,
  role = "Agent",
  children,
  minH,
  unread,
}: {
  active?: NavKey;
  header?: "account" | "matches";
  sidebar?: boolean;
  role?: "Agent" | "Owner";
  children: React.ReactNode;
  minH?: number;
  unread?: number;
}) {
  return (
    <div className="flex min-h-screen flex-col bg-[#F8FAFC]">
      <Header compact active={header} />
      <main className="flex-1 bg-[#F8FAFC]">
        <div className="mx-auto flex max-w-[1100px] items-start gap-10 pb-10 pt-6" style={{ minHeight: minH }}>
          {sidebar && <AccountSidebar active={active ?? null} role={role} unread={unread} />}
          <div className={sidebar ? "w-[720px] shrink-0" : "w-full"}>{children}</div>
        </div>
      </main>
      <Footer />
    </div>
  );
}

export function PageTitle({ title, sub, right }: { title: string; sub?: string; right?: React.ReactNode }) {
  return (
    <div className="mb-6 flex items-start justify-between">
      <div className="flex flex-col gap-1">
        <h1 className="text-xl font-bold leading-7 text-[#0F172A]">{title}</h1>
        {sub && <p className="text-sm leading-5 text-[#475569]">{sub}</p>}
      </div>
      {right}
    </div>
  );
}

export function Chip({ tone, children }: { tone: "green" | "orange" | "cyan" | "gray" | "blue"; children: React.ReactNode }) {
  const t = {
    green: "bg-[#DCFCE7] text-[#16A34A]",
    orange: "bg-[#FFEDD5] text-[#C2410C]",
    cyan: "bg-[#EBFEFF] text-[#0284D6]",
    gray: "bg-[#F1F5F9] text-[#475569]",
    blue: "bg-[#E0F2FE] text-[#0284D6]",
  }[tone];
  return <span className={`rounded-full px-2 py-[2px] text-xs font-bold leading-[18px] ${t}`}>{children}</span>;
}
