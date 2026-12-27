import type { GameState } from "./types";

// Little two-colour outlines keep a visible edge on both light and dark pages.
const ink: Record<string, string> = {
  k: "#19162e",
  w: "#fffdeb",
  r: "#ef394e",
  p: "#ff88c9",
  v: "#895ecb",
  b: "#4d8bee",
  c: "#72eeff",
  g: "#51b768",
  l: "#c5fa65",
  y: "#ffdf57",
  o: "#ed8937",
  t: "#99582b",
  a: "#adb4cf",
};
const art: Record<string, string> = {
  handset: "..kkkkkkkk../.kbbbbbbbbk./kbbkkwwkkbbk/kcck.kk.kcck/kkkkbbbbkkkk/...kbwwbk.../..kbwkkwbk../..kbwkkwbk../.kbbkwwkbbk./.kbbbbbbbbk./.kkkkkkkkkk.",
  nightbus: ".yyyyyyyyyy/ykkkkkkkkyyy/ycacacacyycy/ycacacacyycy/yrrrrrrryyrr/rrrrrrrrrryw/.kk.....kk/.kk.....kk",
  daisy: "...ww/...ww/.wwyyww/.wwyyww/...ww/...gw/g..g.g/.gggg/...g",
  note: "..kkkkkk/..kcccck/..kckkkk/..kc..kc/..kc..kc/ppkc..kc/ppp..ppp/.p...ppp",
  gecko: "..lg...l/l.lg..lg/.gggggg/...gg...g/..glgg..g/.ggkg..gg/g.glgggg/..lg",
  signal: "..kkkk/.krrrrk/.krwwwk/.krrrrk/..kkkk/...aa/..kyyk/...aa/...aa/.kkkkkk",
  heart: ".pp...pp/pwwp.ppr/pwpppppr/pppppprr/.pppprr/..pppr/...pr",
  coffee: "..w.w/...w.w/..w.w/wwwwwww/atttttawa/wwrwwww.a/wwrrwwwaw/awwwwwa/.aaaaa",
  shroom: "..rrrrr/.rwwrrwr/rrwwrrrr/rrrrwrwr/wwwwwww/..ykyk/..yyyy",
  finish: "kwwkkwwk/kkkwwkkw/kwwkkwwk/kkkwwkkw/kwwkkwwk/k/k/k/k",
  plane: "........c/......cw/....cwwb/..cwwwb/cwwwwbc/..bbcwc/..bc.c/..b",
  skull: ".wwwwww/waawwaaw/wkkwwkkw/wkkwwkkw/wwwaawww/.wwkkww/..wwww/..wkwk",
  spoon: ".yyy/ywwyo/ywyyo/yyyo/.yo/.yo/.yo/.yo/.yo/.yo",
  compass: "...r/..wrw/.wwrww/wwwrwww/cccbccc/.ccbcc/..cbc/...b",
  frog: "..ll....ll/.lwkl..lkwl/.gggggggggg/gggggggggggg/lgkkkkkkkkgl/.lgllllllgl/..gggggggg/gggg....gggg",
  duck: ".....yyyy/...yywkyyy/...yyyyyooo/y...yyyy/yy.yyyyy/yyyyyyyy/..yyyyy/...o.o",
  ghost: "....ccc/...cwwwc/..cwwwwwc/..cwkwkwc/..cwwwwwc/.ccwwwowc/cwcwwwwwcwc/..cwcwcwc/..c.c.c.c",
  cat: "o.......o/oo.....oo/opooooopo/ooooooooo/owkoookwo/oooowoooo/.ootwtoo....o/..ooooo.....o/..oowooo..oo/..owwwoooo/.oowwwoo",
  saucer: "....cccc/...cggggc/..cgkgwkgc/..cggggggc/.aaaaaaaaaa/wwwwwwwwwwww/arayacarayaa/.vvvvvvvvvv/....llll",
  train: "..kk..rrrr/.aaaa.rwwr/..kk..rwwr/.rrrrrrrrr/yrrrrrrrrr/aaaaaaaaaa/.kwk..kwk/.kkk..kkk",
  bowler:
    "...rrrr/...wooo/...okok/...oooo/..bbrbbb/.bbbrbbbb/obbwwwbbbo/.bbbrbbb.kkk/..aaaaa.kaka/..aa.aa..kkk/.ttt.ttt",
  moth: "....k..k/.pp..kk..pp/pwwpvyyvpwwp/pvppvyyvppvp/.pppvyyvppp/..vvvyyvvv/.pwpvyyvpwp/.pppv..vppp/..v......v",
};
function icon(name: string, pointer: boolean) {
  const cells = new Map<string, string>();
  const stamp = (rows: string, offset: number) =>
    rows.split("/").forEach((line, y) =>
      [...line].forEach((p, x) => {
        if (ink[p]) cells.set([x + offset, y + offset].join(","), ink[p]);
      }),
    );
  stamp(art[name], pointer ? 5 : 2);
  if (pointer) stamp("k/kk/kwk/kwwk/kwwwk/kwwwwk/kwwkkkk/kwkwk/kk.kwk/k..kwk/....kk", 1);
  const groups = new Map<string, string>();
  cells.forEach((color, pos) => groups.set(color, (groups.get(color) ?? "") + "M" + pos + "h1v1h-1z"));
  const paths =
    '<path stroke="#161328" d="' +
    [...groups.values()].join("") +
    '"/>' +
    [...groups].map(([color, d]) => '<path fill="' + color + '" d="' + d + '"/>').join("");
  const size = pointer ? 18 : 16;
  return (
    "data:image/svg+xml," +
    encodeURIComponent(
      '<svg xmlns="http://www.w3.org/2000/svg" width="' +
        size * 2 +
        '" height="' +
        size * 2 +
        '" viewBox="0 0 ' +
        size +
        " " +
        size +
        '">' +
        paths +
        "</svg>",
    )
  );
}

