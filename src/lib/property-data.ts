/** Mock data for the Property details page (Figma: Property flow, page "07 · Full website"). */
const P = "/figma/property";

export const property = {
  title: "Apartment, The old north, Tel-Aviv",
  tag: "For Rent",
  address: "Israelis 22, Tel-Aviv, Israel",
  distance: "10.8 km from my office",
  price: "$4,800",
  period: "/ month",
  published: "12 Jun 2025",
  facts: [
    { id: "layout", icon: "door.svg", value: "4 rooms", label: "Layout", progress: 145.4 },
    { id: "floors", icon: "layers.svg", value: "3/7 floor", label: "Floors", progress: 93.5 },
    { id: "size", icon: "expand.svg", value: "45 sqm", label: "Size", progress: 72.7 },
    { id: "condition", icon: "shield-stat.svg", value: "Good Condition", label: "Condition", progress: 155.8 },
  ],
  about: [
    "A bright 3-room apartment on Israelis Street, designed for slow mornings and skyline sunsets. Floor-to-ceiling windows, oak finishes, restored Bauhaus details and a private balcony framing the Mediterranean. The building features a 24/7 doorman, two elevators and a rooftop pool — five minutes by foot to the promenade.",
    "The open-plan kitchen leads into a sunlit living room with a built-in study nook and generous storage in every room. The apartment comes with a secure parking space and a storage unit. The Carmel Market, Rothschild Boulevard and the beach are all within a ten-minute walk, with several bus lines and the light rail on the next block.",
  ],
  agent: { name: "Lisa Something", role: "Agent", listings: 24, cities: 2 },
};

export const galleryPhotos = ["thumb1", "thumb2", "thumb3", "thumb4", "thumb5", "thumb8"].map((n) => `${P}/${n}.png`);

/** thumbnail grid: x, y, h, image, radius (Figma 10615:55986) */
export const thumbs = [
  { x: 0, y: 0, h: 140, img: "thumb1", r: 8, border: true },
  { x: 0, y: 148, h: 192, img: "thumb2", r: 12 },
  { x: 0, y: 348, h: 250, img: "thumb3", r: 12 },
  { x: 0, y: 606, h: 192, img: "thumb4", r: 12 },
  { x: 0, y: 806, h: 250, img: "thumb5", r: 12 },
  { x: 200, y: 0, h: 220, img: "thumb5", r: 12 },
  { x: 200, y: 228, h: 192, img: "thumb4", r: 12 },
  { x: 200, y: 428, h: 260, img: "thumb8", r: 12 },
  { x: 200, y: 696, h: 192, img: "thumb2", r: 12 },
  { x: 200, y: 896, h: 140, img: "thumb1", r: 12 },
];

export interface FeatureItem {
  icon: string;
  label: string;
  value: string;
  off?: boolean;
  money?: boolean;
}
export const featureColumns: { name: string; items: FeatureItem[] }[][] = [
  [
    {
      name: "Utilities & Fees",
      items: [
        { icon: "f-banknote.svg", label: "Property Tax per 2 months", value: "$123", money: true },
        { icon: "f-users.svg", label: "HOA", value: "$20 /mon", money: true },
        { icon: "f-ruler.svg", label: "Price per Sqm", value: "$2,343.00", money: true },
      ],
    },
    {
      name: "Accessibility",
      items: [
        { icon: "f-up.svg", label: "Step-free access", value: "Available" },
        { icon: "f-door.svg", label: "Wide hallways", value: "Available" },
        { icon: "f-access.svg", label: "Accessible bathroom", value: "Not Available", off: true },
      ],
    },
  ],
  [
    {
      name: "Includes",
      items: [
        { icon: "f-banknote.svg", label: "Bathroom", value: "02" },
        { icon: "f-car.svg", label: "Parking", value: "2 Spots" },
        { icon: "f-wind.svg", label: "Air Directions", value: "2" },
      ],
    },
    {
      name: "Building",
      items: [
        { icon: "f-box.svg", label: "Storage", value: "0.5 room" },
        { icon: "f-leaf.svg", label: "Garden", value: "Not included", off: true },
        { icon: "f-up.svg", label: "Elevator", value: "01" },
      ],
    },
  ],
  [
    {
      name: "Life Style",
      items: [
        { icon: "f-waves.svg", label: "Swimming Pool", value: "Available" },
        { icon: "f-check.svg", label: "Balcony", value: "Available" },
        { icon: "f-gym.svg", label: "Gym", value: "Not Available", off: true },
      ],
    },
    {
      name: "Shelter",
      items: [
        { icon: "f-shield.svg", label: "Mamad (in-apartment)", value: "Available" },
        { icon: "f-shield.svg", label: "Mamak (floor)", value: "Available" },
        { icon: "f-users-off.svg", label: "Shared shelter (building)", value: "Not Available", off: true },
      ],
    },
  ],
];

