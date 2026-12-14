import fs from "node:fs";
import path from "node:path";

const PORTRAIT_CANDIDATES = [
  "portrait.webp",
  "portrait.jpg",
  "portrait.jpeg",
  "portrait.png",
] as const;

/**
 * Checks public/images/ at build/render time so dropping a real photo
 * (portrait.webp / portrait.jpg / portrait.png) automatically replaces
 * the archival placeholder without modifying any component code.
 */
export function resolvePortraitSrc(): { src: string; isRealPhoto: boolean } {
  const imagesDir = path.join(process.cwd(), "public", "images");
  for (const filename of PORTRAIT_CANDIDATES) {
    const fullPath = path.join(imagesDir, filename);
    if (fs.existsSync(fullPath)) {
      return { src: `/images/${filename}`, isRealPhoto: true };
    }
  }
  return { src: "/images/portrait-placeholder.svg", isRealPhoto: false };
}
