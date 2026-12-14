/** Mock data + constants for the Add listing wizard (Figma "05 · Add listing"). */

export type Flow = "second" | "project";

export const STEPS: Record<Flow, { id: string; label: string }[]> = {
  second: [
    { id: "type", label: "Property Type" },
    { id: "location", label: "Location" },
    { id: "details", label: "Property Details" },
    { id: "media", label: "Upload Media" },
    { id: "overview", label: "Overview" },
    { id: "views", label: "Views" },
    { id: "rooms", label: "Room Layout" },
    { id: "pricing", label: "Pricing" },
    { id: "extra", label: "Extra payments" },
    { id: "review", label: "Review" },
  ],
  project: [
    { id: "type", label: "Property Type" },
    { id: "developer", label: "Developer & Project" },
    { id: "location", label: "Location" },
    { id: "media", label: "Upload Media" },
    { id: "overview", label: "Overview" },
    { id: "views", label: "The View" },
    { id: "details", label: "Details" },
    { id: "timeline", label: "Timeline" },
    { id: "units", label: "Upload Units" },
    { id: "review", label: "Contact & Review" },
  ],
};

export type Dir = "North" | "East" | "South" | "West";
export const dirs: Dir[] = ["North", "East", "South", "West"];

export interface Photo { id: string; src: string; name: string }

const P = "/figma/property/";
/** Photos from the Figma frames (living room, kitchen, bathroom, balcony, bedroom, building) */
export const pic = {
  living: P + "thumb1.png",
  kitchen: P + "thumb2.png",
  bath: P + "thumb3.png",
  balcony: P + "thumb4.png",
  bed: P + "thumb5.png",
  building: P + "thumb8.png",
  map: P + "nearby-map.png",
};

/** "Photo bank (9)" when nothing has been uploaded yet */
export const bank9: Photo[] = [
  { id: "b1", src: pic.living, name: "IMG_2041.jpg" },
  { id: "b2", src: pic.kitchen, name: "IMG_2042.jpg" },
  { id: "b3", src: pic.bath, name: "IMG_2043.jpg" },
  { id: "b4", src: pic.balcony, name: "IMG_2044.jpg" },
  { id: "b5", src: pic.bed, name: "IMG_2045.jpg" },
  { id: "b6", src: pic.bed, name: "IMG_2046.jpg" },
  { id: "b7", src: pic.balcony, name: "IMG_2047.jpg" },
  { id: "b8", src: pic.building, name: "IMG_2048.jpg" },
  { id: "b9", src: pic.bed, name: "IMG_2049.jpg" },
];

/** The 12 uploaded photos of Figma 1.5 */
export const demo12: Photo[] = [
  ...bank9,
  { id: "b10", src: pic.living, name: "IMG_2050.jpg" },
  { id: "b11", src: pic.bed, name: "IMG_2051.jpg" },
  { id: "b12", src: pic.bath, name: "IMG_2052.jpg" },
];

export const typeCards = [
  { id: "second" as Flow, title: "Second hand listing", desc: "Resell or rent an existing property", tags: ["Apartment", "House", "Studio"], photo: "/figma/addlisting/illus-1.png" },
  { id: "project" as Flow, title: "New project", desc: "Promote a development from the builder", tags: ["Project", "Pre-sale"], photo: "/figma/addlisting/illus-2.png" },
];

export const countries = ["Israel", "United States", "United Kingdom", "Germany", "France"];
export const cities = ["Tel Aviv", "Jerusalem", "Haifa", "Herzliya", "Ramat Gan", "Netanya"];

export const propertyTypes = ["Apartment", "Private House", "Penthouse", "Villa", "Duplex", "Studio"];
export const conditions = ["Brand New", "New Building", "Fully Renovated", "Good Condition", "Requires Renovation", "Under Construction"];
export const leisure = ["Swimming Pool", "Gym"];
export const shelter = ["Mamad (in-apartment)", "Mamak (floor)", "Shared shelter (building)"];
export const access = ["Step-free access", "Wide hallways", "Accessible bathroom"];

export const roomTypes = [
  { v: "Master bedroom" }, { v: "Kids bedroom" }, { v: "Office" }, { v: "Kitchen" }, { v: "Balcony" },
  { v: "Other", hint: "· Call it by name" },
];
export const windowViews = ["North", "South", "East", "West", "None"];
export const roomFeatures = ["Air conditioning", "Built-in wardrobe", "En-suite bathroom", "Balcony access", "Walk-in closet", "Natural light", "Soundproofing", "Furnished"];

