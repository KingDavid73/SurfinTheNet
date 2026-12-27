// Preview in assets/images/gif-bin/index.html. Keep both formats in the Vite bundle.
export const bins = {
  Mascots: ["dialtone", "moonmilk", "screwloose", "ghostwriter", "spudnik", "tapeworm"],
  Dividers: ["volts", "pearls", "wildflowers", "spikes", "wavefile", "chase"],
  Bullets: ["pointer", "planet", "ruby", "note", "spark", "mouse"],
  Buttons: ["digging", "onair", "orbit", "mute", "dub", "best"],
} as const;
type Clip = (typeof bins)[keyof typeof bins][number];

export function clip(key: Clip, alt = "") {
  const still = new URL(`../assets/images/gif-bin/${key}.png`, import.meta.url).href;
  const loop = new URL(`../assets/images/gif-bin/${key}.gif`, import.meta.url).href;
  return `<picture class="disk-art clip-${key}"><source media="(prefers-reduced-motion: reduce)" srcset="${still}"><img alt="${alt}" src="${loop}"></picture>`;
}

export function sampler() {
  return `<details class="dana-bin"><summary>FREE GRAPHICS • Disk two / 24 GIFs</summary>
  <p>I sorted these by size after Mr. Clive used six modems for bullets. Took a minute and a half to get to the prices.</p>
  ${Object.entries(bins)
    .map(
      ([kind, names]) =>
        `<details><summary>${kind}</summary><div>${names.map((key) => `<figure>${clip(key)}<figcaption>${key}.gif</figcaption></figure>`).join("")}</div></details>`,
    )
    .join("")}</details>`;
}
