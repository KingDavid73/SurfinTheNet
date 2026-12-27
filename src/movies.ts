/// <reference types="vite/client" />
// Orbit members' home-made movies. No network, plugin, or quest state.
import skin from "./movies.css?inline";

type Reel = {
  title: string;
  byline: string;
  ink: string;
  paper: string;
  icon: string;
  frame: Frame;
  anchor?: string;
};
type Frame = (keys: number[]) => string;
const pages: Record<string, Reel> = {};
function reel(
  owner: string,
  title: string,
  byline: string,
  colors: string,
  icon: string,
  frame: Frame,
  anchor?: string,
) {
  const [ink, paper] = colors.split(" ");
  pages[owner] = { title, byline, ink, paper, icon, frame, anchor };
}
const seq = (n: number, fn: (i: number) => string) => Array.from({ length: n }, (_, i) => fn(i)).join("");
const count = (keys: number[], key: number) => keys.filter((x) => x === key).length;
const key = (i: number, label: string, active = false, tip = "") =>
  `<button data-k="${i}" class="${active ? "lit" : ""}" ${tip ? 'aria-label="' + tip + '" title="' + tip + '"' : ""}>${label}</button>`;
const row = (labels: string[]) => labels.map((label, i) => key(i, label)).join("");
const grid = (n: number, contents: string) => `<div class="grid" style="--cols:${n}">${contents}</div>`;
const result = (message: string, won = false) => `<output ${won ? "data-won" : ""}>${message}</output>`;
const scene = (picture: string) => `<svg viewBox="0 0 320 94" aria-hidden="true">${picture}</svg>`;
// Tiny hand-drawn sprites on the stage instead of system emoji.
const sprites: Record<string, string[]> = {
  mushroom: [
    "...rrr...",
    "..wrrwr..",
    ".rwwrrrr.",
    "rrrwrrwwr",
    "kkkkkkkkk",
    "...yyw...",
    "...yyw...",
    "..yyyyw..",
  ],
  barrel: [
    "..kkkkk..",
    ".kuyyyuk.",
    "kuyuuuuyk",
    "kyukkkuuk",
    "kyukykuyk",
    "kyukkkuuk",
    "kuyuuuuyk",
    ".kuyyyuk.",
    "..kkkkk..",
  ],
  bike: [
    "....yy...",
    "....yy..w",
    "...rrr.w.",
    "..wr.bw..",
    "ww.wb.ww.",
    "..b..w...",
    "kkkwwwkkk",
    "kwk...kwk",
    "kkk...kkk",
  ],
  flag: ["..wrrrrr.", "..wrrrr..", "..wrrrrr.", "..w......", "..w......", "..w......", ".www....."],
  spoon: ["......ww.", ".....wbbw", ".....wbbw", "....b.ww.", "...b.....", "..b......", ".b.......", "b........"],
  moon: ["..yyy....", ".yyy.....", "yyy......", "yyy......", "yyy.....y", ".yyy...yy", "..yyyyyy.", "...yyyy.."],
  disc: ["..wwwww..", ".wrrrrrw.", "rrrrrrrrr", ".kkkkkkk."],
  dog: ["......uu.", ".....uyu.", ".....uyyk", "u....uy..", ".uuuuuy..", ".uyyyyy..", ".u...yu..", ".uu..yuu."],
  boat: ["....w....", "...wwr...", "..wwwrr..", ".wwwwrrr.", "....w....", "uuuuuuuuu", ".rrrrrrr."],
};
function sprite(id: string, x: number, y: number, scale = 3) {
  const palette: Record<string, string> = {
    y: "#ffcf53",
    r: "#e73b49",
    w: "#fffcde",
    k: "#160e24",
    u: "#b7652a",
    b: "#54beff",
  };
  return (
    `<g shape-rendering="crispEdges" transform="translate(${x} ${y}) scale(${scale}) translate(-4.5 -8)">` +
    sprites[id]
      .map((line, r) =>
        [...line]
          .map((p, c) => (p === "." ? "" : `<rect x="${c}" y="${r}" width="1" height="1" fill="${palette[p]}"/>`))
          .join(""),
      )
      .join("") +
    "</g>"
  );
}
const sky = `<path d="M0 72L55 30 87 59 151 16 230 65 284 33 320 57V94H0" fill="currentColor" opacity=".24"/><circle cx="245" cy="23" r="15" fill="#ffe996"/>`;
const words = (s: string, x = 160, y = 58, size = 23) =>
  `<text x="${x}" y="${y}" text-anchor="middle" fill="currentColor" font-size="${size}" font-family="monospace" font-weight="bold">${s}</text>`;
const win = (s: string) => result("★ " + s, true);
const dark = "#99ffce #071e22",
  star = "#ffe690 #28174b",
  candy = "#781657 #ffdfed",
  coal = "#ffe157 #201619";

// Each control changes a layer of the reflected badge.
reel(
  "prismpilot_aya",
  "MAKE A SIXTH KNIGHT",
  "my first transformation movie!! • 31k",
  "#caffff #341060",
  "✧",
  (k) => {
    const gem = count(k, 0) % 5,
      points = 4 + (count(k, 1) % 5),
      shape = count(k, 2) % 3;
    const color = ["#ff6195", "#54caff", "#ffe33b", "#5eff9b", "#b388ff"][gem];
    const name =
      ["Rose", "Azure", "Citrine", "Viridian", "Violet"][gem] + " " + ["Comet", "Mirror", "Crown"][shape];
    const x = 160,
      y = 47;
    return (
      "Mix a color, crest and wings. Try Violet with six rays and a mirror." +
      scene(
        seq(26, (i) => words("✧", (i * 113) % 320, (i * 73) % 94, 9 + (i % 10))) +
          '<g fill="' +
          color +
          '" stroke="white" stroke-width="2">' +
          [-1, 1]
            .map(
              (d) =>
                `<g transform="translate(160 47) scale(${d} 1)"><path d="${["M19 0L111 -34 69 0 78 7 35 14Z", "M18 0Q135 -65 80 -4Q120 28 18 9Z", "M16 0L85 -31 75 -8 113 -14 74 14 16 11Z"][shape]}"/></g>`,
            )
            .join("") +
          seq(
            points,
            (i) => `<path transform="rotate(${(360 * i) / points} ${x} ${y})" d="M151 38L160 3 169 38Z"/>`,
          ) +
          '<path d="M160 18L182 47 160 76 138 47Z" fill="#fff"/><path d="M160 27L175 47 160 67Z"/></g>',
      ) +
      row(["Color", "Rays " + points, "Wings"]) +
      (gem === 4 && points === 6 && shape === 1
        ? win("Clear Knight! Pause the tape here for my tracing.")
        : result(name + " • " + points + " rays"))
    );
  },
  ".prism5-page > .prism-flight",
);

