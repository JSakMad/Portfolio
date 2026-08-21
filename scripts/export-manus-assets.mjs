import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";

const assets = [
  "joshua-sakolsky-madaras-resume_e1626b92.pdf",
  "jsm-aws-official_a4493ab6.png",
  "jsm-blue-hour-hero_aaed5cee.jpg",
  "jsm-bny-official_5a2dc19f.png",
  "jsm-codel-original_14a653d8.jpg",
  "jsm-cs-club_c5781458.png",
  "jsm-cval-east_6ecbc162.png",
  "jsm-ecac_ca53440d.png",
  "jsm-eecm_f6c0fe57.png",
  "jsm-emotion-detector-original_443ca5e9.jpg",
  "jsm-field-atlas-project-mark_1a675a59.png",
  "jsm-headshot_21baf78d.jpg",
  "jsm-matplotlib_538cef01.png",
  "jsm-pitt-johnstown-official_4bfea920.webp",
  "jsm-pitt-research-upscaled_5f4adacf.png",
  "jsm-root-atlas_5f640d8b.jpg",
  "jsm-sharp_284bd131.png",
  "jsm-signal-mark_1ccd833a.png",
  "jsm-swe_5268618a.png",
  "jsm-tableau_e4960b49.png",
  "jsm-valorant-cover_e1f370d4.jpg",
  "mt-lebanon-timeline-logo_4f3f9ac6.png",
  "pitt-timeline-logo_af4b9fcd.svg",
];

const assetDirectory = path.resolve("client/public/assets");
await mkdir(assetDirectory, { recursive: true });

for (const asset of assets) {
  const response = await fetch(`http://localhost:3000/manus-storage/${asset}`);
  if (!response.ok) throw new Error(`Unable to export ${asset}: ${response.status}`);
  await writeFile(path.join(assetDirectory, asset), new Uint8Array(await response.arrayBuffer()));
  console.log(`Exported ${asset}`);
}
