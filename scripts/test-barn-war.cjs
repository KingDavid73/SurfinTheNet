const { app, BrowserWindow } = require("electron");
const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");
const assert = require("node:assert/strict");
const root = path.resolve(__dirname, "..");
app.setPath("userData", fs.mkdtempSync(path.join(os.tmpdir(), "war-")));
const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
app.whenReady().then(async () => {
  const win = new BrowserWindow({
    width: 1024,
    height: 720,
    show: false,
    webPreferences: { offscreen: true, backgroundThrottling: false },
  });
  const js = (code) =>
    win.webContents.executeJavaScript(code).catch((e) => {
      console.error(code);
      throw e;
    });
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
        path.join(root, "artifacts", "war-" + name + ".png"),
        (await win.webContents.capturePage()).toPNG(),
      );

    const nav = async (url) => {
      await js(
        `document.querySelector('#orbit-address').value=${JSON.stringify(url)};document.querySelector('.address-form').requestSubmit()`,
      );
      await wait(400);
    };

    const capture = async (name) => {
      await wait(600);
      await snap(name);
    };

    fs.mkdirSync(path.join(root, "artifacts"), { recursive: true });
    await load();
    win.webContents.debugger.attach();
    await win.webContents.debugger.sendCommand("Emulation.setFocusEmulationEnabled", { enabled: true });
    await nav("web://orbitnet.local/zones/backchannel");
    await js(
      "const save=JSON.parse(localStorage.getItem('surfin-save'));save.storyPhase=3;localStorage.setItem('surfin-save',JSON.stringify(save))",
    );
    await load();

    for (const [dir, tests] of Object.entries({
      barnraisers: [
        ["ben", [3], "Simon!"],
        ["rico", [2, 1], "loose tile"],
        ["simon", [1, 25], "Fridge"],
      ],
      bytebarnbites: [
        ["sid", [1, 1, 1, 2], "YES"],
        ["tess", [1, 2, 3], "hallway"],
        ["lag", [2, 2, 2, 3], "covered"],
      ],
    })) {
      await nav("web://orbitnet.local/zones/" + dir);
      for (const [index, [name, actions, answer]] of tests.entries()) {
        await click(".feud-member-grid button:nth-child(" + (index + 1) + ")");
        await wait(350);
        assert(await js("document.querySelector('.ring-toy img').naturalWidth>0"), name);
        if (name === "rico")
          await js(
            "var slider=document.querySelector('.ring-toy input'); slider.value=31; slider.dispatchEvent(new Event('input'))",
          );
        for (const i of actions) await js("document.querySelectorAll('.ring-toy button')[" + (i - 1) + "].click()");
        assert((await js("document.querySelector('.ring-toy output').textContent")).includes(answer), name);
        await capture(name);
        await click(".feud-member header button");
        await wait(300);
      }
      await capture(dir);
    }
    console.log("BARN_WAR_OK");
    app.exit(0);
  } catch (err) {
    console.error(err);
    app.exit(1);
  }
});
