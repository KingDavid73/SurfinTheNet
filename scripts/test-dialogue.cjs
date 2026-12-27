const assert = require("node:assert/strict");
const path = require("node:path");
const voices = require("../character-voices.cjs");
const { casualReply, everydayTopic, intentFor } = require("../dialogue.cjs");
const { AiService } = require("../ai-service.cjs");
const rootDirectory = path.resolve(__dirname, "..");
const service = new AiService({ rootDirectory, getUserDataDirectory: () => rootDirectory });
service.initialize = () => { throw new Error("An authored reply tried to run inference"); };

async function test() {
  const greetings = new Set();
  const observations = new Set();
  const ids = require("node:fs").readdirSync(path.join(rootDirectory, "personas"))
    .filter(file => file.endsWith(".json")).map(file => file.slice(0, -5));
  for (const id of ids) {
    const persona = await service.loadPersonaById(id);
    const request = { ownerId: id, channel: "aim", playerMessage: "Hey, how’s your day?", recentMessages: [] };
    if (["system_core", "orbit_guide"].includes(id)) {
      assert.equal(casualReply(persona, request), null);
      continue;
    }
    assert.equal(voices[id].length, 3);
    const greeting = await service.generateDirectReply(request);
    assert.equal(greeting.owner.id, id);
    greetings.add(greeting.text);
    const aside = await service.generatePageReply({ ownerId: id, playerComment: "Tell me something random!" });
    observations.add(aside.text);
    assert.notEqual(casualReply(persona, { ...request, usedLines: [greeting.text] }), greeting.text);
    assert.equal(casualReply(persona, { ...request, questReplyDue: true }), null);
    assert.equal(casualReply(persona, { ...request, relationshipScore: -30 }), null);
    assert.equal(casualReply(persona, { ...request, channel: "helper" }), null);
    assert.equal(casualReply(persona, { ...request, playerMessage: "How are you? Tell me about Raven." }), null);
  }
  assert.equal(greetings.size, ids.length - 2);
  assert.equal(observations.size, ids.length - 2);
  const mira = await service.loadPersonaById("mira_917");
  for (const playerMessage of ["What kind of sandwich would you make me?", "What would you do with a whole Saturday and no money?", "Favorite colour?"]) {
    const answers = new Set();
    for (const ownerId of ["mira_917", "darkraven_xx", "juniper_gdn", "velvet_mage", "lagmaster_99", "king_cal", "quarter_queen"]) {
      const reply = await service.generateDirectReply({ ownerId, channel: "aim", playerMessage });
      assert.doesNotMatch(reply.text, /[{}]/);
      answers.add(reply.text);
    }
    assert.equal(answers.size, 7);
  }
  const pizza = { channel:"email", playerMessage:"What's your favorite pizza topping?" };
  assert.equal(intentFor(pizza.playerMessage), "pizza");
  const answer = casualReply(mira, pizza);
  assert.match(answer, /mushrooms/);
  assert.doesNotMatch(answer, /[{}]/);
  assert.equal(casualReply(mira, { ...pizza, recentMessages:[{role:"owner",text:answer}] }), null);
  assert.equal(everydayTopic(mira, {playerMessage:"What would you eat for lunch?"}), "food");
  assert.equal(everydayTopic(mira, {playerMessage:"What did Raven tell you at lunch?"}), null);
  assert.equal(everydayTopic(mira, { playerMessage:"Why?", recentMessages:[
    {role:"player",text:"What would you eat for lunch?"}, {role:"owner",text:"Mustard on rye."}
  ] }), "food");
  assert.equal(everydayTopic(mira, {playerMessage:"Which game is your favorite?"}), null);
  assert.doesNotMatch(service.buildDirectReplySystemPrompt(mira, pizza), /Black File|Night Signal/);
  console.log("DIALOGUE_OK:",greetings.size,"distinct check-ins and",observations.size,"distinct observations. Repeat and quest checks passed.");
}
test().catch(error => { console.error(error); process.exitCode = 1; });
