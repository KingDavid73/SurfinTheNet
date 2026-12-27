import type { Roll } from "./pagespool";
const yesterday = "web://yesterday.zone/users/";
const old = (key: string, label: string) =>
  `<button data-nav="web://stacks.bellwater.lib/${key}/both">${label}</button>`;
const cards = '<div class="ps-holes" aria-hidden="true">● ● ● ● ● ● ● ● ● ● ● ● ● ● ● ● ● ● ●</div>';
const tracks = `<svg viewBox="0 0 240 43" role="img" aria-label="The branch line divides at switch seven and rejoins at the water tower"><path d="M0 9H240 M42 9l34 23h91l32-23" fill="none" stroke="#342923" stroke-width="7"/><path d="M0 9H240 M42 9l34 23h91l32-23" fill="none" stroke="#edc87d" stroke-width="4" stroke-dasharray="2 4"/></svg>`;
const cat = `<svg viewBox="0 0 34 24" width="108" shape-rendering="crispEdges" aria-label="An orange cat lying across a keyboard" role="img"><path fill="#7a7483" d="M1 16h32v7H1z"/><path stroke="white" stroke-dasharray="2 1" stroke-width="2" d="M3 18h28M3 21h28"/><path fill="#e78430" stroke="#733213" d="M4 16V3l5 5h4l4-5v8h9v2h3V8h-2V5h5v11h-8v3h-6v-3h-7v3H6v-3z"/><path stroke="#602915" d="M6 11h3m3 0h3M9 13h3m8-2v3m3-3v3"/></svg>`;
export const townRolls: Roll[] = [
  {
    key: "dot",
    name: "Dorothy • Sunday letters",
    url: yesterday + "grandmadot/home",
    alias: "grandma dot elkins kevin loaner kitchen",
    prints: [
      {
        date: "25 JUN 95",
        body: `<h2>Dear Everybody,</h2><p>I am sending this from my own kitchen. The library lets you keep the whole works over a weekend. Kevin rode in the back with a hand on the glass every time we took a corner.</p>
<p>They say I’m family <b>99</b>. One more and we get our picture in the paper. I told Kevin to put on his good shirt for Monday just in case.</p>
<p>Kevin, if you look in here from your father’s, our word for Sunday is <b>waffles</b>. The usual place. I won’t put the time where everybody can see it.</p>
<hr><small>For my own use when I take it back<br>Blue case • loan tag K–17 • two cords<br>Leave the little white card in the slot.</small>`,
      },
      {
        date: "09 JUL 95",
        body: `<h2>Dear Kevin,</h2><p>I got your postcard with the horses. I didn’t get the one on the computer. The girl at the desk let me look in all the boxes under E.</p>
<p>Mr Pike telephoned and read it to me. He had to stop and ask how to say the horse’s name. I thought it was just lovely of him to go to that trouble.</p>
<p>I do wish you’d put that business about your father in a sealed envelope next time. Love, Grandma</p>
<p>P.S. ${old("pike", "Mr Pike’s fish page")}. He promises to put the pictures up as soon as he has them.</p>`,
      },
    ],
  },
  {
    key: "pike",
    name: "Bob’s creel report",
    url: yesterday + "bigbassbob/home",
    alias: "bob pike bigbass big bass loaner kitchen baseball",
    prints: [
      {
        date: "02 JUL 95",
        body: `<h2>PIKE’S LANDING</h2><b>PHOTO 1</b> Me with the ribbon.<br><b>PHOTO 2</b> County man with scissors.<br><b>PHOTO 3</b> Scissors going off the dock.
<p>All three are at the drugstore getting developed.</p>
<p>The sign says HOUSEHOLD 100. They wanted a picture of the computer with the lake behind it. First I knew the thing ran on an extension cord a hundred and fifty feet long.</p>
<p class="ps-tag">CHECKED OUT 6/30 • K–17<br>Blue case • return by July 3</p>
<p>Found a white card inside it with a spot of syrup. Left it alone like they said.</p>${old("planet", "Read what I apparently said at the ceremony")}`,
      },
      {
        date: "13 JUL 95",
        body: `<h2>MAIL BAG</h2><p>Kevin, I delivered your message. Next time put your grandmother’s last name on it. There are four Dorothys in the supper club and I went through three before I found one who knew about the waffles.</p>
<p>To the fellow asking which bait I ordered by computer. That was the other Dorothy.</p>
<p>New entry in the records book. One pair of county scissors. Fourteen ounces wet. Caught on a magnet.</p>${old("dot", "Dorothy’s page")} • ${old("desk", "Where to report crossed mail")}`,
      },
    ],
  },
  {
    key: "planet",
    name: "Home Planet • Opening committee",
    url: "web://homeplanet.local/opening",
    retired: true,
    alias: "orbit orbitnet demonstration household hundred launch county",
    prints: [
      {
        date: "12 DEC 94",
        body: `<h2>☼ HOME PLANET ☼</h2><b>Will we get a local Orbit number?</b><p>Right now the children can send a message to the next classroom and the telephone bill says they’ve been to Mercer and back.</p><p>The carrier will put a local number in the exchange for six months if we can get a hundred households to try it. You don’t have to buy anything. Take a kit home for the weekend. Let your children write to somebody.</p>
<p>We need drivers with level seats. No open trucks please.</p>${old("desk", "How the mail travels")}`,
      },
      {
        date: "02 JUL 95",
        body: `<h2>★ ONE HUNDRED ★</h2><p>“We’re all hooked!” — Robert Pike, our hundredth Orbit household.</p>
<p>The local number goes into service Monday. Please cross the old number off the instruction card. A call from Bellwater to the library will cost the same as calling next door.</p>
<p>Our next goal is 1,000 homes. The telephone company will review the amount of use we get before deciding whether to make the local rate permanent.</p><p><small>Correction. Mr Pike says his exact words were “You’ve got that hooked on my belt.”</small></p>
${old("pike", "Visit our hundredth family")} • ${old("line", "Branch library figures")}`,
      },
    ],
  },
  {
    key: "desk",
    name: "Orbit • Relay desk circulars",
    url: "web://relay.orbit.local/field",
    retired: true,
    alias: "orbit mail white card loaner home planet local number trial",
    prints: [
      {
        date: "08 JAN 95",
        body: `${cards}<h2>ORBIT / FIELD 3</h2><b>Why the white card?</b><p>Most of our families call at the weekend rate. If you leave a letter on Tuesday the relay has to know who to hold it for until Saturday.</p>
<p>The card carries the return address. If the picture tube goes, move the card to the spare set. Your letters will be there on the next call.</p>
<p>For loans, change cards at the counter between borrowers. A fresh name on the welcome screen changes the greeting only.</p>${cards}`,
      },
      {
        date: "23 JUN 95",
        body: `${cards}<h2>FIELD 3 / INSERT</h2><p>White cards exhausted. New stock after the holiday. Do not hold up the final two home visits.</p><p>Leave card in place. Clear the screen. Type the new family name. Place a toll call here to empty the bag before reissue.</p>
<p><b>Accounts</b> • Toll calls after 4 PM Friday will be charged to the issuing clerk. Obtain approval in advance.</p>
<p>Copies to ${old("planet", "Opening Committee")} and circulation desk. See also the library’s <button data-nav="web://stacks.bellwater.lib/cuttings">unfiled correspondence</button>.</p>${cards}`,
      },
    ],
  },
  {
    key: "boots",
    name: "Carla • The porch register",
    url: "web://petplanet.zone/users/catnapcarla/home",
    alias: "catnap carla cat mr boots dog maple street glove baseball",
    prints: [
      {
        date: "17 MAY 95",
        body: `<h2>WHO CAME BY TODAY?</h2>${cat}<p>6:14 Milk truck. 6:18 Milk truck in reverse. 6:20 Neighbor in robe with empty bottle.</p>
<p>7:02 That dog again. Brown baseball glove in mouth. I traded half a hot dog for it and put a notice on the Maple Street board.</p>
<p>7:05 Same dog. No merchandise. I explained the system again.</p>
<p><b>Claim ticket</b> • Fits the RIGHT hand. There’s a little brass 7 through the wrist strap. The pocket’s almost flat.</p>`,
      },
      {
        date: "28 MAY 95",
        body: `<h2>PERSONNEL NEWS</h2>${cat}<p>Hired the orange fellow who sleeps in the porch chair. His name is Boots. First assignment was to sit on the glove until the owner came to collect it.</p>
<p>The gentleman came by at four. He asked if I could get my cat off it. I said I could. We had lemonade. At six we had eggs on toast. At seven Boots got off the glove.</p>
<p>The gentleman has invited us to ${old("rail", "the opening of a railroad")}. I said I’d have to check with Boots.</p>`,
      },
    ],
  },
  {
    key: "rail",
    name: "L. Kruse • Branch line notices",
    url: yesterday + "railroadlenny/home",
    alias: "leonard lenny kruse railroad maple baseball glove train",
    prints: [
      {
        date: "15 MAY 95",
        body: `<h2>OPERATING NOTICE 7</h2>${tracks}<p>Until the turnout is seated properly a car leaving the bridge can fall forty inches to the cellar floor.</p>
<p>There is a catcher’s mitt clamped under the bridge. It goes on the right hand. You will recognize it by the brass numeral I borrowed from the switch lever.</p>
<p>I took it out to the back steps to oil it on Sunday. If anyone has put it away I would appreciate being advised where.</p>
<p>Passenger service suspended. No exceptions.</p>`,
      },
      {
        date: "04 JUN 95",
        body: `<h2>PUBLIC TIMETABLE</h2>${tracks}<p>Passenger service resumed at 2:00. First run witnessed by two paying customers and one animal on a pass.</p>
<p>Miss Voss asked why I built the bridge so close to the edge. My wife used to stand there and catch the cars. Sometimes she’d hold one out of sight and I’d have to ask very politely for the train back.</p>
<p>Miss Voss did it to me today with the green baggage car. I had forgotten how long a minute could be.</p>${old("boots", "Office of the passenger agent")}`,
      },
    ],
  },
];
