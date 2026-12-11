// Run: node download-property-assets.mjs   (Node 18+). Links expire ~7 days after 2026-12-11.
import {mkdir, writeFile} from 'node:fs/promises';
const A = `
7c874279-1d03-4cb2-ad2b-a37602f2cba7 pin.svg:fc88b4526e387db2.svg agency-fees-header.svg:733bc635738fd8e4.svg
fcb7dd8b-c31f-4a3d-8073-1481f9457200 thumb1.png:a7f7fa716e480d08.png thumb2.png:1d38c5ef2c283b36.png thumb3.png:326ebe8d15631aee.png thumb4.png:6e795f84a4c80dd1.png thumb5.png:b34cca7612a54a20.png thumb8.png:66dd631e33a3ed4b.png building.svg:b992459ca03fdf3d.svg agency-fees.svg:009d273f0a72201a.svg users.svg:8bb465bf4b290986.svg map.svg:844a71b340856599.svg photo-indicator.svg:0689d850c160e968.svg chev-left.svg:e76aac55f9797084.svg chev-right.svg:57616c68cb13b7bb.svg zoom.svg:8b7ad9704b4e2657.svg
a2b26959-5491-4bd3-9ad3-eca564336a71 swipe-left.svg:1a5eb881e4de2b43.svg whatsapp-bar.svg:3f623d6c15bbcecf.svg heart-bar.svg:053ce79a8fdc5ca7.svg burst-heart.svg:76a8a2536e8ae8c9.svg msg.svg:d69d77a3cf34e136.svg share.svg:bafdedcb6c7cef0c.svg phone-bar.svg:b1324b250abbb8b9.svg swipe-right.svg:80b3984ad3a6d95f.svg
535c44aa-955d-4eec-84d2-d391ea0b89f3 door.svg:33f74171597631d6.svg layers.svg:bf1577b343f09317.svg expand.svg:3144ab70ea3d3086.svg shield-stat.svg:d2f4eb2a6d3f7ab6.svg
9f0181a2-fd35-4dd0-a756-5b309f95ce75 agent-avatar.png:ad67d24ad849f7c3.png stay-chevron.svg:41a0e17049d3d6ed.svg building-agent.svg:85d4ca8cda0c73c4.svg pin-agent.svg:72cfb993867dd58f.svg whatsapp-agent.svg:9efb707fdd6be57d.svg phone-agent.svg:b5e0da59d5c1fd9d.svg chev-link.svg:e6bc2f170e71338c.svg
e93ba679-8f08-470a-8e68-f486db12eac3 f-banknote.svg:3aff04298fb021df.svg f-users.svg:5a79b6b00a26f8de.svg f-ruler.svg:ecd3c5cb4f10029d.svg f-up.svg:42dbb8d578cfd1a0.svg f-door.svg:85da35cde52c8bcc.svg f-access.svg:e7efc06d80334662.svg f-car.svg:eb498be0ad1215f7.svg f-wind.svg:deb8c9742d8b011b.svg f-box.svg:68aa83904d1b633d.svg f-leaf.svg:6f12d4139bc6f39c.svg f-waves.svg:1e1ccaf0c5816420.svg f-check.svg:a7a99a38ab2ceb80.svg f-gym.svg:5bd95f348a3cf932.svg f-shield.svg:96d6d89dbd652a5c.svg f-users-off.svg:dfb8bd37ef21f906.svg
da9f1761-9986-47cd-be41-469a488582d0 property-pin.svg:34528ccab1d7577e.svg nearby-map.png:7e2720b876ff902a.png place-office.png:d4bdebc8dc97139d.png place-cafe.png:7dfbea7e918f61c1.png place-library.png:4e4f3dfadfb24184.png place-gym.png:26c75ce029a34c5d.png place-workplace.png:0315afd4e54e0998.png map-heart.svg:8687fa4665f44cac.svg crosshair.svg:08c5234e5cbf7e01.svg radius-toggle.svg:b2ee70bcd537fbf4.svg cat-cafe.svg:fa334e96cc96bf61.svg walk-badge.svg:b19a1a740bd311e9.svg plus.svg:c12a11ccfe6d2d6f.svg chevron-down.svg:f3bfe1552afa8bd4.svg car-badge.svg:af6dbc281f1f359e.svg cat-school.svg:f56863edbf799bc2.svg cat-gym.svg:f43da345cae82a38.svg
67348383-9a11-462d-bb31-eaff96f2cdec street-map.png:7e2720b876ff902a.png street-route.png:6af9394058460e69.png walk.svg:2e273b918f3af0b7.svg arrow-right.svg:ac326c84b1de426c.svg
83b29fc2-9566-4c88-bba9-3877e5b6e864 window-backdrop.png:4f4b4747df922b91.png window-4.png:4ec625cd2a1ed2c2.png window-1.png:d5f66d523553270b.png window-2.png:5f7b0dfb1a376b66.png window-3.png:5673fad8b292668b.png
bc268998-760d-449c-9ef1-38cbaf487818 room1.png:6b0ffc7df5b98895.png room2.png:7219ce76bdd1020f.png room3.png:f7f2fd0e5dc08e60.png
5b838b4d-dbeb-41f9-97b7-6775e41b623b external-link.svg:579316e5a23b4ae0.svg
`;
await mkdir('public/figma/property', {recursive: true});
let ok = 0, fail = [];
for (const line of A.trim().split('\n')) {
  const [prefix, ...files] = line.split(' ');
  for (const f of files) {
    const [name, id] = f.split(':');
    try {
      const r = await fetch(`https://www.figma.com/api/mcp/asset/${prefix}/${id}`);
      if (!r.ok) throw new Error(r.status);
      await writeFile(`public/figma/property/${name}`, Buffer.from(await r.arrayBuffer()));
      ok++;
    } catch (e) { fail.push(`${name} (${e.message})`); }
  }
}
console.log(`Downloaded ${ok}`, fail.length ? `Failed: ${fail.join(', ')}` : '');
