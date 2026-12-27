const { app, BrowserWindow } = require("electron");
const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");
const assert = require("node:assert/strict");
const root = path.resolve(__dirname, "..");
app.setPath("userData", fs.mkdtempSync(path.join(os.tmpdir(), "gif-bin-")));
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
        path.join(root, "artifacts", "gif-bin-" + name + ".png"),
        (await win.webContents.capturePage()).toPNG(),
      );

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
    await nav("web://pixelpetal.design/home");
    await click(".dana-bin > summary");
    await js("document.querySelectorAll('.dana-bin details').forEach(d=>d.open=true)");
    await capture("dana", ".dana-bin");
    const names = await js("Array.from(document.querySelectorAll('.dana-bin figcaption'),c=>c.textContent).sort()");
    assert.equal(names.length, 24);
    for (const media of ["no-preference", "reduce"]) {
      if (!win.webContents.debugger.isAttached()) win.webContents.debugger.attach();
      await win.webContents.debugger.sendCommand("Emulation.setEmulatedMedia", {
        features: [{ name: "prefers-reduced-motion", value: media }],
      });
      await wait(350);
      const sources = await js(
        "Array.from(document.querySelectorAll('.dana-bin picture img'),im=>im.naturalWidth>0 && im.currentSrc)",
      );
      assert.equal(sources.length, 24);
      assert(
        sources.every((s) => s && s.includes(media === "reduce" ? "png" : "gif")),
        media,
      );
    }
    win.webContents.debugger.detach();
    for (const address of [
      "web://soundwave.zone/users/flannelmason/home",
      "web://soundwave.zone/users/rhymetaperico/home",
    ]) {
      await nav(address);
      const hops = await js("Array.from(document.querySelectorAll('[data-hb-hop]'),b=>b.dataset.hbHop)");
      assert(hops.length >= 3);
      for (const target of hops) {
        await click('[data-hb-hop="' + target + '"]');
        assert(await js("document.activeElement.matches(" + JSON.stringify(target) + ")"), target);
      }
    }
    await nav("web://barnraisers.zone/users/ben/index");
    await click(".feud-zine details summary");
    assert(await js("document.querySelector('.feud-zine details').open"));
    await click(".feud-member footer button");
    assert(await js("!!document.querySelector('.newcomer-ben')"));
    await win.setContentSize(1080, 1350);
    await win.loadFile(path.join(root, "assets/images/gif-bin/index.html"));
    await wait(400);
    assert.deepEqual(await js("Array.from(document.images,i=>i.src.split('/').pop()).sort()"), names);
    assert(await js("Array.from(document.images).every(img=>img.naturalWidth)"));
    await click("#zoom");
    await snap("catalog");
    await click("#stop");
    assert(await js("Array.from(document.images).every(img=>img.naturalWidth && img.src.endsWith('.png'))"));
    console.log("GIF_BIN_OK: catalogue, motion preferences, sampler, jumps and ring links.");
    app.exit(0);
  } catch (e) {
    console.error(e.message.slice(0, 400), e.stack.slice(-300));
    app.exit(1);
  }
});
