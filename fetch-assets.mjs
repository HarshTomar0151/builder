// Figma se images aur icons public/figma me download karta hai.
// Links temporary hain: export ke 7 din ke andar ek baar `npm run assets` chala lein.
import { mkdir, writeFile, access } from "node:fs/promises";

const BASE = "https://www.figma.com/api/mcp/asset/";

const groups = {
  // header
  "6bab6e4e-3f50-4784-93ce-7f7cf93fb261": "ad67d24ad849f7c3.png 452613096af11e06.svg 532c090c4cd05b33.svg 3688412a08e29ec9.svg d9e93640f8335744.svg 61774ca4a9e0a34b.svg 0c332a761254c73e.svg d27057ccab76f821.svg bdba4e802ca4c94e.svg fc1baef2a41c2aa8.svg",
  // search bar
  "2260e891-7c0b-4e91-833f-0f87057b7848": "6db2be8e4cb70a6d.svg 334bb71e1b0a98a6.svg a516f7a89b3ec6b4.svg b428946ac522d94a.svg",
  // toolbar
  "d2332bf8-616a-43a1-ae93-327fafebdac3": "29cd343328fea24f.svg d666b57e129011f4.svg 68c4a1c220c0f81d.svg fbbbfdc04fb4e9fe.svg c8640e17aa014d85.svg 87219dc117624e88.svg",
  // list card (photo + map side)
  "cd7d9c2a-8fbb-4110-9196-00c050871812": "01c2d8cede27705d.svg 7d83a985ffee2945.svg 0e18ea81b2e378ae.svg 6101ed0557d8acac.png 2ce73d5458f817f3.png 7e2720b876ff902a.png fe4a50f1cd91a35f.svg 23724932d80c2223.svg c2f75729db1c91e7.svg f22d6b9a00ab18e9.svg a694ac22ca89ba1f.svg 81d8b79b8f1996be.svg 9024fea11bd695e7.svg 0f1b42fe7fbeab3e.svg 3d3a1895a3a72b68.svg 22e91f0d10c9e7f8.svg 44aac9807e64dd04.svg b49913cb97b98322.svg b83293fdee661f72.svg b4c1b27e4656a75f.svg 596c348edf7f3251.svg 181990430156b78c.svg 6ce201622a9f31fc.svg 3bd359e196a1b53b.svg 2fd21fefe40e107d.svg 5ac28d960598a244.svg",
  "2393f5c7-2143-4047-9b5d-5d6025269e37": "f18716219e9dd80b.png 1b78b1677ade5599.png b325a388580afafa.svg",
  // split card
  "b9ade7cc-37e9-4f0a-bfde-a21c9799cb92": "d0e94f114b861f78.svg ef27c5e70076b2d4.svg 62b34c0e9e7d8201.svg 2d2c0b371dafa3e6.svg 1db60b99a31ea1c3.svg dc6bc76c8b51dd3e.svg dd9a7886209b4284.svg 3eb24f99ee94dae3.svg 650390fe4e3bdd87.svg 7bc55f6de53b3a60.svg 1574c0fd683a938e.svg 7865099b00bac9b2.svg",
  // map view
  "a9e5c638-1c4a-4433-a4a8-47c826aaa0b0": "3b5638f4b5f99d20.png 79a5edc201e81314.svg 84a6d363fc39898f.svg a7f1fe994b7b1a52.png 9bee7554e07298fd.png 70f92fb733ad6728.png d4bdebc8dc97139d.png 0315afd4e54e0998.png 26c75ce029a34c5d.png 4e4f3dfadfb24184.png 1c2496be620e8599.svg f4f98272d42bbb5a.svg 653847dac69606ff.svg 26bfafc6d79f1a98.svg a1fcd275736201db.svg 5501375e6c82ba79.svg",
  // filters modal
  "411a3ea2-5faa-4d63-84db-f21fb5d0b9bf": "4c4f7d318520c343.svg e1da22fccee2314c.svg 0cf8ad815b3dcdee.svg f316a081efff5748.svg 5e5554ce476bbcf4.svg 477547ab3e6d2ab7.svg 788eb014cabffafd.svg c21ba4437c9f317a.svg 810f8a8d59c76f41.svg 65869306fb235190.svg 639eae77da8feb47.svg e0bb086566ececa8.svg d447fa30e88ba068.svg 13258d292223759f.svg e1af588cf94bf83d.svg c2fb152808d41a92.svg",
  // center point dropdown
  "2af0a044-b385-49cf-b9b1-ea783e10ad47": "33e56c6477fa90eb.svg c0e9cfa8679ef942.svg cb679f3e3db835c2.svg e1c510f5b87e5054.svg",
  // sort menu
  "3b14179a-6894-4527-b92c-258862c70ec9": "d05d786376564300.svg",
  // stay type dropdown
  "0ae8e121-c24b-4bed-98ed-01b309cc3702": "86041c6989c37ca1.svg 35bea260ccde8332.svg 3578f6b58f51369e.svg",
};

await mkdir("public/figma", { recursive: true });
let failed = 0, done = 0;
for (const [prefix, files] of Object.entries(groups)) {
  for (const file of files.split(" ")) {
    const out = `public/figma/${file}`;
    if (await access(out).then(() => true, () => false)) continue;
    try {
      const res = await fetch(`${BASE}${prefix}/${file}`);
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      await writeFile(out, Buffer.from(await res.arrayBuffer()));
      done++;
    } catch (e) {
      failed++;
      console.error(`FAIL ${file}: ${e.message}`);
    }
  }
}
console.log(`Downloaded ${done}, failed ${failed}`);
if (failed) process.exit(1);
