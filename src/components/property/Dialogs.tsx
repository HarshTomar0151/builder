"use client";

import { useEffect, useRef, useState } from "react";
import { Pi } from "./Pi";

/* ----------------------------------------------------------------------------------------
   Property dialogs (Figma 4.1 Share, 4.2 Contact, 4.3 WhatsApp, 4.4 Messenger, Shared accommodation)
   Open from anywhere with openDialog("share" | "contact" | "whatsapp" | "messenger" | "shared").
   Dev shortcut: /property?modal=share
---------------------------------------------------------------------------------------- */
export type DialogName = "share" | "contact" | "whatsapp" | "messenger" | "shared" | "agent" | "comments";
const EVT = "lm-dialog";
export const openDialog = (name: DialogName) => window.dispatchEvent(new CustomEvent(EVT, { detail: name }));

const LISTING = { title: "346 Jacob Street", area: "Neve Tzedek, Tel Aviv", price: "$48", meta: "/month • 1 Room • 45 Sqm" };
const AGENT = { name: "Lisa Something", role: "Agent", listings: 24, cities: 2, phone: "+972501234567", user: "lisa.something" };

/** Tints a /figma/property icon with a flat colour (the exported SVGs ship with fixed fills). */
function Mask({ name, size, color }: { name: string; size: number; color: string }) {
  const url = `url(/figma/property/${name})`;
  return <span aria-hidden className="inline-block shrink-0" style={{ width: size, height: size, background: color, WebkitMask: `${url} center / contain no-repeat`, mask: `${url} center / contain no-repeat` }} />;
}

const CopyIcon = ({ size = 22 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="9" y="9" width="12" height="12" rx="2" />
    <path d="M5 15H4a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v1" />
  </svg>
);
const CheckIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#16A34A" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m5 12.5 4.5 4.5L19 7.5" /></svg>
);

const pillBtn = "flex w-full items-center justify-center gap-2.5 rounded-full text-xl font-bold leading-7 transition duration-150 hover:-translate-y-px active:translate-y-0 active:scale-[0.98]";

/** 480px dialog: header (icon + title), body, footer with Close */
function Shell({ icon, title, onClose, children }: { icon: React.ReactNode; title: string; onClose: () => void; children: React.ReactNode }) {
  return (
    <div className="fixed inset-0 z-[90] grid place-items-center bg-[#0B1840]/55 p-4" style={{ animation: "lm-fade .18s ease-out" }} onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <div role="dialog" aria-modal="true" aria-label={title} className="w-[480px] max-w-full overflow-hidden rounded-lg bg-white shadow-[0_2px_8px_rgba(0,0,0,.15)]" style={{ animation: "lm-fade .22s ease-out" }}>
        <div className="flex items-center gap-3 border-b border-[#E7E7E7] px-7 py-5">
          {icon}
          <h2 className="text-xl font-bold leading-7 text-[#1E293B]">{title}</h2>
        </div>
        <div className="flex flex-col gap-3.5 px-7 pb-[22px] pt-[22px]">{children}</div>
        <div className="border-t border-[#E7E7E7] px-7 pb-7 pt-5">
          <button onClick={onClose} className={`${pillBtn} h-[62px] border border-[#CBD5E1] bg-white text-[#475569] hover:bg-[#F8FAFC]`}>Close</button>
        </div>
      </div>
    </div>
  );
}

function Summary() {
  return (
    <div className="flex items-center gap-4 rounded-lg border-[0.8px] border-[#E7E7E7] bg-white p-3.5">
      <Pi name="share-listing.png" w={88} h={88} className="rounded-xl object-cover" />
      <div className="flex flex-col gap-1.5">
        <span className="text-xl font-bold leading-7 text-[#1E293B]">{LISTING.title}</span>
        <span className="text-sm leading-5 text-[#475569]">{LISTING.area}</span>
        <span className="flex items-baseline gap-2">
          <span className="text-xl font-medium leading-7 text-[#01A3FE]">{LISTING.price}</span>
          <span className="text-sm leading-5 text-[#475569]">{LISTING.meta}</span>
        </span>
      </div>
    </div>
  );
}

function useCopy() {
  const [done, setDone] = useState(false);
  const copy = (text: string) => {
    navigator.clipboard?.writeText(text).catch(() => {});
    setDone(true);
    setTimeout(() => setDone(false), 1600);
  };
  return [done, copy] as const;
}

