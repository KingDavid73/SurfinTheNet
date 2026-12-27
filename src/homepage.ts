import type { GameState, PageDefinition } from "./types";
import { home } from "./neighborhood.ts";
import { followups, members, isMember, voices, topics, hooks, type Topic, type Visitor } from "./visitors.ts";

export const myUrl = "web://members.orbitnet.local/me";
export const editUrl = myUrl + "/edit";
const themes = { stars: "Midnight dial-up", garden: "Strawberry patch", arcade: "One more credit" };
type Theme = keyof typeof themes;
interface Note {
  at: string;
  topic: Topic;
  text: string;
}
interface Visit {
  at: string;
  who: Visitor;
  kind: "book" | "comment" | "link";
  text: string;
  note?: number;
  via?: Visitor;
  thanked?: boolean;
  returning?: boolean;
}
export interface Homepage {
  title: string;
  about: string;
  theme: Theme;
  links: Visitor[];
  notes: Note[];
  activity: Visit[];
  seen: string;
  since: string;
}
const esc = (s: string) =>
  s.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;");
const stamp = (at: string) =>
  new Date(at).toLocaleString("en-US", { month: "short", day: "numeric", hour: "numeric", minute: "2-digit" });
function later(at: string, minutes: number) {
  // Game timestamps are wall time, independent of the computer's time zone.
  return new Date(Date.parse(at.slice(0, 19) + "Z") + minutes * 60000).toISOString().slice(0, 19);
}
export function arrivals(state: GameState, from = state.homepage?.seen ?? "", until = state.gameTime) {
  return state.homepage?.activity.filter((v) => v.at > from && v.at <= until) ?? [];
}
function affinity(state: GameState, who: Visitor) {
  return (
    (state.homepage?.links.includes(who) ? 100 : 0) +
    (who === "juniper_gdn" && state.guestbookEntries?.rainbow?.length ? 85 : 0) +
    (state.directMessages?.some((m) => m.role === "player" && m.ownerId === who) ? 60 : 0) +
    (state.pageComments?.some((c) => c.role === "player" && c.pageUrl === home[who]) ? 55 : 0) +
    (state.visited?.includes(home[who]) ? 20 : 0) +
    (state.relationships?.[who] ?? 0)
  );
}
function invite(state: GameState, who: Visitor, delay: number, via?: Visitor) {
  const site = state.homepage!;
  if (site.activity.some((a) => a.who === who && a.kind === "book")) return;
  const thanks =
    who === "juniper_gdn" && state.guestbookEntries?.rainbow?.length ? "found you in my guestbook! " : "";
  site.activity.push({ who, at: later(state.gameTime, delay), kind: "book", text: thanks + voices[who][2], via });
}
function exchange(state: GameState, who: Visitor, delay: number) {
  const site = state.homepage!;
  if (site.activity.some((a) => a.who === who && a.kind === "link")) return;
  site.activity.push({ who, at: later(state.gameTime, delay), kind: "link", text: voices[who][4] });
}
export function returnVisit(state: GameState, id: string) {
  if (!state.homepage || !isMember(id) || (state.relationships[id] ?? 0) < 0) return;
  invite(state, id, 48);
  exchange(state, id, 240);
}

export function thankVisitor(state: GameState, id: string) {
  if (!state.homepage || !isMember(id)) return;
  const signed = arrivals(state, "").find((v) => v.who === id && v.kind === "book" && !v.returning);
  if (!signed || signed.thanked) return;
  signed.thanked = true;
  state.homepage.activity.push({
    who: id,
    kind: "book",
    at: later(state.gameTime, 420 + members.indexOf(id) * 17),
    text: followups[id],
    returning: true,
  });
  exchange(state, id, 230);
}

