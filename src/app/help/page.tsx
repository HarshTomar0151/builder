"use client";

/* eslint-disable @next/next/no-img-element */
import { Suspense, useState } from "react";
import { useSearchParams } from "next/navigation";
import { AccountShell, PageTitle } from "@/components/account/AccountShell";
import { IArrowRight, IX } from "@/components/account/AccIcons";
import { MK } from "@/components/account/MatchIcon";
import { Modal } from "@/components/ui/Modal";
import { FiMask } from "@/components/ui/Fi";
import { faqs } from "@/lib/account-data";

export default function HelpPage() {
  return (
    <Suspense>
      <Help />
    </Suspense>
  );
}

type Dlg = null | "phone" | "email" | "whatsapp";

const H = (n: string) => `/figma/help/${n}`;
const HI = ({ n, s }: { n: string; s: number }) => <img src={H(n)} alt="" width={s} height={s} draggable={false} className="inline-block shrink-0" style={{ width: s, height: s }} />;

/** Figma dialog colours: bg/brand-soft · bg/warning-soft · bg/success-soft, CTA bg/brand · text/warning · text/success. */
const theme = {
  phone: { left: "#EBFEFF", fg: "#0284D6", cta: "#01A3FE", ctaHover: "#0284D6", note: "#EBFEFF" },
  email: { left: "#FFEDD5", fg: "#EA580C", cta: "#EA580C", ctaHover: "#C2410C", note: "#FFEDD5" },
  whatsapp: { left: "#DCFCE7", fg: "#16A34A", cta: "#16A34A", ctaHover: "#15803D", note: "#DCFCE7" },
} as const;

type Row = { icon: string; label: string; value?: string; valueSub?: string; sub?: string; valueDark?: boolean };

const content: Record<Exclude<Dlg, null>, { big: string; titleIcon: string; h: string; p: string; cta: string; ctaIcon: string; title: string; rows: Row[]; noteTitle: string; note: string; href: string; height: number }> = {
  phone: {
    big: "big-phone.svg", titleIcon: "phone.svg", h: "Speak with our support team", p: "Call us directly and get real-time assistance from our experts.", cta: "Call 055-664-1996", ctaIcon: "phone.svg",
    title: "Phone Details",
    rows: [
      { icon: "row-phone.svg", label: "Phone Number", value: "055–664–1996" },
      { icon: "row-clock.svg", label: "Available Hours", value: "Mon – Fri", valueSub: "9:00 AM – 6:00 PM" },
      { icon: "row-headset.svg", label: "What to expect", sub: "Short wait time and dedicated support" },
    ],
    noteTitle: "Note", note: "Standard carrier charges may apply for voice calls.", href: "tel:0556641996", height: 440,
  },
  email: {
    big: "big-email.svg", titleIcon: "mail.svg", h: "Email our support team", p: "Send us your questions and get a detailed response from our experts.", cta: "Compose Email", ctaIcon: "mail.svg",
    title: "Email Support Details",
    rows: [
      { icon: "row-mail-orange.svg", label: "Email", value: "support@lifematch.com" },
      { icon: "row-clock-orange.svg", label: "Response time", value: "Within 2 days" },
      { icon: "row-headset-orange.svg", label: "What to expect", sub: "Short wait time and dedicated support" },
    ],
    noteTitle: "Note", note: "Our team responds to emails in the order they are received.", href: "mailto:support@lifematch.com", height: 437.6,
  },
  whatsapp: {
    big: "big-wa.svg", titleIcon: "message.svg", h: "Chat with us on WhatsApp", p: "Our support team is online and usually replies in minutes.", cta: "Continue to WhatsApp", ctaIcon: "message.svg",
    title: "WhatsApp",
    rows: [
      { icon: "row-wa-phone.svg", label: "Number", value: "+972 233 2233404" },
      { icon: "row-clock-green.svg", label: "Typical response time", value: "Within a few minutes" },
      { icon: "row-wa-check.svg", label: "Available", value: "24/7", valueDark: true },
    ],
    noteTitle: "Tip", note: "Have your listing ID or order details ready to get faster help.", href: "https://wa.me/972233223404", height: 437.6,
  },
};

