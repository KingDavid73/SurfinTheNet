const { app, BrowserWindow } = require("electron");
const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");
const assert = require("node:assert/strict");
const root = path.resolve(__dirname, "..");
app.setPath("userData", fs.mkdtempSync(path.join(os.tmpdir(), "homepage-")));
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
        path.join(root, "artifacts", "homepage-" + name + ".png"),
        (await win.webContents.capturePage()).toPNG(),
      );
    const body = () => js("document.body.innerText");

    const saved = () => js('JSON.parse(localStorage.getItem("surfin-save"))');
    const editor = '[data-nav$="/me/edit"]';
    const post = "[data-build-home] [type=submit]";
    const fill = async (name, value) =>
      js(
        `(()=>{const f=document.querySelector('[data-build-home] [name="${name}"]');f.value=${JSON.stringify(value)};f.dispatchEvent(new Event("input",{bubbles:true}))})()`,
      );
    await load();
    await click("[data-my-page]");
    await click(editor);
    await fill("title", "Zine & Tonic");
    await fill("about", "<img src=x> I make tapes for my cat.");
    await fill("link", "quarter_queen");
    await fill("topic", "music");
    await fill("note", "Last night I heard my favorite DJ on the radio.");
    await click(".nap-key");
    await click("[data-sleep-cancel]");
    assert.equal(await js('document.querySelector("[name=title]").value'), "Zine & Tonic");
    await snap("editor");
    await click(post);
    assert.match(await body(), /Zine & Tonic/);
    assert(!(await js('document.querySelector(".my-site img") !== null')));
    assert.equal(await js('document.querySelectorAll(".signature").length'), 0);
    await click(".nap-key");
    assert.match(await body(), /My Page activity/);
    await click('[data-sleep-hours="3"]');
    await wait(1800);
    await click("[data-open-mine]");
    await wait(450);
    await snap("site");
    assert.match(await body(), /QTN/);
    assert.match(await body(), /held the phone/);
    await click('[data-home-jump="links"]');
    await click('[data-home-part="links"] [data-nav*="quarterqueen"]');
    await wait(400);
    await snap("neighbor");
    await click(".link-exchange button");
    assert.match(await body(), /Zine & Tonic/);
    await click('[data-thanks="quarter_queen"]');
    await click(editor);
    await fill("theme", "garden");
    await fill("note", "Kitten news.");
    await click(post);
    await click(".nap-key");
    await click('[data-sleep-hours="morning"]');
    await wait(1900);
    await load();
    await click("[data-my-page]");
    assert.match(await body(), /one paw/);
    assert.match(await body(), /Cue Ball/);
    assert.equal(await js('document.querySelectorAll(".hp-garden article").length'), 2);
    assert.equal((await saved()).homepage.notes.length, 2);
    await click('[data-home-jump="book"]');
    await wait(450);
    await snap("book");
    console.log("HOMEPAGE_OK editor, activity, cross-links, comments, re-theme, reload");
    app.exit(0);
  } catch (e) {
    console.error(e.message.slice(0, 360), e.stack.slice(-300));
    app.exit(1);
  }
});
