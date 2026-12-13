"use client";

import { useState } from "react";
import { Modal } from "@/components/ui/Modal";
import { FiMask } from "@/components/ui/Fi";
import { account } from "@/lib/account-data";
import { ICheck, ICopy, IMail, ISmartphone, IX } from "./AccIcons";
import { ghostBtn, solidBtn } from "./AccountShell";

export type Channel = "whatsapp" | "email" | "native";

/** deterministic pseudo QR (visual only) */
export function Qr({ size = 168 }: { size?: number }) {
  const n = 25;
  const cells: boolean[] = [];
  let s = 7;
  for (let i = 0; i < n * n; i++) {
    s = (s * 1103515245 + 12345) & 0x7fffffff;
    cells.push((s >> 16) % 2 === 0);
  }
  const finder = (x: number, y: number) => (x < 8 && y < 8) || (x >= n - 8 && y < 8) || (x < 8 && y >= n - 8);
  const rect = (x: number, y: number) => {
    const fx = x >= n - 8 ? x - (n - 8) : x;
    const fy = y >= n - 8 ? y - (n - 8) : y;
    if (fx === 7 || fy === 7) return false;
    return fx === 0 || fx === 6 || fy === 0 || fy === 6 || (fx >= 2 && fx <= 4 && fy >= 2 && fy <= 4);
  };
  const c = size / n;
  return (
    <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} aria-label="QR code">
      {Array.from({ length: n * n }, (_, i) => {
        const x = i % n, y = Math.floor(i / n);
        const on = finder(x, y) ? rect(x, y) : cells[i];
        return on ? <rect key={i} x={x * c} y={y * c} width={c + 0.3} height={c + 0.3} fill="#0F172A" /> : null;
      })}
    </svg>
  );
}

function Radio({ on }: { on: boolean }) {
  return (
    <span className={`grid h-[18px] w-[18px] shrink-0 place-items-center rounded-full border-[1.5px] ${on ? "border-[#01A3FE]" : "border-[#CBD5E1]"}`}>
      {on && <span className="h-2.5 w-2.5 rounded-full bg-[#01A3FE]" />}
    </span>
  );
}

const chans: { id: Channel; label: string; desc: string; icon: React.ReactNode }[] = [
  { id: "whatsapp", label: "WhatsApp", desc: "Instant matches in your WhatsApp chat", icon: <FiMask name="whatsappSm" size={18} color="#16A34A" /> },
  { id: "email", label: "Email", desc: `Sent to ${account.email}`, icon: <IMail size={18} className="text-[#0284D6]" /> },
  { id: "native", label: "Native app", desc: "Push notifications on your phone", icon: <ISmartphone size={18} className="text-[#0284D6]" /> },
];

