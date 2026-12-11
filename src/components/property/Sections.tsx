"use client";

import { useState } from "react";
import { conditions, featureColumns, property, rooms, utilities } from "@/lib/property-data";
import { pricing as pricingData, projectAbout, projectFacts, variants, type Variant } from "@/lib/property-variants";
import { listings } from "@/lib/mock-data";
import { ListingSplit } from "../explore/ListingCard";
import { openDialog, RoomDialog } from "./Dialogs";
import { Pi } from "./Pi";

const CARD = "rounded-lg border-[0.8px] border-[#E7E7E7] bg-white";
export const H = ({ children }: { children: React.ReactNode }) => <h2 className="text-xl font-bold leading-7 text-[#01A3FE]">{children}</h2>;

/* ---------------------------------- Key facts ---------------------------------- */
export function KeyFacts({ variant = "rent" }: { variant?: Variant }) {
  return (
    <div className="grid grid-cols-4 gap-4">
      {(variant === "project" ? projectFacts : property.facts).map((f) => (
        <div key={f.id} className={`${CARD} relative flex h-[131.6px] flex-col justify-between px-5 py-4`}>
          <div className="flex items-center justify-between">
            <span className="grid h-11 w-11 place-items-center rounded-full bg-[#EBFEFF]">
              <Pi name={f.icon} size={22} />
            </span>
            <span className="text-xl font-bold leading-7 text-[#1E293B]">{f.value}</span>
          </div>
          <div className="text-sm font-medium leading-5 text-[#1E293B]">{f.label}</div>
          <div className="h-1.5 w-full rounded-[3px] bg-[#E2E8F0]">
            <div className="h-1.5 rounded-[3px] bg-[#10D1FC]" style={{ width: f.progress }} />
          </div>
        </div>
      ))}
    </div>
  );
}

/* ---------------------------------- Overview + agent card ---------------------------------- */
export function Overview({ variant = "rent" }: { variant?: Variant }) {
  const a = property.agent;
  const v = variants[variant];
  const project = variant === "project";
  const community = variant === "community";
  const btn = "flex flex-1 items-center justify-center gap-2 rounded-full px-4 py-3.5 text-xl font-bold leading-7 text-white transition active:scale-[.98]";
  return (
    <div className="flex gap-12">
      <div className="flex min-w-0 flex-1 flex-col gap-2.5">
        <div className="text-xs font-semibold uppercase tracking-[0.96px] text-[#01A3FE]">{v.overviewHeading}</div>
        <h2 className="text-[26px] font-bold leading-[34px] text-[#0F172A]">{property.address}</h2>
        {project ? (
          <p className="text-base leading-7 text-[#475569]">{projectAbout}</p>
        ) : (
          property.about.map((p) => (
            <p key={p.slice(0, 20)} className="text-base leading-7 text-[#475569]">{p}</p>
          ))
        )}
      </div>
      <div className={`${CARD} flex w-[360px] shrink-0 flex-col justify-between gap-4 self-start p-6 ${community ? "" : project ? "min-h-[360px]" : "h-[321px]"}`}>
        <div className="flex items-center gap-3">
          <span className="text-4xl font-bold text-[#0F172A]">{project ? "From $233,232" : v.price}</span>
          <span className="flex items-center gap-1 rounded-full bg-[#10D1FC] py-1 pl-3 pr-2.5 text-sm font-medium leading-5 text-[#0B1840]">
            {v.tag} {(v.tagMenu || variant === "rent" || community) && <Pi name="stay-chevron.svg" size={16} />}
          </span>
        </div>
        <div className="flex items-center gap-4">
          <Pi name="agent-avatar.png" w={54} h={64} className="rounded-full object-cover" />
          <div className="flex flex-col gap-2">
            <span className="text-xl font-bold leading-7 text-[#1E293B]">{community ? "Tel Aviv Rentals" : a.name}</span>
            <span className="w-fit rounded-full bg-[#F1F5F9] px-2.5 py-1 text-xs font-bold leading-[18px] text-[#16A34A]">{community ? "Community ✓" : v.agentRole}</span>
            {!community && (
              <div className="flex items-center gap-4 text-xl font-bold leading-7 text-[#1E293B]">
                <span className="flex items-center gap-1.5"><Pi name="building-agent.svg" size={18} /> {a.listings} Listings</span>
                <span className="flex items-center gap-1.5"><Pi name="pin-agent.svg" size={18} /> {a.cities} Cities</span>
              </div>
            )}
          </div>
        </div>
        {project && (
          <div className="text-sm leading-5 text-[#475569]">
            Developer: Delta Cartel
            <br />
            Published: 12 Jun 2025
          </div>
        )}
        {community ? (
          <>
            <button className={`${btn} bg-brand hover:bg-[#0284D6]`}>
              <Pi name="external-link.svg" size={20} /> Go to original post
            </button>
            <p className="text-center text-xs leading-[18px] text-[#475569]">LifeMatch does not verify third-party listings</p>
          </>
        ) : (
          <>
            <div className="flex gap-2">
              <button onClick={() => openDialog("whatsapp")} className={`${btn} bg-[#16A34A] hover:bg-[#15803D]`}>
                <Pi name="whatsapp-agent.svg" w={22} h={21} /> Whatsapp
              </button>
              <button onClick={() => openDialog("contact")} className={`${btn} bg-brand hover:bg-[#0284D6]`}>
                <Pi name="phone-agent.svg" size={20} /> Call
              </button>
            </div>
            <button onClick={() => openDialog("agent")} className="mx-auto flex items-center gap-2.5 text-xl font-bold leading-7 text-[#01A3FE] hover:underline">
              View complete profile <Pi name="chev-link.svg" size={18} />
            </button>
          </>
        )}
      </div>
    </div>
  );
}

