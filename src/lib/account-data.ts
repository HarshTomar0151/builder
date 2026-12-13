export const account = {
  name: "Ishfaq Ahmed",
  email: "iamishfaq96@gmail.com",
  phone: "+972 50 123 4567",
  unreadSystem: 2,
};

export type Role = "owner" | "agent" | "developer" | "marketing";
export const roles: { id: Role; label: string }[] = [
  { id: "owner", label: "Private Owner" },
  { id: "agent", label: "Agent/Agency" },
  { id: "developer", label: "Developer" },
  { id: "marketing", label: "Marketing Company" },
];

export const neighbourhoods = [
  "Florentin", "Neve Tzedek", "Rothschild Boulevard", "Old North", "Jaffa",
  "Ramat Aviv", "Sarona", "Kerem HaTeimanim", "Lev HaIr",
];

export const weekDays = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];

export const alertsList = [
  { id: "all", title: "All alerts", sub: "Matches from every alert", state: "12 new" },
  { id: "tlv", title: "Tel Aviv - Yafo · For Sale", sub: "2+ rooms · No agents", state: "Active" },
  { id: "haifa", title: "Haifa · For Rent", sub: "3 rooms · Up to $2,000", state: "Active" },
  { id: "jer", title: "Jerusalem · Short term", sub: "Paused since 2 Nov", state: "Not active" },
];

export interface SysNotification {
  id: string;
  tone: "green" | "cyan" | "orange";
  icon: "check" | "pencil" | "clock";
  title: string;
  time: string;
  body: string;
  unread?: boolean;
  group: "TODAY" | "YESTERDAY" | "EARLIER";
  kind: "System" | "WeSearch" | "Listing";
  actions: [string, boolean][]; // label, red?
}
export const sysNotifications: SysNotification[] = [
  { id: "1", tone: "green", icon: "check", title: "System · Email verified", time: "10 mins ago", body: "Your email address has been verified. You can now receive account updates and important security alerts.", unread: true, group: "TODAY", kind: "System", actions: [["View account", false], ["Mark as Read", false], ["Delete", true]] },
  { id: "2", tone: "cyan", icon: "pencil", title: "We-Search · New matches", time: "7 hours ago", body: "3 new properties match your saved search in Tel Aviv.", unread: true, group: "TODAY", kind: "WeSearch", actions: [["View matches", false], ["Mark as Read", false], ["Delete", true]] },
  { id: "3", tone: "orange", icon: "clock", title: "System · Scheduled maintenance", time: "Yesterday", body: "Maintenance tonight, 02:00–03:00. Some features may be unavailable.", group: "YESTERDAY", kind: "System", actions: [["View details", false], ["Delete", true]] },
  { id: "4", tone: "green", icon: "check", title: "Listing · Property approved", time: "2 days ago", body: "Your property '346 Jacob Street, Neve Tzedek' has been approved and is live.", group: "EARLIER", kind: "Listing", actions: [["View Details", false], ["Delete", true]] },
  { id: "5", tone: "cyan", icon: "pencil", title: "We-Search · Search updated", time: "7 days ago", body: "Your search preferences were saved. We'll notify you of new matches.", group: "EARLIER", kind: "WeSearch", actions: [["View search", false], ["Delete", true]] },
];

export const savedAlerts = [
  { id: "a1", title: "Tel Aviv - Yafo - For Sale", sub: "For Sale · 2+ rooms · No agents" },
  { id: "a2", title: "Israel - Project", sub: "New Projects · Up to $234 · No agents" },
];

export const faqs = [
  { q: "How do I publish a property?", a: "Open My Ads and choose Add New Listing. Fill in the property details, add photos and submit. Most listings are reviewed and live within 24 hours." },
  { q: "How do payments work?", a: "Payments are processed securely at checkout. You will receive a receipt by email once the payment is confirmed." },
  { q: "Can I edit my listing?", a: "Yes. Open My Ads, press More actions on the listing and choose Edit listing. Changes are reviewed before they go live." },
  { q: "What is the refund policy?", a: "Unused paid services can be refunded within 14 days of purchase. Contact support and we will help you." },
];

