import Link from "next/link";
import { Suspense } from "react";
import { Footer } from "@/components/layout/Footer";
import { DialogHost } from "@/components/property/Dialogs";
import { ActionBar } from "@/components/property/ActionBar";
import { Gallery } from "@/components/property/Gallery";
import { NearbySection } from "@/components/property/NearbySection";
import { DeveloperAbout, MoreInfo, SimilarProjects, Timeline, UnitsSection } from "@/components/property/ProjectSections";
import { PropertyHeader } from "@/components/property/PropertyHeader";
import { PropertyError, PropertyRemoved, PropertySkeleton } from "@/components/property/PropertyStates";
import { Features, KeyFacts, Overview, Pricing, Rooms, Similar, Source } from "@/components/property/Sections";
import { StreetWalkSection } from "@/components/property/StreetWalk";
import { WindowViewSection } from "@/components/property/WindowView";
import { isVariant } from "@/lib/property-variants";

/** /property?v=rent | sale | short | community | project  (Figma 1.1 – 1.5) */
export default function PropertyPage({ searchParams }: { searchParams: Promise<{ v?: string; state?: string }> }) {
  return (
    <Suspense fallback={<div className="min-h-screen bg-white" />}>
      <PropertyContent searchParams={searchParams} />
    </Suspense>
  );
}

async function PropertyContent({ searchParams }: { searchParams: Promise<{ v?: string; state?: string }> }) {
  const { v, state } = await searchParams;
  if (state === "loading") return <PropertySkeleton />;
  if (state === "removed") return <PropertyRemoved />;
  if (state === "error") return <PropertyError />;
  const variant = isVariant(v) ? v : "rent";
  const project = variant === "project";
  const sec = "scroll-mt-[200px]";
  return (
    <div className="min-h-screen bg-white">
      <PropertyHeader variant={variant} />
      <DialogHost />
      <main className="mx-auto w-full max-w-[1100px] px-6 pt-7 lg:px-0">
        <Link href="/explore" className="flex h-5 w-fit items-center gap-2 text-sm font-medium leading-5 text-[#01A3FE] hover:underline">
          <span aria-hidden className="text-base leading-none">←</span> Back to results
        </Link>
        {variant === "community" && (
          <div className="mt-7 flex h-[100px] items-center rounded-3xl bg-[#FFEDD5] px-6 text-sm leading-5 text-[#0F172A]">
            This listing was published by a third party in a Facebook group. LifeMatch does not own or verify its content.
          </div>
        )}
        <div className="mt-7">
          <Gallery project={project} />
        </div>
        <div className="mt-7"><ActionBar /></div>
        <div className="mt-7 flex flex-col gap-11">
          <KeyFacts variant={variant} />
          <section id="overview" className={sec}><Overview variant={variant} /></section>
          {project ? (
            <>
              <section id="developer" className={sec}><MoreInfo /></section>
              <section id="nearby" className={sec}><NearbySection project /></section>
              <section id="street" className={sec}><StreetWalkSection /></section>
              <section id="units" className={sec}><UnitsSection /></section>
              <section id="timeline" className={sec}><Timeline /></section>
              <section id="about-dev" className={sec}><DeveloperAbout /></section>
              <section id="similar" className={sec}><SimilarProjects /></section>
            </>
          ) : (
            <>
              <Features />
              <section id="nearby" className={sec}><NearbySection /></section>
              <section id="street" className={sec}><StreetWalkSection /></section>
              <section id="window" className={sec}><WindowViewSection /></section>
              <section id="rooms" className={sec}><Rooms /></section>
              <section id="pricing" className={sec}><Pricing variant={variant} /></section>
              <section id="source" className={sec}><Source /></section>
              <section id="similar" className={sec}><Similar /></section>
            </>
          )}
        </div>
      </main>
      <Footer />
    </div>
  );
}
