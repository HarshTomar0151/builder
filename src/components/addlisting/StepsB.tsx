"use client";
/* eslint-disable @next/next/no-img-element */

import { useState } from "react";
import Link from "next/link";
import { access, allowed, conditions, countryCodes, leisure, pic, propertyTypes, saleIncludes, shelter, utilities } from "@/lib/addlisting-data";
import { Dumbbell, CalendarDays } from "@/components/ui/Icons";
import { AI, CheckBadge, Chip, Dd, Fm, Hero, IconCircle, L, MoneyInput, PlusCircle, Sw, Tip, cx, inputCls, secCard } from "./ui";
import { toggle, useWiz } from "./state";
import { RoomModal, CodeModal } from "./Modals";

/* ---------------------------------------------------------------- shared small pieces */
function Group({ label, req, hint, children }: { label: string; req?: boolean; hint?: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-2.5">
      <L req={req} hint={hint}>{label}</L>
      {children}
    </div>
  );
}

/** Dropdown row: fill × 44 (58 in the project flow), radius 12, border 1px #E2E8F0, fill #F8FAFC */
export function Row({ label, hint, req, h = 44, children }: { label: string; hint?: string; req?: boolean; h?: number; children: React.ReactNode }) {
  return (
    <div className="flex items-center justify-between rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-4" style={{ height: h }}>
      <L req={req} hint={hint}>{label}</L>
      {children}
    </div>
  );
}

export function Mini({ value, onChange, options, h = 28, w = 66, placeholder }: { value: string; onChange: (v: string) => void; options: string[]; h?: number; w?: number; placeholder?: string }) {
  return (
    <Dd
      value={value}
      onChange={onChange}
      options={options.map((o) => ({ v: o }))}
      placeholder={placeholder}
      className=""
      menuCls="max-h-[220px] overflow-y-auto !w-auto min-w-full !text-[13px]"
      rowCls="!h-8 !text-[13px]"
      btnStyle={{ height: h, width: w }}
      btnCls={cx("flex items-center justify-between rounded-lg border border-[#CBD5E1] bg-white pl-3 pr-2.5 text-left text-[13px] outline-none transition focus:border-[#01A3FE]", value && "font-bold")}
    />
  );
}
export function MiniNum({ value, onChange, suffix, h = 28, w = 66 }: { value: string; onChange: (v: string) => void; suffix?: string; h?: number; w?: number }) {
  return (
    <div className="flex items-center gap-1 rounded-lg border border-[#CBD5E1] bg-white px-2.5 transition focus-within:border-[#01A3FE]" style={{ height: h, width: w }}>
      <input value={value} onChange={(e) => onChange(e.target.value.replace(/\D/g, ""))} inputMode="numeric" className="min-w-0 flex-1 bg-transparent text-[13px] font-bold text-[#0F172A] outline-none" />
      {suffix && <span className="text-[11px] text-[#64748B]">{suffix}</span>}
    </div>
  );
}

export function Tile({ on, label, icon, onClick, h = 102 }: { on: boolean; label: string; icon: React.ReactNode; onClick: () => void; h?: number }) {
  return (
    <button
      type="button"
      aria-pressed={on}
      onClick={onClick}
      style={{ height: h }}
      className={cx(
        "relative flex flex-col items-center justify-center gap-2.5 rounded-xl px-2.5 py-4 text-center transition hover:-translate-y-px",
        on ? "border-2 border-[#01A3FE] bg-[#EBFEFF] shadow-[0_6px_16px_rgba(1,163,254,.18)]" : "border border-[#E2E8F0] bg-white hover:bg-[#F8FAFC]",
      )}
    >
      {on && <CheckBadge s={18} className="absolute right-1.5 top-1.5" />}
      <IconCircle on={on} s={40}>{icon}</IconCircle>
      <span className={cx("text-[13px] leading-[18px]", on ? "font-bold text-[#006CE4]" : "font-medium text-[#0F172A]")}>{label}</span>
    </button>
  );
}