export interface Room { id: string; type: string; name: string; photos: string[]; window: string; features: string[] }

export const utilities = ["Water", "Internet", "Gas", "Electricity", "Property Tax", "Maintenance fees"];
export const saleIncludes = ["Furniture", "Appliances", "Parking", "Storage room", "Garden", "Roof rights"];
export const allowed = ["Smoking", "Subletting", "Airbnb friendly", "Dogs", "Cats", "All pets"];

export const countryCodes = [
  { c: "IL", n: "Israel", d: "+972" }, { c: "US", n: "United States", d: "+1" }, { c: "GB", n: "United Kingdom", d: "+44" },
  { c: "DE", n: "Germany", d: "+49" }, { c: "FR", n: "France", d: "+33" }, { c: "AE", n: "United Arab Emirates", d: "+971" }, { c: "RU", n: "Russia", d: "+7" },
];

export const developers = [
  { ini: "DC", name: "Delta Cartel Ltd", cid: "51-458921", projects: ["Sea Breeze Towers", "Park View Residences", "Delta Heights", "Green Valley"] },
  { ini: "AG", name: "Azrieli Group", cid: "52-004201", projects: ["Azrieli Towers", "Azrieli Gardens"] },
  { ini: "SB", name: "Shikun & Binui", cid: "52-000013", projects: ["Binui Square", "Marina Hills"] },
  { ini: "AI", name: "Africa Israel Residences", cid: "52-003422", projects: ["Sea View Plaza"] },
];

export const projCity: Record<string, string> = { "Sea Breeze Towers": "Tel Aviv", "Park View Residences": "Haifa", "Delta Heights": "Netanya", "Green Valley": "Ramat Gan", "Azrieli Towers": "Tel Aviv", "Azrieli Gardens": "Tel Aviv", "Binui Square": "Haifa", "Marina Hills": "Herzliya", "Sea View Plaza": "Ashdod" };

export const stages = ["Planning", "Marketing", "Occupancy"];
export const timeline = [
  { t: "Land acquisition", s: "Legal ownership and site acquisition finalized" },
  { t: "Building permit application submission", s: "Architectural plans and interior concepts completed" },
  { t: "Building permit approval", s: "All regulatory and government approvals received" },
  { t: "Securing bank financing", s: "Construction work has started on site" },
  { t: "Construction start (groundbreaking)", s: "Construction work has started on site" },
  { t: "Active construction (structural frame & finishing)", s: "Construction work has started on site" },
  { t: "Construction completion & Occupancy Permit (Form 4)", s: "Construction work has started on site" },
  { t: "Immediate occupancy (key handover)", s: "Final inspections passed and keys ready for handover" },
];
export const projFeatures = ["Swimming Pool", "Fitness center"];

export interface Unit {
  id: string; code: string; type: "Residential" | "Commercial"; floor: string; rooms: string; size: string;
  balcony: boolean; parking: boolean; air: Dir[]; price: string; cur: "USD" | "ILS" | "EUR"; status: "Available" | "Reserved" | "Sold"; sketch?: string;
}
export const units6: Unit[] = [
  { id: "u1", code: "A-001", type: "Residential", floor: "6", rooms: "2", size: "78", balcony: true, parking: true, air: ["North"], price: "233,232", cur: "USD", status: "Available" },
  { id: "u2", code: "A-002", type: "Residential", floor: "7", rooms: "3", size: "94", balcony: true, parking: false, air: ["South"], price: "289,900", cur: "USD", status: "Available" },
  { id: "u3", code: "A-003", type: "Residential", floor: "8", rooms: "2", size: "62", balcony: true, parking: true, air: ["East"], price: "198,500", cur: "USD", status: "Reserved" },
  { id: "u4", code: "B-001", type: "Commercial", floor: "G", rooms: "—", size: "120", balcony: false, parking: true, air: ["North"], price: "410,000", cur: "USD", status: "Available" },
  { id: "u5", code: "B-002", type: "Residential", floor: "12", rooms: "4", size: "110", balcony: true, parking: true, air: ["West"], price: "352,800", cur: "USD", status: "Sold" },
  { id: "u6", code: "C-102", type: "Residential", floor: "15", rooms: "3", size: "120", balcony: false, parking: false, air: ["South"], price: "450,000", cur: "USD", status: "Available" },
];
