// Handmade ornaments and local links. The stills are frame zero of each GIF.
const icons = {
  train: [
    new URL("../assets/images/homebrew/train.gif", import.meta.url).href,
    new URL("../assets/images/homebrew/train.png", import.meta.url).href,
  ],
  meter: [
    new URL("../assets/images/homebrew/meter.gif", import.meta.url).href,
    new URL("../assets/images/homebrew/meter.png", import.meta.url).href,
  ],
  bobber: [
    new URL("../assets/images/homebrew/bobber.gif", import.meta.url).href,
    new URL("../assets/images/homebrew/bobber.png", import.meta.url).href,
  ],
  tape: [
    new URL("../assets/images/homebrew/tape.gif", import.meta.url).href,
    new URL("../assets/images/homebrew/tape.png", import.meta.url).href,
  ],
  bird: [
    new URL("../assets/images/homebrew/bird.gif", import.meta.url).href,
    new URL("../assets/images/homebrew/bird.png", import.meta.url).href,
  ],
  floppy: [
    new URL("../assets/images/homebrew/floppy.gif", import.meta.url).href,
    new URL("../assets/images/homebrew/floppy.png", import.meta.url).href,
  ],
  coin: [
    new URL("../assets/images/homebrew/coin.gif", import.meta.url).href,
    new URL("../assets/images/homebrew/coin.png", import.meta.url).href,
  ],
  heart: [
    new URL("../assets/images/homebrew/heart.gif", import.meta.url).href,
    new URL("../assets/images/homebrew/heart.png", import.meta.url).href,
  ],
  butterfly: [
    new URL("../assets/images/homebrew/butterfly.gif", import.meta.url).href,
    new URL("../assets/images/homebrew/butterfly.png", import.meta.url).href,
  ],
  wheel: [
    new URL("../assets/images/homebrew/wheel.gif", import.meta.url).href,
    new URL("../assets/images/homebrew/wheel.png", import.meta.url).href,
  ],
};
type Icon = keyof typeof icons;
export function stamp(key: Icon) {
  const [gif, png] = icons[key];
  return `<picture class="hb-stamp hb-${key}" aria-hidden="true"><source media="(prefers-reduced-motion: reduce)" srcset="${png}"><img src="${gif}" alt=""></picture>`;
}
export function jump(target: string, label: string, key?: Icon) {
  return `<button type="button" class="hb-hop" data-hb-hop="${target}">${key ? stamp(key) : ""}${label}</button>`;
}
export const credit = `<button type="button" class="hb-credit" data-nav="web://pixelpetal.design/home">flowers by Dana • Pixel Petal</button>`;
export const freeArt = `<details class="hb-tray"><summary>${stamp("butterfly")} Dana’s GIF sampler • see them in action</summary>
<p>I put a little piece of tracing paper over the monitor to get the wings right. Mom says she can still see where I taped it. Click a sample to see it on somebody’s page.</p>
<div>${(
  [
    ["butterfly", "web://snapdragonstring.floral/home", "Pat’s bouquets"],
    ["heart", "web://halocomb.salon/home", "Holly’s mirror"],
    ["floppy", "web://gamegrid.zone/users/modkitmaddy/home", "Maddy’s map lab"],
    ["tape", "web://rewindharbor.video/home", "Riley’s rentals"],
  ] as const
)
  .map(([icon, url, name]) => `<button type="button" data-nav="${url}">${stamp(icon)}${name}</button>`)
  .join("")}</div>
<small>Please save to your OWN disk. Last month my bill was nine pages.</small></details>`;
export const queenSlot = `<div class="hb-slot"><button type="button" data-quarter>${stamp("coin")} INSERT 25¢</button><output aria-live="polite">PRESS FOR A CABINET TIP</output></div>`;
export function bindHomebrew() {
  const page = document.querySelector<HTMLElement>(".browser-viewport main.page");
  if (!page) return;
  page.querySelectorAll<HTMLButtonElement>("[data-hb-hop]").forEach((button) => {
    const target = page.querySelector<HTMLElement>(button.dataset.hbHop!);
    if (!target) return;
    button.addEventListener("click", () => {
      target.tabIndex = -1;
      target.focus({ preventScroll: true });
      target.scrollIntoView({ block: "start" });
    });
  });
  page.querySelectorAll<HTMLElement>(".mix-deck").forEach((deck) => {
    deck.querySelector("button.flip-record")?.addEventListener("click", () => {
      const sleeve = deck.querySelector("figure + figure");
      if (sleeve) deck.prepend(sleeve);
    });
  });
  const tips = [
    "METEOR TAXI • Cabinet 2 takes a second to steer left. Start turning at the billboard.",
    "GRAVEYARD SHIFT ’99 • Let the other player have the mop. You get the keys.",
    "AQUA BEAT • The blue tokens stick. Ask Lou for the magnet on a string.",
    "FREE PLAY • I taped the coin return open. Don’t tell Lou.",
  ];
  let turn = 0;
  const slot = page.querySelector<HTMLButtonElement>("[data-quarter]");
  if (slot)
    slot.onclick = () => {
      page.querySelector(".hb-slot output")!.textContent = tips[turn++ % tips.length];
    };
}