const ptIcon: Record<string, React.ReactNode> = {
  Apartment: <AI n="building" s={18} />, "Private House": <AI n="home" s={18} />, Penthouse: <AI n="building" s={18} />,
  Villa: <AI n="home" s={18} />, Duplex: <AI n="layers" s={18} />, Studio: <AI n="building" s={18} />,
};
const condIcon: Record<string, React.ReactNode> = {
  "Brand New": <Fm name="sparkle" s={18} />, "New Building": <AI n="building" s={18} />, "Fully Renovated": <AI n="home" s={18} />,
  "Good Condition": <AI n="check" s={16} />, "Requires Renovation": <AI n="edit" s={18} />, "Under Construction": <AI n="clock" s={18} />,
};
export const featIcon: Record<string, React.ReactNode> = {
  "Swimming Pool": <Fm name="star" s={18} />, Gym: <AI n="user" s={18} />, "Fitness center": <Dumbbell size={18} />,
  "Mamad (in-apartment)": <AI n="home" s={18} />, "Mamak (floor)": <AI n="layers" s={18} />, "Shared shelter (building)": <AI n="building" s={18} />,
  "Step-free access": <AI n="stairs" s={18} />, "Wide hallways": <AI n="ruler" s={18} />, "Accessible bathroom": <AI n="user" s={18} />,
};

export const nums = (n: number, from = 1) => Array.from({ length: n }, (_, i) => String(i + from));

/* ---------------------------------------------------------------- 1.3 Property details */
export function DetailsStep() {
  const { s, set } = useWiz();
  return (
    <>
      <Hero icon={<AI n="building" s={26} c="#01A3FE" />} title="Tell us about the space" sub="Help potential buyers understand your property better" step={3} />
      <Group label="Property type" req>
        <div className="grid grid-cols-6 gap-2">{propertyTypes.map((t) => <Tile key={t} on={s.ptype === t} label={t} icon={ptIcon[t]} onClick={() => set({ ptype: t })} />)}</div>
      </Group>
      <Group label="Property condition" req>
        <div className="grid grid-cols-6 gap-2">{conditions.map((t) => <Tile key={t} on={s.cond === t} label={t} icon={condIcon[t]} onClick={() => set({ cond: t })} />)}</div>
      </Group>
      <Group label="Size and layout">
        <div className="flex flex-col gap-2">
          <Row label="Rooms" req><Mini value={s.rooms} onChange={(v) => set({ rooms: v })} options={nums(10)} /></Row>
          <Row label="Bathroom" hint="optional"><Mini value={s.bath} onChange={(v) => set({ bath: v })} options={nums(6)} /></Row>
          <Row label="Property size (m²)" req><MiniNum value={s.size} onChange={(v) => set({ size: v })} suffix="m²" /></Row>
          <Row label="Elevator number" hint="optional"><Mini value={s.elev} onChange={(v) => set({ elev: v })} options={nums(4, 0)} /></Row>
          <Row label="Parking" hint="optional"><Mini value={s.parking} onChange={(v) => set({ parking: v })} options={nums(6, 0)} /></Row>
          <Row label="Air directions" hint="optional"><Mini value={s.air} onChange={(v) => set({ air: v })} options={nums(4)} /></Row>
        </div>
      </Group>
      <Group label="Floors" hint="floor number / out of total floors">
        <div className="flex flex-col gap-2">
          <Row label="Floor number" req h={52}><MiniNum value={s.floor} onChange={(v) => set({ floor: v })} w={80} h={34} /></Row>
          <Row label="Out of total floors" req h={52}><MiniNum value={s.floors} onChange={(v) => set({ floors: v })} w={80} h={34} /></Row>
        </div>
      </Group>
      <Group label="Outdoor space" hint="optional">
        <div className="flex flex-col gap-2">
          <Row label="Balcony" hint="optional"><Sw on={s.balcony} onChange={(v) => set({ balcony: v })} label="Balcony" /></Row>
          <Row label="Garden" hint="optional"><Sw on={s.garden} onChange={(v) => set({ garden: v })} label="Garden" /></Row>
          {s.storage ? (
            <div className="flex flex-col gap-2.5 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-4 pb-3 pt-[13px]">
              <div className="flex items-center justify-between"><L hint="optional">Storage room</L><Sw on onChange={(v) => set({ storage: v })} label="Storage room" /></div>
              <div className="flex h-10 items-center gap-2 rounded-lg border-2 border-[#01A3FE] bg-white px-3 shadow-[0_0_0_3px_rgba(1,163,254,.15)]">
                <input value={s.storageSize} onChange={(e) => set({ storageSize: e.target.value.replace(/\D/g, "") })} autoFocus className="min-w-0 flex-1 bg-transparent text-sm font-medium text-[#0F172A] outline-none" />
                <span className="text-xs text-[#64748B]">m²</span>
              </div>
            </div>
          ) : (
            <Row label="Storage room" hint="optional"><Sw on={false} onChange={(v) => set({ storage: v })} label="Storage room" /></Row>
          )}
        </div>
      </Group>
      <Group label="Leisure" hint="optional">
        <div className="grid grid-cols-2 gap-2.5">{leisure.map((t) => <Tile key={t} h={100} on={s.leisure.includes(t)} label={t} icon={featIcon[t]} onClick={() => set({ leisure: toggle(s.leisure, t) })} />)}</div>
      </Group>
      <Group label="Shelter" hint="optional">
        <div className="grid grid-cols-3 gap-2.5">{shelter.map((t) => <Tile key={t} h={100} on={s.shelter.includes(t)} label={t} icon={featIcon[t]} onClick={() => set({ shelter: toggle(s.shelter, t) })} />)}</div>
      </Group>
      <Group label="Accessibility" hint="optional">
        <div className="grid grid-cols-3 gap-2.5">{access.map((t) => <Tile key={t} h={100} on={s.access.includes(t)} label={t} icon={featIcon[t]} onClick={() => set({ access: toggle(s.access, t) })} />)}</div>
      </Group>
    </>
  );
}

