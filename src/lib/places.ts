/** Mock data for My places / LifeMap / popovers / sheets (Explore flow, Figma 3.x – 8.x, OV7). */

export interface Place {
  id: string;
  name: string;
  address: string;
  photo: string;
  /** map pin ring colour */
  ring: string;
  mode: "walk" | "drive";
  min: number;
  dist: string;
  badge?: "cafe" | "library" | "gym";
  lngLat: [number, number];
}

const C: [number, number] = [34.7818, 32.0853];

export const initialPlaces: Place[] = [
  { id: "office", name: "My Office", address: "123, Midcity, Israel", photo: "/figma/d4bdebc8dc97139d.png", ring: "#16a34a", mode: "walk", min: 8, dist: "600 m", lngLat: [C[0] - 0.003, C[1] + 0.012] },
  { id: "work", name: "Workplace", address: "45, TechPark, Israel", photo: "/figma/0315afd4e54e0998.png", ring: "#ec4899", mode: "drive", min: 14, dist: "8 km", lngLat: [C[0] + 0.012, C[1] + 0.006] },
  { id: "cafe", name: "Favorite Cafe", address: "78, Market St, Israel", photo: "/figma/6101ed0557d8acac.png", ring: "#ec4899", mode: "walk", min: 12, dist: "0.9 km", badge: "cafe", lngLat: [C[0] - 0.008, C[1] - 0.006] },
  { id: "library", name: "Local Library", address: "32, Elm Rd, Israel", photo: "/figma/4e4f3dfadfb24184.png", ring: "#0aa0f5", mode: "drive", min: 7, dist: "3 km", badge: "library", lngLat: [C[0] + 0.0125, C[1] - 0.002] },
  { id: "gym", name: "Gym", address: "90, Sports Ave, Israel", photo: "/figma/26c75ce029a34c5d.png", ring: "#0aa0f5", mode: "drive", min: 12, dist: "7 km", badge: "gym", lngLat: [C[0] - 0.012, C[1] - 0.012] },
];

/** "Center point" dropdown options (Figma 3.4) */
export interface Center {
  id: string;
  name: string;
  address: string;
  icon: "building" | "home" | "gym" | "cafe";
  dist: string;
}

export const initialCenters: Center[] = [
  { id: "live", name: "My location", address: "Current position (live)", icon: "home", dist: "0 km" },
  { id: "office", name: "My office", address: "123, Midcity, Tel Aviv", icon: "building", dist: "3.5 km" },
  { id: "university", name: "My university", address: "Ramat Aviv, Tel Aviv", icon: "building", dist: "3.5 km" },
  { id: "home", name: "Home", address: "Rehov Ha-Gan 12, Tel Aviv-Yafo", icon: "home", dist: "2.1 km" },
  { id: "gym", name: "Gym", address: "Dizengoff St 80, Tel Aviv", icon: "gym", dist: "4.2 km" },
  { id: "cafe", name: "Mae Cafe", address: "Rehov Ha-Gan 12, Tel Aviv-Yafo", icon: "cafe", dist: "1.4 km" },
];

export interface GoogleSuggestion {
  id: string;
  name: string;
  address: string;
  type: string;
}

export const googleSuggestions: GoogleSuggestion[] = [
  { id: "g1", name: "Mae Cafe", address: "Rehov Ha-Gan 12, Tel Aviv-Yafo", type: "Cafe" },
  { id: "g2", name: "Mae Cafe & Bakery", address: "Dizengoff St 99, Tel Aviv-Yafo", type: "Bakery" },
  { id: "g3", name: "Maem Coffee Bar", address: "Allenby St 40, Tel Aviv-Yafo", type: "Cafe" },
];

export const cafePhoto = "/figma/6101ed0557d8acac.png";

/** Language & currency popover (3.9) */
export const languages = [
  { code: "EN", label: "English", short: "Eng" },
  { code: "HE", label: "עברית", short: "Heb" },
  { code: "AR", label: "العربية", short: "Ara" },
  { code: "RU", label: "Русский", short: "Rus" },
];
export const currencies = ["USD", "ILS", "EUR"];

/** Search by City (3.5 / 3.6) */
export const lastSearches = ["Tel Aviv", "Ramat Gan", "Herzliya"];
export const cities = [
  { id: "c1", name: "Tel Aviv-Yafo", meta: "Israel · 4,927 listings" },
  { id: "c2", name: "Tel Mond", meta: "Central District · 112 listings" },
  { id: "c3", name: "Tel Aviv District", meta: "Region · 5,310 listings" },
];

/** Comments hover (3.10) */
export const commentsList = [
  { id: "k1", who: "Priya S.", list: "Dream Home", text: "Love the light here, close to the beach.", color: "#F59E0B" },
  { id: "k2", who: "Amit L.", list: "Dream Home", text: "Parking could be an issue.", color: "#6366F1" },
  { id: "k3", who: "Dana K.", list: "My Favourites", text: "Check the agency fee first.", color: "#10B981" },
];

