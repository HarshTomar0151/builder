import Link from "next/link";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { Pi } from "./Pi";
import { Similar } from "./Sections";

/** Figma 11.1 (loading skeleton) · 11.2 (listing no longer available) · 11.3 (error loading listing) */

const bone = "animate-pulse rounded-md bg-[#EEF2F7]";
const boneDark = "animate-pulse rounded-md bg-white/[.09]";

export function PropertySkeleton() {
  return (
    <div className="flex min-h-screen flex-col bg-white" aria-busy aria-label="Loading listing">
      <Header active="explore" compact />
      {/* title band */}
      <div className="h-[101px] bg-[#0A1B4D]">
        <div className="mx-auto flex h-full max-w-[1100px] items-center justify-between px-6 lg:px-0">
          <div className="flex flex-col gap-3">
            <span className={`${boneDark} h-[25px] w-[392px]`} />
            <span className={`${boneDark} h-3 w-[287px]`} />
          </div>
          <div className="flex flex-col items-end gap-3">
            <span className={`${boneDark} h-8 w-[149px]`} />
            <span className={`${boneDark} h-3 w-[105px]`} />
          </div>
        </div>
      </div>
      {/* tabs */}
      <div className="border-b border-[#E7E7E7] bg-white">
        <div className="mx-auto flex h-16 max-w-[1100px] items-center justify-between px-6 lg:px-0">
          {[96, 112, 86, 92, 60, 174, 62, 96].map((w, i) => (
            <span key={i} className={`${bone} h-3.5`} style={{ width: w }} />
          ))}
        </div>
      </div>
      <main className="flex-1 bg-[#FAFBFD]">
        <div className="mx-auto flex max-w-[1100px] flex-col gap-7 px-6 pt-7 pb-16 lg:px-0">
          <div className="flex gap-4">
            <span className={`${bone} h-[500px] w-[676px] !rounded-3xl`} />
            <div className="grid h-[296px] flex-1 grid-cols-2 gap-3">
              {[0, 1, 2, 3].map((i) => (
                <span key={i} className={`${bone} !rounded-2xl`} />
              ))}
            </div>
          </div>
          <div className="grid grid-cols-4 gap-4">
            {[0, 1, 2, 3].map((i) => (
              <div key={i} className="flex h-16 flex-col justify-center gap-2 rounded-xl border border-[#E7E7E7] bg-white px-4">
                <span className={`${bone} h-2.5 w-24`} />
                <span className={`${bone} h-2.5 w-16`} />
              </div>
            ))}
          </div>
          <div className="flex h-16 items-center justify-center gap-5 rounded-xl border border-[#E7E7E7] bg-white">
            {[0, 1, 2, 3].map((i) => (
              <span key={i} className="h-10 w-10 animate-pulse rounded-full bg-[#EEF2F7]" />
            ))}
          </div>
          <div className="flex flex-col gap-3">
            <span className={`${bone} h-3 w-[140px]`} />
            <span className={`${bone} h-2.5 w-full`} />
            <span className={`${bone} h-2.5 w-[88%]`} />
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}

const pill = "flex h-12 items-center rounded-full bg-brand px-4 text-sm font-medium leading-5 text-white transition hover:bg-brand-dark hover:shadow-md active:scale-[.98]";

export function PropertyRemoved() {
  return (
    <div className="flex min-h-screen flex-col bg-white">
      <Header active="explore" compact />
      <main className="flex-1 bg-[#FAFBFD] pb-14">
        <div className="mx-auto flex max-w-[1100px] flex-col px-6 lg:px-0">
          <div className="flex flex-col items-center gap-3 pb-10 pt-12 text-center">
            <span className="grid h-[72px] w-[72px] place-items-center rounded-full bg-[#EBFEFF]">
              <svg width="30" height="30" viewBox="0 0 30 30" fill="none" aria-hidden><circle cx="13.5" cy="13.5" r="8.5" stroke="#01A3FE" strokeWidth="2.2" /><path d="M20 20l6 6" stroke="#01A3FE" strokeWidth="2.2" strokeLinecap="round" /></svg>
            </span>
            <h1 className="text-xl font-bold leading-7 text-[#0F172A]">This listing is no longer available</h1>
            <p className="text-sm leading-5 text-[#475569]">The owner removed it or it was already rented. Here are similar listings nearby.</p>
            <Link href="/explore" className={`${pill} mt-2 px-6`}>Back to results</Link>
          </div>
          <Similar />
        </div>
      </main>
      <Footer />
    </div>
  );
}

export function PropertyError() {
  return (
    <div className="flex min-h-screen flex-col bg-white">
      <Header active="explore" compact />
      <main className="flex flex-1 items-center justify-center bg-[#FAFBFD] py-16">
        <div className="flex flex-col items-center gap-3 text-center">
          <Pi name="error-icon.svg" size={72} />
          <h1 className="text-xl font-bold leading-7 text-[#0F172A]">We could not load this listing</h1>
          <p className="text-sm leading-5 text-[#475569]">Check your connection and try again.</p>
          <Link href="/property" className={`${pill} mt-2 px-4`}>Try again</Link>
        </div>
      </main>
      <Footer />
    </div>
  );
}
