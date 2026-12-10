export type StayType = "rent" | "sale" | "short" | "new";
export type ViewMode = "list" | "split" | "map";
export type SortKey =
  | "popularity"
  | "newest"
  | "oldest"
  | "price-asc"
  | "price-desc"
  | "closest";

export type PhotoKind = "sunset" | "map" | "green" | "interior" | "kitchen";

export interface Listing {
  id: string;
  title: string;
  address: string;
  distanceKm: number;
  rooms: number;
  sqm: number;
  floor: number;
  totalFloors: number;
  price: number;
  tag: string;
  published: string;
  comments: number;
  rating: number;
  agent: { name: string; role: string };
  photo: PhotoKind;
  viewed: boolean;
  liked: boolean;
  /** position on the placeholder map, 0-100 (%) */
  pin: { x: number; y: number };
}

export interface NearbyPlace {
  id: string;
  label: string;
  distance: string;
  color: string;
  icon: "beach" | "train" | "school" | "university";
}

export interface NotificationItem {
  id: string;
  kind: "success" | "info" | "match";
  title: string;
  body: string;
  time: string;
  unread: boolean;
}

export interface FilterChip {
  id: string;
  label: string;
}

export interface Filters {
  budgetMin: number;
  budgetMax: number;
  bedrooms: number;
  bathrooms: number;
  noBrokers: boolean;
  privateOnly: boolean;
  sizeMin: number;
  sizeMax: number;
  floorMin: number;
  floorMax: number;
  propertyType: string;
  stayMin: string;
  stayMax: string;
  // new developments
  viewAs: "projects" | "units";
  stages: string[];
  readyNow: boolean;
  year: string;
  projectQuery: string;
  brands: string[];
  roomsMin: string;
  roomsMax: string;
  sizeUnitMin: string;
  sizeUnitMax: string;
  availability: string[];
  airDirections: number;
  directions: string[];
}
