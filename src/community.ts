import { inPhoto, snapshotFor } from "./snapshots.ts";
import { publishedStories } from "./neighborhood.ts";
import { EXPLORER_POSTS } from "./phase-three-personas.ts";
import type { GameState, PageDefinition } from "./types";

// Only authored data-life paragraphs belong here. Never feed a save's guestbook,
// live posts, puzzle text or another member's private history back as biography.
const ignored = new Set(`
  the and for but his her you got how was our out did can has him had one all any who are
  she its why now two too just may off put not day get saw ask new old way over into been
  very come good here takes under said last time every only tell your some also from whom
  about after again back came could didn does ever have know like more page really than
  that their them then there they thing think this those want were what when where which
  with would yours please something anything right going like people could really think
  doing went still make much stuff favorite sure
`.trim().split(/\s+/));

function terms(text: string) {
  return new Set((text.toLowerCase().match(/[a-z0-9]+/g) ?? [])
    .filter(word => word.length >= 3 && !ignored.has(word))
    .map(word => word.length > 4 ? word.replace(/s$/, "") : word));
}

export function communityExcerpt(
  pages: Record<string, PageDefinition>, state: GameState, ownerId: string,
  question: string, visiting?: PageDefinition
) {
  if (ownerId === "orbit_guide" || ownerId === "system_core") return;
  const words = terms(question);
  if (!visiting && !words.size) return;
  const post = EXPLORER_POSTS.find(entry => entry.ownerId === ownerId);
  if (post) {
    if (state.storyPhase < 3) return;
    const tokens = terms(post.text);
    const relevant = visiting ? visiting.url === post.pageUrl : [...words].some(word => tokens.has(word));
    return relevant ? post.text : undefined;
  }
  let best = 0;
  let excerpt: string | undefined;
  for (const page of Object.values(pages)) {
    if (page.ownerId !== ownerId || (page.minimumPhase ?? 1) > state.storyPhase) continue;
    // Deliberately exclude all non-marked material, even on mixed narrative pages.
    const html = page.render(state);
    const notes = [...html.matchAll(/<p data-life>([\s\S]*?)<\/p>/g)].map(match => match[1]);
    if (!notes.length) continue;
    const text = notes.join(" ").replace(/<[^>]*>/g, "").replace(/&amp;/g, "&").replace(/\s+/g, " ").trim();
    const mentioned = [...notes.join("").matchAll(/data-nav="([^"]+)"/g)]
      .map(match => pages[match[1]]?.ownerId).filter(Boolean);
    const tokens = terms(text + " " + mentioned.join(" "));
    const score = visiting
      ? Number(mentioned.includes(visiting.ownerId))
      : [...words].filter(word => tokens.has(word)).length;
    if (score > best) {
      best = score;
      excerpt = text.slice(0, 640);
    }
  }
  // Only contributors know this thread. Include the newest public correction
  // even when someone asks about an older entry.
  const stories = publishedStories(state);
  // Rank only published scans the member posted, appeared in or discussed
  // in their own thread. Prefer a specific older photo over a recent one.
  const serials = new Set(stories.filter(entry => entry.ownerId === ownerId).map(entry => entry.serial));
  const asksPhoto = /\b(photo|picture|snapshot|caption|jpg|print)s?\b/i.test(question);
  let photoScore = 0;
  let photoExcerpt: string | undefined;
  for (const entry of stories) {
    const print = snapshotFor(entry.id);
    if (!print || (visiting && visiting.url !== entry.pageUrl)) continue;
    const posted = entry.ownerId === ownerId;
    const present = inPhoto(entry.id, ownerId);
    if (!posted && !present && !serials.has(entry.serial)) continue;
    const [, alt, note] = print;
    const tags = terms([print[0], alt, note].join(" "));
    const hits = [...words].filter(word => tags.has(word)).length;
    if (!asksPhoto && hits < 2) continue;
    const rank = hits * 4 + (words.has(print[0]) ? 3 : 0) + (posted ? 3 : present ? 2 : 1);
    if (rank <= photoScore) continue;
    const latest = stories.find(post => post.serial === entry.serial)!;
    photoScore = rank;
    photoExcerpt = (posted ? "Your" : entry.ownerId + "’s") +
      " public photo: " + alt + ". Caption: " + note + " Latest update by " +
      latest.ownerId + ": " + latest.paragraphs.join(" ").slice(0, 290);
  }
  if (photoExcerpt) return photoExcerpt;
  // The same people have several circles. Match the conversation first,
  // then include the latest correction from that particular thread.
  let matchScore = 0;
  let matched: (typeof stories)[number] | undefined;
  for (const entry of stories) {
    if (!serials.has(entry.serial)) continue;
    const tokens = terms([entry.ownerId, entry.title, ...entry.paragraphs].join(" "));
    const score = visiting ? Number(entry.pageUrl === visiting.url)
      : [...words].filter(word => tokens.has(word)).length;
    if (score > matchScore) {
      matched = entry;
      matchScore = score;
    }
  }
  if (matched) {
    const thread = stories.filter(entry => entry.serial === matched.serial);
    const own = thread.find(entry => entry.ownerId === ownerId)!;
    const latest = thread[0];
    const describe = (entry: typeof own) => {
      const author = entry.ownerId === ownerId ? "You" : entry.ownerId;
      return author + " wrote “" + entry.title + "” " + entry.paragraphs.join(" ");
    };
    const previous = latest === own ? matched : own;
    const lead = describe(latest);
    const background = latest === previous ? "" :
      ("\nEarlier: " + describe(previous)).slice(0, Math.max(110, 610 - lead.length));
    return "Public thread, latest first: " + lead.slice(0, 610 - background.length) + background;
  }
  return excerpt;
}
