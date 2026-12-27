import { playSample, stopSample, type Sound } from "./porch-sounds";

const clips = {
  juniper: ["sprout", "A tiny pink flower popping up to say hello"],
  ruth: ["bell", "A tomato in Mr. Bell’s good necktie"],
  ellen: ["stitch", "A needle pulling scarlet thread"],
  sue: ["mitten", "A mismatched pair of dancing mittens"],
  tom: ["jay", "Blue jay making off with a blue lid"],
  pam: ["fold", "A folded paper crane trying its wings"],
  boyband: ["pager", "A winged pager filling up with hearts"],
  punk: ["cart", "A punk taking a joyride in a shopping cart"],
  grunge: ["furnace", "A singing basement furnace"],
  breakbeat: ["bus", "The doors on a city bus opening and closing"],
  country: ["fair", "A tiny fairground wheel turning"],
  rap: ["spokes", "A bike wheel doubling as a turntable"],
  guide: ["cans", "A bouncing pair of headphones"],
} as const;

export function keepsake(owner: keyof typeof clips, miniature = false) {
  const [name, alt] = clips[owner];
  const gif = new URL(`../assets/images/porch-radio/${name}.gif`, import.meta.url).href;
  const still = new URL(`../assets/images/porch-radio/${name}.png`, import.meta.url).href;
  return `<picture class="porch-art"><source media="(prefers-reduced-motion: reduce)" srcset="${still}"><img width="112" height="72" src="${gif}" alt="${miniature ? "" : alt}"></picture>`;
}

const captions = {
  step: "Left foot. If you’re doing the video backwards like Mom, right foot.",
  point: "Point up past the food court clock.",
  jacket: "Both lapels. Mom does the collar of her bathrobe.",
  turn: "Quarter turn. Look surprised to see the other four guys.",
  E5: "E5 • the one everybody knows. Pete comes in now whether he’s ready or not.",
  A5: "A5 • the sound of four people trying to get through the same door.",
  B5: "B5 • hold this till the lights come on. Then give Ian his cable back.",
  room: "ROOM • that squeak before the first chord is me sitting down.",
  amp: "AMP • a clean B, by basement standards.",
  furnace: "HEAT • close enough to B to keep you up wondering.",
  doors: "DOOR 03 • guy shut down the whole bus so I could get that hiss.",
  fare: "FARE 02 • listen to the three coins. Middle one’s Canadian.",
  scooter: "DROP 01 • that’s Ollie demonstrating how small it folds.",
  dial: "6:10 • County road report. Daddy calls the station if they miss our bridge.",
  fair: "8:30 • the little tune they played to get folks to come up to the ticket booth.",
  grill: "9:05 • I moved it up a whole step and tried it Thursday. A girl sang along before I even got to the words.",
  bike: "TAKE 1 • that bell is the kid asking for a little room. I moved my bag.",
  echo: "TAKE 2 • left him four beats. He got off that bike and did my entire verse.",
  square: "A • four kicks. The hands land right on two and four. This is how I typed it in.",
  late: "B • I slid just the hands back a hair to show you what I mean. Now the kick gets there first.",
} satisfies Record<Sound, string>;

export function pad(sound: Sound, label: string) {
  return `<button type="button" data-sample="${sound}" aria-pressed="false" aria-label="Play ${label}">${label}</button>`;
}

export function bindPorchRadio(volume: () => number) {
  stopSample();
  const page = document.querySelector(".browser-viewport main.page");
  if (!page) return;
  for (const toy of page.querySelectorAll<HTMLElement>("[data-audition]")) {
    const pads = toy.querySelectorAll<HTMLButtonElement>("[data-sample]");
    const status = toy.querySelector("output")!;
    const dance = ["step", "point", "jacket", "turn"];
    let move = 0;
    for (const button of pads)
      button.onclick = () => {
        const key = button.dataset.sample as Sound;
        for (const p of pads) p.setAttribute("aria-pressed", String(p === button));
        status.textContent = captions[key];
        if (dance.includes(key)) {
          move = key === dance[move] ? move + 1 : key === "step" ? 1 : 0;
          status.textContent =
            move === 4
              ? "ALL FOUR! Now I know who moved the coffee table. Mom wants to learn the spin."
              : (move ? move + "/4 • " : "Check the cheat sheet! ") + captions[key];
        }
        playSample(key, volume());
      };
  }
  const card = page.querySelector<HTMLElement>(".pam-card");
  if (card) {
    const pieces = card.querySelectorAll<HTMLButtonElement>("button");
    const notes = [
      "My dress. Jean can still tell where I turned the hem up.",
      "Jean’s dress. The two pinks don’t match. Neither did the shoes.",
      "Mr. Bell’s tie. The little dot at the top is a tomato seed.",
    ];
    for (const [i, piece] of pieces.entries())
      piece.onclick = () => {
        const add = piece.getAttribute("aria-pressed") !== "true";
        piece.setAttribute("aria-pressed", String(add));
        const used = card.querySelectorAll("[aria-pressed=true]").length;
        card.querySelector("output")!.textContent =
          used === 3
            ? "Now it won’t fit in the envelope. Jean, next time we just meet for coffee."
            : add
              ? notes[i]
              : "Unpicked. Mind the pin.";
      };
  }
  const tin = page.querySelector<HTMLElement>(".seed-share");
  if (tin) {
    const plants = [
      "marigold • grew sideways to get a good look at the radio",
      "moonflower • waited until Dad was asleep to open",
      "oats • mystery solved. Modem’s been in the birdseed again.",
    ];
    let current = 0;
    tin.querySelector("button")!.onclick = () => {
      tin.querySelector("output")!.textContent = plants[current];
      tin.dataset.pot = String(current);
      current = (current + 1) % plants.length;
    };
  }
}
