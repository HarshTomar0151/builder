"use client";

import { Suspense, useEffect, useMemo, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { GuestHeader } from "@/components/layout/GuestHeader";
import { Footer } from "@/components/layout/Footer";
import { SearchBar, type SearchMode } from "@/components/explore/SearchBar";
import { MySearchesSheet } from "@/components/explore/MySearchesSheet";
import { PopularCities, StillInterested } from "@/components/home/HomeSections";
import { AuthModal, type AuthMode } from "@/components/auth/AuthModal";
import type { StayType } from "@/lib/types";

const stepsFor = (max: number) => [1, 2, 5, 10, 20].filter((s) => s <= max);

/** Figma "Home (city search)": the page a user lands on. First visit also shows the welcome (Sign in) modal. */
function Home() {
  const router = useRouter();
  const params = useSearchParams();
  const [stayType, setStayType] = useState<StayType>("rent");
  const [mode, setMode] = useState<SearchMode>("radius");
  const [city, setCity] = useState("");
  const [maxRadius, setMaxRadius] = useState(20);
  const [radiusKm, setRadiusKm] = useState(2);
  const steps = useMemo(() => stepsFor(maxRadius), [maxRadius]);
  const [auth, setAuth] = useState<AuthMode | null>(null);
  const [searches, setSearches] = useState(params.get("panel") === "searches");

  useEffect(() => {
    const a = params.get("auth");
    // onboarding: the welcome / Sign in modal opens on the first visit
    const first = !params.get("panel") && !localStorage.getItem("lm-welcome-seen");
    const id = setTimeout(() => {
      if (a === "signin" || a === "signup") setAuth(a);
      else if (first) setAuth("signin");
    }, 0);
    return () => clearTimeout(id);
  }, [params]);

  const closeAuth = () => {
    localStorage.setItem("lm-welcome-seen", "1");
    setAuth(null);
  };

  return (
    <div className="min-h-screen overflow-x-clip bg-[#F8FAFC]">
      <section
        className="relative h-[492px] bg-[#0A1330]"
        style={{ backgroundImage: "url(/header-hero.png)", backgroundRepeat: "no-repeat", backgroundPosition: "right bottom", backgroundSize: "auto 300px" }}
      >
        <GuestHeader home onMenu={() => setSearches(true)} onSignIn={() => setAuth("signin")} onRegister={() => setAuth("signup")} />
        <div className="absolute inset-x-0 top-[250px] mx-auto max-w-[1100px] px-6 lg:px-0">
          <h1 className="text-5xl font-extrabold leading-[56px] tracking-[-0.016em] text-white">
            <span className="text-brand">Hi John!</span> let&apos;s find your next home
          </h1>
          <p className="mt-2 text-2xl leading-[1.6] text-white">Search by city, neighbourhood, or explore properties around a location.</p>
        </div>
      </section>

      <div className="relative z-10 mx-auto -mt-[44px] max-w-[1100px] px-6 lg:px-0">
        <SearchBar
          home
          floating
          stayType={stayType}
          onStayType={setStayType}
          mode={mode}
          onMode={setMode}
          steps={steps}
          radiusKm={radiusKm}
          onRadius={setRadiusKm}
          onMaxRadius={(max) => {
            setMaxRadius(max);
            setRadiusKm((r) => Math.min(r, max));
          }}
          city={city}
          onCity={setCity}
          onSearch={() => router.push(`/explore?type=${stayType}${mode === "city" ? "&mode=city" : ""}`)}
        />
      </div>

      <main className="mx-auto flex max-w-[1100px] flex-col gap-16 px-6 pb-20 pt-12 lg:px-0">
        <StillInterested />
        <PopularCities />
      </main>
      <Footer />

      {searches && <MySearchesSheet onClose={() => setSearches(false)} onNew={() => { setSearches(false); router.push("/explore"); }} />}
      {auth && <AuthModal mode={auth} onMode={setAuth} onClose={closeAuth} />}
    </div>
  );
}

export default function Page() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[#0A1330]" />}>
      <Home />
    </Suspense>
  );
}
