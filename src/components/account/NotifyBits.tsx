"use client";

import { useState } from "react";
import { Modal } from "@/components/ui/Modal";
import { account } from "@/lib/account-data";
import { ICheck, IX } from "./AccIcons";
import { ghostBtn, solidBtn } from "./AccountShell";
import { MI } from "./MatchIcon";

export type Channel = "whatsapp" | "email" | "native";

/** Modal radio: 18px, selected = 5px brand ring with white centre */
function Radio({ on }: { on: boolean }) {
  return (
    <span
      className={`h-[18px] w-[18px] shrink-0 rounded-full bg-white ${on ? "border-[5px] border-[#01A3FE]" : "border-[1.5px] border-[#E2E8F0]"}`}
    />
  );
}

/** Panel radio: 16px, selected = solid brand dot */
function PanelRadio({ on }: { on: boolean }) {
  return <span className={`h-4 w-4 shrink-0 rounded-full ${on ? "bg-[#01A3FE]" : "border-[1.5px] border-[#CBD5E1] bg-white"}`} />;
}

const ComingSoon = () => (
  <span className="rounded-full bg-[#FFEDD5] px-2 py-[3px] text-[11px] font-semibold leading-[14px] text-[#EA580C]">Coming soon</span>
);

const chans: { id: Channel; label: string; desc: string; icon: string }[] = [
  { id: "whatsapp", label: "WhatsApp", desc: "Instant matches in your WhatsApp chat", icon: "nt-wa.svg" },
  { id: "email", label: "Email", desc: `Sent to ${account.email}`, icon: "nt-mail.svg" },
  { id: "native", label: "Native app", desc: "Push notifications on your phone", icon: "nt-app.svg" },
];

