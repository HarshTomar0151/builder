"use client";

import { createContext, useContext } from "react";
import type { Dir, Flow, Photo, Room, Unit } from "@/lib/addlisting-data";

export interface Wiz {
  flow: Flow;
  step: number;
  done: boolean;
  // location
  country: string; city: string; street: string; house: string; hideNo: boolean;
  // media
  photos: Photo[]; cover: string | null; desc: string; pname: string;
  views: Record<Dir, string[]>;
  // property details (second hand)
  ptype: string; cond: string; rooms: string; bath: string; size: string; elev: string; parking: string; air: string;
  floor: string; floors: string; balcony: boolean; garden: boolean; storage: boolean; storageSize: string;
  leisure: string[]; shelter: string[]; access: string[];
  roomList: Room[];
  // pricing
  sale: boolean; saleNeg: boolean; saleAsk: string; saleInc: string[];
  rent: boolean; shared: boolean; gender: string; maxMates: string; rentPrice: string; utils: string[]; allowedOff: string[]; cur: string;
  // extra payments
  agency: "fee" | "private"; feeType: "Monthly" | "Fixed price"; feeAmt: string; flexible: boolean; tax: string; privateHouse: boolean; hoa: string;
  // contact
  cc: string; phone: string; verified: boolean; changing: boolean; wa: boolean;
  // project
  dev: string; proj: string; buildings: string; pfloors: string; punits: string; from: string; to: string; pelev: string; pfeat: string[];
  stage: string; tsteps: boolean[]; year: string;
  units: Unit[];
}

export interface Ctx {
  s: Wiz;
  set: (p: Partial<Wiz>) => void;
  go: (step: number) => void;
  next: () => void;
  back: () => void;
  /** initial query (review shortcuts such as ?modal=north) */
  q: URLSearchParams;
}

export const WizCtx = createContext<Ctx | null>(null);
export const useWiz = () => {
  const c = useContext(WizCtx);
  if (!c) throw new Error("WizCtx missing");
  return c;
};

/** Photos the modals can pick from: what the user uploaded, or the 9 demo photos */
export const toggle = <T,>(arr: T[], v: T) => (arr.includes(v) ? arr.filter((x) => x !== v) : [...arr, v]);

export const initial: Wiz = {
  flow: "second", step: 1, done: false,
  country: "Israel", city: "Tel Aviv", street: "Ben Yehuda St", house: "12", hideNo: false,
  photos: [], cover: null,
  desc: "bright 4 room apartment in the heart of tel aviv close to the beach and cafes, renovated kitchen big balcony quiet street",
  pname: "",
  views: { North: [], East: [], South: [], West: [] },
  ptype: "Apartment", cond: "Good Condition", rooms: "4", bath: "2", size: "45", elev: "1", parking: "2", air: "2",
  floor: "3", floors: "7", balcony: false, garden: false, storage: false, storageSize: "6",
  leisure: ["Swimming Pool"], shelter: ["Mamad (in-apartment)"], access: ["Step-free access"],
  roomList: [],
  sale: false, saleNeg: false, saleAsk: "", saleInc: ["Furniture", "Appliances", "Storage room"],
  rent: true, shared: false, gender: "", maxMates: "", rentPrice: "", utils: ["Water", "Internet", "Electricity"], allowedOff: [], cur: "ILS",
  agency: "private", feeType: "Monthly", feeAmt: "1 month rent", flexible: true, tax: "500", privateHouse: false, hoa: "100",
  cc: "IL", phone: "", verified: false, changing: false, wa: false,
  dev: "", proj: "", buildings: "3", pfloors: "4", punits: "240", from: "", to: "", pelev: "4", pfeat: ["Swimming Pool"],
  stage: "", tsteps: [false, false, false, false, false, false, false, false, false], year: "2036",
  units: [],
};
