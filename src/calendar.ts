import type { GameState, PageDefinition } from "./types";
import { publishedStories, type NeighborhoodPost } from "./neighborhood.ts";
import { dates, polls, selection, isOccasion, type Occasion } from "./season.ts";

export const calendarUrl = "web://orbitnet.local/calendar";
const schedule: [string, Occasion, string][] = [
  ["1999-11-05T21:00:00", "mouse", "Ian posts the Golden Mouse results"],
  ["1999-11-06T11:05:00", "mouse", "The prize prints come off the copier"],
  ["1999-11-11T16:20:00", "snow", "Ron tests the road hotline"],
  ["1999-11-12T07:12:00", "snow", "Morning road report"],
  ["1999-11-23T14:10:00", "thanksgiving", "Ellen takes a head count for Thanksgiving"],
  ["1999-11-25T17:40:00", "thanksgiving", "News from the fire hall supper"],
  ["1999-12-22T16:50:00", "lights", "Ruth posts the window tour plans"],
  ["1999-12-24T20:32:00", "lights", "Reports from the Christmas Eve walk"],
  [polls.midnight.opens, "midnight", "Mira starts taking requests for midnight"],
  ["1999-12-31T22:47:00", "midnight", "Last hour to send a radio request"],
  ["2000-01-01T00:01:00", "midnight", "91.7 posts the midnight air log"],
  ["2000-01-01T09:00:00", "midnight", "New Year’s morning update"],
];
const events = Object.keys(dates) as Occasion[];
const when = (at: string) =>
  new Date(at).toLocaleString("en-US", {
    weekday: "short",
    month: "short",
    day: "numeric",
    hour: "numeric",
    minute: "2-digit",
  });
export const nextStop = (time: string) => schedule.find(([at]) => at > time);
function current(time: string) {
  const upcoming = nextStop(time);
  const latest = schedule.filter(([at]) => at <= time).at(-1);
  return latest && latest[0].slice(0, 10) === time.slice(0, 10) ? latest[1] : (upcoming?.[1] ?? "midnight");
}
export function sleepPreview(state: GameState) {
  const next = nextStop(state.gameTime);
  const poll = (["mouse", "midnight"] as const).find(
    (id) => state.gameTime >= polls[id].opens && state.gameTime < polls[id].closes && !selection(id, state.flags),
  );
  const hint = poll
    ? `<button data-calendar-open="${poll}">${poll === "mouse" ? "Vote" : "Send a request"} before ${when(polls[poll].closes)} ›</button>`
    : "";
  return `<div class="nap-news"><b>While you’re away</b> &nbsp; Members update their pages and answer messages. You can read missed posts when you wake up.
    ${next ? `<p>Coming up • ${next[2]} on ${when(next[0])}.</p>` : ""}
    ${hint}
    ${next && state.storyPhase === 7 ? `<button data-sleep-hours="calendar:${next[0]}">Sleep until ${when(next[0])}</button>` : ""}
    <button data-calendar-open="">See calendar</button></div>`;
}

export function calendarBanner(state: GameState) {
  const next = nextStop(state.gameTime);
  const open =
    state.gameTime < polls.mouse.closes
      ? "mouse"
      : state.gameTime >= polls.midnight.opens && state.gameTime < polls.midnight.closes
        ? "midnight"
        : null;
  const message =
    open && !selection(open, state.flags)
      ? open === "mouse"
        ? "Vote for the Golden Mouse by Friday at 9 PM"
        : "Pick the last sound of 1999 before midnight"
      : next
        ? next[2] + " • " + when(next[0])
        : "Winter archive • Read the New Year’s air log";
  return `<div class="date-strip"><button data-nav="${calendarUrl}">★ Community Calendar</button> ${message}
    <button data-session="sleep">☾ Sleep to see new posts</button></div>`;
}

