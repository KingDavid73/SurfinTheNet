import { playWave } from "./porch-sounds";

export function ringArt(name: string) {
  const gif = new URL(`../assets/images/barn-war/${name}.gif`, import.meta.url).href;
  const still = new URL(`../assets/images/barn-war/${name}.png`, import.meta.url).href;
  return `<picture class="ring-art"><source media="(prefers-reduced-motion: reduce)" srcset="${still}"><img width="112" height="72" alt="" src="${gif}"></picture>`;
}

const machines: Record<string, string> = {
  barnbeat_ben: `<b>UNMARKED DUB • box under my bed</b><p>Bus brakes. Then the jingle. Then a man calling up from the sidewalk to please shut that window. Whose copy?</p>
 <button>Chip</button><button>Ben</button><button>Simon</button><output>Check my tape notes below.</output>`,
  rhymetape_rico: `<label>Slide the clap • <b>0 ms</b><input type="range" min="0" max="80" value="0"></label>
 <button>▶ Test cut</button><button>▶ Original</button><output>Count four kicks. Listen for the hands on two and four.</output>`,
  subbass_simon: `<b>CHIP’S WALK-IN / pocket sequencer</b><p>Click squares to punch in a beat.</p>
 ${["KICK", "CLAP", "HUM"].map((row, k) => `<div>${row}${Array.from({ length: 8 }, (_, i) => `<button aria-label="${row} step ${i + 1}" aria-pressed="${["10101010", "00100010", "01010101"][k][i] === "1"}"></button>`).join("")}</div>`).join("")}
 <button>▶ RUN ONCE</button><output>8 steps • crooked clap installed</output>`,
  safetypin_sid: `<b>TAKE BACK THE BILLBOARD</b><p>TONIGHT ONLY!<br><strong>BUY MORE MYSTERY PARTS</strong></p>
 <button>Paste over verb</button><button>Paste over product</button><output>Use the scraps. Ian’s counting full sheets now.</output>`,
  tapeattic_tess: `<b>DEW DROP • audio restoration</b><div><button>Left ear</button><button>Right ear</button><button>Both</button></div>
 <output>Try each half of the duet. I rebuilt the notes on my keyboard.</output>`,
  lagmaster_99: `<b>OFFICIAL RANK APPEAL</b><div><button>−</button> <strong>1</strong> AIR HORNS <button>+</button></div>
 <button>▶ SUBMIT TO JUDGE</button><output>Local test. I AM the judge.</output>`,
};
export function ringToy(id: string) {
  return `<section class="ring-toy" data-booth="${id}">${ringArt(id)}<div>${machines[id]}</div></section>`;
}

// Each pad is an eighth note. Delay the noisy clap only, never the kick.
export function ringWave(mode: string, amount: number, steps: boolean[] = []) {
  const rate = 22050,
    wave = new Float32Array(rate * 2);
  function hit(at: number, len: number, sample: (t: number) => number) {
    const start = Math.round(at * rate);
    for (let i = 0; i < len * rate && start + i < wave.length; i++) {
      const t = i / rate;
      wave[start + i] += sample(t) * Math.min(1, t * 400, (len - t) * 50);
    }
  }
  const sine = (f: number, t: number) => Math.sin(2 * Math.PI * f * t);
  if (mode === "tapeattic_tess") {
    [330, 392, 440, 523].forEach((f, i) =>
      hit(
        i * 0.39,
        0.39,
        (t) =>
          (amount === 1 ? 0 : 0.29 * sine(f + 4 * sine(5, t), t)) +
          (amount === 0 ? 0 : 0.26 * sine(f * 0.75, t) + 0.09 * sine(110, t)),
      ),
    );
  } else if (mode === "lagmaster_99") {
    for (let i = 0; i < amount; i++)
      hit(i * 0.28, 0.24, (t) => 0.27 * (sine(310 - 20 * t, t) + sine(390 - 24 * t, t)) + 0.11 * sine(620, t));
  } else {
    let noise = 77;
    for (let i = 0; i < 8; i++) {
      const start = i * 0.22;
      if (steps[i] ?? i % 2 === 0)
        hit(start, 0.19, (t) => 0.45 * sine(54 + 130 * Math.exp(-30 * t), t) * Math.exp(-15 * t));
      if (steps[8 + i] ?? i % 4 === 2)
        hit(
          start + amount / 1000,
          0.13,
          (t) => 0.36 * ((noise = (noise * 16807) % 2147483647) / 1073741824 - 1) * Math.exp(-20 * t),
        );
      if (steps[16 + i]) hit(start, 0.2, (t) => 0.16 * sine(120, t) + 0.09 * sine(60, t));
    }
  }
  return wave;
}

