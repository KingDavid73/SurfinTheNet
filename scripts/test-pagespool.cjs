const { app, BrowserWindow } = require("electron");
const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");
const assert = require("node:assert/strict");
const root = path.resolve(__dirname, "..");
app.setPath("userData", fs.mkdtempSync(path.join(os.tmpdir(), "pagespool-")));
const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
app.whenReady().then(async () => {
  const win = new BrowserWindow({
    width: 1024,
    height: 720,
    show: false,
    webPreferences: { offscreen: true, backgroundThrottling: false },
  });
  const js = (code) => win.webContents.executeJavaScript(code);
  const load = async () => {
    await win.loadFile(path.join(root, "dist/index.html"), { query: { skipBoot: "1" } });
    await wait(600);
  };
  const click = async (selector) => {
    assert(
      await js(
        `(() => {const b = document.querySelector(${JSON.stringify(selector)}); if (!b) return false; b.click(); return true;})()`,
      ),
      selector,
    );
    await wait(200);
  };
  try {
    const snap = async (name) =>
      fs.writeFileSync(
        path.join(root, "artifacts", "pagespool-" + name + ".png"),
        (await win.webContents.capturePage()).toPNG(),
      );
    const body = () => js("document.body.innerText");
    const saved = () => js('JSON.parse(localStorage.getItem("surfin-save"))');

    const nav = async (url) => {
      await js(
        `document.querySelector('#orbit-address').value=${JSON.stringify(url)};document.querySelector('.address-form').requestSubmit()`,
      );
      await wait(400);
    };
    const go = (suffix) => click('[data-nav$="' + suffix + '"]');

    const capture = async (name, sel) => {
      if (sel) await js(`document.querySelector('${sel}').scrollIntoView({block:'center'})`);
      await wait(600);
      await snap(name);
    };

    fs.mkdirSync(path.join(root, "artifacts"), { recursive: true });
    await load();

    const library = "web://stacks.bellwater.lib/";
    const board = library + "loose-ends";
    const count = () => js("document.querySelectorAll('.ps-board details:not(.ps-filed details)').length");
    await nav("web://home");
    await go("loose-ends");
    assert.equal(await count(), 3);
    const start = await saved();
    const at = async (time, visited = [], flags = {}) => {
      const past = { ...start, gameTime: time, visited, flags: { ...start.flags, ...flags }, currentUrl: board };
      await js('localStorage.setItem("surfin-save",' + JSON.stringify(JSON.stringify(past)) + ")");
      await load();
      await nav(board);
    };
    await at("1999-11-24T19:29:00");
    assert.equal(await count(), 3);
    await at("1999-11-24T19:30:00");
    assert.equal(await count(), 4);
    await at("1999-12-22T20:00:00");
    assert.equal(await count(), 8);
    await click(".ps-board details summary");
    await capture("board", ".ps-board details");
    await click("[data-quiet]");
    assert.equal(await count(), 3);
    await load();
    await nav(board);
    assert.equal(await count(), 3);
    await click("[data-quiet]");
    assert.equal(await count(), 8);
    await click("[data-request=returns_open] summary");
    await go("night.htm");
    await nav(board);
    assert.equal(await count(), 7);
    assert.equal(await js("document.querySelectorAll('.ps-filed details').length"), 1);
    await at(
      "2000-01-01T12:00:00",
      ["web://junior.freeport.net/~lois/sale.htm", "web://sofasafari.furn/cam/index.htm"],
      { six_ride: true },
    );
    assert.equal(await count(), 5);
    await at(start.gameTime);
    await go("pagespool");
    await capture("index");
    const year = async (value) =>
      js(
        `(()=>{const y=document.querySelector('[name=year]');y.value='${value}';y.dispatchEvent(new Event('change'))})()`,
      );
    await year("94");
    assert.equal(await js("document.querySelectorAll('[data-roll]:not([hidden])').length"), 1);
    await year("");
    await js(
      "const box=document.querySelector('[name=term]');box.value='web://raven.web/home';box.dispatchEvent(new Event('input'))",
    );
    assert.equal(await js("document.querySelectorAll('[data-roll]:not([hidden])').length"), 1);
    await go("lizard/both");
    await js('document.querySelector(".ps-sheets").scrollIntoView({block:"start"})');
    await capture("pit");
    await click("[data-clip]");
    await click("[data-clip]");
    assert.equal((await saved()).journal.filter((e) => e.text.includes("bigfoot.wav")).length, 1);
    await go("barn/both");
    await go("sound-bin");
    const match = async (n) => {
      await click('[name=file][value="' + n + '"]');
      await click("[data-restore] button");
    };
    await match(1);
    assert.match(await body(), /Right name/);
    await match(2);
    assert((await saved()).flags.spool_fixed);
    await click("[data-steps]");
    await load();
    await nav("web://raven.web/home");
    await go("lizard/both");
    await click(".ps-sound summary");
    assert.match(await body(), /work boots/);
    await nav(board);
    assert.match(await body(), /Blue mitten/);
    await go("pagespool");
    assert.equal(await js("document.querySelectorAll('[data-roll]').length"), 11);
    await js(
      "(()=>{const input=document.querySelector('[name=term]');input.value='K-17';input.dispatchEvent(new Event('input'))})()",
    );
    assert.equal(await js("document.querySelectorAll('[data-roll]:not([hidden])').length"), 2);
    await go("dot/both");
    await click("[data-clip]");
    await go("pike/both");
    await click("[data-clip]");
    await go("planet/both");
    await js('document.querySelector(".ps-sheets").scrollIntoView({block:"start"})');
    await capture("opening");
    await go("desk/both");
    await go("cuttings");
    const pair = async (folder, a, b) => {
      const form = "[data-folder=" + folder + "] form";
      await js(
        `(()=>{const f=document.querySelector('${form}'); f.elements.A.value='${a}';f.elements.B.value='${b}'; f.requestSubmit()})()`,
      );
      await wait(300);
    };
    await pair("mail", "dot/0", "dot/0");
    assert.match(await body(), /one clipping twice/);
    await pair("mail", "pike/0", "dot/0");
    assert.match(await body(), /Clerk followed instructions/);
    await nav("web://petplanet.zone/users/catnapcarla/home");
    await go("boots/both");
    await js('document.querySelector(".ps-sheets").scrollIntoView({block:"start"})');
    await capture("porch");
    assert.equal(await js("document.querySelectorAll('[data-print]').length"), 2);
    await click("[data-print]");
    assert(await js("!!document.querySelector('.ps-large [aria-expanded=true]')"));
    await click("[data-print]");
    await click("[data-clip]");
    await go("rail/both");
    await click("[data-clip]");
    await go("cuttings");
    await pair("mitt", "pike/0", "rail/0");
    assert.match(await body(), /One fits/);
    await pair("mitt", "boots/0", "rail/0");
    await load();
    await nav(library + "cuttings");
    assert.match(await body(), /ALL STATIONS/);
    assert.match(await body(), /Clerk followed instructions/);
    assert.equal((await saved()).journal.filter((e) => e.id.startsWith("spool-folder-")).length, 2);
    const old = "web://legacy.orbitos.local/community/homeplanet";
    await nav(old);
    await go("planet/both");
    await go("community/homeplanet");
    await nav(old + "/maple-street");
    await go("boots/both");
    await go("maple-street");
    console.log("PAGESPOOL_OK");
    app.exit(0);
  } catch (e) {
    console.error(e.message.slice(0, 400), e.stack.slice(-300));
    app.exit(1);
  }
});
