import type { GameState, PageDefinition } from "./types";
import { scheduleReplyAt } from "./reply-scheduling.ts";

const base = "web://junior.freeport.net/";
export const busOffice = base + "~kit/route.htm";
const lost = base + "~kit/index.htm";
const files = base + "~kit/";
export const ride = base + "~kit/saturday.htm";
const diner = base + "~roz/blueplate.htm";
const cinema = base + "~usher/booth.htm";
const wash = base + "~spin/left.htm";
const depot = base + "~ed/clock.htm";
const scraps = base + "~kit/links.old";
const tiny = base + "~al/window.htm";
const dot = "web://yesterday.zone/users/grandmadot/1997";
const lenny = "web://yesterday.zone/users/railroadlenny/home";
const stops = [
  { url: cinema, name: "Rex Cinema", time: "11:54 PM", tool: "Run the trailer", flag: "six_rex" },
  { url: wash, name: "Star Wash", time: "12:02 AM", tool: "Check the pockets", flag: "six_star" },
  { url: diner, name: "Moon Grill", time: "12:10 AM", tool: "Turn over the check", flag: "six_moon" },
  { url: depot, name: "East Depot", time: "12:18 AM", tool: "Read the log", flag: "six_east" },
];
const link = (url: string, label: string) => `<button type="button" data-nav="${url}">${label}</button>`;
function ring(i: number) {
  return `<nav class="six-ring">${link(stops[(i + 3) % 4].url, "« PREV")} ${link(busOffice, "☾ LAST BUS CLUB • LIST")} ${link(stops[(i + 1) % 4].url, "NEXT »")}</nav>`;
}
const bus = `<svg viewBox="0 0 32 15" class="six-coach" role="img" aria-label="A cream and red number six bus" shape-rendering="crispEdges">
<path fill="#ffeab3" d="M1 1h28v1h2v10H0V2h1z"/><path fill="#bc3348" d="M0 8h31v4H0z"/><path fill="#141735" d="M1 3h21v4H1zM23 3h3v8h-3zM27 3h4v4h-4zM4 11h4v4H4zM24 11h4v4h-4z"/>
<path stroke="#fff1ba" d="M5 3v4m4 0V3m4 0v4m4 0V3M0 9h23M30 10h2"/><path fill="#ffad6d" d="M2 5h2v2H2zM14 5h2v2h-2zM27 5h2v2h-2z"/><path stroke="#a8b1dd" d="M5 13h2m18 0h2"/></svg>`;
function street(signs = false) {
  return `<div class="six-street"><i>☾</i><div>${["REX", "STAR", "MOON", "DEPOT"].map((label, i) => `<b>${signs ? `<span class="six-light">${["GO", "OD", "LU", "CK"][i]}</span>` : link(stops[i].url, label)}</b>`).join("")}</div>${bus}</div>`;
}
export function busTicket() {
  return `<button class="six-stub" data-nav="${lost}">${bus} LAST BUS CLUB &nbsp; • &nbsp; #6 &nbsp; [1996]</button>`;
}
function office(s: GameState) {
  const found = stops.filter((p) => s.flags[p.flag]);
  return `<main class="six club"><header><small>KIT’S HOMEPAGE &nbsp; / &nbsp; BEST VIEWED AT 1 IN THE MORNING</small><h1>Last Bus Club</h1>${street()}</header>
 <p>Four stops on the last outbound Six. Four people with free web space. I drew the buildings, Ed did the wheels and everybody keeps their own hours. Click a stop for the night shift.</p>
 ${s.flags.six_ride ? `<p>Route saved! ${link(ride, "Ride the Saturday special »")}</p>` : ""}
 <div class="six-tickets">${[2, 3, 0, 1]
   .map((i) => {
     const stop = stops[i];
     return `<button data-nav="${stop.url}"><b>${stop.name}</b>${s.flags[stop.flag] ? stop.time : stop.tool + " ›"}</button>`;
   })
   .join("")}</div>
 <section><b>SATURDAY SPECIAL • 28 SEPT 1996</b>
 <p>Moving servers ate my stop list. To run the little movie, visit all four sites and find when the bus calls at each one. Then punch your tickets in order, starting just before midnight. — Kit</p>
 ${found.length === 4 ? routeForm() : `<b>${found.length} of 4 times pencilled in.</b> The club button at each stop brings you back here.`}
 </section>
 <footer>${link(files, "Files")} | ${link(scraps, "Other people up late")} | ${link(lenny, "Lenny’s trains")}</footer></main>`;
}
function routeForm() {
  return `<form data-six-route>${[1, 2, 3, 4].map((n) => `<label>${n}. <select required aria-label="Stop ${n}" name="stop"><option value="">Pick a stop</option>${[2, 3, 0, 1].map((i) => `<option value="${i}">${stops[i].name}</option>`).join("")}</select></label>`).join(" ")}
 <button>Run the bus »</button><output role="status"></output></form>`;
}
export function checkRoute(state: GameState, order: string[]) {
  if (!stops.every((p) => state.flags[p.flag])) return "The movie needs all four tickets.";
  if (new Set(order).size !== 4) return "One stop twice? Each place gets one visit.";
  if (order.join("/") !== "0/1/2/3")
    return order[0] !== "0"
      ? "The first pickup is the only one before midnight. Look for PM."
      : "The Six never doubles back. Count eight minutes from the first pickup.";
  state.flags.six_ride = true;
  return "";
}
export function depotHint(time: string) {
  if (time === stops[3].time) return "";
  return time === "12:14 AM"
    ? "That’s the station clock reading. Check the difference at six in the evening."
    : "You’ve gone the other way. When the station clock says 5:56, my watch is already four minutes ahead.";
}
function stop(s: GameState, i: number, style: string, body: string, secret: string) {
  const p = stops[i];
  return `<main class="six ${style}">${body}
 ${
   s.flags[p.flag]
     ? `<section class="six-find">${secret}<p>✂ &nbsp; Route 6 &nbsp; / &nbsp; ${p.name} &nbsp; / &nbsp; <b>${p.time}</b> &nbsp; ${link(busOffice, "See timetable")}</p></section>`
     : i === 3
       ? `<div class="six-log"><p>Saturday’s last Six rolled in at 12:14 AM by the station clock. My log goes by my watch. Which entry do you need?</p>
${["12:10 AM", "12:14 AM", "12:18 AM"].map((t) => `<button data-six-find="3" data-log-time="${t}">${t}</button>`).join(" ")}
<output role="status"></output></div>`
       : `<button class="six-look" data-six-find="${i}">${p.tool} »</button>`
 }
 ${ring(i)}</main>`;
}
export function takeTime(state: GameState, i: number) {
  const stop = stops[i];
  if (!stop || state.currentUrl !== stop.url) return;
  state.flags[stop.flag] = true;
  return stop;
}
export function writeLenny(state: GameState) {
  if (!state.flags.six_ride || state.flags.six_sent || state.currentUrl !== ride) return;
  state.flags.six_sent = true;
  const createdAt = state.gameTime;
  state.directMessages.push(
    {
      id: "six-out",
      role: "player",
      ownerId: "railroad_lenny",
      channel: "email",
      author: state.playerName || "Player",
      createdAt,
      subject: "Saturday special",
      text: "I got Kit’s movie running again. Did she pass?",
    },
    {
      id: "six-in",
      role: "owner",
      ownerId: "railroad_lenny",
      channel: "email",
      author: "Railroad_Lenny",
      subject: "Re: Saturday special",
      createdAt,
      availableAt: scheduleReplyAt("railroad_lenny", "email", createdAt),
      linkUrl: ride,
      linkLabel: "Take the Six again",
      text: "Second try. Clipped a cone with the back wheel the first time. She made me promise I’d tell people that part.\n\nShe’s on the airport run now. This morning I took the long way to the hardware store so I could ride along. Every time a passenger got on she said, “That gentleman in the third seat taught me to back up.”\n\nOne of them moved.\n\nLenny",
    },
  );
}
function page(url: string, title: string, render: PageDefinition["render"], listed = false): PageDefinition {
  return {
    url,
    title,
    site: "directory",
    ownerId: "orbit_guide",
    listed,
    searchable: listed,
    summary: listed
      ? "Old free homepages, abandoned sites and a broken web ring. Last Bus Club, 1996."
      : "FreePort Junior • personal web space",
    render,
  };
}
export const oldPages: Record<string, PageDefinition> = {
  [lost]: page(
    lost,
    "Last Bus Club • 404",
    () => `<main class="six missing"><h1>Not Found</h1><hr>
 The requested file <code>/~kit/index.htm</code> was not found on this server.
 <p>FreePort Junior retired automatic start pages on 1/1/98. Other files in this directory may still be available.</p>
 <p>${link(files, "Parent directory /~kit/")}</p><hr><i>Junior/1.2 at junior.freeport.net</i></main>`,
    true,
  ),
  [files]: page(
    files,
    "Index of /~kit/",
    () => `<main class="six missing"><h1>Index of /~kit/</h1><hr>
 <pre>Name                Last modified       Size
${link(scraps, "links.old")}           22-Oct-1999       2K
${link(busOffice, "route.htm")}           02-Oct-1996       4K
${link(ride, "saturday.htm")}        28-Sep-1996      97K</pre>
 <hr>Disk quota exceeded. 103K used of 100K. Uploads disabled.<p>Kit — I squeezed the wheels down as small as I could. If you need room, take my picture off the links page. — Ed</p></main>`,
  ),
  [busOffice]: page(busOffice, "Kit’s Last Bus Club", office),
  [cinema]: page(cinema, "The Rex • Upstairs Only", (s) =>
    stop(
      s,
      0,
      "rex",
      `<header><small>ONE SCREEN • 312 SEATS • TWO WORKING EXIT SIGNS</small><h1>★ THE REX ★</h1>VIEW FROM THE BOOTH</header>
 <p>I punch tickets downstairs till nine. Then Mr. Pierce goes home and I get to run the second show. I have a stool up here with one short leg. There’s a reel of coming attractions under it.</p>
 <p>Kit’s mother asked for eight seconds of screen time this Saturday after the credits. She brought her own slide. Only two letters on it and she managed to get one backwards. — Vic</p>`,
      `<div class="six-film"><b>3</b><b>2</b><b>1</b><b>GO</b></div>Slide goes up when the Six pulls in at 11:54, six minutes before midnight. Leave the front doors open so Kit can see it from the front seat.`,
    ),
  ),
  [wash]: page(wash, "Sal’s Museum of Pocket Lint", (s) =>
    stop(
      s,
      1,
      "wash",
      `<h1>✳ Star Wash ✳</h1><small>OPEN 24 HOURS • NO HORSE BLANKETS</small><h2>Sal’s Museum of Pocket Lint</h2>
 <p>Belongings separated from their pants, September 1996.</p>
 <div class="six-pockets">${[
   ["♞", "A red knight. Had the whole set by Thursday except one bishop."],
   ["✈", "Paper airplane. Written inside, in beautiful cursive, was the word BUM."],
   ["♫", "Key to the music room at South. I’ve told them twice."],
 ]
   .map(([icon, text]) => `<details><summary>${icon}</summary>${text}</details>`)
   .join("")}</div>
 <p>Mrs. Vale left a note in my apron. Better get it out before I put the whites in.</p>`,
      `<em>Sal, the bus gets there two minutes after midnight. I need the O off OUT OF ORDER and the D off DRY CLEANING. Can you hold them up in the window? I’ll bring the tape. Mrs. V.</em>`,
    ),
  ),
  [diner]: page(diner, "Roz • Counter Service", (s) =>
    stop(
      s,
      2,
      "grill",
      `<h1>☕ Moon Grill</h1><small>ROZ’S SIDE OF THE COUNTER</small>
 <p>After midnight I give you a pencil with your check. Draw me a picture on the back and I’ll wash a dish in trade for your coffee.</p>
 <div class="six-check" ${s.flags.six_moon ? "" : 'data-six-find="2" title="Turn over"'}>GUEST CHECK #0461<br>1 COFFEE ........ 55¢<br>1 SLICE OF PIE .. 95¢<hr>TOTAL ......... $1.50<br>PAID &nbsp; / &nbsp; ED</div>`,
      `<b>On the back, a sketch of two people holding up L and U.</b><p>Ed’s got me and Luis down to the last detail, right down to the pencil through my bun. We’re to stand in the window at ten past twelve when the night bus goes by. Luis has asked for the U on account of his elbows.</p>`,
    ),
  ),
  [depot]: page(depot, "Ed’s Clock Comparison Page", (s) =>
    stop(
      s,
      3,
      "clock",
      `<small>EAST DEPOT / THIRD SHIFT / E. VALE</small><h1>Is the clock slow?</h1>
 <table><tbody><tr><th>Station clock</th><td>5:56 PM</td></tr><tr><th>My watch</th><td>6:00 PM</td></tr><tr><th>Time &amp; Temperature</th><td>6:00 PM &amp; 52°</td></tr></tbody></table>
 <p>I sent the superintendent these figures in March. In July he sent a man with a ladder. He washed the glass.</p>`,
      `<b>29 SEP / LAST ARRIVAL</b><p>The Six finished here at 12:18 by my watch, right on the dot. I held up C and K. My sister gave a toot and opened the doors. My niece came down the steps and put her arms around me. Broke the K.</p>`,
    ),
  ),
  [ride]: page(ride, "Saturday special • Route 6", (s) =>
    s.flags.six_ride
      ? `<main class="six club"><header><small>28 SEPT 1996 • SATURDAY SPECIAL • 4 FRAMES</small><h1>From the front seat</h1>${street(true)}</header>
 <section><p>Mom drives the last Six. Monday I take my road test for the city. I asked could I ride up front with her Saturday to see how she takes that tight turn by the theater.</p>
 <p>I saw GO on the movie screen and thought she’d missed the light. Then Sal was in the window at the wash with OD. By the time we got to the grill I had my nose against the glass.</p>
 <p>GOOD LUCK. Mom had gone all the way down the line on her day off and asked everybody.</p>
 <p>I forgot to watch her take the turn. — Kit</p></section>
 <p>Lenny from the model railroad club taught me to back it into a space with two garbage cans for a curb.</p>
 ${s.flags.six_sent ? "Letter sent. Check Orbit Mail after you’ve been away a while." : "<button data-six-send>Ask Lenny by mail • Did Kit pass?</button>"}
 <footer>${link(busOffice, "Return to the club")} • ${link(lenny, "Lenny’s railroad")}</footer></main>`
      : `<main class="six missing"><h2>ROUTE.DAT missing</h2><p>Movie stopped at frame 0. Open the timetable to put the stops back in order.</p>${link(busOffice, "Open route.htm")}</main>`,
  ),
  [scraps]: page(
    scraps,
    "Kit’s Hot List • October 1999",
    () => `<main class="six missing"><h1>Other people up late</h1><p>Ed asked me to take his picture down to make room. He was wearing a very good hat.</p><ul>
 <li>${link(tiny, "Al’s window")} — put this on the screen while you eat.</li>
 <li>${link(dot, "Dot’s family page")} — Kevin says it works now. <i>Added April ’97.</i></li>
 <li>${link("web://junior.freeport.net/~lois/sale.htm","Lois’s school sale")} — her nephew put our old listening test online. I got it wrong again. <i>Added 1998.</i></li>
 <li>${link("web://junior.freeport.net/~directory/night.htm","Dad’s old mall")} — the school paper owes somebody a correction. <i>Added Oct ’99.</i></li>
 <li>My old pen pal list. <s>Click here</s> (Everybody on it knows each other now.)</li>
 <li>${link(busOffice, "Catch the last Six")} — my first attempt at a moving picture.</li></ul></main>`,
  ),
  [tiny]: page(
    tiny,
    "A window for the back room",
    () => `<main class="six night"><h1>A window for the back room</h1>
 <p>My desk faces the wall where the freight elevator used to be. I made a window the same size as the one they took out. Click the shade.</p>
 <details><summary>▼ Pull cord</summary>${street()}<p>That upstairs light with the bad connection is ours. If you’re reading this on your lunch break, so am I. — Al, receiving</p></details>
 <p>Other windows • ${link("web://sofasafari.furn/cam/index.htm","the living room at the far end of the Loop")}. Their picture takes a minute to change. I’ve seen the light go off by itself.</p>
 <p>09/14/97. They moved us upstairs today. I’m leaving the window here for the next fellow.</p>${link(scraps, "Back to Kit’s list")}</main>`,
  ),
};
