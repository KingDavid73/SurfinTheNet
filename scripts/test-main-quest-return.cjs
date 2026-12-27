const { app, BrowserWindow } = require("electron");
const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");
const assert = require("node:assert/strict");
const root = path.resolve(__dirname, "..");
app.setPath("userData", fs.mkdtempSync(path.join(os.tmpdir(), "quest-")));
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
        path.join(root, "artifacts", "quest-" + name + ".png"),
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

    const resume = async (corrected) => {
      await js(`(() => {
        const s = JSON.parse(localStorage.getItem("surfin-save"));
        s.storyPhase = 4;
        if (!s.journal.some(e=> e.id === "report")) {
          s.journal.push({id:"report",at:s.gameTime,text:"Posted."});
          s.directMessages.push({id:"mira-records",ownerId:"mira_917",author:"Mira_917",role:"owner",channel:"email",
            createdAt:s.gameTime,subject:"did anybody actually ask you?",text:"",linkUrl:"web://nightsignal.net/home",linkLabel:"Help Mira correct the poll"});
        }
        s.discoveredMysteries = ["glass_lake","morrow_five","quiet_county","adaptive_index"];
        Object.assign(s.flags, {continuity_console_unlocked:true, reports_compared:true, radio_correction:${corrected}});
        localStorage.setItem("surfin-save", JSON.stringify(s));
      })()`);
      await load();
      if (corrected) await nav("web://home");
    };
    await resume(false);
    await click('[data-close="browser"]');
    await click('.desktop-icons [data-open="mail"]');
    await click('[data-mail-folder="sent"]');
    await click('[data-direct-mail="sent-audit"]');
    await click('#mail-preview [data-mail-page]');
    const loggedHeadline = () => js("JSON.parse(localStorage.getItem('surfin-save')).journal.some(e => e.id === 'morning-bulletin')");
    assert(!(await loggedHeadline()), "Mail shortcut to the report logged an unseen headline");
    assert(await js(`!!document.querySelector('.audit-thread [data-nav="web://home"]')`));
    await click('.desktop-icons [data-open="mail"]');
    await click('[data-mail-folder="inbox"]');
    await click('[data-direct-mail="mira-records"]');
    await click('#mail-preview [data-mail-page="web://home"]');
    assert.match(await body(), /Nine in ten/);
    assert(await loggedHeadline(), "Opening the headline should add a journal entry");
    await click('[data-close="mail"]');
    await nav("web://legacy.orbitos.local/admin/continuity");
    await click("[data-check-welcome]");
    assert(await js("document.querySelector('#chat-transcript').innerText.includes('hey, you made it!')"));
    assert(!(await js("!!document.querySelector('[data-borrowed-name]')")));
    await click('[data-close="chat"]');
    await nav("web://archive.orbitnet.local/labs/findings");
    await click(".algorithm-archive-page details summary");
    await capture("cards", ".algorithm-archive-page details");
    const route = ".operator-route .story-url-chunk";
    assert(await js(`(() => {
      const address = document.querySelector("${route}");
      return address.textContent === "/admin/continuity" &&
        parseFloat(getComputedStyle(address).fontSize) >= 16 &&
        parseFloat(getComputedStyle(address.parentElement).fontSize) >= 14;
    })()`), "Operator directions are too small");
    await capture("operator", route);
    await resume(true);
    assert.match(await body(), /without asking anyone/);
    await click(".directory-audit-link");
    assert.match(await body(), /real mailbox/);
    await capture("reply", ".audit-thread article");
    await nav("web://nightsignal.net/home");
    await click(".tape-end [data-check-welcome]");
    assert(await js("!!document.querySelector('[data-borrowed-name]')"));
    await capture("receipt");
    console.log("RETURN_OK: the poll, audit and original OIM reflect the correction after reloading.");
    app.exit(0);
  } catch (e) {
    console.error(e.message.slice(0, 400), e.stack.slice(-300));
    app.exit(1);
  }
});
