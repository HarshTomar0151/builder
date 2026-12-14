"use client";

import Link from "next/link";
import { useState } from "react";
import { Bell, Check, Info } from "@/components/ui/Icons";
import { notifications as seed } from "@/lib/mock-data";

export function NotificationsDropdown() {
  const [items, setItems] = useState(seed);
  const unread = items.filter((i) => i.unread).length;

  return (
    <div className="absolute right-0 top-full z-50 mt-2 w-[480px] overflow-hidden rounded-xl border border-[#E2E8F0] bg-white text-foreground shadow-xl">
      <div className="flex items-center justify-between border-b border-line h-[52px] px-4 text-sm">
        <div className="flex items-center gap-2 font-bold">
          Notifications
          {unread > 0 && (
            <span className="rounded bg-brand-soft px-1.5 py-0.5 text-[10px] text-brand">
              {unread} new
            </span>
          )}
        </div>
        <button
          className="font-medium text-brand hover:underline"
          onClick={() => setItems(items.map((i) => ({ ...i, unread: false })))}
        >
          Mark all as read
        </button>
      </div>
      <ul>
        {items.map((n) => (
          <li
            key={n.id}
            className={`flex min-h-[95px] items-center gap-3 border-b border-line px-4 py-3 ${
              n.unread ? "bg-brand-soft/60" : ""
            }`}
          >
            <span
              className={`mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full ${
                n.kind === "success"
                  ? "bg-emerald-100 text-emerald-600"
                  : n.kind === "info"
                    ? "bg-slate-100 text-slate-500"
                    : "bg-brand-soft text-brand"
              }`}
            >
              {n.kind === "success" ? (
                <Check size={13} />
              ) : n.kind === "info" ? (
                <Info size={13} />
              ) : (
                <Bell size={13} />
              )}
            </span>
            <div className="min-w-0 flex-1 text-sm">
              <div className="font-semibold">{n.title}</div>
              <div className="text-muted">{n.body}</div>
              <div className="mt-0.5 text-[10px] text-muted">{n.time}</div>
            </div>
            {n.unread && <span className="mt-1 h-1.5 w-1.5 rounded-full bg-brand" />}
          </li>
        ))}
      </ul>
      <div className="flex h-12 items-center justify-between px-5 text-sm">
        <Link href="/notification-settings" className="text-muted hover:text-foreground">Notification settings</Link>
        <button className="font-medium text-brand hover:underline">See all notifications</button>
      </div>
    </div>
  );
}
