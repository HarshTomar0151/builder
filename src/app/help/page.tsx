"use client";

import { Suspense, useState } from "react";
import { useSearchParams } from "next/navigation";
import { AccountShell, PageTitle } from "@/components/account/AccountShell";
import { IArrowRight, IChat, IChevDown, IChevUp, ICheck, IClock, IHeadset, IInfo, IMail, IPhone, IX } from "@/components/account/AccIcons";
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

const theme = {
  phone: { left: "bg-[#E6FBFF]", fg: "text-[#0284D6]", btn: "bg-[#01A3FE] hover:bg-[#0284D6]", note: "bg-[#E6FBFF] text-[#0284D6]", soft: "bg-[#E6FBFF]" },
  email: { left: "bg-[#FFEFE0]", fg: "text-[#EA580C]", btn: "bg-[#EA580C] hover:bg-[#C2410C]", note: "bg-[#FFEFE0] text-[#EA580C]", soft: "bg-[#FFEDD5]" },
  whatsapp: { left: "bg-[#E8FBEF]", fg: "text-[#16A34A]", btn: "bg-[#16A34A] hover:bg-[#15803D]", note: "bg-[#DCFCE7] text-[#16A34A]", soft: "bg-[#DCFCE7]" },
} as const;

function SupportDialog({ kind, onClose }: { kind: Exclude<Dlg, null>; onClose: () => void }) {
  const t = theme[kind];
  const c = {
    phone: { icon: <IPhone size={40} />, h: "Speak with our support team", p: "Call us directly and get real-time assistance from our experts.", cta: "Call 055-664-1996", title: "Phone Details", rows: [["Phone Number", "055-664-1996", <IPhone key="a" size={16} />], ["Available Hours", "Mon - Fri · 9:00 AM - 6:00 PM", <IClock key="b" size={16} />], ["What to expect", "Short wait time and dedicated support", <IHeadset key="c" size={16} />]], note: ["Note", "Standard carrier charges may apply for voice calls."], href: "tel:0556641996" },
    email: { icon: <IMail size={40} />, h: "Email our support team", p: "Send us your questions and get a detailed response from our experts.", cta: "Compose Email", title: "Email Support Details", rows: [["Email", "support@lifematch.com", <IMail key="a" size={16} />], ["Response time", "Within 2 days", <IClock key="b" size={16} />], ["What to expect", "Short wait time and dedicated support", <IHeadset key="c" size={16} />]], note: ["", "Our team responds to emails in the order they are received."], href: "mailto:support@lifematch.com" },
    whatsapp: { icon: <IChat size={40} />, h: "Chat with us on WhatsApp", p: "Our support team is online and usually replies in minutes.", cta: "Continue to WhatsApp", title: "WhatsApp", rows: [["Number", "+972 233 2233404", <IPhone key="a" size={16} />], ["Typical response time", "Within a few minutes", <IClock key="b" size={16} />], ["Available", "24/7", <ICheck key="c" size={16} />]], note: ["Tip", "Have your listing ID or order details ready to get faster help."], href: "https://wa.me/972233223404" },
  }[kind];
  return (
    <Modal onClose={onClose} className="flex h-[440px] w-[880px] overflow-hidden rounded-3xl">
      <div className={`flex w-[340px] shrink-0 flex-col items-center px-8 pt-9 ${t.left}`}>
        <span className={`grid h-[92px] w-[92px] place-items-center rounded-full bg-white ${t.fg}`}>{c.icon}</span>
        <h2 className="mt-[22px] text-center text-xl font-bold leading-7 text-[#0F172A]">{c.h}</h2>
        <p className="mt-3 text-center text-xs leading-5 text-[#475569]">{c.p}</p>
        <a href={c.href} className={`mt-auto flex h-[50px] w-full items-center justify-center gap-2 rounded-full text-sm font-medium text-white transition active:scale-[.98] ${t.btn}`}>{kind === "phone" && <IPhone size={16} />}{kind === "email" && <IMail size={16} />}{kind === "whatsapp" && <IChat size={16} />}{c.cta}</a>
        <button onClick={onClose} className="mb-9 mt-3.5 h-[50px] w-full rounded-full bg-white text-sm font-medium text-[#0F172A] transition hover:bg-[#F8FAFC]">Cancel</button>
      </div>
      <div className="flex flex-1 flex-col p-8">
        <div className="flex items-center justify-between">
          <h3 className={`flex items-center gap-2 text-xl font-bold leading-7 text-[#0F172A]`}><span className={t.fg}>{kind === "phone" ? <IPhone size={18} /> : kind === "email" ? <IMail size={18} /> : <IChat size={18} />}</span> {c.title}</h3>
          <button aria-label="Close" onClick={onClose} className="grid h-9 w-9 place-items-center rounded-full bg-[#F1F5F9] hover:bg-[#E2E8F0]"><IX size={16} strokeWidth={2.2} /></button>
        </div>
        <div className="mt-[22px] rounded-xl border-[.8px] border-[#E7E7E7]">
          {c.rows.map(([l, v, ic], i) => (
            <div key={l as string} className={`flex h-[76px] items-center gap-4 px-4 ${i ? "border-t-[.8px] border-[#E7E7E7]" : ""}`}>
              <span className={`grid h-9 w-9 place-items-center rounded-full ${t.soft} ${t.fg}`}>{ic}</span>
              <span className="flex-1 text-sm font-medium leading-5 text-[#0F172A]">{l as string}</span>
              <span className={`max-w-[200px] text-right text-xs font-medium leading-[18px] ${t.fg}`}>{v as string}</span>
            </div>
          ))}
        </div>
        <div className={`mt-4 flex flex-col gap-1.5 rounded-xl p-[18px] ${t.note}`}>
          {c.note[0] && <span className="flex items-center gap-2 text-xs font-bold leading-5"><IInfo size={14} /> {c.note[0]}</span>}
          <span className="text-xs leading-[18px] text-[#475569]">{c.note[1]}</span>
        </div>
      </div>
    </Modal>
  );
}

