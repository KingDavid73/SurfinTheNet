const { app, BrowserWindow } = require("electron");
const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");
const assert = require("node:assert/strict");
const root = path.resolve(__dirname, "..");
app.setPath("userData", fs.mkdtempSync(path.join(os.tmpdir(), "shrines-")));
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
        path.join(root, "artifacts", "shrines-" + name + ".png"),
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
    const fan = "web://fanverse.zone/users/";
    const trip = "web://freshorbit.zone/users/";
    await nav(fan + "deepdelverdot/home");
    assert.equal(await js("document.querySelectorAll('.mine-lift button').length"), 5);
    await js(
      "const save=JSON.parse(localStorage.getItem('surfin-save'));save.storyPhase=7;localStorage.setItem('surfin-save',JSON.stringify(save))",
    );
    await load();
    await nav("web://orbitnet.local/zones/newcomers");
    assert.equal(await js("document.querySelectorAll('.newcomer-member-directory > div > button').length"), 5);
    await nav("web://orbitnet.local/zones/fanverse");
    await capture("hub");
    assert(
      await js(
        "document.querySelectorAll('.fandom-member-card strong').length >=6 && Array.from(document.querySelectorAll('.fandom-member-card strong')).every(e=>e.offsetWidth>130)",
      ),
    );
    for (const [name, stamp] of Object.entries({
      mossmunchmel: null,
      blipzobeliever88: "kiosk",
      tapeattictess: "forecast",
      prismpilotaya: "refraction",
      deepdelverdot: "prospector",
      mapmousemina: "mapmouse",
      tapedeckkeesha: "royal",
      linklily: "fieldtrip",
      rookierayna: "helpme",
      rerunzack: "broken",
    })) {
      await nav((["royal", "fieldtrip", "helpme", "broken"].includes(stamp) ? trip : fan) + name + "/home");
      await capture(name);
      const hops = await js("Array.from(document.querySelectorAll('main.page [data-hb-hop]'),b=>b.dataset.hbHop)");
      assert(hops.length, name);
      if (stamp) assert(await js(`document.querySelector('.doodle-${stamp} img')?.naturalWidth===96`), name);
      assert(
        await js(
          "document.querySelector('.browser-page-scale').scrollWidth<=document.querySelector('.browser-page-scale').clientWidth+2",
        ),
        name,
      );
      for (const hop of new Set(hops)) {
        await js(`document.querySelector('[data-hb-hop="${hop}"]').click()`);
        assert(await js(`document.activeElement.matches('${hop}')`), hop);
      }
      if (stamp === "refraction") {
        await click(".prism-sixth-door");
        assert(await js("!!document.querySelector('.prism-sixth-file > div.open')"));
        await click(".prism-sixth-door");
      }
      if (stamp === "prospector") {
        assert.equal(await js("document.querySelectorAll('.mine-lift button').length"), 15);
        await click(".gemwell-specimen");
        assert(await js("document.querySelector('.gemwell-specimen').ariaExpanded==='true'"));
      }
      if (stamp === "helpme") {
        await click(".rayna-test input");
        assert(await js("document.querySelector('.rayna-copy').offsetWidth===0"));
        await click(".rayna-test input");
        assert(await js("document.querySelector('.rayna-copy').offsetWidth>0"));
      }
      if (stamp === "mapmouse") {
        await click(".atlas-hotspot-glass-orchard");
        const notes = new Set();
        for (let i = 0; i < 12; i++) {
          await click(".atlas-pencil summary");
          notes.add(await js("document.querySelector('.atlas-pencil[open] p').innerText"));
          if (!i) await capture("plate");
          await click(".leaf-through button:last-child");
        }
        assert.equal(notes.size, 12);
        assert(await js("!!document.querySelector('.atlas-fragment-glass-orchard')"));
        await click(".leaf-through button:first-child");
        assert(await js("!!document.querySelector('.atlas-fragment-last-blank')"));
        await click(".atlas-back-seal");
        assert(await js("!!document.querySelector('.atlas-page')"));
      }
    }
    win.webContents.debugger.attach();
    for (const value of ["reduce", "no-preference"]) {
      await win.webContents.debugger.sendCommand("Emulation.setEmulatedMedia", {
        features: [{ name: "prefers-reduced-motion", value }],
      });
      await wait(300);
      const url = await js("document.querySelector('.doodle img').currentSrc");
      assert(url.includes(value === "reduce" ? "png" : "gif"), value);
    }
    win.webContents.debugger.detach();
    console.log("SHRINES_OK");
    app.exit(0);
  } catch (e) {
    console.error(e.message.slice(0, 400), e.stack.slice(-300));
    app.exit(1);
  }
});