reel(
  "blipzo_believer_88",
  "SERVICE LIFT • STORE 00",
  "Trent’s illegal mall simulator v.03",
  "#ccff29 #221862",
  "↕",
  (k) => {
    const floors = ["Photo counter", "Food court", "Fountain", "Loading dock", "Roof"];
    const path = [3, 2, 0, 1],
      ok = k.every((v, i) => v === path[i]);
    const gone = ok && k.length === 4;
    return (
      "Mom’s closing route. Unload the film, toss a coin, develop the film, buy fries." +
      scene(
        '<rect x="82" y="5" width="156" height="84" fill="#07070d"/>' +
          words(gone ? "00" : String((k.at(-1) ?? 4) + 1).padStart(2, "0"), 160, 64, 50) +
          '<path d="M55 23L40 43H70ZM55 71L40 51H70ZM265 23L250 43H280ZM265 71L250 51H280Z" fill="currentColor"/>',
      ) +
      (gone
        ? win("STORE 00 • It’s just Mom in the break room. She’s saved you the curly ones.")
        : grid(2, row(floors.slice(0, 4))) +
          result(
            ok
              ? "Stops punched " + k.length + "/4"
              : "Security caught you at " + floors[k.at(-1)!] + ". Back up a stop.",
          ))
    );
  },
  ".blipzo-intro",
);

reel(
  "tapeattic_tess",
  "PLEASE REWIND • DRAWER 8",
  "my missing ending, drawn from Dad’s description",
  star,
  "◀◀",
  (k) => {
    const t = k.reduce((v, i) => Math.max(0, Math.min(12, v + [-3, -1, 1, 3][i])), 12);
    return (
      "Back the tape up until the last drop is inside. Dad swears there’s one frame with a face." +
      scene(
        sky +
          seq(
            22,
            (i) =>
              `<ellipse cx="${160 + ((((i * 41) % 220) - 110) * t) / 12}" cy="${72 - (((i * 23) % 68) * t) / 12}" rx="2" ry="4" fill="#70dbff"/>`,
          ) +
          '<rect x="116" y="63" width="88" height="29" fill="#874932" stroke="#ffffbd"/>' +
          words(t === 1 ? "•‿•" : "— 8 —", 160, 84, 19) +
          words("SP   00:" + String(t).padStart(2, "0"), 61, 17, 12),
      ) +
      row(["◀◀ 3", "◀ 1", "1 ▶", "3 ▶▶"]) +
      (t === 1
        ? win("He drew it on the label of every blank tape that year.")
        : result(t === 0 ? "Too far. Advance one frame." : "TRACKING • " + t + " frames from the cut"))
    );
  },
  ".star-welcome",
);

// A path is walked by selecting neighbouring cells. Backtracking is always possible.
function walk(width: number, map: string, story: string, icons: Record<string, string>, ending: string): Frame {
  return (k) => {
    let at = map.indexOf("@"),
      taken = new Set<number>(),
      hint = story;
    const total = map.split("*").length - 1;
    for (const n of k) {
      if (Math.abs((n % width) - (at % width)) + Math.abs(Math.floor(n / width) - Math.floor(at / width)) !== 1) {
        hint = "Choose a square next to you, across or down.";
        continue;
      }
      if (map[n] === "#") {
        hint = "Blocked. Try the long way around.";
        continue;
      }
      if (map[n] === "!" && taken.size < total) {
        hint = "Still missing " + (total - taken.size) + ".";
        continue;
      }
      at = n;
      hint = story;
      if (map[n] === "*") taken.add(n);
    }
    return (
      grid(
        width,
        seq(map.length, (i) =>
          key(i, i === at ? icons["@"] : taken.has(i) ? "·" : (icons[map[i]] ?? "·"), i === at),
        ),
      ) + (map[at] === "!" ? win(ending) : result(hint + " " + taken.size + "/" + total))
    );
  };
}
reel(
  "bunbrigade_bea",
  "BOROUGH PLANNING DEPT.",
  "Maple’s permit has expired",
  "#43311c #ffe6b5",
  "♧",
  walk(
    6,
    "@.#.*." + ".*#.#." + "#...#!" + "..#.*.",
    "Walk the bunny to every leaf, then home.",
    { "@": "🐇", "#": "▥", "*": "☘", "!": "⌂" },
    "Permit granted. Maple immediately eats it.",
  ),
);
reel(
  "mapmouse_mina",
  "ORRA • the ferry that isn’t there",
  "little walking map for the annual",
  "#183849 #ffefbf",
  "⚑",
  walk(
    7,
    "@..#..*" + "##...##" + "*..#..!" + "..##*#." + ".......",
    "Pick up the three missing blue squares. Reach the ferry.",
    { "@": "♟", "#": "▲", "*": "■", "!": "⚓" },
    "The ferryman folds your map into a boat. It floats.",
  ),
  ".atlas-intro",
);
reel(
  "deepdelver_dot",
  "THE SINGING VEIN",
  "an ear training program for miners",
  dark,
  "♦",
  (k) => {
    const notes = [1, 3, 0, 2, 1],
      n = k.findIndex((v, i) => v !== notes[i]);
    return (
      "Trace the chimes in order. The guide scratches the pitches above the mine." +
      scene(
        seq(
          5,
          (i) =>
            words(["▂", "▄", "▆", "█"][notes[i]], 50 + i * 55, 50, 34) +
            words(i < k.length ? (n === i ? "×" : "◆") : "·", 50 + i * 55, 85, 19),
        ),
      ) +
      (n >= 0
        ? result("A false echo on chime " + (n + 1) + ". Undo it.")
        : k.length === 5
          ? win("The floor opens. A very small miner asks you to take requests.")
          : row(["▂ LOW", "▄", "▆", "█ HIGH"]))
    );
  },
  ".gemwell-mouth",
);
reel(
  "mossmunch_mel",
  "BRINDLEBUG’S BARREL",
  "how I thought episode four started",
  "#44330b #d8f18b",
  "☂",
  (k) => {
    const x = k.reduce((x, i) => (x + [2, -3][i] + 11) % 11, 0);
    return (
      "Roll two right or three left. The bog wraps around. Reach the mushroom in four rolls." +
      scene(
        sky +
          sprite("mushroom", 212, 44) +
          seq(11, (i) => (i === x ? sprite("barrel", 16 + 28 * i, 81) : words("╵", 16 + 28 * i, 80, 16))),
      ) +
      (x === 7
        ? win("He lives here. The barrel was a moving van.")
        : k.length === 4
          ? result("Out of bog. Try a run with more left turns.")
          : row(["+2 →", "← −3"]) + result(4 - k.length + " rolls left"))
    );
  },
  ".moss-welcome",
);

