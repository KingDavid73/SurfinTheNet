import { jump } from "./homebrew";
const animals = {
  lid: {
    name: "Runaway lid",
    alt: "Tom’s blue coffee lid runs off in yellow shoes",
    caption: "Tom asked me if I knew where his other lid went. I did this instead.",
    link: '<button data-nav="web://trailnotes.home/index">Tom’s map ↗</button>',
    gif: new URL("../assets/images/critters/lid.gif", import.meta.url).href,
    still: new URL("../assets/images/critters/lid.png", import.meta.url).href,
  },
  bass: {
    name: "Subwoofer",
    alt: "A green frog in headphones sings over jumping level lights",
    caption: "Simon timed the mouth to his bass drum. On our computer it’s about a song behind.",
    link: '<button data-nav="web://soundwave.zone/users/subbasssimon/home">Simon’s decks ↗</button>',
    gif: new URL("../assets/images/critters/bass.gif", import.meta.url).href,
    still: new URL("../assets/images/critters/bass.png", import.meta.url).href,
  },
  cactus: {
    name: "Prickly Pete",
    alt: "A potted cactus yodels in a ten-gallon hat",
    caption: "Cass drew Pete on the back of the signup sheet. Two of his needles are phone numbers.",
    link: '<button data-nav="web://soundwave.zone/users/countrycass/home">Cass’s notebook ↗</button>',
    gif: new URL("../assets/images/critters/cactus.gif", import.meta.url).href,
    still: new URL("../assets/images/critters/cactus.png", import.meta.url).href,
  },
  moth: {
    name: "Tape moth",
    alt: "A little moth flaps its stained glass wings",
    caption: "I asked Aya which episode he came from. She wrote back ‘the one where I left my window open.’",
    link: '<button data-nav="web://fanverse.zone/users/prismpilotaya/home">Aya’s shrine ↗</button>',
    gif: new URL("../assets/images/critters/moth.gif", import.meta.url).href,
    still: new URL("../assets/images/critters/moth.png", import.meta.url).href,
  },
  bog: {
    name: "Fungus Augustus",
    alt: "A bug on a mushroom slug’s lunch break",
    caption: "Mel says the fly gets away every time. I stepped through twice. She’s right.",
    link: '<button data-nav="web://fanverse.zone/users/mossmunchmel/home">Mel’s Bog ↗</button>',
    gif: new URL("../assets/images/critters/bog.gif", import.meta.url).href,
    still: new URL("../assets/images/critters/bog.png", import.meta.url).href,
  },
  pad: {
    name: "Socket",
    alt: "A purple one-eyed gamepad kicks its feet and waves its plug",
    caption: "All four feet were in the pencil sketch. He ran out of room for two when he drew it on the computer.",
    link: '<button data-nav="web://gamegrid.zone/users/player4ever/home">Player Four’s couch ↗</button>',
    gif: new URL("../assets/images/critters/pad.gif", import.meta.url).href,
    still: new URL("../assets/images/critters/pad.png", import.meta.url).href,
  },
  shoe: {
    name: "Lace Face",
    alt: "An angry roller shoe gnashes its teeth",
    caption: "Ollie sent this as SHOE_FINAL_FINAL2. First version had a wheel coming out of the tongue.",
    link: '<button data-nav="web://xtreme.zone/users/scootlordollie/home">Ollie’s ramp ↗</button>',
    gif: new URL("../assets/images/critters/shoe.gif", import.meta.url).href,
    still: new URL("../assets/images/critters/shoe.png", import.meta.url).href,
  },
  slice: {
    name: "Squidney",
    alt: "A pizza slice waves five cheesy tentacles",
    caption: "Toni paid for eight legs. Three fell outside the square when they made the little version.",
    link: '<button data-nav="web://cosmiccrust.biz/home">Cosmic Crust ↗</button>',
    gif: new URL("../assets/images/critters/slice.gif", import.meta.url).href,
    still: new URL("../assets/images/critters/slice.png", import.meta.url).href,
  },
  letter: {
    name: "School mail",
    alt: "A spinning blue envelope opens to reveal a heart",
    caption:
      "The school used this for the principal’s address. See if you can find the frame where somebody left the mouse arrow in.",
    link: "",
    gif: new URL("../assets/images/critters/letter.gif", import.meta.url).href,
    still: new URL("../assets/images/critters/letter.png", import.meta.url).href,
  },
};
type Creature = keyof typeof animals;
const frames = [
  new URL("../assets/images/critters/school-0.png", import.meta.url).href,
  new URL("../assets/images/critters/school-1.png", import.meta.url).href,
  new URL("../assets/images/critters/school-2.png", import.meta.url).href,
  new URL("../assets/images/critters/school-3.png", import.meta.url).href,
  new URL("../assets/images/critters/school-4.png", import.meta.url).href,
  new URL("../assets/images/critters/school-5.png", import.meta.url).href,
  new URL("../assets/images/critters/school-6.png", import.meta.url).href,
  new URL("../assets/images/critters/school-7.png", import.meta.url).href,
  new URL("../assets/images/critters/school-8.png", import.meta.url).href,
  new URL("../assets/images/critters/school-9.png", import.meta.url).href,
  new URL("../assets/images/critters/school-10.png", import.meta.url).href,
  new URL("../assets/images/critters/school-11.png", import.meta.url).href,
  new URL("../assets/images/critters/school-12.png", import.meta.url).href,
  new URL("../assets/images/critters/school-13.png", import.meta.url).href,
  new URL("../assets/images/critters/school-14.png", import.meta.url).href,
  new URL("../assets/images/critters/school-15.png", import.meta.url).href,
];

