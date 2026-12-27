import assert from "node:assert/strict";
import { home } from "../src/neighborhood.ts";
import { voices, members, followups, hooks } from "../src/visitors.ts";
import { arrivals, publish, playerLink, thankVisitor, returnVisit, memberPages, myUrl } from "../src/homepage.ts";

for(const who of members){
  const state={gameTime:"1999-12-31T23:50:00",relationships:{},playerName:"T <&>"};
  const post=new FormData();
  post.set("title","<b>hello</b>");
  post.set("theme","arcade");
  post.set("link",who);
  post.set("topic",voices[who][1]);
  post.set("note","What a day.");
  assert(publish(state,post));
  assert.equal(arrivals(state).length,0);
  assert.equal(playerLink(state,home[who]),"");
  thankVisitor(state,who);
  assert(!state.homepage.activity.some(v=>v.returning));
  state.gameTime="2000-01-01T00:08:00";
  assert.equal(arrivals(state)[0].who,who);
  assert.equal(arrivals(state).length,1);
  thankVisitor(state,who);
  thankVisitor(state,who);
  returnVisit(state,who);
  state.gameTime="2000-01-02T12:00:00";
  const visits=arrivals(state).filter(v=>v.who===who);
  assert.equal(visits.filter(v=>v.kind==="link").length,1);
  assert.equal(visits.filter(v=>v.text===followups[who]).length,1);
  assert.equal(visits.filter(v=>v.note===0).length,1);
  assert(playerLink(state,home[who]).includes(myUrl));
  assert(!memberPages[myUrl].render(state).includes("<b>hello</b>"));
  assert(publish(state,post));
  const lines=state.homepage.activity.map(v=>v.text);
  assert.equal(new Set(lines).size,lines.length);
}
assert.equal(new Set(hooks.map(([,who])=>who)).size,members.length);
console.log("VISITORS_OK",members.length,"member exchanges, replies, midnight rollover, no duplicate lines");