function Help() {
  const q = useSearchParams();
  const [dlg, setDlg] = useState<Dlg>(q.get("modal") === "phone" ? "phone" : q.get("modal") === "email" ? "email" : q.get("modal") === "whatsapp" ? "whatsapp" : null);
  const [open, setOpen] = useState<number | null>(0);

  const card = (kind: Exclude<Dlg, null>, chip: string, title: string, sub: string, cta: string, icon: React.ReactNode, tone: { ic: string; chip: string; btn: string }) => (
    <div className="flex h-[221.6px] flex-col rounded-xl border-[.8px] border-[#E7E7E7] bg-white p-5">
      <div className="flex items-start justify-between">
        <span className={`grid h-10 w-10 place-items-center rounded-full ${tone.ic}`}>{icon}</span>
        <span className={`rounded-full px-2 py-[2px] text-[11px] font-bold leading-4 ${tone.chip}`}>{chip}</span>
      </div>
      <div className="mt-4 text-base font-bold leading-6 text-[#0F172A]">{title}</div>
      <div className="mt-1 text-xs leading-[18px] text-[#475569]">{sub}</div>
      <button onClick={() => setDlg(kind)} className={`mt-auto flex h-10 w-full items-center justify-center gap-2 rounded-full text-xs font-medium text-white transition active:scale-[.98] ${tone.btn}`}>{cta} <IArrowRight size={14} /></button>
    </div>
  );

  return (
    <AccountShell active="help" minH={1047}>
      <PageTitle title="Help & Support" sub="We’re here to help you." />

      <section className="relative flex h-[270px] overflow-hidden rounded-2xl bg-[#E6FBFF]">
        <div className="flex w-[292px] flex-col justify-center gap-3 pl-11">
          <span className="flex w-fit items-center gap-1.5 rounded-full bg-[#CCFAFF] px-3 py-1 text-xs font-medium text-[#0284D6]"><IChat size={12} /> Support Center</span>
          <h2 className="text-[28px] font-bold leading-9 text-[#0F172A]">Need help?</h2>
          <p className="text-xs leading-5 text-[#475569]">Tell us what is going on and we will get you sorted. We’re here to help you 24/7.</p>
        </div>
        <div className="absolute right-5 top-5 grid h-[230px] w-[340px] place-items-center overflow-hidden rounded-2xl" style={{ background: "linear-gradient(135deg,#BFE3FF 0%,#7CC4FF 55%,#9AD1FF 100%)" }}>
          <span className="grid h-[110px] w-[110px] place-items-center rounded-full bg-white/90 text-[#0284D6] shadow-[0_12px_30px_rgba(2,132,214,.35)]"><IHeadset size={58} strokeWidth={1.4} /></span>
          <span className="absolute left-8 top-10 h-9 w-20 rounded-full bg-white/80" />
          <span className="absolute bottom-8 right-8 h-10 w-24 rounded-full bg-white/80" />
        </div>
      </section>

      <div className="mt-[22px] flex h-[52px] flex-col gap-0.5">
        <h2 className="text-xl font-bold leading-7 text-[#0F172A]">Contact us</h2>
        <p className="text-xs leading-5 text-[#475569]">Pick the channel that suits you best.</p>
      </div>
      <div className="mt-4 grid grid-cols-3 gap-4">
        {card("whatsapp", "Online now", "WhatsApp", "Usually replies in minutes", "Open chat", <IChat size={18} />, { ic: "bg-[#DCFCE7] text-[#16A34A]", chip: "bg-[#DCFCE7] text-[#16A34A]", btn: "bg-[#16A34A] hover:bg-[#15803D]" })}
        {card("phone", "Call us", "Phone", "Mon - Fri · 9 AM – 6 PM", "Call support", <FiMask name="phone" size={18} color="#0284D6" />, { ic: "bg-[#E6FBFF] text-[#0284D6]", chip: "bg-[#E6FBFF] text-[#0284D6]", btn: "bg-[#01A3FE] hover:bg-[#0284D6]" })}
        {card("email", "24 h", "Email", "Response within 24 hours", "Send email", <IMail size={18} />, { ic: "bg-[#FFEDD5] text-[#EA580C]", chip: "bg-[#FFEDD5] text-[#EA580C]", btn: "bg-[#EA580C] hover:bg-[#C2410C]" })}
      </div>

      <div className="mt-8 flex items-center justify-between">
        <h2 className="text-xl font-bold leading-7 text-[#0F172A]">Frequently asked questions</h2>
        <button className="text-xs font-medium text-[#0284D6] hover:underline">View all</button>
      </div>
      <div className="mt-4 flex flex-col gap-3">
        {faqs.map((f, i) => {
          const on = open === i;
          return (
            <div key={f.q} className={`rounded-xl border ${on ? "border-[#01A3FE] bg-[#E6FBFF]" : "border-[#E7E7E7] bg-white"}`}>
              <button onClick={() => setOpen(on ? null : i)} className={`flex h-[52px] w-full items-center justify-between px-[18px] text-sm ${on ? "font-medium text-[#0284D6]" : "text-[#0F172A]"}`}>
                {f.q} {on ? <IChevUp size={16} /> : <IChevDown size={16} />}
              </button>
              {on && <p className="px-[18px] pb-4 text-xs leading-5 text-[#475569]">{f.a}</p>}
            </div>
          );
        })}
      </div>

      {dlg && <SupportDialog kind={dlg} onClose={() => setDlg(null)} />}
    </AccountShell>
  );
}