function ShareDialog({ onClose }: { onClose: () => void }) {
  const [copied, copy] = useCopy();
  const url = typeof window === "undefined" ? "" : window.location.href;
  const text = encodeURIComponent(`${LISTING.title}, ${LISTING.area}`);
  const apps = [
    { label: "WhatsApp", icon: "share-whatsapp.svg", onClick: () => window.open(`https://wa.me/?text=${text}%20${encodeURIComponent(url)}`, "_blank", "noopener") },
    { label: "Telegram", icon: "share-telegram.svg", onClick: () => window.open(`https://t.me/share/url?url=${encodeURIComponent(url)}&text=${text}`, "_blank", "noopener") },
    { label: "More", icon: "share-more.svg", onClick: () => (navigator.share ? navigator.share({ title: LISTING.title, url }).catch(() => {}) : copy(url)) },
  ];
  return (
    <Shell icon={<Pi name="modal-share.svg" size={24} />} title="Share Listing" onClose={onClose}>
      <Summary />
      <div className="flex flex-col gap-3">
        <span className="text-sm font-medium leading-5 text-[#64748B]">Share via</span>
        <div className="flex justify-between">
          {apps.map((a) => (
            <button key={a.label} onClick={a.onClick} className="group flex flex-col items-center gap-2 text-sm font-medium leading-5 text-[#475569]">
              <Pi name={a.icon} size={60} className="transition duration-150 group-hover:scale-105 group-active:scale-95" />
              {a.label}
            </button>
          ))}
        </div>
      </div>
      <button onClick={() => copy(url)} className={`${pillBtn} h-[60px] bg-[#EBFEFF] text-[#01A3FE] hover:bg-[#D6FAFF]`}>
        <Pi name="link.svg" size={24} /> {copied ? "Link copied" : "Copy Link"}
      </button>
    </Shell>
  );
}

function AgentRow() {
  return (
    <div className="flex items-center gap-3.5">
      <Pi name="agent-avatar.png" w={64} h={64} className="rounded-full object-cover" />
      <div className="flex flex-col gap-1">
        <div className="flex items-center gap-3">
          <span className="text-xl font-bold leading-7 text-[#1E293B]">{AGENT.name}</span>
          <span className="rounded-full bg-[#F1F5F9] px-2 py-0.5 text-xs font-bold leading-[18px] text-[#16A34A]">{AGENT.role}</span>
        </div>
        <div className="flex items-center gap-4 text-sm font-medium leading-5 text-[#475569]">
          <span className="flex items-center gap-1.5"><Pi name="building-agent.svg" size={18} /> {AGENT.listings} Listings</span>
          <span className="flex items-center gap-1.5"><Pi name="pin-agent.svg" size={18} /> {AGENT.cities} Cities</span>
        </div>
      </div>
    </div>
  );
}

type Chat = { title: string; icon: string; cta: string; ctaIcon: string; bg: string; hover: string; copy: string; copyValue: string; href: string };
const chats: Record<"contact" | "whatsapp" | "messenger", Chat> = {
  contact: { title: "Contact", icon: "modal-phone.svg", cta: "Call now", ctaIcon: "modal-phone.svg", bg: "bg-[#01A3FE]", hover: "hover:bg-[#0284D6]", copy: "Copy Number", copyValue: AGENT.phone, href: `tel:${AGENT.phone}` },
  whatsapp: { title: "Whatsapp", icon: "msg.svg", cta: "Chat on Whatsapp", ctaIcon: "msg.svg", bg: "bg-[#16A34A]", hover: "hover:bg-[#15803D]", copy: "Copy Number", copyValue: AGENT.phone, href: `https://wa.me/${AGENT.phone.replace("+", "")}` },
  messenger: { title: "Messenger", icon: "msg.svg", cta: "Chat on Messenger", ctaIcon: "msg.svg", bg: "bg-[#2563EB]", hover: "hover:bg-[#1D4ED8]", copy: "Copy User Name", copyValue: AGENT.user, href: `https://m.me/${AGENT.user}` },
};

function ChatDialog({ kind, onClose }: { kind: keyof typeof chats; onClose: () => void }) {
  const c = chats[kind];
  const [copied, copy] = useCopy();
  return (
    <Shell icon={<Mask name={c.icon} size={24} color="#1E293B" />} title={c.title} onClose={onClose}>
      <AgentRow />
      <a href={c.href} target={kind === "contact" ? undefined : "_blank"} rel="noopener noreferrer" className={`${pillBtn} h-[60px] text-white ${c.bg} ${c.hover}`}>
        <Mask name={c.ctaIcon} size={22} color="#fff" /> {c.cta}
      </a>
      <button onClick={() => copy(c.copyValue)} className={`${pillBtn} h-[62px] border border-[#CBD5E1] bg-white text-[#475569] hover:bg-[#F8FAFC]`}>
        <CopyIcon /> {copied ? "Copied" : c.copy}
      </button>
    </Shell>
  );
}

