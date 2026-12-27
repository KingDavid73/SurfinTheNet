const { app, BrowserWindow } = require("electron");
const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");
const assert = require("node:assert/strict");
const root = path.resolve(__dirname, "..");
app.setPath("userData", fs.mkdtempSync(path.join(os.tmpdir(), "movies-")));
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
      flags: { radio_correction: true },
      infection: { cleanupComplete: true, level: 0 },
    };
    await load();
    await js(`localStorage.setItem("surfin-save", JSON.stringify(${JSON.stringify(calendar)}))`);
    await load();

    await click('.desktop-icons [data-open="browser"]');
    const { buildSync } = require("esbuild");
    const code = buildSync({
      entryPoints: ["src/pages.ts"],
      write: false,
      bundle: true,
      format: "esm",
      define: {
        "import.meta.url": JSON.stringify(require("node:url").pathToFileURL(path.join(root, "src/pages.ts")).href),
      },
    }).outputFiles[0].text;
    const { pages } = await import("data:text/javascript;base64," + Buffer.from(code).toString("base64"));
    const owners = [...fs.readFileSync("src/movies.ts", "utf8").matchAll(/^reel\(\s*"([^"]+)"/gm)].map(
      (match) => match[1],
    );
    assert.equal(owners.length, 41);
    const homes = owners.map((owner) => [
      owner,
      Object.values(pages)
        .filter((p) => p.ownerId === owner)
        .map((p) => p.url),
    ]);
    const match = [0, 6, 1, 4, 2, 7, 3, 5];
    const wins = {
      subbass_simon: [16, 17, 21, 24],
      prismpilot_aya: [0, 0, 0, 0, 1, 1, 2],
      blipzo_believer_88: [3, 2, 0, 1],
      tapeattic_tess: [0, 0, 0, 1, 1],
      bunbrigade_bea: [1, 7, 13, 14, 15, 9, 3, 4, 3, 9, 15, 21, 22, 23, 17],
      mapmouse_mina: [
        1, 2, 9, 10, 11, 4, 5, 6, 5, 4, 11, 10, 9, 16, 15, 14, 21, 28, 29, 30, 31, 32, 25, 32, 33, 34, 27, 20,
      ],
      quarter_queen: [6, 12, 18, 12, 13, 14, 8, 2, 3, 4, 5, 11, 5, 4, 3, 2, 8, 14, 20, 21, 27, 28, 29, 23],
      hamcam_hal: [6, 12, 6, 0, 1, 2, 8, 14, 15, 16, 10, 4, 5, 4, 10, 16, 22, 23, 17],
      deepdelver_dot: [1, 3, 0, 2, 1],
      mossmunch_mel: [0, 1, 1],
      railroad_lenny: [2, 0, 1, 3],
      country_cass: [2, 3, 0, 1],
      road_hog_ron: [0, 1, 2],
      chip_bytebarn: [0, 1, 2, 5],
      lagmaster_99: [2, 3],
      toni_pizza: Array(12).fill(2),
      petal_pat: Array(7).fill(1),
      catnap_carla: match,
      rewind_riley: match,
      grandma_dot: match,
      bubble_babs: match,
      velvet_mage: [1, 0],
      player_four: [0, 5, 7],
      gurgle_gus: [1, 3, 5, 7],
      faxmoth_13: [2, 4, 6],
      crankcase_cole: [0, 2, 1, 1, 1, 1, 2, 0, 0, 2],
      fetchquest_ray: [1, 2, 0, 0, 0, 2, 1, 1, 1, 1, 1, 1, 2],
      major_munch: [1, 1, 2, 1, 1, 1, 2, 0, 0, 0, 0, 0, 0, 2],
    };
    // Observe timer cleanup as the app replaces a playing page.
    const failures = [];
    let timed=0;
    win.webContents.on("console-message", (_event, level, message) => {
      if (level === 3 && /Uncaught/.test(message)) failures.push(message);
    });
    for (const [owner, urls] of homes) {
      const url = urls.find((u) => u.endsWith("/home"));
      await js(
        `document.querySelector('#orbit-address').value=${JSON.stringify(url)};document.querySelector('.address-form').requestSubmit()`,
      );
      await wait(380);
      const report = await js(`(() => {
        const el=document.querySelector("member-movie"),root=el?.shadowRoot;
        if(el?.dataset.movie!==${JSON.stringify(owner)})return 'missing '+document.querySelector('#orbit-address').value;
        const btn=s=>root.querySelector(s);
        if(!btn("section"))btn("[data-power]").click();
        btn("[data-reset]").click();
        const keys=${JSON.stringify(wins[owner] ?? [])};
        for(const k of keys) {
          const b=btn('[data-k="'+k+'"]');if(!b)return "missing key "+k;b.click();
        }
        if(keys.length&&!btn("[data-won]"))return btn("output")?.textContent||"no win";
        if (window.previousMovie?.timer) return "previous loop still playing";
        if(btn(".bank")){
          btn("[data-play]").click();
          if(!el.timer || !btn(".pulse"))return "sequencer failed to start";
          window.previousMovie=el;
        }
        if(!keys.length) {
          const first=btn("[data-k], [data-timing]");if(!first)return "no controls";first.click();
          if(btn("[data-undo]").disabled)return "no undo";
          btn("[data-undo]").click();
          first.matches("[data-k]")&&btn("[data-k]").click();
          btn("[data-play]")?.click();
        }
        el.scrollIntoView({block:"center"});
        if(!el.offsetHeight||btn("section").scrollWidth>btn("section").clientWidth+2)return "size";
        return "";
      })()`);
      if (report) failures.push([owner, report]);
      if (await js('!!document.querySelector("member-movie")?.shadowRoot.querySelector("[data-timing]")')) {
        const landed=await js(`(async()=>{
          const root=document.querySelector("member-movie").shadowRoot;
          const started=performance.now();
          while(performance.now()-started<9000){
            const slot=root.querySelector(".slot").getBoundingClientRect();
            const sprite=root.querySelector(".race span").getBoundingClientRect();
            const center=sprite.left+sprite.width/2;
            if(center>slot.left && center<slot.right)root.querySelector("[data-timing]").click();
            if(root.querySelector("[data-won]"))return true;
            await new Promise(resolve=>setTimeout(resolve,32));
          }
          return false;
        })()`);
        assert(landed, owner+" never entered target");
        timed++;
      }
      if (
        [
          "prismpilot_aya",
          "subbass_simon",
          "rookie_rayna",
          "mossmunch_mel",
          "chip_bytebarn",
          "deckwrecker_dee",
        ].includes(owner)
      ) {
        await wait(220);
        fs.mkdirSync("artifacts", { recursive: true });
        fs.writeFileSync("artifacts/movie-" + owner + ".png", (await win.webContents.capturePage()).toPNG());
      }
    }
    assert.deepEqual(failures, []);
    assert.equal(timed,3);
    console.log("MOVIES_OK", homes.length, "pages", Object.keys(wins).length+timed, "solutions");
    app.exit(0);
  } catch (e) {
    console.error(e);
    app.exit(1);
  }
});