// The sound bank drives both the step sequencer and Rico's recordable beat pads.
const sounds = ["Kick", "Rail", "Spoon", "Bell"];
// The two Lenny prints give different parts of his Sunday service.
const sunday = [0, 4, 10, 14, 17, 19, 21, 23, 24, 28];
const preset = [0, 4, 10, 14, 16, 19, 23, 28];
const enabled = (k: number[], i: number) => (count(k, i) + Number(preset.includes(i))) % 2 === 1;
reel(
  "subbass_simon",
  "S1MON • FREIGHT TRAX 0.8",
  "click a lamp, build a loop. headphones!!",
  "#5bffce #111333",
  "▥",
  (k) =>
    '<div class="bank"><b>STEP</b>' +
    seq(8, (i) => "<span>" + (i + 1) + "</span>") +
    "</div>" +
    sounds
      .map(
        (name, r) =>
          `<div class="bank"><b>${name}</b>${seq(8, (c) => key(r * 8 + c, enabled(k, r * 8 + c) ? "■" : "·", enabled(k, r * 8 + c), name + " beat " + (c + 1)))}</div>`,
      )
      .join("") +
    "<button data-play>▶ Run loop</button>" +
    (Array.from({ length: 32 }, (_, i) => enabled(k, i) === sunday.includes(i)).every(Boolean)
      ? win(
          "SUNDAY SERVICE • Lenny’s dad used to tap this on the dashboard at every red light. Now he does it too.",
        )
      : result("Make a loop or try Lenny’s Sunday service. Look on the backs of his railway photos.")),
);
reel(
  "rhymetape_rico",
  "FRIDGE BEATS",
  "one take only • hit the pads",
  coal,
  "♫",
  (k) =>
    grid(4, row(["THUD", "CLICK", "TIN", "DING"])) +
    scene(seq(16, (i) => words(k[i] == null ? "·" : ["▇", "╳", "╹", "◊"][k[i]], 16 + i * 19, 60, 17))) +
    (k.length ? "<button data-play>▶ Dub it</button>" : "") +
    result(k.length + "/16 • " + (k.length < 16 ? "Make a bar." : "Tape full. Play or rewind.")),
);
reel("railroad_lenny", "SWITCHMAN’S EXAM", "basement division • one car per siding", coal, "🚂", (k) => {
  const cars = ["ICE", "MAIL", "MILK", "COAL"],
    ends = ["Depot", "Dairy", "Pond", "Mine"];
  const done = k.length === 4;
  const wrong = k.findIndex((v, i) => v !== [2, 0, 1, 3][i]);
  return (
    "Send each car to its source before the next one arrives. Letters come from the depot." +
    scene(
      sky +
        seq(
          4,
          (i) =>
            `<rect x="${5 + i * 79}" y="32" width="72" height="38" fill="${i === k.length ? "#93361a" : "#25201d"}" stroke="currentColor"/>` +
            words(cars[i], 41 + i * 79, 56, 15) +
            words("●  ●", 41 + i * 79, 79, 14),
        ),
    ) +
    (wrong >= 0
      ? result(cars[wrong] + " at the " + ends[k[wrong]] + "? Back that car up.")
      : done
        ? win("You may operate the Christmas train. No snacks on the flatcars.")
        : grid(4, row(ends)) + result("Next car • " + cars[k.length]))
  );
});
reel("country_cass", "PUT MY VERSE BACK", "the waitress shuffled the napkins", "#ffe3ae #63273b", "♬", (k) => {
  const lines = [
    "At the bridge I shut the throttle",
    "From the diner I called home",
    "Started out before the sparrows",
    "By the orchard I was gone",
  ];
  const order = [2, 3, 0, 1],
    miss = k.findIndex((v, i) => v !== order[i]);
  return (
    "Sunrise → trees → water → phone. Pick my lines in order." +
    '<div class="paper">' +
    k.map((i) => lines[i]).join("<br>") +
    "</div>" +
    grid(
      1,
      seq(4, (i) => (k.includes(i) ? "" : key(i, lines[i]))),
    ) +
    (k.length < 4
      ? result("Verse • " + k.length + " of 4")
      : miss < 0
        ? win("Dad left the gate wide open / I left the engine on.")
        : result("The trip goes wrong on line " + (miss + 1) + ". Try Ron’s map."))
  );
});
reel("road_hog_ron", "FULL TANK / EMPTY STOMACH", "Blue Bird or bust!", coal, "⚡", (k) => {
  const places = ["Orchard", "Bridge", "Blue Bird"],
    route = [0, 1, 2],
    wrong = k.findIndex((v, i) => v !== route[i]);
  return (
    "Ride past the apple trees before the river. No breakfast till the far bank." +
    scene(
      sky + '<path d="M0 79H320" stroke="white" stroke-dasharray="9 6"/>' + words("🏍", 25 + k.length * 83, 72, 39),
    ) +
    (wrong >= 0
      ? result("Wrong turn. That’s the gravel pit. Back up.")
      : k.length === 3
        ? win("One coffee, two sugars. Cass wrote the rest down.")
        : row(places))
  );
});

