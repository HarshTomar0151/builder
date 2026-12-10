"use client";

import { useState } from "react";
import Image from "next/image";
import { GuestHeader } from "@/components/layout/GuestHeader";
import { HeroSearch } from "@/components/home/HeroSearch";
import { AuthModal, type AuthMode } from "@/components/auth/AuthModal";

export default function Home() {
  const [auth, setAuth] = useState<AuthMode | null>(null);

  return (
    <main className="relative min-h-[900px] flex-1 overflow-hidden bg-[#080F26]">
      <Image src="/hero.png" alt="" fill priority sizes="100vw" className="object-cover object-center" />
      {/* Figma "Photo shade": linear gradient #080F26 — 75% → 35% → 70% */}
      <div
        aria-hidden
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(180deg, rgba(8,15,38,.75) 0%, rgba(8,15,38,.35) 50%, rgba(8,15,38,.70) 100%)",
        }}
      />

      <GuestHeader onSignIn={() => setAuth("signin")} onRegister={() => setAuth("signup")} />

      {/* Title top 300 · subtitle top 368 · card top 434 (1440×900 frame) */}
      <section className="relative z-10 flex flex-col items-center px-6 pb-16 pt-40 text-center text-white lg:pt-[300px]">
        <h1 className="text-5xl font-bold leading-[56px] tracking-normal">
          <span className="text-[#0aa0fc]">Find</span> Your <span className="text-[#0aa0fc]">Perfect</span> Match
        </h1>
        <p className="mt-3 text-lg font-normal leading-[26px] text-white/85">
          Homes for rent, for sale and new projects, with everything that matters around them.
        </p>
        <div className="mt-10 w-full">
          <HeroSearch />
        </div>
      </section>

      {auth && <AuthModal mode={auth} onMode={setAuth} onClose={() => setAuth(null)} />}
    </main>
  );
}