function exhibit(id: string) {
  if (id === "mouse-199911031700")
    return '<div class="dryer-gif" role="img" aria-label="A white sock tumbles past a man’s reflection in the dryer door"><i></i></div>';
  if (id === "mouse-199911031814")
    return '<div class="modem-scan" role="img" aria-label="Four little pink paw prints on black paper"><i></i><i></i><i></i><i></i></div>';
  return "";
}
export function calendarLink(serial: string | undefined, id: string) {
  return serial && isOccasion(serial)
    ? `${exhibit(id)}<button data-nav="${calendarUrl}/${serial}">★ ${dates[serial][1]} • All reports</button>`
    : "";
}
export function ribbon(state: GameState, owner: string) {
  if (state.gameTime < polls.mouse.closes || !["bubble_babs", "juniper_gdn"].includes(owner)) return "";
  const vote = selection("mouse", state.flags)?.[0];
  if (vote && (vote === "dryer") !== (owner === "bubble_babs")) return "";
  return `<button class="mouse-award" data-nav="${calendarUrl}/mouse">★ GOLDEN MOUSE ’99 ★ &nbsp; ${vote ? "WINNER" : "JOINT WINNER"}</button>`;
}
export function castVote(state: GameState, choice: string) {
  for (const id of ["mouse", "midnight"] as const) {
    const { opens, closes, choices } = polls[id];
    const entry = choices.find(([key]) => key === choice);
    if (!entry || state.gameTime < opens || state.gameTime >= closes || selection(id, state.flags)) continue;
    state.flags["calendar_" + choice] = true;
    return entry[2];
  }
}
function ballot(id: Occasion, time: string, state: GameState) {
  if (id !== "mouse" && id !== "midnight") return "";
  const poll = polls[id];
  if (time < poll.opens) return "";
  const chosen = selection(id, state.flags);
  return `<div class="date-ballot">${time >= poll.closes ? "Closed." : chosen ? "Received!" : `Choose once before ${when(poll.closes)}. `}
  ${chosen ? "Your pick was " + chosen[1] + "." : time >= poll.closes ? "See the reports below." : poll.choices.map(([key, label]) => `<button data-ballot="${key}">${label}</button>`).join("")}</div>`;
}
export function wakePosts(state: GameState, posts: NeighborhoodPost[]) {
  const span = state.lastSleep;
  return span ? posts.filter((p) => p.publishedAt > span.from && p.publishedAt <= span.to) : [];
}
function renderCalendar(state: GameState, requested?: Occasion | "wake") {
  const time = state.gameTime || "1999-11-03T19:30:00";
  const id = requested ?? current(time);
  const posts = publishedStories(state);
  const missed = wakePosts(state, posts);
  const entries = id === "wake" ? missed : posts.filter((p) => p.serial === id);
  return `<section class="town-dates">
    <header><small>ORBITNET &nbsp; / &nbsp; LOCAL EDITION &nbsp; • &nbsp; WINTER 1999–2000</small><strong>Community Calendar</strong>
    As of ${when(time)} &nbsp; <button data-nav="${calendarUrl}/${id}">Reload</button></header>
    <nav>${events.map((key) => `<button data-nav="${calendarUrl}/${key}" aria-pressed="${key === id}"><b>${dates[key][0]}</b>${dates[key][1]}</button>`).join("")}</nav>
    <footer><button data-session="sleep">☾ Sleep</button> Skip ahead for new posts and replies.
    ${missed.length ? `<button data-nav="${calendarUrl}/wake">While you slept (${missed.length})</button>` : ""}</footer>
    <article>${id === "wake" ? "<h2>While you slept</h2>Homepage posts from your last sleep, newest first." : `<h2>${dates[id][1]}</h2>${dates[id][2]}${ballot(id, time, state)}`}
    <div class="date-list">${entries.map((post) => `<button data-read-post="${post.id}"><time>${when(post.publishedAt)}</time> <b>${post.ownerId}</b> &nbsp; ${post.title.replaceAll("&", "&amp;").replaceAll("<", "&lt;")} ›</button>`).join("") || "No reports filed yet."}</div>
    </article></section>`;
}

export const calendarPages: Record<string, PageDefinition> = Object.fromEntries(
  ([undefined, ...events, "wake"] as const).map((id) => {
    const url = calendarUrl + (id ? "/" + id : "");
    return [
      url,
      {
        url,
        site: "directory",
        ownerId: "orbit_guide",
        title: "Community Calendar" + (id ? " / " + (id === "wake" ? "While you slept" : dates[id][1]) : ""),
        summary: "OrbitNet events, votes and member reports from November through New Year’s Day.",
        listed: !id,
        searchable: !id,
        searchTerms: ["calendar", "events", "sleep", "Golden Mouse", "Thanksgiving", "Y2K"],
        render: (state: GameState) => renderCalendar(state, id),
      } satisfies PageDefinition,
    ];
  }),
);
