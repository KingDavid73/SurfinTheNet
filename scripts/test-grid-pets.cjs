const { app, BrowserWindow } = require("electron");
const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");
const assert = require("node:assert/strict");
const root = path.resolve(__dirname, "..");
app.setPath("userData", fs.mkdtempSync(path.join(os.tmpdir(), "gp-")));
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
        path.join(root, "artifacts", "gp-" + name + ".png"),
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
    const game = "web://orbitnet.local/zones/gamegrid";
    const pets = "web://orbitnet.local/zones/petplanet";
    await nav(game);
    assert.equal(await js("document.querySelectorAll('.gamegrid-member-card').length"), 6);
    await js(
      "const save=JSON.parse(localStorage.getItem('surfin-save'));save.storyPhase=7;localStorage.setItem('surfin-save',JSON.stringify(save))",
    );
    await load();
    for (const [hub, total] of [
      [game, 9],
      [pets, 6],
    ]) {
      await nav(hub);
      const dir = hub === game ? "gamegrid" : "petplanet";
      const members = await js(`Array.from(document.querySelectorAll(".${dir}-member-card"),b=>b.classList[1])`);
      assert.equal(members.length, total);
      await capture(dir);
      for (const cls of members) {
        const name = cls.slice("member-".length);
        const link = "." + dir + "-member-card." + cls;
        assert(
          await js(
            `(()=>{const b=document.querySelector('${link}'); b.focus();return b.querySelector('picture').offsetWidth>0})()`,
          ),
          name + " keyboard badge",
        );
        await click(link);
        await capture(name);
        const result = await js(`(async()=>{
          const p=document.querySelector('main.${name}-page');
          if(!p)return document.querySelector('main')?.className;
          const b=p.closest('.browser-page-scale');
          const im=p.querySelector('.member-loop img');
          await im.decode();
          const bad=[];
          const size=b.className;
          for(const type of ['medium','extra-large']){
            b.className='browser-page-scale text-'+type;
            if(b.scrollWidth>b.clientWidth+2)bad.push(type);
          }
          b.className=size;
          if(im.naturalWidth!==104||!im.offsetWidth)bad.push('image');
          for(const jump of p.querySelectorAll('[data-hb-hop]')){
            jump.click();
            if(!document.activeElement.matches(jump.dataset.hbHop))bad.push(jump.dataset.hbHop);
          }
          for(const button of p.querySelectorAll('[data-member-toy]')){
            const initial=button.nextElementSibling.textContent;
            button.click();
            if(initial===button.nextElementSibling.textContent)bad.push('toy');
          }
          return bad;
        })()`);
        assert.deepEqual(result, [], name + " " + JSON.stringify(result));
        if (name === "playerfour") {
          for (const vote of ["cute", "sad", "both"]) {
            await click('.four-poll input[value="' + vote + '"]');
            assert(await js(`document.querySelector('.moon-${vote}').offsetWidth>0`));
          }
        }
        if (dir === "petplanet") {
          await click(".pet-page-flourish summary");
          assert(
            await js("!!document.querySelector('.album-leaves') && !!document.querySelector('main details[open]')"),
          );
        }
        if (name === "sam") {
          await click(".sam-incident-file details summary");
          assert(await js("document.body.innerText.includes('Three spoons')"));
        }
        await click("main." + name + '-page > nav [data-nav="' + hub + '"]');
      }
    }

    for (const value of ["reduce", "no-preference"]) {
      await win.webContents.debugger.sendCommand("Emulation.setEmulatedMedia", {
        features: [{ name: "prefers-reduced-motion", value }],
      });
      await wait(350);
      const images = await js(
        "Array.from(document.querySelectorAll('main .member-loop img'),im=>im.naturalWidth&&im.currentSrc)",
      );
      assert.equal(images.length, 6);
      assert(images.every((url) => url && url.includes(value === "reduce" ? "png" : "gif")));
    }
    win.webContents.debugger.detach();
    console.log("GRID_PETS_OK");
    app.exit(0);
  } catch (e) {
    console.error(e.message.slice(0, 400), e.stack.slice(-300));
    app.exit(1);
  }
});
