"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { Fi, FiMask, type FiName } from "../ui/Fi";
import { NotificationsDropdown } from "./NotificationsDropdown";
import { GuestHeader } from "./GuestHeader";
import { useClickOutside } from "../ui/useClickOutside";
import { currencies, languages } from "@/lib/places";
import { WeNotifications } from "@/components/wesearch/WeNotifications";

interface Props {
  /** "guest" = before login, transparent over the hero image */
  variant?: "app" | "guest";
  /** which nav item gets the gradient pill */
  active?: "explore" | "lifemap" | "wesearch" | "matches" | "account";
  /** My LifeMap uses a shorter (176px) hero */
  compact?: boolean;
  onSignIn?: () => void;
  onRegister?: () => void;
}

const pillBg = "linear-gradient(135deg,#10D1FC 0%,#0CDBFB 50%,#08A1FA 100%)";
const pillFill = "linear-gradient(135deg,rgba(10,192,252,.25),rgba(26,238,251,.10)), #071738";

function NavItem({
  href,
  icon,
  size = 21,
  active,
  children,
  badge,
  solid,
}: {
  href: string;
  icon: FiName;
  size?: number;
  active?: boolean;
  /** Profile & Account screens: active pill is a solid brand gradient */
  solid?: boolean;
  children: React.ReactNode;
  badge?: string;
}) {
  if (active) {
    return (
      <Link href={href} className="relative rounded-full p-[1.24px]" style={{ background: pillBg }}>
        <span className="flex h-[44.5px] items-center gap-3 rounded-full px-5 font-medium" style={{ background: solid ? "linear-gradient(135deg,#10D1FC 0%,#08A1FA 100%)" : pillFill }}>
          <Fi name={icon} size={size} />
          {children}
        </span>
        {badge && (
          <span className="absolute -right-1 -top-2 grid h-[18px] min-w-[18px] place-items-center rounded-full border border-white bg-[#EF4444] px-1 text-[10px] font-bold leading-none">
            {badge}
          </span>
        )}
      </Link>
    );
  }
  return (
    <Link href={href} className="relative flex items-center gap-2 font-normal">
      {icon === "search" ? <FiMask name="search" size={size} color="#fff" /> : <Fi name={icon} size={size} />} {children}
      {badge && (
        <span className="absolute -right-3 -top-2.5 grid h-[18px] min-w-[18px] place-items-center rounded-full bg-[#EF4444] px-1 text-[10px] font-bold leading-none">
          {badge}
        </span>
      )}
    </Link>
  );
}

/** Language & currency popover (Figma 3.9): 340 x 454 */
function LangCurrency({ lang, cur, onApply }: { lang: string; cur: string; onApply: (l: string, c: string) => void }) {
  const [l, setL] = useState(lang);
  const [c, setC] = useState(cur);
  return (
    <div className="absolute right-0 top-full z-50 mt-2 flex w-[340px] flex-col gap-4 rounded-2xl border border-[#E2E8F0] bg-white p-5 text-[#0F172A] shadow-[0_12px_32px_rgba(15,23,41,.16)]">
      <div className="text-base font-bold leading-5">Language &amp; currency</div>
      <div className="flex flex-col gap-2">
        <div className="text-[11px] font-semibold leading-[14px] text-[#475569]">LANGUAGE</div>
        {languages.map((x) => {
          const on = l === x.code;
          return (
            <button
              key={x.code}
              onClick={() => setL(x.code)}
              className={`flex h-[50px] w-full items-center gap-3 rounded-[10px] border px-3 py-2.5 text-left text-base font-medium ${
                on ? "border-brand bg-[#EAF7FF]" : "border-[#E2E8F0] bg-white hover:bg-[#F8FAFC]"
              }`}
            >
              <span className={`grid h-7 w-7 shrink-0 place-items-center rounded-full text-[10px] font-bold ${on ? "bg-brand text-white" : "bg-[#F1F5F9] text-[#475569]"}`}>
                {x.code}
              </span>
              <span className="flex-1">{x.label}</span>
              {on && <Fi name="check" size={16} />}
            </button>
          );
        })}
      </div>
      <div className="flex flex-col gap-2">
        <div className="text-[11px] font-semibold leading-[14px] text-[#475569]">CURRENCY</div>
        <div className="flex gap-2">
          {currencies.map((x) => (
            <button
              key={x}
              onClick={() => setC(x)}
              className={`h-[34px] rounded-full border px-3.5 text-[13px] font-semibold ${
                c === x ? "border-brand bg-brand text-white" : "border-[#E2E8F0] bg-white text-[#0F172A] hover:bg-[#F8FAFC]"
              }`}
            >
              {x}
            </button>
          ))}
        </div>
      </div>
      <button onClick={() => onApply(l, c)} className="h-[42px] w-full rounded-full bg-brand text-sm font-bold text-white hover:bg-brand-dark">
        Apply
      </button>
    </div>
  );
}

