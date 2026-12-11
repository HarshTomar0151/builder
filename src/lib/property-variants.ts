/** Property page variants (Figma 1.1 rent · 1.2 sale · 1.3 short term · 1.4 community · 1.5 project). */
export type Variant = "rent" | "sale" | "short" | "community" | "project";
export const isVariant = (v: unknown): v is Variant => ["rent", "sale", "short", "community", "project"].includes(v as string);

export interface Tab { id: string; label: string }
const listingTabs: Tab[] = [
  { id: "overview", label: "Overview" },
  { id: "nearby", label: "Nearby locations" },
  { id: "street", label: "Street Walk" },
  { id: "window", label: "Window view" },
  { id: "rooms", label: "Rooms" },
  { id: "pricing", label: "Stay types, Pricing & conditions" },
  { id: "source", label: "Source" },
  { id: "similar", label: "Similar listings" },
];
const projectTabs: Tab[] = [
  { id: "overview", label: "Overview" },
  { id: "nearby", label: "Nearby locations" },
  { id: "street", label: "Street Walk" },
  { id: "units", label: "Units" },
  { id: "timeline", label: "Timeline" },
  { id: "developer", label: "Developer" },
  { id: "about-dev", label: "About the developer" },
  { id: "similar", label: "Similar projects" },
];

export interface VariantInfo {
  title: string;
  tag: string;
  tagMenu: boolean;
  price: string;
  period: string;
  meta: string;
  tabs: Tab[];
  /** which stay tab is active in "Stay types, Pricing & conditions" */
  stay: "rent" | "sale" | "short";
  /** stay tabs shown as "Coming soon" */
  soon: string[];
  overviewHeading: string;
  agentRole: string;
}

const base = { title: "Apartment, The old north, Tel-Aviv", meta: "Published : 12 Jun 2025", tabs: listingTabs, overviewHeading: "About this property", agentRole: "Agent" };

export const variants: Record<Variant, VariantInfo> = {
  rent: { ...base, tag: "For Rent", tagMenu: false, price: "$4,800", period: "/ month", stay: "rent", soon: ["short", "sublet"] },
  sale: { ...base, tag: "For Sale", tagMenu: true, price: "$6,900,000", period: "", stay: "sale", soon: ["rent", "short", "sublet"] },
  short: { ...base, tag: "Short Term", tagMenu: true, price: "$5,000", period: "/ month", stay: "short", soon: ["rent", "sublet"] },
  community: { ...base, tag: "For Rent", tagMenu: false, price: "$4,800", period: "/ month", stay: "rent", soon: ["short", "sublet"] },
  project: {
    title: "Skyline Residences · The old north",
    tag: "Project",
    tagMenu: true,
    price: "From $233,232",
    period: "/ month",
    meta: "Completed by : 01/12/2028",
    tabs: projectTabs,
    stay: "rent",
    soon: [],
    overviewHeading: "About this project",
    agentRole: "Sales agent",
  },
};

export const projectFacts = [
  { id: "units", icon: "door.svg", value: "2–4 Rooms", label: "Units", progress: 145.4 },
  { id: "levels", icon: "layers.svg", value: "55 Floors", label: "Levels", progress: 93.5 },
  { id: "left", icon: "expand.svg", value: "25 Available", label: "Total units left", progress: 72.7 },
  { id: "done", icon: "shield-stat.svg", value: "12 Jul 2028", label: "Completed by", progress: 155.8 },
];

export const projectAbout =
  "A modern residential project in the old north of Tel Aviv with 48 apartments across 20 floors, close to the beach, parks and public transport. Units range from 2 to 5 rooms, offering a choice of sizes for different households and stages of life. The location brings together the coastal side of the city and the everyday convenience of a connected urban neighborhood. Spend time by the sea, enjoy the nearby parks or use public transport to explore more of Tel Aviv. With the beach and green spaces close by, the surrounding area offers different ways to spend time outdoors. From a 2-room home to a larger 5-room apartment, the project provides a range of options within one residential address. Discover a home in the old north, with city life and the coast close at hand.";

export const moreInfo = [
  { icon: "f-banknote.svg", label: "Project name", value: "Skyline Residences" },
  { icon: "f-banknote.svg", label: "Project stage", value: "Marketing" },
  { icon: "f-waves.svg", label: "Swimming pool", value: "Included" },
  { icon: "f-users.svg", label: "Developer", value: "Delta Cartel" },
  { icon: "f-car.svg", label: "Ready by", value: "12 Jul 2028 (estimated)" },
  { icon: "f-check.svg", label: "Fitness center", value: "Not included" },
];

