"use client";
/* eslint-disable @next/next/no-img-element */
import { useRef, useState } from "react";
import { MK } from "@/components/account/MatchIcon";
import { FiMask, type FiName } from "@/components/ui/Fi";
import { useClickOutside } from "@/components/ui/useClickOutside";
import { Upload as UploadIc, Camera, CalendarDays, Crosshair, Info, ExternalLink, Ruler } from "@/components/ui/Icons";

/** Icons from the "Add listing" Figma export (public/figma/addlisting), recoloured with a CSS mask */
export function AI({ n, s = 18, c = "currentColor", className = "" }: { n: string; s?: number; c?: string; className?: string }) {
  return <MK src={`/figma/addlisting/${n}.svg`} s={s} color={c} className={className} />;
}
export const Fm = ({ name, s = 16, c = "currentColor", className = "" }: { name: FiName; s?: number; c?: string; className?: string }) => (
  <FiMask name={name} size={s} color={c} className={className} />
);
export { UploadIc, Camera, CalendarDays, Crosshair, Info, ExternalLink, Ruler };

export const cx = (...a: (string | false | undefined | null)[]) => a.filter(Boolean).join(" ");

/* ---------- layout bits ---------- */

/** Blue gradient banner at the top of every step: fill × 112, radius 18, padding 26/28 */
export function Hero({ icon, title, sub, step, label }: { icon: React.ReactNode; title: string; sub: string; step: number; label?: string }) {
  return (
    <div className="relative flex min-h-[112px] shrink-0 items-center gap-4 overflow-hidden rounded-[18px] px-7 py-[26px] text-white" style={{ background: "linear-gradient(100deg,#01A3FE 0%,#0A5FD0 100%)" }}>
      <span aria-hidden className="absolute -right-[70px] -top-20 h-[180px] w-[180px] rounded-full bg-white/10" />
      <span aria-hidden className="absolute -bottom-[60px] right-[120px] h-[110px] w-[110px] rounded-full bg-white/[.08]" />
      <span aria-hidden className="absolute -bottom-7 right-0 h-[60px] w-[60px] rounded-full bg-white/[.12]" />
      <span className="relative grid h-[60px] w-[60px] shrink-0 place-items-center rounded-full bg-white text-[#01A3FE]">{icon}</span>
      <div className="relative min-w-0 flex-1">
        <h1 className="text-[26px] font-bold leading-8">{title}</h1>
        <p className="text-sm leading-5 text-white/90">{sub}</p>
      </div>
      <span className="relative rounded-full bg-white/20 px-3 py-1.5 text-xs font-bold leading-[15px]">{label ?? `Step ${step} / 10`}</span>
    </div>
  );
}

/** Orange "Tip" notice: fill × 63, radius 12, border #FCE3A4, bg #FFEDD5 */
export function Tip({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="flex items-center gap-3 rounded-xl border border-[#FCE3A4] bg-[#FFEDD5] px-4 py-3.5">
      <img src="/figma/addlisting/wrap-0.svg" alt="" width={32} height={32} className="shrink-0" />
      <div className="flex flex-col gap-1">
        <div className="text-[13px] font-bold leading-4 text-[#92400E]">{title}</div>
        <div className="text-xs leading-[15px] text-[#78350F]">{children}</div>
      </div>
    </div>
  );
}

export function L({ children, req, hint, className = "" }: { children: React.ReactNode; req?: boolean; hint?: string; className?: string }) {
  return (
    <span className={`text-[13px] font-bold leading-[18px] text-[#0F172A] ${className}`}>
      {children}
      {req && <span className="text-[#EF4444]"> *</span>}
      {hint && <span className="ml-1 text-[11px] font-normal text-[#64748B]">({hint})</span>}
    </span>
  );
}

export const inputCls =
  "h-[52px] w-full rounded-xl border border-[#CBD5E1] bg-white px-4 text-[15px] leading-6 text-[#0F172A] outline-none transition placeholder:text-[#94A3B8] focus:border-[#01A3FE] focus:shadow-[0_0_0_1px_#01A3FE,0_0_0_4px_rgba(1,163,254,.22)]";