export interface MapPlace {
  id: string;
  name: string;
  address: string;
  badge: string;
  mode: "walk" | "drive";
  photo: string;
  ring: string;
  cat?: { icon: string; bg: string };
  /** map position of the photo pin (Figma, inside the 539 x 542 map) */
  pin: { x: number; y: number };
  heart: { x: number; y: number };
  label: { x: number; y: number };
  from: string;
}
export const places: MapPlace[] = [
  { id: "office", name: "My Office", address: "123, Midcity, Israel", badge: "8 min · 600 m", mode: "walk", photo: "place-office.png", ring: "#22c55e", pin: { x: 190, y: 205 }, heart: { x: 254, y: 194 }, label: { x: 156.5, y: 273 }, from: "600 m" },
  { id: "work", name: "Workplace", address: "45, TechPark, Israel", badge: "14 min · 8 km", mode: "drive", photo: "place-workplace.png", ring: "#10d1fc", pin: { x: 100, y: 90 }, heart: { x: 164, y: 79 }, label: { x: 71, y: 158 }, from: "8 km" },
  { id: "cafe", name: "Favorite Cafe", address: "78, Market St, Israel", badge: "12 min · 0.9 km", mode: "walk", photo: "place-cafe.png", ring: "#ec4899", cat: { icon: "cat-cafe.svg", bg: "#ffedd5" }, pin: { x: 380, y: 340 }, heart: { x: 444, y: 329 }, label: { x: 345.5, y: 408 }, from: "0.9 km" },
  { id: "library", name: "Local Library", address: "32, Elm Rd, Israel", badge: "7 min · 3 km", mode: "drive", photo: "place-library.png", ring: "#22c55e", cat: { icon: "cat-school.svg", bg: "#ebfeff" }, pin: { x: 400, y: 110 }, heart: { x: 464, y: 99 }, label: { x: 371.5, y: 178 }, from: "3 km" },
  { id: "gym", name: "Gym", address: "90, Sports Ave, Israel", badge: "12 min · 7 km", mode: "drive", photo: "place-gym.png", ring: "#10d1fc", cat: { icon: "cat-gym.svg", bg: "#fce7f3" }, pin: { x: 80, y: 380 }, heart: { x: 144, y: 369 }, label: { x: 51.5, y: 448 }, from: "7 km" },
];

export const landmarks = [
  { id: "l1", name: "Gordon Beach", address: "Herbert Samuel St, Tel Aviv", badge: "10 min · 0.8 km", mode: "walk" as const },
  { id: "l2", name: "HaShalom Station", address: "Derech Menachem Begin 2", badge: "12 min · 0.9 km", mode: "walk" as const },
  { id: "l3", name: "Ironi Alef High School", address: "Shderot Nordau 20, Tel Aviv", badge: "12 min · 3.8 km", mode: "drive" as const },
];

export const rooms = [
  { title: "Master Bedroom", dirs: ["E", "N"], features: ["Balcony Access", "En-suite Bathroom", "Walk-in Closet"], img: "room1.png", photo: "room-photo.jpg" },
  { title: "Guest Bedroom", dirs: ["S", "E"], features: ["Large Window", "Shared Bathroom", "Built-in Wardrobe"], img: "room2.png" },
  { title: "Kitchen", dirs: ["N", "W"], features: ["Natural Light", "High-speed Internet", "Ergonomic Furniture"], img: "room3.png" },
  { title: "Kitchen", dirs: ["N", "W"], features: ["Natural Light", "High-speed Internet", "Ergonomic Furniture"], img: "room1.png" },
];

export const utilities = [
  { name: "Water", on: false },
  { name: "Internet", on: true },
  { name: "Gas", on: true },
  { name: "Electricity", on: true },
  { name: "Property tax", on: true },
  { name: "Maintenance Fee", on: true },
];
export const conditions: [string, string][] = [
  ["Smoking", "Not Allowed"],
  ["Subletting", "Allowed"],
  ["Airbnb Friendly", "Allowed"],
  ["Dogs", "Not Allowed"],
  ["Cats", "Allowed"],
  ["All Pets", "Not Allowed"],
];

export const tabs = [
  { id: "overview", label: "Overview" },
  { id: "nearby", label: "Nearby locations" },
  { id: "street", label: "Street Walk" },
  { id: "window", label: "Window view" },
  { id: "rooms", label: "Rooms" },
  { id: "pricing", label: "Stay types, Pricing & conditions" },
  { id: "source", label: "Source" },
  { id: "similar", label: "Similar listings" },
];

/** Window view directions. NOTE: the 4 direction photos were not in the exported assets,
 *  so these are stand-ins (window-*.png). Replace with the real N/E/S/W images. */
export const windowViews = [
  { dir: "North", short: "N", deg: 0, img: `${P}/window-2.png`, caption: "Window view · Facing North · City view" },
  { dir: "East", short: "E", deg: 90, img: `${P}/window-3.png`, caption: "Window view · Facing East · Sea view" },
  { dir: "South", short: "S", deg: 180, img: `${P}/window-1.png`, caption: "Window view · Facing South · Balcony" },
  { dir: "West", short: "W", deg: 270, img: `${P}/window-4.png`, caption: "Window view · Facing West · Garden" },
];
