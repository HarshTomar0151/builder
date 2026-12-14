"use client";

import { useRef, useState } from "react";
import { Fi } from "@/components/ui/Fi";
import { useClickOutside } from "@/components/ui/useClickOutside";
import { photoSrc } from "@/components/explore/ListingPhoto";
import { adStats } from "@/lib/account-data";
import { IBuilding, IClock, ICalendar, ICursor, ILayers, IPercent, IPhone, ITarget, IUser } from "./AccIcons";
import { FiMask, type FiName } from "@/components/ui/Fi";

/** Figma-exported icons (public/figma, same set as Explore) as masks, so they take the surrounding text colour. */
const fm = (name: FiName) =>
  function FigmaIcon({ size = 16, className = "" }: { size?: number; className?: string; strokeWidth?: number }) {
    return <FiMask name={name} size={size} color="currentColor" className={className} />;
  };
export const IChevDown = fm("chevronDown");
export const IClose = fm("x");
const IEye = fm("eyeSm");
const IHeart = fm("heartOutline");
const IStar = fm("star");
const IShare = fm("shareSm");
const IChevLeft = fm("chevL");
const IChevRight = fm("chevR");
const IWa = fm("whatsappSm");

/** Figma card action button: h 36, radius sm (8), padding 10, gap 6, Booking 13/600 */
const aBtn = "inline-flex h-9 items-center justify-center gap-1.5 rounded-lg px-2.5 text-[13px] font-semibold leading-none transition active:scale-[.98]";
const circleBtn = "grid h-9 w-9 place-items-center rounded-full bg-white shadow-[0_1px_4px_rgba(0,0,0,.2)] transition hover:scale-105";