// Click to stamp pixel art. Rayna's version has a two-frame flip book.
function paint(colors: string[], starter: string, flip = false): Frame {
  return (k) => {
    const cells = [starter.split("").map(Number), starter.split("").map(Number)];
    let brush = 2,
      frame = 0;
    for (const i of k) {
      if (i === 80) frame = 1 - frame;
      else if (i >= 64) brush = i - 64;
      else cells[frame][i] = cells[frame][i] === brush ? 0 : brush;
    }
    const pixels = (f: number) =>
      cells[f]
        .map((c, i) => `<rect x="${i % 8}" y="${Math.floor(i / 8)}" width="1" height="1" fill="${colors[c]}"/>`)
        .join("");
    return (
      '<div class="art"><div class="pixels">' +
      seq(
        64,
        (i) =>
          `<button data-k="${i}" style="background:${colors[cells[frame][i]]}" aria-label="pixel ${(i % 8) + 1},${1 + Math.floor(i / 8)}"></button>`,
      ) +
      "</div><div>" +
      colors
        .map((c, i) =>
          key(
            64 + i,
            `<b style="background:${c};padding:0 4px">${brush === i ? "✚" : "　"}</b>`,
            brush === i,
            "Ink " + i,
          ),
        )
        .join("") +
      '<br><svg viewBox="0 0 8 8" shape-rendering="crispEdges">' +
      pixels(0) +
      (flip ? '<g class="flip">' + pixels(1) + "</g>" : "") +
      "</svg>" +
      (flip ? key(80, "Edit " + (frame ? "A" : "B")) : "") +
      "</div></div>" +
      result(
        flip
          ? "Drawing " + (frame ? "B" : "A") + " • flip a pixel. Preview alternates A/B."
          : "Pick an ink. Click a filled square again to erase.",
      )
    );
  };
}
reel(
  "rookie_rayna",
  "MY FIRST GIF MAKER!!!",
  "two whole frames!!",
  candy,
  "♥",
  paint(
    ["#fff", "#f5a", "#e13", "#6143cb"],
    "0000000001100110122112211222222101222210001221000001100000000000",
    true,
  ),
);
reel(
  "modkit_maddy",
  "8×8 TILE SHOP",
  "make a dungeon tile • 4 colors only",
  dark,
  "▦",
  paint(
    ["#132035", "#597571", "#9fc676", "#ffcc7b"],
    "1110111022202220000000001011101120222022000000001110111022202220",
  ),
);
reel(
  "juniper_gdn",
  "a tiny quilt for modem",
  "pick some thread and stay a while",
  candy,
  "❀",
  paint(
    ["#ffefcc", "#ec7b32", "#477e4b", "#793137"],
    "1000000111000011111111111311113111111111111331110111111000111100",
  ),
);
reel(
  "safetypin_sid",
  "XEROX MY PATCH",
  "the only ink left is black",
  "#fff #161616",
  "✖",
  paint(["#ffe", "#171619", "#d02529"], "0000000001111110111111111101101111111111010110100101101000000000"),
);

// Aiming games use a reversible power curve. Distances are visible without sound.
function stunt(rider: string, goal: string, dist: number[], name: string, success: string): Frame {
  return (k) => {
    let power = 4,
      target = 0,
      last = -1;
    for (const v of k) {
      if (v === 2) {
        last = power;
        if (power === dist[target]) {
          target++;
          last = -1;
        }
      } else {
        power = Math.min(9, Math.max(1, power + (v ? 1 : -1)));
      }
    }
    const done = target === dist.length;
    const jumping = k.at(-1) === 2;
    const distance = done ? power : dist[target];
    const path = jumping
      ? `<animateMotion dur=".65s" fill="freeze" path="M26 68 Q${26 + power * 14.5} -47 ${26 + power * 29} 68"/>`
      : "";
    return (
      "Each notch clears one gap. Land on " +
      name +
      "." +
      scene(
        sky +
          seq(10, (i) => words("│", 26 + 29 * i, 89, 12)) +
          sprite(goal, 26 + distance * 29, 81) +
          "<g>" +
          path +
          sprite(rider, jumping ? 0 : 26, jumping ? 0 : 68) +
          "</g>",
      ) +
      (done
        ? win(success)
        : row(["−", "+", "Launch!"]) +
          result(
            "Power " +
              power +
              " / 9 • " +
              (target + 1) +
              " of " +
              dist.length +
              (last < 0
                ? jumping
                  ? " • hit! adjust for next"
                  : ""
                : last < dist[target]
                  ? " • short!"
                  : " • too far!"),
          ))
    );
  };
}
reel(
  "crankcase_cole",
  "RUST CREEK JUMP SCHOOL",
  "my mom prefers this version",
  coal,
  "➜",
  stunt("bike", "flag", [3, 7, 5], "the flag", "Clean landing! The neighbors may have their bins back."),
);
reel(
  "fetchquest_ray",
  "COMET CATCH",
  "way easier than teaching him DROP",
  "#173174 #91e5ff",
  "★",
  stunt("disc", "dog", [5, 2, 8], "Comet", "New best friend! He brings you somebody’s toast."),
);
reel(
  "major_munch",
  "LUNAR SPOON CANNON",
  "part of an unbalanced breakfast",
  star,
  "☾",
  stunt("spoon", "moon", [6, 9, 3], "the moon", "The moon is full. Please stop feeding it."),
);

