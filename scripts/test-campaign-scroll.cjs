// Run after building with electron scripts/test-campaign-scroll.cjs.
const { app, BrowserWindow } = require("electron");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");

app.setPath("userData", fs.mkdtempSync(path.join(os.tmpdir(), "orbit-scroll-")));
const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
app.whenReady().then(async () => {
  const win = new BrowserWindow({
    width: 960,
    height: 660,
    show: false,
    webPreferences: { offscreen: true, backgroundThrottling: false },
  });
  const js = (code) => win.webContents.executeJavaScript(code);
  async function load() {
    await win.loadFile(path.resolve(__dirname, "../dist/index.html"), { query: { skipBoot: "1" } });
    await wait(600);
  }
  async function click(selector) {
    assert(
      await js(`(() => {
      const button = document.querySelector(${JSON.stringify(selector)});
      if (!button || button.disabled) return false;
      button.click();
      return true;
    })()`),
      "Missing or disabled " + selector,
    );
    await wait(130);
  }
  try {
    await load();
    await click('[data-browser="home"]');
    await js(`(() => {
      const s = JSON.parse(localStorage.getItem("surfin-save"));
      s.storyPhase = 6;
      Object.assign(s.flags, {radio_correction: true, randy_tested: true, randy_zone_spread_complete: true});
      const parts = ["BRIDGE22.CHK","OBJECTMAP.DAT","C9CLEAN.IDX"];
      Object.assign(s.bbs, {connected: true, selectedBoardId: "files", selectedThreadId: "patch-bay", downloadedFileIds: parts});
      Object.assign(s.infection, {
        level: 2, evidenceIds: ["silver-thread","accelerator-signature","wideworld-acquisition"], patchComponents: parts
      });
      for (const name of ["juniper_gdn","darkraven_xx","chip_bytebarn","toni_pizza","grandma_dot","catnap_carla"]) {
        const id = "letter-" + name;
        s.directMessages.push({id, channel:"aim", ownerId:name, role:"owner", author:name, text:"Hello from " + name, createdAt:s.gameTime});
        if (name !== "grandma_dot" && name !== "catnap_carla") s.readDirectMessageIds.push(id);
      }
      s.directMessages.push({id:"tomorrow", channel:"aim", ownerId:"grandma_dot", role:"owner", author:"Dot",
        text:"Waiting for tomorrow.", createdAt:s.gameTime, availableAt:"2099-12-27T08:00:00"});
      s.journal.push({id:"report", at:s.gameTime, text:"I sent the log."});
      s.directMessages.push({channel:"email", id:"outgoing", role:"player", author:"Test",
        subject:"Which microphone?", ownerId:"mira_917", text:"Left or right?", createdAt:s.gameTime});
      for (let i = 0; i < 40; i++) s.directMessages.push({
        channel: "email", id: "old-" + i, subject: "Letter " + i, ownerId: "mira_917",
        author: "Mira_917", role: "owner", text: "Testing the old station microphone. ".repeat(120), createdAt: s.gameTime
      });
      localStorage.setItem("surfin-save", JSON.stringify(s));
    })()`);
    await load();

    await click('[data-open="mail"]');
    const before = await js(`(() => {
      document.querySelector('[data-direct-mail="old-4"]').scrollIntoView({block:"center"});
      return document.querySelector('.mail-message-list').scrollTop;
    })()`);
    assert(before > 100, "Inbox fixture did not overflow");
    const positions = [];
    for (const i of [4, 3]) {
      await click(`[data-direct-mail="old-${i}"]`);
      const [title, list, preview] = await js(`[
        document.querySelector('#mail-preview h3').textContent,
        document.querySelector('.mail-message-list').scrollTop,
        document.querySelector('#mail-preview').scrollTop
      ]`);
      assert.equal(title, "Letter " + i);
      assert.equal(preview, 0, "New letter inherited the previous preview position");
      positions.push(list);
      assert(
        await js(
          "document.querySelector('#mail-preview').scrollTop = 120; document.querySelector('#mail-preview').scrollTop > 0",
        ),
      );
    }
    await click('[data-mail-folder="sent"]');
    assert.equal(await js("document.querySelectorAll('.mail-row').length"), 2);
    assert.equal(await js("document.querySelectorAll('.mail-row.unread').length"), 0);
    await click('[data-direct-mail="outgoing"]');
    assert.match(await js("document.querySelector('#mail-preview').innerText"), /To: Mira[\s\S]*Left or right\?/);
    await click('[data-direct-mail="sent-audit"]');
    assert.match(await js("document.querySelector('#mail-preview').innerText"), /Did you write everything in there/);
    assert(await js("!!document.querySelector('#mail-preview [data-mail-page]')"));
    await click('[data-mail-folder="inbox"]');
    assert.equal(await js("document.querySelector('.mail-message-list').scrollTop"), before, "Folder change lost the old mail");
    await click('[data-close="mail"]');

    await click('.desktop-icons [data-open="chat"]');
    assert(await js("!!document.querySelector('[data-aim-contact-select] option[value=grandma_dot]')"), "Fixture needs a hidden contact");
    for (const name of ["grandma_dot", "catnap_carla"]) {
      await click(`[data-next-unread][data-aim-contact="${name}"]`);
      assert(await js(`document.querySelector('#chat-transcript').textContent.includes("Hello from ${name}")`));
    }
    // Existing saves can receive earlier story conversations on first load.
    for (let i = 0; i < 10 && await js("!!document.querySelector('[data-next-unread]')"); i++) {
      await click("[data-next-unread]");
      assert(!(await js("document.querySelector('#chat-transcript').innerText.includes('Waiting for tomorrow.')")));
    }
    assert(!(await js("!!document.querySelector('[data-next-unread]')")), "Could not clear the OIM badge");
    assert(!(await js("JSON.parse(localStorage.getItem('surfin-save')).readDirectMessageIds.includes('tomorrow')")));
    await click('[data-close="chat"]');
    await click('[data-open="bbs"]');
    const terminal = () =>
      js(`(() => {
      const panel = document.querySelector('.bbs-terminal');
      const bounds = panel.getBoundingClientRect();
      const visible = name => {
        const el = panel.querySelector('[data-bbs-' + name + ']');
        const r = el.getBoundingClientRect();
        return r.top >= bounds.top && r.bottom <= bounds.bottom;
      };
      return {scroll: panel.scrollTop, build: visible('build'), publish: visible('publish'), send: visible('distribute')};
    })()`);
    await js("document.querySelector('[data-bbs-publish]').scrollIntoView({block:'center'})");
    const start = await terminal();
    assert(
      start.scroll > 0 && start.build && start.publish && start.send,
      "Patch Bay fixture needs an overflowing panel and visible controls",
    );
    await click("[data-bbs-build]");
    const built = await terminal();
    await click("[data-bbs-publish]");
    const published = await terminal();
    assert(
      await js("!document.querySelector('[data-bbs-distribute]').disabled"),
      "Publish did not enable distribution",
    );
    console.log({ before, positions, start, built, published });
    assert.deepEqual(positions, [before, before], "Inbox lost its place between selections");
    assert(built.scroll > 0 && built.publish, "Build moved Publish out of view");
    assert(published.scroll > 0 && published.send, "Publish moved Distribute out of view");
    // At the minimum window size, each copy must be readable and the
    // player must still be able to close the comparison or call the original.
    win.setContentSize(860, 600);
    await js(`(() => {
      const s = JSON.parse(localStorage.getItem("surfin-save"));
      s.storyPhase = 5;
      Object.assign(s.flags, {phase_six_transition_pending:false, randy_zone_spread_complete:false});
      Object.assign(s.infection, {level:1, patchBuilt:false, exposureReportPublished:false});
      Object.assign(s.bbs, {connected:true, selectedBoardId:"oldtimers", selectedThreadId:"silver-bridge-1996"});
      localStorage.setItem("surfin-save", JSON.stringify(s));
    })()`);
    await load();
    await click('.desktop-icons [data-open="bbs"]');
    await click("[data-wave]");
    for (const index of [1,2,3,4,5,6,7,8,0]) {
      await click(`[data-zone-return="${index}"]`);
      const [width, height, disabled, line] = await js(`(() => {
        const desk = document.querySelector(".zone-returns");
        return [desk.scrollWidth - desk.clientWidth, desk.scrollHeight - desk.clientHeight,
          desk.querySelector("[data-phase-sleep]").disabled, desk.querySelector("article b").textContent];
      })()`);
      assert.deepEqual([width,height], [0,0], "A return overflowed the comparison window");
      assert.equal(disabled, index !== 0);
      assert.match(line, index === 0 ? /BOWLING ALLEY/ : /WIDEWORLD SALES/);
    }
    console.log("CAMPAIGN_SCROLL_OK inbox, unread OIM, Patch Bay and all nine zone returns at 860x600");
    app.exit(0);
  } catch (err) {
    console.error(err);
    app.exit(1);
  }
});
