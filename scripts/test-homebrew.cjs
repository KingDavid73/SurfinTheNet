const { app, BrowserWindow } = require("electron");
const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");
const assert = require("node:assert/strict");
const root = path.resolve(__dirname, "..");
app.setPath("userData", fs.mkdtempSync(path.join(os.tmpdir(), "homebrew-")));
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
        path.join(root, "artifacts", "homebrew-" + name + ".png"),
        (await win.webContents.capturePage()).toPNG(),
      );
    const body = () => js("document.body.innerText");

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
    await nav("web://home");

    const pages = {
      mage: "gamegrid.zone/users/velvetmage",
      nico: "xtreme.zone/users/neonbladenico",
      ty: "xtreme.zone/users/tideriderty",
      cat: "petplanet.zone/users/catnapcarla",
      wheel: "petplanet.zone/users/hamcamhal",
      rabbit: "petplanet.zone/users/bunbrigadebea",
      ray: "petplanet.zone/users/fetchquestray",
      bob: "yesterday.zone/users/bigbassbob",
      maddy: "gamegrid.zone/users/modkitmaddy",
      flower: "snapdragonstring.floral",
      tape: "rewindharbor.video",
      halo: "halocomb.salon",
    };
    for (const [id, url] of Object.entries(pages)) {
      await nav("web://" + url + "/home");
      const hops = await js("Array.from(document.querySelectorAll('[data-hb-hop]'),b=>b.dataset.hbHop)");
      assert(hops.length, id);
      assert(await js("Array.from(document.querySelectorAll('.hb-stamp img')).every(img=>img.naturalWidth>0)"), id);
      if (["ty", "mage", "cat", "flower", "bob", "nico"].includes(id)) await capture(id);
      for (const hop of hops) {
        await click('[data-hb-hop="' + hop + '"]');
        assert(await js("document.activeElement.matches(" + JSON.stringify(hop) + ")"), id + " " + hop);
      }
    }
    await nav("web://gamegrid.zone/users/quarterqueen/home");
    await click("[data-quarter]");
    assert.match(await body(), /billboard/);
    await click("[data-quarter]");
    assert.match(await body(), /keys/);
    await nav("web://raven.web/home");
    await capture("board", ".raven-caseboard");
    await click(".jack-card");
    assert.equal(await js("document.querySelector('#orbit-address').value"), "web://rainbow.gdn/modem");
    await nav("web://snapdragonstring.floral/home");
    await click(".hb-credit");
    await click(".hb-tray summary");
    await capture("tray", ".hb-tray");
    await go("rewindharbor.video/home");
    assert(await js("!!document.querySelector('.filler-rewind')"));
    console.log("HOMEBREW_OK");
    app.exit(0);
  } catch (e) {
    console.error(e.message.slice(0, 400), e.stack.slice(-300));
    app.exit(1);
  }
});
