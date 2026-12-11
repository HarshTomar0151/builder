"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import { ListingSplit } from "../explore/ListingCard";
import { listings } from "@/lib/mock-data";
import type { Listing } from "@/lib/types";

/* eslint-disable @next/next/no-img-element */
const feed: Listing[] = [
  { title: "Bright apartment, Achuzat Bayit", address: "22 Ben Yehuda St, Tel Aviv", distanceKm: 3.5, price: 4800, photo: "interior" },
  { title: "Sea-view tower, Neve Tzedek", address: "123 Yefet St, Tel Aviv", distanceKm: 1.2, price: 3900, photo: "sunset" },
  { title: "Loft with city view, Florentin", address: "8 Vital St, Tel Aviv", distanceKm: 0.8, price: 5200, photo: "green" },
  { title: "Family home, The old north", address: "Israelis 22, Tel Aviv", distanceKm: 2.4, price: 4800, photo: "kitchen" },
  { title: "Garden flat, Neve Tzedek", address: "14 Shabazi St, Tel Aviv", distanceKm: 1.9, price: 4300, photo: "interior" },
].map((o, i) => ({ ...listings[0], ...o, id: `home-${i}`, viewed: true, liked: true, rooms: 4 }) as Listing);

const CARD_W = 353;
const GAP = 20.5;

/** "Still interested?" — 1100 wide carousel of listing cards (353 x 446), round arrow on the right edge. */
export function StillInterested() {
  const [i, setI] = useState(0);
  const max = feed.length - 3;
  const next = () => setI((v) => (v >= max ? 0 : v + 1));
  return (
    <section className="flex flex-col gap-6">
      <div className="flex items-end justify-between">
        <div className="flex flex-col gap-1.5">
          <h2 className="text-[30px] font-bold leading-[38px] tracking-[-0.013em] text-[#191C20]">Still interested?</h2>
          <p className="text-base leading-6 text-[#414754]">Pick up where you left off, or explore popular listings around you.</p>
        </div>
        <Link href="/explore" className="flex items-center gap-1.5 pb-1 text-sm font-semibold leading-4 tracking-[0.01em] text-[#0058B6] transition hover:gap-2.5 hover:underline">
          View all <img src="/figma/home/view-all-arrow.png" alt="" width={13.33} height={13.33} />
        </Link>
      </div>
      <div className="relative">
        <div className="overflow-hidden" style={{ width: 1297 }}>
          <div className="flex transition-transform duration-500 ease-[cubic-bezier(0.22,0.8,0.3,1)]" style={{ gap: GAP, transform: `translateX(-${i * (CARD_W + GAP)}px)` }}>
            {feed.map((l) => (
              <div key={l.id} className="h-[446.3px] w-[353px] shrink-0">
                <div style={{ width: 448, transform: "scale(0.788)", transformOrigin: "top left" }}>
                  <ListingSplit l={l} popup card centerLabel="My office" centerDist={l.distanceKm < 1 ? `${Math.round(l.distanceKm * 1000)} m` : `${l.distanceKm} km`} officeText="My office" onLike={() => {}} />
                </div>
              </div>
            ))}
          </div>
        </div>
        <button
          aria-label="Next listings"
          onClick={next}
          className="absolute right-[-18px] top-[184px] grid h-10 w-10 place-items-center rounded-full bg-white shadow-[0_2px_10px_rgba(0,0,0,.2)] transition hover:scale-110 active:scale-95"
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#0F172A" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="m9 5 7 7-7 7" /></svg>
        </button>
      </div>
    </section>
  );
}

const cities = [
  { name: "Tel aviv", count: "12,453 properties", img: "room2.png", col: 1, row: 1 },
  { name: "Ramat Gan", count: "15,210 properties", img: "thumb5.png", col: 2, row: 1 },
  { name: "Holon", count: "9,876 properties", img: "thumb8.png", col: 1, row: 2 },
  { name: "Hadera", count: "8,732 properties", img: "room3.png", col: 2, row: 2 },
  { name: "Eilat", count: "15,892 properties", img: "window-1.png", col: 3, row: 1, tall: true },
];

/** "Popular Cities" — grid 292 / 292 / 484, rows 282, gap 16, radius 12 */
export function PopularCities() {
  return (
    <section className="flex flex-col gap-6">
      <div className="flex flex-col gap-1.5">
        <h2 className="text-[32px] font-bold leading-10 text-[#191C20]">Popular Cities</h2>
        <p className="text-base leading-6 text-[#414754]">Explore top locations for your next move or trip.</p>
      </div>
      <div className="grid gap-4" style={{ gridTemplateColumns: "292px 292px 1fr", gridTemplateRows: "282px 282px" }}>
        {cities.map((c) => (
          <Link
            key={c.name}
            href={`/explore?city=${encodeURIComponent(c.name)}`}
            className="group relative overflow-hidden rounded-xl"
            style={{ gridColumn: c.col, gridRow: c.tall ? "1 / span 2" : c.row }}
          >
            <img src={`/figma/property/${c.img}`} alt="" className="absolute inset-0 h-full w-full object-cover transition duration-500 group-hover:scale-105" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />
            <div className="absolute inset-x-4 bottom-4 flex flex-col">
              <span className="text-2xl font-bold leading-9 text-white">{c.name}</span>
              <span className="text-base leading-6 text-white/80">{c.count}</span>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