/** Profile 2.9 – 2.12 · Notification settings modal (600 wide, top 60) */
export function NotifyModal({ channel: c0, connected: k0, onClose, onSave }: { channel: Channel; connected: boolean; onClose: () => void; onSave: (c: Channel, connected: boolean) => void }) {
  const [channel, setChannel] = useState<Channel>(c0);
  const [connected, setConnected] = useState(k0);
  const [email, setEmail] = useState(account.email);
  const [digest, setDigest] = useState<"daily" | "every">("daily");
  const [copied, setCopied] = useState(false);

  return (
    <Modal
      onClose={onClose}
      className="!mt-11 !mb-auto flex w-[600px] flex-col gap-5 rounded-[20px] border border-[#E2E8F0] p-7 !shadow-[0_20px_48px_rgba(15,23,41,.22)]"
    >
      {/* header */}
      <div className="flex items-start justify-between">
        <div className="flex flex-col gap-1.5">
          <h2 className="text-xl font-bold leading-[25px] text-[#0F172A]">Notification settings</h2>
          <p className="text-[13px] leading-4 text-[#475569]">Choose how and when you get your new property matches.</p>
        </div>
        <button aria-label="Close" onClick={onClose} className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-[#F1F5F9] transition hover:bg-[#E2E8F0]"><IX size={16} strokeWidth={2.2} /></button>
      </div>

      {/* 1 · Channel */}
      <div className="flex flex-col gap-2.5">
        <div className="text-sm font-bold leading-[18px] text-[#0F172A]">1 · Channel</div>
        <div className="grid grid-cols-3 gap-2.5">
          {chans.map((x) => {
            const on = channel === x.id;
            return (
              <button
                key={x.id}
                onClick={() => setChannel(x.id)}
                className={`flex flex-col gap-2 rounded-xl p-[14px] text-left transition ${on ? "border-[1.5px] border-[#01A3FE] bg-[#EAF7FF]" : "border border-[#E2E8F0] bg-white hover:bg-[#F8FAFC]"}`}
              >
                <span className="flex items-center gap-2">
                  <MI n={x.icon} s={22} />
                  <span className="flex-1 text-sm font-semibold leading-[18px] text-[#0F172A]">{x.label}</span>
                  <Radio on={on} />
                </span>
                <span className="text-xs leading-[15px] text-[#475569]">{x.desc}</span>
              </button>
            );
          })}
        </div>

        {channel === "whatsapp" && (
          <>
            {connected ? (
              <>
                <div className="flex items-center gap-[14px] rounded-xl border border-[#BBF7D0] bg-[#ECFDF5] p-[16px_18px]">
                  <MI n="nt-tick.svg" s={32} />
                  <div className="flex flex-1 flex-col gap-0.5">
                    <div className="text-[15px] font-semibold leading-[19px] text-[#0F172A]">WhatsApp connected</div>
                    <div className="text-[13px] leading-4 text-[#475569]">{account.phone} · linked from your WhatsApp chat</div>
                  </div>
                  <button onClick={() => setConnected(false)} className="text-[13px] font-semibold leading-4 text-[#00A3FF] hover:underline">Disconnect</button>
                </div>
                <p className="text-[13px] leading-4 text-[#475569]">You will get your matches in this chat. You can disconnect any time.</p>
              </>
            ) : (
              <>
                <button onClick={() => setConnected(true)} className="flex items-center justify-center gap-2.5 rounded-xl bg-[#25D366] px-5 py-[15px] text-base font-semibold leading-5 text-white transition hover:bg-[#1FBA59] active:scale-[.99]">
                  <MI n="nt-wa-white.svg" s={24} /> Open WhatsApp
                </button>
                <p className="text-[13px] leading-4 text-[#475569]">A chat with LifeMatch opens. Send the pre-filled message and we link your number automatically.</p>
              </>
            )}
          </>
        )}

        {channel === "email" && (
          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-medium leading-[15px] text-[#475569]">Email address</label>
            <input
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="h-11 w-full rounded-[10px] border border-[#E2E8F0] bg-white px-3.5 text-sm leading-[18px] text-[#0F172A] outline-none focus:border-[#01A3FE]"
            />
          </div>
        )}

        {channel === "native" && (
          <div className="flex items-center gap-[18px] rounded-[14px] bg-[#F1F5F9] p-4">
            <MI n="nt-qr.png" s={168} className="shrink-0" />
            <div className="flex min-w-0 flex-1 flex-col">
              <div className="text-sm font-bold leading-[18px] text-[#0F172A]">Get the LifeMatch app first</div>
              <p className="mt-2 text-xs leading-[15px] text-[#475569]">To receive push notifications, scan the code with your phone camera or open the link below to download the app.</p>
              <div className="mt-2.5 flex items-center justify-between gap-2 rounded-[10px] border border-[#E2E8F0] bg-white px-3 py-[9px]">
                <span className="text-[13px] font-semibold leading-4 text-[#0A78E0]">lifematch.app/download</span>
                <button
                  aria-label="Copy link"
                  onClick={() => { navigator.clipboard?.writeText("lifematch.app/download"); setCopied(true); setTimeout(() => setCopied(false), 1200); }}
                  className="grid h-4 w-4 place-items-center"
                >
                  {copied ? <ICheck size={16} className="text-[#16A34A]" /> : <MI n="nt-copy.svg" s={16} />}
                </button>
              </div>
              <div className="mt-2 flex gap-2">
                <button className="rounded-full bg-[#0F172A] px-3.5 py-2 text-xs font-semibold leading-[15px] text-white transition hover:bg-[#1E293B]">App Store</button>
                <button className="rounded-full bg-[#0F172A] px-3.5 py-2 text-xs font-semibold leading-[15px] text-white transition hover:bg-[#1E293B]">Google Play</button>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* 2 · Digest */}
      <div className="flex flex-col gap-2.5">
        <div className="text-sm font-bold leading-[18px] text-[#0F172A]">2 · Digest</div>
        <button
          onClick={() => setDigest("daily")}
          className={`flex items-center gap-3 rounded-xl p-[14px] text-left transition ${digest === "daily" ? "border-[1.5px] border-[#01A3FE] bg-[#EAF7FF]" : "border border-[#E2E8F0] bg-white hover:bg-[#F8FAFC]"}`}
        >
          <Radio on={digest === "daily"} />
          <span className="flex flex-col gap-[3px]">
            <span className="flex h-5 items-center gap-2 text-sm font-semibold leading-[18px] text-[#0F172A]">
              Daily digest
              <span className="rounded-full bg-[#DCFCE7] px-2 py-[3px] text-[11px] font-semibold leading-[14px] text-[#16A34A]">Recommended</span>
            </span>
            <span className="text-xs leading-[15px] text-[#475569]">One message a day with all of the day&apos;s new matches.</span>
          </span>
        </button>
        <div className="flex cursor-default items-center gap-3 rounded-xl border border-[#E2E8F0] bg-white p-[14px] opacity-80">
          <Radio on={false} />
          <span className="flex flex-col gap-[3px]">
            <span className="flex h-5 items-center gap-2 text-sm font-semibold leading-[18px] text-[#0F172A]">Message every time <ComingSoon /></span>
            <span className="text-xs leading-[15px] text-[#475569]">A separate message each time a new property matches.</span>
          </span>
        </div>
      </div>

      {/* footer */}
      <div className="flex items-center justify-end gap-3">
        <button onClick={onClose} className={`${ghostBtn} h-11 px-6`}>Cancel</button>
        <button onClick={() => onSave(channel, connected)} className={`${solidBtn} h-[42px] px-7`}>Save</button>
      </div>
    </Modal>
  );
}

/** 2.4b / 2.4c inline "Notification settings" panel (1100 wide) */
export function NotifyPanel({ channel, setChannel, connected, onSave }: { channel: Channel; setChannel: (c: Channel) => void; connected: boolean; onSave: () => void }) {
  const [sent, setSent] = useState(false);
  const [code, setCode] = useState("");
  const [digest, setDigest] = useState<"daily" | "every">("daily");
  return (
    <div className="mb-4 flex flex-col gap-5 rounded-xl border border-[#E2E8F0] bg-white p-6">
      <div className="flex items-start justify-between">
        <div className="flex flex-col gap-1">
          <h3 className="text-lg font-semibold leading-[23px] text-[#0F172A]">Notification settings</h3>
          <p className="text-sm leading-[18px] text-[#475569]">Choose how and when you get new property matches.</p>
        </div>
        <button onClick={onSave} className={`${solidBtn} h-[42px] px-5 text-sm`}>Save changes</button>
      </div>

      <div className="grid grid-cols-2 items-start gap-6">
        {/* 1 · Channel */}
        <div className="flex flex-col gap-3 rounded-[10px] bg-[#F8FAFC] p-[18px]">
          <div className="text-[13px] font-semibold leading-4 text-[#475569]">1 · Channel</div>
          <div className="flex gap-2.5">
            {([["whatsapp", "WhatsApp"], ["email", "Email"], ["native", "Native app"]] as [Channel, string][]).map(([id, l]) => {
              const on = channel === id;
              return (
                <button
                  key={id}
                  onClick={() => setChannel(id)}
                  className={`rounded-full px-4 py-[9px] text-sm leading-[18px] transition ${on ? "border-[1.5px] border-[#01A3FE] bg-[#EAF7FF] font-semibold text-[#0284D6]" : "border border-[#E2E8F0] bg-white font-medium text-[#0F172A] hover:bg-[#F1F5F9]"}`}
                >
                  {l}
                </button>
              );
            })}
          </div>

          {channel === "whatsapp" && (
            <>
              <span className="flex items-center gap-2 text-sm font-medium leading-[18px] text-[#0F172A]">
                <span className={`h-2.5 w-2.5 rounded-full ${connected ? "bg-[#25D366]" : "bg-[#94A3B8]"}`} /> WhatsApp {connected ? "connected" : "not connected"}
              </span>
              <p className="text-xs leading-[15px] text-[#475569]">Email → we send a verification code first. Native app → download link + QR.</p>
            </>
          )}

          {channel === "native" && <p className="text-xs leading-[15px] text-[#475569]">Native app → download link + QR (lifematch.app/download).</p>}

          {channel === "email" && (
            <>
              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-medium leading-[15px] text-[#63748B]">Email address</label>
                <div className="flex items-center gap-3">
                  <input
                    defaultValue={account.email}
                    className="h-11 w-[220px] rounded-[10px] border border-[#E2E8F0] bg-white px-3.5 text-sm font-medium leading-[18px] text-[#0F172A] outline-none focus:border-[#01A3FE]"
                  />
                  <button onClick={() => setSent(true)} className="h-[42px] rounded-[10px] bg-[#01A3FE] px-4 text-sm font-semibold leading-[18px] text-white transition hover:bg-[#0292E5] active:scale-[.98]">Send verification code</button>
                </div>
              </div>
              {sent && (
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-medium leading-[15px] text-[#63748B]">Verification code · sent to {account.email}</label>
                  <div className="flex items-center gap-3">
                    <input
                      value={code}
                      onChange={(e) => setCode(e.target.value.replace(/\D/g, "").slice(0, 6))}
                      placeholder="Enter 6-digit code"
                      className="h-11 w-[200px] rounded-[10px] border border-[#E2E8F0] bg-white px-3.5 text-sm font-medium leading-[18px] text-[#0F172A] outline-none placeholder:text-[#63748B] focus:border-[#01A3FE]"
                    />
                    <button className="h-[42px] rounded-[10px] bg-[#01A3FE] px-4 text-sm font-semibold leading-[18px] text-white transition hover:bg-[#0292E5] active:scale-[.98]">Verify</button>
                    <span className="text-[13px] font-medium leading-4 text-[#63748B]">Resend in 0:30</span>
                  </div>
                </div>
              )}
              <p className="text-xs leading-[15px] text-[#475569]">Email → we send a 6-digit verification code first (needed when it is a new email address).</p>
            </>
          )}
        </div>

        {/* 2 · Delivery */}
        <div className="flex flex-col gap-3 rounded-[10px] bg-[#F8FAFC] p-[18px]">
          <div className="text-[13px] font-semibold leading-4 text-[#475569]">2 · Delivery</div>
          <button
            onClick={() => setDigest("daily")}
            className={`flex items-center gap-2.5 rounded-[10px] px-3.5 py-3 text-left text-sm font-medium leading-[18px] text-[#0F172A] transition ${digest === "daily" ? "border-[1.5px] border-[#01A3FE] bg-[#EAF7FF]" : "border border-[#E2E8F0] bg-white hover:bg-[#F1F5F9]"}`}
          >
            <PanelRadio on={digest === "daily"} /> Daily digest
          </button>
          <div className="flex min-h-[47px] cursor-default items-center gap-2.5 rounded-[10px] border border-[#E2E8F0] bg-white px-3.5 py-3 text-sm font-medium leading-[18px] text-[#0F172A]">
            <PanelRadio on={false} /> Message every time <ComingSoon />
          </div>
        </div>
      </div>
    </div>
  );
}
