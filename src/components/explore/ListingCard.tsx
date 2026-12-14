"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import { Building2, Mail, Phone } from "@/components/ui/Icons";
import type { Listing, PhotoKind } from "@/lib/types";
import type { Project } from "@/lib/places";
import { commentsList } from "@/lib/places";
import { usePlaces } from "@/lib/places-context";
import { Fi } from "../ui/Fi";
import { AGENT_AVATAR, ListingPhoto, PhotoSlider, photoSrc } from "./ListingPhoto";
import { CenterDropdown } from "./CenterDropdown";
import { useClickOutside } from "../ui/useClickOutside";

const GALLERY: PhotoKind[] = ["sunset", "green", "interior", "kitchen"];

type Pop = null | "agency" | "rooms";

/* ------------------------------------------------------------------ */
/* Popovers (Figma 5.x agency fees / roommates, 3.10 comments hover)    */
/* ------------------------------------------------------------------ */

function PopShell({ title, icon, onClose, className = "", children }: { title: string; icon: "doc" | "users"; onClose: () => void; className?: string; children: React.ReactNode }) {
  return (
    <div className={`absolute z-30 flex w-[260px] flex-col gap-2 rounded-xl border border-[#B3E4FF] bg-white p-[14px] shadow-[0_8px_24px_rgba(15,26,51,.18)] ${className}`}>
      <div className="flex items-center justify-between">
        <span className="flex items-center gap-2 text-sm font-bold leading-[18px] text-[#1E293B]">
          <span className="grid h-8 w-[22px] place-items-center rounded-2xl bg-[#EBFEFF]">
            <Fi name={icon} size={16} />
          </span>
          {title}
        </span>
        <button aria-label="Close" onClick={onClose} className="grid h-6 w-6 place-items-center">
          <Fi name="x" size={16} />
        </button>
      </div>
      {children}
    </div>
  );
}

function AgencyPopover({ onClose, className }: { onClose: () => void; className?: string }) {
  const row = (a: string, b: string) => (
    <div className="flex items-center justify-between text-xs leading-[15px]">
      <span className="font-medium text-[#475569]">{a}</span>
      <span className="font-bold text-[#0F172A]">{b}</span>
    </div>
  );
  const contact = "flex items-center gap-2 rounded-lg bg-[#EAF7FF] px-2.5 py-1.5 text-xs font-bold leading-[15px] text-[#0A78E0]";
  return (
    <PopShell title="Agency & fees" icon="doc" onClose={onClose} className={className}>
      <div className="flex items-center gap-2.5">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={AGENT_AVATAR} alt="" className="h-10 w-10 rounded-full object-cover" />
        <div className="flex flex-col gap-1">
          <div className="text-sm font-bold leading-[18px] text-[#0F172A]">Mark Johnson</div>
          <div className="text-xs leading-[15px] text-[#475569]">Prime Homes Agency · ★ 4.8</div>
        </div>
      </div>
      <div className={contact}>
        <Phone size={14} /> +972 50 123 4567
      </div>
      <div className={contact}>
        <Mail size={14} /> mark@primehomes.co.il
      </div>
      <div className="mt-0.5 border-t border-[#E2E8F0] pt-2.5 text-[11px] font-bold leading-[14px] text-[#475569]">AGENCY FEES</div>
      <div className="flex flex-col gap-2">
        {row("Agency fee", "$4,800 · 1 month rent")}
        {row("Paid by", "Tenant")}
        {row("When", "At contract signing")}
      </div>
    </PopShell>
  );
}

function RoommatesPopover({ onClose, className }: { onClose: () => void; className?: string }) {
  return (
    <PopShell title="Shared apartment" icon="users" onClose={onClose} className={className}>
      <p className="text-xs leading-[18px] text-[#1E293B]">
        You’ll share this apartment with other people. The exact setup (rooms and who lives there) isn’t listed – ask in chat.
      </p>
      <span className="inline-flex h-[27px] w-fit items-center gap-2 rounded-lg bg-[#EAF7FF] px-2.5 text-xs font-bold text-[#0A78E0]">
        <Fi name="usersSm" size={14} /> Shared apartment
      </span>
    </PopShell>
  );
}