export function publish(state: GameState, data: FormData) {
  const read = (field: string, n: number) =>
    String(data.get(field) ?? "")
      .trim()
      .slice(0, n);
  const title = read("title", 64),
    about = read("about", 400),
    theme = read("theme", 20),
    topic = read("topic", 20),
    text = read("note", 600);
  const links = [...new Set(data.getAll("link").map(String).filter(isMember))].slice(0, 3);
  if (!title || !Object.hasOwn(themes, theme) || !Object.hasOwn(topics, topic)) return false;
  const prev = state.homepage;
  const oldLinks = prev?.links ?? [];
  const site: Homepage = (state.homepage = {
    title,
    about,
    theme: theme as Theme,
    links,
    notes: prev?.notes ?? [],
    activity: prev?.activity ?? [],
    seen: prev?.seen ?? "",
    since: prev?.since ?? state.gameTime,
  });
  const ranked = members
    .filter((w) => (state.relationships?.[w] ?? 0) >= 0)
    .sort((a, b) => affinity(state, b) - affinity(state, a));
  const first = ranked[0];
  if (!prev && first) {
    invite(state, first, 18);
    exchange(state, first, 125);
    const friend = ranked.find((w) => w !== first && voices[w][1] === voices[first][1]) ?? ranked[1];
    if (friend) invite(state, friend, 255, first);
  }
  links.filter((w) => !oldLinks.includes(w)).forEach((who, i) => returnVisit(state, who));
  if (text) {
    const note = site.notes.push({ text, topic: topic as Topic, at: state.gameTime }) - 1;
    const used = (line: string) => site.activity.some((a) => a.text === line);
    const matches = hooks.filter(([re, w, line]) => re.test(text) && ranked.includes(w) && !used(line));
    const candidates = ranked.filter((w) => voices[w][1] === topic && !used(voices[w][3]));
    const author = matches[0]?.[1] ?? candidates[0];
    if (author) {
      site.activity.push({
        who: author,
        kind: "comment",
        note,
        text: matches[0]?.[2] ?? voices[author][3],
        at: later(state.gameTime, 38),
      });
      exchange(state, author, 180);
    }
    const other = matches.find(([, w]) => w !== author);
    const second = other?.[1] ?? candidates.find((w) => w !== author);
    if (second && (other || !author || affinity(state, second) >= 50)) {
      site.activity.push({
        who: second,
        kind: "comment",
        note,
        text: other?.[2] ?? voices[second][3],
        at: later(state.gameTime, 98),
      });
    }
    const newcomer = ranked.find((w) => !site.activity.some((a) => a.who === w));
    if (newcomer) invite(state, newcomer, 540);
  }
  return true;
}
function profile(w: Visitor) {
  return `<button data-nav="${home[w]}">${voices[w][0]}</button>`;
}
export function playerLink(state: GameState, url: string) {
  const site = state.homepage;
  if (!site) return "";
  const link = site.activity.find((v) => v.kind === "link" && home[v.who] === url && v.at <= state.gameTime);
  return link
    ? `<aside class="link-exchange"><button data-nav="${myUrl}" class="button88 hp-${site.theme}">★ ${esc(state.playerName || "Player")} ★</button><span><b>${esc(site.title)}</b> • ${esc(link.text)}</span></aside>`
    : "";
}
function editor(state: GameState) {
  const site = state.homepage;
  const names = [...members].sort((a, b) => affinity(state, b) - affinity(state, a));
  const options = (labels: Record<string, string>, selected: string) =>
    Object.entries(labels)
      .map(([key, label]) => `<option value="${key}" ${key === selected ? "selected" : ""}>${label}</option>`)
      .join("");
  return `<form data-build-home class="page-maker">
 <header>✎ &nbsp; OrbitNet Page Maker <small>PERSONAL EDITION 1.0</small></header>
 <p>${site ? "Edit your page or add a dated entry. Previous entries stay on the page." : "Free web space! Put up a sign, write something and give your neighbors time to find you."}</p>
 <label>Page title <input required pattern=".*\\S.*" name="title" maxlength="64" value="${esc(site?.title ?? (state.playerName || "Player").slice(0, 45) + "’s Home on the Web")}"></label>
 <label>Wallpaper <select name="theme">${options(themes, site?.theme ?? "stars")}</select></label>
 <label>About me <textarea name="about" rows="2" maxlength="400" placeholder="Welcome to my little corner of OrbitNet…">${esc(site?.about ?? "")}</textarea></label>
 <fieldset><legend>Cool links • trade buttons with other members</legend>${[0, 1, 2].map((i) => `<select name="link" aria-label="Link ${i + 1}"><option value="">— empty —</option>${names.map((w) => `<option value="${w}" ${site?.links[i] === w ? "selected" : ""}>${voices[w][0]}</option>`).join("")}</select>`).join("")}</fieldset>
 <fieldset><legend>New entry (optional)</legend>
 <label>File under <select name="topic">${options(topics, "diary")}</select></label>
 <textarea name="note" maxlength="600" rows="3" aria-label="New entry" placeholder="What’s on your mind? Visitors can comment on this."></textarea></fieldset>
 <footer><button type="submit">Publish to OrbitNet</button> <button type="button" data-nav="${myUrl}">Cancel</button> <small>Saved in this game only.</small></footer></form>`;
}
function reader(state: GameState) {
  const site = state.homepage;
  if (!site)
    return `<section class="my-site hp-stars"><header><small>FREE • 2 MB • NO HTML REQUIRED</small><h1>Claim your homepage!</h1>★ &nbsp; ★ &nbsp; ★</header><section>Write a diary, trade links and see who signs your guestbook. Check back after a nap for visitors.<p><button data-nav="${editUrl}">Start building ›</button></p></section></section>`;
  const activity = arrivals(state, "").sort((a, b) => b.at.localeCompare(a.at));
  const book = activity.filter((v) => v.kind === "book");
  const links = activity.filter((v) => v.kind === "link");
  const comments = activity.filter((v) => v.kind === "comment");
  const recent = activity[0];
  const entry = (v: Visit) =>
    `<div class="signature">${profile(v.who)} <small>${stamp(v.at)} ${v.via ? "• via " + profile(v.via) : ""}</small><p>${esc(v.text)}</p>${v.kind === "book" && !v.returning ? (v.thanked ? "<small>✓ Thank-you sent</small>" : `<button data-thanks="${v.who}">Send a thank-you card</button>`) : ""}</div>`;
  const stars = site.theme === "garden" ? "✿ ❀ ✿" : site.theme === "arcade" ? "◆ INSERT COIN ◆" : "☾ ⋆ ★ ⋆ ☽";
  return `<div class="my-site hp-${site.theme}">
 <header><button data-nav="${editUrl}">Edit / Add entry</button><small>ONLINE SINCE ${stamp(site.since)}</small>
 <h1>${esc(site.title)}</h1>${stars}
 <p>${esc(site.about)}</p></header>
 <nav>Hits <b>${String(activity.filter((a) => a.kind !== "link").length).padStart(6, "0")}</b>
 <button data-home-jump="notes">Entries (${site.notes.length})</button>
 ${comments.length ? `<button data-home-jump="post-${comments[0].note}">Latest comment (${comments.length})</button>` : ""}
 <button data-home-jump="book">Guestbook (${book.length})</button>
 <button data-home-jump="links">Links back (${links.length})</button></nav>
 <section>${recent ? `<small>LATEST • ${stamp(recent.at)}</small> ${profile(recent.who)} <button data-home-jump="${recent.kind === "comment" ? "post-" + recent.note : recent.kind === "link" ? "links" : "book"}">${recent.kind === "comment" ? "commented on an entry" : recent.kind === "link" ? "linked to you" : "signed your guestbook"} ›</button>` : "Give it a little time. Try a nap and check back for visitors."}
 ${site.links.length ? `<div class="cool-links">Cool sites → ${site.links.map(profile).join(" ✦ ")}</div>` : ""}</section>
 <section data-home-part="notes"><h2>What’s new</h2>${
   site.notes
     .map(
       (note, i) =>
         `<article data-home-part="post-${i}"><b>${topics[note.topic]}</b> • ${stamp(note.at)}<p>${esc(note.text)}</p>${activity
           .filter((v) => v.note === i)
           .map(entry)
           .join("")}</article>`,
     )
     .reverse()
     .join("") || "No entries yet."
 }</section>
 <section data-home-part="book"><h2>Guestbook</h2>${book.map(entry).join("") || "No signatures yet."}</section>
 <section data-home-part="links"><h2>Who links here?</h2>${links.map(entry).join("") || "Trade buttons with a neighbor in the page editor."}</section></div>`;
}
export const memberPages: Record<string, PageDefinition> = {
  [myUrl]: {
    url: myUrl,
    title: "My Homepage",
    site: "directory",
    ownerId: "player",
    summary: "Make your own member page, post updates and read your guestbook.",
    searchTerms: ["my page", "homepage", "guestbook", "page maker"],
    render: reader,
  },
  [editUrl]: {
    url: editUrl,
    title: "OrbitNet Page Maker",
    site: "directory",
    ownerId: "player",
    summary: "Edit your personal page.",
    listed: false,
    searchable: false,
    render: editor,
  },
};