type Kind = "wallpaper" | "cursor" | "charm" | "theme";
export interface Treat {
  where: string;
  kind: Kind;
  id: string;
  title: string;
  note: string;
  image: string;
}
type Entry = [where: string, name: string, title: string, note: string];
const walls: Entry[] = [
  [
    "legacy.orbitos.local/community/launchring/videolab",
    "tide",
    "Liquid Chrome",
    "Left the lab machine on all weekend for this. Please give the ring time to load.",
  ],
  [
    "nightsignal.net/home",
    "frequency",
    "Last Song on the Hill",
    "the view from the bus when i miss the bus i meant to take.",
  ],
  ["rainbow.gdn/home", "modem", "Modem in Bloom", "i planted basil. this is what came up :)"],
  [
    "raven.web/home",
    "roost",
    "The Night Shift",
    "i wore out an entire purple cartridge. the library would like a word.",
  ],
  [
    "fanverse.zone/users/deepdelverdot/home",
    "lagoon",
    "Save Point",
    "A dry place for your things. I’ll keep the fire going.",
  ],
  ["win:prismpilot_aya", "prism", "Five on a String", "A clean frame for everyone who found the sixth color."],
  [
    "print:freight-8-1603",
    "trestle",
    "The Night Limited",
    "Made from my Christmas card. Simon added the lights in the windows.",
  ],
  [
    "petplanet.zone/users/bunbrigadebea/home",
    "kingdom",
    "Before the Revolution",
    "An artist’s impression of the capital at its greatest extent.",
  ],
  ["win:subbass_simon", "woofer", "Sunday Service", "sleeve art for the basement mix. lenny picked the green."],
  ["print:breakfast-9-0826", "diner", "One More Coffee", "Same booth. Took me three trips to get the rain right."],
  [
    "rocketbox.toys/home",
    "launch",
    "Escape Velocity",
    "Our test pilot’s view just before the batteries fell out.",
  ],
  ["raven.web/absent", "absent", "After Roll Call", "i tried drawing it somewhere i could get up and walk away."],
];
const pointers: Entry[] = [
  ["snapdragonstring.floral/home", "daisy", "Buttonhole", "One bloom that’ll make it to Monday."],
  ["soundwave.zone/users/countrycass/home", "note", "Eighth Note", "The only note I can hit before breakfast."],
  [
    "petplanet.zone/users/iguanairis/home",
    "gecko",
    "Tiny Cousin",
    "Gomez is an iguana. This fellow would fit on his nose.",
  ],
  ["yesterday.zone/users/railroadlenny/home", "signal", "Stop Signal", "The arrow has right of way."],
  [
    "freshorbit.zone/users/rookierayna/home",
    "heart",
    "Candy Heart",
    "IT WORKS!! Lily tested it on the library computer.",
  ],
  ["yesterday.zone/users/roadhogron/home", "coffee", "Bottomless", "Refills included. Don’t lean into turns."],
  ["win:mossmunch_mel", "shroom", "Bog Cap", "You got Brindlebug home. Take his spare hat!"],
  [
    "xtreme.zone/users/crankcasecole/home",
    "finish",
    "Checkered Flag",
    "My brother had me draw the squares three times.",
  ],
  ["paperbird.home/crafts", "plane", "Paper Dart", "Fold on the dotted line. Aim away from your sister."],
  [
    "gamegrid.zone/users/bitbunkerburt/home",
    "skull",
    "Extra Life",
    "The skull used to be worth a quarter in here.",
  ],
  [
    "win:lagmaster_99",
    "spoon",
    "Gold Spoon",
    "for making it across my ice level. do NOT put it in the dishwasher.",
  ],
  [
    "fanverse.zone/users/mapmousemina/home",
    "compass",
    "True North",
    "Good for maps printed sideways in an annual.",
  ],
  ["junior.freeport.net/~al/window.htm","nightbus","Night Owl","Give the little Six a ride across your desktop. — Al"],
];
const charms: Entry[] = [
  ["junior.freeport.net/~nickel/loop.htm","handset","Night Rate","The change return on this one always sticks. — Nickel"],
  ["print:puppets-6-2106", "frog", "Other Oar", "Mel made him blink. I made him hop."],
  ["hearthside.home/welcome", "duck", "Duckling", "A little company while the kettle comes to a boil."],
  ["rewindharbor.video/home", "ghost", "Tracking Error", "He lives on the last six feet of a rental tape."],
  [
    "petplanet.zone/users/catnapcarla/home",
    "cat",
    "Shift Supervisor",
    "Mr. Boots will be conducting spot checks.",
  ],
  ["index-null.net/home", "saucer", "Night Visitor", "An old pointer experiment. It got away."],
  [
    "legacy.orbitos.local/community/launchring/byteforge",
    "train",
    "Local Service",
    "Mack’s original engine, back on the rails.",
  ],
  ["byteforge.club/rollcall", "bowler", "Little Randy", "This one stays where you put him. — Mack"],
  ["foldedwire.net/home", "moth", "Carbon Moth", "Found between copies two and three."],
];
export const palettes: Record<string, string[]> = {
  cherry: ["#862349", "#d4516a", "#ffc58b", "#f4d7c7"],
  marsh: ["#305735", "#58934e", "#ffe481", "#e2e7c4"],
  glow: ["#372075", "#8e3e9b", "#55f9e9", "#ded3ee"],
  steel: ["#233e62", "#467ba7", "#ffbb54", "#ccd7e3"],
};
const themes: Entry[] = [
  ["cosmiccrust.biz/home", "cherry", "Cherry Soda", "Counter stools, red vinyl and one scoop of vanilla."],
  ["trailnotes.home/index", "marsh", "Switchgrass", "Matched the trail markers with the paint chart."],
  [
    "freshorbit.zone/users/tapedeckkeesha/home",
    "glow",
    "Black Light",
    "The colors of my room with the big light off.",
  ],
  [
    "gamegrid.zone/users/minimarshalrae/home",
    "steel",
    "Tin Soldier",
    "Prussian blue with a little brass on the buttons.",
  ],
];
const make = (kind: Kind, entries: Entry[]) =>
  entries.map(([where, name, title, note], i): Treat => ({
    kind,
    where: where.includes(":") ? where : "web://" + where,
    title,
    note,
    id: kind === "cursor" ? "cursor-" + (26 + i) : "club-" + name,
    image:
      kind === "wallpaper"
        ? new URL(`../assets/images/deskware/${name}.jpg`, import.meta.url).href
        : kind === "theme"
          ? ""
          : icon(name, kind === "cursor"),
  }));