/** Figma "Dialog": 880 wide, radius/card, Booking/Popover shadow; Left panel 340 (padding 36/32, gap 14) + right panel (padding 32). */
function SupportDialog({ kind, onClose }: { kind: Exclude<Dlg, null>; onClose: () => void }) {
  const t = theme[kind];
  const c = content[kind];
  return (
    <Modal onClose={onClose} className="flex w-[880px] overflow-hidden rounded-lg !shadow-[0_2px_8px_rgba(0,0,0,.15)]">
      <div className="flex w-[880px]" style={{ height: c.height }}>
        <div className="flex w-[340px] shrink-0 flex-col items-center gap-[14px] px-8 py-9" style={{ background: t.left }}>
          <img src={H(c.big)} alt="" width={124} height={124} draggable={false} className="-my-4 h-[124px] w-[124px] max-w-none" />
          <h2 className="w-full text-center text-xl font-bold leading-7 text-[#0F172A]">{c.h}</h2>
          <p className="w-full text-center text-sm leading-5 text-[#475569]">{c.p}</p>
          <div className="mt-auto flex w-full flex-col gap-[14px]">
            <a
              href={c.href}
              className="flex h-[50px] w-full items-center justify-center gap-2.5 rounded-full text-sm font-medium leading-5 text-white transition hover:brightness-90 active:scale-[.98]"
              style={{ background: t.cta }}
            >
              <MK src={H(c.ctaIcon)} s={20} color="#FFFFFF" />
              {c.cta}
            </a>
            <button onClick={onClose} className="h-[50px] w-full rounded-full border border-[#E2E8F0] bg-white text-sm font-medium leading-5 text-[#0F172A] transition hover:bg-[#F8FAFC] active:scale-[.98]">Cancel</button>
          </div>
        </div>
        <div className="flex flex-1 flex-col justify-between bg-white p-8">
          <div className="flex h-9 items-center justify-between">
            <h3 className="flex items-center gap-2 text-xl font-bold leading-7 text-[#0F172A]">
              <MK src={H(c.titleIcon)} s={24} color={t.fg} /> {c.title}
            </h3>
            <button aria-label="Close" onClick={onClose} className="grid h-9 w-9 place-items-center rounded-full bg-[#F1F5F9] text-[#0F172A] transition hover:bg-[#E2E8F0]"><IX size={16} strokeWidth={2.2} /></button>
          </div>
          <div className="rounded-lg border-[.8px] border-[#E7E7E7] bg-white">
            {c.rows.map((r, i) => (
              <div key={r.label} className={`flex items-center gap-[14px] px-5 py-4 ${i ? "border-t-[.8px] border-[#E7E7E7]" : ""}`}>
                <HI n={r.icon} s={44} />
                <div className="flex flex-1 flex-col">
                  <span className="text-sm font-medium leading-5 text-[#0F172A]">{r.label}</span>
                  {r.sub && <span className="text-xs leading-[18px] text-[#475569]">{r.sub}</span>}
                </div>
                {r.value && (
                  <div className="flex flex-col items-end text-right">
                    <span className="text-sm font-medium leading-5" style={{ color: r.valueDark ? "#0F172A" : t.fg }}>{r.value}</span>
                    {r.valueSub && <span className="text-xs leading-[18px] text-[#94A3B8]">{r.valueSub}</span>}
                  </div>
                )}
              </div>
            ))}
          </div>
          <div className="flex flex-col gap-1 rounded-[14px] px-[18px] py-[14px]" style={{ background: t.note }}>
            <span className="flex items-center gap-2 text-sm font-medium leading-5 text-[#0F172A]"><MK src="/figma/account/info.svg" s={16} color={t.fg} /> {c.noteTitle}</span>
            <span className="text-xs leading-[18px] text-[#475569]">{c.note}</span>
          </div>
        </div>
      </div>
    </Modal>
  );
}