function SharedDialog({ onClose }: { onClose: () => void }) {
  const row = "flex items-center gap-3.5 rounded-lg border-[0.8px] border-[#E7E7E7] bg-[#F8FAFC] px-4 py-3.5";
  return (
    <Shell icon={<Mask name="users.svg" size={24} color="#1E293B" />} title="Shared Accommodation" onClose={onClose}>
      <Summary />
      <div className={row}>
        <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-[#DCFCE7]"><CheckIcon /></span>
        <span className="flex-1 text-xl font-bold leading-7 text-[#1E293B]">Allowed to share</span>
        <span className="text-sm font-medium leading-5 text-[#475569]">Boys Only</span>
      </div>
      <div className={row}>
        <Pi name="shared-users.svg" size={40} />
        <span className="flex-1 text-xl font-bold leading-7 text-[#1E293B]">Available for</span>
        <span className="text-sm font-medium leading-5 text-[#475569]">3 People at Max</span>
      </div>
    </Shell>
  );
}

/** Mount once on the property page. */
export function DialogHost() {
  const [name, setName] = useState<DialogName | null>(null);
  useEffect(() => {
    const on = (e: Event) => setName((e as CustomEvent<DialogName>).detail);
    window.addEventListener(EVT, on);
    const q = new URLSearchParams(window.location.search).get("modal") as DialogName | null;
    const t = q && ["share", "contact", "whatsapp", "messenger", "shared", "agent", "comments"].includes(q) ? setTimeout(() => setName(q), 0) : undefined;
    return () => {
      window.removeEventListener(EVT, on);
      if (t) clearTimeout(t);
    };
  }, []);
  useEffect(() => {
    if (!name) return;
    const k = (e: KeyboardEvent) => e.key === "Escape" && setName(null);
    document.addEventListener("keydown", k);
    return () => document.removeEventListener("keydown", k);
  }, [name]);

  const close = () => setName(null);
  if (name === "share") return <ShareDialog onClose={close} />;
  if (name === "shared") return <SharedDialog onClose={close} />;
  if (name === "agent") return <AgentProfileDialog onClose={close} />;
  if (name === "comments") return <CommentsRatingModal onClose={close} />;
  if (name === "contact" || name === "whatsapp" || name === "messenger") return <ChatDialog kind={name} onClose={close} />;
  return null;
}

/* ----------------------- Property 5.1  Room details ----------------------- */
import { WindowViewer, windowImg } from "./PhotoViewer";
import { CommentsRatingModal } from "../wesearch/RatingModal";

export type RoomInfo = { title: string; dirs: string[]; features: string[]; img: string; photo?: string };
const sentence = (s: string) => s.charAt(0).toUpperCase() + s.slice(1).toLowerCase();

export function RoomDialog({ room, onClose }: { room: RoomInfo; onClose: () => void }) {
  const [dir, setDir] = useState("East");
  const [viewer, setViewer] = useState(false);
  const viewerClosed = useRef(0); // Esc that closes the viewer must not also close this dialog
  const chips = [...room.features.map(sentence), ...(room.features.some((f) => /light/i.test(f)) ? [] : ["Natural light"])];

  useEffect(() => {
    if (viewer) return;
    const k = (e: KeyboardEvent) => e.key === "Escape" && Date.now() - viewerClosed.current > 150 && onClose();
    document.addEventListener("keydown", k);
    return () => document.removeEventListener("keydown", k);
  }, [viewer, onClose]);

  const act = "flex h-[49px] flex-1 items-center justify-center gap-2 rounded-full text-sm font-medium leading-5 text-white transition duration-150 hover:-translate-y-px active:translate-y-0 active:scale-[0.98]";
  return (
    <>
      <div className="fixed inset-0 z-[90] grid place-items-center bg-[#0B1840]/55 p-4" style={{ animation: "lm-fade .18s ease-out" }} onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
        <div role="dialog" aria-modal="true" aria-label={room.title} className="flex max-h-[calc(100vh-32px)] w-[760px] max-w-full flex-col gap-[18px] overflow-y-auto rounded-lg bg-white px-7 pb-7 pt-6 shadow-[0_2px_8px_rgba(0,0,0,.15)]" style={{ animation: "lm-fade .22s ease-out" }}>
          <div className="flex h-10 items-center justify-between">
            <h2 className="text-xl font-bold leading-7 text-[#1E293B]">{room.title}</h2>
            <button aria-label="Close" onClick={onClose} className="transition duration-150 hover:scale-105 active:scale-95"><Pi name="viewer-close.svg" size={40} /></button>
          </div>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={`/figma/property/${room.photo ?? room.img}`} alt={room.title} className="h-[300px] w-full rounded-xl object-cover" style={{ objectPosition: "50% 58%" }} />
          <div className="-mt-0.5 flex flex-wrap gap-2.5">
            {chips.map((c) => (
              <span key={c} className="rounded-full bg-[#F1F5F9] px-3.5 py-2 text-xs font-bold leading-[18px] text-[#1E293B]">{c}</span>
            ))}
          </div>
          <h3 className="-mb-0.5 text-xl font-bold leading-7 text-[#01A3FE]">Window view</h3>
          <button aria-label="Open window view" onClick={() => setViewer(true)} className="group relative block h-[190px] w-full cursor-zoom-in overflow-hidden rounded-xl">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={windowImg(dir)} alt="" className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.03]" />
          </button>
          <div className="flex gap-2.5">
            {["North", "East", "South", "West"].map((d) => (
              <button key={d} onClick={() => setDir(d)} aria-pressed={dir === d} className={`rounded-full px-3.5 py-2 text-xs font-bold leading-[18px] transition active:scale-95 ${dir === d ? "bg-[#01A3FE] text-white" : "bg-[#F1F5F9] text-[#1E293B] hover:bg-[#E2E8F0]"}`}>{d}</button>
            ))}
          </div>
          <div className="flex items-center gap-2">
            <span className="mr-1 text-xl font-medium leading-7 text-[#1E293B]">$4,800 / month</span>
            <button onClick={() => openDialog("whatsapp")} className={`${act} bg-[#16A34A] hover:bg-[#15803D]`}><Pi name="whatsapp-bar.svg" w={20} h={19} /> Whatsapp</button>
            <button onClick={() => openDialog("contact")} className={`${act} bg-[#01A3FE] hover:bg-[#0284D6]`}><Pi name="phone-bar.svg" size={20} /> Call</button>
          </div>
        </div>
      </div>
      {viewer && <WindowViewer dir={dir} onDir={setDir} onClose={() => { viewerClosed.current = Date.now(); setViewer(false); }} />}
    </>
  );
}

