const { app, BrowserWindow } = require("electron");
const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");
const assert = require("node:assert/strict");
const root = path.resolve(__dirname, "..");
app.setPath("userData", fs.mkdtempSync(path.join(os.tmpdir(), "roomcam-")));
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
        path.join(root, "artifacts", "roomcam-" + name + ".png"),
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

    const select = async (sel, value) =>
      js(
        `(()=>{const el=document.querySelector('${sel}');el.value='${value}';el.dispatchEvent(new Event("change",{bubbles:true}));})()`,
      );
    const capture = async (name, sel) => {
      if (sel) await js(`document.querySelector('${sel}').scrollIntoView({block:'center'})`);
      await wait(600);
      await snap(name);
    };
    await load();
    await nav("web://sofasafari.furn/home");
    await click(".rc-promo button");
    await click('[data-still="1"]');
    await capture("still", ".rc-screen");
    await go("regular.htm");
    await capture("club");
    await go("sat.old");
    assert(!(await js('!!document.querySelector("[data-rc-report]")')));
    await go("twoshot.htm");
    await click("[data-rc-diff]");
    assert.match(await body(), /lamp changed/);
    await select("[data-rc-other]", "1");
    assert.match(await body(), /ENOHP/);
    await click("[data-rc-flip]");
    await capture("compare", ".rc-screen");
    await click("[data-rc-zoom]");
    assert(
      await js(
        'document.querySelector(".rc-shot").offsetWidth > 2.9*document.querySelector(".rc-screen").clientWidth',
      ),
    );
    await capture("loupe", ".rc-screen");
    assert((await saved()).flags.rc_found);
    await go("loop.htm");
    await capture("phone");
    await click('[data-line-site="898"]');
    assert(!(await saved()).flags.rc_line);
    await click('[data-line-site="901"]');
    await go("sat.old");
    await select("[name=who]", "HouseGuest");
    await select("[name=where]", "Outside 901");
    await click("[data-rc-report] button");
    assert.match(await body(), /free line/);
    await select("[name=who]", "cotton");
    await click("[data-rc-report] button");
    assert((await saved()).flags.rc_report);
    await load();
    await nav("web://sofasafari.furn/cam/index.htm");
    assert(await js('!!document.querySelector("[data-still]")'));
    await click('.desktop-icons [data-open="mail"]');
    for (let i = 0; i < 3 && !(await js('!!document.querySelector("[data-direct-mail=roomcam-in]")')); i++) {
      await click(".nap-key");
      await click('[data-sleep-hours="morning"]');
      await wait(1800);
    }
    await click("[data-direct-mail=roomcam-in]");
    await click('[data-mail-page$="cam/index.htm"]');
    assert.match(await body(), /Camera off/);
    assert.equal((await saved()).directMessages.filter((m) => m.id === "roomcam-in").length, 1);
    await capture("notice");
    console.log("ROOMCAM_OK photos, comparison, wrong answers, delayed mail, reload, correction");
    app.exit(0);
  } catch (e) {
    console.error(e.message.slice(0, 320), e.stack.slice(-290));
    app.exit(1);
  }
});
