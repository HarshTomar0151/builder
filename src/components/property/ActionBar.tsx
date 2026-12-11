"use client";

import { useEffect, useRef, useState } from "react";
import { openDialog } from "./Dialogs";
import { Pi } from "./Pi";

const btn = "flex h-11 items-center gap-2 rounded-full pl-[18px] pr-5 text-sm font-medium leading-5 transition duration-150 hover:-translate-y-px active:scale-95";

function Bar({ saved, onSave }: { saved: boolean; onSave: () => void }) {
  return (
    <div className="flex h-[65.6px] items-center justify-center gap-4 rounded-lg border-[0.8px] border-[#E7E7E7] bg-[#EBFEFF] px-10 py-2">
      <button className="flex items-center gap-2 text-left text-xs leading-[18px] text-[#475569]">
        <Pi name="swipe-left.svg" size={48} />
        <span>Previous<br />Listing</span>
      </button>
      <span className="h-7 w-px bg-[#E2E8F0]" />
      <button onClick={() => openDialog("whatsapp")} className={`${btn} bg-[#16A34A] text-white shadow-[0_4px_5px_rgba(0,0,0,.16)] hover:bg-[#15803D]`}>
        <Pi name="whatsapp-bar.svg" w={20} h={19} /> WhatsApp
      </button>
      <button onClick={onSave} aria-pressed={saved} className={`${btn} bg-[#DC2626] text-white shadow-[0_4px_5px_rgba(0,0,0,.16)] hover:bg-[#B91C1C]`}>
        <span key={String(saved)} className={saved ? "lm-pop" : ""}><Pi name="heart-bar.svg" size={20} /></span>
        {saved ? "Saved" : "Save"}
      </button>
      <button onClick={() => openDialog("comments")} className={`${btn} border-[1.5px] border-[#E2E8F0] bg-[#F8FAFC] text-[#475569] hover:bg-white`}>
        <Pi name="msg.svg" size={20} /> Comments
      </button>
      <button onClick={() => openDialog("share")} className={`${btn} border-[1.5px] border-brand bg-white text-[#0284D6] hover:bg-[#EBFEFF]`}>
        <Pi name="share.svg" size={20} /> Share
      </button>
      <button onClick={() => openDialog("contact")} className={`${btn} bg-brand text-white shadow-[0_4px_5px_rgba(0,0,0,.16)] hover:bg-[#0284D6]`}>
        <Pi name="phone-bar.svg" size={20} /> Call
      </button>
      <span className="h-7 w-px bg-[#E2E8F0]" />
      <button className="flex items-center gap-2 text-left text-xs leading-[18px] text-[#475569]">
        <span>Next Listing<br />1 / 12</span>
        <Pi name="swipe-right.svg" size={48} />
      </button>
    </div>
  );
}

/** Action bar: sits under the gallery; once it leaves the viewport it sticks to the bottom (Property 3.2). */
export function ActionBar() {
  const spacer = useRef<HTMLDivElement>(null);
  const [fixed, setFixed] = useState(false);
  const [saved, setSaved] = useState(false);
  const [toast, setToast] = useState(false);
  const toggleSave = () => {
    setSaved((s) => {
      if (!s) { setToast(true); setTimeout(() => setToast(false), 4200); } else setToast(false);
      return !s;
    });
  };

  useEffect(() => {
    const check = () => {
      const r = spacer.current?.getBoundingClientRect();
      // once the footer scrolls into view the sticky bar goes away (Figma: footer ends the page)
      const f = document.querySelector("footer")?.getBoundingClientRect();
      const footerShown = !!f && f.top < window.innerHeight;
      if (r) setFixed((r.top < 0 || r.bottom > window.innerHeight) && !footerShown);
    };
    check();
    window.addEventListener("scroll", check, { passive: true });
    window.addEventListener("resize", check);
    return () => {
      window.removeEventListener("scroll", check);
      window.removeEventListener("resize", check);
    };
  }, []);

  return (
    <>
      <div ref={spacer} className="h-[65.6px]">
        {!fixed && <Bar saved={saved} onSave={toggleSave} />}
      </div>
      {fixed && (
        <div className="fixed inset-x-0 bottom-0 z-30 px-0 shadow-[0_-6px_20px_rgba(15,23,41,.12)]">
          <div className="bg-[#EBFEFF]">
            <div className="mx-auto max-w-[1100px]">
              <Bar saved={saved} onSave={toggleSave} />
            </div>
          </div>
        </div>
      )}
      {toast && (
        <button
          onClick={() => { setToast(false); openDialog("comments"); }}
          className="lm-pop fixed left-1/2 top-[150px] z-50 flex -translate-x-1/2 items-center gap-3 rounded-xl bg-[#1E293B] py-3 pl-3.5 pr-5 text-left text-white shadow-[0_8px_24px_rgba(15,23,41,.3)]"
        >
          <span className="grid h-6 w-6 place-items-center rounded-full bg-[#22C55E]"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12.500l4.500 4.500L19 7.500" /></svg></span>
          <span>
            <span className="block text-xs font-medium leading-4">Saved to Dream Home</span>
            <span className="block text-[11px] leading-4 text-white/70">Add your thoughts for the group</span>
          </span>
        </button>
      )}
    </>
  );
}
