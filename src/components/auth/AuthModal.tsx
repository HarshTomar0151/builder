"use client";

import { useEffect, useState } from "react";
import { Check, Info, X } from "@/components/ui/Icons";

export type AuthMode = "signin" | "signup";

function GoogleLogo() {
  return (
    <svg width="20" height="20" viewBox="0 0 48 48" aria-hidden>
      <path fill="#EA4335" d="M24 9.5c3.5 0 6.6 1.2 9.1 3.6l6.8-6.8C35.8 2.4 30.3 0 24 0 14.6 0 6.5 5.4 2.6 13.2l7.9 6.1C12.4 13.6 17.7 9.5 24 9.5z" />
      <path fill="#4285F4" d="M46.5 24.5c0-1.6-.1-3.1-.4-4.5H24v9h12.7c-.6 3-2.3 5.5-4.8 7.2l7.6 5.9c4.4-4.1 7-10.1 7-17.6z" />
      <path fill="#FBBC05" d="M10.5 28.7c-.5-1.4-.8-3-.8-4.7s.3-3.2.8-4.7l-7.9-6.1C.9 16.4 0 20.100 0 24s.9 7.600 2.600 10.800l7.900-6.100z" />
      <path fill="#34A853" d="M24 48c6.500 0 11.900-2.100 15.900-5.800l-7.600-5.900c-2.100 1.400-4.900 2.300-8.300 2.300-6.300 0-11.600-4.100-13.500-9.800l-7.900 6.100C6.500 42.600 14.600 48 24 48z" />
    </svg>
  );
}

function AppleLogo() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M16.4 12.6c0-2.300 1.900-3.400 2-3.500-1.100-1.600-2.800-1.800-3.400-1.800-1.400-.1-2.800.9-3.500.9s-1.800-.8-3-.8c-1.500 0-3 .9-3.800 2.300-1.600 2.800-.4 7 1.200 9.300.8 1.100 1.700 2.400 2.900 2.300 1.200 0 1.600-.7 3-.7s1.800.7 3 .7c1.300 0 2.100-1.100 2.800-2.200.9-1.300 1.300-2.500 1.300-2.600-.1 0-2.500-1-2.500-3.900zM14.100 5.800c.6-.8 1.100-1.900.9-3-.9 0-2.100.6-2.700 1.400-.6.700-1.100 1.800-1 2.900 1.100.1 2.200-.5 2.800-1.300z" />
    </svg>
  );
}

export function AuthModal({
  mode,
  onMode,
  onClose,
}: {
  mode: AuthMode;
  onMode: (m: AuthMode) => void;
  onClose: () => void;
}) {
  const [remember, setRemember] = useState(false);
  const signin = mode === "signin";

  useEffect(() => {
    const esc = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", esc);
    return () => document.removeEventListener("keydown", esc);
  }, [onClose]);

  // TODO: wire to real auth (NextAuth / Firebase / backend OAuth)
  const handleProvider = (provider: "google" | "apple") => {
    console.info(`[auth] ${mode} with ${provider} — not connected yet`);
  };

  return (
    <div
      className="fixed inset-0 z-[70] grid place-items-center overflow-y-auto bg-black/55 p-4"
      onMouseDown={(e) => e.target === e.currentTarget && onClose()}
    >
      {/* Figma "Auth modal · Sign in": 480 wide, radius xl, padding 40/32/32/32, gap 20, shadow 0 12 40 rgba(0,0,0,.18) */}
      <div
        role="dialog"
        aria-modal="true"
        aria-label={signin ? "Sign in" : "Create account"}
        className="relative flex w-full max-w-[480px] flex-col gap-5 rounded-3xl bg-white px-8 pb-8 pt-10 shadow-[0_12px_40px_rgba(0,0,0,.18)]"
      >
        <button
          aria-label="Close"
          onClick={onClose}
          className="absolute right-5 top-5 grid h-10 w-10 place-items-center rounded-full bg-[#F1F5F9] text-[#1E293B] transition hover:bg-[#E2E8F0] active:scale-95"
        >
          <X size={20} />
        </button>

        <div className="flex flex-col items-center gap-2 text-center">
          <div className="text-xl font-bold leading-7 text-[#0284D6]">LifeMatch</div>
          <h2 className="text-2xl font-bold leading-8 text-[#0F172A]">{signin ? "Welcome to LifeMatch" : "Create your account"}</h2>
          <p className="text-sm leading-5 text-[#475569]">
            {signin ? "Sign in to your account to get started." : "Sign up for free and get started in seconds."}
          </p>
        </div>

        {signin && (
          <label className="flex w-fit cursor-pointer items-center gap-2.5 text-sm font-medium leading-none text-[#0F172A]">
            <input type="checkbox" checked={remember} onChange={(e) => setRemember(e.target.checked)} className="peer sr-only" />
            <span className="grid h-5 w-5 place-items-center rounded-md border border-[#CBD5E1] bg-white text-white transition peer-checked:border-brand peer-checked:bg-brand peer-focus-visible:ring-2 peer-focus-visible:ring-brand/40">
              <Check size={12} />
            </span>
            Remember me
          </label>
        )}

        <div className="flex flex-col gap-3">
          <button
            onClick={() => handleProvider("google")}
            className="flex h-12 w-full items-center justify-center gap-2.5 rounded-full border border-[#E2E8F0] bg-white px-6 text-[15px] font-semibold leading-none text-[#0F172A] transition hover:bg-[#F8FAFC] active:scale-[.99]"
          >
            <GoogleLogo /> {signin ? "Sign in with Google" : "Sign up with Google"}
          </button>
          <button
            onClick={() => handleProvider("apple")}
            className="flex h-12 w-full items-center justify-center gap-2.5 rounded-full bg-[#1E293B] px-6 text-[15px] font-semibold leading-none text-white transition hover:bg-[#0F172A] active:scale-[.99]"
          >
            <AppleLogo /> Continue with Apple
          </button>
        </div>

        <p className="-mt-1.5 flex items-start gap-3 text-xs leading-4 text-[#475569]">
          <Info size={16} className="shrink-0 text-[#475569]" />
          <span>Choose &quot;Share My Email&quot; on Apple&apos;s screen to keep your existing account.</span>
        </p>

        <div className="h-px w-full bg-[#E2E8F0]" />

        <div className="text-center text-sm leading-5 text-[#475569]">
          {signin ? "Don't have an account? " : "Already have an account? "}
          <button onClick={() => onMode(signin ? "signup" : "signin")} className="font-bold text-[#0284D6] hover:underline">
            {signin ? "Sign up" : "Sign in"}
          </button>
        </div>
        <p className="text-center text-xs leading-4 text-[#94A3B8]">By continuing you agree to the Terms of Use and Privacy Policy.</p>
      </div>
    </div>
  );
}