// Three different late night stations on a homebrew dial.
reel("mira_917", "KITCHEN RADIO", "the stations i get leaning out the window", dark, "◉", (k) => {
  const tick = k.reduce((v, i) => (v + [30, 1, 5][i]) % 31, 0);
  const stations: Record<number, string> = {
    3: "90.3 • the college lost and found. one left shoe. one right skate.",
    17: "91.7 • that’s me reading out the bus timetable because the record stuck.",
    26: "92.6 • sounds of a man trying to teach a bird to say good night.",
  };
  return (
    scene(
      seq(31, (i) => `<path stroke="currentColor" d="M${10 + i * 10} 40v${i % 5 ? 10 : 20}"/>`) +
        words(((900 + tick) / 10).toFixed(1) + " FM", 160, 30, 22) +
        `<path stroke="#ff5555" stroke-width="4" d="M${10 + tick * 10} 34v35"/>`,
    ) +
    row(["− .1", "+.1", "+.5"]) +
    result(
      stations[tick] ??
        "Static • " + Math.max(0, 5 - Math.min(...[3, 17, 26].map((i) => Math.abs(i - tick)))) + "/5 on the meter",
    )
  );
});
reel("darkraven_xx", "DO NOT WAKE MY PC", "screen saver i made in study hall", "#d4a2ff #140d23", "☠", (k) => {
  const n = count(k, 0),
    skull = count(k, 1) % 2;
  return (
    scene(
      '<rect width="320" height="94" fill="black"/>' +
        seq(
          Math.min(32, 6 + n * 3),
          (i) =>
            `<g><animateTransform attributeName="transform" type="translate" values="0 0;${(i % 2 ? 1 : -1) * 28} 36;0 0" dur="${1 + (i % 5)}s" repeatCount="indefinite"/>${words(skull ? "☠" : "🧀", 22 + ((i * 43) % 271), 15 + ((i * 17) % 43), 10 + (i % 3) * 6)}</g>`,
        ),
    ) +
    row(["More", "Goth mode"]) +
    result(n >= 5 ? "my mother says it looked better with one." : "i call it flying grilled cheese.")
  );
});
reel("toni_pizza", "PIZZA FACE 2000", "no phone orders for these please", coal, "◉", (k) => {
  const toppings = ["Pepperoni", "Olive", "Pepper", "Onion"],
    ink = ["#b92811", "#312023", "#258440", "#f9edff"];
  return (
    scene(
      '<ellipse cx="160" cy="47" rx="92" ry="40" fill="#ffd875" stroke="#bc6326" stroke-width="9"/>' +
        k
          .map(
            (v, i) =>
              `<circle cx="${160 + Math.cos(i * 2.4) * (60 - (i % 3) * 19)}" cy="${47 + Math.sin(i * 2.4) * (28 - (i % 3) * 8)}" r="6" fill="${ink[v]}" stroke="#fff8"/>`,
          )
          .join(""),
    ) +
    (k.length === 12
      ? win(
          "Toni calls this one The " +
            ["Red Giant", "Black Hole", "Green Planet", "Fifth Ring"][k[0]] +
            ". Please use both hands.",
        )
      : row(toppings) + result(k.length + "/12 • place toppings. I’ll name your pie."))
  );
});
reel("chip_bytebarn", "SALESMAN TRAINER ’99", "sell me a PC for less than $800", dark, "▣", (k) => {
  const parts = ["Tower", "CRT", "Keyboard", "Gold mouse", "Speakers", "Modem"],
    prices = [499, 199, 25, 99, 49, 69];
  const has = (i: number) => count(k, i) % 2 === 1;
  const cost = prices.reduce((s, p, i) => s + (has(i) ? p : 0), 0);
  return (
    "I need to type, see the screen and dial out. I have absolutely nothing at home." +
    grid(
      2,
      seq(6, (i) => key(i, parts[i] + " $" + prices[i], has(i))),
    ) +
    (cost < 800 && [0, 1, 2, 5].every(has)
      ? win("$" + cost + " • Sold! What do you mean it won’t fit on the bus?")
      : result(
          "$" +
            cost +
            " • " +
            (cost >= 800 ? "Over budget! Click an item to put it back." : "What else do I need?"),
        ))
  );
});
reel(
  "quarter_queen",
  "METEOR TAXI • CAB TEST",
  "one fare • no continues",
  star,
  "✪",
  walk(
    6,
    "@#*..." + ".#.#.*" + "...#.#" + "*#..#!" + ".##...",
    "Pick up three fares and head to the airport.",
    { "@": "🚕", "*": "★", "#": "☄", "!": "✈" },
    "You kept all three customers. They kept your pen.",
  ),
);
reel(
  "lagmaster_99",
  "LAGWAVE • FLOOR TEST",
  "the ice level. dont report bugs i know.",
  "#ff9247 #17152b",
  "▸",
  (k) => {
    const level = ["#####", "#@..#", "#.#.#", "#..*#", "##.##"];
    let x = 1,
      y = 1,
      turns = 0;
    for (const i of k) {
      const dx = [-1, 0, 1, 0][i],
        dy = [0, -1, 0, 1][i];
      if (level[y + dy]?.[x + dx] === "#") continue;
      turns++;
      while (level[y + dy]?.[x + dx] && level[y + dy][x + dx] !== "#") {
        x += dx;
        y += dy;
      }
    }
    return (
      "Slide till you hit a wall. Stop on the star." +
      '<div class="ice">' +
      level
        .map((line, r) =>
          seq(5, (c) => (x === c && y === r ? "●" : line[c] === "#" ? "▓" : line[c] === "*" ? "★" : "·")),
        )
        .join("<br>") +
      "</div>" +
      (x === 3 && y === 3 ? win(turns + " slides. val did it in two.") : row(["◄", "▲", "►", "▼"]))
    );
  },
);
function pairs(set: string[], end: string): Frame {
  return (k) => {
    const deck = [0, 2, 3, 1, 2, 1, 0, 3],
      done = new Set<number>();
    let a = -1,
      b = -1;
    for (const i of k) {
      if (done.has(i)) continue;
      if (b !== -1) {
        a = -1;
        b = -1;
      }
      if (a < 0) a = i;
      else if (i !== a) {
        b = i;
        if (deck[a] === deck[b]) {
          done.add(a);
          done.add(b);
        }
      }
    }
    return (
      "Turn two over. Find all four pairs." +
      grid(
        4,
        seq(8, (i) =>
          key(i, done.has(i) || a === i || b === i ? set[deck[i]] : "?", done.has(i), "Card " + (i + 1)),
        ),
      ) +
      (done.size === 8
        ? win(end)
        : result(done.size / 2 + " pairs • " + (b >= 0 && !done.has(b) ? "Look again." : "Keep going.")))
    );
  };
}
reel(
  "catnap_carla",
  "MR. BOOTS’ FILING CABINET",
  "he has a system",
  candy,
  "♛",
  pairs(["🧦", "🐟", "📦", "🐾"], "The sock drawer is now a bed."),
);
reel(
  "rewind_riley",
  "RETURN BIN",
  "match up the double features",
  star,
  "▤",
  pairs(["🛸", "⚾", "🐲", "💋"], "One late fee forgiven in spirit."),
);
reel(
  "grandma_dot",
  "Find my good china",
  "Kevin put this in for me.",
  "#422868 #f7efff",
  "❀",
  pairs(["🌼", "🌸", "🌷", "🌹"], "All here! Put the kettle on."),
);
reel("iguana_iris", "GOMEZ’S OPINION", "submit something for review", "#c5fb88 #24203c", "☀", (k) => {
  const mood = k.at(-1) ?? -1;
  return (
    scene(
      '<path fill="#82b45c" stroke="#35422b" stroke-width="3" d="M40 76L77 49 70 26 92 38 99 12 114 33 134 5 142 30Q217 0 266 59Q228 93 40 76"/>' +
        '<circle cx="190" cy="43" r="15" fill="#ffd968"/><circle cx="' +
        (185 + mood * 4) +
        '" cy="43" r="8" fill="black"/>' +
        (mood === 2 ? '<rect x="170" y="27" width="40" height="18" fill="#82b45c"/>' : "") +
        '<path d="M194 66Q215 ' +
        (64 + mood * 6) +
        ' 263 59" stroke="#172115" fill="none" stroke-width="3"/>',
    ) +
    row(["My haircut", "The sun", "My poetry"]) +
    result(
      [
        "Awaiting your petition.",
        "He has seen better crests.",
        "He takes full credit.",
        "He would like to hear less.",
      ][mood + 1],
    )
  );
});
reel("velvet_mage", "THE LAST BRIDGE", "a story small enough for my signature", star, "☽", (k) => {
  const scenes = [
    ["The ferryman wants one memory. What will you give him?", "My first spell", "The way home"],
    ["He tests your spell. A tiny light settles on his cuff.", "Cross", "Ask him to keep it"],
    ["He forgets which bank is which. The boat turns in circles.", "Take an oar", "Let it drift"],
  ];
  const end = [
    "Your old room is dark. You knock. A light comes on.",
    "All winter, travelers can see the crossing.",
    "By spring you know this river well enough to take his place.",
    "On the third night you pass your own kitchen window. Someone has left a plate.",
  ];
  const [s, a, b] = scenes[k.length === 1 ? k[0] + 1 : 0];
  return (
    scene(sky + words("≋≋≋≋≋≋≋≋≋≋≋≋≋≋≋≋≋", 160, 86) + sprite("boat", 62 + 76 * k.length, 75, 4)) +
    (k.length === 2 ? win(end[k[0] * 2 + k[1]]) : result(s) + row([a, b]))
  );
});