export interface Unit {
  id: string;
  code: string;
  kind: "Residential" | "Commercial";
  rooms: string;
  sqm: number;
  floor: string;
  price: string;
  status: "Available" | "Reserved" | "Sold";
  balcony: boolean;
  parking: boolean;
  dir: "N" | "E" | "S" | "W";
  plan: 0 | 1 | 2 | 3;
  priceNote?: string;
}
export const units: Unit[] = [
  { id: "a1", code: "A-001", kind: "Residential", rooms: "2 Rooms", sqm: 78, floor: "6/20 Floor", price: "$233,232", status: "Available", balcony: true, parking: true, dir: "N", plan: 0 },
  { id: "a2", code: "A-002", kind: "Residential", rooms: "3 Rooms", sqm: 94, floor: "7/20 Floor", price: "$289,900", status: "Available", balcony: true, parking: false, dir: "S", plan: 1 },
  { id: "a3", code: "A-003", kind: "Residential", rooms: "2 Rooms", sqm: 62, floor: "8/20 Floor", price: "$198,500", status: "Reserved", balcony: true, parking: true, dir: "E", plan: 0 },
  { id: "b1", code: "B-001", kind: "Commercial", rooms: "Open space", sqm: 120, floor: "Ground floor", price: "$410,000", status: "Available", balcony: false, parking: true, dir: "N", plan: 3 },
  { id: "b2", code: "B-002", kind: "Residential", rooms: "4 Rooms", sqm: 110, floor: "12/20 Floor", price: "$352,800", status: "Sold", balcony: true, parking: true, dir: "W", plan: 2 },
  { id: "c1", code: "C-102", kind: "Residential", rooms: "3 Rooms", sqm: 120, floor: "15/20 Floor", price: "$450,000", status: "Available", balcony: false, parking: false, dir: "S", plan: 1 },
  { id: "c2", code: "C-103", kind: "Residential", rooms: "3 Rooms", sqm: 122, floor: "16/20 Floor", price: "$455,000", status: "Available", balcony: true, parking: true, dir: "S", plan: 1 },
  { id: "c3", code: "C-104", kind: "Residential", rooms: "4 Rooms", sqm: 135, floor: "17/20 Floor", price: "$462,500", status: "Available", balcony: true, parking: true, dir: "E", plan: 2 },
  { id: "c4", code: "C-105", kind: "Residential", rooms: "3 Rooms", sqm: 128, floor: "18/20 Floor", price: "", priceNote: "Contact to get the price", status: "Available", balcony: true, parking: true, dir: "N", plan: 1 },
  { id: "d1", code: "D-001", kind: "Residential", rooms: "4 Rooms", sqm: 140, floor: "19/20 Floor", price: "", priceNote: "No price by developer", status: "Available", balcony: true, parking: true, dir: "W", plan: 2 },
];

export const stages = [
  { name: "Planning", note: "Completed", state: "done" as const },
  { name: "Marketing", note: "Current stage", state: "current" as const },
  { name: "Occupancy", note: "Estimated: Dec 2028", state: "next" as const },
];
export const steps = [
  { t: "Land acquisition", d: "Legal ownership and site acquisition finalized", done: true },
  { t: "Construction start (groundbreaking)", d: "Construction work has started on site", done: true },
  { t: "Building permit application submission", d: "Architectural plans and interior concepts completed", done: true },
  { t: "Active construction (structural frame & finishing)", d: "Construction work has started on site", done: true },
  { t: "Building permit approval", d: "All regulatory and government approvals received", done: true },
  { t: "Construction completion & Occupancy Permit (Form 4)", d: "Construction work has started on site", done: true },
  { t: "Securing bank financing", d: "Construction work has started on site", done: true },
  { t: "Immediate occupancy (key handover)", d: "Final inspections passed and keys ready for handover", done: false },
];

export const similarProjects = [
  { name: "Marina Heights", address: "Herzl 14, Tel-Aviv", away: "3.5 km from my office", rooms: "2–4 rooms", units: "48 units", floors: "32 floors", price: "From $1.2M", stage: "In marketing", ready: "Ready by Dec 2028", dev: "Delta Cartel" },
  { name: "Old North Residences", address: "Israelis 22, Tel-Aviv", away: "4.2 km from my office", rooms: "2–5 rooms", units: "72 units", floors: "55 floors", price: "From $1.8M", stage: "In planning", ready: "Ready by Mar 2029", dev: "Delta Cartel" },
  { name: "Park Avenue Towers", address: "Ben Yehuda 80, Tel-Aviv", away: "5.1 km from my office", rooms: "1–3 rooms", units: "120 units", floors: "40 floors", price: "From $0.9M", stage: "In occupancy", ready: "Ready by Jun 2027", dev: "Skyline Group" },
];

/** Pricing tab content (sale / rent / short term) */
export interface PricingData {
  tag: string;
  price: string;
  note: string;
  payment: { label: string; value: string; sub?: string }[];
  rightTitle: string;
  right: [string, string][];
  utilities: boolean;
  conditions: boolean;
}
export const pricing: Record<"sale" | "rent" | "short", PricingData> = {
  sale: {
    tag: "For Sale",
    price: "$6,900,000",
    note: "asking price",
    payment: [
      { label: "Asking Price", value: "$6,900,000" },
      { label: "Agency Commission", value: "0%", sub: "No Agent" },
      { label: "Building Maintenance (HOA)", value: "$20 / mo" },
      { label: "Property Tax", value: "$50 per Two months" },
    ],
    rightTitle: "Property status",
    right: [["Occupancy", "Immediate"], ["Land registry (Tabu)", "Registered"], ["Mortgage", "Available"], ["Condition", "Good condition"]],
    utilities: false,
    conditions: false,
  },
  rent: {
    tag: "For Rent",
    price: "$4,800",
    note: "/ Per month",
    payment: [
      { label: "Monthly Rent", value: "$4,800" },
      { label: "Agency Commission", value: "0%", sub: "No Agent" },
      { label: "Building Maintenance", value: "$20 / mo" },
      { label: "Property Tax", value: "$50 per Two months" },
    ],
    rightTitle: "Stay duration",
    right: [["Minimum Stay", "12 months"], ["Maximum Stay", "36 months"]],
    utilities: true,
    conditions: true,
  },
  short: {
    tag: "Short Term",
    price: "$5,000",
    note: "/ Per month",
    payment: [
      { label: "Nightly Rate", value: "$180" },
      { label: "Agency Commission", value: "0%", sub: "No Agent" },
      { label: "Cleaning Fee", value: "$60" },
      { label: "Security Deposit", value: "$300" },
    ],
    rightTitle: "Stay duration",
    right: [["Minimum Stay", "1 night"], ["Maximum Stay", "11 months"], ["Check-in", "15:00"], ["Check-out", "11:00"]],
    utilities: true,
    conditions: true,
  },
};
