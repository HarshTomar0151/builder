/** Mock data for the WeSearch (shared wishlist) flow — Figma "Wishlist 1.1 – 3.4". */

export interface Member {
  id: string;
  name: string;
  email: string;
  /** letter avatar colour */
  color: string;
  /** photo (from /public/figma) — optional */
  photo?: string;
  online?: boolean;
  role: "Owner" | "Admin" | "Member" | "Guest";
}

export const members: Member[] = [
  { id: "keren", name: "Keren Tsion (Me)", email: "keren@email.com", color: "#E11D78", photo: "/figma/ad67d24ad849f7c3.png", online: true, role: "Owner" },
  { id: "karan", name: "Karan Mehta", email: "karan@email.com", color: "#10B981", online: true, role: "Guest" },
  { id: "sara", name: "Sara Levi", email: "sara@email.com", color: "#8B5CF6", online: false, role: "Guest" },
  { id: "amit", name: "Amit K.", email: "amit@email.com", color: "#A78BFA", online: false, role: "Member" },
];

export interface WishList {
  id: string;
  name: string;
  count: number;
  badge?: number;
  role: "Owner" | "Admin";
  isPrivate?: boolean;
  removed?: boolean;
  starred?: boolean;
  /** how many avatars are shown in the row */
  people: number;
  tint: [string, string];
}

export const lists: WishList[] = [
  { id: "dream", name: "Dream Home", count: 15, badge: 2, role: "Owner", starred: true, people: 3, tint: ["#C9A27E", "#6B4A32"] },
  { id: "fav", name: "My Favourites", count: 3, badge: 1, role: "Admin", people: 3, tint: ["#E0B49A", "#8A5A4A"] },
  { id: "paris", name: "Paris houses", count: 0, role: "Owner", isPrivate: true, people: 0, tint: ["#B9A08E", "#5E4B42"] },
  { id: "old", name: "Old flat search", count: 0, role: "Owner", removed: true, people: 0, tint: ["#9CA3AF", "#4B5563"] },
];

export interface Comment {
  id: string;
  who: string;
  initial: string;
  color: string;
  role?: "Owner" | "Member";
  stars?: number;
  text: string;
  ago: string;
  likes: number;
  replies?: Comment[];
}

export const cardComments: Comment[] = [
  {
    id: "c1", who: "Priya S.", initial: "P", color: "#FB923C", role: "Owner", stars: 5, ago: "2h", likes: 7,
    text: "Love the balcony view. Has anyone visited in the evening? We are thinking of going on Friday.",
    replies: [{ id: "c1r", who: "Rahul M.", initial: "R", color: "#34D399", role: "Member", ago: "1h", likes: 2, text: "Yes, we went last week. Quiet street and good light until 6pm." }],
  },
  { id: "c2", who: "Amit K.", initial: "A", color: "#A78BFA", role: "Member", stars: 3, ago: "1d", likes: 1, text: "Is maintenance included in the price? The listing does not say." },
  { id: "c3", who: "Neha R.", initial: "N", color: "#60A5FA", role: "Member", stars: 4, ago: "3d", likes: 4, text: "Added to our shortlist. Closest beach is only 0.8 km, which is a big plus for us." },
];

/** compact line used by split / map cards */
export const quickComments = [
  { who: "Priya", initial: "P", color: "#FB923C", text: "Love the balcony view!", ago: "2h" },
  { who: "Amit", initial: "A", color: "#A78BFA", text: "Is maintenance included in the price?", ago: "1d" },
];

/** property-page "Comments" modal (3.2 – 3.4) */
export const groupComments = [
  { who: "Karan", initial: "K", color: "#10B981", ago: "5m", text: "Can we ask the agent about parking?" },
  { who: "Sara", initial: "S", color: "#8B5CF6", ago: "35m", text: "Love the balcony! Close to the beach too." },
  { who: "Amit", initial: "A", color: "#2B9BEA", ago: "2h", text: "Is the rooftop open to all residents?" },
];
export const groupRatings = [
  { who: "Amit", initial: "A", color: "#2B9BEA", stars: 4 },
  { who: "Sara", initial: "S", color: "#8B5CF6", stars: 3 },
];

export const weNotifications = [
  { id: "n1", photo: "/figma/ad67d24ad849f7c3.png", title: "Oren commented on Private house, The old north", body: "“This looks amazing, love the sea view…” · 5/5", time: "2 hours ago", unread: true },
  { id: "n2", photo: "/figma/2ce73d5458f817f3.png", title: "Sharon joined Dream Home", body: "It is now your default save list", time: "Yesterday", unread: false },
];

export const coverPhotos = [
  ["#E7C7A6", "#8A5A3C"], ["#F2C48C", "#7C4A2D"], ["#9FD08A", "#3E7B3A"],
  ["#9AA3B8", "#3B4256"], ["#E4B384", "#6B3F28"], ["#F0B7C0", "#8A4658"],
] as [string, string][];