function CommentsHover({ className, ...h }: { className?: string; onMouseEnter: () => void; onMouseLeave: () => void }) {
  return (
    <div
      {...h}
      className={`absolute z-30 flex w-[300px] flex-col gap-3 rounded-2xl border border-[#E2E8F0] bg-white p-4 shadow-[0_12px_28px_-6px_rgba(15,23,41,.16)] ${className}`}
    >
      <div className="text-[13px] font-semibold leading-4 text-[#0F172A]">3 comments in your lists</div>
      <ul className="flex flex-col gap-3">
        {commentsList.map((c) => (
          <li key={c.id} className="flex items-center gap-2.5">
            <span className="h-7 w-7 shrink-0 rounded-full" style={{ background: c.color }} />
            <div className="min-w-0">
              <div className="flex items-center gap-2 text-xs font-semibold leading-[15px] text-[#0F172A]">
                {c.who}
                <span className="rounded-full bg-[#F1F5F9] px-2 py-0.5 text-[11px] font-medium leading-3 text-[#006CE4]">{c.list}</span>
              </div>
              <div className="text-xs leading-[15px] text-[#475569]">{c.text}</div>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

/** hover state that survives moving from the chip onto the card */
function useHover() {
  const [open, setOpen] = useState(false);
  const t = useRef<ReturnType<typeof setTimeout> | null>(null);
  const on = () => {
    if (t.current) clearTimeout(t.current);
    setOpen(true);
  };
  const off = () => {
    t.current = setTimeout(() => setOpen(false), 120);
  };
  return { open, bind: { onMouseEnter: on, onMouseLeave: off } };
}

/* ------------------------------------------------------------------ */
/* shared pieces                                                        */
/* ------------------------------------------------------------------ */

const circleBtn = "grid place-items-center rounded-full bg-white shadow-sm transition duration-150 hover:scale-110 hover:shadow-md active:scale-95";

/** Wishlist heart with a LinkedIn-style reaction: pop, expanding ring and sparks when liked. */
function HeartButton({ liked, onClick, size, className }: { liked: boolean; onClick: () => void; size: number; className: string }) {
  const [burst, setBurst] = useState(0);
  const { notifySaved } = usePlaces();
  return (
    <button
      aria-label="Wishlist"
      aria-pressed={liked}
      onClick={(e) => {
        if (!liked) {
          setBurst((b) => b + 1);
          const r = e.currentTarget.getBoundingClientRect();
          notifySaved({ x: r.left + r.width / 2, y: r.bottom });
        }
        onClick();
      }}
      className={`relative transition duration-150 active:scale-90 ${className}`}
    >
      <span key={liked ? "on" : "off"} className={`grid place-items-center ${liked ? "lm-pop" : ""}`}>
        <Fi name={liked ? "heartRed" : "heartOutline"} size={size} />
      </span>
      {liked && burst > 0 && (
        <span key={burst} aria-hidden className="pointer-events-none absolute inset-0 grid place-items-center">
          <span className="lm-heart-ring absolute h-full w-full rounded-full border-2 border-[#EF4444]" />
          {[0, 45, 90, 135, 180, 225, 270, 315].map((a, i) => (
            <span
              key={a}
              className="lm-spark absolute h-1 w-1 rounded-full"
              style={{ ["--a" as string]: `${a}deg`, background: ["#EF4444", "#F59E0B", "#01A3FE", "#16A34A"][i % 4] }}
            />
          ))}
        </span>
      )}
    </button>
  );
}

function HousePin() {
  return (
    <span className="absolute left-1/2 top-[45%] grid h-11 w-11 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border-[3px] border-white bg-brand shadow-lg ring-[6px] ring-brand/20">
      <Fi name="homeWhite" size={22} />
    </span>
  );
}

function AgentBlock({ l, size = "lg" }: { l: Listing; size?: "lg" | "sm" }) {
  return (
    <div className="flex items-center gap-3">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={AGENT_AVATAR} alt={l.agent.name} className={`${size === "lg" ? "h-[36.55px] w-[36.55px]" : "h-9 w-9"} rounded-full object-cover`} />
      <div className="whitespace-nowrap">
        <div className="text-sm font-normal leading-5 text-[#1E293B]">{l.agent.name}</div>
        <div className="text-xs leading-[18px] text-[#64748B]">{l.agent.role}</div>
      </div>
    </div>
  );
}

/**
 * Figma "Chat and Call". Default: two separate buttons (WhatsApp hug 111 x 38 + Call 73.6 x 38, radius sm, gap 8).
 * `joined` (split card / map popup): one 34px pill, WhatsApp #16A34A + Call #01A3FE, gap 5.
 */
function ChatCall({ joined }: { joined?: boolean }) {
  if (joined)
    return (
      <div className="flex h-[34px] shrink-0 overflow-hidden rounded-full">
        <button className="flex items-center gap-[5px] bg-[#16A34A] py-2 pl-3 pr-3 text-xs font-bold leading-[18px] text-white transition hover:bg-[#15803D] active:brightness-95">
          <Fi name="whatsappSm" size={16} /> WhatsApp
        </button>
        <button className="flex items-center gap-[5px] bg-brand py-2 pl-3.5 pr-3 text-xs font-bold leading-[18px] text-white transition hover:bg-brand-dark active:brightness-95">
          <Fi name="phoneSm" size={14} /> Call
        </button>
      </div>
    );
  return (
    <div className="flex h-[38px] shrink-0 gap-2">
      <button className="flex items-center gap-1.5 rounded-lg bg-[#16A34A] transition duration-150 hover:bg-[#15803D] hover:shadow-md active:scale-95 py-2.5 pl-3 pr-3.5 text-xs font-bold leading-[18px] text-white">
        <Fi name="whatsappSm" size={16} /> WhatsApp
      </button>
      <button className="flex items-center gap-1.5 rounded-lg bg-brand transition duration-150 hover:bg-brand-dark hover:shadow-md active:scale-95 py-2.5 pl-3.5 pr-4 text-xs font-bold leading-[18px] text-white">
        <Fi name="phoneSm" size={14} /> Call
      </button>
    </div>
  );
}

/** Figma "For Rent" tag: radius 912, padding 4.57 / 9.14 / 4.57 / 10.97, gap 3.66 */
function TagBadge({ children, compact }: { children: React.ReactNode; compact?: boolean }) {
  return (
    <span className={`flex items-center rounded-full bg-[#EBFEFF] text-xs font-bold leading-[18px] text-brand ${compact ? "gap-1 px-2.5 py-1" : "gap-[3.7px] py-[4.6px] pl-[11px] pr-[9px]"}`}>
      {children} <Fi name="tagChevron" size={11} />
    </span>
  );
}

/**
 * List-view card. Figma 1100 x 318, radius 8, border 0.8px #E7E7E7, content at 13,12 / gap 16.
 * photo 275 x 295; the map icon flips the photo to a map (Figma 4.1 / 4.2).
 */
export function ListingRow({
  l,
  nearby,
  onLike,
  project,
  bare,
}: {
  l: Listing;
  nearby: React.ReactNode;
  onLike: () => void;
  project?: Project;
  /** WeSearch: the border / radius belong to the wrapper that also holds the comments */
  bare?: boolean;
}) {
  const noPhoto = project?.photo === "none";
  const startsFlipped = project ? project.photo === "map" : l.photo === "map";
  const [flipped, setFlipped] = useState(startsFlipped);
  const [pop, setPop] = useState<Pop>(null);
  const [gi, setGi] = useState(0);
  const cm = useHover();
  const ref = useRef<HTMLElement>(null);
  useClickOutside(ref, () => setPop(null), pop !== null);

  const base: PhotoKind = project
    ? project.photo === "sunset"
      ? "sunset"
      : "interior"
    : l.photo === "map"
      ? "interior"
      : l.photo;
  const gallery = [base, ...GALLERY.filter((k) => photoSrc[k] !== photoSrc[base])];
  const step = (d: number) => setGi((i) => (i + d + gallery.length) % gallery.length);

  const title = project ? project.title : l.title;

  return (
    <article ref={ref} className={`relative flex h-[318px] gap-4 bg-white px-[13px] py-3 ${bare ? "" : "rounded-lg border-[0.8px] border-[#E7E7E7]"}`}>
      {/* ---------- photo / map ---------- */}
      <div key={flipped ? "back" : "front"} className="lm-flip h-[295px] w-[275px] shrink-0">
        {flipped ? (
          <ListingPhoto kind="map" className="h-full w-full rounded-lg">
            <button aria-label="Show photo" onClick={() => setFlipped(false)} className="absolute right-3 top-3 grid h-9 w-9 place-items-center rounded-full bg-brand shadow-sm">
              <Fi name="image" size={18} />
            </button>
            <HousePin />
            <span className="absolute bottom-3 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-white px-3.5 py-1.5 text-xs font-medium shadow">
              {l.distanceKm} km from my office
            </span>
          </ListingPhoto>
        ) : noPhoto ? (
          <div className="relative grid h-full w-full place-items-center rounded-lg bg-[#EEF2F8] text-center text-xs font-medium text-[#64748B]">
            <div>
              <Building2 size={30} className="mx-auto mb-2 text-[#94A3B8]" />
              Photos coming soon
            </div>
            <button aria-label="Show map" onClick={() => setFlipped(true)} className={`${circleBtn} absolute right-3 top-3 h-9 w-9`}>
              <Fi name="mapDark" size={18} />
            </button>
            <span onMouseEnter={cm.bind.onMouseEnter} onMouseLeave={cm.bind.onMouseLeave} className="absolute bottom-3 left-3 whitespace-nowrap rounded-full bg-white px-3 py-1.5 text-xs font-bold text-[#0F172A] shadow">
              {l.comments} comments · ★ {l.rating.toFixed(1)}
            </span>
          </div>
        ) : (
          <PhotoSlider kinds={gallery} index={gi} className="h-full w-full rounded-lg">
            <div className="absolute left-3 top-3 flex flex-col gap-2">
              <button aria-label="Roommates" onClick={() => setPop(pop === "rooms" ? null : "rooms")} className={`${circleBtn} h-9 w-9`}>
                <Fi name="users" size={18} />
              </button>
              <button aria-label="Agency and fees" onClick={() => setPop(pop === "agency" ? null : "agency")} className={`${circleBtn} h-9 w-9`}>
                <Fi name="doc" size={18} />
              </button>
            </div>
            <button aria-label="Show map" onClick={() => setFlipped(true)} className={`${circleBtn} absolute right-3 top-3 h-9 w-9`}>
              <Fi name="mapDark" size={18} />
            </button>
            <button aria-label="Previous photo" onClick={() => step(-1)} className="absolute left-3 top-[132px] grid h-8 w-8 place-items-center rounded-full bg-white/[0.14] backdrop-blur-[4px] transition duration-150 hover:bg-white/40 active:scale-90">
              <Fi name="chevL" size={16} />
            </button>
            <button aria-label="Next photo" onClick={() => step(1)} className="absolute right-3 top-[132px] grid h-8 w-8 place-items-center rounded-full bg-white/[0.14] backdrop-blur-[4px] transition duration-150 hover:bg-white/40 active:scale-90">
              <Fi name="chevR" size={16} />
            </button>
            <span onMouseEnter={cm.bind.onMouseEnter} onMouseLeave={cm.bind.onMouseLeave} className="absolute bottom-3 left-3 cursor-default whitespace-nowrap rounded-full bg-white px-2.5 py-1.5 text-xs font-bold text-[#0F172A] shadow">
              {l.comments} comments · ★ {l.rating.toFixed(1)}
            </span>
          </PhotoSlider>
        )}
      </div>

      {/* ---------- info column ---------- */}
      <div className="flex min-w-0 flex-1 flex-col gap-3">
        <div className="flex items-start justify-between gap-3">
          <Link href="/property" className="min-w-0"><h3 className={`truncate text-xl font-bold leading-7 hover:underline ${project ? "text-brand" : "text-[#0F172A]"}`}>{title}</h3></Link>
          <div className="flex shrink-0 items-center gap-2 text-xs font-bold">
            <button aria-label="Share" className="grid h-8 w-8 place-items-center rounded-full border border-[#E2E8F0] transition duration-150 hover:bg-[#F8FAFC] active:scale-90">
              <Fi name="share" size={16} />
            </button>
            <HeartButton liked={!!l.liked} onClick={onLike} size={16} className="grid h-8 w-8 place-items-center rounded-full border border-[#E2E8F0] hover:bg-[#F8FAFC]" />
            {l.viewed && (
              <span className="flex h-8 cursor-default items-center gap-1.5 rounded-2xl border border-[#E7E7E7] bg-white transition hover:bg-[#F8FAFC] pl-2.5 pr-3 text-xs font-bold leading-none text-[#0F172A]">
                <Fi name="eye" size={16} /> Viewed
              </span>
            )}
          </div>
        </div>

        <div className="-mt-1 text-xs leading-[18px]">
          <span className="font-bold text-brand">{l.address}</span>
          <span className="text-[#475569]"> · {l.distanceKm} km from my office</span>
        </div>

        <div className="flex w-fit items-center gap-[22px] rounded-lg border border-[#E7E7E7] px-4 py-2.5 text-xs leading-[18px] text-[#0F172A]">
          {project ? (
            <>
              <span className="flex items-center gap-2"><Fi name="rooms" size={16} /> {project.units} units</span>
              <span className="flex items-center gap-2"><Fi name="sqm" size={16} /> Ready {project.ready}</span>
              <span className="flex items-center gap-2"><Fi name="floor" size={16} /> {project.rooms}</span>
            </>
          ) : (
            <>
              <span className="flex items-center gap-2"><Fi name="rooms" size={16} /> {l.rooms} rooms</span>
              <span className="flex items-center gap-2"><Fi name="sqm" size={16} /> {l.sqm} Sqm</span>
              <span className="flex items-center gap-2"><Fi name="floor" size={16} /> {l.floor}/{l.totalFloors} Floor</span>
            </>
          )}
        </div>

        <div>
          <div className="flex items-center gap-3">
            <span className="text-[28px] font-bold leading-9 text-[#1E293B]">{project ? project.price : `$${l.price.toLocaleString()}`}</span>
            <TagBadge compact={!!project}>{project ? "Starting from" : l.tag}</TagBadge>
          </div>
          <div className="mt-1 text-xs leading-[18px] text-[#475569]">
            {project ? `Stage: ${project.stage}` : `Published : ${l.published}`}
          </div>
        </div>

        <div
          className={`flex items-center justify-between ${
            project ? "mt-0.5 border-t border-[#E7E7E7] pt-3" : bare ? "mt-auto border-t border-[#E7E7E7] pt-3" : "mt-auto rounded-lg border border-[#E7E7E7] px-[14.6px] py-[11px]"
          }`}
        >
          <AgentBlock l={l} />
          {!bare && <ChatCall />}
        </div>
      </div>

      {nearby}

      {/* popovers live on the card (not the photo) so they are not clipped */}
      {pop === "agency" && <AgencyPopover onClose={() => setPop(null)} className="left-[21px] top-[18px]" />}
      {pop === "rooms" && <RoommatesPopover onClose={() => setPop(null)} className="left-[21px] top-[86px]" />}
      {cm.open && !flipped && <CommentsHover {...cm.bind} className="bottom-[58px] left-[26px]" />}
    </article>
  );
}

/**
 * Split card (Figma 448 wide): photo 230 high, info padding 20 / gap 14.
 * Used in Split view and (scaled to 0.62) as the map hover card.
 */
export function ListingSplit({
  l,
  onLike,
  popup,
  card,
  centerLabel,
  centerDist,
  officeText = "my office",
  top,
  bottom,
}: {
  l: Listing;
  onLike: () => void;
  /** WeSearch: "saved by" avatars row above the title / comments block under the agent row */
  top?: React.ReactNode;
  bottom?: React.ReactNode;
  popup?: boolean;
  /** Home / Similar-listings card: map button bottom-left, comments chip centred */
  card?: boolean;
  centerLabel?: string;
  centerDist?: string;
  officeText?: string;
}) {
  const { centers, centerId, setCenterId } = usePlaces();
  const center = centers.find((c) => c.id === centerId) ?? centers[0];
  const [flipped, setFlipped] = useState(false);
  const [chip, setChip] = useState(false);
  const [pop, setPop] = useState<Pop>(null);
  const cm = useHover();
  const ref = useRef<HTMLElement>(null);
  useClickOutside(ref, () => { setChip(false); setPop(null); }, chip || pop !== null);
  const kind: PhotoKind = l.photo === "map" ? "kitchen" : l.photo;
  const caps = (s: string) => s.replace(/\b\w/g, (m) => m.toUpperCase());

  return (
    <article ref={ref} className="relative w-[448px] rounded-lg border-[0.8px] border-[#E7E7E7] bg-white">
      <div key={flipped ? "b" : "f"} className="lm-flip relative h-[230px] overflow-hidden rounded-t-[7px]">
        <ListingPhoto kind={flipped ? "map" : kind} className="h-full w-full" sizes="448px">
          {!flipped ? null : <HousePin />}
          <button
            onClick={() => !popup && setChip((c) => !c)}
            className={`absolute left-3 top-3 flex items-center gap-2 rounded-full bg-[#F8FAFC] pr-3 text-left shadow ${popup ? "p-[6.5px]" : "p-1"}`}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/figma/1b78b1677ade5599.png" alt="" className={`${popup ? "h-8 w-8" : "h-9 w-9"} rounded-full object-cover`} />
            <span className="text-xs leading-[18px]">
              <span className="block font-bold text-[#1E293B]">{centerLabel ?? caps(center.name)}</span>
              <span className="block font-normal text-[#475569]">{centerDist ?? center.dist}</span>
            </span>
            <Fi name="chevronDownSm" size={10} />
          </button>
          {popup ? (
            <>
              {l.viewed && (
                <span className="absolute right-[13px] top-[13px] flex h-8 items-center gap-1.5 rounded-full bg-white pl-3 pr-3.5 text-xs font-bold leading-none text-[#0F172A]">
                  <Fi name="eyeSm" size={16} /> Viewed
                </span>
              )}
              {card && !flipped && (
                <button aria-label="Show map" onClick={() => setFlipped(true)} className="absolute bottom-3 left-3 grid h-[38px] w-[38px] place-items-center rounded-full bg-white shadow transition hover:scale-105 active:scale-95">
                  <Fi name="mapSm" size={20} />
                </button>
              )}
              <span onMouseEnter={cm.bind.onMouseEnter} onMouseLeave={cm.bind.onMouseLeave} className={`absolute bottom-3 flex items-center whitespace-nowrap rounded-full bg-white px-[6px] py-1 ${card ? "left-1/2 -translate-x-1/2" : "left-3.5"} text-xs font-bold leading-[18px] text-[#0F172A] shadow-[0_1.24px_4.96px_rgba(0,0,0,.15)]`}>
                {l.comments} comments · ★ {l.rating.toFixed(1)}
              </span>
              {!flipped && (
                <div className="absolute bottom-3 right-3 flex gap-1.5">
                  <button aria-label="Agency and fees" onClick={() => setPop(pop === "agency" ? null : "agency")} className="grid h-[38px] w-[38px] place-items-center rounded-full bg-white shadow transition hover:scale-105 active:scale-95">
                    <Fi name="docSm" size={20} />
                  </button>
                  <button aria-label="Roommates" onClick={() => setPop(pop === "rooms" ? null : "rooms")} className="grid h-[38px] w-[38px] place-items-center rounded-full bg-white shadow transition hover:scale-105 active:scale-95">
                    <Fi name="usersSm" size={20} />
                  </button>
                </div>
              )}
            </>
          ) : (
          <div className="absolute inset-x-3 bottom-3 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <button aria-label={flipped ? "Show photo" : "Show map"} onClick={() => setFlipped((f) => !f)} className={`grid h-[38px] w-[38px] place-items-center rounded-full shadow ${flipped ? "bg-brand" : "bg-white"}`}>
                  <Fi name={flipped ? "image" : "mapSm"} size={20} />
                </button>
                {l.viewed && (
                  <span className="flex h-8 items-center gap-1.5 rounded-full bg-white px-3 text-xs font-bold text-[#334155] shadow">
                    <Fi name="eyeSm" size={14} /> Viewed
                  </span>
                )}
                <span onMouseEnter={cm.bind.onMouseEnter} onMouseLeave={cm.bind.onMouseLeave} className="-ml-1 whitespace-nowrap rounded-full bg-white px-3 py-1.5 text-xs font-bold text-[#0F172A] shadow">
                  {l.comments} comments · ★ {l.rating.toFixed(1)}
                </span>
              </div>
              {!flipped && (
                <div className="flex gap-2">
                  <button aria-label="Agency and fees" onClick={() => setPop(pop === "agency" ? null : "agency")} className="grid h-[38px] w-[38px] place-items-center rounded-full bg-white shadow">
                    <Fi name="docSm" size={20} />
                  </button>
                  <button aria-label="Roommates" onClick={() => setPop(pop === "rooms" ? null : "rooms")} className="grid h-[38px] w-[38px] place-items-center rounded-full bg-white shadow">
                    <Fi name="usersSm" size={20} />
                  </button>
                </div>
              )}
            </div>
          )}
        </ListingPhoto>
      </div>

      <div className="flex flex-col gap-[14px] p-5">
        {top}
        <div className="flex items-center justify-between">
          <Link href="/property" className="min-w-0"><h3 className="truncate text-xl font-bold leading-7 text-[#0F172A] hover:underline">{l.title}</h3></Link>
          <div className="flex items-center gap-2">
            <button aria-label="Share" className={`grid h-9 w-9 place-items-center rounded-full transition duration-150 hover:bg-[#F1F5F9] active:scale-90 ${popup ? "border border-[#E7E7E7] bg-white" : ""}`}>
              <Fi name="shareSm" size={18} />
            </button>
            <HeartButton
              liked={!!l.liked}
              onClick={onLike}
              size={popup ? 24 : 18}
              className={`grid place-items-center rounded-full hover:bg-[#F8FAFC] ${popup ? "h-[50px] w-[50px] border border-[#E7E7E7] bg-white" : "h-8 w-8"}`}
            />
          </div>
        </div>
        <div className="-mt-1 text-sm leading-5">
          <span className="font-bold text-brand">{l.address}</span>
          <span className="font-medium text-[#475569]"> · {l.distanceKm < 1 ? `${Math.round(l.distanceKm * 1000)} m` : `${l.distanceKm} km`} from {officeText}</span>
        </div>
        <div className="flex items-center gap-6 rounded-lg border border-[#E7E7E7] px-[18px] py-3 text-sm font-medium leading-5 text-[#1E293B]">
          <span className="flex items-center gap-2"><Fi name="roomsSm" size={18} /> {l.rooms} rooms</span>
          <span className="flex items-center gap-2"><Fi name="sqmSm" size={18} /> {l.sqm} Sqm</span>
          <span className="flex items-center gap-2"><Fi name="floorSm" size={18} /> {l.floor}/{l.totalFloors} Floor</span>
        </div>
        <div>
          <div className="flex items-center gap-3">
            <span className="text-[28px] font-bold leading-9 text-[#0B1220]">${l.price.toLocaleString()}</span>
            <TagBadge>{l.tag}</TagBadge>
          </div>
          <div className="mt-1 text-sm font-medium leading-5 text-[#475569]">Published : {l.published}</div>
        </div>
        <div className="flex items-center justify-between rounded-lg border-[0.8px] border-[#E7E7E7] px-[14px] py-2.5">
          <AgentBlock l={l} size="sm" />
          <ChatCall joined />
        </div>
        {bottom}
      </div>

      {chip && (
        <CenterDropdown
          className="absolute left-3 top-[52px] z-40"
          onSelect={(id) => {
            setCenterId(id);
            setChip(false);
          }}
        />
      )}
      {pop === "agency" && <AgencyPopover onClose={() => setPop(null)} className="right-3 top-[10px]" />}
      {pop === "rooms" && <RoommatesPopover onClose={() => setPop(null)} className="right-3 top-[10px]" />}
      {cm.open && <CommentsHover {...cm.bind} className="bottom-[330px] left-[90px]" />}
    </article>
  );
}
