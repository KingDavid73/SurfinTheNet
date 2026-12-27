const assert = require("node:assert/strict");
const path = require("node:path");
const { AiService } = require("../ai-service.cjs");
const root = path.resolve(__dirname, "..");
const service = new AiService({ rootDirectory: root, getUserDataDirectory: () => root });
service.acquireOperation = () => {
  throw Error("Expected an authored response");
};

async function check(ownerId, question, expected, progress = {}, extra = {}) {
  const request = { ownerId, caseProgress: { solved: [], ...progress }, ...extra };
  const direct = await service.generateDirectReply({ ...request, channel: "aim", playerMessage: question });
  const comment = await service.generatePageReply({ ...request, playerComment: question });
  assert.match(direct.text, expected, ownerId);
  assert.equal(direct.text, comment.text);
}

async function run() {
  for (const [id, key, query, before, after] of [
    ["static_abel", "morrow_five", "What about the power?", /cranked/, /Same setting/],
    ["skywatch_sam", "glass_lake", "Who was Nell?", /paid by the hour/, /volunteer/],
    ["cedar_wren", "quiet_county", "What did Nell agree to?", /only person/, /right back/],
  ]) {
    await check(id, query, before, { solved: [key] });
    await check(id, query, after, { solved: [key], compared: true });
  }
  await check("mira_917", "Who called on the switchboard?", /first click/);
  await check("mira_917", "Who called on the switchboard?", /nobody answers/, {}, { recoveredSlip: true });
  await check("mira_917", "Did you send my welcome message?", /library/, { consoleOpen: true });
  await check("orchard_lee", "Who supported a hearing?", /either side/, { solved: ["adaptive_index"] });
  await check("darkraven_xx", "I shared your file", /lunch bag/, { shared: true });
  await check("darkraven_xx", "I shared your file", /left my name off/, { shared: true, notesOnly: true });
  await check("darkraven_xx", "Who sent the fax?", /kid with the cast/, { consoleOpen: true });
  await check("mira_917", "What about the poll?", /Case Notes/, { campaign: true });
  await check("static_abel", "Why was house eight dark?", /one pass only/, { solved: ["morrow_five"] });
  await check("static_abel", "What about No. 8?", /star beside eight/, { solved: ["morrow_five"], calledNell: true });
  await check("skywatch_sam", "Did you pull the aerial?", /red cardigan/, { solved: ["glass_lake"] });
  await check("cedar_wren", "What's on the carbon?", /before supper/, { solved: ["quiet_county"] });
  await check("mira_917", "East Trestle again?", /contest/, { campaign: true });
  await check("mira_917", "East Trestle again?", /both sheets/, { campaign: true, correctionAired: true });
  await check("darkraven_xx", "What about the poll?", /hit delete/, { campaign: true });
  await check("mira_917", "What about the poll?", /frank/, { campaign: true, correctionAired: true });
  await check("juniper_gdn", "Your phone jack?", /sneeze/, {}, { recoveredSlip: true });
  await check("mira_917", "Is the headline real?", /frank/, { campaign: true, correctionAired: true });
  await check("cedar_wren", "Did number eight hear?", /crossed off/, {
    solved: ["quiet_county"],
    compared: true,
    calledNell: true,
  });
  await check("darkraven_xx", "What about the Somnari?", /wrong about/, { consoleOpen: true });
  console.log("EVIDENCE_OK • direct messages and page comments");
}
run().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
