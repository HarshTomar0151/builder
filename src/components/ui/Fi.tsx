/* eslint-disable @next/next/no-img-element */

/** Figma-exported SVG icons (public/figma, fetched by `npm run assets`). */
export const fi = {
  // header / nav
  bell: "0c332a761254c73e",
  menu: "452613096af11e06",
  myAds: "d27057ccab76f821",
  globe: "bdba4e802ca4c94e",
  help: "fc1baef2a41c2aa8",
  search: "532c090c4cd05b33",
  heartWhite: "3688412a08e29ec9",
  sparkles: "d9e93640f8335744",
  mapWhite: "61774ca4a9e0a34b",
  // search bar
  key: "6db2be8e4cb70a6d",
  swap: "a516f7a89b3ec6b4",
  pin: "b428946ac522d94a",
  chevronSm: "334bb71e1b0a98a6",
  // toolbar
  list: "d666b57e129011f4",
  mapGray: "68c4a1c220c0f81d",
  grid: "fbbbfdc04fb4e9fe",
  sort: "c8640e17aa014d85",
  chevronDown: "87219dc117624e88",
  check: "d05d786376564300",
  sliders: "a1fcd275736201db",
  x: "f316a081efff5748",
  // card (list view, 16px set)
  rooms: "0f1b42fe7fbeab3e",
  sqm: "3d3a1895a3a72b68",
  floor: "22e91f0d10c9e7f8",
  share: "81d8b79b8f1996be",
  heartOutline: "7d83a985ffee2945",
  heartRed: "0e18ea81b2e378ae",
  eye: "9024fea11bd695e7",
  users: "23724932d80c2223",
  doc: "c2f75729db1c91e7",
  mapDark: "fe4a50f1cd91a35f",
  image: "2fd21fefe40e107d",
  chevL: "f22d6b9a00ab18e9",
  chevR: "a694ac22ca89ba1f",
  tagChevron: "44aac9807e64dd04",
  whatsapp: "b83293fdee661f72",
  phone: "b4c1b27e4656a75f",
  homeWhite: "5ac28d960598a244",
  // card (split / compact, 18-20px set)
  roomsSm: "dd9a7886209b4284",
  sqmSm: "3eb24f99ee94dae3",
  floorSm: "650390fe4e3bdd87",
  shareSm: "dc6bc76c8b51dd3e",
  eyeSm: "1db60b99a31ea1c3",
  usersSm: "62b34c0e9e7d8201",
  docSm: "ef27c5e70076b2d4",
  mapSm: "d0e94f114b861f78",
  whatsappSm: "1574c0fd683a938e",
  phoneSm: "7865099b00bac9b2",
  // nearby panel
  beach: "596c348edf7f3251",
  train: "181990430156b78c",
  school: "6ce201622a9f31fc",
  nav: "01c2d8cede27705d",
  pencil: "3bd359e196a1b53b",
  star: "b325a388580afafa",
  plusSm: "65869306fb235190",
  // map
  zoomIn: "f4f98272d42bbb5a",
  zoomOut: "653847dac69606ff",
  expand: "1c2496be620e8599",
  listWhite: "26bfafc6d79f1a98",
  pinTail: "79a5edc201e81314",
  pinTailActive: "84a6d363fc39898f",
  // filters modal
  filtersIcon: "4c4f7d318520c343",
  homeBlue: "e1da22fccee2314c",
  chevronDownLg: "0cf8ad815b3dcdee",
  chevronUp: "5e5554ce476bbcf4",
  chevronUpSm: "13258d292223759f",
  chevronDownSm: "e1af588cf94bf83d",
  minus: "788eb014cabffafd",
  plus: "c21ba4437c9f317a",
  arrowRight: "c2fb152808d41a92",
  // place-type / category glyphs (second export batch)
  building: "33e56c6477fa90eb",
  homeOutline: "c0e9cfa8679ef942",
  dumbbell: "cb679f3e3db835c2",
  cup: "e1c510f5b87e5054",
  sparkle: "3578f6b58f51369e",
  chevDownGray: "2d2c0b371dafa3e6",
} as const;

export type FiName = keyof typeof fi;

export const fiUrl = (n: FiName) => `/figma/${fi[n]}.svg`;

/** Plain icon: keeps the colours baked into the Figma SVG. */
export function Fi({
  name,
  size = 16,
  height,
  className = "",
}: {
  name: FiName;
  size?: number;
  /** only for non-square icons (defaults to `size`) */
  height?: number;
  className?: string;
}) {
  return (
    <img
      src={fiUrl(name)}
      alt=""
      width={size}
      height={height ?? size}
      draggable={false}
      className={`inline-block shrink-0 ${className}`}
      style={{ width: size, height: height ?? size }}
    />
  );
}

/** Mono icon recoloured through a CSS mask (for active / inactive states). */
export function FiMask({
  name,
  size = 18,
  color,
  className = "",
}: {
  name: FiName;
  size?: number;
  color: string;
  className?: string;
}) {
  const m = `url(${fiUrl(name)}) center / contain no-repeat`;
  return (
    <span
      aria-hidden
      className={`inline-block shrink-0 ${className}`}
      style={{ width: size, height: size, background: color, WebkitMask: m, mask: m }}
    />
  );
}
