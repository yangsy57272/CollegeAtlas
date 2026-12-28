import sharp from "sharp";
import { mkdir, readFile, writeFile } from "node:fs/promises";

const icon = (await readFile("public/brand/collegeatlas.png")).toString("base64");
const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1280" height="640" viewBox="0 0 1280 640">
  <rect width="1280" height="640" fill="#f3f6f9"/>
  <rect width="1280" height="10" fill="#2c5288"/>
  <circle cx="1245" cy="555" r="285" fill="#e2ebf6"/>
  <circle cx="1245" cy="555" r="204" fill="none" stroke="#aac0df" stroke-width="2"/>
  <circle cx="1245" cy="555" r="247" fill="none" stroke="#aac0df" stroke-width="2"/>
  <image x="72" y="62" width="64" height="64" href="data:image/png;base64,${icon}"/>
  <text x="152" y="106" fill="#20354f" font-size="31" font-weight="bold" font-family="Arial">CollegeAtlas</text>
  <text x="72" y="199" fill="#2c5288" font-size="20" font-weight="bold" font-family="Arial">Free bilingual college planner</text>
  <text x="72" y="287" fill="#20354f" font-size="69" font-family="Georgia">Your college applications,</text>
  <text x="72" y="369" fill="#2c5288" font-size="69" font-family="Georgia">organized.</text>
  <text x="76" y="450" fill="#47566a" font-size="23" font-family="Arial">College search · Deadlines · Budgets · Daily tasks</text>
  <rect x="72" y="510" width="472" height="48" rx="10" fill="#e2ebf6"/>
  <text x="92" y="542" fill="#20354f" font-size="20" font-family="Arial">Open source · English + Chinese · MIT</text>
</svg>`;
await mkdir("public/showcase", { recursive: true });
await writeFile("public/showcase/social-preview.svg", svg);
await sharp(Buffer.from(svg)).png().toFile("public/showcase/social-preview.png");
console.log("Social preview generated from repository-owned artwork.");