/* ----------------------- Property 8.1  Agent profile ----------------------- */
const AGENT_LISTINGS = [
  { price: "$5,400,000", title: "32 Midcity Apartments, Tel Aviv", specs: "3 Beds • 2 Baths • 110 sqm", img: "agent-listing-photo.png" },
  { price: "$3,950,000", title: "Garden Apartment, Tel Aviv", specs: "2 Beds • 2 Baths • 90 sqm", img: "room2.png" },
  { price: "$2,750,000", title: "Luxury Apartment, Tel Aviv", specs: "2 Beds • 1 Bath • 75 sqm", img: "room3.png" },
];
const ABOUT = "Helping buyers and sellers across Tel Aviv and Jerusalem. Specializing in premium apartments, investment properties, and family homes with over 10 years of local market experience.";

function Block({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-1">
      <span className="text-xs font-bold uppercase leading-[18px] text-[#64748B]">{label}</span>
      {children}
    </div>
  );
}

export function AgentProfileDialog({ onClose }: { onClose: () => void }) {
  const [more, setMore] = useState(false);
  const big = "flex h-[45px] flex-1 items-center justify-center gap-2 rounded-full px-3.5 text-sm font-medium leading-5 text-white transition duration-150 hover:-translate-y-px active:translate-y-0 active:scale-[0.98]";
  const sm = "flex h-[38px] items-center justify-center gap-2 rounded-md px-4 text-xs font-bold leading-[18px] text-white transition duration-150 hover:-translate-y-px active:translate-y-0 active:scale-[0.97]";
  useEffect(() => {
    const k = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", k);
    return () => document.removeEventListener("keydown", k);
  }, [onClose]);
  return (
    <div className="fixed inset-0 z-[90] grid place-items-center overflow-y-auto bg-[#0B1840]/55 p-4" style={{ animation: "lm-fade .18s ease-out" }} onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <div role="dialog" aria-modal="true" aria-label="Agent profile" className="relative flex w-[1100px] max-w-full gap-[22px] rounded-3xl bg-white p-[22px] shadow-[0_2px_8px_rgba(0,0,0,.15)]" style={{ animation: "lm-fade .22s ease-out" }}>
        {/* profile card */}
        <div className="flex w-[362.76px] shrink-0 flex-col gap-5 self-start rounded-lg border-[0.8px] border-[#E7E7E7] bg-white p-6">
          <Pi name="agent-avatar.png" w={105.93} h={105.93} className="rounded-full object-cover" />
          <h2 className="text-xl font-bold leading-7 text-[#1E293B]">{AGENT.name}</h2>
          <span className="w-fit rounded-full bg-[#F1F5F9] px-2 py-1 text-xs font-bold leading-[18px] text-[#16A34A]">{AGENT.role}</span>
          <div className="flex items-center gap-4 text-sm leading-5 text-[#1E293B]">
            <span className="flex items-center gap-1.5"><Pi name="building-agent.svg" size={18} /> {AGENT.listings} Listings</span>
            <span className="flex items-center gap-1.5"><Pi name="pin-agent.svg" size={18} /> {AGENT.cities} Cities</span>
          </div>
          <div className="flex gap-2">
            <button onClick={() => openDialog("whatsapp")} className={`${big} bg-[#16A34A] hover:bg-[#15803D]`}><Pi name="whatsapp-agent.svg" w={22} h={21} /> Whatsapp</button>
            <button onClick={() => openDialog("contact")} className={`${big} bg-[#01A3FE] hover:bg-[#0284D6]`}><Pi name="phone-agent.svg" size={20} /> Call</button>
          </div>
          <div className="flex flex-col gap-1">
            <span className="text-sm font-medium leading-5 text-[#1E293B]">About</span>
            <p className="text-xs leading-[18px] text-[#475569]">
              {more ? `${ABOUT} Licensed broker, fluent in English, Hebrew and French. Happy to arrange private viewings, mortgage advice and relocation support.` : ABOUT}{" "}
              <button onClick={() => setMore((m) => !m)} className="text-[#475569] hover:underline">{more ? "Show less" : "Read more"}</button>
            </p>
          </div>
          <Block label="Agency">
            <span className="text-sm font-medium leading-5 text-[#1E293B]">Delta Cartel</span>
            <span className="text-xs leading-[18px] text-[#475569]">Tel Aviv Office</span>
          </Block>
          <Block label="Service areas"><span className="text-sm font-medium leading-5 text-[#1E293B]">Tel Aviv, Jerusalem + 2 more</span></Block>
          <Block label="Availability"><span className="text-sm font-medium leading-5 text-[#1E293B]">Mon - Fri, 09:00 AM - 05:00 PM</span></Block>
        </div>

        {/* current listings */}
        <div className="flex min-w-0 flex-1 flex-col gap-3.5">
          <div className="flex h-10 items-center justify-between pr-14">
            <h3 className="text-xl font-bold leading-7 text-[#01A3FE]">Current Listings</h3>
            <a href="/explore" className="text-sm font-medium leading-5 text-[#01A3FE] hover:underline">View all</a>
          </div>
          {AGENT_LISTINGS.map((l) => (
            <div key={l.title} className="flex items-center gap-[18px] rounded-lg border border-[#E7E7E7] bg-white p-3.5 transition hover:shadow-[0_2px_10px_rgba(15,23,41,.08)]">
              <Pi name={l.img} w={135} h={99} className="rounded-md object-cover" />
              <div className="flex min-w-0 flex-1 flex-col gap-1.5">
                <div className="flex items-center gap-2.5">
                  <span className="text-2xl font-bold leading-7 text-[#0F172A]">{l.price}</span>
                  <span className="rounded-full bg-[#EBFEFF] px-2 py-0.5 text-xs font-bold leading-[18px] text-[#01A3FE]">For Sale</span>
                </div>
                <span className="text-base font-bold leading-5 text-[#0F172A]">{l.title}</span>
                <span className="w-fit rounded-md border border-[#E7E7E7] px-2.5 py-1 text-xs leading-[18px] text-[#475569]">{l.specs}</span>
              </div>
              <div className="flex shrink-0 gap-2">
                <button onClick={() => openDialog("whatsapp")} className={`${sm} bg-[#16A34A] hover:bg-[#15803D]`}><Pi name="whatsapp-bar.svg" size={16} /> WhatsApp</button>
                <button onClick={() => openDialog("contact")} className={`${sm} bg-[#01A3FE] hover:bg-[#0284D6]`}><Pi name="phone-bar.svg" size={16} /> Call</button>
              </div>
            </div>
          ))}
        </div>

        <button aria-label="Close" onClick={onClose} className="absolute right-[22px] top-[22px] transition duration-150 hover:scale-105 active:scale-95"><Pi name="viewer-close.svg" size={40} /></button>
      </div>
    </div>
  );
}
