// Residents' transparent GIFs. The source drawings live in scripts/draw-curb-depot.py.
const stickers = {
  dee: ["alley", "Dee’s one-eyed cat popping an ollie"],
  cole: ["mud", "A grinning sprocket flinging mud"],
  nico: ["deck", "Nico’s camcorder tape rewinding"],
  ty: ["buoy", "A seal waving at sunrise"],
  troy: ["gate", "The lamps at the start gate turning green"],
  ollie: ["scooter", "Ollie’s helmeted pea on tiny wheels"],
  viktor: ["riviera", "A gilt yacht club pin"],
  roadhog: ["hog", "A winged hog in goggles"],
  "dot-old": ["dot97", "Dot’s dancing lemon"],
  "dot-new": ["dot99", "Dot’s lemon, now with angel wings"],
  hal: ["nell", "A dog wagging its tail in front of a family photograph"],
  lenny: ["freight", "A steam engine pulling a tiny pretzel"],
  bob: ["snack", "Bob’s bass blowing bubbles"],
} as const;

export function sticker(id: keyof typeof stickers, decorative = false) {
  const [name, alt] = stickers[id];
  const movie = new URL(`../assets/images/curb-depot/${name}.gif`, import.meta.url).href;
  const frame = new URL(`../assets/images/curb-depot/${name}.png`, import.meta.url).href;
  return `<picture class="curb-gif"><source media="(prefers-reduced-motion: reduce)" srcset="${frame}"><img width="112" height="72" alt="${decorative ? "" : alt}" src="${movie}"></picture>`;
}

// Small page-local scripts. Choices can be explored in any order.
const responses = {
  cole: {
    Chain: "Only when I pedal. Troy spun the wheel with his hand. Still did it. There went my theory.",
    Spokes:
      "Once a turn. The wind had wrapped ten inches of old cassette tape around a spoke. Troy knew the song by the color, he says.",
    Pedals: "Swapped ’em. Same tick. Now I have the good pedals and Troy has mine. Say nothing.",
  },
  ty: {
    "5 AM": "One pair of headlights, still on. Mine. Thanks for the jump, Ron.",
    "7 AM": "Two heads in the lineup. One of them came up chewing a fish. I gave him the next one.",
    "9 AM": "Wind’s up. Six boards going south on the roof of a van. Mine’s on there. I’m still here.",
  },
  hal: {
    Reverse:
      "Written in pencil on the back of the 1911 picnic print, “Alf & his dog Major.” I count three gentlemen and one tail.",
    "Dog license":
      "Town clerk’s book, 1911. A. Tillinghast paid fifty cents for a brown dog called Major. No initial given for the dog.",
    "Nell’s letter":
      "“Hal, you can put away the magnifier. That’s my father’s writing. He labeled all the pictures in 1956, the year we got him the album.”",
  },
  bob: {
    Reeds: "Four pounds even. Five by the time I walked up to the car. Ask Linda.",
    Bridge: "A single length of fishing line with the other end attached to me. Took some doing.",
    Launch:
      "Lenny. He’s brought the coffee tin with the good pretzels. If he asks, you didn’t see me on the railroad page.",
  },
  roadhog: {
    "SIDE A":
      "MILE 01 • WEEKEND THUNDER ROAD MIX. First twelve seconds are Steve yelling “You have to push both of ’em down.”",
    "SIDE B":
      "MILE 18 • Marcy reading back eight breakfast orders. I left the recorder running. It’s the only tape I have with everybody on it.",
  },
};
export function choices(key: keyof typeof responses, intro: string) {
  return `<div class="flip-${key}" data-flip="${key}"><div>${Object.keys(responses[key])
    .map((label) => `<button type="button" aria-pressed="false">${label}</button>`)
    .join("")}</div><output aria-live="polite">${intro}</output></div>`;
}

export function bindCurbDepot() {
  const root = document.querySelector(".browser-viewport main.page");
  if (!root) return;
  root.querySelectorAll<HTMLElement>("[data-flip]").forEach((box) => {
    const answers = Object.values(responses[box.dataset.flip as keyof typeof responses]);
    const buttons = box.querySelectorAll("button");
    buttons.forEach(
      (button, i) =>
        (button.onclick = () => {
          buttons.forEach((b) => b.setAttribute("aria-pressed", String(b === button)));
          box.querySelector("output")!.textContent = answers[i];
        }),
    );
  });
  const tape = root.querySelector<HTMLElement>(".nico-tape");
  if (tape) {
    const shots = tape.querySelectorAll<HTMLElement>("figure");
    let frame = 0;
    for (const b of tape.querySelectorAll<HTMLButtonElement>("[data-step]"))
      b.onclick = () => {
        shots[frame].hidden = true;
        frame = (frame + Number(b.dataset.step) + shots.length) % shots.length;
        shots[frame].hidden = false;
      };
  }
  const lab = root.querySelector<HTMLElement>(".ollie-lab");
  if (lab) {
    const parts = lab.querySelectorAll("select");
    const name = lab.querySelector("output")!;
    const apply = () => {
      name.textContent = Array.from(parts, (s) => s.value).join(" ") + "™";
    };
    parts.forEach((s) => (s.onchange = apply));
    lab.querySelector("button")!.onclick = () => {
      for (const s of parts)
        s.selectedIndex = (s.selectedIndex + 1 + Math.floor(Math.random() * (s.length - 1))) % s.length;
      apply();
    };
    apply();
  }
  const switchboard = root.querySelector<HTMLElement>(".depot-panel");
  if (switchboard) {
    const breakers = switchboard.querySelectorAll("button");
    for (const b of breakers)
      b.onclick = () => {
        b.setAttribute("aria-pressed", String(b.getAttribute("aria-pressed") !== "true"));
        const bits = Array.from(breakers, (b) => (b.getAttribute("aria-pressed") === "true" ? "1" : "0")).join("");
        switchboard.dataset.live = bits;
        const lines: Record<string, string> = {
          "000": "All quiet in the southwest corner.",
          "001": "I hear breathing under the mountain. You need the station lights to read the announcements.",
          "010": "Nothing. Feed the line from the transformer first.",
          "011": "A small voice says the train is stuck. Main power, please.",
          "100": "Transformer humming. Somebody down there is asking if it’s time yet.",
          "101": "“Is this thing ON?” It is. Now somebody turn on the station lights.",
          "110": "Everything lit. #12 on the platform. Waiting for the announcer.",
          "111":
            "“NOW BOARDING the Pretzel Freight. Next stop, Bob’s chair. Grandpa says you have to bring the bowl BACK.”",
        };
        switchboard.querySelector("output")!.textContent = lines[bits];
      };
  }
}
