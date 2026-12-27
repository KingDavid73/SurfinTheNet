const { app, BrowserWindow } = require("electron");
const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");
const assert = require("node:assert/strict");
const root = path.resolve(__dirname, "..");
app.setPath("userData", fs.mkdtempSync(path.join(os.tmpdir(), "evening-")));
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
        path.join(root, "artifacts", "evening-" + name + ".png"),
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

    await load();
    const rootUrl = "web://junior.freeport.net/~lois/";
    await nav(rootUrl + "teachers.htm");
    assert.match(await body(), /Try the little box/);
    await nav("web://paperbird.home/crafts");
    await go("sale.htm");
    await capture("catalogue");
    await go("street.htm");
    await click("[data-begin]");
    await wait(5400);
    await capture("lamps", ".es-console");
    assert.equal(await js('document.querySelectorAll(".es-on").length'), 5);
    await wait(2500);
    assert.equal((await saved()).flags.es_answered, false);
    await go("service.htm");
    await click("[data-wind]");
    assert(!(await saved()).flags.es_alone);
    await click("[data-line]");
    await click("[data-wind]");
    await capture("bench", ".es-console");
    assert((await saved()).flags.es_alone);
    await load();
    await nav(rootUrl + "service.htm");
    await click("[data-line]");
    await click("[data-drum]");
    await click("[data-wind]");
    assert(!(await saved()).flags.es_solved);
    await click("[data-push]");
    await click("[data-wind]");
    assert((await saved()).flags.es_solved);
    await go("teachers.htm");
    assert.doesNotMatch(await body(), /Morrow drill/);
    await go("foldout.htm");
    await click("[data-turn-sheet]");
    assert(!(await js('!!document.querySelector("[data-es-raven]")')));
    await capture("paper", ".es-paper");
    await click("[data-turn-sheet]");
    await click("[data-lamp]");
    assert((await saved()).flags.es_lamp);
    assert.match(await body(), /face on the blank side/);
    const state = await saved();
    state.storyPhase = 7;
    Object.assign(state.flags, {
      radio_correction: true,
      shift_closed: true,
      shift_routed: true,
      shift_started: true,
      shift_answered: true,
      shift_aligned: true,
    });
    Object.assign(state.infection, { cleanupComplete: true, level: 0 });
    await js(`localStorage.setItem("surfin-save", JSON.stringify(${JSON.stringify(state)}))`);
    await load();
    await nav("web://raven.web/absent");
    await go("teachers.htm");
    assert.match(await body(), /Morrow drill/);
    await go("foldout.htm");
    await click("[data-turn-sheet]");
    await click("[data-es-raven]");
    assert.equal((await saved()).directMessages.filter((m) => m.id === "es-raven-in").length, 1);
    await nav(rootUrl + "street.htm");
    await click("[data-begin]");
    await click("[data-key]");
    await wait(8200);
    assert.match(await body(), /All six answered/);
    assert.equal((await saved()).flags.es_answered, false);
    await click(".nap-key");
    await click('[data-sleep-hours="morning"]');
    await wait(1800);
    await click('.desktop-icons [data-open="mail"]');
    if (!(await js('!!document.querySelector("[data-direct-mail=es-raven-in]")'))) {
      await click(".nap-key");
      await click('[data-sleep-hours="morning"]');
      await wait(1800);
    }
    await click('[data-direct-mail="es-raven-in"]');
    assert.match(await body(), /five more drawings/);
    console.log("EVENING_OK timeout, button, diagnostic controls, reload, gates, Side B private correspondence");
    app.exit(0);
  } catch (e) {
    console.error(e.message.slice(0, 400), e.stack.slice(-330));
    app.exit(1);
  }
});