function switches(goal: string, icons: string[], initial: number[], end: string): Frame {
  return (k) => {
    const lit = Array<boolean>(9).fill(false);
    for (const p of [...initial, ...k]) {
      for (let i = 0; i < 9; i++)
        if (Math.abs((p % 3) - (i % 3)) + Math.abs(Math.floor(p / 3) - Math.floor(i / 3)) <= 1) lit[i] = !lit[i];
    }
    return (
      goal +
      " Each click flips the cross around it, including the middle." +
      grid(
        3,
        seq(9, (i) => key(i, icons[Number(lit[i])], lit[i])),
      ) +
      (lit.some(Boolean) ? result(lit.filter(Boolean).length + " left • " + k.length + " moves") : win(end))
    );
  };
}
reel(
  "player_four",
  "LAST ONE OUT",
  "four players. one light bill.",
  star,
  "☀",
  switches("Kill the lights.", ["·", "☀"], [0, 5, 7], "Somebody left the console on."),
);
reel(
  "gurgle_gus",
  "LEAKY LARRY",
  "our plumbing simulator",
  dark,
  "⚒",
  switches("Close all the leaks.", ["×", "💧"], [1, 3, 5, 7], "Fixed. Now who’s going to tell the fish?"),
);
reel(
  "faxmoth_13",
  "CARBON JAM",
  "an exercise in triplicate",
  "#302140 #efd4fb",
  "▤",
  switches("Clear the stray ink.", ["□", "■"], [2, 4, 6], "Clean copy. The original is still in the machine."),
);
reel(
  "linklily_99",
  "make a blinkie with me",
  "i learned this from rayna",
  candy,
  "✎",
  paint(
    ["#fff", "#cef", "#70379a", "#48a"],
    "0110011012211221101111010103301000100100000110000000000000000000",
    true,
  ),
);
reel(
  "bubble_babs",
  "LOST & FOUND",
  "claim a pair before Friday",
  "#123967 #b5eaff",
  "♨",
  pairs(["🧤", "🧦", "👖", "🩳"], "And that makes room for a new load."),
);
reel(
  "petal_pat",
  "Bouquet by numbers",
  "an arrangement for a very small vase",
  "#347044 #ffe4ee",
  "✿",
  (k) =>
    scene(
      '<path fill="#659aa9" d="M136 61H184L178 93H142Z"/>' +
        k
          .map(
            (v, i) =>
              `<path d="M160 72L${70 + i * 30} ${24 + (i % 2) * 15}" stroke="green" stroke-width="3"/>` +
              words(["🌻", "🌷", "🌼", "🌹"][v], 70 + i * 30, 33 + (i % 2) * 15, 28),
          )
          .join(""),
    ) +
    (k.length === 7
      ? win("Seven stems. My mother always says odd numbers look more alive.")
      : row(["Sun", "Tulip", "Daisy", "Rose"]) + result("Pick seven flowers for the sill.")),
);
reel("inkmoth_ian", "ONE SHEET ZINE", "misregister the cover yourself", coal, "✂", (k) => {
  const lines = ["LOST", "LOCAL", "BORROWED", "FERAL", "SECONDHAND"],
    nouns = ["NOISE", "HAIRCUTS", "PARKING", "BASS", "FEELINGS"];
  return (
    scene(
      `<g transform="rotate(${((count(k, 2) % 5) - 2) * 3} 160 47)"><rect x="28" y="8" width="256" height="78" fill="#f08"/><rect x="40" y="14" width="256" height="72" fill="#ff9f00" style="mix-blend-mode:screen"/><g color="#120b18">${words(lines[count(k, 0) % 5], 160, 41, 25) + words(nouns[count(k, 1) % 5], 160, 74, 30)}</g></g>`,
    ) +
    row(["Top line", "Bottom", "Tape crooked"]) +
    result("Edition of one. Fourteen cents if you bring your own tape.")
  );
});
function reflex(prompt: string, sprite: string, verb: string, end: string): Frame {
  return (k) => {
    const hits = count(k, 1);
    return (
      prompt +
      '<div class="race"><div class="slot"></div><span style="animation-duration:' +
      (2.1 - hits * 0.32) +
      's">' +
      sprite +
      "</span></div>" +
      (hits === 3
        ? win(end)
        : "<button data-timing>" +
          verb +
          "</button>" +
          result(
            hits +
              "/3 • " +
              (!k.length
                ? "Line it up with the stripe."
                : k.at(-1)
                  ? "Nice! Getting faster."
                  : "Missed. Try again."),
          ))
    );
  };
}
reel(
  "deckwrecker_dee",
  "CURB CHECK",
  "click while the board is over the stripe",
  coal,
  "✦",
  reflex("Land three grinds.", "🛹", "GRIND", "Nico got the whole thing on tape. Except the landing."),
);
reel(
  "king_cal",
  "PARK IT LIKE CAL",
  "No credit? No depth perception?",
  "#fff399 #8a0910",
  "★",
  reflex("Stop three cars in the bay.", "🚗", "BRAKE!", "You’re hired. Bring your own cones."),
);
reel(
  "tapedeck_keesha",
  "CATCH THE INTRO",
  "record three songs without the DJ",
  star,
  "◉",
  reflex(
    "Punch in on the bright part.",
    "♫",
    "● REC",
    "Three clean starts. Now for the weather over the fadeout.",
  ),
);
reel(
  "hamcam_hal",
  "WIDGET vs. SCIENCE",
  "official tunnel trials",
  dark,
  "⚙",
  walk(
    6,
    "@..#.*" + ".#.#.#" + "*#...!" + "..##.*",
    "Chart every sensor. Find the nest.",
    { "@": "🐹", "*": "◎", "#": "▥", "!": "⌂" },
    "Valid trial! He has now buried a sensor.",
  ),
);