/** Native select dressed like the Figma input (chevron on the right) */
export function Select({ value, onChange, options, placeholder, h = 52, className = "", disabled, bold, ph = "#94A3B8" }: { value: string; onChange: (v: string) => void; options: string[]; placeholder?: string; h?: number; className?: string; disabled?: boolean; bold?: boolean; ph?: string }) {
  return (
    <Dd
      value={value}
      onChange={onChange}
      options={options.map((o) => ({ v: o }))}
      placeholder={placeholder}
      disabled={disabled}
      className={className}
      menuCls="max-h-[260px] overflow-y-auto"
      btnCls={cx(
        "flex w-full items-center justify-between rounded-xl border border-[#CBD5E1] bg-white pl-4 pr-4 text-left text-[15px] leading-6 outline-none transition focus:border-[#01A3FE] disabled:bg-[#F1F5F9] disabled:text-[#94A3B8]",
        bold && "font-bold",
      )}
      btnStyle={{ height: h }}
      phCls={ph === "#64748B" ? "text-[#64748B]" : "text-[#94A3B8]"}
    />
  );
}

/** Custom dropdown list (room type, parking, country code, currency …) */
export function Dd<T extends string>({
  value, onChange, options, placeholder, render, className = "", btnCls, menuCls = "", rowCls = "", selCls, forceOpen, disabled, hintLeft, btnStyle, phCls = "text-[#94A3B8]",
}: {
  value: T | ""; onChange: (v: T) => void; options: { v: T; hint?: string; label?: React.ReactNode }[]; placeholder?: string;
  render?: (v: T | "") => React.ReactNode; className?: string; btnCls?: string; menuCls?: string; rowCls?: string; selCls?: string; forceOpen?: boolean; disabled?: boolean; hintLeft?: boolean; btnStyle?: React.CSSProperties; phCls?: string;
}) {
  const [open, setOpen] = useState(!!forceOpen);
  const ref = useRef<HTMLDivElement>(null);
  useClickOutside(ref, () => setOpen(false), open);
  return (
    <div ref={ref} className={`relative ${className}`}>
      <button type="button" disabled={disabled} style={btnStyle} onClick={() => setOpen((o) => !o)} className={btnCls ?? `${inputCls} flex items-center justify-between text-left`}>
        <span className={value ? "text-[#0F172A]" : phCls}>{render ? render(value) : value || placeholder}</span>
        <Fm name="chevronDown" s={16} c="#475569" className={open ? "rotate-180" : ""} />
      </button>
      {open && (
        <div className={`absolute left-0 top-full z-30 mt-1 flex w-full flex-col gap-0.5 rounded-xl border border-[#E2E8F0] bg-white p-1.5 shadow-[0_8px_24px_rgba(13,26,64,.14)] ${menuCls}`}>
          {options.map((o) => (
            <button
              key={o.v}
              type="button"
              onClick={() => { onChange(o.v); setOpen(false); }}
              className={cx("flex h-9 w-full items-center rounded-lg px-2.5 text-left text-[15px] text-[#0F172A] hover:bg-[#F1F5F9]", hintLeft ? "justify-start gap-2" : "justify-between", rowCls, value === o.v && (selCls ?? "bg-[#EBFEFF]"))}
            >
              <span className={hintLeft ? "flex-1" : ""}>{o.label ?? o.v}</span>
              {o.hint ? <span className={cx("text-[15px] text-[#738099]", hintLeft && "flex-1")}>{o.hint}</span> : hintLeft && <span className="flex-1" />}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

/** Figma toggle: 46 × 26, 3px inset knob */
export function Sw({ on, onChange, label, disabled }: { on: boolean; onChange?: (v: boolean) => void; label?: string; disabled?: boolean }) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={on}
      aria-label={label}
      disabled={disabled}
      onClick={() => onChange?.(!on)}
      className={cx("relative h-[26px] w-[46px] shrink-0 rounded-full transition-colors", on ? "bg-[#01A3FE]" : "bg-[#CBD5E1]", disabled && "opacity-60")}
    >
      <span className={cx("absolute top-[3px] h-5 w-5 rounded-full bg-white shadow-[0_1px_3px_rgba(15,23,41,.2)] transition-all", on ? "left-[23px]" : "left-[3px]")} />
    </button>
  );
}

/** Blue circle + white check (selection badge) */
export function CheckBadge({ s = 18, className = "" }: { s?: number; className?: string }) {
  return (
    <span className={`grid place-items-center rounded-full bg-[#01A3FE] shadow-[0_2px_6px_rgba(1,163,254,.35)] ${className}`} style={{ width: s, height: s }}>
      <AI n="check" s={Math.round(s * 0.6)} c="#fff" />
    </span>
  );
}

/** Pill chip used for utilities, features, segment options */
export function Chip({ on, children, onClick, check, soft, className = "" }: { on?: boolean; children: React.ReactNode; onClick?: () => void; check?: boolean; soft?: boolean; className?: string }) {
  return (
    <button
      type="button"
      aria-pressed={on}
      onClick={onClick}
      className={cx(
        "inline-flex h-[33px] items-center gap-1.5 rounded-full border px-3 text-xs font-medium leading-[18px] transition active:scale-[.97]",
        on
          ? soft ? "border-[#7DD3FC] bg-[#EAF7FF] text-[#0284D6]" : "border-[#01A3FE] bg-[#01A3FE] text-white"
          : "border-[#CBD5E1] bg-white text-[#0F172A] hover:bg-[#F8FAFC]",
        className,
      )}
    >
      {on && check && <AI n="check" s={12} c="#fff" />}
      {children}
    </button>
  );
}

/** Currency chip ("ILS ⌄") */
export function Cur({ value, onChange, plain }: { value: string; onChange?: (v: string) => void; plain?: boolean }) {
  return (
    <Dd
      value={value}
      onChange={(v) => onChange?.(v)}
      options={[{ v: "ILS" }, { v: "USD" }, { v: "EUR" }]}
      className="shrink-0"
      menuCls="!w-[88px] right-0 left-auto"
      btnCls={plain ? "flex items-center gap-1 text-sm font-bold leading-5 text-[#0F172A]" : "flex h-[26px] items-center gap-1 rounded-md bg-[#F1F5F9] px-2 text-xs font-bold leading-none text-[#475569] hover:bg-[#E2E8F0]"}
    />
  );
}

/** Money input: ₪ glyph, value, currency chip */
export function MoneyInput({ value, onChange, placeholder, suffix, cur, onCur, cls = "" }: { value: string; onChange: (v: string) => void; placeholder?: string; suffix?: string; cur: string; onCur?: (v: string) => void; cls?: string }) {
  return (
    <div className={`flex h-[52px] items-center gap-2.5 rounded-xl border border-[#CBD5E1] bg-white px-4 transition focus-within:border-[#01A3FE] focus-within:shadow-[0_0_0_1px_#01A3FE,0_0_0_4px_rgba(1,163,254,.22)] ${cls}`}>
      <span className="text-[15px] font-bold leading-none text-[#01A3FE]">₪</span>
      <input
        value={value}
        onChange={(e) => onChange(e.target.value.replace(/[^\d.,]/g, ""))}
        inputMode="decimal"
        placeholder={placeholder}
        className="min-w-0 flex-1 bg-transparent text-[15px] text-[#0F172A] outline-none placeholder:text-[#94A3B8]"
      />
      {suffix && <span className="text-[15px] text-[#94A3B8]">{suffix}</span>}
      <Cur value={cur} onChange={onCur} />
    </div>
  );
}

/** Circle with a leading icon (toggle cards, option cards) */
export function IconCircle({ children, on, s = 40 }: { children: React.ReactNode; on?: boolean; s?: number }) {
  return (
    <span className={cx("grid shrink-0 place-items-center rounded-full", on ? "bg-[#01A3FE] text-white" : "bg-[#F1F5F9] text-[#475569]")} style={{ width: s, height: s }}>
      {children}
    </span>
  );
}

/** White card used for the sections inside steps */
export const secCard = "rounded-2xl border border-[#E2E8F0] bg-white p-6";

export function PlusCircle({ s = 22 }: { s?: number }) {
  return (
    <span className="grid shrink-0 place-items-center rounded-full bg-[#01A3FE] text-white" style={{ width: s, height: s }}>
      <Fm name="plusSm" s={Math.round(s * 0.55)} c="#fff" />
    </span>
  );
}

/** Dashed upload area — works with click, drag & drop and a real file picker */
export function FileDrop({
  onFiles, accept = "image/png,image/jpeg", multiple = true, className = "", children, max = 30,
}: { onFiles: (f: File[]) => void; accept?: string; multiple?: boolean; className?: string; children: (open: () => void) => React.ReactNode; max?: number }) {
  const [inp, setInp] = useState<HTMLInputElement | null>(null);
  const [drag, setDrag] = useState(false);
  const open = () => inp?.click();
  return (
    <div
      className={cx(className, drag && "!border-solid")}
      onDragOver={(e) => { e.preventDefault(); setDrag(true); }}
      onDragLeave={() => setDrag(false)}
      onDrop={(e) => { e.preventDefault(); setDrag(false); onFiles([...e.dataTransfer.files].filter((f) => f.type.startsWith("image/")).slice(0, max)); }}
    >
      <input ref={setInp} type="file" accept={accept} multiple={multiple} hidden onChange={(e) => { onFiles([...(e.target.files ?? [])].slice(0, max)); e.target.value = ""; }} />
      {children(open)}
    </div>
  );
}