/** Profile 2.9 – 2.12 · Notification settings modal (600 wide) */
export function NotifyModal({ channel: c0, connected: k0, onClose, onSave }: { channel: Channel; connected: boolean; onClose: () => void; onSave: (c: Channel, connected: boolean) => void }) {
  const [channel, setChannel] = useState<Channel>(c0);
  const [connected, setConnected] = useState(k0);
  const [email, setEmail] = useState(account.email);
  const [digest, setDigest] = useState<"daily" | "every">("daily");
  const [copied, setCopied] = useState(false);

  return (
    <Modal onClose={onClose} className="w-[600px] rounded-[20px] p-[29px]">
      <div className="flex items-start justify-between">
        <div className="flex flex-col gap-1">
          <h2 className="text-lg font-bold leading-[25px] text-[#0F172A]">Notification settings</h2>
          <p className="text-xs leading-4 text-[#475569]">Choose how and when you get your new property matches.</p>
        </div>
        <button aria-label="Close" onClick={onClose} className="grid h-9 w-9 place-items-center rounded-full bg-[#F1F5F9] hover:bg-[#E2E8F0]"><IX size={16} strokeWidth={2.2} /></button>
      </div>

      <div className="mt-[20px]">
        <div className="text-xs font-bold leading-[18px] text-[#0F172A]">1 · Channel</div>
        <div className="mt-2.5 grid grid-cols-3 gap-2.5">
          {chans.map((x) => {
            const on = channel === x.id;
            return (
              <button key={x.id} onClick={() => setChannel(x.id)} className={`flex h-[91px] flex-col gap-1.5 rounded-xl border p-3 text-left transition ${on ? "border-[#01A3FE] bg-[#EAF7FF] border-[1.5px]" : "border-[#E2E8F0] bg-white hover:bg-[#F8FAFC]"}`}>
                <span className="flex items-center gap-2 text-sm font-bold leading-5 text-[#0F172A]">
                  {x.icon} <span className="flex-1">{x.label}</span> <Radio on={on} />
                </span>
                <span className="text-xs leading-4 text-[#475569]">{x.desc}</span>
              </button>
            );
          })}
        </div>

        {channel === "whatsapp" && (
          <div className="mt-2.5">
            {connected ? (
              <>
                <div className="flex h-[71px] items-center gap-3 rounded-xl border border-[#86EFAC] bg-[#E8FBEF] px-4">
                  <span className="grid h-10 w-10 place-items-center rounded-full bg-[#22C55E] text-white"><ICheck size={20} strokeWidth={2.6} /></span>
                  <div className="flex-1">
                    <div className="text-sm font-bold leading-5 text-[#0F172A]">WhatsApp connected</div>
                    <div className="text-xs leading-4 text-[#475569]">{account.phone.replace(" 4567", " 4567")} · linked from your WhatsApp chat</div>
                  </div>
                  <button onClick={() => setConnected(false)} className="text-sm font-medium text-[#16A34A] hover:underline">Disconnect</button>
                </div>
                <p className="mt-2.5 text-xs leading-4 text-[#475569]">You will get your matches in this chat. You can disconnect any time.</p>
              </>
            ) : (
              <>
                <button onClick={() => setConnected(true)} className="flex h-[54px] w-full items-center justify-center gap-2 rounded-xl bg-[#25D366] text-base font-medium text-white transition hover:bg-[#1FBA59] active:scale-[.99]">
                  <FiMask name="whatsappSm" size={20} color="#fff" /> Open WhatsApp
                </button>
                <p className="mt-2.5 text-xs leading-4 text-[#475569]">A chat with LifeMatch opens. Send the pre-filled message and we link your number automatically.</p>
              </>
            )}
          </div>
        )}
        {channel === "email" && (
          <div className="mt-2.5 flex flex-col gap-1.5">
            <label className="text-xs leading-[15px] text-[#475569]">Email address</label>
            <input value={email} onChange={(e) => setEmail(e.target.value)} className="h-11 w-full rounded-xl border border-[#E2E8F0] px-3.5 text-sm text-[#0F172A] outline-none focus:border-[#01A3FE]" />
          </div>
        )}
        {channel === "native" && (
          <div className="mt-2.5 flex h-[200px] items-center gap-[18px] rounded-xl bg-[#F1F5F9] p-4">
            <div className="grid h-[168px] w-[168px] shrink-0 place-items-center rounded-lg bg-white p-2"><Qr size={152} /></div>
            <div className="flex flex-col gap-2">
              <div className="text-sm font-bold leading-5 text-[#0F172A]">Get the LifeMatch app first</div>
              <p className="text-xs leading-4 text-[#475569]">To receive push notifications, scan the code with your phone camera or open the link below to download the app.</p>
              <div className="flex h-8 items-center justify-between rounded-lg border border-[#E2E8F0] bg-white px-2.5 text-xs text-[#0284D6]">
                lifematch.app/download
                <button aria-label="Copy link" onClick={() => { navigator.clipboard?.writeText("lifematch.app/download"); setCopied(true); setTimeout(() => setCopied(false), 1200); }} className="text-[#475569]">
                  {copied ? <ICheck size={13} /> : <ICopy size={13} />}
                </button>
              </div>
              <div className="flex gap-2">
                <button className="h-8 rounded-full bg-[#0F172A] px-3.5 text-xs font-semibold text-white">App Store</button>
                <button className="h-8 rounded-full bg-[#0F172A] px-3.5 text-xs font-semibold text-white">Google Play</button>
              </div>
            </div>
          </div>
        )}
      </div>

      <div className="mt-[20px]">
        <div className="text-xs font-bold leading-[18px] text-[#0F172A]">2 · Digest</div>
        <div className="mt-2.5 flex flex-col gap-2.5">
          <button onClick={() => setDigest("daily")} className={`flex h-[69px] items-center gap-3.5 rounded-xl border px-4 text-left ${digest === "daily" ? "border-[#01A3FE] border-[1.5px] bg-[#EAF7FF]" : "border-[#E2E8F0]"}`}>
            <Radio on={digest === "daily"} />
            <span className="flex flex-col gap-0.5">
              <span className="flex items-center gap-2 text-sm font-bold leading-5 text-[#0F172A]">Daily digest <span className="rounded bg-[#DCFCE7] px-1.5 text-[11px] font-bold leading-4 text-[#16A34A]">Recommended</span></span>
              <span className="text-xs leading-4 text-[#475569]">One message a day with all of the day&apos;s new matches.</span>
            </span>
          </button>
          <div className="flex h-[68px] cursor-default items-center gap-3.5 rounded-xl border border-[#E2E8F0] px-4">
            <Radio on={false} />
            <span className="flex flex-col gap-0.5">
              <span className="flex items-center gap-2 text-sm font-medium leading-5 text-[#0F172A]">Message every time <span className="rounded bg-[#FFEDD5] px-1.5 text-[11px] font-bold leading-4 text-[#C2410C]">Coming soon</span></span>
              <span className="text-xs leading-4 text-[#475569]">A separate message each time a new property matches.</span>
            </span>
          </div>
        </div>
      </div>

      <div className="mt-[20px] flex justify-end gap-3">
        <button onClick={onClose} className={`${ghostBtn} h-11 px-6`}>Cancel</button>
        <button onClick={() => onSave(channel, connected)} className={`${solidBtn} h-[42px] px-7`}>Save</button>
      </div>
    </Modal>
  );
}