export function bindRingToy(volume: () => number) {
  const root = document.querySelector<HTMLElement>(".browser-viewport [data-booth]");
  if (!root) return;
  const id = root.dataset.booth!;
  const output = root.querySelector("output")!;
  const slider = root.querySelector("input");
  if (slider) slider.oninput = () => (root.querySelector("b")!.textContent = slider.value + " ms");
  const buttons = Array.from(root.querySelectorAll("button"));
  let verb = 0,
    noun = 0,
    horns = 1;
  buttons.forEach(
    (button, i) =>
      (button.onclick = () => {
        const play = (amount: number, steps?: boolean[]) => playWave(ringWave(id, amount, steps), volume());
        switch (id) {
          case "barnbeat_ben":
            output.textContent = [
              "Chip’s door goes ding, not SCREEEE.",
              "My brother’s on mine. He’d have yelled back.",
              "Simon! The man downstairs ordered two copies. One for his bus driver.",
            ][i];
            break;
          case "rhymetape_rico": {
            const ms = i === 1 ? 31 : Number(slider!.value);
            play(ms);
            output.textContent =
              (i ? "Store tape" : "Your cut") +
              " • " +
              ms +
              " ms. " +
              (ms === 31
                ? "There’s my loose tile."
                : ms < 31
                  ? "You beat the hands to it."
                  : "You’re dragging behind the tape.");
            break;
          }
          case "subbass_simon": {
            if (i < 24) {
              button.setAttribute("aria-pressed", String(button.getAttribute("aria-pressed") !== "true"));
              break;
            }
            const steps = buttons.slice(0, 24).map((b) => b.getAttribute("aria-pressed") === "true");
            play(31, steps);
            output.textContent = steps.some(Boolean)
              ? steps.slice(16).some(Boolean)
                ? "Fridge is in the mix. Chip wants royalties."
                : "Unplugged the fridge. Better do this quick."
              : "Silence. My downstairs neighbor’s favorite mix.";
            break;
          }
          case "safetypin_sid":
            if (i === 0) verb = (verb + 1) % 4;
            else noun = (noun + 1) % 4;
            root.querySelector("strong")!.textContent =
              ["BUY MORE", "RETURN", "STOP SELLING", "GIVE THE DRUMMER"][verb] +
              " " +
              ["MYSTERY PARTS", "BUS FARE", "OUR SATURDAY NIGHTS", "THE WHOLE STORE"][noun];
            output.textContent =
              verb === 3 && noun === 1
                ? "YES. He’s still walking home from the bowling alley."
                : "One more layer and we can peel the whole thing off.";
            break;
          case "tapeattic_tess":
            play(i);
            output.textContent = [
              "L • The lady goes up on YOU.",
              "R • Vacuum holds the low harmony. Listen to that belt.",
              "L + R • That last chord sold my aunt a hallway runner.",
            ][i];
            break;
          case "lagmaster_99":
            if (i < 2) {
              horns = Math.min(6, Math.max(0, horns + (i ? 1 : -1)));
              root.querySelector("strong")!.textContent = String(horns);
              output.textContent = "Preview ready.";
              break;
            }
            play(horns);
            output.textContent =
              horns === 0
                ? "A • Beautiful. My dad voted."
                : horns < 4
                  ? "B • Read the chart."
                  : "F • You covered the whole song. Send me the file.";
            break;
        }
      }),
  );
}