/* ---------------------------------------------------------------- 1.11 Room layout */
export function RoomsStep() {
  const { s, set, q } = useWiz();
  const m = q.get("modal");
  const [modal, setModal] = useState<"add" | string | null>(m === "room" || m === "room-type" ? "add" : null);
  const editing = s.roomList.find((r) => r.id === modal);
  const col = ["/figma/addlisting/room-kit.png", "/figma/addlisting/room-bed.png", "/figma/addlisting/room-bal.png"];
  return (
    <>
      <Hero icon={<img src="/figma/addlisting/wrap-12.svg" alt="" width={60} height={60} className="shrink-0" />} title="Room layout" sub="Define the rooms in your property and assign photos" step={7} />
      <button type="button" onClick={() => setModal("add")} className="flex h-[71px] items-center justify-center gap-2.5 rounded-[14px] border-[1.5px] border-dashed border-[#01A3FE] bg-[#F8FAFC] py-5 text-sm font-bold leading-5 text-[#006CE4] transition hover:bg-[#EAF7FF]">
        <PlusCircle /> {s.roomList.length ? "Add another room" : "Add room"}
      </button>
      {s.roomList.length === 0 ? (
        <div className="flex flex-col items-center gap-3 rounded-2xl border border-[#E2E8F0] bg-white px-6 pb-6 pt-6 text-center">
          <div className="flex items-end gap-2.5">
            <img src={col[0]} alt="" className="h-[84px] w-[134px] rounded-xl object-cover" />
            <img src={col[1]} alt="" className="h-[104px] w-[148px] rounded-xl object-cover shadow-[0_6px_16px_rgba(15,23,41,.16)]" />
            <img src={col[2]} alt="" className="h-[84px] w-[134px] rounded-xl object-cover" />
          </div>
          <div className="mt-1 text-lg font-bold leading-7 text-[#0F172A]">Show buyers every room</div>
          <p className="max-w-[520px] text-[13px] leading-4 text-[#475569]">Add a photo for each room — a cozy bedroom, the kitchen, the balcony — and they will all appear here as a collage.</p>
        </div>
      ) : (
        <div className={`${secCard} flex flex-col gap-3`}>
          <div className="text-[15px] font-bold leading-5 text-[#0F172A]">Added rooms ({s.roomList.length})</div>
          {s.roomList.map((r) => (
            <div key={r.id} className="flex items-center gap-4 rounded-xl border border-[#E7E7E7] p-3">
              <span className="relative h-12 w-12 shrink-0 overflow-hidden rounded-xl bg-[#F1F5F9]">{r.photos[0] && <img src={r.photos[0]} alt="" className="h-full w-full object-cover" />}</span>
              <div className="min-w-0 flex-1">
                <div className="text-[15px] font-bold leading-5 text-[#0F172A]">{r.name}</div>
                <div className="truncate text-xs leading-[18px] text-[#475569]">{[`${r.photos.length} photo${r.photos.length === 1 ? "" : "s"}`, r.window && `Window: ${r.window}`, r.features.slice(0, 3).join(", ")].filter(Boolean).join(" · ")}</div>
              </div>
              <button type="button" onClick={() => setModal(r.id)} className="inline-flex h-8 items-center gap-1.5 rounded-full border border-[#E2E8F0] px-3.5 text-xs font-bold text-[#0284D6] transition hover:bg-[#F8FAFC]"><AI n="edit" s={13} c="#0284D6" /> Edit</button>
              <button type="button" aria-label={`Delete ${r.name}`} onClick={() => set({ roomList: s.roomList.filter((x) => x.id !== r.id) })} className="grid h-8 w-8 place-items-center rounded-lg bg-[#FEE2E2] transition hover:bg-[#FECACA]"><AI n="trash" s={15} c="#EF4444" /></button>
            </div>
          ))}
        </div>
      )}
      {modal && (
        <RoomModal
          key={modal}
          initial={editing}
          openType={m === "room-type" && modal === "add"}
          onClose={() => setModal(null)}
          onSave={(r) => { set({ roomList: editing ? s.roomList.map((x) => (x.id === r.id ? r : x)) : [...s.roomList, r] }); setModal(null); }}
        />
      )}
    </>
  );
}