// Isolate the movies from member styles like a period plug-in. A desktop
// repaint can replace the entire browser while someone is mid-puzzle.
type Session = { keys: number[]; open: boolean };
const reels = new Map<string, Session>();
let sound: AudioContext | undefined;
let volumeNow = () => 0;
function tone(i: number) {
  const level = volumeNow() / 100;
  if (!level || !window.AudioContext) return;
  sound ??= new AudioContext();
  const o = sound.createOscillator(),
    g = sound.createGain(),
    t = sound.currentTime;
  o.type = i >= 4 ? "sine" : (["sine", "sawtooth", "square", "triangle"] as const)[i % 4];
  o.frequency.setValueAtTime([128, 182, 1380, 724, 330, 440, 554, 660][i], t);
  if (i === 0) o.frequency.exponentialRampToValueAtTime(42, t + 0.09);
  g.gain.setValueAtTime((i === 0 ? 0.26 : 0.06) * level, t);
  g.gain.exponentialRampToValueAtTime(0.0001, t + (i >= 4 ? 0.36 : [0.21, 0.055, 0.04, 0.38][i]));
  o.connect(g).connect(sound.destination);
  o.start();
  o.stop(t + 0.4);
}

class MemberMovie extends HTMLElement {
  prize?: () => string;
  collect?: (id:string) => void;
  private timer = 0;
  private beat = 0;
  private screen = this.attachShadow({ mode: "open" });
  disconnectedCallback() {
    window.clearInterval(this.timer);
    this.timer = 0;
  }
  connectedCallback() {
    const owner = this.dataset.movie!;
    const m = pages[owner];
    const session: Session = reels.get(owner) ?? { keys: [], open: false };
    reels.set(owner, session);
    const loop = owner === "subbass_simon",
      sample = owner === "rhymetape_rico";
    const stop = () => {
      window.clearInterval(this.timer);
      this.timer = 0;
      this.beat = 0;
    };
    const draw = () => {
      const { keys, open } = session;
      const skinId = m.anchor
        ? "fan"
        : m.paper === "#ffdfed" || m.paper === "#ffefbf" || m.paper === "#ffe6b5"
          ? "diary"
          : ["king_cal", "chip_bytebarn", "major_munch", "toni_pizza", "gurgle_gus"].includes(owner)
            ? "ad"
            : [
                  "faxmoth_13",
                  "country_cass",
                  "grandma_dot",
                  "mapmouse_mina",
                  "petal_pat",
                  "bubble_babs",
                  "velvet_mage",
                  "road_hog_ron",
                ].includes(owner)
              ? "plain"
              : "demo";
      this.screen.innerHTML = `<style>${skin}</style><div class="${skinId}" style="--ink:${m.ink};--bg:${m.paper}">
        <button class="splash" aria-expanded="${open}" data-power><i>${m.icon}</i><span><strong>${m.title}</strong><small>${m.byline}</small></span><b>${open ? "×" : skinId === "ad" ? "PLAY!" : skinId === "plain" ? "open »" : "►"}</b></button>
        ${open ? `<section>${m.frame(keys)}<footer><span>FLICKER ▸ 4.0</span><button data-undo ${!keys.length ? "disabled" : ""}>Undo</button><button data-reset>Restart</button></footer></section>` : ""}
      </div>`;
      const won=this.screen.querySelector("[data-won]");
      if(won && this.prize)won.insertAdjacentHTML("afterend", this.prize());
      const play = this.screen.querySelector<HTMLButtonElement>("[data-play]");
      if (this.timer && play) play.textContent = "■ Stop";
    };
    const advance = () => {
      const { keys } = session;
      this.screen.querySelectorAll(".pulse").forEach((el) => el.classList.remove("pulse"));
      if (loop) {
        for (let i = this.beat % 8; i < 32; i += 8) {
          this.screen.querySelector('[data-k="' + i + '"]')?.classList.add("pulse");
          if (enabled(keys, i)) tone(Math.floor(i / 8));
        }
      } else {
        if (this.beat >= keys.length) {
          stop();
          draw();
          return;
        }
        const pad = keys[this.beat];
        this.screen.querySelector('[data-k="' + pad + '"]')?.classList.add("pulse");
        tone(pad);
      }
      this.beat++;
    };
    this.screen.addEventListener("click", (e) => {
      const btn = (e.target as Element).closest("button");
      if (!btn) return;
      const d = btn.dataset;
      if(d.deskware){this.collect?.(d.deskware);return;}
      let focus = "[data-power]";
      if ("power" in d) {
        stop();
        session.open = !session.open;
      } else if ("reset" in d) {
        stop();
        session.keys = [];
        focus = "[data-reset]";
      } else if ("undo" in d) {
        stop();
        session.keys.pop();
        focus = "[data-undo]";
      } else if ("play" in d) {
        focus = "[data-play]";
        if (this.timer) stop();
        else {
          this.timer = window.setInterval(advance, loop ? 210 : 245);
          draw();
          advance();
          this.screen.querySelector<HTMLElement>(focus)?.focus({ preventScroll: true });
          return;
        }
      } else if ("timing" in d) {
        const slot = this.screen.querySelector(".slot")!.getBoundingClientRect();
        const item = this.screen.querySelector(".race span")!.getBoundingClientRect();
        const center = item.left + item.width / 2;
        session.keys.push(Number(center >= slot.left && center <= slot.right));
        focus = "[data-timing]";
      } else if (d.k !== undefined) {
        const i = Number(d.k);
        if (sample) {
          stop();
          if (session.keys.length >= 16) return;
          tone(i);
        }
        if (loop) tone(Math.floor(i / 8));
        if (owner === "deepdelver_dot") tone(i + 4);
        session.keys.push(i);
        focus = '[data-k="' + i + '"]';
      }
      draw();
      (
        this.screen.querySelector<HTMLButtonElement>(focus + ":not(:disabled)") ??
        this.screen.querySelector<HTMLButtonElement>("section button:not(:disabled)")
      )?.focus({ preventScroll: true });
      if ("power" in d && session.open) this.scrollIntoView({ block: "nearest" });
    });
    draw();
  }
}
customElements.define("member-movie", MemberMovie);

export function mountMovie(view: HTMLElement | null, owner: string, volume: () => number, prize:()=>string, collect:(id:string)=>void) {
  volumeNow = volume;
  const reel = pages[owner];
  if (!view || !reel || view.querySelector("member-movie")) return;
  const movie = document.createElement("member-movie") as MemberMovie;
  movie.prize=prize;
  movie.collect=collect;
  movie.dataset.movie = owner;
  movie.style.cssText =
    "display:block;clear:both;margin:9px auto;max-width:100%;grid-column:1/-1;position:relative;z-index:1";
  const anchor = view.querySelector(reel.anchor ?? ".browser-page-scale .page > [data-movie-after]");
  if (anchor) anchor.after(movie);
  else {
    const body = view.querySelector(".browser-page-scale .page");
    const header = body?.querySelector(":scope > header");
    if (header && body && getComputedStyle(body).display === "block") header.after(movie);
    else if (body) body.before(movie);
    else view.querySelector(".browser-page-scale")?.prepend(movie);
  }
}
