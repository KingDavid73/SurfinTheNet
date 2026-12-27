// Hand-pixelled loops and frame-zero PNGs. See scripts/draw-grid-pets.py.
const drawings = {
  lagmaster: ["ping", "A 56K modem flames out"],
  velvetmage: ["rest", "A winged save crystal rising over a pool"],
  playerfour: ["moon", "The crying moon from Star Scouts"],
  maddy: ["portal", "A test bot caught between two portals"],
  queenie: ["taxi", "Meteor Taxi bouncing past the skyline"],
  dex: ["inspect", "A magnifier with a roving eye"],
  cardforge: ["crown", "A crowned gryphon flapping its wings"],
  minimarshal: ["goblin", "A goblin rolling a red die"],
  bitbunker: ["boot", "A tiny Comet-64 loading from tape"],
  carla: ["boots", "Mr. Boots working both paws on the keyboard"],
  ray: ["comet", "Comet jumping for the red disc"],
  bea: ["parsley", "Maple and Mochi making the parsley disappear"],
  hal: ["widget", "Widget on the exercise wheel"],
  iris: ["gomez", "Gomez quietly eating a leaf under his lamp"],
  sam: ["pepper", "Pepper running off with a wooden spoon"],
} as const;

export function memberLoop(member: keyof typeof drawings, decorative = false) {
  const [file, alt] = drawings[member];
  const loop = new URL(`../assets/images/grid-pets/${file}.gif`, import.meta.url).href;
  const still = new URL(`../assets/images/grid-pets/${file}.png`, import.meta.url).href;
  return `<picture class="disk-art member-loop loop-${file}"><source media="(prefers-reduced-motion: reduce)" srcset="${still}"><img width="104" height="64" src="${loop}" alt="${decorative ? "" : alt}"></picture>`;
}

// Local toys, like the scripts members trade. Reloading resets them.
const bits = {
  ping: [
    "31 ms. Dad is out. Nobody breathe.",
    "648 ms. Somebody in this house just discovered weather maps.",
    "NO CARRIER. Mom got the phone. Tell Player Four I was ahead.",
    "89 ms. Back. Why am I a spectator?",
  ],
  keyboard: [
    "jjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjj",
    "jjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjj;;;;;;;7",
    "SEND TO ALL?   Y",
    "Carla here. Please disregard the last two company memos.",
  ],
  tube: [
    "01 → 02 → 04. Recalculating. That was a load-bearing toilet roll.",
    "04 → 09. Widget has stopped for a wash. Clock still running.",
    "09 → 14. New connection detected through the back of the cereal box.",
    "14 → 01. He took the long way back for the seed I missed.",
  ],
  goblin: [
    "1 • The innkeeper remembers you from last time. Sleep in the stable.",
    "2 • Two dry socks. Both left. Rae says write them on your sheet anyway.",
    "3 • A toll bridge over a ditch you could step across. The goblin looks hopeful.",
    "4 • A skeleton in a paper hat asks if the party is here for the birthday or the siege.",
    "5 • You find a pastry in the bard’s hat. Take a second turn while he looks for it.",
    "6 • The ferryman hands you his oars and gets in the back. You own a boat now.",
  ],
  tape: [
    "PRESS PLAY ON TAPE",
    "FOUND: DAD TAX 86   •   This is the right tape. Keep going.",
    "FOUND: CITADEL   •   47 blocks",
    "?LOAD ERROR   •   Turn the volume back one notch and try again.",
    "READY.   •   Mum’s pencil mark on the dial. Works every time.",
  ],
};

export function toy(id: keyof typeof bits, label: string, start: string) {
  return `<div class="member-toy toy-${id}"><button type="button" data-member-toy="${id}">${label}</button><output aria-live="polite">${start}</output></div>`;
}

export function bindMemberToys() {
  const root = document.querySelector(".browser-viewport main.page");
  if (!root) return;
  root.querySelectorAll<HTMLButtonElement>("[data-member-toy]").forEach((button) => {
    const key = button.dataset.memberToy as keyof typeof bits;
    const lines = bits[key];
    let next = 0;
    button.onclick = () => {
      const roll = key === "goblin" ? Math.floor(Math.random() * lines.length) : next;
      button.nextElementSibling!.textContent = lines[roll];
      next = (next + 1) % lines.length;
    };
  });
}