export function Menu({ className = "", children }: { className?: string; children: React.ReactNode }) {
  return <div className={`absolute z-30 flex flex-col gap-0.5 rounded-[14px] border border-[#E2E8F0] bg-white p-2 shadow-[0_12px_28px_-6px_rgba(15,23,41,.16)] ${className}`}>{children}</div>;
}
export function MenuItem({ children, danger, on, live, tight, dot, onClick }: { children: React.ReactNode; danger?: boolean; on?: boolean; live?: boolean; tight?: boolean; dot?: string; onClick?: () => void }) {
  return (
    <button onClick={onClick} className={`flex w-full items-center gap-2.5 rounded-lg px-3 py-2.5 text-left text-sm font-medium ${tight ? "leading-[18px]" : "leading-5"} ${danger ? "text-[#DC2626] hover:bg-[#FEF2F2]" : on ? `bg-[#EAF7FF] ${live ? "text-[#00A3FF]" : "text-[#0F172A]"}` : "text-[#0F172A] hover:bg-[#F8FAFC]"}`}>
      {dot && <span className="h-2 w-2 rounded-full" style={{ background: dot }} />}
      {children}
    </button>
  );
}

const tone: Record<string, { bg: string; ic: string; fg: string; chip: string }> = {
  sky: { bg: "bg-[#F1F5F9]", ic: "bg-[#CCFAFF] text-[#0284D6]", fg: "", chip: "" },
  slate: { bg: "bg-[#F1F5F9]", ic: "bg-[#E0E7FF] text-[#6366F1]", fg: "", chip: "bg-[#E0F2FE] text-[#0284D6]" },
  cyan: { bg: "bg-[#E6FBFF]", ic: "bg-[#CCFAFF] text-[#0284D6]", fg: "", chip: "" },
  pink: { bg: "bg-[#FFE4E6]", ic: "bg-[#FECDD3] text-[#E11D48]", fg: "", chip: "bg-[#FECDD3] text-[#E11D48]" },
  amber: { bg: "bg-[#FFF7E0]", ic: "bg-[#FFEDD5] text-[#EA580C]", fg: "", chip: "bg-[#FFEDD5] text-[#C2410C]" },
  green: { bg: "bg-[#E8FBEF]", ic: "bg-[#DCFCE7] text-[#16A34A]", fg: "", chip: "bg-[#DCFCE7] text-[#16A34A]" },
  amber2: { bg: "bg-[#F1F5F9]", ic: "bg-[#FFEDD5] text-[#EA580C]", fg: "", chip: "bg-[#FFEDD5] text-[#C2410C]" },
  rose: { bg: "bg-[#FFE4E6]", ic: "bg-[#FECDD3] text-[#E11D48]", fg: "", chip: "bg-white text-[#475569]" },
  slate2: { bg: "bg-[#F1F5F9]", ic: "bg-[#E0E7FF] text-[#6366F1]", fg: "", chip: "" },
};
/** Figma metric tiles: [fill, 1px border] */
const fills: Record<string, [string, string]> = {
  views: ["#F1F5F9", "#CBD5E1"], clicks: ["#F1F5F9", "#E7E7E7"], ctr: ["#EBFEFF", "#CBD5E1"], likes: ["#FCE7F3", "#FAC6CB"], calls: ["#F1F5F9", "#FCD9BA"],
  wa: ["#F1F5F9", "#CBD5E1"], boost: ["#F1F5F9", "#FBE8B6"], cpc: ["#FCE7F3", "#E7E7E7"], days: ["#F1F5F9", "#E2E8F0"],
};
const statIcon = { views: IEye, clicks: ICursor, ctr: IPercent, likes: IHeart, calls: IPhone, wa: IWa, boost: IStar, cpc: ITarget, days: IClock } as const;

export function Stats() {
  const [range, setRange] = useState("Last 30 days");
  return (
    <div className="px-5 pb-5 pt-4">
      <div className="flex items-center gap-3">
        <span className="text-[13px] font-bold leading-none text-[#0F172A]">Listing statistics</span>
        <button onClick={() => setRange((r) => (r === "Last 30 days" ? "Last 7 days" : "Last 30 days"))} className="flex h-8 items-center gap-1.5 rounded-full border border-[#CBD5E1] bg-white px-3 text-xs font-semibold text-[#0F172A]"><IClock size={13} /> {range} <IChevDown size={13} /></button>
      </div>
      <div className="mt-3 grid grid-cols-3 gap-2.5">
        {adStats.map((s) => {
          const t = tone[s.tone];
          const Ic = statIcon[s.id as keyof typeof statIcon];
          return (
            <div key={s.id} className="flex h-[58px] items-center gap-2.5 rounded-[10px] border px-3" style={{ background: fills[s.id][0], borderColor: fills[s.id][1] }}>
              <span className={`grid h-7 w-7 shrink-0 place-items-center rounded-lg ${t.ic}`}><Ic size={14} /></span>
              <span className="flex flex-1 flex-col"><b className="text-base font-bold leading-5 text-[#0F172A]">{s.v}</b><span className="text-xs font-medium leading-4 text-[#475569]">{s.label}</span></span>
              {s.chip && <span className={`rounded-full px-1.5 py-[1px] text-[11px] font-semibold ${t.chip}`}>{s.chip}</span>}
            </div>
          );
        })}
      </div>
    </div>
  );
}

export const statusOpts = [
  { id: "pending", label: "Pending", c: "#EA580C" },
  { id: "live", label: "Live", c: "#16A34A" },
  { id: "sold", label: "Sold / rented", c: "#ECC506" },
  { id: "nr", label: "Not relevant", c: "#475569" },
] as const;
export const stepOpts = [
  { id: "Planning", c: "#EA580C" },
  { id: "Marketing", c: "#16A34A" },
  { id: "Occupation", c: "#ECC506" },
  { id: "Sold", c: "#475569" },
] as const;

export type MenuId = null | "more" | "status" | "step";

export function MyAdCard({
  kind,
  status,
  step,
  price,
  tag,
  initialMenu,
  onStatus,
  onStep,
  onMore,
}: {
  kind: "listing" | "project";
  status: string;
  step: string;
  price: string;
  tag: string;
  initialMenu: MenuId;
  onStatus: (id: string) => void;
  onStep: (id: string) => void;
  onMore: (action: string) => void;
}) {
  const [menu, setMenu] = useState<MenuId>(initialMenu);
  const ref = useRef<HTMLDivElement>(null);
  useClickOutside(ref, () => setMenu(null), menu !== null);
  const project = kind === "project";
  const st = statusOpts.find((s) => s.id === status) ?? statusOpts[1];
  const sp = stepOpts.find((s) => s.id === step) ?? stepOpts[1];
  const [gi, setGi] = useState(0);
  const photos = [photoSrc.green, photoSrc.sunset, photoSrc.interior];

  return (
    <article ref={ref} className="relative rounded-lg border border-[#E2E8F0] bg-white">
      <div className="flex gap-4 p-3">
        <div className="relative h-[215px] w-[200px] shrink-0 overflow-hidden rounded-lg">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={photos[gi]} alt="" className="h-full w-full object-cover" />
          {!project && (
            <div className="absolute left-2.5 top-2.5 flex flex-col gap-2">
              <button aria-label="Roommates" className={circleBtn}><Fi name="users" size={16} /></button>
              <button aria-label="Agency" className={circleBtn}><Fi name="doc" size={16} /></button>
            </div>
          )}
          <button aria-label="Map" className={`${circleBtn} absolute right-2.5 top-2.5`}><Fi name="mapDark" size={16} /></button>
          <button aria-label="Previous photo" onClick={() => setGi((i) => (i + photos.length - 1) % photos.length)} className="absolute left-2 top-1/2 grid h-7 w-7 -translate-y-1/2 place-items-center rounded-full bg-black/40 text-white hover:bg-black/55"><IChevLeft size={14} /></button>
          <button aria-label="Next photo" onClick={() => setGi((i) => (i + 1) % photos.length)} className="absolute right-2 top-1/2 grid h-7 w-7 -translate-y-1/2 place-items-center rounded-full bg-black/40 text-white hover:bg-black/55"><IChevRight size={14} /></button>
          <span className={`absolute bottom-2.5 left-2.5 flex h-7 items-center gap-1.5 rounded-full px-2.5 text-xs font-bold leading-4 ${project ? "bg-[#EDE9FE] text-[#804DD9]" : "bg-[#DCFCE7] text-[#166534]"}`}>
            <IBuilding size={12} /> {project ? "Project ad" : "Listing ad"}
          </span>
        </div>

        <div className="flex min-w-0 flex-1 flex-col">
          <h3 className="text-xl font-bold leading-7 text-[#0F172A]">{project ? "Project · 123 Yefet Street" : "Apartment · 346 Jacob Street"}</h3>
          <div className="mt-1 text-xs font-bold leading-[18px] text-[#01A3FE]">{project ? "123 Yefet Street, Tel Aviv, Israel" : "Neve Tzedek, Tel Aviv"}</div>
          <div className="mt-2.5 flex h-9 w-fit items-center gap-4 rounded-lg border-[.8px] border-[#E7E7E7] px-3 text-xs text-[#0F172A]">
            {project ? (
              <>
                <span className="flex items-center gap-1.5"><Fi name="roomsSm" size={14} /> 3–4 rooms</span>
                <span className="flex items-center gap-1.5"><Fi name="sqmSm" size={14} /> 62% sold</span>
                <span className="flex items-center gap-1.5"><ILayers size={14} /> 18% left</span>
              </>
            ) : (
              <>
                <span className="flex items-center gap-1.5"><Fi name="roomsSm" size={14} /> 1 Room</span>
                <span className="flex items-center gap-1.5"><Fi name="sqmSm" size={14} /> 45 Sqm</span>
                <span className="flex items-center gap-1.5"><Fi name="floorSm" size={14} /> 3/7 Floor</span>
              </>
            )}
          </div>
          <div className="mt-3 flex items-center gap-2.5">
            <span className="text-[28px] font-bold leading-9 text-[#0F172A]">{project ? "From $850,000" : price}</span>
            {!project && <span className="flex h-6 items-center gap-1 rounded-full bg-[#E6F6FF] px-2.5 text-xs font-bold leading-[18px] text-[#01A3FE]">{tag} <IChevDown size={11} /></span>}
          </div>
          {project ? (
            <>
              <div className="text-xs leading-[18px] text-[#475569]">Stage: {step}</div>
              <div className="mt-3 flex flex-col gap-1.5 rounded-lg border-[.8px] border-[#E7E7E7] bg-[#F8FAFC] px-3 py-2.5 text-xs">
                {([[<IBuilding key="a" size={12} />, "Developer", "Delta Cartel"], [<IUser key="b" size={12} />, "Advertiser", "Ishfaq Ahmed · Agent"], [<IClock key="c" size={12} />, "Published", "12 Jun 2025 · 10:42"]] as const).map(([ic, l, v]) => (
                  <div key={l} className="flex items-center gap-2"><span className="text-[#475569]">{ic}</span><span className="w-[70px] text-[#475569]">{l}</span><b className="font-semibold text-[#0F172A]">{v}</b></div>
                ))}
              </div>
            </>
          ) : (
            <>
              <div className="text-xs leading-[18px] text-[#475569]">Published: 07 Feb 2026</div>
              <div className="my-3 h-px bg-[#E7E7E7]" />
              <div className="flex flex-col gap-1.5 text-[13px] font-medium text-[#63748B]">
                <span className="flex items-center gap-2"><IClock size={13} /> Updated 2 days ago</span>
                <span className="flex items-center gap-2"><ICalendar size={13} /> Expires in 18 days · renew anytime</span>
              </div>
            </>
          )}
        </div>
      </div>

      <div className="relative flex h-[60px] items-center gap-2.5 border-t border-[#E2E8F0] bg-[#F8FAFC] px-3">
        <div className="relative">
          <button onClick={() => setMenu(menu === "status" || menu === "step" ? null : project ? "step" : "status")} className={`${aBtn} border border-[#E2E8F0] bg-white text-[#0F172A] hover:bg-[#F8FAFC]`}>
            <span className="h-2 w-2 rounded-full" style={{ background: project ? sp.c : st.c }} /> {project ? step : st.label} <IChevDown size={13} />
          </button>
          {menu === "status" && (
            <Menu className="left-0 top-[44px] w-[200px] !rounded-xl !p-1.5">
              {statusOpts.map((o) => <MenuItem key={o.id} dot={o.c} live tight on={o.id === status} onClick={() => { onStatus(o.id); setMenu(null); }}>{o.label}</MenuItem>)}
              <div className="mx-0 my-0.5 h-px bg-[#E2E8F0]" />
              <MenuItem dot="#0284D6" tight onClick={() => setMenu(null)}>Freeze ad</MenuItem>
            </Menu>
          )}
          {menu === "step" && (
            <Menu className="left-0 top-[44px] w-[200px] !rounded-xl !p-1.5">
              {stepOpts.map((o) => <MenuItem key={o.id} dot={o.c} live tight on={o.id === step} onClick={() => { setMenu(null); if (o.id !== step) onStep(o.id); }}>{o.id}</MenuItem>)}
            </Menu>
          )}
        </div>
        {project ? (
          <>
            <button onClick={() => onMore("units")} className={`${aBtn} bg-[#01A3FE] text-white hover:bg-[#0284D6]`}><IStar size={13} /> Units management</button>
            <button className={`${aBtn} bg-[#01A3FE] text-white hover:bg-[#0284D6]`}><IShare size={13} /> Share project</button>
          </>
        ) : (
          <>
            <button disabled className={`${aBtn} cursor-not-allowed border border-[#E2E8F0] bg-white text-[#94A3B8]`}><IStar size={13} /> Boost · Soon</button>
            <button className={`${aBtn} bg-[#01A3FE] text-white hover:bg-[#0284D6]`}><FiMask name="arrowRight" size={13} color="#fff" /> Share listing</button>
          </>
        )}
        <div className="relative ml-auto">
          <button onClick={() => setMenu(menu === "more" ? null : "more")} className={`${aBtn} border border-[#E2E8F0] bg-white !font-medium text-[#0F172A] hover:bg-[#F8FAFC]`}>More actions <IChevDown size={13} /></button>
          {menu === "more" && (
            <Menu className="right-0 top-[44px] w-[220px]">
              {project ? (
                <>
                  <MenuItem on onClick={() => { setMenu(null); onMore("edit-project"); }}>Edit project</MenuItem>
                  <MenuItem onClick={() => { setMenu(null); onMore("units"); }}>Units management</MenuItem>
                  <MenuItem onClick={() => setMenu(null)}>Share</MenuItem>
                  <div className="my-0.5 h-px bg-[#E2E8F0]" />
                  <MenuItem danger onClick={() => { setMenu(null); onMore("delete-project"); }}>Delete project</MenuItem>
                </>
              ) : (
                <>
                  <MenuItem on onClick={() => setMenu(null)}>Edit listing</MenuItem>
                  <MenuItem onClick={() => setMenu(null)}>Duplicate</MenuItem>
                  <MenuItem onClick={() => { navigator.clipboard?.writeText(location.origin + "/property"); setMenu(null); }}>Share link</MenuItem>
                  <MenuItem onClick={() => setMenu(null)}>Archive</MenuItem>
                  <div className="my-0.5 h-px bg-[#E2E8F0]" />
                  <MenuItem danger onClick={() => { setMenu(null); onMore("delete-listing"); }}>Delete listing</MenuItem>
                </>
              )}
            </Menu>
          )}
        </div>
      </div>
      <Stats />
    </article>
  );
}