/* ---------------------------------- Property features ---------------------------------- */
export function Features() {
  return (
    <div className="flex flex-col gap-[22px]">
      <H>Property Features</H>
      <div className="grid grid-cols-3 gap-6">
        {featureColumns.map((col, ci) => (
          <div key={ci} className="flex flex-col gap-[99px]">
            {col.map((g) => (
              <div key={g.name} className="flex flex-col gap-3">
                <div className="text-sm font-medium leading-5 text-[#64748B]">{g.name}</div>
                <div className="flex flex-col gap-3">
                  {g.items.map((it) => (
                    <div
                      key={it.label}
                      className={`flex items-center gap-3.5 rounded-lg border-[0.8px] py-3 pl-3.5 pr-4 ${it.off ? "border-[#E7E7E7] bg-[#F8FAFC]" : "border-[#E7E7E7] bg-white"}`}
                    >
                      <span className={`grid h-[38px] w-[38px] shrink-0 place-items-center rounded-full ${it.off ? "bg-[#F1F5F9]" : "bg-[#EBFEFF]"}`}>
                        <Pi name={it.icon} size={20} className={it.off ? "opacity-50 grayscale" : ""} />
                      </span>
                      <span className={`flex-1 text-sm font-medium leading-5 ${it.off ? "text-[#64748B]" : "text-[#1E293B]"}`}>{it.label}</span>
                      <span className={it.money ? "text-xl font-medium leading-7 text-[#475569]" : `text-sm font-medium leading-5 ${it.off ? "text-[#94A3B8]" : "text-[#475569]"}`}>{it.value}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

/* ---------------------------------- Rooms ---------------------------------- */
export function Rooms() {
  const [open, setOpen] = useState<number | null>(null);
  return (
    <div className="flex flex-col gap-5">
      <H>Rooms</H>
      <div className="grid grid-cols-2 gap-5">
        {rooms.map((r, i) => (
          <div key={i} role="button" tabIndex={0} aria-label={`${r.title} details`} onClick={() => setOpen(i)} onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && setOpen(i)} className={`${CARD} group cursor-pointer overflow-hidden transition hover:shadow-md`}>
            <div className="h-[250px] overflow-hidden">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={`/figma/property/${r.img}`} alt={r.title} className="h-full w-full object-cover transition duration-500 group-hover:scale-105" />
            </div>
            <div className="flex flex-col gap-2.5 px-[18px] pb-[18px] pt-4">
              <div className="flex items-center justify-between">
                <h3 className="text-xl font-bold leading-7 text-[#1E293B]">{r.title}</h3>
                <div className="flex gap-1.5">
                  {r.dirs.map((d) => (
                    <span key={d} className="grid h-[30px] w-[30px] place-items-center rounded-full bg-brand text-xs font-bold text-white">{d}</span>
                  ))}
                </div>
              </div>
              <div className="flex flex-wrap gap-x-3.5 gap-y-1.5 text-sm leading-5 text-[#475569]">
                {r.features.map((f) => (
                  <span key={f}>• {f}</span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
      {open !== null && <RoomDialog room={rooms[open]} onClose={() => setOpen(null)} />}
    </div>
  );
}

/* ---------------------------------- Pricing ---------------------------------- */
const Row = ({ label, children, first }: { label: string; children: React.ReactNode; first?: boolean }) => (
  <div className={`flex items-center justify-between py-4 ${first ? "" : "border-t border-[#F1F5F9]"}`}>
    <span className="text-sm leading-5 text-[#475569]">{label}</span>
    <span className="flex items-baseline gap-2">{children}</span>
  </div>
);
const money = "text-xl font-medium leading-7 text-[#1E293B]";
const Cap = ({ children }: { children: React.ReactNode }) => <div className="text-sm font-medium uppercase leading-5 text-[#1E293B]">{children}</div>;

export function Pricing({ variant = "rent" }: { variant?: Variant }) {
  const v = variants[variant];
  const [stay, setStay] = useState<"sale" | "rent" | "short">(v.stay);
  const d = pricingData[stay];
  const tabs = [
    { id: "sale", label: "For Sale" },
    { id: "rent", label: "For Rent" },
    { id: "short", label: "Short Term" },
    { id: "sublet", label: "Sublet" },
  ] as const;
  return (
    <div className="flex flex-col gap-5">
      <H>Stay types, Pricing & conditions</H>
      <div className="flex gap-0.5 rounded-full bg-[#F1F5F9] p-1">
        {tabs.map((t) => {
          const soon = v.soon.includes(t.id) && t.id !== v.stay;
          return (
            <button
              key={t.id}
              onClick={() => !soon && t.id !== "sublet" && setStay(t.id)}
              className={`flex flex-1 items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-medium leading-5 transition ${
                stay === t.id ? "bg-white text-[#1E293B] shadow-sm" : soon ? "cursor-default text-[#94A3B8]" : "text-[#475569] hover:bg-white/60"
              }`}
            >
              {t.label}
              {soon && <span className="rounded-full bg-white px-2 py-0.5 text-xs font-bold leading-[18px] text-[#64748B]">Coming soon</span>}
            </button>
          );
        })}
      </div>
      <div className={`${CARD} flex flex-col gap-5 p-6`}>
        <div className="flex items-center gap-3">
          <span className="rounded-lg bg-[#EBFEFF] px-3.5 py-2 text-sm font-medium leading-5 text-[#01A3FE]">{d.tag}</span>
          <span className="text-[32px] font-bold leading-tight text-[#0F172A]">{d.price}</span>
          <span className="text-sm font-medium text-[#475569]">{d.note}</span>
        </div>
        <div className="grid grid-cols-2 gap-x-8 gap-y-5">
          <div className="flex flex-col gap-3">
            <Cap>Payment information</Cap>
            <div className="rounded-lg border-[0.8px] border-[#E7E7E7] px-[18px]">
              {d.payment.map((r, i) => (
                <Row key={r.label} label={r.label} first={i === 0}>
                  {r.sub ? (
                    <>
                      <span className="text-sm font-medium text-[#1E293B]">{r.value}</span>
                      <span className="text-sm font-medium text-[#64748B]">{r.sub}</span>
                    </>
                  ) : (
                    <span className={money}>{r.value}</span>
                  )}
                </Row>
              ))}
            </div>
          </div>
          <div className="flex flex-col gap-3">
            <Cap>{d.rightTitle}</Cap>
            <div className="flex flex-1 flex-col justify-around rounded-lg border-[0.8px] border-[#E7E7E7] px-[18px]">
              {d.right.map(([k, val], i) => (
                <div key={k} className={`flex flex-1 items-center justify-between py-3 ${i ? "border-t border-[#F1F5F9]" : ""}`}>
                  <span className="text-sm leading-5 text-[#475569]">{k}</span>
                  <span className="text-sm font-medium text-[#1E293B]">{val}</span>
                </div>
              ))}
            </div>
          </div>
          {d.utilities && (
            <div className="flex flex-col gap-3">
              <Cap>Utilities included</Cap>
              <div className="flex flex-wrap gap-3.5">
                {utilities.map((u) => (
                  <div key={u.name} className="flex flex-col gap-1 rounded-2xl border border-[#E2E8F0] bg-white px-[18px] py-3.5 text-sm font-medium leading-5 text-[#1E293B]">
                    {u.name}
                    <span className={u.on ? "text-[#16A34A]" : "text-[#94A3B8]"}>{u.on ? "Included" : "Not Included"}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
          {d.conditions && (
            <div className="flex flex-col gap-3">
              <Cap>Rental conditions</Cap>
              <div className="rounded-lg border-[0.8px] border-[#E7E7E7] px-[18px]">
                {conditions.map(([k, val], i) => (
                  <Row key={k} label={k} first={i === 0}>
                    <span className="text-sm font-medium text-[#1E293B]">{val}</span>
                  </Row>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

/* ---------------------------------- Listing source ---------------------------------- */
export function Source() {
  const pill = "rounded-full bg-brand px-2.5 py-0.5 text-xs font-bold leading-[18px] text-white transition hover:bg-[#0284D6]";
  return (
    <div className="flex flex-col gap-3.5 rounded-2xl bg-white px-8 py-7">
      <div className="flex items-center gap-3">
        <h3 className="text-xl font-bold leading-7 text-[#1E293B]">Listing source – Facebook</h3>
        <button className={pill}>Go to source</button>
      </div>
      <div className="text-xs font-bold leading-[18px] text-[#01A3FE]">Ad from 24/10/2026, advertised by Karen Totan</div>
      <div className="flex items-center gap-3">
        <h3 className="text-xl font-bold leading-7 text-[#1E293B]">Is it your listing?</h3>
        <button className={pill}>Contact us</button>
      </div>
      <button className="flex items-center justify-center gap-2.5 rounded-full bg-brand px-4 py-3.5 text-sm font-medium leading-5 text-white transition hover:bg-[#0284D6] active:scale-[.995]">
        <Pi name="external-link.svg" size={20} /> View original post
      </button>
      <p className="text-xs font-bold leading-[18px] text-[#01A3FE]">
        This listing was published by a third party. LifeMatch does not own or verify its content. Contact us to have it removed.
      </p>
    </div>
  );
}

/* ---------------------------------- Similar listings ---------------------------------- */
export function Similar() {
  const base = { ...listings[0], title: "Private house, The old north", viewed: true, liked: true };
  return (
    <div className="flex flex-col gap-3">
      <h2 className="text-xl font-bold leading-7 text-[#0F172A]">Similar listings</h2>
      <div className="flex justify-between">
        {[0, 1, 2].map((k) => (
          <div key={k} className="h-[446.3px] w-[353px]">
            <div style={{ width: 448, transform: "scale(0.788)", transformOrigin: "top left" }}>
              <ListingSplit l={{ ...base, id: `sim-${k}` }} popup card onLike={() => {}} />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
