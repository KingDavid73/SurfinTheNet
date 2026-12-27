const { app, BrowserWindow } = require("electron");
const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");
const assert = require("node:assert/strict");
const root = path.resolve(__dirname, "..");
app.setPath("userData", fs.mkdtempSync(path.join(os.tmpdir(), "night-")));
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
        path.join(root, "artifacts", "night-" + name + ".png"),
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
    const back = "web://orbitnet.local/zones/backchannel";
    await nav(back);
    assert.equal(await js("document.querySelectorAll('.backchannel-member-card').length"), 2);
    await js(
      "const save=JSON.parse(localStorage.getItem('surfin-save'));save.storyPhase=3;localStorage.setItem('surfin-save',JSON.stringify(save))",
    );
    await load();
    for (const [hub, card, ids] of [
      [back, "backchannel", ["mira", "raven", "fax", "null"]],
      ["web://orbitnet.local/zones/newcomers", "newcomer", ["keesha", "ben", "lily", "rayna", "zack"]],
    ]) {
      await nav(hub);
      const links = await js(`Array.from(document.querySelectorAll('.${card}-member-card'),b=>b.dataset.nav)`);
      assert.equal(links.length, ids.length, JSON.stringify(links));
      for (const [i, id] of ids.entries()) {
        await click(`[data-nav="${links[i]}"]`);
        await wait(350);
        const result = await js(`(async()=>{
 const box=document.querySelector('.desk-${id}');
 if(!box)return document.querySelector("main")?.className;
 const img=box.querySelector('img');
 await img.decode();
 const bad=[];
 if(img.naturalWidth!==112)bad.push('art');
 for(const s of box.querySelectorAll('summary,input'))s.click();
 for(const b of box.querySelectorAll('[data-run]')){
 const o=box.querySelector('output'),v=o.textContent;b.click();if(o.textContent===v)bad.push('button');if(['align','hit'].includes(b.dataset.run))b.click();
 }
 if(box.querySelector('p')&&!box.querySelector('p:last-child')?.offsetWidth)bad.push('reveal');
 const scale=box.closest('.browser-page-scale'),orig=scale.className;
 for(const size of ['medium','extra-large']){
 scale.className='browser-page-scale text-'+size;
 if(scale.scrollWidth>scale.clientWidth+2)bad.push(size);
 }
 scale.className=orig;
 box.scrollIntoView({block:'center'});
 return bad;
 })()`);
        assert.deepEqual(result, [], id + " " + JSON.stringify(result));
        await capture(id);
        if (id === "ben") {
          await click(".desk-ben [data-run]");
          await click(".desk-ben [data-nav]");
          assert(await js("!!document.querySelector('.bob-page')"));
        }
        await nav(hub);
      }
    }
    console.log("NIGHT_MAIL_OK");
    app.exit(0);
  } catch (e) {
    console.error(e.message, e.stack.slice(-250));
    app.exit(1);
  }
});
