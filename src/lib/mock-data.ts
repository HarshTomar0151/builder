import type {
  Filters,
  Listing,
  NearbyPlace,
  NotificationItem,
  PhotoKind,
  StayType,
} from "./types";

const photos: PhotoKind[] = ["sunset", "map", "green", "interior", "kitchen"];
const pins = [
  { x: 33, y: 36 },
  { x: 44, y: 78 },
  { x: 24, y: 58 },
  { x: 62, y: 80 },
  { x: 84, y: 52 },
  { x: 70, y: 28 },
  { x: 30, y: 30 },
];

export const listings: Listing[] = Array.from({ length: 7 }, (_, i) => ({
  id: `l-${i + 1}`,
  title: "Private house, The old north",
  address: "Israelis 22, Tel-Aviv",
  distanceKm: 10.8,
  rooms: 4,
  sqm: 45,
  floor: 3,
  totalFloors: 7,
  price: 4800,
  tag: "For Rent",
  published: "12 Jun 2025",
  comments: 3,
  rating: 4.0,
  agent: { name: i % 2 ? "Mark Johnson" : "Mark Johnson", role: "Agent" },
  photo: photos[i % photos.length],
  viewed: i % 3 === 0,
  liked: i % 2 === 0,
  pin: pins[i],
})).map((l, i) => ({
  ...l,
  // vary a bit so sorting is observable
  price: 4800 - (i % 4) * 300 + (i === 5 ? 700 : 0),
  distanceKm: +(10.8 - i * 0.7).toFixed(1),
}));

export const nearbyWithUniversity: NearbyPlace[] = [
  { id: "n0", label: "My university", distance: "0.8 km", color: "#f59e0b", icon: "university" },
  { id: "n1", label: "Closest Beach", distance: "0.8 km", color: "#17c3e8", icon: "beach" },
  { id: "n2", label: "Closest Train", distance: "900 m", color: "#f43f5e", icon: "train" },
  { id: "n3", label: "Closest School", distance: "3.8 km", color: "#f59e0b", icon: "school" },
];

export const nearbyDefault: NearbyPlace[] = nearbyWithUniversity.slice(1);

export const notifications: NotificationItem[] = [
  {
    id: "1",
    kind: "success",
    title: "Your listing has been published",
    body: "Your apartment on Basel St is now live",
    time: "Just now",
    unread: true,
  },
  {
    id: "2",
    kind: "info",
    title: "Your listing is under review",
    body: "We will notify you within 24 hours",
    time: "Yesterday",
    unread: false,
  },
  {
    id: "3",
    kind: "match",
    title: "New match for your alert",
    body: "3 new listings in Tel Aviv · 2–3 rooms",
    time: "2 days ago",
    unread: false,
  },
];

export const radiusSteps = [1, 2, 5, 10, 20];

export const stayTypeLabels: Record<StayType, string> = {
  rent: "For Rent",
  sale: "For Sale",
  short: "Short Term",
  new: "New developments",
};

export const sortOptions = [
  { key: "popularity", label: "Popularity" },
  { key: "newest", label: "Newest" },
  { key: "oldest", label: "Oldest" },
  { key: "price-asc", label: "Price: low to high" },
  { key: "price-desc", label: "Price: high to low" },
  { key: "closest", label: "Closest to my places" },
] as const;

export const brands = [
  "Delta Cartel",
  "Skyline",
  "Orion Group",
  "Harbor Co.",
  "Nova Build",
  "Bayit",
  "Vertex",
  "Cedar Hill",
  "Meridian",
  "Oasis",
];

export const propertyTypes = ["Apartment", "Duplex", "Penthouse", "Private house"];

export const defaultFilters: Filters = {
  budgetMin: 20,
  budgetMax: 3000,
  bedrooms: 3,
  bathrooms: 2,
  noBrokers: true,
  privateOnly: true,
  sizeMin: 20,
  sizeMax: 100,
  floorMin: 0,
  floorMax: 12,
  propertyType: "Apartment",
  stayMin: "1 month",
  stayMax: "12 months",
  viewAs: "projects",
  stages: ["In planning"],
  readyNow: true,
  year: "2027",
  projectQuery: "",
  brands: ["Delta Cartel", "Harbor Co."],
  roomsMin: "Any",
  roomsMax: "Any",
  sizeUnitMin: "Any",
  sizeUnitMax: "Any",
  availability: ["Available"],
  airDirections: 3,
  directions: ["South", "East"],
};

/** mocked result counts shown on the "Show N results" button */
export const resultCounts = {
  rent: 893,
  sale: 412,
  short: 128,
  newProjects: 9,
  newUnits: 64,
};

