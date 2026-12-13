"use client";

import { Suspense, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import { AccountShell, ghostBtn, solidBtn } from "@/components/account/AccountShell";
import { AlertFiltersModal } from "@/components/account/AlertFiltersModal";
import { NotifyModal, NotifyPanel, type Channel } from "@/components/account/NotifyBits";
import { IChevDown, IHeart, ISearch } from "@/components/account/AccIcons";
import { MI } from "@/components/account/MatchIcon";
import { FFilter } from "@/components/account/FigmaIcons";
import { Toggle } from "@/components/ui/Toggle";
import { FiMask } from "@/components/ui/Fi";
import { useClickOutside } from "@/components/ui/useClickOutside";
import { ListingRow } from "@/components/explore/ListingCard";
import { NearbyPanel } from "@/components/explore/NearbyPanel";
import { listings as seed, nearbyWithUniversity } from "@/lib/mock-data";
import { alertsList } from "@/lib/account-data";

export default function MatchesPage() {
  return (
    <Suspense>
      <Matches />
    </Suspense>
  );
}

type Modal = null | "filters" | "notify";

function AlertDropdown({ selected, onPick, onClose }: { selected: string; onPick: (id: string) => void; onClose: () => void }) {
  const dot = (s: string, on: boolean) => (on ? "#01A3FE" : s === "Active" ? "#16A34A" : "#738094");
  return (
    <div className="absolute right-0 top-[calc(100%+6px)] z-30 flex w-[360px] flex-col gap-[2px] rounded-xl border border-[#E7E7E7] bg-white py-2 shadow-[0_8px_24px_rgba(15,23,41,.14)]">
      <div className="px-4 py-1.5 text-[11px] font-bold leading-[14px] text-[#738094]">YOUR ALERTS</div>
      {alertsList.map((a) => {
        const on = a.id === selected;
        return (
          <div key={a.id} onClick={() => { onPick(a.id); onClose(); }} className={`flex h-[55px] cursor-pointer items-center gap-3 rounded-lg px-4 py-2.5 transition ${on ? "bg-[#EDF7FF]" : "hover:bg-[#F8FAFC]"}`}>
            <span className="h-2 w-2 shrink-0 rounded-full" style={{ background: dot(a.state, on) }} />
            <span className="flex flex-1 flex-col">
              <span className={`text-sm font-bold leading-[18px] ${on ? "text-[#01A3FE]" : "text-[#0F172A]"}`}>{a.title}</span>
              <span className="text-xs leading-[15px] text-[#738094]">{a.sub}</span>
            </span>
            <span className={`text-xs leading-[15px] ${a.state === "Active" ? "text-[#16A34A]" : a.state === "12 new" ? "text-[#01A3FE]" : "text-[#738094]"}`}>{a.state}</span>
            {a.id !== "all" && (
              <>
                <MI n="edit16.svg" s={16} />
                <MI n="trash16.svg" s={16} />
              </>
            )}
          </div>
        );
      })}
      <div className="h-px bg-[#E2E8F0]" />
      <button className="flex h-10 w-full items-center px-4 text-sm font-bold leading-[18px] text-[#01A3FE] transition hover:bg-[#F8FAFC]">+ Create new alert</button>
    </div>
  );
}

function SavedAlertBar({ on, setOn, selected, setSelected, openAlerts, setOpenAlerts, onEdit }: { on: boolean; setOn: (v: boolean) => void; selected: string; setSelected: (s: string) => void; openAlerts: boolean; setOpenAlerts: (v: boolean) => void; onEdit: () => void }) {
  const ref = useRef<HTMLDivElement>(null);
  useClickOutside(ref, () => setOpenAlerts(false), openAlerts);
  const label = alertsList.find((a) => a.id === selected)!.title;
  return (
    <div className="flex h-[76px] items-center gap-[14px] rounded-2xl bg-[#EBFEFF] p-4">
      <div className="flex w-[47px] flex-col items-center gap-[2px]">
        <Toggle checked={on} onChange={setOn} label="Alerts" />
        <span className="text-[11px] font-medium leading-[14px] text-[#01A3FE]">Alerts {on ? "on" : "off"}</span>
      </div>
      <div className="flex w-[268px] flex-col">
        <span className="text-sm font-medium leading-5 text-[#0F172A]">Show matches for: {label}</span>
        <span className="text-xs leading-[18px] text-[#475569]">Matches from 3 alerts · 2 active, 1 paused</span>
      </div>
      <button onClick={onEdit} className={`${ghostBtn} h-11 border-[#E2E8F0] pl-[18px] pr-5`}><MI n="filter18.png" s={18} /> Edit alert filters</button>
      <div ref={ref} className="relative">
        <button onClick={() => setOpenAlerts(!openAlerts)} className={`${ghostBtn} h-11 border-[#E2E8F0] pl-[18px] pr-5`}>
          <IChevDown size={18} /> Change alert
        </button>
        {openAlerts && <AlertDropdown selected={selected} onPick={setSelected} onClose={() => setOpenAlerts(false)} />}
      </div>
    </div>
  );
}

function Matches() {
  const q = useSearchParams();
  const empty = q.get("empty") === "listings" ? "listing" : q.get("empty") === "projects" ? "project" : null;
  const [modal, setModal] = useState<Modal>(q.get("modal") === "filters" ? "filters" : q.get("modal") === "notify" ? "notify" : null);
  const initCh = (["whatsapp", "email", "native"].includes(q.get("channel") ?? "") ? q.get("channel") : "whatsapp") as Channel;
  const [channel, setChannel] = useState<Channel>(initCh);
  const [connected, setConnected] = useState(q.get("connected") === "1");
  const [panel, setPanel] = useState(q.get("panel") === "1" || q.get("panel") === "email");
  const [alertsOn, setAlertsOn] = useState(true);
  const [selected, setSelected] = useState("all");
  const [openAlerts, setOpenAlerts] = useState(q.get("alerts") === "1");
  const [chip, setChip] = useState("all");
  const [sort, setSort] = useState("Newest");
  const [sortOpen, setSortOpen] = useState(false);
  const sortRef = useRef<HTMLDivElement>(null);
  useClickOutside(sortRef, () => setSortOpen(false), sortOpen);
  const [items, setItems] = useState(() => seed.slice(0, 2).map((l, i) => ({ ...l, id: `m-${i}`, photo: (i === 0 ? "sunset" : "kitchen") as typeof l.photo, viewed: false, removed: false, saved: false })));

  const patch = (id: string, p: Partial<(typeof items)[number]>) => setItems((s) => s.map((x) => (x.id === id ? { ...x, ...p } : x)));
  const visible = items.filter((x) => (chip === "removed" ? x.removed : !x.removed) && (chip === "saved" ? x.saved : true) && (chip === "unviewed" ? !x.viewed : true));
  const sorted = [...visible].sort((a, b) => (sort === "Price: low" ? a.price - b.price : sort === "Price: high" ? b.price - a.price : 0));

  const chips: [string, string][] = [["all", `All (${items.filter((x) => !x.removed).length})`], ["new", "New · last 24h"], ["unviewed", "Not viewed"], ["saved", "Saved"], ["removed", "Removed"]];
  const summary = `Notification settings: By ${channel === "whatsapp" ? "WhatsApp" : channel === "email" ? "Email" : "Native app"} | Daily digest`;

  const alertBar = () => (
    <SavedAlertBar on={alertsOn} setOn={setAlertsOn} selected={selected} setSelected={setSelected} openAlerts={openAlerts} setOpenAlerts={setOpenAlerts} onEdit={() => setModal("filters")} />
  );

  return (
    <AccountShell sidebar={false} header="matches" minH={empty ? 493 : 1057}>
      {/* title row */}
      <div className="mb-6 flex h-[54px] items-start justify-between">
        <div className="flex flex-col gap-1">
          <h1 className="text-xl font-bold leading-7 text-[#0F172A]">New Property Matches</h1>
          <p className="text-sm leading-5 text-[#475569]">Listings and projects matching your saved searches. Save one to add it to your wishlist.</p>
        </div>
        <button onClick={() => (channel === "email" || panel ? setPanel((p) => !p) : setModal("notify"))} className="flex h-9 items-center gap-2 rounded-[18px] border border-[#CBD5E1] bg-white px-[14px] text-[13px] font-medium leading-none text-[#334155] transition hover:bg-[#F8FAFC]">
          <FFilter size={16} /> {summary} <span className="font-bold text-[#01A3FE]">Update</span>
        </button>
      </div>

      {panel && <NotifyPanel channel={channel} setChannel={setChannel} connected={connected} onSave={() => setPanel(false)} />}

      {empty ? (
        <div className="flex flex-col gap-4 rounded-lg border-[.8px] border-[#E7E7E7] bg-white p-6">
          {alertBar()}
          <div className="flex flex-col items-center gap-2.5 px-6 py-10 text-center">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/figma/account/star-empty.svg" alt="" width={72} height={72} />
            <div className="text-xl font-bold leading-7 text-[#0F172A]">{empty === "listing" ? "No new matches yet" : "No new project matches yet"}</div>
            <p className="text-sm leading-5 text-[#475569]">{empty === "listing" ? "When listings match your saved searches, they will appear here." : "Projects matching your saved searches will appear here."}</p>
            <button className={`${solidBtn} h-11 px-[22px]`}><ISearch size={16} /> {empty === "listing" ? "Explore listings" : "Explore projects"}</button>
          </div>
        </div>
      ) : (
        <div className="flex flex-col">
          {alertBar()}
          <div className="mt-4 flex h-11 items-center justify-between">
            <div className="flex gap-2">
              {chips.map(([id, l]) => (
                <button key={id} onClick={() => setChip(id)} className={`h-9 rounded-full border px-4 text-xs transition ${chip === id ? "border-[#01A3FE] bg-[#E6FBFF] font-medium text-[#0284D6]" : "border-[#CBD5E1] bg-white text-[#0F172A] hover:bg-[#F8FAFC]"}`}>{l}</button>
              ))}
            </div>
            <div ref={sortRef} className="relative">
              <button onClick={() => setSortOpen((o) => !o)} className={`${ghostBtn} h-11 px-4`}>
                <FiMask name="sort" size={16} color="#0F172A" /> Sort by: {sort} <IChevDown size={14} />
              </button>
              {sortOpen && (
                <div className="absolute right-0 top-[calc(100%+6px)] z-30 w-[180px] rounded-xl border border-[#E2E8F0] bg-white p-1.5 shadow-[0_12px_32px_rgba(15,23,42,.16)]">
                  {["Newest", "Price: low", "Price: high"].map((o) => (
                    <button key={o} onClick={() => { setSort(o); setSortOpen(false); }} className={`h-9 w-full rounded-lg px-3 text-left text-sm ${o === sort ? "bg-[#E6FBFF] font-medium text-[#0284D6]" : "hover:bg-[#F8FAFC]"}`}>{o}</button>
                  ))}
                </div>
              )}
            </div>
          </div>

          <div className="mt-4 flex flex-col gap-4">
            {sorted.length === 0 && <div className="grid h-40 place-items-center rounded-lg border-[.8px] border-[#E7E7E7] bg-white text-sm text-[#475569]">Nothing here yet.</div>}
            {sorted.map((l, i) => (
              <div key={l.id} className="overflow-hidden rounded-lg border-[.8px] border-[#E7E7E7] bg-white">
                <ListingRow bare l={l} onLike={() => patch(l.id, { liked: !l.liked })} nearby={<NearbyPanel places={nearbyWithUniversity} />} />
                <div className="flex h-14 items-center justify-between gap-2.5 border-t border-[#E2E8F0] bg-[#EBFEFF] pl-5 pr-4">
                  <span className="flex items-center gap-2.5">
                    <b className="text-sm font-semibold leading-[18px] text-[#0F172A]">Listing {i + 1}/12</b>
                    <span className="text-xs font-medium leading-[15px] text-[#63748B]">of new matches · All alerts</span>
                  </span>
                  <div className="flex items-center gap-2.5">
                    <button onClick={() => patch(l.id, { removed: !l.removed })} className={`${ghostBtn} h-10 gap-2 !border-[#E2E8F0] px-4 font-semibold`}><MI n="trash18.svg" s={18} /> {l.removed ? "Restore" : "Remove"}</button>
                    <button onClick={() => patch(l.id, { saved: !l.saved })} className={`${ghostBtn} h-10 gap-2 !border-[#E2E8F0] px-4 font-semibold`}>{l.saved ? <IHeart size={18} className="fill-[#EF4444] text-[#EF4444]" /> : <MI n="heart18.svg" s={18} />} {l.saved ? "Saved" : "Save"}</button>
                    <button className={`${ghostBtn} h-10 gap-2 !border-[#E2E8F0] px-4 font-semibold`}><MI n="share18.svg" s={18} /> Share</button>
                    <button className="inline-flex h-10 items-center gap-2 rounded-full bg-[#16A34A] px-4 text-sm font-semibold text-white transition hover:bg-[#15803D] active:scale-[.98]"><MI n="message15.svg" s={15} /> WhatsApp</button>
                    <button className={`${solidBtn} h-10 gap-2 px-4 font-semibold`}><FiMask name="phoneSm" size={18} color="#fff" /> Call</button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {modal === "filters" && <AlertFiltersModal onClose={() => setModal(null)} onSave={() => setModal(null)} />}
      {modal === "notify" && <NotifyModal channel={channel} connected={connected} onClose={() => setModal(null)} onSave={(c, k) => { setChannel(c); setConnected(k); setModal(null); }} />}
    </AccountShell>
  );
}
