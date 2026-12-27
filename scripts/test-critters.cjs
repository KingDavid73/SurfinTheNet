const { app, BrowserWindow } = require("electron");
const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");
const assert = require("node:assert/strict");
const root = path.resolve(__dirname, "..");
app.setPath("userData", fs.mkdtempSync(path.join(os.tmpdir(), "critters-")));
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
        path.join(root, "artifacts", "critters-" + name + ".png"),
        (await win.webContents.capturePage()).toPNG(),
      );
    const body = () => js("document.body.innerText");

    const nav = async (url) => {
      await js(
        `document.querySelector('#orbit-address').value=${JSON.stringify(url)};document.querySelector('.address-form').requestSubmit()`,
      );
      await wait(400);
    };

    const capture = async (name, sel) => {
      if (sel) await js(`document.querySelector('${sel}').scrollIntoView({block:'center'})`);
      await wait(600);
      await snap(name);
    };

    fs.mkdirSync(path.join(root, "artifacts"), { recursive: true });
    await load();
    await nav("web://home");

    await js(
      `(()=>{const s=JSON.parse(localStorage.getItem('surfin-save')||'{}');s.storyPhase=7;localStorage.setItem('surfin-save',JSON.stringify(s))})()`,
    );
    await load();
    await nav("web://home");
    const z = "web://freshorbit.zone/users/rerunzack/home";
    await nav(z);
    await capture("letter");
    await click('[data-step="-1"]');
    assert.match(await body(), /16 \/ 16/);
    await click('[data-step="0"]');
    for (let i = 0; i < 7; i++) await click('[data-step="1"]');
    assert.match(await body(), /THERE/);
    await capture("school", ".zack-cabinet");
    for (const k of ["lid", "bass", "cactus", "moth", "pad", "bog", "shoe", "slice"]) {
      await nav(z);
      await click("[data-pick=" + k + "]");
      assert(await js("document.querySelector('.zack-screen img').naturalWidth>0"));
      await click("[data-source=" + k + "] button");
      await wait(350);
      const focus = {
        bog: ".bog-post",
        lid: ".trail-fork",
        bass: ".mix-console",
        cactus: ".cass-strings",
        moth: ".prism-selector",
      };
      await capture(k, focus[k]);
      if (k === "bass") {
        const photos = () =>
          js("Array.from(document.querySelectorAll('.mix-deck figure:first-child img'), img => img.alt).join('/')");
        const start = await photos();
        for (const side of [1, 2]) await click(".mix-deck:nth-child(" + side + ") .flip-record");
        assert.notEqual(await photos(), start);
        await capture("flip", ".simon-sampler-rack");
        for (const side of [1, 2]) await click(".mix-deck:nth-child(" + side + ") .flip-record");
        assert.equal(await photos(), start);
      }
      if (k === "moth") {
        for (const color of ["azure", "citrine", "viridian", "violet", "rose"]) {
          await click("[data-fandom-tab=" + color + "]");
          assert(await js("document.querySelector('[data-fandom-panel=" + color + "]').offsetWidth>0"), color);
        }
      }
      const content = {
        lid: ".fern-stop",
        bass: ".simon-sampler-rack",
        cactus: ".country-radio",
        moth: ".prism-flight",
      };
      if (content[k]) await capture(k + "-body", content[k]);
      assert(await js("!!document.querySelector('.c-" + k + " img')"), k);
      const hops = await js("Array.from(document.querySelectorAll('[data-hb-hop]'),b=>b.dataset.hbHop)");
      for (const hop of hops) {
        await click('[data-hb-hop="' + hop + '"]');
        assert(await js("document.activeElement.matches(" + JSON.stringify(hop) + ")"), k + " " + hop);
      }
      if (k === "slice") {
        await click(".squidney");
        assert.equal(await js("document.querySelector('#orbit-address').value"), "web://cosmiccrust.biz/alienclub");
      }
    }
    console.log("CRITTERS_OK");
    app.exit(0);
  } catch (e) {
    console.error(e.message.slice(0, 400), e.stack.slice(-300));
    app.exit(1);
  }
});
