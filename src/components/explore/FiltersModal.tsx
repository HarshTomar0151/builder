"use client";

import { Dd } from "@/components/addlisting/ui";
import { useEffect, useState } from "react";
import { Building2 } from "@/components/ui/Icons";
import { Fi } from "../ui/Fi";
import type { Filters, StayType } from "@/lib/types";
import { Toggle } from "../ui/Toggle";
import { brands, propertyTypes, resultCounts, stayTypeLabels } from "@/lib/mock-data";

/* ---------- small building blocks ---------- */

function Section({
  title,
  children,
  boxed,
}: {
  title: string;
  children: React.ReactNode;
  boxed?: boolean;
}) {
  const [open, setOpen] = useState(true);
  return (
    <section className={boxed ? "rounded-xl border border-line p-4" : ""}>
      <button
        onClick={() => setOpen(!open)}
        className={`flex w-full items-center justify-between text-sm font-medium leading-5 text-[#0F172A] ${
          boxed ? "!text-brand" : ""
        }`}
      >
        {title}
        <Fi name={open ? "chevronUp" : "chevronDownLg"} size={16} />
      </button>
      {open && <div className="mt-3">{children}</div>}
    </section>
  );
}

function Histogram({ lo, hi }: { lo: number; hi: number }) {
  const bars = 40;
  return (
    <div className="flex h-14 items-end gap-[3px]">
      {Array.from({ length: bars }, (_, i) => {
        const x = i / (bars - 1);
        const h = 6 + 94 * Math.exp(-Math.pow((x - 0.45) / 0.2, 2)) * (0.75 + ((i * 7) % 5) / 20);
        const inRange = x >= lo && x <= hi;
        return (
          <span
            key={i}
            className={`flex-1 rounded-[1px] ${inRange ? "bg-[#10D1FC]" : "bg-[#10D1FC]/25"}`}
            style={{ height: `${h}%` }}
          />
        );
      })}
    </div>
  );
}

function DualRange({
  min,
  max,
  lo,
  hi,
  onChange,
}: {
  min: number;
  max: number;
  lo: number;
  hi: number;
  onChange: (lo: number, hi: number) => void;
}) {
  const pct = (v: number) => ((v - min) / (max - min)) * 100;
  return (
    <div className="relative mt-1 h-4">
      <div className="absolute inset-x-0 top-1/2 h-[3px] -translate-y-1/2 rounded-full bg-[#10D1FC]/25" />
      <div
        className="absolute top-1/2 h-[3px] -translate-y-1/2 rounded-full bg-[#10D1FC]"
        style={{ left: `${pct(lo)}%`, right: `${100 - pct(hi)}%` }}
      />
      {[
        { v: lo, set: (n: number) => onChange(Math.min(n, hi), hi), label: "Minimum" },
        { v: hi, set: (n: number) => onChange(lo, Math.max(n, lo)), label: "Maximum" },
      ].map((s) => (
        <input
          key={s.label}
          aria-label={s.label}
          type="range"
          min={min}
          max={max}
          value={s.v}
          onChange={(e) => s.set(+e.target.value)}
          className="pointer-events-none absolute inset-0 h-4 w-full appearance-none bg-transparent [&::-moz-range-thumb]:pointer-events-auto [&::-moz-range-thumb]:h-[14px] [&::-moz-range-thumb]:w-[14px] [&::-moz-range-thumb]:rounded-full [&::-moz-range-thumb]:border-2 [&::-moz-range-thumb]:border-white [&::-moz-range-thumb]:bg-[#10D1FC] [&::-webkit-slider-thumb]:pointer-events-auto [&::-webkit-slider-thumb]:h-[14px] [&::-webkit-slider-thumb]:w-[14px] [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:border-2 [&::-webkit-slider-thumb]:border-white [&::-webkit-slider-thumb]:bg-[#10D1FC] [&::-webkit-slider-thumb]:shadow"
        />
      ))}
    </div>
  );
}