/* ---------------------------------------------------------------- 1.12 Pricing */
function Option({ on, onToggle, icon, title, desc, soon, children }: { on: boolean; onToggle?: (v: boolean) => void; icon: React.ReactNode; title: string; desc: string; soon?: boolean; children?: React.ReactNode }) {
  return (
    <div className={cx("rounded-2xl bg-white transition", on ? "border-2 border-[#01A3FE] shadow-[0_8px_24px_rgba(1,163,254,.15)]" : "border border-[#E2E8F0]", soon && "!bg-[#F8FAFC]")}>
      <div className={cx("flex min-h-[76px] items-center gap-3.5 rounded-t-2xl px-[18px] py-4", on && "bg-gradient-to-b from-[#EAF7FF] to-white")}>
        {typeof icon === "string" ? <img src={`/figma/addlisting/${icon}.svg`} alt="" width={40} height={40} className="shrink-0" /> : <IconCircle on={on} s={40}>{icon}</IconCircle>}
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-2 text-[15px] font-bold leading-5 text-[#0F172A]">
            {title}
            {soon && <span className="rounded-full bg-[#FFEDD5] px-2 py-0.5 text-[11px] font-normal leading-4 text-[#915905]">Coming soon</span>}
          </div>
          <div className="text-xs leading-[18px] text-[#475569]">{desc}</div>
        </div>
        <Sw on={on} onChange={onToggle} disabled={soon} label={title} />
      </div>
      {on && children && <div className="flex flex-col gap-5 px-6 pb-6 pt-4">{children}</div>}
    </div>
  );
}
const SubToggle = ({ label, on, onChange }: { label: string; on: boolean; onChange: (v: boolean) => void }) => (
  <div className="flex items-center justify-between"><L>{label}</L><Sw on={on} onChange={onChange} label={label} /></div>
);

export function PricingStep() {
  const { s, set } = useWiz();
  const petIcon = (n: string) => <img src={`/figma/addlisting/wrap-${n === "Smoking" ? 15 : n === "Subletting" ? 16 : n === "Airbnb friendly" ? 17 : n === "All pets" ? 19 : 18}.svg`} alt="" width={40} height={40} className="shrink-0" />;
  return (
    <>
      <Hero icon={<img src="/figma/addlisting/wrap-13.svg" alt="" width={60} height={60} className="shrink-0" />} title="How do you want to list it?" sub="You can select multiple options to reach more potential buyers" step={8} />
      <Tip title="Reach more people">Switch on every option that fits. You can list the same property for rent and sale.</Tip>
      <div className="flex flex-col gap-4">
        <Option on={s.sale} onToggle={(v) => set({ sale: v })} icon={s.sale ? "wrap-25" : "wrap-14"} title="For sale" desc="Sell your property">
          <SubToggle label="Is the price negotiable?" on={s.saleNeg} onChange={(v) => set({ saleNeg: v })} />
          <div className="flex flex-col gap-2"><L req>Asking price</L><MoneyInput value={s.saleAsk} onChange={(v) => set({ saleAsk: v })} placeholder="e.g. 2,500,000" cur={s.cur} onCur={(v) => set({ cur: v })} /></div>
          <div className="flex flex-col gap-2.5">
            <L>What is included in the sale?</L>
            <div className="flex flex-wrap gap-2">{saleIncludes.map((u) => <Chip key={u} check on={s.saleInc.includes(u)} onClick={() => set({ saleInc: toggle(s.saleInc, u) })}>{u}</Chip>)}</div>
          </div>
        </Option>
        <Option on={s.rent} onToggle={(v) => set({ rent: v })} icon={<CalendarDays size={18} />} title="For rent" desc="1 year+ rental period">
          <SubToggle label="Is this a shared property?" on={s.shared} onChange={(v) => set({ shared: v })} />
          {s.shared && (
            <div className="grid grid-cols-2 gap-4">
              <div className="flex flex-col gap-2"><L req>Gender of roommates</L>
                <Dd value={s.gender} onChange={(v) => set({ gender: v })} placeholder="Select" options={[{ v: "Male" }, { v: "Female" }, { v: "Any" }]} /></div>
              <label className="flex flex-col gap-2"><L req>What is the maximum number of roommates?</L>
                <input value={s.maxMates} onChange={(e) => set({ maxMates: e.target.value.replace(/\D/g, "") })} placeholder="e.g. 2" className={inputCls} /></label>
            </div>
          )}
          <div className="flex flex-col gap-2"><L req>Price per month</L><MoneyInput value={s.rentPrice} onChange={(v) => set({ rentPrice: v })} placeholder="/ month" cur={s.cur} onCur={(v) => set({ cur: v })} /></div>
          <div className="flex flex-col gap-2.5">
            <L>What utilities are included in the rent price?</L>
            <div className="flex flex-wrap gap-2">{utilities.map((u) => <Chip key={u} check on={s.utils.includes(u)} onClick={() => set({ utils: toggle(s.utils, u) })}>{u}</Chip>)}</div>
          </div>
          <div className="flex flex-col gap-2.5">
            <L>What&apos;s allowed</L>
            <div className="grid grid-cols-3 gap-3">
              {allowed.map((a) => {
                const off = s.allowedOff.includes(a);
                return (
                  <button key={a} type="button" onClick={() => set({ allowedOff: toggle(s.allowedOff, a) })} className="flex h-[122px] flex-col items-center justify-center gap-2 rounded-xl border border-[#E2E8F0] bg-white text-center transition hover:bg-[#F8FAFC] active:scale-[.98]">
                    {petIcon(a)}
                    <span className="text-[13px] font-medium leading-[18px] text-[#0F172A]">{a}</span>
                    <span className={cx("text-xs leading-[18px]", off ? "text-[#DC2626]" : "text-[#475569]")}>{off ? "Not allowed" : "Allowed"}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </Option>
        <Option on={false} soon icon="wrap-2" title="Short term rental" desc="1–11 months rental period" />
        <Option on={false} soon icon="wrap-3" title="Sublet" desc="Let someone take over your rental" />
      </div>
    </>
  );
}

/* ---------------------------------------------------------------- 1.13 Extra payments */
function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return <div className={`${secCard} flex flex-col gap-4`}><h3 className="text-[17px] font-bold leading-6 text-[#0F172A]">{title}</h3>{children}</div>;
}
function Choice({ on, onClick, icon, title, desc }: { on: boolean; onClick: () => void; icon: React.ReactNode; title: string; desc: string }) {
  return (
    <button type="button" aria-pressed={on} onClick={onClick} className={cx("flex h-[84px] items-center gap-3 rounded-2xl px-4 text-left transition hover:-translate-y-px", on ? "border-2 border-[#01A3FE] bg-[#EBFEFF] shadow-[0_6px_16px_rgba(1,163,254,.18)]" : "border border-[#E2E8F0] bg-white hover:bg-[#F8FAFC]")}>
      <IconCircle on={on} s={40}>{icon}</IconCircle>
      <span><span className="block text-sm font-bold leading-5 text-[#0F172A]">{title}</span><span className="block text-xs leading-[18px] text-[#475569]">{desc}</span></span>
    </button>
  );
}

export function ExtraStep() {
  const { s, set } = useWiz();
  return (
    <>
      <Hero icon={<img src="/figma/addlisting/wrap-20.svg" alt="" width={60} height={60} className="shrink-0" />} title="Extra payments" sub="Help buyers understand all costs involved" step={9} />
      <Tip title="Be upfront">Clear costs build trust and mean fewer questions later.</Tip>
      <Section title="Agency fees">
        <div className="grid grid-cols-2 gap-4">
          <Choice on={s.agency === "fee"} onClick={() => set({ agency: "fee" })} icon={<Fm name="key" s={18} />} title="Agency fee" desc="Brokerage fee applies" />
          <Choice on={s.agency === "private"} onClick={() => set({ agency: "private" })} icon={<AI n="home" s={18} />} title="Private listing" desc="No agency involved" />
        </div>
        {s.agency === "fee" && (
          <>
            <div className="flex flex-col gap-2">
              <L>Agent fee type</L>
              <div className="flex gap-2">{(["Monthly", "Fixed price"] as const).map((t) => <Chip key={t} check on={s.feeType === t} onClick={() => set({ feeType: t })}>{t}</Chip>)}</div>
            </div>
            <div className="flex flex-col gap-2"><L req>Agency fee amount</L>
              <MoneyInput value={s.feeAmt} onChange={(v) => set({ feeAmt: v })} placeholder="e.g. 1 month rent" cur={s.cur} onCur={(v) => set({ cur: v })} /></div>
            <div className="flex items-center justify-between"><span className="text-[13px] font-medium text-[#0F172A]">Flexible · price can be negotiated</span><Sw on={s.flexible} onChange={(v) => set({ flexible: v })} label="Flexible" /></div>
          </>
        )}
      </Section>
      <Section title="Property tax">
        <div className="flex flex-col gap-2"><L req>Per 2 months</L><MoneyInput value={s.tax} onChange={(v) => set({ tax: v })} cur={s.cur} onCur={(v) => set({ cur: v })} /></div>
      </Section>
      <Section title="Monthly HOA">
        <div className="flex h-[72px] items-center gap-3 rounded-2xl border border-[#E2E8F0] px-4">
          {s.privateHouse ? <img src="/figma/addlisting/wrap-6.svg" alt="" width={40} height={40} className="shrink-0" /> : <IconCircle s={40}><AI n="home" s={18} /></IconCircle>}
          <div className="flex-1"><div className="text-sm font-bold leading-5 text-[#0F172A]">This is a private house</div><div className="text-xs leading-[18px] text-[#475569]">No monthly HOA</div></div>
          <Sw on={s.privateHouse} onChange={(v) => set({ privateHouse: v })} label="Private house" />
        </div>
        {!s.privateHouse && <div className="flex flex-col gap-2"><L req>Per 1 month</L><MoneyInput value={s.hoa} onChange={(v) => set({ hoa: v })} cur={s.cur} onCur={(v) => set({ cur: v })} /></div>}
      </Section>
    </>
  );
}

/* ---------------------------------------------------------------- 1.14 Review */
export function ReviewStep() {
  const { s, set, go, q } = useWiz();
  const project = s.flow === "project";
  const [code, setCode] = useState(q.get("modal") === "code");
  const cc = countryCodes.find((c) => c.c === s.cc) ?? countryCodes[0];
  const digits = s.phone.replace(/\D/g, "");
  const price = project ? { big: "From ₪1.9M", unit: "/ unit", tag: "Off-plan" } : s.sale && !s.rent ? { big: `₪${s.saleAsk || "2,500,000"}`, unit: "", tag: "For sale" } : { big: `₪${s.rentPrice || "5,000"}`, unit: "/ month", tag: "Long term" };
  const addr = project ? "Gordon Heights, Tel Aviv" : `${s.house}, ${s.street}, ${s.city}`;
  const meta = project ? [["bed", "3 buildings"], ["ruler", "240 units"], ["stairs", "Ready 2027"]] : [["bed", `${s.rooms} rooms`], ["ruler", `${s.size} m²`], ["stairs", `Floor ${s.floor}`]];
  const editing = !s.verified || s.changing;
  return (
    <>
      <Hero icon={<AI n="check" s={26} c="#01A3FE" />} title="Almost there!" sub="Review your details and add your contact info" step={10} />
      <div className="flex items-center gap-5 rounded-2xl border border-[#E2E8F0] bg-white p-5 shadow-[0_6px_18px_rgba(15,23,41,.06)]">
        <img src={s.cover ?? s.photos[0]?.src ?? pic.living} alt="" className="h-[104px] w-[150px] shrink-0 rounded-xl object-cover" />
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-2"><span className="text-2xl font-bold leading-8 text-[#0F172A]">{price.big}</span>{price.unit && <span className="text-[13px] text-[#475569]">{price.unit}</span>}<span className="rounded-full px-2.5 py-0.5 text-[10px] font-bold leading-[13px] text-white" style={{ background: "linear-gradient(90deg,#01A3FE,#0A78E0)" }}>{price.tag}</span></div>
          <div className="mt-1 flex items-center gap-1.5 text-sm font-medium leading-5 text-[#0F172A]"><Fm name="pin" s={14} c="#01A3FE" /> {addr}</div>
          <div className="mt-1.5 flex items-center gap-4 text-xs leading-[18px] text-[#475569]">{meta.map(([ic, t]) => <span key={t} className="inline-flex items-center gap-1.5"><AI n={ic} s={16} c="#475569" /> {t}</span>)}</div>
        </div>
        <button type="button" onClick={() => go(project ? 7 : 3)} className="inline-flex h-[33px] w-[73px] items-center justify-center gap-1.5 self-start rounded-full border border-[#CBD5E1] px-3.5 text-xs font-medium text-[#0F172A] transition hover:bg-[#F8FAFC]"><AI n="edit" s={13} c="#0F172A" /> Edit</button>
      </div>
      <div className={`${secCard} flex flex-col gap-4`}>
        <h3 className="text-[17px] font-bold leading-6 text-[#0F172A]">{project ? "How should buyers contact you?" : "How should tenants contact you?"}</h3>
        <div className="flex flex-col gap-2">
          <L req>Phone number</L>
          <div className="flex gap-3">
            <div className={cx("flex h-[52px] flex-1 items-center rounded-xl border bg-white pl-3 pr-3 transition", editing ? "border-[#01A3FE] shadow-[0_0_0_1px_#01A3FE,0_0_0_4px_rgba(1,163,254,.22)]" : "border-[#E2E8F0]")}>
              <Dd
                value={s.cc}
                onChange={(v) => set({ cc: v })}
                options={countryCodes.map((c) => { const on = c.c === s.cc; return { v: c.c, label: <span className="flex w-full items-center gap-2.5 text-[13px]"><span className={cx("w-5 text-[11px] font-bold", on ? "text-[#0F172A]" : "text-[#475569]")}>{c.c}</span><span className={cx("flex-1", on ? "font-bold text-[#0F172A]" : "text-[#0F172A]")}>{c.n}</span><span className={on ? "font-bold text-[#0284D6]" : "text-[#475569]"}>{c.d}</span></span> }; })}
                render={() => `${cc.c} ${cc.d}`}
                disabled={!editing}
                forceOpen={q.get("modal") === "cc"}
                className="shrink-0 border-r border-[#E2E8F0] pr-3"
                btnCls="flex h-[30px] items-center gap-1.5 text-[15px] font-bold text-[#01A3FE]"
                menuCls="!w-[300px] !-left-3 !mt-[10px] !shadow-[0_10px_28px_rgba(15,23,41,.14)]" rowCls="!h-8 !rounded-lg !px-2.5"
              />
              <input
                value={s.phone}
                readOnly={!editing}
                onChange={(e) => set({ phone: e.target.value.replace(/[^\d\- ]/g, "") })}
                placeholder="000-000-0000"
                className="ml-3 min-w-0 flex-1 bg-transparent text-[15px] text-[#0F172A] outline-none placeholder:text-[#94A3B8]"
              />
              {!editing && <span className="rounded-full bg-[#DCFCE7] px-3 py-1 text-xs font-bold leading-4 text-[#16A34A]">Verified</span>}
            </div>
            {editing ? (
              <button type="button" disabled={digits.length < 7} onClick={() => setCode(true)} className="h-[52px] rounded-full bg-[#01A3FE] px-6 text-sm font-bold text-white shadow-[0_6px_14px_rgba(1,163,254,.3)] transition hover:bg-[#0284D6] active:scale-[.98] disabled:bg-[#F1F5F9] disabled:text-[#94A3B8] disabled:shadow-none">Send code</button>
            ) : (
              <button type="button" onClick={() => set({ changing: true, phone: "" })} className="h-[52px] rounded-full border border-[#CBD5E1] bg-white px-6 text-sm font-medium text-[#0F172A] transition hover:bg-[#F8FAFC]">Change number</button>
            )}
          </div>
          <p className="text-xs leading-[18px] text-[#475569]">
            {!editing ? "This is the verified number from your profile. Use “Change number” if buyers should reach you on a different one." : s.changing ? "We will text a 6-digit code to the new number. Your profile number stays as it is until you confirm." : "Not a mobile? You can enter an office or short code too, e.g. +7070."}
          </p>
        </div>
        <div className="flex h-[78px] items-center gap-4 rounded-2xl border border-[#E2E8F0] px-5">
          <IconCircle s={40}><AI n="message" s={18} /></IconCircle>
          <div className="min-w-0 flex-1"><div className="text-[15px] font-bold leading-5 text-[#0F172A]">Use this number for WhatsApp</div><div className="text-xs leading-[18px] text-[#475569]">Enable direct WhatsApp messaging (recommended)</div></div>
          <Sw on={s.wa} onChange={(v) => set({ wa: v })} label="Use this number for WhatsApp" />
        </div>
        <button type="button" className="inline-flex w-fit items-center gap-2 text-[13px] font-bold leading-[18px] text-[#006CE4] hover:underline"><span className="grid h-[22px] w-[22px] place-items-center rounded-full bg-[#F1F5F9]"><Fm name="plusSm" s={10} c="#006CE4" /></span> Add another WhatsApp number</button>
      </div>
      <Tip title="Why we verify">{project ? "Your number is verified once, on your profile. Next time you only confirm it or change it." : "A quick one-time code confirms your number so people can trust your listing."}</Tip>
      {code && <CodeModal phone={`+972 ${s.phone || "52-765-4321"}`} initial={q.get("modal") === "code" ? "482" : ""} onClose={() => setCode(false)} onVerify={() => { set({ verified: true, changing: false }); setCode(false); }} />}
    </>
  );
}

/* ---------------------------------------------------------------- 1.15 Submitted */
export function SubmittedStep({ onAnother }: { onAnother: () => void }) {
  const { s } = useWiz();
  const project = s.flow === "project";
  const what = project ? "project" : "listing";
  const sub = project ? "Gordon Heights, Tel Aviv · from ₪1.9M" : `${s.house}, ${s.street}, ${s.city} · ₪${s.rentPrice || "5,000"} / month`;
  const shots = [pic.building, pic.living, pic.kitchen];
  return (
    <>
      <div className="flex items-center gap-[18px] rounded-[18px] border border-[#DCFCE7] bg-[#DCFCE7] px-7 py-[26px]">
        <img src="/figma/addlisting/wrap-21.svg" alt="" width={60} height={60} className="shrink-0" />
        <div className="flex-1"><h1 className="text-[26px] font-bold leading-8 text-[#0F172A]">You&apos;re all set!</h1><p className="text-sm leading-5 text-[#475569]">{project ? "Thank you! Your project is now under review, and we’ll be in touch soon with the next step. Once approved, it goes live within 24 hours." : "Thank you! Your listing is now under review, and we’ll be in touch soon with the next step."}</p></div>
        <span className="grid h-[27px] w-14 place-items-center rounded-full bg-[#DCFCE7]/20 text-xs font-bold leading-[18px] text-[#16A34A]">Done</span>
      </div>
      <div className="flex flex-col items-center gap-4 rounded-[18px] border border-[#DCFCE7] bg-white px-8 py-9">
        <div className="flex items-end gap-3">
          <img src={shots[0]} alt="" className="h-[98px] w-[138px] rounded-2xl object-cover shadow-[0_6px_16px_rgba(15,23,41,.12)]" />
          <img src={shots[1]} alt="" className="h-[114px] w-[150px] rounded-2xl object-cover shadow-[0_6px_16px_rgba(15,23,41,.18)]" />
          <img src={shots[2]} alt="" className="h-[98px] w-[138px] rounded-2xl object-cover shadow-[0_6px_16px_rgba(15,23,41,.12)]" />
        </div>
        <span className="mt-2 grid h-[88px] w-[88px] place-items-center rounded-full bg-[#16A34A]/15"><span className="grid h-16 w-16 place-items-center rounded-full bg-[#16A34A]"><AI n="check" s={28} c="#fff" /></span></span>
        <h2 className="mt-1 text-[22px] font-bold leading-7 text-[#0F172A]">We&apos;re reviewing your {what}</h2>
        <p className="text-sm font-medium leading-5 text-[#475569]">{sub}</p>
        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#DCFCE7] px-3 py-1 text-xs font-bold leading-[18px] text-[#16A34A]"><AI n="clock" s={13} c="#16A34A" /> Live within 24 hours once approved</span>
        <div className="mt-2 flex gap-3">
          <Link href="/my-ads" className="inline-flex h-[51px] items-center gap-2 rounded-full bg-[#01A3FE] px-[26px] text-[15px] font-bold text-white transition hover:bg-[#0284D6] active:scale-[.98]">Check ad status <Fm name="arrowRight" s={16} c="#fff" /></Link>
          <button type="button" onClick={onAnother} className="inline-flex h-12 items-center gap-2 rounded-full border border-[#CBD5E1] bg-white px-6 text-sm font-medium text-[#0F172A] transition hover:bg-[#F8FAFC] active:scale-[.98]"><Fm name="plusSm" s={12} c="#0F172A" /> Add another {project ? "project" : "listing"}</button>
        </div>
      </div>
      <div className="grid grid-cols-3 gap-3">
        {([["Share it", "Send the link on WhatsApp.", <img key="a" src="/figma/addlisting/wrap-22.svg" alt="" width={36} height={36} />], ["Edit any time", "Update price or photos from My ads.", <img key="b" src="/figma/addlisting/wrap-23.svg" alt="" width={36} height={36} />], ["Get notified", "We tell you about new messages.", <img key="c" src="/figma/addlisting/wrap-24.svg" alt="" width={36} height={36} />]] as const).map(([t, d, i]) => (
          <div key={t} className="flex flex-col gap-2 rounded-[14px] border border-[#E2E8F0] bg-white p-4">
            {i}
            <div className="text-[13px] font-bold leading-4 text-[#0F172A]">{t}</div>
            <div className="text-xs leading-[15px] text-[#475569]">{d}</div>
          </div>
        ))}
      </div>
    </>
  );
}
