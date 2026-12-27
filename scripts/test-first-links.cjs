const { app, BrowserWindow } = require("electron");
const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");
const assert = require("node:assert/strict");
const root = path.resolve(__dirname, "..");
app.setPath("userData", fs.mkdtempSync(path.join(os.tmpdir(), "first-links-")));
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
        path.join(root, "artifacts", "first-links-" + name + ".png"),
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
    const check = async (page, key, shot) => {
      await wait(300);
      const info = await js(`(async()=>{
        const b=document.querySelector('.browser-page-scale'),p=b.querySelector('.${page}');
        if (!p) return b.querySelector('main')?.className;
        const anchor=p.querySelector('[data-movie-after]');
        if(anchor && !anchor.nextElementSibling?.matches('member-movie'))return 'missing movie';
        const art=Array.from(p.querySelectorAll('img'));
        await Promise.all(art.map(im=>im.decode().catch(()=>{})));
        return [b.scrollWidth-b.clientWidth,art.filter(im=>!im.naturalWidth).map(im=>im.alt),
          !${!!key} || p.querySelector('.clip-${key} img')?.getBoundingClientRect().width>0];
      })()`);
      assert.deepEqual(info, [0, [], true], page + " " + JSON.stringify(info));
      if (shot) await capture(shot);
    };
    await wait(800);
    await nav("web://rainbow.gdn/guestbook");
    await wait(500);
    await check("guestbook-page", "ghostwriter", "book");
    await click('.guestbook-page [data-nav="web://rainbow.gdn/home"]');
    await click('.rainbow-sidebar [data-nav$="/about"]');
    await check("about-page", "pearls", "about");
    await nav("web://rainbow.gdn/home");
    await check("rainbow-garden-page", "wildflowers", "garden");
    assert(
      await js(`document.querySelector('.rainbow-sidebar [data-nav$="/modem"]').getBoundingClientRect().bottom
      <= document.querySelector('.browser-viewport').getBoundingClientRect().bottom`),
      "Cat Corner below the fold",
    );
    await click('.rainbow-sidebar [data-nav$="/modem"]');
    await check("cat-page", "dialtone", "cat");
    await click(".cat-news [data-nav]");
    await check("old-page", null, "test");
    await click('.old-page [data-nav$="/fieldlog"]');
    await check("fieldlog-page", "wavefile", "log");
    await click('.pending-log [data-nav$="/orbit"]');
    await check("orbit-hole-page", "spudnik", "hole");
    await click('.raven-bottom-nav [data-nav$="/home"]');
    await check("raven-void-desk", null, "void");
    await click('.grave-row [data-nav$="/links"]');
    await check("raven-links-page", "spikes");
    await click('.raven-bottom-nav [data-nav$="/files"]');
    await check("raven-files-page", "volts");
    await nav("web://nightsignal.net/home");
    await check("signal-station-page", "onair", "radio");
    await click('.band-keys [data-nav$="/archive"]');
    await check("archive-page", "tapeworm", "archive");
    await click(".featured-file [data-download]");
    assert(await js("JSON.parse(localStorage.getItem('surfin-save')).downloads.some(f=>f.id==='signal-note')"));
    await nav("web://bytebarn.com/home");
    await check("computer-page", "screwloose", "barn");
    await click('.bytebarn-nav [data-nav$="/systems"]');
    await check("bytebarn-systems-page", "screwloose");
    await click('.bytebarn-nav [data-nav$="/software"]');
    await check("bytebarn-software-page", "screwloose");
    await click('.bytebarn-nav [data-nav$="/service"]');
    await check("bytebarn-service-page", "screwloose");
    await nav("web://pawsnclaws.net/home");
    await check("pets-page", "mouse", "paws");
    await click('.paws-nav [data-nav$="/adoption"]');
    await check("paws-adoption-page");
    await click('.paws-nav [data-nav$="/departments"]');
    await check("paws-departments-page");
    await click('.paws-nav [data-nav$="/photos"]');
    await check("paws-photos-page");
    console.log("FIRST_LINKS_OK");
    app.exit(0);
  } catch (e) {
    console.error(e.message.slice(0, 400), e.stack.slice(-300));
    app.exit(1);
  }
});