function MoneyInput({
  label,
  value,
  onChange,
  prefix = true,
}: {
  label: string;
  value: number;
  onChange: (n: number) => void;
  prefix?: boolean;
}) {
  return (
    <label className="block text-xs font-bold leading-[18px] text-[#0F172A]">
      {label}
      <div className="mt-1.5 flex h-11 overflow-hidden rounded-xl border border-[#E2E8F0] bg-white text-sm font-normal leading-5">
        {prefix && <span className="grid w-10 place-items-center bg-[#F1F5F9] text-sm text-[#64748B]">$</span>}
        <input
          type="number"
          value={value}
          onChange={(e) => onChange(+e.target.value)}
          className="w-full px-3 outline-none [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none"
        />
      </div>
    </label>
  );
}

function NumInput({
  label,
  value,
  onChange,
  suffix,
}: {
  label: string;
  value: number;
  onChange: (n: number) => void;
  suffix?: string;
}) {
  return (
    <label className="block text-xs font-bold leading-[18px] text-[#0F172A]">
      {label}
      <div className="mt-1.5 flex h-11 items-center overflow-hidden rounded-xl border border-[#E2E8F0] bg-white text-sm font-normal leading-5">
        {suffix ? (
          <input
            inputMode="numeric"
            value={`${value} ${suffix}`}
            onChange={(e) => onChange(+e.target.value.replace(/\D/g, "") || 0)}
            className="w-full px-3.5 outline-none"
          />
        ) : (
          <input
            type="number"
            value={value}
            onChange={(e) => onChange(+e.target.value)}
            className="h-full w-full px-3.5 outline-none [&::-webkit-inner-spin-button]:opacity-100"
          />
        )}
      </div>
    </label>
  );
}

function Stepper({
  label,
  value,
  onChange,
}: {
  label: string;
  value: number;
  onChange: (n: number) => void;
}) {
  return (
    <div className="flex items-center justify-between text-xs">
      <span className="text-xs font-medium leading-[18px] text-[#0F172A]">{label}</span>
      <div className="flex items-center gap-3">
        <button aria-label={`Decrease ${label}`} onClick={() => onChange(Math.max(0, value - 1))} className="grid h-7 w-7 place-items-center rounded-full border border-[#CBD5E1] bg-white transition hover:bg-[#F1F5F9] active:scale-90">
          <Fi name="minus" size={13} />
        </button>
        <span className="w-4 text-center text-sm font-medium leading-5">{value}</span>
        <button aria-label={`Increase ${label}`} onClick={() => onChange(value + 1)} className="grid h-7 w-7 place-items-center rounded-full border border-[#CBD5E1] bg-white transition hover:bg-[#F1F5F9] active:scale-90">
          <Fi name="plus" size={13} />
        </button>
      </div>
    </div>
  );
}

function Pill({
  active,
  onClick,
  children,
}: {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      onClick={onClick}
      className={`rounded-full border px-4 py-1.5 text-xs font-medium ${
        active ? "border-brand bg-brand text-white" : "border-line bg-white hover:border-brand"
      }`}
    >
      {children}
    </button>
  );
}

function SelectBox({
  label,
  value,
  options,
  onChange,
}: {
  label: string;
  value: string;
  options: string[];
  onChange: (v: string) => void;
}) {
  return (
    <label className="block text-[11px] font-medium">
      {label}
      <Dd className="mt-1" value={value} onChange={onChange} options={options.map((o) => ({ v: o }))} menuCls="max-h-[220px] overflow-y-auto" btnCls="flex w-full items-center justify-between rounded-lg border border-line bg-white px-3 py-2 text-left text-sm" />
    </label>
  );
}

function toggleIn(list: string[], v: string) {
  return list.includes(v) ? list.filter((x) => x !== v) : [...list, v];
}

/* ---------- shared sections ---------- */

type Setter = (patch: Partial<Filters>) => void;