function Help() {
  const q = useSearchParams();
  const [dlg, setDlg] = useState<Dlg>(q.get("modal") === "phone" ? "phone" : q.get("modal") === "email" ? "email" : q.get("modal") === "whatsapp" ? "whatsapp" : null);
  const [open, setOpen] = useState<number | null>(0);

  /** Figma "Card WhatsApp/Phone/Email": 226.67 × 221.6, radius/card, stroke/card, padding 22, gap 14. */
  const card = (kind: Exclude<Dlg, null>, chip: string, title: string, sub: string, cta: string, icon: React.ReactNode, tone: { chip: string; btn: string }) => (
    <div className="flex flex-col gap-[14px] rounded-lg border-[.8px] border-[#E7E7E7] bg-white p-[22px]">
      <div className="flex items-center justify-between">
        {icon}
        <span className={`rounded-full px-2.5 py-[3px] text-xs font-bold leading-[18px] ${tone.chip}`}>{chip}</span>
      </div>
      <div className="flex flex-col gap-1">
        <div className="text-xl font-bold leading-7 text-[#0F172A]">{title}</div>
        <div className="text-sm leading-5 text-[#475569]">{sub}</div>
      </div>
      <button onClick={() => setDlg(kind)} className={`flex h-11 w-full items-center justify-center gap-2 rounded-full text-sm font-medium leading-5 text-white transition active:scale-[.98] ${tone.btn}`}>{cta} <IArrowRight size={16} /></button>
    </div>
  );

  return (
    <AccountShell active="help" minH={1047}>
      <PageTitle title="Help & Support" sub="We’re here to help you." />

      {/* Figma "Hero": 720 × 270, radius 28, padding 20/20/20/44, gap 24, bg/brand-soft */}
      <section className="flex items-center gap-6 rounded-[28px] bg-[#EBFEFF] py-5 pl-11 pr-5">
        <div className="flex min-w-0 flex-1 flex-col items-start gap-3">
          <span className="flex items-center gap-1.5 rounded-full bg-[#CCFAFF] px-3 py-[5px] text-xs font-bold leading-[18px] text-[#0284D6]"><MK src={H("message.svg")} s={14} color="#0284D6" /> Support Center</span>
          <h2 className="text-xl font-bold leading-7 text-[#0F172A]">Need help?</h2>
          <p className="text-sm leading-5 text-[#475569]">Tell us what is going on and we will get you sorted.<br />We’re here to help you 24/7.</p>
        </div>
        <img src={H("hero.png")} alt="" width={340} height={230} draggable={false} className="h-[230px] w-[340px] shrink-0 rounded-[22px] object-cover" />
      </section>

      <div className="mt-8 flex flex-col gap-1">
        <h2 className="text-xl font-bold leading-7 text-[#0F172A]">Contact us</h2>
        <p className="text-sm leading-5 text-[#475569]">Pick the channel that suits you best.</p>
      </div>
      <div className="mt-4 grid grid-cols-3 gap-5">
        {card("whatsapp", "Online now", "WhatsApp", "Usually replies in minutes", "Open chat",
          <span className="grid h-[52px] w-[52px] place-items-center rounded-full bg-[#DCFCE7]"><MK src={H("message.svg")} s={20} color="#16A34A" /></span>,
          { chip: "bg-[#DCFCE7] text-[#16A34A]", btn: "bg-[#16A34A] hover:bg-[#15803D]" })}
        {card("phone", "Call us", "Phone", "Mon – Fri · 9 AM – 6 PM", "Call support", <HI n="card-phone.svg" s={52} />,
          { chip: "bg-[#EBFEFF] text-[#0284D6]", btn: "bg-[#01A3FE] hover:bg-[#0284D6]" })}
        {card("email", "24 h", "Email", "Response within 24 hours", "Send email", <HI n="card-email.svg" s={52} />,
          { chip: "bg-[#FFEDD5] text-[#EA580C]", btn: "bg-[#EA580C] hover:bg-[#C2410C]" })}
      </div>

      <div className="mt-8 flex items-center justify-between">
        <h2 className="text-xl font-bold leading-7 text-[#0F172A]">Frequently asked questions</h2>
        <button className="text-sm font-medium leading-5 text-[#0284D6] hover:underline">View all</button>
      </div>
      <div className="mt-4 flex flex-col gap-3">
        {faqs.map((f, i) => {
          const on = open === i;
          return (
            <div key={f.q} className={`border px-[22px] ${on ? "flex flex-col gap-2.5 rounded-lg border-[#01A3FE] bg-[#EBFEFF] py-[18px]" : "rounded-[20px] border-[#E7E7E7] bg-white"}`}>
              <button onClick={() => setOpen(on ? null : i)} className={`flex w-full items-center justify-between text-left text-sm font-medium leading-5 ${on ? "text-[#0284D6]" : "h-[50px] text-[#0F172A]"}`}>
                {f.q}
                <FiMask name="chevronDown" size={16} color={on ? "#0284D6" : "#475569"} className={on ? "rotate-180" : ""} />
              </button>
              {on && <p className="text-sm leading-5 text-[#475569]">{f.a}</p>}
            </div>
          );
        })}
      </div>

      {dlg && <SupportDialog kind={dlg} onClose={() => setDlg(null)} />}
    </AccountShell>
  );
}
