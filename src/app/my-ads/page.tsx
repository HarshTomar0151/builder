"use client";

import { Suspense, useRef, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { AccountShell, cardCls, solidBtn } from "@/components/account/AccountShell";
import { MyAdCard, Menu, MenuItem, IChevDown, IClose, type MenuId } from "@/components/account/MyAdCard";
import { DeleteAdModal, UnitsModal, UpdateProjectModal } from "@/components/account/MyAdsModals";
import { IPlus } from "@/components/account/AccIcons";
import { FBuilding } from "@/components/account/FigmaIcons";
import { FiMask } from "@/components/ui/Fi";
import { useClickOutside } from "@/components/ui/useClickOutside";
import { adStatuses, stayStats } from "@/lib/account-data";

export default function MyAdsPage() {
  return (
    <Suspense>
      <MyAds />
    </Suspense>
  );
}

type Stay = "rent" | "sale" | "short";
type ModalId = null | "delete-listing" | "delete-project" | "units" | "units-empty" | "update";

function Dropdown({ label, children, open, setOpen }: { label: React.ReactNode; children: React.ReactNode; open: boolean; setOpen: (v: boolean) => void }) {
  const ref = useRef<HTMLDivElement>(null);
  useClickOutside(ref, () => setOpen(false), open);
  return (
    <div ref={ref} className="relative">
      <button onClick={() => setOpen(!open)} className="inline-flex h-10 items-center gap-2 rounded-xl border border-[#E2E8F0] bg-white pl-4 pr-3 text-sm font-medium leading-none text-[#0F172A] transition hover:bg-[#F8FAFC]">{label} <IChevDown size={16} className="text-[#475569]" /></button>
      {open && children}
    </div>
  );
}

/** Figma "Stat …": Fill × 85.6, padding 18, gap 14, radius/card, 0.8px tinted border. Icon = exported 44px SVG. */
function Tile({ n, label, bg, icon }: { n: number; label: string; bg: string; icon: string }) {
  return (
    <div className={`flex h-[85.6px] items-center gap-[14px] rounded-lg border-[.8px] p-[18px] ${bg}`}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={icon} alt="" width={44} height={44} />
      <span className="flex flex-col"><b className="text-xl font-bold leading-7 text-[#0F172A]">{n}</b><span className="text-xs leading-[18px] text-[#475569]">{label}</span></span>
    </div>
  );
}

function MyAds() {
  const q = useSearchParams();
  const emptyAll = q.get("empty") === "1";
  const stayQ = q.get("stay");
  const [stay, setStay] = useState<Stay>(stayQ === "sale" ? "sale" : stayQ === "short" ? "short" : "rent");
  const [dd, setDd] = useState<null | "type" | "stay" | "range" | "sort">(q.get("dd") === "type" ? "type" : null);
  const [itemType, setItemType] = useState<"All" | "Listings" | "Projects">("All");
  const [seg, setSeg] = useState<"All" | "Listings" | "Projects">("All");
  const [filter, setFilter] = useState(q.get("empty") === "filtered" ? "sold" : "all");
  const [sort, setSort] = useState("Recently Updated");
  const [status, setStatus] = useState("live");
  const [step, setStep] = useState("Marketing");
  const [modal, setModal] = useState<ModalId>((["delete-listing", "delete-project", "units", "units-empty", "update"].includes(q.get("modal") ?? "") ? q.get("modal") : null) as ModalId);
  const [removed, setRemoved] = useState<{ listing: boolean; project: boolean }>({ listing: false, project: false });
  const menuQ = q.get("menu");

  const stats = stayStats[stay];
  const price = stay === "sale" ? "$420,000" : "$1,850";
  const tag = stay === "sale" ? "For Sale" : "For Rent";
  const showListing = !removed.listing && (seg !== "Projects") && (itemType !== "Projects");
  const showProject = !removed.project && stay !== "short" && (seg !== "Listings") && (itemType !== "Listings");
  const filtered = filter !== "all" && filter !== "live";
  const nothing = emptyAll || filtered || (!showListing && !showProject);

  const stayLabel = { rent: "Rent", sale: "Sale", short: "Short term" }[stay];
  const onMore = (a: string) => setModal(a === "units" ? "units" : a === "edit-project" ? "update" : (a as ModalId));

  return (
    <AccountShell active="myads" minH={emptyAll ? 540 : undefined}>
      <div className="mb-6 flex items-start justify-between">
        <div className="flex flex-col gap-1">
          <h1 className="text-xl font-bold leading-7 text-[#0F172A]">My Ads</h1>
          <p className="text-sm leading-5 text-[#475569]">Manage all your listings and projects.</p>
        </div>
        <Link href="/add-listing" className={`${solidBtn} h-11 px-[22px]`}><IPlus size={16} strokeWidth={2.2} /> Add New Listing</Link>
      </div>

      {!emptyAll && (
        <div className="mb-4 flex items-center gap-3">
          <Dropdown label={itemType} open={dd === "type"} setOpen={(v) => setDd(v ? "type" : null)}>
            <Menu className="left-0 top-[42px] w-[170px] !rounded-xl !p-1.5">
              {(["All", "Listings", "Projects"] as const).map((o) => (
                <MenuItem key={o} live tight on={o === itemType} onClick={() => { setItemType(o); setDd(null); }}>
                  {o} {o === "Projects" && <span className="ml-auto rounded-full bg-[#FFEDD5] px-2 py-[2px] text-[11px] font-semibold leading-none text-[#EA580C]">Soon</span>}
                </MenuItem>
              ))}
            </Menu>
          </Dropdown>
          <Dropdown label={stayLabel} open={dd === "stay"} setOpen={(v) => setDd(v ? "stay" : null)}>
            <Menu className="left-0 top-[42px] w-[170px] !rounded-xl !p-1.5">
              {(["rent", "sale", "short"] as const).map((o) => <MenuItem key={o} live tight on={o === stay} onClick={() => { setStay(o); setDd(null); }}>{{ rent: "Rent", sale: "Sale", short: "Short term" }[o]}</MenuItem>)}
            </Menu>
          </Dropdown>
          <Dropdown label="Last 30 days" open={dd === "range"} setOpen={(v) => setDd(v ? "range" : null)}>
            <Menu className="left-0 top-[42px] w-[170px] !rounded-xl !p-1.5">
              {["Last 7 days", "Last 30 days", "Last 90 days"].map((o) => <MenuItem key={o} live tight on={o === "Last 30 days"} onClick={() => setDd(null)}>{o}</MenuItem>)}
            </Menu>
          </Dropdown>
          <span className="text-xs text-[#475569]">Statistics for {stayLabel} ads</span>
        </div>
      )}

      <div className="grid grid-cols-3 gap-4">
        <Tile n={emptyAll ? 0 : stats.active} label="Active Ads" bg="border-[#B8E5FF] bg-[#EDF9FF]" icon="/figma/account/stat-active.svg" />
        <Tile n={emptyAll ? 0 : stats.listings} label="Listings" bg="border-[#C1EAD4] bg-[#EFFAF4]" icon="/figma/account/stat-listings.svg" />
        <Tile n={emptyAll ? 0 : stats.projects} label="Projects" bg="border-[#DFD1FC] bg-[#F7F4FE]" icon="/figma/account/stat-projects.svg" />
      </div>

      <section className={`${cardCls} mt-4 p-6`}>
        {emptyAll ? (
          <div className="flex flex-col items-center gap-2.5 px-6 py-10 text-center">
            <span className="grid h-[72px] w-[72px] place-items-center text-[#01A3FE]"><FBuilding size={28} /></span>
            <div className="text-xl font-bold leading-7 text-[#0F172A]">No ads found</div>
            <p className="text-sm leading-5 text-[#475569]">Create your first listing or project to see it here.</p>
            <button className={`${solidBtn} h-11 px-[22px]`}><IPlus size={16} strokeWidth={2.2} /> Create new Ad</button>
          </div>
        ) : (
          <>
            <div className="flex h-12 items-center justify-between">
              <div className="inline-flex h-12 items-center gap-1 rounded-full bg-[#F1F5F9] p-1">
                {(["All", "Listings", "Projects"] as const).map((t) => (
                  <button key={t} onClick={() => setSeg(t)} className={`h-10 rounded-full px-5 text-sm font-medium leading-5 transition ${seg === t ? "bg-white text-[#0284D6] shadow-[0_4px_16px_rgba(15,23,41,.06)]" : "text-[#475569] hover:text-[#0F172A]"}`}>{t}</button>
                ))}
              </div>
              <Dropdown label={<span className="flex items-center gap-2 text-[#334155]"><FiMask name="sort" size={14} color="#334155" /> Sort by: {sort}</span>} open={dd === "sort"} setOpen={(v) => setDd(v ? "sort" : null)}>
                <Menu className="right-0 top-[42px] w-[210px] !rounded-xl !p-1.5">
                  {["Recently Updated", "Newest", "Price: low", "Price: high"].map((o) => <MenuItem key={o} live tight on={o === sort} onClick={() => { setSort(o); setDd(null); }}>{o}</MenuItem>)}
                </Menu>
              </Dropdown>
            </div>
            <div className="mt-4 flex gap-1.5">
              {adStatuses.map((s) => {
                const on = filter === (s.id === "neg" ? "neg" : s.id);
                const n = on && s.id !== "all" && s.id !== "live" ? 0 : s.n;
                return (
                  <button key={s.id} onClick={() => setFilter(s.id)} className={`flex h-9 shrink-0 items-center gap-[5px] whitespace-nowrap rounded-full border py-0 pl-[10px] pr-[5px] text-xs font-medium leading-none transition ${on ? "border-[#01A3FE] bg-[#EBFEFF] text-[#0284D6]" : "border-[#E2E8F0] bg-white text-[#475569] hover:bg-[#F8FAFC]"}`}>
                    {s.dot && <span className="h-2 w-2 rounded-full" style={{ background: s.dot }} />}
                    {s.label}
                    <span className={`grid h-[22px] min-w-[25px] place-items-center rounded-[11px] px-1.5 text-xs font-bold leading-none ${on ? "bg-[#01A3FE] text-white" : "bg-[#F1F5F9] text-[#475569]"}`}>{n}</span>
                  </button>
                );
              })}
            </div>

            {nothing ? (
              <div className="mt-4 flex flex-col items-center gap-2.5 px-6 py-10 text-center">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/figma/account/filter-empty.svg" alt="" width={72} height={72} />
                <div className="text-xl font-bold leading-7 text-[#0F172A]">No ads match your filters</div>
                <p className="text-sm leading-5 text-[#475569]">Change the status or clear the filters to see all your ads.</p>
                <button onClick={() => { setFilter("all"); setSeg("All"); setItemType("All"); setRemoved({ listing: false, project: false }); }} className={`${solidBtn} h-11 px-[22px]`}><IClose size={16} /> Clear filters</button>
              </div>
            ) : (
              <div className="mt-4 flex flex-col gap-4">
                {showListing && <MyAdCard kind="listing" status={status} step={step} price={price} tag={tag} initialMenu={menuQ === "more" ? "more" : menuQ === "status" ? "status" : null} onStatus={setStatus} onStep={setStep} onMore={onMore} />}
                {showProject && <MyAdCard kind="project" status={status} step={step} price={price} tag={tag} initialMenu={menuQ === "pmore" ? "more" : menuQ === "step" ? "step" : null as MenuId} onStatus={setStatus} onStep={(s) => { setStep(s); setModal("update"); }} onMore={onMore} />}
              </div>
            )}
          </>
        )}
      </section>

      {modal === "delete-listing" && <DeleteAdModal kind="listing" onClose={() => setModal(null)} onConfirm={() => { setRemoved((r) => ({ ...r, listing: true })); setModal(null); }} />}
      {modal === "delete-project" && <DeleteAdModal kind="project" onClose={() => setModal(null)} onConfirm={() => { setRemoved((r) => ({ ...r, project: true })); setModal(null); }} />}
      {(modal === "units" || modal === "units-empty") && <UnitsModal empty={modal === "units-empty"} editId={q.get("edit") ?? undefined} onClose={() => setModal(null)} />}
      {modal === "update" && <UpdateProjectModal stage={step} onClose={() => setModal(null)} />}
    </AccountShell>
  );
}
