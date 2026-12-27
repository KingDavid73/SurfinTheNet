const art = {
  mira: "A crescent moon tuning a radio",
  raven: "A raven with a shiny coin",
  fax: "A fax chewing a page",
  null: "An accordion opening and closing",
  keesha: "A crowned cassette",
  ben: "A three-reel slot machine",
  lily: "A pin bouncing on a folded map",
  rayna: "A window watching the mouse",
  zack: "A floppy disk looking around",
};

export function souvenir(id: keyof typeof art) {
  const gif = new URL(`../assets/images/night-mail/${id}.gif`, import.meta.url).href;
  const still = new URL(`../assets/images/night-mail/${id}.png`, import.meta.url).href;
  return `<picture class="night-art"><source media="(prefers-reduced-motion: reduce)" srcset="${still}"><img width="112" height="72" src="${gif}" alt="${art[id]}"></picture>`;
}

const desks = {
  mira: `<b>Kitchen test • what’s making the tick?</b><div class="tick-strip" aria-hidden="true"></div>
 <label><input type="checkbox"> Unplug receiver</label> <label><input type="checkbox"> Take battery out of clock</label>
 <p>Tick. Tick. Still on the tape. The mic was on the counter.</p><p>Silence. I spent two evenings timing my own kitchen clock. Keeping this up for the next person who does it. — M.</p>`,
  raven: `<details><summary>UNSEAL THE CASE OF THE VANISHING CHANGE</summary>
 <p>Three quarters gone from my sill. Window latched. Made a graphite rubbing of the fourth one and waited.</p>
 <details><summary>View suspect’s confession</summary><p>mom: “your jeans were in the dryer. check the little pocket.”</p><p>STATUS: recovered all four. leaving this here because Mira left hers up.</p></details></details>`,
  fax: `<b>TEST SHEET • fold on dotted line</b>
 <label><input type="checkbox"> Fold the bottom half up</label>
 <div class="fax-half">PLEASE SEND TWO</div><div class="fax-half">TWO INCH BINDERS</div>
 <p>PLEASE SEND TWO / TWO INCH BINDERS. Ian sent twenty-two. We still use one as a doorstop.</p>`,
  null: `<b>UNCLAIMED • Bellows repair</b>
 <details><summary>Inspect returned envelope</summary><p>My aunt found his number in a cookbook. I asked him to put the page back up. He asked if we still had the accordion.</p>
 <details><summary>Read enclosure</summary><p>One strip of red cloth tape, folded sticky side in. She played the first half of a waltz over the phone. He stayed on for the second.</p></details></details>`,
  keesha: `<b>VCR SCHOOL • my first tape</b><div><button data-run="tape">PAUSE / RESUME</button> <button data-run="rewind">REWIND</button></div>
 <output>REC ● Cal’s waving his hat. Pause for the ad break!</output>`,
  ben: `<b>BEN’S LINK JACKPOT</b><button data-run="pull">PULL</button><output>Four stops, one good excuse to stay up late.</output><button hidden data-nav="web://kingcalscars.biz/home">GO</button>`,
  lily: `<b>Permission slip • check before departure</b><div><label><input type="checkbox"> Pencil</label> <label><input type="checkbox"> Bus fare</label> <label><input type="checkbox"> Lunch</label></div>
 <p>Signed, Mom. “Lily, where does the bus pick you up?” I should have mentioned the whole trip takes place in the den.</p>`,
  rayna: `<b>my practice window. can you get it in the middle?</b>
 <div class="practice"><button data-run="align">move me →</button></div><output>Steph said try CENTER but I already tried yelling it.</output>`,
  zack: `<b>COUNTER RESCUE • test on a spare copy</b><div><output>009998</output> <button data-run="hit">fake visit</button> <button data-run="restore">restore</button></div><small>The third digit sticks. Watch what happens at ten thousand.</small>`,
};
export function desk(id: keyof typeof desks) {
  return `<aside class="night-desk desk-${id}">${souvenir(id)}<div>${desks[id]}</div></aside>`;
}
const links = [
  ["web://kingcalscars.biz/home", "CAR • CAR • CAR — the king himself"],
  ["web://yesterday.zone/users/bigbassbob/home", "FISH • FISH • FISH — Bob’s dock"],
  ["web://paperbird.home/crafts", "BIRD • BIRD • BIRD — Pam’s glue factory"],
  ["web://rainbow.gdn/home", "CAT • CAT • CAT — Modem wins again"],
];
export function bindNightMail() {
  const box = document.querySelector<HTMLElement>(".browser-viewport main .night-desk");
  if (!box) return;
  let n = 0;
  const out = box.querySelector("output");
  if (!out) return;
  for (const button of box.querySelectorAll<HTMLButtonElement>("[data-run]")) {
    button.onclick = () => {
      switch (button.dataset.run) {
        case "rewind":
          n = 0;
          out.textContent = "REC ● Cal’s waving his hat. Pause for the ad break!";
          break;
        case "tape":
          out.textContent = [
            "Ⅱ Movie starts. The dog’s looking over the edge of a well.",
            "REC ● Back in time for ZERO DOWN. Excellent.",
            "Ⅱ Someone’s lowering a bucket. I’m starting to see the problem.",
            "REC ● Got the dog climbing out and another eleven minutes of Cal. Sorry, cuz.",
          ][n++ % 4];
          break;
        case "pull": {
          const go = box.querySelector<HTMLButtonElement>("[data-nav]")!;
          const [url, label] = links[n++ % links.length];
          go.dataset.nav = url;
          go.hidden = false;
          out.textContent = label;
          break;
        }
        case "align":
          n = (n + 1) % 3;
          box.dataset.side = String(n);
          button.textContent = ["move me →", "oops ←", "centered!"][n];
          out.textContent = ["back where i started.", "that’s the OTHER end.", "YES! nobody touch anything."][n];
          break;
        case "hit":
          n++;
          out.textContent =
            n === 1
              ? "009999"
              : "00?0" +
                String(n - 2)
                  .padStart(2, "0")
                  .slice(-2);
          box.querySelector("small")!.textContent =
            n === 1 ? "One more." : "Saved the question mark too. That’s the bit I remember.";
          break;
        case "restore":
          n = 0;
          out.textContent = "009998";
          box.querySelector("small")!.textContent = "Restored from disk B.";
          break;
      }
    };
  }
}
