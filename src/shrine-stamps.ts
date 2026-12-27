// Rebuild this batch with scripts/draw-shrine-stamps.py.
type Drawing =
  "kiosk" | "forecast" | "refraction" | "prospector" | "mapmouse" | "royal" | "fieldtrip" | "helpme" | "broken";

export const stillStamp = (name: Drawing) =>
  new URL(`../assets/images/shrine-stamps/${name}.png`, import.meta.url).href;

export function doodle(name: Drawing, alt: string) {
  const still = stillStamp(name);
  const loop = new URL(`../assets/images/shrine-stamps/${name}.gif`, import.meta.url).href;
  return `<picture class="disk-art doodle doodle-${name}"><source media="(prefers-reduced-motion: reduce)" srcset="${still}"><img width="96" height="64" src="${loop}" alt="${alt}"></picture>`;
}