export function critter(key: Creature) {
  const a = animals[key];
  return `<picture class="critter c-${key}"><source media="(prefers-reduced-motion:reduce)" srcset="${a.still}"><img width="96" height="80" src="${a.gif}" alt="${a.alt}"></picture>`;
}
export const bogIndex = `<div class="bog-post">${critter("bog")}<div><i>Augustus knows the shortcuts</i>
 ${jump(".moss-episode", "Episode 19")}${jump(".moss-winding-gallery", "Cel scans")}${jump(".moss-fiction", "My story")}${jump(".moss-theory", "Moon trouble")}</div></div>`;

export const ports = `<div class="joypad">
 <div class="socket">${critter("pad")}<small>SOCKET • P4</small></div>
 <div class="pad-title"><small>PLAYER FOUR’S COUCH</small><h1>EVERY CONTROLLER COUNTS!</h1><p>A CUBIT fan page by PlayerFourEver</p></div>
 <div class="face-keys">${jump(".four-scoreboard", "Scores")}${jump(".four-rules", "Rules")}</div>
 </div>`;

export const shoeMenu = `<div class="lace-face">${critter("shoe")}${jump(".ollie-action", "SEE ME WIPE OUT ↯")}</div>`;

export const cartoonCabinet = `<section class="zack-cabinet">
 <div class="zack-screen"><span>PLAY ▸</span>${critter("letter")}</div>
 <div class="zack-controls"><b>GIF RESCUE • ZACK’S BUTTON ZOO</b>
 <div class="zack-picks">${(["letter", "pad", "slice", "bog", "shoe", "lid", "bass", "cactus", "moth"] as const).map((key) => `<button data-pick="${key}" aria-pressed="${key === "letter"}">${animals[key].name}</button>`).join("")}</div>
 <p data-label>${animals.letter.caption}</p>
 <div class="zack-deck"><button data-step="-1" aria-label="Previous frame">◀</button><button data-step="1">Frame ▶</button><button data-step="0">Replay</button><output aria-live="polite"></output></div>
 ${(Object.keys(animals) as Creature[]).map((key) => `<div data-source="${key}" hidden>${animals[key].link}</div>`).join("")}</div></section>`;

export function bindCabinet() {
  const rack = document.querySelector<HTMLElement>(".browser-viewport .zack-cabinet");
  if (!rack) return;
  const screen = rack.querySelector<HTMLElement>(".zack-screen")!;
  const deck = rack.querySelector<HTMLElement>(".zack-deck")!;
  const output = deck.querySelector("output")!;
  const label = rack.querySelector<HTMLElement>("[data-label]")!;
  let current = -1;
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  function play(key: Creature) {
    current = -1;
    screen.innerHTML = `<span>${still ? "STILL" : "PLAY ▸"}</span>${critter(key)}`;
    label.textContent = animals[key].caption;
    deck.hidden = key !== "letter";
    output.textContent = "";
    rack!
      .querySelectorAll<HTMLElement>("[data-pick]")
      .forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.pick === key)));
    rack!.querySelectorAll<HTMLElement>("[data-source]").forEach((b) => (b.hidden = b.dataset.source !== key));
  }
  const pickers = rack.querySelectorAll<HTMLButtonElement>("[data-pick]");
  pickers.forEach((button) => (button.onclick = () => play(button.dataset.pick as Creature)));
  rack.querySelectorAll<HTMLButtonElement>("[data-step]").forEach(
    (button) =>
      (button.onclick = () => {
        const step = Number(button.dataset.step);
        if (!step) {
          play("letter");
          return;
        }
        if (current < 0) current = step === 1 ? -1 : 0;
        current = (current + step + frames.length) % frames.length;
        const arrow = current === 6;
        screen.innerHTML = `<span>PAUSE Ⅱ</span><img width="96" height="80" src="${frames[current]}" alt="School mail${arrow ? ", mouse pointer on the heart" : ""}">`;
        output.textContent = current + 1 + " / " + frames.length;
        label.textContent = arrow
          ? "THERE. Right edge of the heart! Lily made me print this frame at 400%. She keeps it in the front of her binder."
          : animals.letter.caption;
      }),
  );
  play("letter");
}