function BudgetSection({
  f,
  set,
  title,
  perUnit,
}: {
  f: Filters;
  set: Setter;
  title: string;
  perUnit?: boolean;
}) {
  const MAX = perUnit ? 5000 : 5000;
  return (
    <Section title={title}>
      <Histogram lo={f.budgetMin / MAX} hi={f.budgetMax / MAX} />
      <DualRange
        min={0}
        max={MAX}
        lo={f.budgetMin}
        hi={f.budgetMax}
        onChange={(a, b) => set({ budgetMin: a, budgetMax: b })}
      />
      <div className="mt-4 grid grid-cols-2 gap-3">
        <MoneyInput label="Minimum" value={f.budgetMin} onChange={(n) => set({ budgetMin: n })} />
        <MoneyInput label="Maximum" value={f.budgetMax} onChange={(n) => set({ budgetMax: n })} />
      </div>
    </Section>
  );
}

function LayoutSection({ f, set }: { f: Filters; set: Setter }) {
  return (
    <Section title="Property layout">
      <div className="space-y-3">
        <Stepper label="Bedrooms" value={f.bedrooms} onChange={(n) => set({ bedrooms: n })} />
        <Stepper label="Bathrooms" value={f.bathrooms} onChange={(n) => set({ bathrooms: n })} />
      </div>
    </Section>
  );
}

function FloorSection({ f, set }: { f: Filters; set: Setter }) {
  return (
    <Section title="Floor level">
      <div className="grid grid-cols-2 gap-3">
        <NumInput label="Min floor number" value={f.floorMin} onChange={(n) => set({ floorMin: n })} />
        <NumInput label="Max floor number" value={f.floorMax} onChange={(n) => set({ floorMax: n })} />
      </div>
    </Section>
  );
}

function BrokerToggles({ f, set }: { f: Filters; set: Setter }) {
  return (
    <div className="space-y-3 text-xs leading-[18px] text-[#0F172A]">
      <label className="flex items-center gap-3">
        <Toggle checked={f.noBrokers} onChange={(v) => set({ noBrokers: v })} />
        Don&apos;t show listings by brokers
      </label>
      <label className="flex items-center gap-3">
        <Toggle checked={f.privateOnly} onChange={(v) => set({ privateOnly: v })} />
        Show only private listings
      </label>
    </div>
  );
}

function TimelineSection({ f, set }: { f: Filters; set: Setter }) {
  const stages = ["In planning", "In marketing", "In occupancy"];
  return (
    <Section title="Project timeline" boxed>
      <div className="space-y-3 text-xs">
        <div>
          <div className="mb-2 font-medium">Project stage</div>
          <div className="flex gap-5">
            {stages.map((s) => (
              <label key={s} className="flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={f.stages.includes(s)}
                  onChange={() => set({ stages: toggleIn(f.stages, s) })}
                  className="accent-[#0aa0f5]"
                />
                {s}
              </label>
            ))}
          </div>
        </div>
        <div>
          <div className="mb-2 font-medium">Occupancy by</div>
          <label className="flex items-center gap-3 text-[11px]">
            <Toggle checked={f.readyNow} onChange={(v) => set({ readyNow: v })} />
            Show only projects that are ready now
          </label>
        </div>
        <SelectBox
          label="Or select a year"
          value={f.year}
          options={["2026", "2027", "2028", "2029", "2030"]}
          onChange={(v) => set({ year: v })}
        />
      </div>
    </Section>
  );
}

function BrandSection({ f, set }: { f: Filters; set: Setter }) {
  const [all, setAll] = useState(false);
  const shown = all ? brands : brands.slice(0, 10);
  return (
    <Section title="Project name or developer brand" boxed>
      <div className="space-y-3 text-xs">
        <label className="block font-medium">
          Search project name
          <input
            value={f.projectQuery}
            onChange={(e) => set({ projectQuery: e.target.value })}
            placeholder="Search by project name"
            className="mt-1 w-full rounded-lg border border-line px-3 py-2 text-sm outline-none focus:border-brand"
          />
        </label>
        <div className="flex flex-wrap gap-2">
          {f.brands.map((b) => (
            <span key={b} className="flex items-center gap-1.5 rounded-full border border-brand px-3 py-1 text-brand">
              Developer · {b}
              <button aria-label={`Remove ${b}`} onClick={() => set({ brands: f.brands.filter((x) => x !== b) })}>
                <Fi name="x" size={12} />
              </button>
            </span>
          ))}
        </div>
        <div className="font-medium">Developer brand</div>
        <div className="grid grid-cols-5 gap-2">
          {shown.map((b) => {
            const on = f.brands.includes(b);
            return (
              <button
                key={b}
                onClick={() => set({ brands: toggleIn(f.brands, b) })}
                className={`flex flex-col items-center gap-1.5 rounded-lg border px-2 py-3 text-[10px] font-medium ${
                  on ? "border-brand bg-brand-soft text-brand" : "border-line hover:border-brand"
                }`}
              >
                <Building2 size={15} />
                {b}
              </button>
            );
          })}
        </div>
        <button onClick={() => setAll(!all)} className="flex items-center gap-1 text-brand">
          {all ? "View fewer brands" : "View more brands"} <Fi name="chevronDownSm" size={12} />
        </button>
      </div>
    </Section>
  );
}

