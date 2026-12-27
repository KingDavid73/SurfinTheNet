const { app, BrowserWindow } = require("electron");
const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");
const assert = require("node:assert/strict");
const root = path.resolve(__dirname, "..");
app.setPath("userData", fs.mkdtempSync(path.join(os.tmpdir(), "curb-")));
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
        path.join(root, "artifacts", "curb-" + name + ".png"),
        (await win.webContents.capturePage()).toPNG(),
      );

    const nav = async (url) => {
      await js(
        `document.querySelector('#orbit-address').value=${JSON.stringify(url)};document.querySelector('.address-form').requestSubmit()`,
      );
      await wait(400);
    };

    const capture = async (name) => {
      win.webContents.invalidate();
      await wait(650);
      await snap(name);
    };

    fs.mkdirSync(path.join(root, "artifacts"), { recursive: true });
    await load();
    win.webContents.debugger.attach();
    await win.webContents.debugger.sendCommand("Emulation.setFocusEmulationEnabled", { enabled: true });
    for (const [dir, count] of [
      ["xtreme", 7],
      ["yesterday", 6],
    ]) {
      const hub = "web://orbitnet.local/zones/" + dir;
      await nav(hub);
      const cards = await js(`Array.from(document.querySelectorAll(".${dir}-member-card"),b=>b.classList[1])`);
      assert.equal(cards.length, count);
      for (const cls of cards) {
        const name = cls.slice(7);
        const selector = "." + dir + "-member-card." + cls;
        assert(
          await js(
            `(()=>{const b=document.querySelector('${selector}'); b.focus();return b.querySelector('.curb-gif').offsetWidth>0})()`,
          ),
          name + " badge",
        );
        await click(selector);
        await capture(name);
        const result = await js(`(async()=>{
        const p=document.querySelector('main.page');
        const im=p.querySelector('.curb-gif img');
        if(!im)return [p.className];
        await im.decode();
        const bad=[];
        if(!im.offsetWidth||im.naturalWidth!==112)bad.push('art');
        for(const jump of p.querySelectorAll('[data-hb-hop]')){
          jump.click();
          if(!document.activeElement.matches(jump.dataset.hbHop))bad.push(jump.dataset.hbHop);
        }
        for(const choice of p.querySelectorAll('[data-flip] button')){
          const out=p.querySelector('[data-flip] output');
          const initial=out.textContent;
          choice.click();
          if(out.textContent===initial||choice.getAttribute('aria-pressed')!=='true')bad.push('flip');
        }
        for(const detail of p.querySelectorAll('.wet-print,.pit-board,.viktor-post,.lemon-help,.dot-oven,.hal-exhibit details')){
           detail.querySelector('summary').click();if(!detail.open)bad.push('detail');
        }
        const b=p.closest('.browser-page-scale'),size=b.className;
        for(const type of ['medium','extra-large']){
          b.className='browser-page-scale text-'+type;
          if(b.scrollWidth>b.clientWidth+2)bad.push(type);
        }
        b.className=size;
        return bad;
      })()`);
        assert.deepEqual(result, [], name + " " + JSON.stringify(result));
        if (name === "lenny") {
          await click(".depot-panel button:last-child");
          assert(await js("document.querySelector('.depot-panel output').textContent.includes('breathing')"));
          await click(".depot-panel button:first-child");
          await click(".depot-panel button:nth-child(2)");
          assert(await js("document.querySelector('.depot-panel output').textContent.includes('Pretzel Freight')"));
        }
        if (name === "nico") {
          for (const step of [-1, 1, 1, 1]) await click(`[data-step="${step}"]`);
          assert(await js("!!document.querySelector('.tape-sign').offsetWidth"));
          await click(".nico-tape [data-nav]");
          assert(await js("!!document.querySelector('.dee-page')"));
          await click(".wet-print summary");
          await click(".wet-print [data-nav]");
          assert(await js("!!document.querySelector('.nico-page')"));
        }
        if (name === "ollie") {
          const read = "document.querySelector('.ollie-lab output').textContent";
          const a = await js(read);
          await click(".ollie-lab button");
          assert.notEqual(a, await js(read));
        }
        await click(`main.page [data-nav="${hub}"]`);
      }
      await js("document.querySelector('.member-page-directory').scrollIntoView({block:'start'})");
      await capture(dir);
    }
    for (const value of ["reduce", "no-preference"]) {
      await win.webContents.debugger.sendCommand("Emulation.setEmulatedMedia", {
        features: [{ name: "prefers-reduced-motion", value }],
      });
      await wait(350);
      const images = await js(
        "Array.from(document.querySelectorAll('main .curb-gif img'),im=>im.naturalWidth&&im.currentSrc)",
      );
      assert.equal(images.length, 6);
      assert(images.every((url) => url && url.includes(value === "reduce" ? "png" : "gif")));
    }
    win.webContents.debugger.detach();
    console.log("CURB_DEPOT_OK");
    app.exit(0);
  } catch (e) {
    console.error(e.message.slice(0, 400), e.stack.slice(-300));
    app.exit(1);
  }
});