export const adStatuses = [
  { id: "all", label: "All", n: 24, dot: "" },
  { id: "pending", label: "Pending", n: 3, dot: "#F97316" },
  { id: "live", label: "Live", n: 14, dot: "#16A34A" },
  { id: "neg", label: "Negotiation", n: 3, dot: "#0284D6" },
  { id: "sold", label: "Sold/Rented", n: 2, dot: "#EAB308" },
  { id: "nr", label: "Not relevant", n: 2, dot: "#475569" },
];

export const stayStats = {
  rent: { active: 12, listings: 11, projects: 1 },
  sale: { active: 8, listings: 7, projects: 1 },
  short: { active: 5, listings: 5, projects: 0 },
} as const;

export const adStats = [
  { id: "views", label: "Views", v: "8,240", chip: "", tone: "sky" },
  { id: "clicks", label: "Clicks", v: "1,030", chip: "12.5%", tone: "slate" },
  { id: "ctr", label: "Clicks / views", v: "1 / 8", chip: "", tone: "cyan" },
  { id: "likes", label: "Likes", v: "247", chip: "3.0%", tone: "pink" },
  { id: "calls", label: "Calls", v: "89", chip: "1.1%", tone: "amber" },
  { id: "wa", label: "WhatsApp", v: "64", chip: "0.8%", tone: "green" },
  { id: "boost", label: "Boost spend", v: "—", chip: "Soon", tone: "amber2" },
  { id: "cpc", label: "CPC", v: "—", chip: "Soon", tone: "rose" },
  { id: "days", label: "Days listed", v: "289", chip: "", tone: "slate2" },
] as const;

export const units = [
  { id: "A-001", kind: "Residential", floor: "6", rooms: "2", size: "78 m²", balcony: true, parking: true, air: "N", price: "$233,232", status: "Available" },
  { id: "A-002", kind: "Residential", floor: "7", rooms: "3", size: "94 m²", balcony: true, parking: false, air: "S", price: "$289,900", status: "Available" },
  { id: "A-003", kind: "Residential", floor: "8", rooms: "2", size: "62 m²", balcony: true, parking: true, air: "E", price: "$198,500", status: "Reserved" },
  { id: "B-001", kind: "Commercial", floor: "G", rooms: "—", size: "120 m²", balcony: false, parking: true, air: "N", price: "$410,000", status: "Available" },
  { id: "B-002", kind: "Residential", floor: "12", rooms: "4", size: "110 m²", balcony: true, parking: true, air: "W", price: "$352,800", status: "Sold" },
  { id: "C-102", kind: "Residential", floor: "15", rooms: "3", size: "120 m²", balcony: false, parking: false, air: "S", price: "$450,000", status: "Available" },
];

export const phases = [
  { id: "land", icon: "pin", title: "Land acquisition", sub: "Legal ownership and site acquisition finalized", on: true },
  { id: "app", icon: "file", title: "Building permit application submission", sub: "Architectural plans and interior concepts completed", on: true },
  { id: "appr", icon: "file", title: "Building permit approval", sub: "All regulatory and government approvals received", on: true },
  { id: "bank", icon: "bank", title: "Securing bank financing", sub: "Construction work has started on site", on: true },
  { id: "start", icon: "crane", title: "Construction start (groundbreaking)", sub: "Construction work has started on site", on: true },
  { id: "active", icon: "building", title: "Active construction (structural frame & finishing)", sub: "Construction work has started on site", on: true },
  { id: "done", icon: "file", title: "Construction completion & Occupancy Permit (Form 4)", sub: "Construction work has started on site", on: true },
  { id: "occ", icon: "key", title: "Immediate occupancy (key handover)", sub: "Final inspections passed and keys ready for handover", on: false },
] as const;