/* ---------- the modal ---------- */

interface Props {
  open: boolean;
  stayType: StayType;
  onStayType: (t: StayType) => void;
  filters: Filters;
  onApply: (f: Filters, count: number) => void;
  onReset: () => void;
  onClose: () => void;
  defaults: Filters;
}

/** Mounted only while open, so the draft state re-initialises from `filters` each time. */
export function FiltersModal(props: Props) {
  return props.open ? <FiltersDialog {...props} /> : null;
}

function FiltersDialog({
  stayType,
  onStayType,
  filters,
  onApply,
  onReset,
  onClose,
  defaults,
}: Props) {
  const [f, setF] = useState(filters);
  const [typeMenu, setTypeMenu] = useState(false);
  const set: Setter = (patch) => setF((prev) => ({ ...prev, ...patch }));

  useEffect(() => {
    const esc = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", esc);
    return () => document.removeEventListener("keydown", esc);
  }, [onClose]);

  const isNew = stayType === "new";
  const count =
    stayType === "rent"
      ? resultCounts.rent
      : stayType === "sale"
        ? resultCounts.sale
        : stayType === "short"
          ? resultCounts.short
          : f.viewAs === "projects"
            ? resultCounts.newProjects
            : resultCounts.newUnits;
  const countLabel = isNew ? (f.viewAs === "projects" ? `${count} projects` : `${count} units`) : `${count} results`;

  return (
    <div
      className="fixed inset-0 z-[60] grid place-items-center bg-black/55 p-4"
      onMouseDown={(e) => e.target === e.currentTarget && onClose()}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Filters"
        className={`flex max-h-[92vh] w-full flex-col rounded-lg bg-white shadow-[0_2px_8px_rgba(0,0,0,.15)] ${
          isNew ? "max-w-[640px]" : "max-w-[780px]"
        }`}
      >
        {/* header */}
        <div className="flex items-center gap-4 border-b border-[#E7E7E7] px-5 py-4">
          <h2 className="flex items-center gap-2 text-xl font-bold leading-7 text-[#0F172A]"><Fi name="filtersIcon" size={22} /> Filters</h2>
          <div className="relative flex-1">
            <button
              onClick={() => setTypeMenu((o) => !o)}
              className="flex h-10 w-full items-center gap-3 rounded-xl border border-brand bg-[#EBFEFF] px-2.5 text-xs font-medium leading-[18px]"
            >
              <span className="grid h-6 w-6 place-items-center rounded-full bg-white text-brand">
                <Fi name="homeBlue" size={16} />
              </span>
              <span className="flex-1 text-left">{stayTypeLabels[stayType]}</span>
              <Fi name="chevronDownLg" size={16} />
            </button>
            {typeMenu && (
              <ul className="absolute inset-x-0 top-full z-10 mt-1 rounded-xl border border-line bg-white p-1 text-xs shadow-xl">
                {(Object.keys(stayTypeLabels) as StayType[]).map((t) => (
                  <li key={t}>
                    <button
                      onClick={() => {
                        onStayType(t);
                        setTypeMenu(false);
                      }}
                      className={`w-full rounded-lg px-3 py-2 text-left hover:bg-brand-soft ${
                        t === stayType ? "font-semibold text-brand" : ""
                      }`}
                    >
                      {stayTypeLabels[t]}
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>
          <button
            aria-label="Close"
            onClick={onClose}
            className="grid h-10 w-10 place-items-center rounded-full bg-[#F1F5F9] transition hover:bg-[#E2E8F0] active:scale-95"
          >
            <Fi name="x" size={16} />
          </button>
        </div>

        {/* body */}
        <div className="flex-1 overflow-y-auto px-5 py-6">
          {stayType === "rent" && (
            <div className="grid grid-cols-2 gap-8">
              <div className="space-y-6">
                <BudgetSection f={f} set={set} title="Budget range (per month)" />
                <LayoutSection f={f} set={set} />
              </div>
              <div className="space-y-6">
                <BrokerToggles f={f} set={set} />
                <Section title="Size range">
                  <DualRange
                    min={0}
                    max={200}
                    lo={f.sizeMin}
                    hi={f.sizeMax}
                    onChange={(a, b) => set({ sizeMin: a, sizeMax: b })}
                  />
                  <div className="mt-4 grid grid-cols-2 gap-3">
                    <NumInput label="Minimum" value={f.sizeMin} suffix="sqm" onChange={(n) => set({ sizeMin: n })} />
                    <NumInput label="Maximum" value={f.sizeMax} suffix="sqm" onChange={(n) => set({ sizeMax: n })} />
                  </div>
                </Section>
                <FloorSection f={f} set={set} />
              </div>
            </div>
          )}

          {stayType === "sale" && (
            <div className="grid grid-cols-2 gap-8">
              <div className="space-y-6">
                <BudgetSection f={f} set={set} title="Budget range" />
                <LayoutSection f={f} set={set} />
              </div>
              <div className="space-y-6">
                <BrokerToggles f={f} set={set} />
                <Section title="Property type">
                  <div className="flex flex-wrap gap-2">
                    {propertyTypes.map((t) => (
                      <Pill key={t} active={f.propertyType === t} onClick={() => set({ propertyType: t })}>
                        {t}
                      </Pill>
                    ))}
                  </div>
                </Section>
                <FloorSection f={f} set={set} />
              </div>
            </div>
          )}

          {stayType === "short" && (
            <div className="grid grid-cols-2 gap-8">
              <div className="space-y-6">
                <BudgetSection f={f} set={set} title="Budget range (per night)" />
                <Section title="Stay time (months)">
                  <DualRange min={1} max={24} lo={1} hi={12} onChange={() => {}} />
                  <div className="mt-4 grid grid-cols-2 gap-3">
                    <SelectBox
                      label="Min stay"
                      value={f.stayMin}
                      options={["1 month", "2 months", "3 months", "6 months"]}
                      onChange={(v) => set({ stayMin: v })}
                    />
                    <SelectBox
                      label="Max stay"
                      value={f.stayMax}
                      options={["6 months", "12 months", "18 months", "24 months"]}
                      onChange={(v) => set({ stayMax: v })}
                    />
                  </div>
                </Section>
              </div>
              <div className="space-y-6">
                <BrokerToggles f={f} set={set} />
                <LayoutSection f={f} set={set} />
                <FloorSection f={f} set={set} />
              </div>
            </div>
          )}

          {isNew && (
            <div className="space-y-4">
              <div className="flex items-center gap-3 text-xs">
                <span className="font-medium text-brand">View as</span>
                <div className="flex rounded-full bg-slate-100 p-0.5">
                  {(["projects", "units"] as const).map((v) => (
                    <button
                      key={v}
                      onClick={() => set({ viewAs: v })}
                      className={`rounded-full px-4 py-1.5 font-medium capitalize ${
                        f.viewAs === v ? "bg-brand text-white" : "text-muted"
                      }`}
                    >
                      {v}
                    </button>
                  ))}
                </div>
                <span className="text-[11px] text-muted">
                  {f.viewAs === "projects" ? "Whole projects" : "Unit by unit"}
                </span>
              </div>

              <Section title="Budget" boxed>
                <div className="mb-2 text-[11px] font-medium">Budget range (starting from)</div>
                <Histogram lo={f.budgetMin / 5_000_000} hi={f.budgetMax / 5_000_000} />
                <DualRange
                  min={0}
                  max={5_000_000}
                  lo={f.budgetMin}
                  hi={f.budgetMax}
                  onChange={(a, b) => set({ budgetMin: a, budgetMax: b })}
                />
                <div className="mt-4 grid grid-cols-2 gap-3">
                  <MoneyInput label="Minimum" prefix={false} value={f.budgetMin} onChange={(n) => set({ budgetMin: n })} />
                  <MoneyInput label="Maximum" prefix={false} value={f.budgetMax} onChange={(n) => set({ budgetMax: n })} />
                </div>
              </Section>

              {f.viewAs === "units" && (
                <>
                  <Section title="Layout and availability" boxed>
                    <div className="grid grid-cols-2 gap-3">
                      <SelectBox label="Rooms · min" value={f.roomsMin} options={["Any", "1", "2", "3", "4", "5+"]} onChange={(v) => set({ roomsMin: v })} />
                      <SelectBox label="Rooms · max" value={f.roomsMax} options={["Any", "1", "2", "3", "4", "5+"]} onChange={(v) => set({ roomsMax: v })} />
                      <SelectBox label="Size · min (sqm)" value={f.sizeUnitMin} options={["Any", "40", "60", "80", "100"]} onChange={(v) => set({ sizeUnitMin: v })} />
                      <SelectBox label="Size · max (sqm)" value={f.sizeUnitMax} options={["Any", "80", "120", "160", "200"]} onChange={(v) => set({ sizeUnitMax: v })} />
                    </div>
                    <div className="mt-3 flex gap-5 text-xs">
                      {["Available", "Reserved", "Sold"].map((a) => (
                        <label key={a} className="flex items-center gap-2">
                          <input
                            type="checkbox"
                            className="accent-[#0aa0f5]"
                            checked={f.availability.includes(a)}
                            onChange={() => set({ availability: toggleIn(f.availability, a) })}
                          />
                          {a}
                        </label>
                      ))}
                    </div>
                  </Section>

                  <Section title="Views & air directions" boxed>
                    <div className="space-y-3 text-xs">
                      <div className="font-medium">No. of air directions</div>
                      <div className="flex gap-2">
                        {[1, 2, 3, 4].map((n) => (
                          <button
                            key={n}
                            onClick={() => set({ airDirections: n })}
                            className={`h-8 w-10 rounded-lg border text-xs font-medium ${
                              f.airDirections === n ? "border-brand bg-brand text-white" : "border-line"
                            }`}
                          >
                            {String(n).padStart(2, "0")}
                          </button>
                        ))}
                      </div>
                      <div className="font-medium">Specific directions</div>
                      <div className="flex gap-5">
                        {["North", "South", "East", "West"].map((d) => (
                          <label key={d} className="flex items-center gap-2">
                            <input
                              type="checkbox"
                              className="accent-[#0aa0f5]"
                              checked={f.directions.includes(d)}
                              onChange={() => set({ directions: toggleIn(f.directions, d) })}
                            />
                            {d}
                          </label>
                        ))}
                      </div>
                    </div>
                  </Section>
                </>
              )}

              <TimelineSection f={f} set={set} />
              <BrandSection f={f} set={set} />
            </div>
          )}
        </div>

        {/* footer */}
        <div className="flex items-center justify-between border-t border-[#E7E7E7] px-5 py-4">
          <button
            onClick={() => {
              setF(defaults);
              onReset();
            }}
            className="h-11 rounded-full border border-[#CBD5E1] px-6 text-xs font-medium leading-[18px] text-[#0F172A] transition hover:bg-slate-50 active:scale-[.98]"
          >
            Reset filters
          </button>
          <button
            onClick={() => onApply(f, count)}
            className="flex h-12 items-center gap-2 rounded-full bg-brand px-8 text-xs font-medium leading-[18px] text-white transition hover:bg-brand-dark hover:shadow-md active:scale-[.98]"
          >
            Show {countLabel} <Fi name="arrowRight" size={16} />
          </button>
        </div>
      </div>
    </div>
  );
}