export const treats = [
  ...make("wallpaper", walls),
  ...make("cursor", pointers),
  ...make("charm", charms),
  ...make("theme", themes),
];

const labels = { wallpaper: "wallpaper", cursor: "pointer", charm: "desktop pal", theme: "color theme" };
export const hasTreat = (state: GameState, t: Treat) => !!state.flags[t.id + "_downloaded"];
export function swatch(t: Treat) {
  const colors = palettes[t.id.slice(5)];
  return t.image
    ? `<img src="${t.image}" alt="">`
    : `<i style="background:linear-gradient(120deg,${colors.join(",")})"></i>`;
}
export function offer(where: string, state: GameState) {
  const t = treats.find((item) => item.where === where);
  if (!t) return "";
  const owned = hasTreat(state, t),
    equipped = state.settings[t.kind] === t.id;
  return `<aside class="deskware-offer dw-${t.kind}" data-item="${t.id}">
    <span>${swatch(t)}</span><div><b>${t.title} • ${labels[t.kind]}</b>
    <small>${t.note}</small>
    <button type="button" data-deskware="${t.id}" ${equipped ? "disabled" : ""}>${equipped ? "✓ In use" : owned ? "✓ Downloaded · Use now" : "↓ Download " + labels[t.kind]}</button></div>
    </aside>`;
}
export function deskPal(state: GameState) {
  const t = treats.find(
    (item) => item.kind === "charm" && item.id === state.settings.charm && hasTreat(state, item),
  );
  return t
    ? `<button data-pal class="desk-pal ${t.id}" title="${t.title}" aria-label="Play with ${t.title}">${swatch(t)}</button>`
    : "";
}
export function dressDesktop(root: HTMLElement, state: GameState) {
  const desk = root.querySelector<HTMLElement>(".desktop");
  if (!desk) return;
  const style = desk.style;
  for (const t of treats) {
    if (state.settings[t.kind] !== t.id || !hasTreat(state, t)) continue;
    if (t.kind === "wallpaper") {
      style.background = 'center / cover no-repeat url("' + t.image + '")';
      desk.classList.toggle("compact-launcher", state.settings.compact !== false);
    }
    if (t.kind === "cursor") {
      desk.classList.add("member-pointer");
      style.setProperty("--club-pointer", 'url("' + t.image + '") 2 2, auto');
    }
    if (t.kind === "theme") {
      const [glass, edge, accent, face] = palettes[t.id.slice(5)];
      style.setProperty("--appliance-face", face);
      style.setProperty("--appliance-accent", accent);
      style.setProperty("--appliance-glass", glass);
      style.setProperty("--club-edge", edge);
    }
  }
  if (desk.querySelector(".desktop-helper")) desk.classList.add("has-helper");
  if (state.settings.compact === true) desk.classList.add("compact-launcher");
  desk.querySelector<HTMLElement>("[data-pal]")?.addEventListener("click", (e) => {
    const pal = e.currentTarget as HTMLElement;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    pal.animate(
      [
        { transform: "translateY(0)" },
        { transform: "translateY(-52px) rotate(12deg)" },
        { transform: "translateY(0) rotate(-7deg)" },
        { transform: "translateY(-13px)" },
        { transform: "translateY(0)" },
      ],
      { duration: 620 },
    );
  });
}
