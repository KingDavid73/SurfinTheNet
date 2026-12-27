import { privateNote } from "../src/private-notes.ts";
import { MAIN_CHARACTER_IDS } from "../src/character-tiers.ts";
import { printPhoto } from "../src/snapshots.ts";
import { publishedStories } from "../src/neighborhood.ts";
import assert from "node:assert/strict";
import { createRequire } from "node:module";
import path from "node:path";
import { buildSync } from "esbuild";
import { communityExcerpt } from "../src/community.ts";

const require = createRequire(import.meta.url);
const bundle = buildSync({
  entryPoints:["src/pages.ts"], write:false, bundle:true, format:"esm",
  define:{"import.meta.url":JSON.stringify(new URL("../src/pages.ts", import.meta.url).href)}
});
const {pages} = await import("data:text/javascript;base64," + Buffer.from(bundle.outputFiles[0].text).toString("base64"));
const state = {storyPhase:1, flags:{}, downloads:[], guestbookEntries:[], visited:[], discoveredMysteries:[],
  infection:{discoveredRandyPages:[],evidenceIds:[],invadedPersonalPages:[],level:0}};
// A player who never visits anybody still gets a complete back catalogue.
const calendar = { ...state, gameTime:"1999-11-03T21:42:59", phaseReachedAt:{} };
const read = () => publishedStories(calendar);
assert.equal(read().length, 5);
assert.doesNotMatch(printPhoto("quarters-0-1722",read()), /data-open-print/);
const cameoQuestion = () => communityExcerpt(pages,calendar,"quarter_queen","photo at the copier with orange paper") ?? "";
assert.doesNotMatch(cameoQuestion(), /machine two/);
const photoQuestion = () => communityExcerpt(pages, calendar, "quarter_queen", "What about that sheet photo?") ?? "";
assert.doesNotMatch(communityExcerpt(pages,calendar,"bubble_babs","sheet photo") ?? "", /roses/);
assert(!read().some(entry => entry.ownerId === "quarter_queen"));
calendar.gameTime = "1999-11-03T21:43:00";
assert.equal(read()[0].id, "quarters-0-2143");
const early = communityExcerpt(pages, calendar, "quarter_queen", "MOP");
assert.match(early, /only copy of the scores/);
assert.doesNotMatch(early, /Two counties over”/);
calendar.gameTime = "1999-12-18T23:59:59";
assert.equal(read().length, 75);
assert.match(printPhoto("quarters-0-1722",read()), /data-open-print/);
assert.match(cameoQuestion(), /inkmoth_ian.*machine two/);
assert.doesNotMatch(communityExcerpt(pages,calendar,"code_dex","magnifying glass photo") ?? "", /crossword/);
assert.match(photoQuestion(), /bubble_babs.*roses/);
assert.match(communityExcerpt(pages,calendar,"bubble_babs","flowered sheet"), /Your public photo/);
assert.doesNotMatch(communityExcerpt(pages,calendar,"bubble_babs","flowered sheet"), /cassette/);
calendar.storyPhase = 2;
calendar.phaseReachedAt[2] = calendar.gameTime;
assert.equal(read().length, 76);
calendar.storyPhase = 4;
calendar.phaseReachedAt[4] = "2000-01-01T07:00:00";
calendar.gameTime = "2000-01-01T15:53:59";
assert.equal(read().length, 92);
calendar.gameTime = "2000-01-01T15:54:00";
assert.equal(read()[0].title, "Terms of the loan");
calendar.gameTime = "2000-01-31T23:59:59";
const all = read();
assert.equal(all.length, 98);
assert.match(communityExcerpt(pages,calendar,"code_dex","magnifying glass photo"), /minimarshal_rae.*crossword/);
assert.equal(new Set(all.map(entry => entry.id)).size, 98);
assert.equal(new Set(all.map(entry => entry.serial)).size, 21);
assert.deepEqual(publishedStories(JSON.parse(JSON.stringify(calendar))), all);
for (const post of all) {
  const page = pages[post.pageUrl];
  assert.equal(page?.ownerId, post.ownerId, post.pageUrl);
  const phase = post.serial === "siege" ? 4 : ["letters","hole-punch"].includes(post.serial) ? 2 : 1;
  assert((page.minimumPhase ?? 1) <= phase, post.pageUrl);
  assert(all.some(other => other.serial === post.serial && other.ownerId !== post.ownerId));
}
assert.match(communityExcerpt(pages,calendar,"juniper_gdn","loaf of bread"), /loaf of bread.*toothbrush/);
assert.match(communityExcerpt(pages,calendar,"juniper_gdn","rain tape"), /piano mover/);
assert.match(communityExcerpt(pages,calendar,"rhymetape_rico","armful of soda photo"), /bottom one/);
assert.match(communityExcerpt(pages,calendar,"mossmunch_mel","vegetables"), /vegetables/);
assert.match(communityExcerpt(pages,calendar,"mossmunch_mel","retirement dinner"), /retirement dinner/);
const table = communityExcerpt(pages, calendar, "riftscribe_thane", "folding table");
assert.match(table, /Painting night/);
assert.match(table, /I have my table back/);
assert.equal(communityExcerpt(pages, calendar, "riftscribe_thane", "What do you like doing?"), undefined);
const get = (owner, question, visit) => communityExcerpt(pages,state,owner,question,visit);
assert.equal(get("cached_cory","Why the waffle iron?"),undefined);
const babs = pages["web://bubbleborough.com/home"];
const queen = pages["web://gamegrid.zone/users/quarterqueen/home"];
assert.match(get("quarter_queen","Who plays one-handed?"),/Babs/);
assert.match(get("bubble_babs","",queen),/stool/);
assert.match(get("quarter_queen","",babs),/dryer twelve/);
assert.equal(get("quarter_queen","",pages["web://home"]),undefined);
assert.equal(get("quarter_queen","Do you prefer snow or rain?"),undefined);
assert.equal(get("minimarshal_rae","Did Thane get his table?"),undefined);
state.storyPhase=4;
assert.match(get("cached_cory","Why the waffle iron?"),/sales guy/);
assert.match(get("minimarshal_rae","Did Thane get his table?"),/siege/);
assert.match(get("riftscribe_thane","What did Rae trade?"),/Storm Crown/);
const {AiService} = require("../ai-service.cjs");
const service = new AiService({rootDirectory:path.resolve(import.meta.dirname,".."),getUserDataDirectory:()=>import.meta.dirname});
const faxReply = await service.generateDirectReply({ownerId:"darkraven_xx",channel:"aim",playerMessage:"Did Continuity Host send the Glass Lake fax?"});
assert.match(faxReply.text,/can't tell you who/);
assert.doesNotMatch(faxReply.text,/continuity host/i);
const slipReply = await service.generatePageReply({ownerId:"mira_917",recoveredSlip:true,playerComment:"What do I do with the call slip?"});
assert.match(slipReply.text,/Black File/);
for (const [ownerId, clue] of [["skywatch_sam",/recovery/],["static_abel",/shipping label/],["cedar_wren",/county minutes/]]) {
  const reply = await service.generateDirectReply({ownerId,playerMessage:"I'm stuck. Any hints?"});
  assert.match(reply.text,clue);
}
const persona=require("../personas/quarter_queen.json");
const request={ownerId:persona.id, personaId:persona.id, pageTitle:queen.title,pageUrl:queen.url,pageSummary:queen.summary,
  recentComments:[],existingComments:[],relationshipScore:10,channel:"aim",communityExcerpt:get("quarter_queen","Babs")};
for(const prompt of [
  service.buildDirectReplySystemPrompt(persona,{...request,playerMessage:"Do you like Babs?"}),
  service.buildDirectReplySystemPrompt(persona,{...request,channel:"email",playerMessage:"Who works at the laundromat?"}),
  service.buildPageCommentSystemPrompt(persona,{...request,playerComment:"Who is Babs?"}),
  service.buildAmbientCommentSystemPrompt(persona,{...request,pageOwnerId:babs.ownerId,pageTitle:babs.title,pageContext:babs.summary})
]) assert.match(prompt,/one-handed/);
assert.doesNotMatch(service.buildDirectReplySystemPrompt(persona,{...request,questReplyDue:true}),/one-handed/);
const {casualReply}=require("../dialogue.cjs");
const specific={...request,playerMessage:"Is Babs any good at Graveyard Shift?"};
const answer=casualReply(persona,specific);
assert.match(answer,/first two boards/);
assert.equal(casualReply(persona,{...specific,usedLines:[answer]}),null);
assert.equal(casualReply(persona,{...specific,communityExcerpt:undefined}),null);
assert.equal(casualReply(persona,{...specific,questReplyDue:true}),null);
const owners = new Set();
for (const page of Object.values(pages)){
  if ((page.minimumPhase??1)>4) continue;
  const html=page.render(state);
  for(const [,excerpt] of html.matchAll(/<p data-life>([\s\S]*?)<\/p>/g)){
    assert.doesNotMatch(excerpt,/STAYONLINE|ADMIN\/CONTINUITY|data-case-unlock|data-comment-page|data-guestbook|<input/i);
    owners.add(page.ownerId);
  }
}
assert.ok(owners.size >= 93);
const notes = new Set();
for (const ownerId of MAIN_CHARACTER_IDS.filter(id => id !== "system_core")) {
  const history = [];
  for (const mode of ["introduction", "follow-up", "follow-up", "follow-up"]) {
    const text = privateNote(ownerId, mode, history);
    assert(text && !notes.has(text), "Missing or repeated private note for " + ownerId);
    notes.add(text);
    history.push({ownerId, role:"owner", text});
  }
  assert.equal(privateNote(ownerId, "follow-up", history), undefined, "Do not repeat a finished conversation");
}
console.log("COMMUNITY_OK",owners.size,"authors with excerpts. Reciprocal stories, phase gates, prompts and quest precedence checked.");
if(process.argv.includes("--sample")){
  for(const [ownerId,playerMessage] of [["bubble_babs","Why does Queenie need your stool?"],["quarter_queen","Is Babs any good at Graveyard Shift?"],["minimarshal_rae","Why can't you give Thane his table back?"],["riftscribe_thane","What did you get for lending Rae your table?"],["catnap_carla","Why did you put your skirt back on the bed?"],["modkit_maddy","Why was that doorknob so high?"]]){
    const reply=await service.generateDirectReply({ownerId,playerMessage,channel:"aim",recentMessages:[],relationshipScore:10,communityExcerpt:get(ownerId,playerMessage)});
    console.log(ownerId,reply.metrics.stopReason,reply.text);
  }
  process.exit(0);
}
