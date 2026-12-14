"use client";

import { Fragment } from "react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { STEPS, type Flow } from "@/lib/addlisting-data";
import { AI, Fm, cx } from "./ui";

/** Figma "Stepper": 264 wide, radius 24, padding 24/20, gap 20, shadow 0 10 30 */
export function Stepper({ flow, step, done }: { flow: Flow; step: number; done: boolean }) {
  const steps = STEPS[flow];
  const pct = done ? 100 : step * 10;
  const project = flow === "project";
  return (
    <aside className="flex h-fit w-[264px] shrink-0 flex-col gap-[18px] rounded-[18px] border border-[#E2E8F0] bg-white px-[22px] py-6 shadow-[0_10px_30px_rgba(15,23,41,.07)]">
      <div className="flex flex-col gap-2">
        <div className="text-[11px] font-bold uppercase leading-[14px] tracking-[.12em] text-[#01A3FE]">{project ? "Project listing" : "Property listing"}</div>
        <div className="text-xl font-bold leading-[25px] text-[#0F172A]">{project ? "List your project" : "List your property"}</div>
        <div className="mt-1 h-[6px] w-full overflow-hidden rounded-[3px] bg-[#E2E8F0]">
          <div className="h-full rounded-[3px] bg-[linear-gradient(90deg,#01A3FE,#5CD0FF)] transition-all" style={{ width: `${pct}%` }} />
        </div>
        <div className="text-xs leading-[15px] text-[#475569]">{done ? (project ? "All 10 steps completed · 100%" : "All steps done · 100%") : `Step ${step} of 10 · ${pct}%`}</div>
      </div>
      <ol className="flex flex-col gap-[2px]">
        {steps.map((s, i) => {
          const n = i + 1;
          const isDone = done || n < step;
          const isCur = !done && n === step;
          return (
            <li
              key={s.id}
              aria-current={isCur ? "step" : undefined}
              className={cx("relative flex h-[46px] items-center gap-3 rounded-xl border px-[10px]", isCur ? "border-[#01A3FE] bg-[#F1F5F9]" : "border-transparent")}
            >
              <span
                className={cx(
                  "relative z-10 grid h-7 w-7 shrink-0 place-items-center rounded-full text-xs font-bold",
                  isCur ? "bg-[#01A3FE] text-white shadow-[0_0_0_4px_rgba(1,163,254,.25)]" : isDone ? "bg-[#01A3FE] text-white" : "border border-[#CBD5E1] bg-white text-[#475569]",
                )}
              >
                {isDone ? <AI n="check" s={14} c="#fff" /> : n}
              </span>
              <span className={cx("text-sm leading-[18px]", isCur || isDone ? "font-bold text-[#0F172A]" : "font-medium text-[#94A3B8]")}>{s.label}</span>
              {i < steps.length - 1 && <span aria-hidden className={cx("absolute left-[22px] top-[36px] z-0 h-[22px] w-[2px]", n < step || done ? "bg-[#01A3FE]" : "bg-[#E2E8F0]")} />}
            </li>
          );
        })}
      </ol>
      <div className="border-t border-[#E2E8F0] pt-4">
        <div className="flex items-center gap-2.5 rounded-xl border border-[#BBF7D0] bg-[#F0FDF4] px-3 py-2.5">
          <span className="grid h-5 w-5 shrink-0 place-items-center rounded-full bg-[#16A34A]">
            <AI n="check" s={12} c="#fff" />
          </span>
          <div>
            <div className="text-xs font-bold leading-4 text-[#166534]">Draft saved automatically</div>
            <div className="text-[11px] leading-4 text-[#15803D]">Come back any time to finish</div>
          </div>
        </div>
      </div>
    </aside>
  );
}

/** Wizard bottom bar: 1440 × 80, fixed, border-top 1px, shadow 0 -4 16 */
export function BottomBar({
  onSave, back, skip, next,
}: {
  onSave: () => void;
  back: { label: string; onClick: () => void; chevron?: boolean };
  skip?: () => void;
  next: { label: string; onClick: () => void; check?: boolean; disabled?: boolean };
}) {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 h-20 border-t border-[#E2E8F0] bg-white shadow-[0_-4px_16px_rgba(15,23,41,.08)]">
      <div className="mx-auto flex h-full w-[1100px] items-center justify-between">
        <button type="button" onClick={onSave} className="px-2 text-sm font-semibold leading-5 text-[#0284D6] hover:underline">Save and exit</button>
        <div className="flex items-center gap-4">
          <button type="button" onClick={back.onClick} className="inline-flex h-[46px] items-center gap-2 rounded-full border border-[#CBD5E1] bg-white px-5 text-sm font-semibold leading-5 text-[#0F172A] transition hover:bg-[#F8FAFC] active:scale-[.98]">
            {back.chevron !== false && <Fm name="chevL" s={16} c="#0F172A" />}
            {back.label}
          </button>
          {skip && <button type="button" onClick={skip} className="text-sm font-semibold leading-5 text-[#0284D6] hover:underline">Skip for now</button>}
          <button
            type="button"
            disabled={next.disabled}
            onClick={next.onClick}
            className="inline-flex h-[52px] items-center gap-2 rounded-full px-6 text-base font-semibold leading-6 text-white shadow-[0_8px_18px_rgba(1,163,254,.38)] transition hover:brightness-105 active:scale-[.98] disabled:opacity-50"
            style={{ background: "linear-gradient(90deg,#01A3FE,#0284D6)" }}
          >
            {next.label}
            {next.check ? <AI n="check" s={16} c="#fff" /> : <Fm name="arrowRight" s={16} c="#fff" />}
          </button>
        </div>
      </div>
    </div>
  );
}

/** Page frame: 176px header, gradient background, 1100 column = stepper 264 + gap 24 + card 812 */
export function Frame({ children, footer }: { children: React.ReactNode; footer?: boolean }) {
  return (
    <div className="flex min-h-screen flex-col" style={{ background: "linear-gradient(180deg,#E6F5FF 0%,#FBFDFF 100%)" }}>
      <Header compact active="account" />
      <div className="flex-1">{children}</div>
      {footer && <Footer />}
    </div>
  );
}

export function Body({ stepper, children }: { stepper?: React.ReactNode; children: React.ReactNode }) {
  return (
    <div className="mx-auto flex w-[1100px] items-start gap-6 pb-[120px] pt-7">
      {stepper}
      <Fragment>{children}</Fragment>
    </div>
  );
}

/** Figma main card: 812 wide, radius 24, padding 32, gap 24, shadow 0 10 34 */
export function MainCard({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <section className={`flex w-[812px] shrink-0 flex-col gap-6 rounded-3xl bg-white p-8 shadow-[0_10px_34px_rgba(15,23,41,.08)] ${className}`}>{children}</section>;
}
