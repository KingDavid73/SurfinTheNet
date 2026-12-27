const { app, BrowserWindow } = require("electron");
const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");
const assert = require("node:assert/strict");
const root = path.resolve(__dirname, "..");
app.setPath("userData", fs.mkdtempSync(path.join(os.tmpdir(), "bus-")));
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
        path.join(root, "artifacts", "bus-" + name + ".png"),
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
    const submit = async (stops) => {
      await js(
        `document.querySelectorAll("[data-six-route] select").forEach((el,i)=>el.value=${JSON.stringify(stops)}[i]);document.querySelector("[data-six-route]").requestSubmit()`,
      );
      await wait(400);
    };
    await load();
    await nav("web://yesterday.zone/users/grandmadot/1997");
    await click(".six-stub");
    await go("~kit/");
    await go("saturday.htm");
    assert.match(await body(), /ROUTE.DAT/);
    await go("route.htm");
    await wait(300);
    await snap("office");
    for (const page of ["booth.htm", "left.htm", "blueplate.htm", "clock.htm"]) {
      await go(page);
      if (page === "clock.htm") {
        await click('[data-log-time="12:10 AM"]');
        assert.match(await body(), /four minutes ahead/);
        await click('[data-log-time="12:18 AM"]');
      } else await click("[data-six-find]");
      assert(await js('!!document.querySelector(".six-find")'));
      if (page === "left.htm") await snap("wash");
      await go("route.htm");
    }
    await load();
    await nav("web://junior.freeport.net/~kit/route.htm");
    await submit([1, 0, 3, 2]);
    assert.match(await body(), /before midnight/);
    await submit([0, 1, 2, 3]);
    await wait(450);
    await snap("ride");
    await click("[data-six-send]");
    assert((await saved()).flags.six_sent);
    assert.equal((await saved()).directMessages.filter((m) => m.id === "six-in").length, 1);
    await go("route.htm");
    await go("links.old");
    await go("window.htm");
    await click(".six summary");
    await click("[data-deskware]");
    await click(".nap-key");
    await click('[data-sleep-hours="morning"]');
    await wait(1800);
    await click('.desktop-icons [data-open="mail"]');
    if (!(await js('!!document.querySelector("[data-direct-mail=six-in]")'))) {
      await click(".nap-key");
      await click('[data-sleep-hours="morning"]');
      await wait(1800);
    }
    await click("[data-direct-mail=six-in]");
    assert.match(await body(), /cone/);
    await click('[data-mail-page$="saturday.htm"]');
    assert.match(await body(), /Letter sent/);
    console.log("LAST_BUS_OK 404, index, route, save, retry, mail and pointer");
    app.exit(0);
  } catch (e) {
    console.error(e.message.slice(0, 340), e.stack.slice(-320));
    app.exit(1);
  }
});