/** 2.4b / 2.4c inline "Notification settings" panel */
export function NotifyPanel({ channel, setChannel, connected, onSave }: { channel: Channel; setChannel: (c: Channel) => void; connected: boolean; onSave: () => void }) {
  const [sent, setSent] = useState(false);
  const [code, setCode] = useState("");
  const [digest, setDigest] = useState<"daily" | "every">("daily");
  return (
    <div className="mb-4 rounded-lg border-[.8px] border-[#E7E7E7] bg-white p-5">
      <div className="flex items-start justify-between">
        <div>
          <h3 className="text-base font-bold leading-6 text-[#0F172A]">Notification settings</h3>
          <p className="text-xs leading-[18px] text-[#475569]">Choose how and when you get new property matches.</p>
        </div>
        <button onClick={onSave} className={`${solidBtn} h-9 px-5 text-xs`}>Save changes</button>
      </div>
      <div className="mt-4 grid grid-cols-2 gap-4">
        <div className="rounded-lg bg-[#F8FAFC] p-4">
          <div className="text-xs font-bold leading-[18px] text-[#475569]">1 · Channel</div>
          <div className="mt-2.5 flex gap-2">
            {([["whatsapp", "WhatsApp"], ["email", "Email"], ["native", "Native app"]] as [Channel, string][]).map(([id, l]) => (
              <button key={id} onClick={() => setChannel(id)} className={`h-8 rounded-full border px-3.5 text-xs transition ${channel === id ? "border-[#01A3FE] bg-white font-medium text-[#0284D6]" : "border-[#CBD5E1] bg-white text-[#0F172A] hover:bg-[#F8FAFC]"}`}>{l}</button>
            ))}
          </div>
          {channel === "whatsapp" && (
            <div className="mt-3 flex flex-col gap-2 text-xs leading-4 text-[#475569]">
              <span className="flex items-center gap-1.5 text-[#0F172A]"><span className={`h-1.5 w-1.5 rounded-full ${connected ? "bg-[#16A34A]" : "bg-[#94A3B8]"}`} /> WhatsApp {connected ? "connected" : "not connected"}</span>
              <span>Email → we send a verification code first. Native app → download link + QR.</span>
            </div>
          )}
          {channel === "native" && <p className="mt-3 text-xs leading-4 text-[#475569]">Native app → download link + QR (lifematch.app/download).</p>}
          {channel === "email" && (
            <div className="mt-3 flex flex-col gap-2">
              <label className="text-[11px] text-[#475569]">Email address</label>
              <div className="flex gap-2">
                <input defaultValue={account.email} className="h-9 min-w-0 flex-1 rounded-lg border border-[#E2E8F0] px-3 text-xs outline-none focus:border-[#01A3FE]" />
                <button onClick={() => setSent(true)} className={`${solidBtn} h-9 shrink-0 px-3.5 text-xs`}>Send verification code</button>
              </div>
              {sent && (
                <>
                  <label className="text-[11px] text-[#475569]">Verification code · sent to {account.email}</label>
                  <div className="flex items-center gap-2">
                    <input value={code} onChange={(e) => setCode(e.target.value.replace(/\D/g, "").slice(0, 6))} placeholder="Enter 6-digit code" className="h-9 w-[160px] rounded-lg border border-[#E2E8F0] px-3 text-xs outline-none focus:border-[#01A3FE]" />
                    <button className={`${solidBtn} h-9 px-4 text-xs`}>Verify</button>
                    <span className="text-[11px] text-[#475569]">Resend in 0:30</span>
                  </div>
                </>
              )}
              <p className="text-[11px] leading-4 text-[#475569]">Email → we send a 6-digit verification code first (needed when it is a new email address).</p>
            </div>
          )}
        </div>
        <div className="rounded-lg bg-[#F8FAFC] p-4">
          <div className="text-xs font-bold leading-[18px] text-[#475569]">2 · Delivery</div>
          <div className="mt-2.5 flex flex-col gap-2">
            <button onClick={() => setDigest("daily")} className={`flex h-11 items-center gap-2.5 rounded-lg border bg-white px-3 text-left text-xs font-medium ${digest === "daily" ? "border-[#01A3FE] border-[1.5px]" : "border-[#E2E8F0]"}`}>
              <Radio on={digest === "daily"} /> Daily digest
            </button>
            <div className="flex h-11 items-center gap-2.5 rounded-lg border border-[#E2E8F0] bg-white px-3 text-xs font-medium text-[#0F172A]">
              <Radio on={false} /> Message every time <span className="rounded-full bg-[#FFEDD5] px-2 text-[10px] font-bold leading-4 text-[#C2410C]">Coming soon</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
