"use client";

import { useEffect, useState } from "react";
import { variants, type Variant } from "@/lib/property-variants";
import { Pi } from "./Pi";

/** Figma "Listing title bar" (1440x120) + "Section tabs" (1440x65). Sticky on scroll (Property 3.1). */
export function PropertyHeader({ variant = "rent" }: { variant?: Variant }) {
  const v = variants[variant];
  const tabs = v.tabs;
  const [active, setActive] = useState("overview");

  useEffect(() => {
    const onScroll = () => {
      let cur = tabs[0].id;
      for (const t of tabs) {
        const el = document.getElementById(t.id);
        if (el && el.getBoundingClientRect().top <= 230) cur = t.id;
      }
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 8) cur = tabs[tabs.length - 1].id;
      setActive(cur);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [tabs]);

  const go = (id: string) => {
    setActive(id);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <div className="sticky top-0 z-40">
      <div className="h-[120px] bg-[linear-gradient(90deg,#0b1437,#142460)]">
        <div className="mx-auto flex h-full max-w-[1100px] items-center justify-between">
          <div className="flex flex-col gap-2.5">
            <div className="flex items-center gap-3">
              <h1 className="text-2xl font-bold leading-8 text-white">{v.title}</h1>
              {variant !== "project" && (
                <span className="flex items-center gap-1.5 rounded-full bg-[#10D1FC] px-3 py-1 text-sm font-medium leading-5 text-[#0B1840]">
                  {v.tag}
                  {v.tagMenu && <Pi name="stay-chevron.svg" size={14} />}
                </span>
              )}
            </div>
            <div className="flex items-center gap-2 text-sm font-medium leading-5 text-white">
              <Pi name="pin.svg" size={16} />
              <span>Israelis 22, Tel-Aviv, Israel</span>
              <span>·</span>
              <span>10.8 km from my office</span>
            </div>
          </div>
          <div className="flex flex-col items-end gap-2">
            <div className="flex items-baseline gap-3">
              <span className="text-[32px] font-bold leading-tight text-white">{v.price}</span>
              {v.period && <span className="text-sm font-medium leading-5 text-[#CBD5E1]">{v.period}</span>}
            </div>
            <div className="flex items-center gap-2.5 text-sm font-medium leading-5 text-[#CBD5E1]">
              {v.meta}
              {variant !== "project" && <Pi name="agency-fees-header.svg" size={19.7} />}
            </div>
          </div>
        </div>
      </div>
      <nav className="border-b border-[#E2E8F0] bg-white" aria-label="Sections">
        <div className="mx-auto flex max-w-[1100px] items-center justify-between py-3.5">
          {tabs.map((t) => (
            <button
              key={t.id}
              onClick={() => go(t.id)}
              className={`h-9 shrink-0 whitespace-nowrap rounded-full px-5 text-sm font-medium leading-5 transition ${
                active === t.id ? "bg-[#10D1FC] text-white" : "text-[#475569] hover:bg-[#F1F5F9]"
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>
      </nav>
    </div>
  );
}
