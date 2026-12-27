const { app, BrowserWindow } = require("electron");
const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");
const assert = require("node:assert/strict");
const root = path.resolve(__dirname, "..");
app.setPath("userData", fs.mkdtempSync(path.join(os.tmpdir(), "porch-")));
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
        path.join(root, "artifacts", "porch-" + name + ".png"),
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
    await js(`window.samplesPlayed=0;window.sampleErrors=[];window.addEventListener('error',e=>sampleErrors.push(e.message));
     const startBuffer=AudioBufferSourceNode.prototype.start;
     AudioBufferSourceNode.prototype.start=function(...args){ if(this.buffer?.sampleRate===22050){
       samplesPlayed++;
       const peak=Math.max(...this.buffer.getChannelData(0).map(Math.abs));
       if(!(peak>0 && peak<1))sampleErrors.push("invalid peak "+peak);
     }return startBuffer.apply(this,args);};true;`);
    const listen = async () => {
      const keys = await js("Array.from(document.querySelectorAll('[data-sample]'),b=>b.dataset.sample)");
      assert(keys.length >= 2);
      for (const key of keys) {
        const previous = await js("document.querySelector('[data-audition] output').textContent");
        await click('[data-sample="' + key + '"]');
        assert.notEqual(previous, await js("document.querySelector('[data-audition] output').textContent"), key);
      }
    };
    for (const [dir, count] of [
      ["cozy", 6],
      ["soundwave", 6],
    ]) {
      const hub = "web://orbitnet.local/zones/" + (dir === "cozy" ? "cozycommons" : dir);
      await nav(hub);
      const cards = await js(`Array.from(document.querySelectorAll(".${dir}-member-card"),b=>b.classList[1])`);
      assert.equal(cards.length, count);
      for (const cls of cards) {
        const name = cls.slice(7);
        const selector = "." + dir + "-member-card." + cls;
        assert(
          await js(
            `(()=>{const b=document.querySelector('${selector}'); b.focus();return b.querySelector('.porch-art').offsetWidth>0})()`,
          ),
          name + " badge",
        );
        await click(selector);
        await capture(name);
        const result = await js(`(async()=>{
        const p=document.querySelector('main.page');
        const im=p.querySelector('.porch-art img');
        if(!im)return [p.className];
        await im.decode();
        const bad=[];
        if(!im.offsetWidth||im.naturalWidth!==112)bad.push('art');
        for(const jump of p.querySelectorAll('[data-hb-hop]')){
          jump.click();
          if(!document.activeElement.matches(jump.dataset.hbHop))bad.push(jump.dataset.hbHop);
        }
        for (const d of p.querySelectorAll('.seed-box details,.fort-post details,.hem-pocket,.tom-blind')){
          d.querySelector("summary").click();
          if(!d.open)bad.push("details");
        }
        for(const item of p.querySelectorAll('.tom-blind input,.pam-card button,.seed-share button'))item.click();
        if(p.querySelector('.tom-blind')&&!p.querySelector('.tom-blind p').offsetWidth)bad.push('shutters');
        if(p.querySelector('.pam-card')&&!p.querySelector('.pam-card output').textContent.includes("coffee"))bad.push("quilt");
        if(p.querySelector('.seed-share')&&!p.querySelector('.seed-share output').textContent.includes("marigold"))bad.push('garden');
        const b=p.closest('.browser-page-scale'),size=b.className;
        for(const type of ['medium','extra-large']){
          b.className='browser-page-scale text-'+type;
          if(b.scrollWidth>b.clientWidth+2)bad.push(type);
        }
        b.className=size;
        return bad;
      })()`);
        assert.deepEqual(result, [], name + " " + JSON.stringify(result));
        if (dir === "soundwave") await listen();
        if (name === "boyband") {
          for (const key of ["step", "point", "jacket", "turn"]) await click('[data-sample="' + key + '"]');
          assert(await js("document.querySelector('.steph-pager output').textContent.includes('ALL FOUR')"));
        }
        if (name === "rap") {
          await click(".rico-listening-guide button");
          await capture("guide");
          await listen();
          await click(".rico-compare .hb-hop");
          assert(await js("document.activeElement.matches('.rico-byte-barn-pick')"));
          await click(".rico-deep-cuts footer [data-nav]");
        }
        if (name === "juniper") await nav(hub);
        else await click(`main.page [data-nav="${hub}"]`);
      }
      await js("document.querySelector('.member-page-directory').scrollIntoView({block:'start'})");
      await capture(dir);
    }
    assert.equal(await js("samplesPlayed"), 24);
    assert.deepEqual(await js("sampleErrors"), []);
    for (const value of ["reduce", "no-preference"]) {
      await win.webContents.debugger.sendCommand("Emulation.setEmulatedMedia", {
        features: [{ name: "prefers-reduced-motion", value }],
      });
      await wait(350);
      const images = await js(
        "Array.from(document.querySelectorAll('main .porch-art img'),im=>im.naturalWidth&&im.currentSrc)",
      );
      assert.equal(images.length, 6);
      assert(images.every((url) => url && url.includes(value === "reduce" ? "png" : "gif")));
    }
    win.webContents.debugger.detach();
    console.log("PORCH_RADIO_OK");
    app.exit(0);
  } catch (e) {
    console.error(e.message.slice(0, 400), e.stack.slice(-300));
    app.exit(1);
  }
});