/** Change categories (8.2) */
export const categories = [
  { id: "beaches", label: "Beaches", color: "#01A3FE", bg: "#E4F6FF" },
  { id: "lakes", label: "Lakes & Water Parks", color: "#01A3FE", bg: "#E4F6FF" },
  { id: "parks", label: "Parks", color: "#16A34A", bg: "#DCFCE7" },
  { id: "dogs", label: "Dog parks", color: "#EA580C", bg: "#FFEDD5" },
  { id: "restaurants", label: "Restaurants", color: "#DC2626", bg: "#FEE2E2" },
  { id: "cafes", label: "Cafes", color: "#EA580C", bg: "#FFEDD5" },
  { id: "supermarkets", label: "Supermarkets", color: "#EAB308", bg: "#FEF9C3" },
  { id: "schools", label: "Schools", color: "#01A3FE", bg: "#E4F6FF" },
  { id: "gyms", label: "Gyms", color: "#DB2777", bg: "#FCE7F3" },
  { id: "transit", label: "Train & Transit", color: "#EAB308", bg: "#FEF9C3" },
  { id: "hospitals", label: "Hospitals", color: "#DC2626", bg: "#FEE2E2" },
  { id: "synagogues", label: "Synagogues", color: "#0EA5E9", bg: "#E0F7FF" },
] as const;
export const defaultCategories = ["beaches", "lakes", "parks", "cafes", "supermarkets", "schools", "transit"];

/** Closest place card (8.1) — title derived from the nearby row that was clicked */
export interface ClosestInfo { name: string; kind: string; rating: string; hours: string; from: string; to: string; toLabel: string; km: number; drive: number; driveKm: number; walk: number; walkKm: number; photo: string; cat: { icon: string; bg: string; src?: string }; title: string; baked?: boolean }
export const closestInfo: Record<string, ClosestInfo> = {
  beach: { title: "The closest beach", name: "Frishman Beach", kind: "Beach", rating: "4.7 ★ (3,214)", hours: "Open 24 hours", from: "Gordon St 47, Tel Aviv-Yafo", to: "Frishman Beach, Herbert Samuel Promenade", toLabel: "To the beach", km: 0.8, drive: 4, driveKm: 1.3, walk: 11, walkKm: 0.9, photo: "/figma/places/beach-large.png", baked: true, cat: { icon: "cat-waves.svg", bg: "#EBFEFF" } },
  train: { title: "The closest train", name: "Tel Aviv HaShalom Station", kind: "Train station", rating: "4.4 ★ (5,010)", hours: "Open · Closes 11:59 PM", from: "Gordon St 47, Tel Aviv-Yafo", to: "HaShalom Station, Derech Menachem Begin 2", toLabel: "To the station", km: 0.9, drive: 4, driveKm: 1.4, walk: 12, walkKm: 0.9, photo: "/figma/property/loc-train.png", cat: { icon: "cat-train.svg", bg: "#FEF9C3", src: "/figma/places/cat-train.svg" } },
  school: { title: "The closest school", name: "Ironi Alef High School", kind: "School", rating: "4.2 ★ (212)", hours: "Open · Closes 4:00 PM", from: "Gordon St 47, Tel Aviv-Yafo", to: "Ironi Alef, Shderot Nordau 20", toLabel: "To the school", km: 3.8, drive: 12, driveKm: 4.6, walk: 46, walkKm: 3.9, photo: "/figma/property/place-library.png", cat: { icon: "cat-school.svg", bg: "#EBFEFF", src: "/figma/places/cat-school.svg" } },
  default: { title: "The closest cafe", name: "Cafe Nachlat", kind: "Cafe", rating: "4.6 ★ (842)", hours: "Open · Closes 7:30 PM", from: "Gordon St 47, Tel Aviv-Yafo", to: "Cafe Nachlat, 12 Nachlat Binyamin St", toLabel: "To the cafe", km: 0.9, drive: 4, driveKm: 1.2, walk: 12, walkKm: 0.9, photo: "/figma/property/place-cafe.png", cat: { icon: "cat-cafe.svg", bg: "#FFEDD5", src: "/figma/places/cat-cafe.svg" } },
};
/** order used by the "Next place" footer (matches the card's Locations nearby list) */
export const closestOrder = ["beach", "train", "school"];

/** My searches side sheet (OV7) */
export interface SearchSession {
  id: string;
  name: string;
  meta: string;
  filters: number;
  stays: ("Sale" | "Rent")[];
  when: string;
  alerts: boolean;
}
export const initialSessions: SearchSession[] = [
  { id: "s1", name: "Around Me", meta: "Radius : 20km", filters: 12, stays: ["Sale"], when: "Just now", alerts: true },
  { id: "s2", name: "Sarah’s Place", meta: "Radius : 10km", filters: 12, stays: ["Sale"], when: "Yesterday", alerts: false },
  { id: "s3", name: "Around Me", meta: "Radius : 20km", filters: 12, stays: ["Sale", "Rent"], when: "Just now", alerts: true },
  { id: "s4", name: "Tel Aviv", meta: "Neighbourhoods : 223", filters: 12, stays: ["Sale"], when: "10 Jun 2026", alerts: true },
  { id: "s5", name: "Mae Coffee", meta: "Radius : 12km", filters: 8, stays: ["Rent"], when: "8 Jun 2026", alerts: false },
];

/** Project results (6.1) */
export interface Project {
  id: string;
  title: string;
  units: number;
  ready: number;
  rooms: string;
  price: string;
  stage: string;
  photo: "sunset" | "map" | "none" | "interior";
}
export const projects: Project[] = [
  { id: "p1", title: "Sea Breeze Residences", units: 24, ready: 2026, rooms: "2–5 rooms", price: "$2.4M", stage: "In planning", photo: "sunset" },
  { id: "p2", title: "Park Avenue Towers", units: 36, ready: 2027, rooms: "1–4 rooms", price: "$1.9M", stage: "In marketing", photo: "map" },
  { id: "p3", title: "The Old North Gardens", units: 40, ready: 2026, rooms: "3–5 rooms", price: "$3.1M", stage: "In occupancy", photo: "none" },
  { id: "p4", title: "Marina View Lofts", units: 68, ready: 2029, rooms: "1–3 rooms", price: "$1.4M", stage: "In planning", photo: "interior" },
];
