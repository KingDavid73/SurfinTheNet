const { app, BrowserWindow } = require("electron");
const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");
const assert = require("node:assert/strict");
const root = path.resolve(__dirname, "..");
app.setPath("userData", fs.mkdtempSync(path.join(os.tmpdir(), "deskware-")));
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
    const calendar = {
      version: 18,
      playerName: "Reader",
      storyPhase: 7,
      gameTime: "2000-01-31T23:59:59",
      phaseReachedAt: { 2: "1999-12-18T12:00:00", 4: "2000-01-01T12:00:00" },
      flags: {
        radio_correction: true,
        shift_started: true,
        shift_answered: true,
        shift_routed: true,
        shift_aligned: true,
        shift_closed: true,
      },
      infection: { cleanupComplete: true, level: 0 },
    };
    await load();
    await js(`localStorage.setItem("surfin-save", JSON.stringify(${JSON.stringify(calendar)}))`);
    await load();

    const code = require("esbuild").buildSync({
      stdin: {
        contents: 'export * from "./src/deskware.ts";export * from "./src/neighborhood.ts"',
        resolveDir: root,
      },
      bundle: true,
      write: false,
      format: "esm",
      define: {
        "import.meta.url": JSON.stringify(
          require("node:url").pathToFileURL(path.join(root, "src/deskware.ts")).href,
        ),
      },
    }).outputFiles[0].text;
    const { treats, publishedStories } = await import(
      "data:text/javascript;base64," + Buffer.from(code).toString("base64")
    );
    const prints = publishedStories(calendar);
    const wins = {
      prismpilot_aya: ["fanverse.zone/users/prismpilotaya", [0, 0, 0, 0, 1, 1, 2]],
      subbass_simon: ["soundwave.zone/users/subbasssimon", [16, 17, 21, 24]],
      mossmunch_mel: ["fanverse.zone/users/mossmunchmel", [0, 1, 1]],
      lagmaster_99: ["gamegrid.zone/users/lagmaster99", [2, 3]],
    };
    const capture = async (name) => {
      await wait(260);
      fs.mkdirSync("artifacts", { recursive: true });
      fs.writeFileSync("artifacts/deskware-" + name + ".png", (await win.webContents.capturePage()).toPNG());
    };
    const nav = async (url) => {
      await js(
        `document.querySelector('#orbit-address').value=${JSON.stringify(url)};document.querySelector('.address-form').requestSubmit()`,
      );
      await wait(350);
    };
    const settings = '.desktop-icons [data-open="settings"]';
    await click(settings);
    assert.equal(await js('document.querySelectorAll("[data-setting=cursor]").length'), 2);
    await click('[data-close="settings"]');
    await click('.desktop-icons [data-open="browser"]');
    await nav("web://nightsignal.net/home");
    await click('[data-download-cursor="cursor-17"]');
    const failures = [];
    for (const t of treats) {
      const [kind, id] = t.where.split(":");
      const photo = kind === "print";
      const win = kind === "win";
      const url = photo
        ? prints.find((p) => p.id === id).pageUrl
        : win
          ? "web://" + wins[id][0] + "/home"
          : t.where;
      await nav(url);
      if (photo) await click('[data-post-id="' + id + '"] .member-print summary');
      if (win) {
        assert(
          await js(`(()=>{
          const root=document.querySelector("member-movie")?.shadowRoot;
          if(!root||root.querySelector('[data-deskware]'))return false;
          root.querySelector("[data-power]").click();
          for(const k of ${JSON.stringify(wins[id][1])})root.querySelector('[data-k="'+k+'"]').click();
          return true;
        })()`),
          id,
        );
      }
      const find = win ? 'document.querySelector("member-movie").shadowRoot' : "document";
      const btn = find + ".querySelector('[data-deskware=\"" + t.id + "\"]')";
      const found = await js(`(async()=>{
        const el=${btn};
        if(!el||!el.getBoundingClientRect().width)return "missing "+document.querySelector("#orbit-address").value;
        const img=el.closest("aside").querySelector("img");
        if(img)await img.decode();
        if(img && !img.naturalWidth)return "art";
        el.scrollIntoView({block:"center"});
        return "";
      })()`);
      if (found) {
        failures.push([t.id, found]);
        continue;
      }
      if (["club-modem", "club-prism", "club-diner"].includes(t.id)) await capture(t.id);
      await js(btn + ".click()");
      await wait(100);
      if (!(await js(btn + '?.textContent.includes("Use now")'))) failures.push([t.id, "missing after download"]);
      if (t.id === "club-frequency") await js(btn + ".click()");
    }
    console.log("missing", JSON.stringify(failures));
    await click(settings);
    const choose = async (id) => click('[data-setting][value="' + id + '"]');
    for (const id of ["club-moth", "cursor-26", "club-cherry"]) await choose(id);
    await click("[data-appliance-home]");
    await js('document.querySelector(".toast-dismiss")?.click()');
    await capture("installed");
    await load();
    assert(
      await js(
        'document.querySelector(".desktop").matches(".wallpaper-club-frequency.compact-launcher.member-pointer.theme-club-cherry")',
      ),
    );
    assert(await js('!!document.querySelector(".desk-pal.club-moth")'));
    assert(await js('getComputedStyle(document.querySelector(".desktop-icons button")).cursor.includes("svg")'));
    await click(settings);
    await capture("settings");
    await js(`document.querySelector('[data-setting][value="cursor-26"]').scrollIntoView({block:"center"})`);
    await capture("cursors");
    await click("[data-compact]");
    assert(await js('!document.querySelector(".compact-launcher")'));
    assert.deepEqual(failures, []);
    assert.equal(treats.length, 38);
    assert.equal(await js('document.querySelectorAll("[data-setting=cursor]").length'), 16);
    for (const t of treats) assert(await js(`!!document.querySelector('[data-setting][value="${t.id}"]')`), t.id);
    await js(
      `localStorage.setItem("surfin-save",JSON.stringify({version:18,playerName:"Original",settings:{cursor:"cursor-06"}}))`,
    );
    await load();
    await click(settings);
    assert(await js(`document.querySelector('[data-setting="cursor"][value="cursor-06"]')?.checked`));
    assert.equal(await js('document.querySelectorAll("[data-setting=cursor]").length'), 3);
    console.log("DESKWARE_OK", treats.length, "downloads, original pointer, desktop layout and reload");
    app.exit(0);
  } catch (e) {
    console.error(e);
    app.exit(1);
  }
});