/**
 * Figma "Hero Section": 1440 x 234 (176 on My LifeMap), bg = /header-hero.png,
 * content width 1100. Logo row top 38, nav row top 96, search bar overlaps at top 198.
 */
export function Header({ variant = "app", active = "explore", compact, onSignIn, onRegister }: Props) {
  /** Figma "04 · Profile & Account" frames label the wishlist link "My Wishlist" and show no badge. */
  const profileFrame = active === "account" || active === "matches";
  const [open, setOpen] = useState(false);
  const [langOpen, setLangOpen] = useState(false);
  const [lang, setLang] = useState("EN");
  const [cur, setCur] = useState("USD");
  const ref = useRef<HTMLDivElement>(null);
  const langRef = useRef<HTMLDivElement>(null);
  useClickOutside(ref, () => setOpen(false), open);
  useClickOutside(langRef, () => setLangOpen(false), langOpen);

  if (variant === "guest") return <GuestHeader onSignIn={onSignIn} onRegister={onRegister} />;
  const short = languages.find((x) => x.code === lang)?.short ?? "Eng";

  return (
    <header
      className={`relative bg-[#071738] text-white ${compact ? "h-[176px]" : "h-[234px]"}`}
      style={{
        backgroundImage: "url(/header-hero.png)",
        backgroundSize: "100% auto",
        backgroundPosition: "center 50%",
        backgroundRepeat: "no-repeat",
      }}
    >
      <div className="mx-auto max-w-[1100px] px-6 pt-[38px] lg:px-0">
        {/* top row */}
        <div className="flex items-center justify-between">
          <Link href="/" className="flex items-center gap-4">
            <span className="grid h-10 w-10 place-items-center rounded-full bg-[#F8FAFC] text-[#0f172a]">
              <Fi name="menu" size={20} />
            </span>
            <span className="text-xl font-bold leading-7">LifeMatch</span>
          </Link>

          <div className="flex items-center gap-3 text-sm font-medium">
            <div ref={ref} className="relative">
              <button
                aria-label="Notifications"
                onClick={() => setOpen((o) => !o)}
                className="relative grid h-10 w-10 place-items-center rounded-full bg-white/[0.14] hover:bg-white/20"
              >
                <Fi name="bell" size={20} />
                <span className="absolute -right-1 -top-1 grid h-5 w-5 place-items-center rounded-full border-2 border-white bg-[#EF4444] text-[11px] font-bold leading-none">
                  4
                </span>
              </button>
              {open && active !== "wesearch" && <NotificationsDropdown />}
            </div>
            <Link href="/my-ads" className="relative flex h-10 items-center gap-2 rounded-full bg-white/[0.14] px-[14px] leading-none hover:bg-white/20">
              <Fi name="myAds" size={18} /> My ads
              <span className="absolute -right-0.5 -top-0.5 h-3 w-3 rounded-full border-2 border-white bg-[#EF4444]" />
            </Link>
            <div ref={langRef} className="relative">
              <button
                onClick={() => setLangOpen((o) => !o)}
                className="flex h-10 items-center gap-2 rounded-full bg-white/[0.14] px-[14px] leading-5 hover:bg-white/20"
              >
                <Fi name="globe" size={16} /> {short} | {cur}
              </button>
              {langOpen && (
                <LangCurrency
                  key={`${lang}-${cur}`}
                  lang={lang}
                  cur={cur}
                  onApply={(l, c) => {
                    setLang(l);
                    setCur(c);
                    setLangOpen(false);
                  }}
                />
              )}
            </div>
            <button aria-label="Help" className="grid h-10 w-10 place-items-center rounded-full bg-white/[0.14] hover:bg-white/20">
              <Fi name="help" size={20} />
            </button>
            <Link href="/add-listing" className="leading-5 hover:underline">List your property</Link>
            <Link href="/profile" aria-label="Profile" className="-my-2 block">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/figma/ad67d24ad849f7c3.png" alt="Profile" className="h-14 w-14 rounded-full object-cover ring-2 ring-white/80" />
            </Link>
          </div>
        </div>

        {/* nav row */}
        <nav className="relative mt-[14px] flex h-[47px] items-center gap-6 text-sm leading-5">
          {open && active === "wesearch" && <WeNotifications onClose={() => setOpen(false)} />}
          <NavItem href="/explore" icon="search" active={active === "explore"}>
            Explore
          </NavItem>
          <NavItem href="/wesearch" icon="heartWhite" active={active === "wesearch"} badge={profileFrame ? undefined : "3"}>
            {profileFrame ? "My Wishlist" : "WeSearch"}
          </NavItem>
          <NavItem href="/matches" icon="sparkles" badge="12" active={active === "matches"} solid>
            New matches
          </NavItem>
          <NavItem href="/lifemap" icon="mapWhite" size={18} active={active === "lifemap"}>
            My LifeMap
          </NavItem>
        </nav>
      </div>
    </header>
  );
}
