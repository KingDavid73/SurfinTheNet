const { app, BrowserWindow, ipcMain } = require("electron");
const fs = require("node:fs/promises");
const path = require("node:path");
const { AiService } = require("./ai-service.cjs");

const isAutomatedTest = process.env.SMOKE_TEST || process.env.STORY_SMOKE_TEST || process.env.AI_SMOKE_TEST || process.env.BOOT_SMOKE_TEST || process.env.COMMENT_SMOKE_TEST || process.env.UI_SMOKE_TEST || process.env.AMBIENT_SMOKE_TEST || process.env.SAFEGUARD_SMOKE_TEST || process.env.PACKAGE_SMOKE_TEST;

if (isAutomatedTest) {
  app.setPath("userData", path.join(app.getPath("temp"), `surfin-the-net-smoke-${process.pid}`));
}

const aiService = new AiService({
  rootDirectory: app.isPackaged ? process.resourcesPath : __dirname,
  getUserDataDirectory: () => app.getPath("userData")
});

const DEFAULT_SAVE = {
  version: 13,
  playerName: "",
  storyPhase: 1,
  discoveredMysteries: [],
  visited: ["web://home"],
  bookmarks: ["web://rainbow.gdn/home"],
  downloads: [],
  flags: {},
  currentUrl: "web://home",
  settings: { theme: "classic", wallpaper: "teal", cursor: "arrow", musicVolume: 50, browserTextSize: "medium" },
  gameTime: "1999-11-03T19:30:00",
  pageComments: [],
  ambientPostQueue: [],
  pageVisitCounts: { "web://home": 1 },
  guestbookEntries: {},
  readDirectMessageIds: [],
  directMessages: [{
    id: "mira-welcome-1999",
    ownerId: "mira_917",
    channel: "aim",
    role: "owner",
    author: "Mira_917",
    text: "hey, you made it! welcome to OrbitNet.\n\nquick history lesson: OrbitOS was one of those early-'90s attempts to make the computer and the internet one big friendly thing. the operating system, browser, mail, and its own little web all came together. it never beat the big guys, so now most people only know it as that weird old system with the community pages. regular computers can reach Orbit through a clunky bridge, but the pages work best inside OrbitOS.\n\nI found an old access setup and thought you'd get a kick out of it. it's quiet, but not empty—people still keep personal pages, business sites, guestbooks, music, and strange little archives here. poke through the zones, search whatever sounds interesting, and message people. somebody usually knows where the weird stuff is.\n\nwelcome aboard :)",
    createdAt: "1999-11-03T19:30:00"
  }],
  relationships: { mira_917: 10, juniper_gdn: 12, darkraven_xx: 5, orbit_guide: 10, chip_bytebarn: 8, toni_pizza: 10, bev_paws: 12, pulsenet_jax: 8, axiom_liaison_02: 6, cubby_clover: 10, rocketbox_rick: 8, major_munch: 10, kip_toonburst: 9, king_cal: -2, honest_earl: -3, lagmaster_99: 4, velvet_mage: 7, player_four: 10, modkit_maddy: 8, quarter_queen: 7, code_dex: 9, deckwrecker_dee: 6, crankcase_cole: 8, neonblade_nico: 9, tiderider_ty: 8, throttle_troy: 12, scootlord_ollie: 5, veloce_viktor: -8, catnap_carla: 10, fetchquest_ray: 9, bunbrigade_bea: 11, hamcam_hal: 7, iguana_iris: 6, skunkuncle_sam: 8, mossmunch_mel: 9, blipzo_believer_88: 7, tapeattic_tess: 10, prismpilot_aya: 8, deepdelver_dot: 9, mapmouse_mina: 10, road_hog_ron: 7, grandma_dot: 12, colonel_hal: 6, railroad_lenny: 8, big_bass_bob: 9, rosepatch_ruth: 8, hearthside_ellen: 5, snacktime_sue: 7, trailnote_tom: 6, paperbird_pam: 8, rhymetape_rico: 7, faxmoth_13: 4, nullindex: 2, cedar_wren: 1, static_abel: 0, orchard_lee: 3, skywatch_sam: 1, ghostline: 0, rewind_riley: 8, bubble_babs: 8, petal_pat: 10, faraway_frankie: 7, inkmoth_ian: 6, sofa_sylvia: 7, dr_marlow: 8, gurgle_gus: 6, nest_nora: 8, halo_holly: 9 }
};

function savePath() {
  return path.join(app.getPath("userData"), "save.json");
}

async function readSave() {
  try {
    const stored = JSON.parse(await fs.readFile(savePath(), "utf8"));
    const merged = { ...DEFAULT_SAVE, ...stored };
    if (stored.playerName === undefined && Number(stored.version ?? 0) < 5) merged.playerName = "David";
    if (!Array.isArray(stored.readDirectMessageIds)) delete merged.readDirectMessageIds;
    return merged;
  } catch {
    return structuredClone(DEFAULT_SAVE);
  }
}

async function writeSave(state) {
  const target = savePath();
  await fs.mkdir(path.dirname(target), { recursive: true });
  await fs.writeFile(target, JSON.stringify(state, null, 2), "utf8");
  return true;
}

ipcMain.handle("save:load", readSave);
ipcMain.handle("save:write", (_event, state) => writeSave(state));
ipcMain.handle("save:reset", async () => {
  await fs.rm(savePath(), { force: true });
  return structuredClone(DEFAULT_SAVE);
});
ipcMain.handle("ai:status", () => aiService.getStatus());
ipcMain.handle("ai:preload", () => aiService.preloadAndWarm());
ipcMain.handle("ai:conversation", () => aiService.getConversation());
ipcMain.handle("ai:send", (_event, message) => aiService.sendMessage(message));
ipcMain.handle("ai:safeguard-text", (_event, text) => aiService.safeguardText(text));
ipcMain.handle("ai:page-comment", (_event, request) => aiService.generatePageReply(request));
ipcMain.handle("ai:ambient-comment", (_event, request) => aiService.generateAmbientComment(request));
ipcMain.handle("ai:direct-reply", (_event, request) => aiService.generateDirectReply(request));
ipcMain.handle("ai:semantic-search", (_event, request) => aiService.semanticSearch(request));
ipcMain.handle("ai:reset", () => aiService.resetConversation());

function createWindow() {
  const win = new BrowserWindow({
    width: 1180,
    height: 760,
    minWidth: 860,
    minHeight: 600,
    backgroundColor: "#087b7b",
    show: false,
    webPreferences: {
      preload: path.join(__dirname, "preload.cjs"),
      contextIsolation: true,
      nodeIntegration: false,
      backgroundThrottling: !process.env.STORY_SMOKE_TEST,
      sandbox: true
    }
  });

  win.removeMenu();
  win.webContents.setWindowOpenHandler(() => ({ action: "deny" }));
  win.webContents.on("will-navigate", (event, url) => {
    const allowed = process.env.VITE_DEV_SERVER_URL || `file://${path.join(__dirname, "dist", "index.html")}`;
    if (!url.startsWith(allowed)) event.preventDefault();
  });

  const skipBoot = Boolean(process.env.SMOKE_TEST || process.env.STORY_SMOKE_TEST || process.env.AI_SMOKE_TEST || process.env.COMMENT_SMOKE_TEST || process.env.UI_SMOKE_TEST);
  if (process.env.VITE_DEV_SERVER_URL) {
    const devUrl = new URL(process.env.VITE_DEV_SERVER_URL);
    if (skipBoot) devUrl.searchParams.set("skipBoot", "1");
    win.loadURL(devUrl.toString());
  } else {
    win.loadFile(path.join(__dirname, "dist", "index.html"), skipBoot ? { query: { skipBoot: "1" } } : undefined);
  }

  win.once("ready-to-show", () => {
    win.show();
  });

  if (process.env.SCREENSHOT_PATH) {
    win.webContents.once("did-finish-load", () => {
      setTimeout(async () => {
        const screenshotWidth = Number(process.env.SCREENSHOT_WIDTH);
        const screenshotHeight = Number(process.env.SCREENSHOT_HEIGHT);
        if (screenshotWidth >= 860 && screenshotHeight >= 600) {
          win.setSize(Math.round(screenshotWidth), Math.round(screenshotHeight));
          await new Promise((resolve) => setTimeout(resolve, 250));
        }
        const image = await win.webContents.capturePage();
        const target = path.resolve(__dirname, process.env.SCREENSHOT_PATH);
        await fs.mkdir(path.dirname(target), { recursive: true });
        await fs.writeFile(target, image.toPNG());
        app.quit();
      }, 1200);
    });
  }

  if (process.env.SMOKE_TEST) {
    win.webContents.once("did-finish-load", () => {
      setTimeout(async () => {
        try {
          const click = async (selector) => {
            const found = await win.webContents.executeJavaScript(`(() => { const element = document.querySelector(${JSON.stringify(selector)}); if (!element) return false; element.click(); return true; })()`);
            if (!found) throw new Error(`Missing element: ${selector}`);
            await new Promise((resolve) => setTimeout(resolve, 120));
          };
          const capture = async (name) => {
            if (process.env.SMOKE_SKIP_CAPTURES === "1") return;
            await new Promise((resolve) => setTimeout(resolve, 250));
            const image = await win.webContents.capturePage();
            const target = path.resolve(__dirname, "artifacts", name);
            await fs.mkdir(path.dirname(target), { recursive: true });
            await fs.writeFile(target, image.toPNG());
          };

          await click('[data-browser="home"]');
          const widerBrowserReady = await win.webContents.executeJavaScript(`(() => { const browser = document.querySelector('.browser-window'); if (!browser) return false; const rect = browser.getBoundingClientRect(); return rect.width >= 900 && parseFloat(browser.style.left) === 96; })()`);
          if (!widerBrowserReady) throw new Error("Windowed Orbit Explorer did not use the wider reading layout");
          const homepageHasComments = await win.webContents.executeJavaScript(`Boolean(document.querySelector('.page-comments'))`);
          if (homepageHasComments) throw new Error("OrbitNet homepage still has a public comment section");
          const browserControlsReady = await win.webContents.executeJavaScript(`Boolean(document.querySelector('[data-browser="refresh"]'))`);
          if (!browserControlsReady) throw new Error("Browser refresh button was not available");
          await click('[data-maximize="browser"]');
          const browserMaximized = await win.webContents.executeJavaScript(`(() => { const viewport = document.querySelector('.browser-viewport'); const page = viewport?.querySelector('.browser-page-scale > .page'); if (!viewport || !page) return false; const viewportStyle = getComputedStyle(viewport); const pageStyle = getComputedStyle(page); return document.querySelector('.browser-window')?.classList.contains('maximized') && document.querySelector('[data-maximize="browser"]')?.getAttribute('aria-label') === 'Restore' && viewportStyle.backgroundColor === pageStyle.backgroundColor && viewportStyle.backgroundImage === pageStyle.backgroundImage; })()`);
          if (!browserMaximized) throw new Error("Browser maximize control did not fill the desktop");
          await click('[data-maximize="browser"]');
          const browserRestored = await win.webContents.executeJavaScript(`!document.querySelector('.browser-window')?.classList.contains('maximized') && document.querySelector('[data-maximize="browser"]')?.getAttribute('aria-label') === 'Maximize'`);
          if (!browserRestored) throw new Error("Browser maximize control did not restore the window");
          const mediumTextReady = await win.webContents.executeJavaScript(`document.querySelector('[data-browser-text-size]')?.value === 'medium' && document.querySelector('.browser-page-scale')?.classList.contains('text-medium')`);
          if (!mediumTextReady) throw new Error("Browser did not default to the readable Medium text size");
          const largeTextReady = await win.webContents.executeJavaScript(`(() => { const select = document.querySelector('[data-browser-text-size]'); if (!select) return false; select.value = 'large'; select.dispatchEvent(new Event('change', { bubbles: true })); return document.querySelector('.browser-page-scale')?.classList.contains('text-large'); })()`);
          await new Promise((resolve) => setTimeout(resolve, 120));
          if (!largeTextReady || (await readSave()).settings.browserTextSize !== "large") throw new Error("Browser text-size preference did not apply or persist");
          const extraLargeTextReady = await win.webContents.executeJavaScript(`(() => { const select = document.querySelector('[data-browser-text-size]'); if (!select) return false; select.value = 'extra-large'; select.dispatchEvent(new Event('change', { bubbles: true })); return document.querySelector('.browser-page-scale')?.classList.contains('text-extra-large'); })()`);
          await new Promise((resolve) => setTimeout(resolve, 120));
          if (!extraLargeTextReady || (await readSave()).settings.browserTextSize !== "extra-large") throw new Error("Browser Extra Large text-size preference did not apply or persist");
          await win.webContents.executeJavaScript(`(() => { const select = document.querySelector('[data-browser-text-size]'); select.value = 'medium'; select.dispatchEvent(new Event('change', { bubbles: true })); return true; })()`);
          await click('[data-open="mail"]');
          const welcomeMailReady = await win.webContents.executeJavaScript(`(() => { const fixedRows = document.querySelectorAll('[data-mail]'); const welcome = document.querySelector('[data-mail="welcome"]'); if (fixedRows.length !== 1 || !welcome) return false; welcome.click(); return Boolean(document.querySelector('[data-mail="welcome"].selected:not(.unread)')) && document.querySelector('#mail-preview')?.textContent.includes('member-made pages arranged into community zones'); })()`);
          if (!welcomeMailReady) throw new Error("New game did not begin with one descriptive Orbit welcome email");
          const longMailScrollReady = await win.webContents.executeJavaScript(`(() => { const preview = document.querySelector('#mail-preview'); const inbox = document.querySelector('.inbox'); if (!preview || !inbox) return false; preview.insertAdjacentHTML('beforeend', '<p>' + 'Long archived message line. '.repeat(500) + '</p>'); const previewRect = preview.getBoundingClientRect(); const inboxRect = inbox.getBoundingClientRect(); return getComputedStyle(preview).overflowY === 'auto' && preview.scrollHeight > preview.clientHeight && previewRect.bottom <= inboxRect.bottom + 1 && inboxRect.bottom <= innerHeight + 1; })()`);
          if (!longMailScrollReady) throw new Error("Long email content did not remain scrollable inside the Orbit Mail window");
          await click('[data-close="mail"]');
          await click('[data-open="chat"]');
          const friendWelcomeReady = await win.webContents.executeJavaScript(`document.querySelectorAll('.chat-message.character').length === 1 && document.querySelector('.chat-message.character p')?.textContent.includes('welcome to OrbitNet')`);
          if (!friendWelcomeReady) throw new Error("New game did not begin with Mira's welcome instant message");
          await click('[data-close="chat"]');
          const midiPlayerReady = await win.webContents.executeJavaScript(`Boolean(document.querySelector('.browser-footer > .page-midi-player .midi-led.playing')) && document.querySelector('[data-page-music]')?.textContent.includes('Stop') && !document.querySelector('.browser-viewport > .page-midi-player')`);
          if (!midiPlayerReady) throw new Error("Homepage music did not auto-play from the browser-shell footer");
          const homePlaylistReady = await win.webContents.executeJavaScript(`document.querySelector('.page-midi-player')?.classList.contains('has-playlist') && document.querySelector('.page-midi-player')?.getAttribute('data-music-scope') === 'orbithome' && document.querySelector('.page-midi-player')?.getAttribute('data-finish-mode') === 'advance' && document.querySelector('.midi-controls > span')?.textContent.includes('/5') && document.querySelector('.midi-track code')?.textContent.endsWith('.mp3') && Boolean(document.querySelector('[data-page-music-prev]')) && Boolean(document.querySelector('[data-page-music-next]'))`);
          if (!homePlaylistReady) throw new Error("Five-track Blue Screen homepage playlist was unavailable");
          const musicControlsReady = await win.webContents.executeJavaScript(`(() => { const controls = document.querySelector('.midi-controls'); const transport = document.querySelector('.midi-transport'); const slider = document.querySelector('[data-page-music-volume]'); if (!controls || !transport || !slider) return false; const widthDifference = Math.abs(controls.getBoundingClientRect().width - transport.getBoundingClientRect().width); return transport.querySelectorAll('button').length === 3 && widthDifference <= 5 && controls.scrollWidth <= controls.clientWidth && slider.value === '50' && document.querySelector('.page-midi-player')?.getAttribute('data-music-volume') === '50'; })()`);
          if (!musicControlsReady) throw new Error("OrbitAmp transport or default midpoint volume layout was incomplete");
          const volumeChanged = await win.webContents.executeJavaScript(`(() => { const slider = document.querySelector('[data-page-music-volume]'); if (!slider) return false; slider.value = '25'; slider.dispatchEvent(new Event('input', { bubbles: true })); return document.querySelector('.page-midi-player')?.getAttribute('data-music-volume') === '25'; })()`);
          if (!volumeChanged) throw new Error("OrbitAmp volume slider did not update playback volume");
          await click('[data-browser="refresh"]');
          const volumePersisted = await win.webContents.executeJavaScript(`document.querySelector('[data-page-music-volume]')?.value === '25'`);
          if (!volumePersisted) throw new Error("OrbitAmp volume did not persist after a page refresh");
          await win.webContents.executeJavaScript(`(() => { const slider = document.querySelector('[data-page-music-volume]'); if (!slider) return false; slider.value = '50'; slider.dispatchEvent(new Event('input', { bubbles: true })); return true; })()`);
          const homepageTrackBeforeSearch = await win.webContents.executeJavaScript(`document.querySelector('.midi-track code')?.textContent`);
          const homepageSearchSubmitted = await win.webContents.executeJavaScript(`(() => { const form = document.querySelector('.orbit-search-form'); const input = form?.querySelector('input'); if (!form || !input) return false; input.value = 'pets'; form.requestSubmit(); return true; })()`);
          if (!homepageSearchSubmitted) throw new Error("Homepage search form was unavailable for music continuity test");
          const searchMusicContinued = await win.webContents.executeJavaScript(`Boolean(document.querySelector('.search-results-page')) && document.querySelector('.page-midi-player')?.getAttribute('data-music-scope') === 'orbithome' && document.querySelector('.midi-track code')?.textContent === ${JSON.stringify(homepageTrackBeforeSearch)} && Boolean(document.querySelector('.midi-led.playing'))`);
          if (!searchMusicContinued) throw new Error("Search results did not preserve the homepage music scope and track");
          await click('[data-browser="back"]');
          await click("[data-page-music]");
          const midiStopped = await win.webContents.executeJavaScript(`!document.querySelector('.midi-led.playing') && document.querySelector('[data-page-music]')?.textContent.includes('Play')`);
          if (!midiStopped) throw new Error("Page music player did not stop");
          const expectedZoneUrls = [
            "web://orbitnet.local/zones/gamegrid",
            "web://orbitnet.local/zones/xtreme",
            "web://orbitnet.local/zones/petplanet",
            "web://orbitnet.local/zones/fanverse",
            "web://orbitnet.local/zones/yesterday",
            "web://orbitnet.local/zones/soundwave",
            "web://orbitnet.local/zones/cozycommons",
            "web://orbitnet.local/zones/backchannel"
          ];
          const homepageZoneUrls = await win.webContents.executeJavaScript(`Array.from(document.querySelectorAll('.zone-directory-card')).map((card) => card.getAttribute('data-nav'))`);
          if (JSON.stringify(homepageZoneUrls) !== JSON.stringify(expectedZoneUrls)) throw new Error(`OrbitNet homepage zone directory was incomplete: ${JSON.stringify(homepageZoneUrls)}`);
          await capture("orbitnet-zones.png");
          for (const zoneUrl of expectedZoneUrls) {
            await click(`[data-nav="${zoneUrl}"]`);
            const zoneReady = await win.webContents.executeJavaScript(`Boolean(document.querySelector('.orbit-zone-page')) && !document.querySelector('.zone-categories') && !document.querySelector('.page-comments')`);
            if (!zoneReady) throw new Error(`Community zone was incomplete, retained placeholder departments, or had an unwanted comment thread: ${zoneUrl}`);
            if (zoneUrl.endsWith("/cozycommons")) {
              const expectedCozyUrls = [
                "web://rainbow.gdn/home",
                "web://rosepatch.home/garden",
                "web://hearthside.home/welcome",
                "web://snacktime.home/mompage",
                "web://trailnotes.home/index",
                "web://paperbird.home/crafts"
              ];
              const cozyUrls = await win.webContents.executeJavaScript(`Array.from(document.querySelectorAll('.cozy-member-card')).map((card) => card.getAttribute('data-nav'))`);
              if (JSON.stringify(cozyUrls) !== JSON.stringify(expectedCozyUrls)) throw new Error(`Cozy Commons member directory was incomplete: ${JSON.stringify(cozyUrls)}`);
              await win.webContents.executeJavaScript(`document.querySelector('.cozy-member-directory')?.scrollIntoView({ block: 'start' }); true`);
              await capture("orbitnet-zone-cozy-members.png");
              const cozyClasses = [".cozy-ruth-page", ".cozy-ellen-page", ".cozy-sue-page", ".cozy-tom-page", ".cozy-pam-page"];
              for (let cozyIndex = 1; cozyIndex < expectedCozyUrls.length; cozyIndex += 1) {
                await click(`[data-nav="${expectedCozyUrls[cozyIndex]}"]`);
                const cozyPageReady = await win.webContents.executeJavaScript(`Boolean(document.querySelector(${JSON.stringify(cozyClasses[cozyIndex - 1])})) && Boolean(document.querySelector('.page-comments')) && Boolean(document.querySelector('[data-nav="web://orbitnet.local/zones/cozycommons"]'))`);
                if (!cozyPageReady) throw new Error(`Cozy Commons member page was incomplete: ${expectedCozyUrls[cozyIndex]}`);
                if (expectedCozyUrls[cozyIndex] === "web://trailnotes.home/index") {
                  const trailMusicReady = await win.webContents.executeJavaScript(`document.querySelector('.page-midi-player')?.classList.contains('has-playlist') && document.querySelector('.midi-controls > span')?.textContent.includes('/2') && ['underwater-journey.mp3', 'echoes-of-the-forgotten-king.mp3'].includes(document.querySelector('.midi-track code')?.textContent || '')`);
                  if (!trailMusicReady) throw new Error("TrailNote Tom did not receive his two-track ambient MP3 playlist");
                }
                await capture(`cozy-member-${cozyIndex}.png`);
                await click('[data-nav="web://orbitnet.local/zones/cozycommons"]');
              }
            }
            if (zoneUrl.endsWith("/gamegrid")) {
              const gameGridInitialTrack = await win.webContents.executeJavaScript(`(() => { const player = document.querySelector('.page-midi-player'); return { playlist: player?.classList.contains('has-playlist'), scope: player?.getAttribute('data-music-scope'), index: Number(player?.getAttribute('data-track-index')), label: document.querySelector('.midi-track b')?.textContent, counter: document.querySelector('.midi-controls > span')?.textContent }; })()`);
              const gameGridTrackLabels = ["Leave Reality Running", "CUBIT Pure Play"];
              if (!gameGridInitialTrack.playlist || gameGridInitialTrack.scope !== "gamegridzone" || gameGridInitialTrack.index < 0 || gameGridInitialTrack.index > 1 || gameGridInitialTrack.label !== gameGridTrackLabels[gameGridInitialTrack.index] || !gameGridInitialTrack.counter.includes(`${gameGridInitialTrack.index + 1}/2`)) {
                throw new Error(`GameGrid randomized multi-track player was unavailable: ${JSON.stringify(gameGridInitialTrack)}`);
              }
              await click("[data-page-music-next]");
              const expectedNextTrackIndex = (gameGridInitialTrack.index + 1) % gameGridTrackLabels.length;
              const nextTrackReady = await win.webContents.executeJavaScript(`document.querySelector('.page-midi-player')?.getAttribute('data-track-index') === ${JSON.stringify(String(expectedNextTrackIndex))} && document.querySelector('.midi-track b')?.textContent === ${JSON.stringify(gameGridTrackLabels[expectedNextTrackIndex])}`);
              if (!nextTrackReady) throw new Error("Page music next control did not select the next track");
              await click("[data-page-music-prev]");
              const previousTrackReady = await win.webContents.executeJavaScript(`document.querySelector('.page-midi-player')?.getAttribute('data-track-index') === ${JSON.stringify(String(gameGridInitialTrack.index))} && document.querySelector('.midi-track b')?.textContent === ${JSON.stringify(gameGridInitialTrack.label)}`);
              if (!previousTrackReady) throw new Error("Page music previous control did not return to the randomized starting track");
              const expectedMemberUrls = [
                "web://gamegrid.zone/users/lagmaster99/home",
                "web://gamegrid.zone/users/velvetmage/home",
                "web://gamegrid.zone/users/player4ever/home",
                "web://gamegrid.zone/users/modkitmaddy/home",
                "web://gamegrid.zone/users/quarterqueen/home",
                "web://gamegrid.zone/users/codedex/home"
              ];
              const memberUrls = await win.webContents.executeJavaScript(`Array.from(document.querySelectorAll('.gamegrid-member-card')).map((card) => card.getAttribute('data-nav'))`);
              if (JSON.stringify(memberUrls) !== JSON.stringify(expectedMemberUrls)) throw new Error(`Game Grid member directory was incomplete: ${JSON.stringify(memberUrls)}`);
              await win.webContents.executeJavaScript(`document.querySelector('.gamegrid-member-directory')?.scrollIntoView({ block: 'start' }); true`);
              await capture("orbitnet-zone-gamegrid-members.png");
              const memberPageClasses = [".lagmaster-page", ".velvetmage-page", ".playerfour-page", ".maddy-page", ".queenie-page", ".dex-page"];
              for (let memberIndex = 0; memberIndex < expectedMemberUrls.length; memberIndex += 1) {
                await click(`[data-nav="${expectedMemberUrls[memberIndex]}"]`);
                const memberPageReady = await win.webContents.executeJavaScript(`Boolean(document.querySelector(${JSON.stringify(memberPageClasses[memberIndex])})) && document.querySelectorAll('.page-comment').length >= 4 && Boolean(document.querySelector('.page-comments'))`);
                if (!memberPageReady) throw new Error(`Game Grid member page was incomplete: ${expectedMemberUrls[memberIndex]}`);
                await capture(`gamegrid-member-${memberIndex + 1}.png`);
                if (memberIndex === 0) {
                  await click('[data-nav="web://gamegrid.zone/users/lagmaster99/rankings"]');
                  const rankingReadabilityReady = await win.webContents.executeJavaScript(`(() => { const image = document.querySelector('.core-lag-page > img'); const tier = document.querySelector('.lag-tier-list article'); if (!image || !tier || !image.complete) return false; const imageStyle = getComputedStyle(image); const tierStyle = getComputedStyle(tier); const renderedRatio = image.getBoundingClientRect().width / image.getBoundingClientRect().height; const naturalRatio = image.naturalWidth / image.naturalHeight; return imageStyle.objectFit === 'contain' && Math.abs(renderedRatio - naturalRatio) < 0.03 && tierStyle.color === 'rgb(17, 17, 17)'; })()`);
                  if (!rankingReadabilityReady) throw new Error("LagMaster ranking art was cropped or its tier text lacked contrast");
                  await capture("gamegrid-lagmaster-rankings.png");
                  await click('[data-nav="web://gamegrid.zone/users/lagmaster99/home"]');
                }
                if (memberIndex >= 3) {
                  const gameArtReady = await win.webContents.executeJavaScript(`document.querySelectorAll('.gamegrid-art').length >= 8 && document.querySelectorAll('img[alt^="Screenshot"]').length === 3`);
                  if (!gameArtReady) throw new Error(`Generated art or fake-game screenshots were missing: ${expectedMemberUrls[memberIndex]}`);
                  await win.webContents.executeJavaScript(`(document.querySelector('.game-shot-grid') ?? document.querySelector('.dex-files'))?.scrollIntoView({ block: 'start' }); true`);
                  await capture(`gamegrid-member-${memberIndex + 1}-games.png`);
                }
                await click('[data-nav="web://orbitnet.local/zones/gamegrid"]');
              }
            }
            if (zoneUrl.endsWith("/xtreme")) {
              const xtremeZoneMusicReady = await win.webContents.executeJavaScript(`document.querySelector('.page-midi-player')?.getAttribute('data-music-scope') === 'xtremezone' && document.querySelector('.midi-track b')?.textContent === 'Extreme Sports Web Loop 1999' && document.querySelector('.midi-track code')?.textContent.endsWith('.mp3')`);
              if (!xtremeZoneMusicReady) throw new Error("X-Treme Edge zone MP3 was not assigned");
              const singleTrackTransportReady = await win.webContents.executeJavaScript(`(() => { const controls = document.querySelector('.midi-controls'); const transport = document.querySelector('.midi-transport'); const player = document.querySelector('.page-midi-player'); if (!controls || !transport || !player) return false; const widthDifference = Math.abs(controls.getBoundingClientRect().width - transport.getBoundingClientRect().width); return transport.querySelectorAll('button').length === 1 && widthDifference <= 5 && controls.scrollWidth <= controls.clientWidth && player.getAttribute('data-finish-mode') === 'loop'; })()`);
              if (!singleTrackTransportReady) throw new Error("Single-track OrbitAmp transport did not fill its available width");
              const expectedRiderUrls = [
                "web://xtreme.zone/users/deckwreckerdee/home",
                "web://xtreme.zone/users/crankcasecole/home",
                "web://xtreme.zone/users/neonbladenico/home",
                "web://xtreme.zone/users/tideriderty/home",
                "web://xtreme.zone/users/throttletroy/home",
                "web://xtreme.zone/users/scootlordollie/home",
                "web://xtreme.zone/users/veloceviktor/home"
              ];
              const riderUrls = await win.webContents.executeJavaScript(`Array.from(document.querySelectorAll('.xtreme-member-card')).map((card) => card.getAttribute('data-nav'))`);
              if (JSON.stringify(riderUrls) !== JSON.stringify(expectedRiderUrls)) throw new Error(`X-Treme Edge member directory was incomplete: ${JSON.stringify(riderUrls)}`);
              await win.webContents.executeJavaScript(`document.querySelector('.xtreme-member-directory')?.scrollIntoView({ block: 'start' }); true`);
              await capture("orbitnet-zone-xtreme-members.png");
              const riderClasses = [".dee-page", ".cole-page", ".nico-page", ".ty-page", ".troy-page", ".ollie-page", ".viktor-page"];
              const featureClasses = [".dee-feature", ".cole-jump", ".nico-action", ".ty-action", ".troy-action", ".ollie-action", ".viktor-feature"];
              const trackLabels = [["Demo Tape Spin", "Grip Tape Summer"], ["Tailwhip at Dusk"], ["Wheelbite Anthem"], ["Banzai Loop", "Paddle Out at Sunset", "Cutback Chaos"], ["Mud on My Helmet"], ["Scooter Kid Shuffle"], ["Neon Paradise", "Welcome to the Future"]];
              for (let riderIndex = 0; riderIndex < expectedRiderUrls.length; riderIndex += 1) {
                await click(`[data-nav="${expectedRiderUrls[riderIndex]}"]`);
                const riderPageReady = await win.webContents.executeJavaScript(`(() => { const player = document.querySelector('.page-midi-player'); const labels = ${JSON.stringify(trackLabels[riderIndex])}; return Boolean(document.querySelector(${JSON.stringify(riderClasses[riderIndex])})) && document.querySelectorAll('.page-comment').length >= 6 && document.querySelectorAll('.xtreme-art').length >= 8 && labels.some((label) => player?.textContent.includes(label)) && ((${riderIndex} !== 6) || (player?.classList.contains('has-playlist') && document.querySelector('.midi-track code')?.textContent.endsWith('.mp3'))); })()`);
                if (!riderPageReady) throw new Error(`X-Treme Edge rider page was incomplete: ${expectedRiderUrls[riderIndex]}`);
                await capture(`xtreme-member-${riderIndex + 1}.png`);
                await win.webContents.executeJavaScript(`document.querySelector(${JSON.stringify(featureClasses[riderIndex])})?.scrollIntoView({ block: 'start' }); true`);
                await capture(`xtreme-member-${riderIndex + 1}-action.png`);
                await click('[data-nav="web://orbitnet.local/zones/xtreme"]');
              }
            }
            if (zoneUrl.endsWith("/petplanet")) {
              const inheritedHomeMusicReady = await win.webContents.executeJavaScript(`document.querySelector('.page-midi-player')?.getAttribute('data-music-scope') === 'orbithome' && document.querySelector('.midi-track code')?.textContent === ${JSON.stringify(homepageTrackBeforeSearch)}`);
              if (!inheritedHomeMusicReady) throw new Error("General OrbitNet zone pages did not inherit the homepage playlist");
              const expectedPetUrls = [
                "web://petplanet.zone/users/catnapcarla/home",
                "web://petplanet.zone/users/fetchquestray/home",
                "web://petplanet.zone/users/bunbrigadebea/home",
                "web://petplanet.zone/users/hamcamhal/home",
                "web://petplanet.zone/users/iguanairis/home",
                "web://petplanet.zone/users/skunkunclesam/home"
              ];
              const petUrls = await win.webContents.executeJavaScript(`Array.from(document.querySelectorAll('.petplanet-member-card')).map((card) => card.getAttribute('data-nav'))`);
              if (JSON.stringify(petUrls) !== JSON.stringify(expectedPetUrls)) throw new Error(`Pet Planet member directory was incomplete: ${JSON.stringify(petUrls)}`);
              await win.webContents.executeJavaScript(`document.querySelector('.petplanet-member-directory')?.scrollIntoView({ block: 'start' }); true`);
              await capture("orbitnet-zone-petplanet-members.png");
              const petClasses = [".carla-page", ".ray-page", ".bea-page", ".hal-page", ".iris-page", ".sam-page"];
              const petFlourishes = [".carla-scrapbook", ".ray-scoreboard", ".bea-burrow-map", ".hal-telemetry", ".iris-green-room", ".sam-incident-file"];
              const trackLabels = ["Mr. Boots Loop", "Comet's Backyard Quest", "Bun Brigade Bea", "Ham Cam Hal", "Iguana Iris", "Midnight Dreams"];
              for (let petIndex = 0; petIndex < expectedPetUrls.length; petIndex += 1) {
                await click(`[data-nav="${expectedPetUrls[petIndex]}"]`);
                const petPageReady = await win.webContents.executeJavaScript(`Boolean(document.querySelector(${JSON.stringify(petClasses[petIndex])})) && Boolean(document.querySelector(${JSON.stringify(petFlourishes[petIndex])})) && document.querySelectorAll('.page-comment').length >= 6 && document.querySelectorAll('.pet-member-art').length === 3 && document.querySelector('.page-midi-player')?.textContent.includes(${JSON.stringify(trackLabels[petIndex])})`);
                if (!petPageReady) throw new Error(`Pet Planet member page was incomplete: ${expectedPetUrls[petIndex]}`);
                await capture(`petplanet-member-${petIndex + 1}.png`);
                if (petIndex === 4) {
                  const commentContrastReady = await win.webContents.executeJavaScript(`(() => { const card = document.querySelector('.site-petiguana .page-comment:not(.owner)'); if (!card) return false; const style = getComputedStyle(card); const parse = (value) => (value.match(/[\\d.]+/g) ?? []).slice(0, 3).map(Number); const luminance = (rgb) => { const channels = rgb.map((value) => { const channel = value / 255; return channel <= .04045 ? channel / 12.92 : ((channel + .055) / 1.055) ** 2.4; }); return .2126 * channels[0] + .7152 * channels[1] + .0722 * channels[2]; }; const foreground = luminance(parse(style.color)); const background = luminance(parse(style.backgroundColor)); const ratio = (Math.max(foreground, background) + .05) / (Math.min(foreground, background) + .05); return ratio >= 4.5 && style.backgroundColor !== 'rgb(255, 255, 255)'; })()`);
                  if (!commentContrastReady) throw new Error("Iguana Iris comment cards did not meet readable contrast");
                  await win.webContents.executeJavaScript(`document.querySelector('.page-comments')?.scrollIntoView({ block: 'start' }); true`);
                  await capture("petplanet-iguana-comments.png");
                }
                await win.webContents.executeJavaScript(`document.querySelector('.pet-member-feature')?.scrollIntoView({ block: 'start' }); true`);
                await capture(`petplanet-member-${petIndex + 1}-feature.png`);
                await click('[data-nav="web://orbitnet.local/zones/petplanet"]');
              }
            }
            if (zoneUrl.endsWith("/soundwave")) {
              const soundwaveMusicReady = await win.webContents.executeJavaScript(`document.querySelector('.page-midi-player')?.getAttribute('data-music-scope') === 'web://orbitnet.local/zones/soundwave' && document.querySelector('.midi-controls > span')?.textContent.includes('/3') && document.querySelector('.midi-track code')?.textContent.endsWith('.mp3')`);
              if (!soundwaveMusicReady) throw new Error("SoundWave zone did not load its three-track MP3 playlist");
            }
            if (zoneUrl.endsWith("/fanverse")) {
              const expectedFandomUrls = [
                "web://fanverse.zone/users/mossmunchmel/home",
                "web://fanverse.zone/users/blipzobeliever88/home",
                "web://fanverse.zone/users/tapeattictess/home",
                "web://fanverse.zone/users/prismpilotaya/home",
                "web://fanverse.zone/users/deepdelverdot/home",
                "web://fanverse.zone/users/mapmousemina/home"
              ];
              const fandomUrls = await win.webContents.executeJavaScript(`Array.from(document.querySelectorAll('.fandom-member-card')).map((card) => card.getAttribute('data-nav'))`);
              if (JSON.stringify(fandomUrls) !== JSON.stringify(expectedFandomUrls)) throw new Error(`FanVerse member directory was incomplete: ${JSON.stringify(fandomUrls)}`);
              await win.webContents.executeJavaScript(`document.querySelector('.fandom-member-directory')?.scrollIntoView({ block: 'start' }); true`);
              await capture("orbitnet-zone-fanverse-members.png");
              const fandomClasses = [".moss-page", ".blipzo-page", ".starthimble-page", ".prism5-page", ".gemwell-page", ".atlas-page"];
              const featureClasses = [".moss-winding-gallery", ".blipzo-screen-orbit", ".star-cabinet-lab", ".prism-selector", ".gemwell-stratum-4", ".atlas-map-frame"];
              const trackLabels = ["MossMunch & the Moonlings", "The Mall Dimension", "Professor StarThimble", ["Prism Five", "PRISM//5 Chroma Knights"], ["Gemstone Cavern", "Lusterkin Below"], ["The Unfinished Atlas", "The Missing Map Room"]];
              for (let fandomIndex = 0; fandomIndex < expectedFandomUrls.length; fandomIndex += 1) {
                await click(`[data-nav="${expectedFandomUrls[fandomIndex]}"]`);
                const fandomPageReady = await win.webContents.executeJavaScript(`Boolean(document.querySelector(${JSON.stringify(fandomClasses[fandomIndex])})) && document.querySelectorAll('.page-comment').length >= 7 && document.querySelectorAll('main.page img').length >= ${fandomIndex < 4 ? 10 : 12} && ${JSON.stringify([trackLabels[fandomIndex]].flat())}.some(label => document.querySelector('.page-midi-player')?.textContent.includes(label))`);
                if (!fandomPageReady) throw new Error(`FanVerse member page was incomplete: ${expectedFandomUrls[fandomIndex]}`);
                if (fandomIndex === 2) {
                  await click('[data-fandom-toggle="star-drawer-three"]');
                  const drawerOpened = await win.webContents.executeJavaScript(`document.querySelector('#star-drawer-three')?.classList.contains('open') && document.querySelector('[data-fandom-toggle="star-drawer-three"]')?.getAttribute('aria-expanded') === 'true'`);
                  if (!drawerOpened) throw new Error("StarThimble cabinet drawer did not open");
                  await click('[data-fandom-animate="star-mystery-tape"]');
                  const tapeActivated = await win.webContents.executeJavaScript(`document.querySelector('#star-mystery-tape')?.classList.contains('activated')`);
                  if (!tapeActivated) throw new Error("StarThimble mystery tape did not reveal its discovery");
                }
                if (fandomIndex === 3) {
                  await click('[data-fandom-tab="violet"][data-fandom-target="prism-dossiers"]');
                  const violetSelected = await win.webContents.executeJavaScript(`document.querySelector('#prism-dossiers')?.getAttribute('data-active') === 'violet' && document.querySelector('[data-fandom-tab="violet"]')?.classList.contains('active')`);
                  if (!violetSelected) throw new Error("PRISM//5 character selector did not switch dossiers");
                  await click('[data-fandom-toggle="prism-sixth-reveal"]');
                  const sixthRevealed = await win.webContents.executeJavaScript(`document.querySelector('#prism-sixth-reveal')?.classList.contains('open')`);
                  if (!sixthRevealed) throw new Error("PRISM//5 sixth-color discovery did not open");
                }
                if (fandomIndex === 4) {
                  const cavernIsDeep = await win.webContents.executeJavaScript(`document.querySelector('.gemwell-page')?.scrollHeight > 6000 && document.querySelectorAll('.gemwell-specimen').length === 25`);
                  if (!cavernIsDeep) throw new Error("GEMWELL cavern was not deep enough or was missing specimens");
                  await click('[data-fandom-toggle="gemwell-note-0-0"]');
                  const specimenOpened = await win.webContents.executeJavaScript(`document.querySelector('#gemwell-note-0-0')?.classList.contains('open')`);
                  if (!specimenOpened) throw new Error("GEMWELL specimen note did not open");
                }
                if (fandomIndex === 5) {
                  const mapIsComplete = await win.webContents.executeJavaScript(`document.querySelectorAll('.atlas-hotspot').length === 12 && document.querySelectorAll('.atlas-legend button').length === 12`);
                  if (!mapIsComplete) throw new Error("Orra atlas was missing destinations");
                  await click('.atlas-hotspot-glass-orchard');
                  const fragmentOpened = await win.webContents.executeJavaScript(`Boolean(document.querySelector('.atlas-fragment-glass-orchard')) && document.querySelectorAll('.atlas-fragment-page article img').length === 1 && !document.querySelector('.page-comments')`);
                  if (!fragmentOpened) throw new Error("Orra atlas fragment did not open as a one-image hidden page");
                  await capture("fandom-atlas-fragment.png");
                  await click(`[data-nav="${expectedFandomUrls[fandomIndex]}"]`);
                }
                await capture(`fandom-member-${fandomIndex + 1}.png`);
                await win.webContents.executeJavaScript(`document.querySelector(${JSON.stringify(featureClasses[fandomIndex])})?.scrollIntoView({ block: 'start' }); true`);
                await capture(`fandom-member-${fandomIndex + 1}-feature.png`);
                await click('[data-nav="web://orbitnet.local/zones/fanverse"]');
              }
            }
            if (zoneUrl.endsWith("/yesterday")) {
              const yesterdayZoneMusicReady = await win.webContents.executeJavaScript(`document.querySelector('.page-midi-player')?.getAttribute('data-music-scope') === 'yesterdayzone' && document.querySelector('.midi-track b')?.textContent === 'Good Old Days' && document.querySelector('.midi-track code')?.textContent.endsWith('.mp3')`);
              if (!yesterdayZoneMusicReady) throw new Error("Yesterday Online zone MP3 was not assigned");
              const expectedYesterdayUrls = [
                "web://yesterday.zone/users/roadhogron/home",
                "web://yesterday.zone/users/grandmadot/1997",
                "web://yesterday.zone/users/grandmadot/home",
                "web://yesterday.zone/users/colonelhal/home",
                "web://yesterday.zone/users/railroadlenny/home",
                "web://yesterday.zone/users/bigbassbob/home"
              ];
              const yesterdayUrls = await win.webContents.executeJavaScript(`Array.from(document.querySelectorAll('.yesterday-member-card')).map((card) => card.getAttribute('data-nav'))`);
              if (JSON.stringify(yesterdayUrls) !== JSON.stringify(expectedYesterdayUrls)) throw new Error(`Yesterday Online directory was incomplete: ${JSON.stringify(yesterdayUrls)}`);
              await win.webContents.executeJavaScript(`document.querySelector('.yesterday-member-directory')?.scrollIntoView({ block: 'start' }); true`);
              await capture("orbitnet-zone-yesterday-members.png");
              const yesterdayClasses = [".roadhog-page", ".dot-old-page", ".dot-new-page", ".colonel-hal-page", ".lenny-page", ".bob-page"];
              const trackLabels = [["Chrome and Grass", "Dented Fender Proud", "Hadda Lay 'Er Down", "Shoulder of the Highway"], ["Red Barn Beer"], ["Red Barn"], ["Tin Cup Reenactor"], ["Back on the Rails", "Whistle at Dawn"], ["Gone Fishin' Again", "Lake Day Legend", "Mercer Lake Sunrise", "The One That Got Away", "Back Off the Line", "Big One Got Away", "Redacted Bait", "Reel It In"]];
              for (let yesterdayIndex = 0; yesterdayIndex < expectedYesterdayUrls.length; yesterdayIndex += 1) {
                await click(`[data-nav="${expectedYesterdayUrls[yesterdayIndex]}"]`);
                const yesterdayReady = await win.webContents.executeJavaScript(`(() => { const player = document.querySelector('.page-midi-player'); const labels = ${JSON.stringify(trackLabels[yesterdayIndex])}; return Boolean(document.querySelector(${JSON.stringify(yesterdayClasses[yesterdayIndex])})) && document.querySelectorAll('marquee').length >= 1 && labels.some((label) => player?.textContent.includes(label)) && !/secret/i.test(document.querySelector('.midi-track b')?.textContent ?? '') && ${yesterdayIndex === 1 ? "!document.querySelector('.page-comments') && document.querySelectorAll('.broken-old-image').length === 2" : "document.querySelectorAll('.page-comment').length >= 6 && Boolean(document.querySelector('.page-comments'))"}; })()`);
                if (!yesterdayReady) throw new Error(`Yesterday Online member page was incomplete: ${expectedYesterdayUrls[yesterdayIndex]}`);
                if (yesterdayIndex === 1) {
                  const duplicateDotLinked = await win.webContents.executeJavaScript(`Boolean(document.querySelector('[data-nav="web://yesterday.zone/users/grandmadot/home"]'))`);
                  if (!duplicateDotLinked) throw new Error("Grandma Dot's abandoned page did not link to her replacement page");
                }
                await capture(`yesterday-member-${yesterdayIndex + 1}.png`);
                await click('[data-nav="web://orbitnet.local/zones/yesterday"]');
              }
            }
            if (zoneUrl.endsWith("/cozycommons")) {
              const cozyUrls = await win.webContents.executeJavaScript(`Array.from(document.querySelectorAll('.cozy-member-card')).map((card) => card.getAttribute('data-nav'))`);
              if (cozyUrls.length !== 6) throw new Error(`Cozy Commons member directory was incomplete: ${JSON.stringify(cozyUrls)}`);
              await win.webContents.executeJavaScript(`document.querySelector('.cozy-member-directory')?.scrollIntoView({ block: 'start' }); true`);
              await capture("orbitnet-zone-cozy-commons.png");
            }
            if (zoneUrl.endsWith("/backchannel")) {
              const backchannelUrls = await win.webContents.executeJavaScript(`Array.from(document.querySelectorAll('.backchannel-member-card')).map((card) => card.getAttribute('data-nav'))`);
              const expectedBackchannelUrls = ["web://nightsignal.net/home", "web://raven.web/home"];
              if (JSON.stringify(backchannelUrls) !== JSON.stringify(expectedBackchannelUrls)) throw new Error(`Backchannel member directory was incomplete: ${JSON.stringify(backchannelUrls)}`);
              await win.webContents.executeJavaScript(`document.querySelector('.backchannel-member-directory')?.scrollIntoView({ block: 'start' }); true`);
              await capture("orbitnet-zone-backchannel.png");
            }
            await click('[data-nav="web://home"]');
          }
          await click("[data-download-helper]");
          const helperInstalled = await win.webContents.executeJavaScript(`Boolean(document.querySelector('.desktop-icons [data-open="helper"]')) && !document.querySelector('.helper-window')`);
          if (!helperInstalled) throw new Error("Orbit Pal did not install closed on the desktop");
          await capture("orbit-pal-desktop-icon.png");
          await click('.desktop-icons [data-open="helper"]');
          const helperRunning = await win.webContents.executeJavaScript(`Boolean(document.querySelector('.desktop-helper')) && Boolean(document.querySelector('[data-task="helper"]')) && !document.querySelector('.helper-window')`);
          if (!helperRunning) throw new Error("Launching Orbit Pal did not create a closed desktop buddy");
          await capture("orbit-pal-running.png");
          await click("[data-helper-talk]");
          const helperOpened = await win.webContents.executeJavaScript(`Boolean(document.querySelector('.desktop-helper')) && Boolean(document.querySelector('.helper-window'))`);
          if (!helperOpened) throw new Error("Clicking the desktop buddy did not open Orbit Pal chat");
          await capture("orbit-pal-installed.png");
          await click("[data-helper-close]");
          const helperClosed = await win.webContents.executeJavaScript(`Boolean(document.querySelector('.desktop-icons [data-open="helper"]')) && !document.querySelector('.desktop-helper') && !document.querySelector('.helper-window') && !document.querySelector('[data-task="helper"]')`);
          if (!helperClosed) throw new Error("Close Pal did not exit the buddy while preserving its installed icon");

          const searchFor = async (query, expectedUrl) => {
            const submitted = await win.webContents.executeJavaScript(`(() => { const form = document.querySelector('.orbit-search-form'); const input = form?.querySelector('input'); if (!form || !input) return false; input.value = ${JSON.stringify(query)}; form.requestSubmit(); return true; })()`);
            if (!submitted) throw new Error(`Search form unavailable for ${query}`);
            await new Promise((resolve) => setTimeout(resolve, 120));
            const found = await win.webContents.executeJavaScript(`Boolean(document.querySelector('[data-nav="${expectedUrl}"]'))`);
            if (!found) throw new Error(`Search for ${query} did not return ${expectedUrl}`);
          };
          await searchFor("food", "web://cosmiccrust.biz/home");
          await click('[data-nav="web://cosmiccrust.biz/home"]');
          const pizzaReady = await win.webContents.executeJavaScript(`Boolean(document.querySelector('.pizza-page')) && Boolean(document.querySelector('.page-comments')) && Boolean(document.querySelector('.midi-led.playing')) && document.querySelector('.midi-controls > span')?.textContent.includes('/2') && document.querySelector('.midi-track code')?.textContent.endsWith('.mp3')`);
          if (!pizzaReady) throw new Error("Cosmic Crust page skeleton was incomplete");
          await capture("cosmic-crust.png");
          await click('[data-nav="web://cosmiccrust.biz/menu"]');
          const menuReady = await win.webContents.executeJavaScript(`Boolean(document.querySelector('.cosmic-menu-page .cosmic-menu-grid')) && !document.querySelector('.page-comments')`);
          if (!menuReady) throw new Error("Cosmic Crust menu was incomplete or had a separate comment thread");
          await capture("cosmic-crust-menu.png");
          await click('[data-nav="web://cosmiccrust.biz/arcade"]');
          if (await win.webContents.executeJavaScript(`document.querySelectorAll('.arcade-leaderboards article').length !== 3 || Boolean(document.querySelector('.page-comments'))`)) throw new Error("Cosmic Crust arcade was incomplete or had a separate comment thread");
          await capture("cosmic-crust-arcade.png");
          await click('[data-nav="web://cosmiccrust.biz/alienclub"]');
          if (await win.webContents.executeJavaScript(`document.querySelectorAll('.club-perks article').length !== 3 || Boolean(document.querySelector('.page-comments'))`)) throw new Error("Cosmic Crust Alien Club was incomplete or had a separate comment thread");
          await capture("cosmic-crust-alien-club.png");
          await click('[data-browser="home"]');
          await searchFor("tech", "web://bytebarn.com/home");
          await click('[data-nav="web://bytebarn.com/home"]');
          const byteBarnReady = await win.webContents.executeJavaScript(`Boolean(document.querySelector('.bytebarn-brand-lockup img[alt="Byte Barn Computer Superstore logo"]')) && document.querySelectorAll('.bytebarn-brand-promise img').length === 2 && document.body.textContent.includes('CopperPeak Summit II') && !document.body.textContent.includes('Pentium') && Boolean(document.querySelector('.bytebarn-product .business-web-art')) && Math.abs((document.querySelector('.bytebarn-commercial video[data-stop-page-music]')?.volume ?? -1) - 0.5) < 0.001 && Boolean(document.querySelector('.page-comments')) && Boolean(document.querySelector('.midi-led.playing')) && document.querySelector('.midi-track b')?.textContent === 'Byte Barn Deal' && document.querySelector('.midi-track code')?.textContent === 'byte-barn-deal.mp3'`);
          if (!byteBarnReady) throw new Error("Byte Barn campaign page was incomplete");
          const byteBarnVideoInterlockReady = await win.webContents.executeJavaScript(`(async () => { const video = document.querySelector('.bytebarn-commercial video'); if (!video) return false; video.muted = true; try { await video.play(); } catch { return false; } await new Promise((resolve) => setTimeout(resolve, 100)); const stopped = !document.querySelector('.page-midi-player')?.classList.contains('playing') && !document.querySelector('.midi-led')?.classList.contains('playing') && document.querySelector('[data-page-music]')?.textContent.includes('Play'); video.pause(); return stopped; })()`);
          if (!byteBarnVideoInterlockReady) throw new Error("Byte Barn commercial did not stop OrbitAmp playback");
          await capture("byte-barn.png");
          await click('[data-nav="web://bytebarn.com/systems"]');
          const systemsReady = await win.webContents.executeJavaScript(`Boolean(document.querySelector('.bytebarn-systems-page .system-comparison')) && document.body.textContent.includes('CopperPeak Trailhead') && document.body.textContent.includes('CopperPeak Summit III') && !document.body.textContent.includes('Celeron') && !document.body.textContent.includes('Pentium') && !document.querySelector('.page-comments')`);
          if (!systemsReady) throw new Error("Byte Barn systems page was incomplete or had a separate comment thread");
          await capture("byte-barn-systems.png");
          await click('[data-nav="web://bytebarn.com/software"]');
          if (await win.webContents.executeJavaScript(`document.querySelectorAll('.software-shelf article').length !== 5 || Boolean(document.querySelector('.page-comments'))`)) throw new Error("Byte Barn software aisle was incomplete or had a separate comment thread");
          await capture("byte-barn-software.png");
          await click('[data-nav="web://bytebarn.com/service"]');
          if (await win.webContents.executeJavaScript(`document.querySelectorAll('.service-menu article').length !== 4 || document.querySelectorAll('.bytebarn-service-brand img').length !== 2 || Boolean(document.querySelector('.page-comments'))`)) throw new Error("Byte Barn service page was incomplete, unbranded, or had a separate comment thread");
          await capture("byte-barn-service.png");
          await click('[data-browser="home"]');
          await searchFor("animals", "web://pawsnclaws.net/home");
          await click('[data-nav="web://pawsnclaws.net/home"]');
          const pawsReady = await win.webContents.executeJavaScript(`Boolean(document.querySelector('.pickles-card .business-web-art')) && Boolean(document.querySelector('.page-comments')) && Boolean(document.querySelector('.midi-led.playing'))`);
          if (!pawsReady) throw new Error("Paws & Claws campaign page was incomplete");
          await capture("paws-and-claws.png");
          await click('[data-nav="web://pawsnclaws.net/adoption"]');
          const adoptionReady = await win.webContents.executeJavaScript(`Boolean(document.querySelector('.paws-adoption-page .adoption-steps')) && !document.querySelector('.page-comments')`);
          if (!adoptionReady) throw new Error("Paws & Claws adoption page was incomplete or had a separate comment thread");
          await capture("paws-adoption.png");
          await click('[data-nav="web://pawsnclaws.net/departments"]');
          if (await win.webContents.executeJavaScript(`document.querySelectorAll('.department-map-grid article').length !== 3 || Boolean(document.querySelector('.page-comments'))`)) throw new Error("Paws & Claws departments were incomplete or had a separate comment thread");
          await capture("paws-departments.png");
          await click('[data-nav="web://pawsnclaws.net/photos"]');
          if (await win.webContents.executeJavaScript(`document.querySelectorAll('.pet-photo-wall article').length !== 6 || Boolean(document.querySelector('.page-comments'))`)) throw new Error("Paws & Claws photo wall was incomplete or had a separate comment thread");
          await capture("paws-photo-wall.png");
          await click('[data-browser="home"]');

          await searchFor("robot toys", "web://rocketbox.toys/home");
          await click('[data-nav="web://rocketbox.toys/home"]');
          const rocketboxReady = await win.webContents.executeJavaScript(`Boolean(document.querySelector('.rocketbox-page .rocketbox-product .kids-business-art')) && Boolean(document.querySelector('.page-comments')) && Boolean(document.querySelector('.midi-led.playing')) && ['Rocket Box Toys', 'Rocket Box Launch Day'].includes(document.querySelector('.midi-track b')?.textContent) && document.querySelector('.midi-controls > span')?.textContent.includes('/2')`);
          if (!rocketboxReady) throw new Error("Rocketbox Toys campaign page was incomplete");
          await capture("kids-rocketbox.png");
          await click('[data-nav="web://rocketbox.toys/catalog"]');
          const rocketboxCatalogReady = await win.webContents.executeJavaScript(`Boolean(document.querySelector('.rocketbox-catalog-page .rocketbox-catalog-grid')) && !document.querySelector('.page-comments')`);
          if (!rocketboxCatalogReady) throw new Error("Rocketbox catalog was incomplete or had a separate comment thread");
          await capture("kids-rocketbox-catalog.png");
          await click('[data-browser="home"]');

          await searchFor("breakfast", "web://moonmunch.com/home");
          await click('[data-nav="web://moonmunch.com/home"]');
          const moonmunchReady = await win.webContents.executeJavaScript(`Boolean(document.querySelector('.moonmunch-page .moonmunch-mascot .kids-business-art')) && Boolean(document.querySelector('.page-comments')) && Boolean(document.querySelector('.midi-led.playing')) && document.querySelector('.page-midi-player')?.textContent.includes('Moon Munch Blast')`);
          if (!moonmunchReady) throw new Error("Moon Munch campaign page was incomplete");
          await capture("kids-moon-munch.png");
          await click('[data-nav="web://moonmunch.com/prizes"]');
          const moonmunchPrizesReady = await win.webContents.executeJavaScript(`Boolean(document.querySelector('.moonmunch-prizes-page .prize-zone-hero')) && !document.querySelector('.page-comments')`);
          if (!moonmunchPrizesReady) throw new Error("Moon Munch prize page was incomplete or had a separate comment thread");
          await capture("kids-moon-munch-prizes.png");
          await click('[data-browser="home"]');

          await searchFor("saturday cartoons", "web://toonburst.tv/home");
          await click('[data-nav="web://toonburst.tv/home"]');
          const toonburstReady = await win.webContents.executeJavaScript(`Boolean(document.querySelector('.toonburst-page .toonburst-hero .kids-business-art')) && Boolean(document.querySelector('.page-comments')) && Boolean(document.querySelector('.midi-led.playing')) && document.querySelector('.page-midi-player')?.textContent.includes('ToonBurst TV')`);
          if (!toonburstReady) throw new Error("ToonBurst campaign page was incomplete");
          await capture("kids-toonburst.png");
          await click('[data-nav="web://toonburst.tv/schedule"]');
          const toonburstScheduleReady = await win.webContents.executeJavaScript(`document.querySelectorAll('.toonburst-schedule-page .toonburst-grid article').length === 6 && !document.querySelector('.page-comments')`);
          if (!toonburstScheduleReady) throw new Error("ToonBurst schedule was incomplete or had a separate comment thread");
          await capture("kids-toonburst-schedule.png");
          await click('[data-browser="home"]');

          const dealerSearchSubmitted = await win.webContents.executeJavaScript(`(() => { const form = document.querySelector('.orbit-search-form'); const input = form?.querySelector('input'); if (!form || !input) return false; input.value = 'used car dealership'; form.requestSubmit(); return true; })()`);
          if (!dealerSearchSubmitted) throw new Error("Used-car search form was unavailable");
          await new Promise((resolve) => setTimeout(resolve, 120));
          const dealerResults = await win.webContents.executeJavaScript(`Array.from(document.querySelectorAll('.search-results [data-nav]')).map((result) => result.getAttribute('data-nav'))`);
          for (const expectedUrl of ["web://kingcalscars.biz/home", "web://honestearl.com/home"]) {
            if (!dealerResults.includes(expectedUrl)) throw new Error(`Used-car search missed ${expectedUrl}: ${JSON.stringify(dealerResults)}`);
          }

          await click('[data-nav="web://kingcalscars.biz/home"]');
          const kingCalReady = await win.webContents.executeJavaScript(`(() => ({ page: Boolean(document.querySelector('.kingcal-page .cal-portrait .dealer-photo')), playlist: document.querySelector('.page-midi-player')?.classList.contains('has-playlist'), trackCount: document.querySelector('.midi-controls > span')?.textContent, trackFile: document.querySelector('.midi-track code')?.textContent, trackLabel: document.querySelector('.midi-track b')?.textContent, musicScope: document.querySelector('.page-midi-player')?.getAttribute('data-music-scope'), musicSource: document.querySelector('.page-midi-player')?.getAttribute('data-midi-source'), commercials: document.querySelectorAll('.cal-commercial-grid figure').length, soldOut: document.querySelector('.cal-album-ad i')?.textContent.replace(/\\s+/g, ' ').trim(), comments: document.querySelectorAll('.page-comment').length, earl: Array.from(document.querySelectorAll('.page-comment header b')).some((node) => node.textContent === 'Honest_Earl'), customer: Array.from(document.querySelectorAll('.page-comment header b')).some((node) => node.textContent === 'DeniseM'), fan: Array.from(document.querySelectorAll('.page-comment header b')).some((node) => node.textContent === 'TeeVeeTom') }))()`);
          if (!kingCalReady.page || !kingCalReady.playlist || !kingCalReady.trackCount.includes("/34") || !kingCalReady.trackFile.endsWith(".mp3") || /secret/i.test(kingCalReady.trackLabel) || kingCalReady.commercials !== 9 || kingCalReady.soldOut !== "SOLDOUT!" || kingCalReady.comments < 8 || !kingCalReady.earl || !kingCalReady.customer || !kingCalReady.fan) throw new Error(`King Cal page, commercial archive, playlist, or seeded comments were incomplete: ${JSON.stringify(kingCalReady)}`);
          const authorLinksReady = await win.webContents.executeJavaScript(`Boolean(document.querySelector('.comment-author-link[data-nav="web://honestearl.com/home"]')) && !Array.from(document.querySelectorAll('.page-comment header b')).find((node) => node.textContent === 'DeniseM')?.querySelector('.comment-author-link')`);
          if (!authorLinksReady) throw new Error("Known comment authors were not linked, or an unknown visitor received a dead profile link");
          await click('.comment-author-link[data-nav="web://honestearl.com/home"]');
          if (!await win.webContents.executeJavaScript(`Boolean(document.querySelector('.earl-page'))`)) throw new Error("Clicking Honest Earl's comment username did not open his homepage");
          await click('[data-browser="back"]');
          await capture("dealer-king-cal.png");
          await win.webContents.executeJavaScript(`document.querySelector('.cal-commercial-vault')?.scrollIntoView({ block: 'start' })`);
          await capture("dealer-king-cal-commercials.png");
          await win.webContents.executeJavaScript(`document.querySelector('.page-comments')?.scrollIntoView({ block: 'start' })`);
          await capture("dealer-king-cal-comments.png");
          await click('[data-nav="web://kingcalscars.biz/inventory"]');
          const kingCalInventoryReady = await win.webContents.executeJavaScript(`(() => ({ comments: Boolean(document.querySelector('.page-comments')), inventory: document.querySelectorAll('.cal-inventory-grid article').length, musicScope: document.querySelector('.page-midi-player')?.getAttribute('data-music-scope'), musicSource: document.querySelector('.page-midi-player')?.getAttribute('data-midi-source') }))()`);
          if (kingCalInventoryReady.comments || kingCalInventoryReady.inventory !== 3 || kingCalInventoryReady.musicScope !== kingCalReady.musicScope || kingCalInventoryReady.musicSource !== kingCalReady.musicSource) throw new Error(`King Cal inventory or domain-scoped music was incomplete: ${JSON.stringify(kingCalInventoryReady)}`);
          await capture("dealer-king-cal-inventory.png");

          await click('[data-nav="web://kingcalscars.biz/home"]');
          await click('[data-nav="web://honestearl.com/home"]');
          const honestEarlReady = await win.webContents.executeJavaScript(`(() => ({ page: Boolean(document.querySelector('.earl-page .earl-hero .dealer-photo')), playlist: document.querySelector('.page-midi-player')?.classList.contains('has-playlist'), trackCount: document.querySelector('.midi-controls > span')?.textContent, trackFile: document.querySelector('.midi-track code')?.textContent, comments: document.querySelectorAll('.page-comment').length, cal: Array.from(document.querySelectorAll('.page-comment header b')).some((node) => node.textContent === 'KingCalCars'), customer: Array.from(document.querySelectorAll('.page-comment header b')).some((node) => node.textContent === 'Tina_R') }))()`);
          if (!honestEarlReady.page || !honestEarlReady.playlist || !honestEarlReady.trackCount.includes('/5') || !honestEarlReady.trackFile.endsWith('.mp3') || honestEarlReady.comments < 6 || !honestEarlReady.cal || !honestEarlReady.customer) throw new Error(`Honest Earl page, music, or seeded feud comments were incomplete: ${JSON.stringify(honestEarlReady)}`);
          await capture("dealer-honest-earl.png");
          await win.webContents.executeJavaScript(`document.querySelector('.page-comments')?.scrollIntoView({ block: 'start' })`);
          await capture("dealer-honest-earl-comments.png");
          await click('[data-nav="web://honestearl.com/inventory"]');
          if (await win.webContents.executeJavaScript(`Boolean(document.querySelector('.page-comments')) || document.querySelectorAll('.earl-inventory-grid article').length !== 3`)) throw new Error("Honest Earl inventory was incomplete or had a separate comment thread");
          await capture("dealer-honest-earl-inventory.png");
          await click('[data-browser="home"]');

          const fillerBusinesses = [
            ["video rental", "web://rewindharbor.video/home"],
            ["laundromat", "web://bubbleborough.com/home"],
            ["florist", "web://snapdragonstring.floral/home"],
            ["travel agent", "web://farawaydesk.travel/home"],
            ["copy fax", "web://inkmoth.copy/home"],
            ["furniture sofa", "web://sofasafari.furn/home"],
            ["family dentist", "web://molarmeadow.dent/home"],
            ["plumber drain", "web://gurglebros.plumb/home"],
            ["credit union savings", "web://neighbornest.cu/home"],
            ["hair salon", "web://halocomb.salon/home"]
          ];
          for (const [query, expectedUrl] of fillerBusinesses) {
            await searchFor(query, expectedUrl);
            await click(`[data-nav="${expectedUrl}"]`);
            const fillerReady = await win.webContents.executeJavaScript(`(() => ({
              page: Boolean(document.querySelector('.filler-business-page')),
              logo: Boolean(document.querySelector('.business-logo.filler-business-art')),
              photos: document.querySelectorAll('.filler-business-gallery .filler-business-art').length,
              comments: document.querySelectorAll('.page-comment').length,
              player: Boolean(document.querySelector('.page-midi-player')),
              deadLinks: document.querySelectorAll('.filler-business-page [data-nav]').length
            }))()`);
            if (!fillerReady.page || !fillerReady.logo || fillerReady.photos < 1 || fillerReady.comments < 2 || !fillerReady.player || fillerReady.deadLinks !== 0) {
              throw new Error(`Filler business ${expectedUrl} was incomplete: ${JSON.stringify(fillerReady)}`);
            }
            await click('[data-browser="home"]');
          }
          await searchFor("video rental", "web://rewindharbor.video/home");
          await click('[data-nav="web://rewindharbor.video/home"]');
          await capture("filler-business-rewind-harbor.png");
          await click('[data-browser="home"]');

          const consoleSearchSubmitted = await win.webContents.executeJavaScript(`(() => { const form = document.querySelector('.orbit-search-form'); const input = form?.querySelector('input'); if (!form || !input) return false; input.value = 'video game console'; form.requestSubmit(); return true; })()`);
          if (!consoleSearchSubmitted) throw new Error("Console search form was unavailable");
          await new Promise((resolve) => setTimeout(resolve, 120));
          const consoleResults = await win.webContents.executeJavaScript(`Array.from(document.querySelectorAll('.search-results [data-nav]')).map((result) => result.getAttribute('data-nav'))`);
          for (const expectedUrl of ["web://pulsenet.red/home", "web://vanta2.com/home", "web://cubit.fun/home"]) {
            if (!consoleResults.includes(expectedUrl)) throw new Error(`Video game console search missed ${expectedUrl}: ${JSON.stringify(consoleResults)}`);
          }

          await click('[data-nav="web://pulsenet.red/home"]');
          const pulseReady = await win.webContents.executeJavaScript(`Boolean(document.querySelector('.pulse-page .pulse-machine')) && Boolean(document.querySelector('.page-comments')) && Boolean(document.querySelector('.midi-led.playing'))`);
          if (!pulseReady) throw new Error("PULSE/NET homepage was incomplete");
          await capture("console-pulsenet.png");
          await click('[data-nav="web://pulsenet.red/network"]');
          if (await win.webContents.executeJavaScript(`Boolean(document.querySelector('.page-comments'))`)) throw new Error("PULSE/NET subpage incorrectly had a comment thread");

          await click('[data-browser="home"]');
          await searchFor("dvd games", "web://vanta2.com/home");
          await click('[data-nav="web://vanta2.com/home"]');
          const vantaReady = await win.webContents.executeJavaScript(`Boolean(document.querySelector('.vanta-page .vanta-console')) && Boolean(document.querySelector('.page-comments')) && Boolean(document.querySelector('.midi-led.playing'))`);
          if (!vantaReady) throw new Error("VANTA2 homepage was incomplete");
          await capture("console-vanta2.png");
          await click('[data-nav="web://vanta2.com/spec"]');
          if (await win.webContents.executeJavaScript(`Boolean(document.querySelector('.page-comments'))`)) throw new Error("VANTA2 subpage incorrectly had a comment thread");

          await click('[data-browser="home"]');
          await searchFor("family multiplayer", "web://cubit.fun/home");
          await click('[data-nav="web://cubit.fun/home"]');
          const cubitReady = await win.webContents.executeJavaScript(`Boolean(document.querySelector('.cubit-page .cubit-product')) && Boolean(document.querySelector('.page-comments')) && Boolean(document.querySelector('.midi-led.playing'))`);
          if (!cubitReady) throw new Error("CUBIT homepage was incomplete");
          await capture("console-cubit.png");
          await click('[data-nav="web://cubit.fun/games"]');
          if (await win.webContents.executeJavaScript(`Boolean(document.querySelector('.page-comments'))`)) throw new Error("CUBIT subpage incorrectly had a comment thread");
          await click('[data-browser="home"]');

          await click('[data-nav="web://rainbow.gdn/home"]');
          if (!await win.webContents.executeJavaScript(`Boolean(document.querySelector('.rainbow-home-grid')) && Boolean(document.querySelector('.page-comments')) && Array.from(document.querySelectorAll('.page-comment.visitor')).some((comment) => comment.textContent.includes('xX_DarkRaven_Xx') && comment.textContent.includes('not visiting again on purpose') && comment.querySelector('[data-nav="web://raven.web/home"]')) && Boolean(document.querySelector('.browser-toolbar [data-download-page="web://rainbow.gdn/home"]')) && !document.querySelector('.evidence-download-bar')`)) throw new Error("Refined Rainbow Garden homepage was incomplete or did not establish the linked DarkRaven connection");
          await capture("refined-rainbow-garden.png");
          await click('[data-nav="web://rainbow.gdn/about"]');
          if (await win.webContents.executeJavaScript(`!document.querySelector('.juniper-profile') || Boolean(document.querySelector('.page-comments')) || !document.querySelector('.browser-toolbar [data-download-page="web://rainbow.gdn/about"]')`)) throw new Error("Rainbow about page was incomplete, had its own comment thread, or could not be saved from the browser toolbar");
          await click('[data-download-page="web://rainbow.gdn/about"]');
          if (!await win.webContents.executeJavaScript(`Boolean(document.querySelector('.browser-toolbar .save-page.active'))`)) throw new Error("Browser toolbar save control did not mark an ordinary saved page");
          await capture("refined-rainbow-about.png");
          await click('[data-nav="web://rainbow.gdn/modem"]');
          if (await win.webContents.executeJavaScript(`!document.querySelector('.cat-corner-grid') || Boolean(document.querySelector('.page-comments'))`)) throw new Error("Modem's Cat Corner was incomplete or had its own comment thread");
          await capture("refined-rainbow-modem.png");
          await click('[data-nav="web://rainbow.gdn/home"]');
          await click('[data-nav="web://rainbow.gdn/guestbook"]');
          const signatureSubmitted = await win.webContents.executeJavaScript(`(() => { const form = document.querySelector('.guestbook-form'); const input = form?.querySelector('textarea'); if (!form || !input) return false; input.value = 'Your garden page is wonderful!'; input.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', bubbles: true })); return true; })()`);
          if (!signatureSubmitted) throw new Error("Rainbow guestbook form was unavailable");
          const signatureDeadline = Date.now() + 90_000;
          let signed = false;
          while (Date.now() < signatureDeadline && !signed) {
            await new Promise((resolve) => setTimeout(resolve, 300));
            signed = await win.webContents.executeJavaScript(`Boolean(document.querySelector('.player-signature')) && !document.querySelector('.guestbook-form')`);
          }
          if (!signed) throw new Error("One-time Rainbow guestbook signature did not persist in the page");
          const ravenAddressed = await win.webContents.executeJavaScript(`(() => { const form = document.querySelector('.address-form'); const input = form?.querySelector('input'); if (!form || !input) return false; input.value = 'web://raven.web/home'; form.requestSubmit(); return true; })()`);
          if (!ravenAddressed) throw new Error("Could not enter DarkRaven's address directly");
          await new Promise((resolve) => setTimeout(resolve, 120));
          if (!await win.webContents.executeJavaScript(`document.querySelectorAll('.raven-case-card').length === 3 && Boolean(document.querySelector('.page-comments'))`)) throw new Error("Refined DarkRaven homepage was incomplete");
          await capture("refined-darkraven.png");
          await click('[data-nav="web://raven.web/files"]');
          if (await win.webContents.executeJavaScript(`document.querySelectorAll('.forbidden-file-list article').length !== 4 || Boolean(document.querySelector('.page-comments'))`)) throw new Error("DarkRaven's file index was incomplete or had its own comment thread");
          await capture("refined-darkraven-files.png");
          await click('[data-nav="web://raven.web/links"]');
          if (await win.webContents.executeJavaScript(`document.querySelectorAll('.shadow-link-map [data-nav]').length !== 4 || Boolean(document.querySelector('.page-comments'))`)) throw new Error("DarkRaven's shadow links were incomplete or had their own comment thread");
          await capture("refined-darkraven-links.png");
          await click('[data-nav="web://raven.web/orbit"]');
          if (!await win.webContents.executeJavaScript(`Boolean(document.querySelector('.orbit-evidence-grid'))`)) throw new Error("DarkRaven's Orbit Hole case file was incomplete");
          await capture("refined-darkraven-orbit.png");
          await click('[data-browser="home"]');
          const searched = await win.webContents.executeJavaScript(`(() => { const form = document.querySelector('.orbit-search-form'); const input = form?.querySelector('input'); if (!form || !input) return false; input.value = 'below'; form.requestSubmit(); return true; })()`);
          if (!searched) throw new Error("OrbitNet search form was not available");
          await new Promise((resolve) => setTimeout(resolve, 120));
          await click('[data-nav="web://orbitnet.local/below"]');
          const hiddenText = await win.webContents.executeJavaScript(`document.querySelector('.system-hidden-page')?.textContent || ''`);
          if (!hiddenText.includes("PUBLIC INDEX: FALSE")) throw new Error("Unlisted maintenance page was not discoverable through phrase search");
          await click('[data-nav="web://home"]');
          const nightSignalAddressed = await win.webContents.executeJavaScript(`(() => { const form = document.querySelector('.address-form'); const input = form?.querySelector('input'); if (!form || !input) return false; input.value = 'web://nightsignal.net/home'; form.requestSubmit(); return true; })()`);
          if (!nightSignalAddressed) throw new Error("Could not enter the Night Signal address directly");
          await new Promise((resolve) => setTimeout(resolve, 120));
          if (!await win.webContents.executeJavaScript(`Boolean(document.querySelector('.signal-console')) && Boolean(document.querySelector('.page-comments'))`)) throw new Error("Refined Night Signal homepage was incomplete");
          await capture("refined-night-signal.png");
          await click('[data-nav="web://nightsignal.net/fieldlog"]');
          if (await win.webContents.executeJavaScript(`document.querySelectorAll('.log-timeline article').length !== 3 || Boolean(document.querySelector('.page-comments'))`)) throw new Error("Night Signal field log was incomplete or had its own comment thread");
          await capture("refined-night-signal-log.png");
          await click('[data-nav="web://nightsignal.net/archive"]');
          if (await win.webContents.executeJavaScript(`document.querySelectorAll('.archive-page tbody tr').length !== 5 || Boolean(document.querySelector('.page-comments'))`)) throw new Error("Night Signal archive was incomplete or had its own comment thread");
          await capture("refined-night-signal-archive.png");
          await click('[data-download="signal-note"]');
          await click('[data-open="files"]');
          const foundFile = await win.webContents.executeJavaScript(`(() => { const file = document.querySelector('[data-file="signal-note"]'); if (!file) return false; file.click(); return true; })()`);
          if (!foundFile) throw new Error("Downloaded clue did not appear in My Files");
          await new Promise((resolve) => setTimeout(resolve, 150));
          const clueText = await win.webContents.executeJavaScript(`document.querySelector('.file-viewer pre')?.textContent || ''`);
          if (!clueText.includes("LOOK BEHIND ORBIT") || !clueText.includes("four-digit lock") || clueText.includes("vertical slice")) {
            throw new Error("Downloaded clue contents were incorrect or still contained demo copy");
          }
          const saved = await readSave();
          if (
            !saved.flags.signal_note_downloaded ||
            !saved.flags.orbit_pal_installed ||
            !saved.downloads.some((file) => file.id === "evidence:web://rainbow.gdn/about") ||
            !saved.downloads.some((file) => file.id === "signal-note")
          ) throw new Error("Discovery, browser page copy, and helper state were not persisted");
          const image = await win.webContents.capturePage();
          const target = path.resolve(__dirname, "artifacts", "clue-flow.png");
          await fs.mkdir(path.dirname(target), { recursive: true });
          await fs.writeFile(target, image.toPNG());
          console.log("SMOKE_OK: browsed all eight OrbitNet zones, installed Orbit Pal, found all twenty-one businesses through related searches, verified the business campaigns plus their page-music/comment boundaries and seeded dealer feud, browsed to the archive, and persisted downloads.");
        } catch (error) {
          console.error("SMOKE_FAILED:", error);
          process.exitCode = 1;
        } finally {
          app.exit(process.exitCode ?? 0);
        }
      }, 500);
    });
  }

  if (process.env.STORY_SMOKE_TEST) {
    win.webContents.once("did-finish-load", () => {
      setTimeout(async () => {
        try {
          const wait = (milliseconds = 140) => new Promise((resolve) => setTimeout(resolve, milliseconds));
          const address = async (url) => {
            const submitted = await win.webContents.executeJavaScript(`(() => {
              if (!document.querySelector('.address-form')) document.querySelector('[data-open="browser"]')?.click();
              const form = document.querySelector('.address-form');
              const input = form?.querySelector('input');
              if (!form || !input) return false;
              input.value = ${JSON.stringify(url)};
              form.requestSubmit();
              return true;
            })()`);
            if (!submitted) throw new Error(`Could not navigate to ${url}`);
            await wait();
          };
          const follow = async (selector) => {
            const clicked = await win.webContents.executeJavaScript(`(() => {
              const button = document.querySelector(${JSON.stringify(selector)});
              if (!button || !button.getClientRects().length) return false;
              button.click();
              return true;
            })()`);
            if (!clicked) throw new Error("Campaign link missing or hidden: " + selector);
            await wait();
          };
          const wakeFromPhaseTransition = async (phase) => {
            const woke = await win.webContents.executeJavaScript(`(() => {
              const overlay = document.querySelector('.phase-transition-${phase}');
              const button = overlay?.querySelector('[data-phase-wake]');
              if (!overlay || !button) return false;
              button.click();
              return true;
            })()`);
            if (!woke) throw new Error(`Phase ${phase} did not present an overnight transition`);
            await wait(250);
          };
          const capture = async (name) => {
            const image = await win.webContents.capturePage();
            const target = path.resolve(__dirname, "artifacts", name);
            await fs.mkdir(path.dirname(target), { recursive: true });
            await fs.writeFile(target, image.toPNG());
          };
          const capturePhaseTwoPage = async (name) => {
            await wait(1250);
            await win.webContents.executeJavaScript(`document.querySelectorAll('[data-dismiss-notification]').forEach((button) => button.click())`);
            const image = await win.webContents.capturePage();
            const target = path.resolve(__dirname, "artifacts", name);
            await fs.mkdir(path.dirname(target), { recursive: true });
            await fs.writeFile(target, image.toPNG());
          };
          const sleep = async (option) => {
            const advanced = await win.webContents.executeJavaScript(`(() => {
              document.querySelector('[data-start]')?.click();
              document.querySelector('[data-session="sleep"]')?.click();
              const button = document.querySelector('[data-sleep-hours="${option}"]');
              if (!button) return false;
              button.click();
              return true;
            })()`);
            if (!advanced) throw new Error(`Could not advance story clock by ${option}`);
            await wait(300);
          };

          const searched = await win.webContents.executeJavaScript(`(() => { const form = document.querySelector('.orbit-search-form'); const input = form?.querySelector('input'); if (!form || !input) return false; input.value = 'legacy orbitos continuity'; form.requestSubmit(); return true; })()`);
          if (!searched) throw new Error("Orbit search was unavailable");
          await wait();
          const hiddenSearchLeak = await win.webContents.executeJavaScript(`Array.from(document.querySelectorAll('.search-results code')).some((node) => node.textContent.includes('legacy.orbitos'))`);
          if (hiddenSearchLeak) throw new Error("The explicit-address-only OrbitOS archive leaked into search");

          await address("web://morrow-five.net/home");
          if (!await win.webContents.executeJavaScript(`Boolean(document.querySelector('.not-found'))`)) throw new Error("Phase-two Morrow Five page was available during phase one");
          await address("web://midnight-dial.net/log");
          if (!await win.webContents.executeJavaScript(`Boolean(document.querySelector('.not-found'))`)) throw new Error("Phase-two rumor page was available during phase one");
          await address("web://oldnet.orbit/users/orbitalmechanic");
          if (!await win.webContents.executeJavaScript(`Boolean(document.querySelector('.not-found'))`)) throw new Error("Phase-three dormant account page was available during phase one");
          await address("web://orbitnet.local/zones/newcomers");
          if (!await win.webContents.executeJavaScript(`Boolean(document.querySelector('.not-found'))`)) throw new Error("Phase-two newcomer zone was available during phase one");
          await address("web://fanverse.zone/clubs/byte-barn-beat-exchange");
          if (!await win.webContents.executeJavaScript(`Boolean(document.querySelector('.not-found'))`)) throw new Error("Phase-two Byte Barn fan hub was available during phase one");
          await address("web://orbitnet.local/zones/soundwave");
          if (!await win.webContents.executeJavaScript(`document.querySelectorAll('.soundwave-member-card').length === 6 && Array.from(document.querySelectorAll('.soundwave-member-card')).every(card => card.querySelector('i > img[src]')) && !document.querySelector('.soundwave-revival-card')`)) {
            throw new Error("Phase-one SoundWave directory did not contain six illustrated ordinary member pages");
          }
          for (const soundwaveUrl of [
            "web://soundwave.zone/users/starlinesteph/home",
            "web://soundwave.zone/users/safetypinsid/home",
            "web://soundwave.zone/users/flannelmason/home",
            "web://soundwave.zone/users/subbasssimon/home",
            "web://soundwave.zone/users/countrycass/home",
            "web://soundwave.zone/users/rhymetaperico/home"
          ]) {
            await address(soundwaveUrl);
            const expectedImages = soundwaveUrl.includes("rhymetaperico") ? 6 : 3;
            if (!await win.webContents.executeJavaScript(`Boolean(document.querySelector('.sound-user-page')) && document.querySelectorAll('.sound-user-page .sound-member-photo img').length >= ${expectedImages} && Boolean(document.querySelector('.page-comments')) && !document.querySelector('.byte-barn-cover-update')`)) {
              throw new Error(`Phase-one SoundWave member page was incomplete, unillustrated, or revealed the cover wave early: ${soundwaveUrl}`);
            }
            if (soundwaveUrl.includes("subbasssimon")) {
              const simonMusicReady = await win.webContents.executeJavaScript(`document.querySelector('.page-midi-player')?.classList.contains('has-playlist') && document.querySelector('.midi-controls > span')?.textContent.includes('/2') && ['neon-dreams.mp3', 'neon-breeze.mp3'].includes(document.querySelector('.midi-track code')?.textContent || '')`);
              if (!simonMusicReady) throw new Error("SubBass Simon did not receive his two-track ambient MP3 playlist");
            }
          }
          await address("web://soundwave.zone/users/rhymetaperico/home");
          if (!await win.webContents.executeJavaScript(`Boolean(document.querySelector('.rico-listening-guide')) && Boolean(document.querySelector('[data-aim-owner="rhymetape_rico"]')) && document.body.textContent.includes('Corny hook. Crooked clap. Tiny keyboard stab.')`)) {
            throw new Error("Main-character Rico did not expose his phase-one music-guide breadcrumb and OIM contact");
          }
          await capture("story-soundwave-rico.png");
          await address("web://soundwave.zone/users/rhymetaperico/deep-cuts");
          if (!await win.webContents.executeJavaScript(`document.querySelectorAll('.rico-guide-list article').length === 4 && document.querySelectorAll('.rico-guide-archive img').length === 3 && Boolean(document.querySelector('.rico-byte-barn-pick [data-nav="web://bytebarn.com/home"]')) && document.body.textContent.includes('not a mystery') && !document.body.textContent.includes('OPEN BYTE BARN FOREVER')`)) {
            throw new Error("Rico's phase-one deep-cut guide did not quietly seed the Byte Barn jingle");
          }
          await capture("story-soundwave-rico-deep-cuts.png");

          await address("web://legacy.orbitos.local/admin/continuity");
          if (!(await win.webContents.executeJavaScript("Boolean(document.querySelector('.not-found'))")) ||
              (await readSave()).visited.includes("web://legacy.orbitos.local/admin/continuity")) {
            throw new Error("Phase-one address guess exposed or credited the restricted controller");
          }
          await address("web://rainbow.gdn/home");
          await follow('.garden-call [data-nav$="/guestbook"]');
          await follow('.guestbook-signatures [data-nav="web://raven.web/home"]');
          await capture("story-raven-lead.png");
          await follow('.raven-tip [data-nav$="/vault"]');
          await capture("story-raven-lock.png");
          await follow('[data-darkraven-vault] [data-nav$="/guestbook"]');
          await follow('.guestbook-signatures [data-nav$="/about"]');
          await follow('.juniper-profile [data-nav$="/vault"]');
          if (!await win.webContents.executeJavaScript(`Boolean(document.querySelector('[data-darkraven-vault]'))`)) throw new Error("DarkRaven Black File did not begin locked");
          const unlocked = await win.webContents.executeJavaScript(`(() => { const form = document.querySelector('[data-darkraven-vault]'); const input = form?.querySelector('input'); if (!form || !input) return false; input.value = '0614'; form.requestSubmit(); return true; })()`);
          if (!unlocked) throw new Error("Could not submit DarkRaven's authored password");
          await wait(250);
          let saved = await readSave();
          if (
            saved.storyPhase !== 1 ||
            !saved.flags.darkraven_vault_unlocked ||
            saved.flags.phase_two_transition_pending ||
            saved.flags.darkraven_conclusion_unlocked ||
            saved.bookmarks.includes("web://raven.web/vault") ||
            !saved.bookmarks.includes("web://legacy.orbitos.local/home") ||
            !await win.webContents.executeJavaScript(`Boolean(document.querySelector('.raven-vault-evidence')) && Boolean(document.querySelector('[data-nav="web://legacy.orbitos.local/home"]')) && document.querySelector('.story-url-chunk')?.textContent.includes('web://legacy.orbitos.local/home') && Boolean(document.querySelector('[data-darkraven-conclusion]')) && document.body.textContent.includes('OBSERVATIONS FIRST. THEORY ENCRYPTED.') && !document.querySelector('.raven-final-lock')?.textContent.includes('lower room') && !document.querySelector('.raven-master-theory') && !document.querySelector('.phase-transition-overlay')`)
          ) throw new Error("Juniper's birthday did not unlock only the Black File evidence layer");
          await capture("story-darkraven-evidence-layer.png");

          await follow('.raven-vault-evidence [data-case-jump]');
          await follow('.raven-final-lock [data-nav$="/fieldlog"]');
          await follow('.fieldlog-page [data-nav="web://legacy.orbitos.local/home"]');
          if (!await win.webContents.executeJavaScript(`Boolean(document.querySelector('.legacy-orbit-page')) && document.body.textContent.includes('ONE COMPUTER. ONE NETWORK. ONE ORBIT.')`)) throw new Error("Evidence layer's hidden OrbitOS archive did not load");
          await capture("story-orbitos-archive.png");
          await address("web://legacy.orbitos.local/technology");
          if (!await win.webContents.executeJavaScript(`(() => {
            const bottom = document.querySelector('.legacy-tech-page > table').getBoundingClientRect().bottom;
            const photos = [...document.querySelectorAll('.legacy-tech-page .generated-archive-strip figure')];
            return photos.length === 3 && photos.every(el => el.getBoundingClientRect().top >= bottom);
          })()`)) throw new Error("Technology photos overlap the network table");
          await win.webContents.executeJavaScript("document.querySelector('.legacy-tech-page .generated-archive-strip').scrollIntoView({block:'center'})");
          await wait();
          await capture("story-orbitos-technology.png");
          if (!await win.webContents.executeJavaScript(`document.body.textContent.includes('Continuity Host') && document.body.textContent.includes('lower room') && document.body.textContent.includes('central mainframe')`)) throw new Error("Old OrbitOS technology page did not connect the second-lock machine name to the lower room");
          await address("web://nightsignal.net/archive");
          if (!await win.webContents.executeJavaScript(`document.body.textContent.includes('caller_unknown.wav') && document.body.textContent.includes('the lower room') && document.body.textContent.includes('connection lost at 23:17')`)) throw new Error("Night Signal archive did not preserve the lost 23:17 lower-room clue");

          await address("web://orbitnet.local/below");
          if (!await win.webContents.executeJavaScript(`(() => {
            const submit = value => {
              const form = document.querySelector('[data-line-test]');
              form.elements.seconds.value = value;
              form.requestSubmit();
            };
            submit("11");
            if (!document.querySelector('[data-story-error="line"]').textContent.includes('Host clock')) return false;
            submit("07");
            return document.querySelector('.sync-test').textContent.includes('retain previous name');
          })()`)) throw new Error("Station clock offsets did not reconcile");
          await address("web://raven.web/vault");
          const conclusionUnlocked = await win.webContents.executeJavaScript(`(() => { const form = document.querySelector('[data-darkraven-conclusion]'); const input = form?.querySelector('input'); if (!form || !input) return false; input.value = 'continuity host'; form.requestSubmit(); return true; })()`);
          if (!conclusionUnlocked) throw new Error("Could not submit Raven's authored final-file password");
          await wait(250);
          saved = await readSave();
          if (
            saved.storyPhase !== 1 ||
            !saved.flags.darkraven_conclusion_unlocked ||
            !saved.flags.darkraven_conclusion_read ||
            !saved.flags.phase_two_transition_pending ||
            !await win.webContents.executeJavaScript(`Boolean(document.querySelector('.raven-conclusion-page .raven-master-theory')) && document.body.textContent.includes('THE DREAM EATERS ARE INVADING THROUGH ORBIT') && document.body.textContent.includes('Unless the aliens made me think that') && document.querySelectorAll('.raven-theory-scrapbook img').length === 9 && Array.from(document.querySelectorAll('.raven-theory-scrapbook img')).every((image) => image.naturalWidth > 0) && !document.querySelector('.raven-conclusion-page [data-nav]') && !document.querySelector('.phase-transition-overlay')`)
          ) throw new Error("Second clue chain did not open Raven's isolated final conclusion");
          await capture("story-darkraven-black-file.png");
          const phaseOneTransitionTime = new Date(saved.gameTime);
          await win.webContents.executeJavaScript("document.querySelector('[data-story-continue]').click()");
          if (!await win.webContents.executeJavaScript(`Boolean(document.querySelector('.phase-transition-prompt [data-phase-sleep]')) && Boolean(document.querySelector('.raven-conclusion-page'))`)) {
            throw new Error("Leaving Raven's conclusion did not pause for the explicit four-day transition");
          }
          const share = process.env.STORY_SHARE_FILE ? "file" : "notes";
          await win.webContents.executeJavaScript(`document.querySelector('[data-phase-reread]').click()`);
          await address("web://home");
          const sleptUntilTomorrow = await win.webContents.executeJavaScript(`(() => {
            const button = document.querySelector('[data-share="${share}"]');
            if (!button) return false;
            button.click();
            return true;
          })()`);
          if (!sleptUntilTomorrow) throw new Error("Could not confirm the phase-two overnight sleep");
          await wait(250);
          saved = await readSave();
          const response = saved.directMessages.find(message => message.id === "phase2-raven-private-file");
          if (saved.flags.raven_notes_only !== (share === "notes") || !response?.text.includes(share === "notes" ? "thanks" : "PRIVATE")) {
            throw new Error("Raven did not remember what the player shared");
          }
          if (process.env.STORY_SHARE_FILE) {
            console.log("STORY_SHARE_OK: full file choice and reaction saved.");
            return;
          }
          if (saved.storyPhase !== 2 || saved.flags.phase_two_transition_pending || !saved.directMessages.some((message) => message.id === "ghostline-phase2")) throw new Error("Overnight sleep did not activate phase two and ghostline");
          if (
            !saved.directMessages.some((message) => message.id === "phase2-mira-investigation") ||
            !saved.directMessages.some((message) => message.id === "phase2-raven-private-file") ||
            !saved.directMessages.some((message) =>
              message.id === "phase2-orbit-traffic-email" &&
              message.channel === "email" &&
              message.ownerId === "orbit_guide"
            ) ||
            saved.directMessages.some((message) => message.id === "phase2-raven-investigation" || message.id === "phase2-juniper-notes") ||
            saved.ambientPostQueue.some((job) => job.surface === "aim" || job.surface === "email")
          ) {
            throw new Error("The phase-two absence did not stay limited to Mira, Raven's personal complaint, and background page comments");
          }
          const phaseTwoReturnTime = new Date(saved.gameTime);
          if (
            phaseTwoReturnTime.getHours() !== 7 ||
            phaseTwoReturnTime.getTime() - phaseOneTransitionTime.getTime() < 72 * 60 * 60 * 1000 ||
            !await win.webContents.executeJavaScript(`Boolean(document.querySelector('.phase-transition-2')) && document.body.textContent.includes('FOUR DAYS LATER') && document.body.textContent.includes('kept Raven’s file to yourself') && document.body.textContent.includes('record shop bulletin board')`)
          ) {
            throw new Error(`Phase two did not force the four-day word-of-mouth break: ${saved.gameTime}`);
          }
          const phaseTransitionScrollReady = await win.webContents.executeJavaScript(`(() => { const overlay = document.querySelector('.phase-transition-2'); const card = overlay?.querySelector('.phase-transition-card'); const button = card?.querySelector('[data-phase-wake]'); if (!overlay || !card || !button) return false; const cardStyle = getComputedStyle(card); return getComputedStyle(overlay).overflowY === 'auto' && cardStyle.overflowY === 'auto' && card.getBoundingClientRect().height <= innerHeight - 20; })()`);
          if (!phaseTransitionScrollReady) throw new Error("Phase-transition content was not constrained to a scrollable on-screen card");
          await capture("story-phase2-overnight.png");
          await wakeFromPhaseTransition(2);
          await wait(250);
          saved = await readSave();
          if (!saved.flags.phase_two_intro_outreach_pending || saved.flags.phase_two_intro_outreach_queued) {
            throw new Error("Phase-two return did not arm the first-hour social introduction beat");
          }
          const dismissedNewbieNotice = await win.webContents.executeJavaScript(`(() => {
            const toast = document.querySelector('.toast');
            const dismiss = toast?.querySelector('[data-dismiss-notification]');
            if (!toast?.textContent.includes('Newbie Nebula') || !dismiss) return false;
            dismiss.click();
            return !document.querySelector('.toast');
          })()`);
          if (!dismissedNewbieNotice) throw new Error("Newbie Nebula desktop notice was not dismissible");

          await address("web://home");
          if (!await win.webContents.executeJavaScript(`(() => {
            const card = document.querySelector('.zone-directory-card.zone-newcomers');
            const image = card?.querySelector('img');
            return document.querySelectorAll('.zone-directory-card').length === 9 &&
              Boolean(card) &&
              Boolean(image) &&
              image.naturalWidth > 0 &&
              !image.src.endsWith('/undefined');
          })()`)) {
            throw new Error("Phase-two home directory did not gain an illustrated Newbie Nebula card");
          }
          await address("web://orbitnet.local/zones/newcomers");
          if (!await win.webContents.executeJavaScript(`document.querySelectorAll('.newcomer-member-card').length === 5 && document.body.textContent.includes('One member told a friend')`)) throw new Error("Newbie Nebula did not list five first pages or explain the friend-to-friend arrival wave");
          await capture("story-newbie-nebula.png");
          await address("web://search?q=morrow%20five%20decoded");
          if (!await win.webContents.executeJavaScript(`(() => {
            const urls = Array.from(document.querySelectorAll('.search-results [data-nav]')).map((entry) => entry.getAttribute('data-nav'));
            return urls.includes('web://morrow-five.net/home') &&
              !urls.some((url) => url && url.startsWith('web://morrow-five.net/') && url !== 'web://morrow-five.net/home');
          })()`)) {
            throw new Error("Puzzle search exposed a Morrow Five subpage instead of only its homepage");
          }
          await address("web://search?q=comet%20logo");
          if (!await win.webContents.executeJavaScript(`Boolean(document.querySelector('.search-results [data-nav$="/comet-logo"]'))`)) throw new Error("Two-word sticker search missed the hyphenated page");
          await address("web://search?q=archive.orbitnet.local");
          if (!await win.webContents.executeJavaScript(`!Array.from(document.querySelectorAll('.search-results [data-nav]')).some((entry) => entry.getAttribute('data-nav')?.startsWith('web://archive.orbitnet.local/'))`)) {
            throw new Error("The hidden government archive leaked into search results");
          }
          await address("web://orbitnet.local/zones/fanverse");
          if (!await win.webContents.executeJavaScript(`Boolean(document.querySelector('.fandom-member-card.member-bytebarn')) && document.querySelectorAll('.fandom-member-card').length === 7`)) {
            throw new Error("Phase-two FanVerse directory did not add the Byte Barn Beat Exchange");
          }
          await address("web://fanverse.zone/clubs/byte-barn-beat-exchange");
          if (!await win.webContents.executeJavaScript(`(() => {
            const text = document.body.textContent;
            return document.querySelectorAll('.barn-hub-track-list article').length === 10 &&
              document.querySelectorAll('.barn-hub-track-list [data-song-file]').length === 10 &&
              document.querySelector('.midi-loop-status')?.textContent.includes('/11') &&
              text.includes('I never heard the commercial before Orbit') &&
              text.includes('OH MAN, I remember this!') &&
              text.includes('regular web') &&
              text.includes('Repeats are the point');
          })()`)) {
            throw new Error("Byte Barn Beat Exchange did not catalog the full cover wave, mixed memories, and outside-Orbit spread");
          }
          await capture("story-byte-barn-beat-exchange.png");
          await address("web://freshorbit.zone/users/tapedeckkeesha/home");
          if (!await win.webContents.executeJavaScript(`document.querySelectorAll('.newcomer-keesha img').length >= 6 && Boolean(document.querySelector('.page-comments'))`)) throw new Error("Keesha's King Cal fan archive was incomplete");
          await capture("story-newcomer-keesha.png");
          for (const newcomerUrl of [
            "web://freshorbit.zone/users/barnbeatben/home",
            "web://freshorbit.zone/users/linklily/home",
            "web://freshorbit.zone/users/rookierayna/home",
            "web://freshorbit.zone/users/rerunzack/home"
          ]) {
            await address(newcomerUrl);
            if (!await win.webContents.executeJavaScript(`Boolean(document.querySelector('.newcomer-page')) && Boolean(document.querySelector('.page-comments'))`)) {
              throw new Error(`Newcomer homepage was incomplete: ${newcomerUrl}`);
            }
          }
          await address("web://soundwave.zone/users/subbasssimon/home");
          const phaseTwoCoverReady = await win.webContents.executeJavaScript(`Boolean(document.querySelector('.byte-barn-cover-update [data-song-nav][data-song-file="byte-barn-breakbeat-deal.mp3"]')) && Boolean(document.querySelector('.byte-barn-cover-update.favorite [data-song-file="byte-barn-deal-remix.mp3"]')) && document.querySelectorAll('.byte-barn-cover-update').length === 2 && document.querySelector('.page-midi-player')?.classList.contains('has-playlist') && Array.from(document.querySelectorAll('.page-comment.owner p')).some((comment) => comment.textContent.includes('BARNFLIP!') && comment.querySelector('.barnflip-tag') && comment.textContent.includes('Byte Barn breakbeat mix'))`);
          if (!phaseTwoCoverReady) throw new Error("Phase-two Byte Barn cover did not appear on Simon's personal page and playlist");
          const phaseTwoCoverPlayed = await win.webContents.executeJavaScript(`(() => {
            const button = document.querySelector('.byte-barn-cover-update [data-song-nav]');
            if (!button) return false;
            button.click();
            return true;
          })()`);
          if (!phaseTwoCoverPlayed) throw new Error("Phase-two Byte Barn cover hyperlink was unavailable");
          await wait();
          if (!await win.webContents.executeJavaScript(`document.querySelector('[data-global-music]')?.textContent === 'STOP' && document.querySelector('.orbitamp-library li.active small')?.textContent.endsWith('byte-barn-breakbeat-deal.mp3')`)) {
            throw new Error("Phase-two cover hyperlink did not tune OrbitAmp to the referenced track");
          }
          await address("web://gamegrid.zone/users/lagmaster99/home");
          if (!await win.webContents.executeJavaScript(`Boolean(document.querySelector('.page-update-feed [data-nav*="comet-logo"]'))`)) throw new Error("Existing member homepage did not advertise its phase-two theory");
          const rumorUrls = [
            "web://midnight-dial.net/log",
            "web://birdband.watch/relay",
            "web://railghost.org/schedule",
            "web://prizefrequency.net/crystal",
            "web://weather-cellar.net/project",
            "web://glasswater.test/town",
            "web://afterhours-library.net/order",
            "web://last-quarter.arcade/score",
            "web://fountain-voices.net/tape",
            "web://exit-zero.info/route"
          ];
          for (const rumorUrl of rumorUrls) {
            await address(rumorUrl);
            if (!await win.webContents.executeJavaScript(`Boolean(document.querySelector('.rumor-page'))`)) throw new Error(`Phase-two rumor page did not load: ${rumorUrl}`);
          }
          await address(rumorUrls[0]);
          if (!await win.webContents.executeJavaScript(`document.querySelectorAll('.rumor-photos img').length === 3`)) throw new Error("Rumor evidence crops did not render");
          await capture("story-rumor-midnight-dial.png");

          const rumorSearched = await win.webContents.executeJavaScript(`(() => { document.querySelector('[data-browser="home"]')?.click(); const form = document.querySelector('.orbit-search-form'); const input = form?.querySelector('input'); if (!form || !input) return false; input.value = 'midnight dial'; form.requestSubmit(); return true; })()`);
          if (!rumorSearched) throw new Error("Could not search for a hidden rumor page");
          await wait();
          if (await win.webContents.executeJavaScript(`Array.from(document.querySelectorAll('.search-results code')).some((node) => node.textContent.includes('midnight-dial'))`)) throw new Error("Hidden rumor page leaked into search");

          await win.webContents.executeJavaScript(`Math.random = () => 0; true`);
          await sleep("1");
          saved = await readSave();
          const phaseTwoHint = saved.pageComments.find((comment) => String(comment.id).startsWith("system-hint-") && comment.text.includes("midnight-dial.net"));
          if (!phaseTwoHint || phaseTwoHint.author === "CodeDex") throw new Error(`Phase-two forged hint did not use a near-match borrowed name: ${JSON.stringify(phaseTwoHint)}`);

          await address("web://orbitnet.local/zones/backchannel");
          const phaseTwoDirectoryReady = await win.webContents.executeJavaScript(`document.querySelectorAll('.backchannel-member-card').length === 4 && document.querySelector('.backchannel-new-traffic')?.textContent.includes('Search each title in Orbit')`);
          if (!phaseTwoDirectoryReady) throw new Error("Phase-two Backchannel nodes were not restored");
          await capture("story-backchannel-phase2.png");

          await address("web://index-null.net/home");
          if (!await win.webContents.executeJavaScript(`!document.querySelector('[data-nav*="morrow-five"], [data-nav*="quiet-county"], [data-nav*="glasslake"], [data-nav*="archive.orbitnet"]') && !document.body.textContent.includes('/admin/continuity')`)) {
            throw new Error("Index Null still acted as a clickable Phase-two solution hub");
          }
          await address("web://foldedwire.net/cabinet");
          if (!await win.webContents.executeJavaScript(`document.body.textContent.includes('B-06-14') && document.body.textContent.includes('B-11-02') && !document.querySelector('[data-nav*="morrow-five"], [data-nav*="quiet-county"], [data-nav*="glasslake"], [data-nav*="archive.orbitnet"]')`)) {
            throw new Error("Folded Wire cabinet did not preserve references without shortcut links");
          }
          for (const [clueUrl, terminalUrl] of [
            ["web://morrow-five.net/transcript", "web://morrow-five.net/decoded"],
            ["web://glasslake-field.gov/weather", "web://glasslake-field.gov/report"],
            ["web://quiet-county.org/letters", "web://quiet-county.org/case"]
          ]) {
            await address(clueUrl);
            if (!await win.webContents.executeJavaScript(`Boolean(document.querySelector('[data-nav="${terminalUrl}"]'))`)) {
              throw new Error(`Evidence page lacks a return to its unsolved puzzle: ${clueUrl}`);
            }
            const clueCaptureName = {
              "web://morrow-five.net/transcript": "phase2-morrow-five-transcript.png",
              "web://glasslake-field.gov/weather": "phase2-glass-lake-weather.png",
              "web://quiet-county.org/letters": "phase2-quiet-county-letters.png"
            }[clueUrl];
            await capturePhaseTwoPage(clueCaptureName);
          }
          for (const [pageUrl, leakedValue] of [
            ["web://morrow-five.net/transcript", "00417"],
            ["web://glasslake-field.gov/weather", "09/12/94"],
            ["web://quiet-county.org/home", "TRESTLE"]
          ]) {
            await address(pageUrl);
            if (await win.webContents.executeJavaScript(`document.body.textContent.includes(${JSON.stringify(leakedValue)})`)) {
              throw new Error(`Main case exposed a value that should require a member oddity: ${pageUrl}`);
            }
          }
          await win.webContents.executeJavaScript(`document.querySelector('[data-minimize="music"]')?.click()`);
          for (const [caseUrl, memberHome, title, exhibit] of [
            ["web://morrow-five.net/home", "web://gamegrid.zone/users/lagmaster99/home", "Morrow Five", "comet-logo"],
            ["web://glasslake-field.gov/home", "web://petplanet.zone/users/catnapcarla/home", "Glass Lake", "porch-panther"],
            ["web://quiet-county.org/home", "web://yesterday.zone/users/bigbassbob/home", "Quiet County", "lake-knocker"]
          ]) {
            await address("web://foldedwire.net/cabinet");
            await win.webContents.executeJavaScript(`document.querySelector('.case-title-search input').value=${JSON.stringify(title)}`);
            await follow(".case-title-search button");
            await follow(`.search-results [data-nav="${caseUrl}"]`);
            if (!await win.webContents.executeJavaScript(`Boolean(document.querySelector('.page-comments [data-nav="${memberHome}"]'))`)) {
              throw new Error(`Main case did not lead back into a required member oddity: ${caseUrl}`);
            }
            const homeCaptureName = {
              "web://morrow-five.net/home": "phase2-morrow-five-home.png",
              "web://glasslake-field.gov/home": "phase2-glass-lake-home.png",
              "web://quiet-county.org/home": "phase2-quiet-county-home.png"
            }[caseUrl];
            await capturePhaseTwoPage(homeCaptureName);
            if (exhibit === "comet-logo") {
              await follow(".case-objective [data-case-replies]");
              if (!await win.webContents.executeJavaScript("document.activeElement.matches('.page-comments')")) throw new Error("Replies did not receive focus: " + title);
              await follow(`.page-comments [data-nav="${memberHome}"]`);
              await follow(`.orbit-bulletin [data-nav$="/${exhibit}"]`);
              await follow(".oddity-breadcrumb summary");
            } else if (exhibit === "porch-panther") {
              await follow(".case-objective [data-nav$='/weather']");
              await win.webContents.executeJavaScript("document.querySelector('.sam-contacts').scrollIntoView({block:'center'})");
              await wait();
              await capture("story-ridge-prints.png");
              await follow(".ridge-print summary");
              await follow(".ridge-print [data-nav$='/porch-panther']");
            } else {
              await follow(".case-objective [data-nav$='/letters']");
              await follow(".quiet-file-slip [data-nav$='/cabinet']");
              await win.webContents.executeJavaScript("document.querySelector('.fax-returns').scrollIntoView({block:'center'})");
              await wait();
              await capture("story-filing-slips.png");
              await follow(".filing-slip summary");
              await follow(".filing-slip [data-nav$='/lake-knocker']");
            }
            await follow(".oddity-breadcrumb [data-nav]");
            if (!await win.webContents.executeJavaScript("!!document.querySelector('[data-case-unlock]')")) throw new Error("Missing return to locked case: " + title);
          }

          await address("web://gamegrid.zone/users/lagmaster99/comet-logo");
          if (!await win.webContents.executeJavaScript(`document.querySelectorAll('.oddity-pulse .oddity-gallery img').length === 4 && document.querySelectorAll('.oddity-pulse .oddity-breadcrumb').length === 1 && !document.querySelector('.page-comments')`)) throw new Error("LagMaster's harmless logo theory was incomplete");
          await capture("story-oddity-comet-logo.png");
          for (const oddityUrl of [
            "web://xtreme.zone/users/deckwreckerdee/curb-hum",
            "web://petplanet.zone/users/catnapcarla/porch-panther",
            "web://rainbow.gdn/moonseed-moth",
            "web://yesterday.zone/users/bigbassbob/lake-knocker",
            "web://fanverse.zone/users/blipzobeliever88/cap-stripe"
          ]) {
            await address(oddityUrl);
            if (!await win.webContents.executeJavaScript(`document.querySelectorAll('.oddity-page .oddity-gallery img').length === 4 && document.querySelectorAll('.oddity-page .oddity-breadcrumb').length === 1 && !document.querySelector('.page-comments')`)) {
              throw new Error(`Phase-two harmless theory was incomplete: ${oddityUrl}`);
            }
          }
          if (!await win.webContents.executeJavaScript(`(() => {
            const images = Array.from(document.querySelectorAll('.oddity-blipzo .oddity-gallery img'));
            return images.length === 4 &&
              images.every((image) => /alien|three-eyed/i.test(image.alt)) &&
              document.querySelector('.oddity-blipzo')?.textContent.includes('purple basket hat');
          })()`)) {
            throw new Error("Blipzo's cap-stripe mystery did not match his established three-eyed alien design");
          }

          const archiveSearched = await win.webContents.executeJavaScript(`(() => { document.querySelector('[data-browser="home"]')?.click(); const form = document.querySelector('.orbit-search-form'); const input = form?.querySelector('input'); if (!form || !input) return false; input.value = 'adaptive index government research'; form.requestSubmit(); return true; })()`);
          if (!archiveSearched) throw new Error("Could not test hidden government archive search");
          await wait();
          if (await win.webContents.executeJavaScript(`Array.from(document.querySelectorAll('.search-results code')).some((node) => node.textContent.includes('archive.orbitnet.local'))`)) throw new Error("Hidden government archive leaked into search");

          await address("web://archive.orbitnet.local/labs/findings");
          saved = await readSave();
          if (saved.storyPhase !== 2 || saved.discoveredMysteries.includes("adaptive_index") || !await win.webContents.executeJavaScript(`Boolean(document.querySelector('.algorithm-archive-sealed'))`)) {
            throw new Error("Government archive opened before the three main phase-two cases were complete");
          }

          await win.webContents.executeJavaScript(`document.querySelector('[data-minimize="music"]')?.click()`);
          const mainMysteryTerminals = [
            ["web://morrow-five.net/decoded", "morrow_five", "web://archive"],
            ["web://glasslake-field.gov/report", "glass_lake", ".orbitnet.local"],
            ["web://quiet-county.org/case", "quiet_county", "/labs/home"]
          ];
          for (const [terminal, caseId, fragment] of mainMysteryTerminals) {
            await address(terminal);
            saved = await readSave();
            if (
              saved.discoveredMysteries.includes(caseId) ||
              !await win.webContents.executeJavaScript(`Boolean(document.querySelector('[data-case-unlock="${caseId}"]')) && !document.querySelector('.mystery-terminal')`)
            ) {
              throw new Error(`Main mystery conclusion was not sealed before its case check: ${terminal}`);
            }
            if (caseId === "morrow_five") {
              await wait(1600);
              await capture("story-morrow-case-lock.png");
            }
            const retryReady = await win.webContents.executeJavaScript(`(() => {
              const form = document.querySelector('[data-case-unlock="${caseId}"]');
              const fields = form.elements;
              if (fields.answer) {fields.answer.value = "123"; fields.take1.click();}
              if (fields.lights) fields.lights.value = "20:14";
              if (fields.claim) fields.claim.value = "sign";
              form.requestSubmit();
              const retry = document.querySelector('[data-case-unlock="${caseId}"]').elements;
              return (retry.answer ? retry.answer.value === "123" && retry.take1.checked
                : retry.lights ? retry.lights.value === "20:14" : retry.claim.value === "sign")
                && Boolean(document.querySelector('[data-story-error="${caseId}"]')?.textContent);
            })()`);
            if (!retryReady) throw new Error(`Case retry lost evidence: ${caseId}`);
            if (caseId === "morrow_five") {
              await address("web://morrow-five.net/transcript");
              await win.webContents.executeJavaScript(`document.querySelector('[data-casebook]').click()`);
              await wait(1600);
              await capture("story-case-notes.png");
              if (!await win.webContents.executeJavaScript(`(() => {
                document.querySelector('.casebook [data-trace="web://morrow-five.net/decoded"]').click();
                return document.querySelector('[data-case-unlock]').elements.answer.value === "123";
              })()`)) throw new Error("Case notes lost a draft while checking the source");
            }
            await wait(1200);
            if (!await win.webContents.executeJavaScript(`(() => {
              const desk = document.querySelector('.evidence-desk');
              return desk.querySelector('fieldset').clientWidth > desk.clientWidth * .75 && desk.scrollWidth <= desk.clientWidth + 1;
            })()`)) throw new Error("Investigation layout too narrow or overflowing: " + caseId);
            await capture("story-desk-" + caseId + ".png");
            const caseSubmitted = await win.webContents.executeJavaScript(`(() => {
              const form = document.querySelector('[data-case-unlock="${caseId}"]');
              const fields = form.elements;
              if (fields.answer) {
                if (!fields.take1.checked) return false;
                fields.answer.value = "00417"; fields.take7.click(); fields.take12.click();
              } else if (fields.lights) {
                fields.van.value = "ridge"; fields.lights.value = "20:31"; fields.first.value = "20:36"; fields.echo.value = "20:41";
              } else {
                fields.proof.value = "deed"; fields.finding.value = "trust";
              }
              form.requestSubmit();
              return true;
            })()`);
            if (!caseSubmitted) throw new Error(`Could not submit main mystery case check: ${terminal}`);
            await wait(220);
            if (!await win.webContents.executeJavaScript(`(() => {
              const footer = document.querySelector('.mystery-terminal footer.puzzle-notebook-footer');
              const clues = Array.from(footer?.querySelectorAll('.carry-forward-clue') || []).map((clue) => clue.textContent.trim());
              return clues.includes(${JSON.stringify(fragment)}) &&
                clues.length === 1 &&
                footer?.classList.contains('corrupt-trailing-data') &&
                footer?.querySelectorAll('code').length === 2 &&
                footer?.textContent.includes('PARSE FAILURE') &&
                !footer?.textContent.includes('HIDDEN ARCHIVE ROUTE') &&
                !footer?.textContent.includes('RECOVERY WORD') &&
                !footer?.textContent.includes('NOTEBOOK ITEMS');
            })()`)) {
              throw new Error(`Main mystery did not hide its surviving fragments inside unexplained corrupted output: ${terminal}`);
            }
            if (!await win.webContents.executeJavaScript(`(() => {
              const strip = document.querySelector('.c9-doctored-evidence');
              const images = Array.from(strip?.querySelectorAll('img') || []);
              return Boolean(strip) &&
                images.length === 2 &&
                images.every((image) => image.complete && image.naturalWidth > 0) &&
                strip.querySelectorAll('figcaption').length === 2;
            })()`)) {
              throw new Error(`Main mystery conclusion did not render its two C9 evidence images: ${terminal}`);
            }
            await win.webContents.executeJavaScript(`document.querySelector('.c9-doctored-evidence')?.scrollIntoView({ block: 'start' })`);
            await wait(180);
            const conclusionCaptureName = {
              "morrow_five": "phase2-morrow-five-conclusion.png",
              "glass_lake": "phase2-glass-lake-conclusion.png",
              "quiet_county": "phase2-quiet-county-conclusion.png"
            }[caseId];
            await capturePhaseTwoPage(conclusionCaptureName);
            const supported = {morrow_five:1,glass_lake:0,quiet_county:2}[caseId];
            if (!await win.webContents.executeJavaScript(`(() => {
              document.querySelector('[data-casebook]').click();
              const book = document.querySelector('.casebook');
              const choices = book.querySelectorAll('[data-deduce="${caseId}"]');
              choices[(${supported}+1)%3].click();
              if (!choices[0].parentElement.querySelector('[role=status]').textContent) return false;
              choices[${supported}].click();
              const copied = book.textContent.includes("copied to Orbit Log");
              book.close();
              return copied;
            })()`)) throw new Error("Could not test evidence in " + caseId);
          }
          saved = await readSave();
          if (saved.storyPhase !== 2 || saved.discoveredMysteries.length !== 3) {
            throw new Error(`The three headline mysteries should lead to the archive without starting phase three: ${JSON.stringify(saved.discoveredMysteries)}`);
          }

          if (!await win.webContents.executeJavaScript(`(() => {
            document.querySelector('[data-casebook]').click();
            const form = document.querySelector('[data-reconstruct]');
            form.elements.part0.value = "m";
            form.elements.part1.value = "g";
            form.elements.part2.value = "m";
            form.requestSubmit();
            if (!form.querySelector('[role=status]').textContent.includes("survey")) return false;
            form.elements.part0.value = "q";
            form.requestSubmit();
            return document.querySelector('.algorithm-archive-page')?.textContent.includes("Nell Dwyer");
          })()`)) throw new Error("Could not reconstruct the River Road test");
          if (!await win.webContents.executeJavaScript(`Boolean(document.querySelector('.algorithm-archive-page:not(.algorithm-archive-sealed)')) && document.body.textContent.includes('Adaptive Indexing Study') && document.body.textContent.includes('socially invisible')`)) {
            throw new Error("Assembled route did not open the hidden government archive");
          }
          await address("web://archive.orbitnet.local/labs/method");
          if (!await win.webContents.executeJavaScript(`document.querySelectorAll('.method-page ol li').length === 5 && document.body.textContent.includes('Displacement produces abandonment') && document.body.textContent.includes('pleasant, nonpolitical diversion')`)) {
            throw new Error("Adaptive Index method did not document ranking, false consensus, and distraction trials");
          }
          await capture("story-adaptive-index-method.png");
          await address("web://archive.orbitnet.local/labs/findings");
          await wait(250);
          saved = await readSave();
          if (
            saved.storyPhase !== 2 ||
            saved.discoveredMysteries.length !== 4 ||
            !saved.flags.phase_three_transition_pending ||
            await win.webContents.executeJavaScript(`Boolean(document.querySelector('.phase-transition-overlay'))`)
          ) throw new Error(`Adaptive Index findings did not remain readable before phase three: ${JSON.stringify(saved)}`);
          if (!await win.webContents.executeJavaScript(`document.querySelectorAll('.archive-finding-grid article').length === 3 && document.body.textContent.includes('suppression trial deleted nothing') && document.body.textContent.includes('Nine in ten say it’s time to move on.') && document.body.textContent.includes('There was no poll.') && document.body.textContent.includes('positive mass-attention events')`)) {
            throw new Error("Adaptive Index findings did not establish attention displacement without censorship");
          }
          if (!saved.bookmarks.includes("web://archive.orbitnet.local/labs/findings") || !await win.webContents.executeJavaScript(`document.querySelector('.story-url-chunk')?.textContent.includes('/admin/continuity')`)) {
            throw new Error("Adaptive Index findings were not automatically bookmarked with a bold continuity URL chunk");
          }
          await capture("story-adaptive-index-findings.png");
          await win.webContents.executeJavaScript("document.querySelector('[data-story-continue]').click()");
          if (!await win.webContents.executeJavaScript(`Boolean(document.querySelector('.phase-transition-prompt [data-phase-sleep]')) && document.body.textContent.includes('YOU SEND THE FINDINGS TO THE OTHER INVESTIGATORS') && Boolean(document.querySelector('.archive-finding-grid'))`)) {
            throw new Error("Leaving the Adaptive Index findings did not pause for the explicit overnight transition");
          }
          const sleptAfterFindings = await win.webContents.executeJavaScript(`(() => {
            const button = document.querySelector('[data-phase-sleep]');
            if (!button) return false;
            button.click();
            return true;
          })()`);
          if (!sleptAfterFindings) throw new Error("Could not accept the phase-three overnight transition");
          await wait(250);
          saved = await readSave();
          if (saved.storyPhase !== 3 || saved.flags.phase_three_transition_pending) {
            throw new Error(`Sleeping after the findings did not activate phase three: ${JSON.stringify(saved)}`);
          }
          if (new Date(saved.gameTime).getHours() !== 7 || !await win.webContents.executeJavaScript(`Boolean(document.querySelector('.phase-transition-3'))`)) {
            throw new Error(`Phase three did not force an overnight sleep: ${saved.gameTime}`);
          }
          if (
            !saved.directMessages.some((message) => message.id === "ghostline-phase3") ||
            !saved.directMessages.some((message) =>
              message.id === "phase3-orbit-continuity-email" &&
              message.channel === "email" &&
              message.ownerId === "orbit_guide" &&
              message.text.includes("Node C9")
            ) ||
            saved.directMessages.some((message) => ["phase3-faxmoth-archive", "phase3-cedar-context", "phase3-static-correction"].includes(message.id)) ||
            !["phase3-leak-toni", "phase3-leak-raven", "phase3-leak-null"].every((id) => saved.pageComments.some((comment) => comment.id === id))
          ) {
            throw new Error("Phase-three authored pressure messages were incomplete");
          }
          await capture("story-phase3-overnight.png");
          const phaseThreeExplorerIds = ["dialup_daria", "cached_cory", "netmom_nadine", "shiftkey_shawn", "ufowendy_77", "archive_omar", "pixiekit_amy", "grayhat_gary"];
          if (!phaseThreeExplorerIds.every((ownerId) => saved.pageComments.some((comment) => comment.ownerId === ownerId))) {
            throw new Error("Page-less phase-three explorers did not arrive through comments");
          }
          const initialLegacyTrail = saved.pageComments.find((comment) => String(comment.id).startsWith("system-legacy-orbit_mechanic-"));
          if (!initialLegacyTrail || initialLegacyTrail.author !== "OrbitalMechanic" || initialLegacyTrail.pageUrl !== "web://bytebarn.com/home") {
            throw new Error(`Phase-three dormant-account trail did not seed correctly: ${JSON.stringify(initialLegacyTrail)}`);
          }
          const recoveryTrailIds = ["orbit_mechanic", "nora_lamp", "archive_watch"];
          const fans = saved.pageComments.filter(comment => comment.id.startsWith("phase3-bytebarn-"));
          if (fans.length !== 3 || new Set(fans.map(comment => comment.createdAt)).size !== 3 ||
              fans.some(comment => comment.createdAt <= saved.lastSleep.from || comment.createdAt >= initialLegacyTrail.createdAt) ||
              !saved.pageComments.filter(comment => comment.id.startsWith("system-legacy-")).every(comment => comment.createdAt === initialLegacyTrail.createdAt)) {
            throw new Error("The overnight fan conversation and synchronized C9 posts were indistinguishable");
          }
          if (!recoveryTrailIds.every((accountId) => saved.pageComments.some((comment) => String(comment.id).startsWith(`system-legacy-${accountId}-`)))) {
            throw new Error("Phase-three recovery-strip account trails were not all seeded");
          }
          const legacyAccountTrailIds = new Set(
            saved.pageComments
              .filter((comment) => String(comment.id).startsWith("system-legacy-"))
              .map((comment) => comment.ownerId)
          );
          if (legacyAccountTrailIds.size !== 25) {
            throw new Error(`Not every dormant legacy account received a Phase-three discovery comment: ${legacyAccountTrailIds.size}/25`);
          }
          await wakeFromPhaseTransition(3);

          await address("web://home");
          if (!await win.webContents.executeJavaScript(`Boolean(document.querySelector('.directory-incoming-event [data-nav="web://soundwave.zone/features/incoming-signal"]')) && !document.querySelector('.directory-byte-barn-event')`)) {
            throw new Error("Phase-three OrbitNet homepage did not replace the unreleased compilation with a mysterious countdown");
          }
          await address("web://orbitnet.local/zones/soundwave");
          if (!await win.webContents.executeJavaScript(`Boolean(document.querySelector('.soundwave-incoming-card')) && !document.querySelector('.soundwave-revival-card') && document.querySelectorAll('.soundwave-member-card').length === 6`)) {
            throw new Error("Phase-three SoundWave directory did not feature the unresolved signal above its members");
          }
          await address("web://soundwave.zone/features/incoming-signal");
          if (!await win.webContents.executeJavaScript(`Boolean(document.querySelector('.incoming-signal-page:not(.signal-revealed)')) && document.querySelector('.incoming-countdown-core')?.textContent.includes('10') && document.body.textContent.includes('OUTSIDE ARTISTS:    [WITHHELD]') && document.body.textContent.includes('These playlist tracks came from the community') && document.body.textContent.includes('The ten signals in the countdown are something new answering them') && !document.body.textContent.includes('BYTE BARN FOREVER') && document.querySelector('.page-midi-player')?.classList.contains('has-playlist') && document.querySelector('.midi-controls > span')?.textContent.includes('/11') && document.querySelector('.midi-track code')?.textContent.endsWith('.mp3')`)) {
            throw new Error("Phase-three SoundWave countdown revealed too much before the system discovery");
          }
          await capture("story-soundwave-incoming-signal.png");
          await address("web://soundwave.zone/features/byte-barn-forever");
          if (!await win.webContents.executeJavaScript(`Boolean(document.querySelector('.not-found'))`)) {
            throw new Error("Byte Barn Forever launched before the continuity-system reveal");
          }

          await address("web://search?q=byte%20barn");
          if (!await win.webContents.executeJavaScript(`Boolean(document.querySelector('[data-nav="web://bytebarn.com/home"].has-phase-three-discovery .unread-comment-marker.legacy-discovery'))`)) {
            throw new Error("A page containing a newly restored account did not receive the yellow discovery marker");
          }
          await address("web://bytebarn.com/home");
          await follow(".orbit-bulletin [data-case-replies]");
          const pageLessExplorerReady = await win.webContents.executeJavaScript(`(() => { const author = Array.from(document.querySelectorAll('.page-comment header b')).find((node) => node.textContent === 'GrayHatGary'); return Boolean(author) && !author.querySelector('.comment-author-link'); })()`);
          if (!pageLessExplorerReady) throw new Error("Phase-three explorer did not appear as a page-less commenter");
          const legacyAuthorLinkReady = await win.webContents.executeJavaScript(`Boolean(document.querySelector('.comment-author-link.phase-three-account-link[data-nav="web://oldnet.orbit/users/orbitalmechanic"] .legacy-discovery-marker'))`);
          if (!legacyAuthorLinkReady) throw new Error("Dormant account comment did not expose its hidden homepage link");
          await win.webContents.executeJavaScript(`document.querySelector('.comment-author-link[data-nav="web://oldnet.orbit/users/orbitalmechanic"]')?.click()`);
          await wait();
          if (!await win.webContents.executeJavaScript(`Boolean(document.querySelector('.legacy-fragment-page .legacy-fragment-logo')) && !document.querySelector('.page-comments')`)) {
            throw new Error("Clicking the dormant username did not open its comment-free legacy page");
          }
          const legacyWarningOpened = await win.webContents.executeJavaScript(`(() => {
            const chat = document.querySelector('.chat-window');
            const warning = chat?.querySelector('.chat-message.character p')?.textContent?.toLowerCase() ?? '';
            return Boolean(chat) && warning.includes('keyboard') && warning.includes('back on the clock');
          })()`);
          if (!legacyWarningOpened) {
            throw new Error("First discovery of a phase-three legacy page did not open its contextual glitched OIM warning");
          }
          if (!await win.webContents.executeJavaScript(`document.querySelectorAll('[data-aim-contact-select] option').length > 1`)) {
            throw new Error("OIM did not collapse excess conversations into its contact selector");
          }
          await capture("story-dormant-orbital-mechanic.png");

          const legacyFragmentUrls = [
            "web://oldnet.orbit/users/orbitalmechanic",
            "web://starport.page/sally",
            "web://bytestreet.press/94/orbit",
            "web://horizondisc.co/catalog",
            "web://telegarden.home/demo",
            "web://silverdial.net/start",
            "web://pixelpost.news/bridge",
            "web://northlake.club/orbit",
            "web://goodnight.nora/home",
            "web://cratesoft.biz/shareware",
            "web://netnest.family/welcome",
            "web://futura.library/kiosk",
            "web://dynamo.bizwire/orbit-falls",
            "web://linkwarden.help/gateway",
            "web://peachtree.school/room4",
            "web://signalspring.weather/home",
            "web://homeplanet.mall/directory",
            "web://launchring.games/preview",
            "web://morrowfinch.co/orbit",
            "web://copperline.tel/modem",
            "web://edna.kitchen/recipes",
            "web://tad.space/comet",
            "web://greyson.audio/netcast",
            "web://commonground.civic/board",
            "web://archivewatch.press/goodbye"
          ];
          const expectedRecoveryStrips = new Map([
            ["web://oldnet.orbit/users/orbitalmechanic", ["1/3", "STAY"]],
            ["web://goodnight.nora/home", ["2/3", "ON"]],
            ["web://archivewatch.press/goodbye", ["3/3", "LINE"]]
          ]);
          const expectedMethodRouteFragments = new Map([
            ["web://bytestreet.press/94/orbit", ["CONTINUITY HOST NAME", "legacy.orbitos.local"]],
            ["web://futura.library/kiosk", ["ARCHIVE LAB PATH", "/labs/method"]]
          ]);
          let phaseThreeArchiveTrack = null;
          for (const legacyUrl of legacyFragmentUrls) {
            await address(legacyUrl);
            const expectedLinks = legacyUrl === "web://homeplanet.mall/directory"
              ? ["web://junior.freeport.net/~directory/night.htm"] : [];
            const legacyPageReady = await win.webContents.executeJavaScript(`document.querySelectorAll('.legacy-fragment-page').length === 1 && document.querySelectorAll('.legacy-fragment-logo').length === 1 && !document.querySelector('.page-comments') `);
            const restoredLinks = await win.webContents.executeJavaScript("Array.from(document.querySelectorAll('.legacy-fragment-page [data-nav]'), b => b.dataset.nav)");
            if (!legacyPageReady || JSON.stringify(restoredLinks) !== JSON.stringify(expectedLinks)) throw new Error(`Dormant legacy fragment was incomplete or had unexpected links: ${legacyUrl}`);
            const expectedStrip = expectedRecoveryStrips.get(legacyUrl);
            if (expectedStrip) {
              const stripReady = await win.webContents.executeJavaScript(`(() => {
                const strip = document.querySelector('.legacy-recovery-strip');
                return strip?.textContent.includes(${JSON.stringify(expectedStrip[0])}) &&
                  strip?.querySelector('code')?.textContent === ${JSON.stringify(expectedStrip[1])};
              })()`);
              if (!stripReady) throw new Error(`Phase-three recovery strip was missing from ${legacyUrl}`);
            }
            const expectedMethodFragment = expectedMethodRouteFragments.get(legacyUrl);
            if (expectedMethodFragment) {
              const methodFragmentReady = await win.webContents.executeJavaScript(`(() => {
                const fragment = document.querySelector('.legacy-method-route-fragment');
                return fragment?.textContent.includes(${JSON.stringify(expectedMethodFragment[0])}) &&
                  fragment?.querySelector('strong')?.textContent === ${JSON.stringify(expectedMethodFragment[1])};
              })()`);
              if (!methodFragmentReady) throw new Error(`Archive lab method route fragment was missing from ${legacyUrl}`);
            }
            const archiveMusic = await win.webContents.executeJavaScript(`({ scope: document.querySelector('.page-midi-player')?.getAttribute('data-music-scope'), count: document.querySelector('.midi-controls > span')?.textContent, file: document.querySelector('.midi-track code')?.textContent })`);
            if (archiveMusic.scope !== "orbitlegacy" || !archiveMusic.count.includes("/4") || !archiveMusic.file.endsWith(".mp3")) throw new Error(`Dormant archive music was incomplete: ${JSON.stringify(archiveMusic)}`);
            if (phaseThreeArchiveTrack === null) phaseThreeArchiveTrack = archiveMusic.file;
            else if (archiveMusic.file !== phaseThreeArchiveTrack) throw new Error("Dormant archive pages did not share one continuous playlist");
          }

          await win.webContents.executeJavaScript(`Math.random = () => 0; true`);
          await sleep("morning");
          saved = await readSave();
          const legacyTrailCount = Object.keys(saved.flags).filter((key) => key.startsWith("system_legacy_") && saved.flags[key]).length;
          const rumorFlagCount = Object.keys(saved.flags).filter((key) => key.startsWith("system_rumor_") && saved.flags[key]).length;
          const distractionFlagCount = Object.keys(saved.flags).filter((key) => key.startsWith("system_distraction_") && saved.flags[key]).length;
          const privateSystemHint = saved.directMessages.find((message) => String(message.id).startsWith("system-hint-"));
          const distractionComment = saved.pageComments.find((message) =>
            String(message.id).startsWith("system-distraction-") &&
            /back off|leave it alone|stop feeding|less likely|more fun/i.test(String(message.text))
          );
          if (legacyTrailCount < 4 || distractionFlagCount < 3 || privateSystemHint || !distractionComment) {
            throw new Error(`Phase-three dormant/distraction behavior was incomplete: ${JSON.stringify({ legacyTrailCount, rumorFlagCount, distractionFlagCount, privateSystemHint, distractionComment })}`);
          }

          await address("web://legacy.orbitos.local/admin/continuity");
          const continuityUnlocked = await win.webContents.executeJavaScript(`(() => { const form = document.querySelector('[data-continuity-login]'); const input = form?.querySelector('input'); if (!form || !input) return false; input.value = 'STAY ONLINE'; form.requestSubmit(); return true; })()`);
          if (!continuityUnlocked) throw new Error("Continuity phrase form was unavailable");
          await wait(220);
          saved = await readSave();
          if (saved.storyPhase !== 3 || !saved.flags.continuity_console_unlocked || !saved.flags.phase_four_transition_pending) {
            throw new Error("Unlocking the continuity record advanced phase four before the page could be read");
          }
          if (!await win.webContents.executeJavaScript(`Boolean(document.querySelector('.continuity-console')) && !document.querySelector('.phase-transition-overlay')`)) {
            throw new Error("The unlocked continuity record was obscured by a transition overlay");
          }
          await follow('.journal-index [data-case-jump="[data-welcome-record]"]');
          if (!await win.webContents.executeJavaScript("document.activeElement.matches('[data-welcome-record]')")) throw new Error("C9 sender lookup failed");
          if (!await win.webContents.executeJavaScript("document.querySelector('.continuity-log').textContent.includes('Three replies in the same minute')")) throw new Error("C9 receipt did not match the three accounts");
          await capture("story-sender-slip.png");

          await win.webContents.executeJavaScript("document.querySelector('[data-story-continue]').click()");
          if (!await win.webContents.executeJavaScript(`Boolean(document.querySelector('.continuity-console')) && Boolean(document.querySelector('.phase-transition-prompt [data-phase-sleep]'))`)) {
            throw new Error("Leaving the continuity record did not defer phase four behind the overnight prompt");
          }
          const sleptAfterContinuity = await win.webContents.executeJavaScript(`(() => { const button = document.querySelector('[data-phase-sleep]'); if (!button) return false; button.click(); return true; })()`);
          if (!sleptAfterContinuity) throw new Error("Phase-four sleep action was unavailable");
          await wait(250);
          saved = await readSave();
          if (saved.storyPhase !== 4 || saved.flags.phase_four_transition_pending || !saved.directMessages.some((message) => message.id === "ending-system-confession" && message.text.includes("Byte Barn covers")) || !["ending-comment-faxmoth", "ending-comment-ben", "ending-bytebarn-steph", "ending-bytebarn-chip"].every((id) => saved.pageComments.some((comment) => comment.id === id))) {
            throw new Error("Free-play ending community responses were incomplete");
          }
          if (new Date(saved.gameTime).getHours() !== 7 || !await win.webContents.executeJavaScript(`Boolean(document.querySelector('.phase-transition-4'))`)) {
            throw new Error(`Phase four did not force an overnight epilogue after leaving the continuity record: ${saved.gameTime}`);
          }
          if (saved.journal.some(entry => entry.id === "morning-bulletin") ||
              !await win.webContents.executeJavaScript(`(() => {
                const copy = document.querySelector('.phase-transition-4').textContent;
                return /front page/i.test(copy) && /Mira/.test(copy) && !/nine in ten|trial 12C|album|Byte Barn/i.test(copy);
              })()`)) {
            throw new Error("The wake screen should point to the new front page without giving away the headline");
          }
          if (await win.webContents.executeJavaScript("document.querySelector('.phase-transition-4').textContent.includes('THE END')")) throw new Error("Ending before correction");
          await capture("story-phase4-overnight.png");
          await wakeFromPhaseTransition(4);

          if (!await win.webContents.executeJavaScript(`(() => {
            const issue = document.querySelector('.directory-byte-barn-event');
            const viewport = document.querySelector('.browser-viewport');
            const line = issue?.querySelector('.breakfast-wire strong');
            return line && viewport && line.getBoundingClientRect().top >= viewport.getBoundingClientRect().top &&
              line.getBoundingClientRect().bottom <= viewport.getBoundingClientRect().bottom &&
              !!viewport.querySelector('.wire-compare summary');
          })()`)) throw new Error("Waking up should put Mira’s reused broadcast in view without manual navigation");
          if (!await win.webContents.executeJavaScript(`Boolean(document.querySelector('.directory-byte-barn-event [data-nav="web://soundwave.zone/features/byte-barn-forever"]')) && !document.querySelector('.directory-incoming-event') && document.querySelector('.directory-byte-barn-event')?.textContent.includes('Continuity audit confirms account impersonation // 7 replies') && document.querySelector('.directory-byte-barn-event')?.textContent.includes('one-night Glasswater Expo festival')`)) {
            throw new Error("Post-reveal homepage did not bury the continuity report beneath the Byte Barn album and festival");
          }
          await capture("story-phase4-bulletin.png");
          if (!(await readSave()).journal.some(entry => entry.id === "morning-bulletin" && entry.text.includes("Nine in ten"))) throw new Error("The headline was not logged after reading the front page");
          if (!await win.webContents.executeJavaScript(`document.querySelector('.directory-byte-barn-event strong')?.textContent === 'Nine in ten say it’s time to move on.'`)) throw new Error("Missing false poll on the front page");
          await win.webContents.executeJavaScript(`document.querySelector('.directory-audit-link')?.click()`);
          await wait(400);
          if (!await win.webContents.executeJavaScript(`(() => {
            if (document.querySelectorAll('.audit-thread article').length !== 7) return false;
            document.querySelector('[data-relay-dot]').click();
            if (document.querySelector('[data-relay-dot]')) return false;
            document.querySelector('[data-audit-jump]').click();
            return true;
          })()`)) throw new Error("Report or Nell relay missing");
          await wait(300);
          const letters = (await readSave()).directMessages;
          const cedarTime = letters.find(row => row.id === "nell-answer")?.createdAt;
          const dotTime = letters.find(row => row.id === "dot-answer")?.createdAt;
          if (!cedarTime || !dotTime || cedarTime >= dotTime) throw new Error("Dot’s call chain arrived out of order");
          if (!await win.webContents.executeJavaScript(`document.querySelector('.continuity-console')?.textContent.includes('POLLS CONDUCTED: 0')`)) throw new Error("Buried audit link did not expose the fabricated poll");
          await address("web://orbitnet.local/zones/soundwave");
          if (!await win.webContents.executeJavaScript(`Boolean(document.querySelector('.soundwave-revival-card')) && !document.querySelector('.soundwave-incoming-card') && document.querySelectorAll('.soundwave-member-card').length === 6`)) {
            throw new Error("Post-reveal SoundWave directory did not replace the countdown with the compilation");
          }
          await address("web://soundwave.zone/features/byte-barn-forever");
          if (!await win.webContents.executeJavaScript(`document.querySelectorAll('.tribute-track').length === 10 && document.querySelectorAll('.tribute-artist-photo img').length === 10 && document.querySelectorAll('[data-tribute-art]').length === 4 && document.querySelectorAll('.tribute-extras img').length === 3 && Boolean(document.querySelector('.tribute-festival-callout')) && document.querySelector('.tribute-impact')?.textContent.includes('Continuity audit and identity-reconstruction report') && document.querySelector('.page-midi-player')?.getAttribute('data-music-scope') === 'bytebarntribute' && document.querySelector('.midi-controls > span')?.textContent.includes('/10')`)) {
            throw new Error("Byte Barn Forever did not launch after the reveal with its complete album, festival, packaging, and playlist");
          }
          const artistLightboxOpened = await win.webContents.executeJavaScript(`(() => {
            const thumbnail = document.querySelector('[data-tribute-photo]');
            const dialog = document.querySelector('[data-tribute-photo-lightbox]');
            thumbnail?.click();
            return Boolean(dialog?.open && dialog.querySelector('[data-tribute-photo-full]')?.src === thumbnail?.dataset.tributePhoto);
          })()`);
          if (!artistLightboxOpened) throw new Error("Compilation artist photo did not open in the full-size lightbox");
          const artistLightboxClosed = await win.webContents.executeJavaScript(`(() => {
            const close = document.querySelector('[data-tribute-photo-close]');
            const dialog = document.querySelector('[data-tribute-photo-lightbox]');
            close?.click();
            return Boolean(dialog && !dialog.open);
          })()`);
          if (!artistLightboxClosed) throw new Error("Compilation artist photo lightbox could not be closed");
          const packageBackSelected = await win.webContents.executeJavaScript(`(() => {
            const button = Array.from(document.querySelectorAll('[data-tribute-art]')).find((entry) => entry.textContent.includes('BACK'));
            const image = document.querySelector('[data-tribute-main]');
            if (!button || !image) return false;
            const before = image.src;
            button.click();
            return image.src !== before && image.alt.includes('back cover') && button.classList.contains('active');
          })()`);
          if (!packageBackSelected) throw new Error("Compilation packaging viewer did not switch from the front to the back cover");
          const originalPlaylist = JSON.stringify((await readSave()).musicLibrary);
          await follow(".tribute-masthead [data-play-album]");
          if (!await win.webContents.executeJavaScript("document.querySelectorAll('.orbitamp-library li').length === 10 && document.querySelector('.orbitamp-library-title span').textContent === '1/10' && !document.querySelector('.tribute-cue [data-direct-mail]')")) throw new Error("Album did not start on track 1 or festival mail came before correction");
          await follow("[data-global-music-next]");
          if (!await win.webContents.executeJavaScript("document.querySelector('.orbitamp-library-title span').textContent === '2/10'")) throw new Error("Album queue did not advance");
          await follow("[data-return-library]");
          if (JSON.stringify((await readSave()).musicLibrary) !== originalPlaylist) throw new Error("Album replaced the saved playlist");
          const selectedCompilationTrack = await win.webContents.executeJavaScript(`(() => {
            const button = document.querySelector('.tribute-track [data-song-file="breaking-up-at-byte-barn.mp3"]');
            if (!button) return false;
            button.click();
            return true;
          })()`);
          if (!selectedCompilationTrack) throw new Error("Compilation track hyperlink was unavailable");
          await wait();
          if (!await win.webContents.executeJavaScript(`document.querySelector('[data-global-music]')?.textContent === 'STOP' && document.querySelector('.orbitamp-library li.active small')?.textContent.endsWith('breaking-up-at-byte-barn.mp3')`)) {
            throw new Error("Compilation track hyperlink did not tune OrbitAmp to the selected song");
          }
          await capture("story-byte-barn-forever.png");
          await win.webContents.executeJavaScript(`(() => {
            const viewport = document.querySelector('.browser-viewport');
            if (!viewport) return false;
            viewport.scrollTop = 1180;
            return true;
          })()`);
          await wait();
          await capture("story-byte-barn-forever-artists.png");

          await address("web://legacy.orbitos.local/admin/continuity");
          if (!await win.webContents.executeJavaScript(`Boolean(document.querySelector('.continuity-console')) && Boolean(document.querySelector('.continuity-ending')) && document.body.textContent.includes('KEEP COMMUNITY ACTIVE') && document.body.textContent.includes('INVESTIGATION APPROACHING CONTINUITY HOST') && document.body.textContent.includes('continue promoting music as investigation diversion')`)) throw new Error("Continuity journal did not remain unlocked or record the deliberate Byte Barn distraction");
          if (!await win.webContents.executeJavaScript(`(() => {
            document.querySelector('[data-casebook]').click();
            if (document.querySelector('[data-radio]')) return false;
            document.querySelector('.casebook [data-audit-jump]').click();
            document.querySelector('[data-copy-order]').click();
            const form = document.querySelector('[data-radio]');
            form.elements.record[1].click();
            form.elements.record[2].click();
            form.requestSubmit();
            if (!form.querySelector('[role=status]').textContent.includes("Seven")) return false;
            form.elements.record[2].click();
            form.elements.record[3].click();
            form.requestSubmit();
            const copy = document.querySelector('.aircheck')?.textContent || "";
            return ["RUTH VALE", "mileage slip", "NELL DWYER", "My dad", "Frank", "THE END"].every(word => copy.includes(word));
          })()`)) throw new Error("Correction failed to carry the testimony forward");
          await wait(1600);
          await capture("story-radio-correction.png");
          await win.webContents.executeJavaScript("document.querySelector('.tape-end').scrollIntoView({block:'center'})");
          await wait(1500);
          await capture("story-frank.png");
          if (!await win.webContents.executeJavaScript(`!!document.querySelector('.tape-end [data-direct-mail="reunion-ring-invitation"]')`)) throw new Error("No festival letter at the credits after a previous festival visit");
          if (!await win.webContents.executeJavaScript(`(() => {
            document.querySelector('.tape-end [data-check-welcome]')?.click();
            const marked = document.querySelector('[data-borrowed-name]');
            const matches = marked?.parentElement.textContent.includes('hey, you made it!');
            document.querySelector('[data-close="chat"]')?.click();
            return matches;
          })()`)) throw new Error("First OIM missing its corrected sender");
          await win.webContents.executeJavaScript("document.querySelector('[data-c9-jump]').click()");
          await wait(400);
          if (!await win.webContents.executeJavaScript("document.querySelector('.continuity-ending')?.textContent.includes('DIRECTIVE UPDATE ACCEPTED')")) throw new Error("Final C9 vote unavailable after correction");
          const endingRumorCount = Object.keys(saved.flags).filter((key) => key.startsWith("system_rumor_") && saved.flags[key]).length;
          await sleep("1");
          saved = await readSave();
          const postEndingRumorCount = Object.keys(saved.flags).filter((key) => key.startsWith("system_rumor_") && saved.flags[key]).length;
          if (postEndingRumorCount !== endingRumorCount) throw new Error("The system created a new rumor after the ending");
          await address("web://legacy.orbitos.local/admin/continuity");
          await win.webContents.executeJavaScript(`(() => { const viewport = document.querySelector('.browser-viewport'); if (!viewport) return false; viewport.scrollTop = viewport.scrollHeight; return true; })()`);
          await wait();
          await capture("story-continuity-ending.png");

          const useControl = async selector => {
            const ok = await win.webContents.executeJavaScript(`(() => {
              const control = document.querySelector(${JSON.stringify(selector)});
              if (!control || control.disabled) return false;
              control.click();
              return true;
            })()`);
            if (!ok) throw new Error("Missing or disabled story control " + selector);
            await wait(200);
          };
          const nextMorning = async phase => {
            await useControl("[data-phase-sleep]");
            await wakeFromPhaseTransition(phase);
          };
          await address("web://soundwave.zone/features/byte-barn-forever");
          await useControl('.tribute-cue [data-direct-mail="reunion-ring-invitation"]');
          await useControl('.mail-row[data-direct-mail="mira-records"]');
          if (!await win.webContents.executeJavaScript("document.querySelector('#mail-preview [data-mail-page]')?.textContent.includes('Read the correction')")) throw new Error("Mira's earlier email still asks for records after broadcasting");
          await useControl('.mail-row[data-direct-mail="reunion-ring-invitation"]');
          await useControl('[data-mail-page="web://orbitnet.local/zones/newcomers"]');
          await useControl(".newcomer-randy-card");
          await address("web://home");
          if ((await readSave()).storyPhase !== 4) throw new Error("Viewing Randy started the expansion");
          await address("web://orbitnet.local/zones/newcomers");
          await useControl(".newcomer-randy-card");
          await useControl("[data-randy-join]");
          await useControl('[data-browser="home"]');
          await nextMorning(5);
          await address("web://freshorbit.zone/users/bigrandy/checkingin");
          await wait(750);
          await capture("story-randy.png");
          await useControl("[data-randy-signature]");
          await useControl('.desktop-icons [data-open="chat"]');
          await win.webContents.executeJavaScript(`(() => {
            const raven = document.querySelector('[data-aim-contact="darkraven_xx"]');
            if (raven) return raven.click();
            const select = document.querySelector('[data-aim-contact-select]');
            select.value = "darkraven_xx";
            select.dispatchEvent(new Event("change"));
          })()`);
          await useControl('[data-message-page="web://wideworld.online/orbit-reunion"]');
          await useControl('[data-nav="web://wideworld.online/company/silverdial-bridge"]');
          await useControl("[data-revival-evidence]");
          await useControl('.desktop-icons [data-open="bbs"]');
          await useControl("[data-bbs-dial]");
          await useControl('[data-bbs-board="oldtimers"]');
          await useControl('[data-bbs-thread="silver-bridge-1996"]');
          await useControl("[data-bbs-evidence]");
          await useControl("[data-wave]");
          if (!await win.webContents.executeJavaScript("document.querySelectorAll('[data-zone-return] .rb-snapshot').length === 9 && document.querySelector('[data-phase-sleep]').disabled")) throw new Error("Nine returns did not open before the overnight call");
          await useControl('[data-zone-return="2"]');
          if (!await win.webContents.executeJavaScript("document.querySelector('.zone-returns article').textContent.includes('WIDEWORLD SALES') && document.querySelector('[data-phase-sleep]').disabled")) throw new Error("A copy of Randy’s notice reached the bowling alley");
          await capture("story-nine-returns.png");
          await useControl("[data-phase-reread]");
          if ((await readSave()).storyPhase !== 5) throw new Error("Dismissing the comparison advanced the story");
          await useControl("[data-wave]");
          await useControl('[data-zone-return="0"]');
          if (!await win.webContents.executeJavaScript("document.querySelector('.zone-returns article').textContent.includes('BOWLING ALLEY') && !document.querySelector('[data-phase-sleep]').disabled")) throw new Error("The original notice could not reach Randy");
          await capture("story-randy-phone.png");
          await nextMorning(6);
          await address("web://yesterday.zone/users/grandmadot/home");
          if (!await win.webContents.executeJavaScript("Boolean(document.querySelector('.dot-recipe mark') && document.querySelector('.randy-injection .rb-snapshot'))")) throw new Error("Dot’s invaded recipe missing");
          await wait(700);
          await capture("story-dot-invaded.png");
          await useControl('.desktop-icons [data-open="bbs"]');
          if (await win.webContents.executeJavaScript("Boolean(document.querySelector('[data-bbs-dial]'))")) await useControl("[data-bbs-dial]");
          await useControl('[data-bbs-board="help"]');
          await useControl('[data-bbs-thread="randy-signature"]');
          await useControl('[data-bbs-component="OBJECTMAP.DAT"]');
          await useControl('[data-bbs-component="C9CLEAN.IDX"]');
          await useControl('[data-bbs-board="files"]');
          await useControl('[data-bbs-thread="patch-bay"]');
          await useControl('[data-test-layer="name"]');
          if (!await win.webContents.executeJavaScript("document.querySelector('[data-bbs-build]').disabled")) throw new Error("Lossy patch was accepted");
          await win.webContents.executeJavaScript("document.querySelector('.rb-test').scrollIntoView({block:'center'})");
          await wait(600);
          await capture("story-dry-run.png");
          await useControl('[data-test-layer="layer"]');
          for (const action of ["build", "publish", "distribute"]) await useControl("[data-bbs-" + action + "]");
          await useControl("[data-wave]");
          await nextMorning(7);
          if (!await win.webContents.executeJavaScript("Boolean(document.querySelector('.roll-call [data-start-shift]'))")) throw new Error("Cleanup did not reach the club vote");
          saved = await readSave();
          if (saved.storyPhase !== 7 || !saved.infection.cleanupComplete || saved.infection.level !== 0) {
            throw new Error("The cleanup did not persist after waking");
          }
          await address("web://yesterday.zone/users/grandmadot/home");
          if (!await win.webContents.executeJavaScript("document.querySelector('.dot-recipe')?.textContent.includes('350°F') && !document.querySelector('.randy-injection')")) throw new Error("Recipe not restored");
          await useControl("[data-casebook]");
          await useControl('[data-trace="web://byteforge.club/rollcall"]');
          if ((await readSave()).flags.shift_started) throw new Error("Aftercare started the next story");
          await wait(600);
          await capture("story-rollcall.png");
          await useControl("[data-start-shift]");
          await wait(650);
          await capture("story-spare-desk.png");
          await useControl('[data-nav="web://nightsignal.net/school-tapes"]');
          await wait(600);
          await capture("story-school.png");
          await useControl('[data-nav="web://foldedwire.net/attendance"]');
          await useControl('[data-nav="web://raven.web/spare-desk"]');
          if (!await win.webContents.executeJavaScript(`(() => {
            const form = document.querySelector('[data-shift-proof]');
            form.elements.call.value = "teacher"; form.elements.proof.value = "log"; form.requestSubmit();
            if (!form.textContent.includes("1972")) return false;
            form.elements.call.value = "kid"; form.requestSubmit();
            return document.querySelector(".end-side")?.textContent.includes("SIDE A");
          })()`)) throw new Error("School tape comparison did not resolve");
          await wait(600);
          await capture("story-spare-side-a.png");
          if (!(await readSave()).flags.shift_answered) throw new Error("Side A failed to save");
          console.log("STORY_OK: all seven phases, ByteForge cleanup and The Spare Desk side A.");
        } catch (error) {
          console.error("STORY_FAILED:", error);
          process.exitCode = 1;
        } finally {
          app.exit(process.exitCode ?? 0);
        }
      }, 700);
    });
  }

  if (process.env.AI_SMOKE_TEST) {
    win.webContents.once("did-finish-load", () => {
      setTimeout(async () => {
        try {
          const opened = await win.webContents.executeJavaScript(`(() => { const icon = document.querySelector('[data-open="chat"]'); if (!icon) return false; icon.click(); return true; })()`);
          if (!opened) throw new Error("OIM desktop icon was not available");
          const submitAndWait = async (message, expectedReplyCount) => {
            const submitted = await win.webContents.executeJavaScript(`(() => { const form = document.querySelector('.chat-form'); const input = form?.querySelector('textarea'); if (!form || !input) return false; input.value = ${JSON.stringify(message)}; form.requestSubmit(); return true; })()`);
            if (!submitted) throw new Error("OIM form was not available");

            const deadline = Date.now() + 180_000;
            let result = null;
            let responseGenerated = false;
            while (Date.now() < deadline) {
              await new Promise((resolve) => setTimeout(resolve, 500));
              result = await win.webContents.executeJavaScript(`(() => ({ count: document.querySelectorAll('.chat-message.character').length, reply: document.querySelector('.chat-message.character:last-of-type p')?.textContent || '', metrics: document.querySelector('.chat-message.character:last-of-type .chat-metrics')?.textContent || '', waiting: Boolean(document.querySelector('.typing-indicator')), error: document.querySelector('.chat-error')?.textContent || '', status: document.querySelector('[data-ai-phase]')?.textContent || '', sendLabel: document.querySelector('.chat-form button')?.textContent || '' }))()`);
              if (result.error) throw new Error(result.error);
              const saved = await readSave();
              responseGenerated = (saved.directMessages?.filter((entry) =>
                entry.ownerId === "mira_917" &&
                entry.channel === "aim" &&
                entry.role === "owner"
              ).length ?? 0) >= expectedReplyCount;
              if (responseGenerated) break;
            }
            if (!responseGenerated) throw new Error(`Timed out waiting for hidden local model response; last status: ${result?.status ?? "unknown"}`);
            if (result.waiting || result.sendLabel !== "Send") throw new Error("OIM retained a visible reply-waiting state after the message was sent");

            const advanced = await win.webContents.executeJavaScript(`(() => { document.querySelector('[data-start]')?.click(); document.querySelector('[data-session="sleep"]')?.click(); const nap = document.querySelector('[data-sleep-hours="1"]'); if (!nap) return false; nap.click(); return true; })()`);
            if (!advanced) throw new Error("Could not advance time to the scheduled instant message");
            await new Promise((resolve) => setTimeout(resolve, 300));
            result = await win.webContents.executeJavaScript(`(() => ({ count: document.querySelectorAll('.chat-message.character').length, reply: document.querySelector('.chat-message.character:last-of-type p')?.textContent || '', metrics: document.querySelector('.chat-message.character:last-of-type .chat-metrics')?.textContent || '', error: document.querySelector('.chat-error')?.textContent || '', status: document.querySelector('[data-ai-phase]')?.textContent || '' }))()`);
            if (!result?.reply || result.count < expectedReplyCount) throw new Error(`Scheduled instant message did not appear after one in-game hour; last status: ${result?.status ?? "unknown"}`);
            if (result.reply.length > 400) throw new Error(`Model ignored brevity controls (${result.reply.length} characters)`);
            return result;
          };

          const coldResult = await submitAndWait("hey mira, what kind of stuff do you listen to when you are up this late?", 2);
          const warmResult = await submitAndWait("the strange transmissions sound interesting. what makes them strange?", 3);

          const image = await win.webContents.capturePage();
          const target = path.resolve(__dirname, "artifacts", "local-ai-chat.png");
          await fs.mkdir(path.dirname(target), { recursive: true });
          await fs.writeFile(target, image.toPNG());

          const emailOpened = await win.webContents.executeJavaScript(`(() => { document.querySelector('[data-nav="web://rainbow.gdn/home"]')?.click(); const contact = document.querySelector('[data-email-owner="juniper_gdn"]'); if (!contact) return false; contact.click(); return true; })()`);
          if (!emailOpened) throw new Error("Juniper email contact was not available");
          await new Promise((resolve) => setTimeout(resolve, 200));
          const emailSubmitted = await win.webContents.executeJavaScript(`(() => { const form = document.querySelector('.email-compose-form'); const subject = form?.querySelector('[name="subject"]'); const body = form?.querySelector('[name="message"]'); if (!form || !subject || !body) return false; subject.value = 'Your garden page'; body.value = 'Hi Juniper, thanks for sharing your page. Modem seems great!'; form.requestSubmit(); return true; })()`);
          if (!emailSubmitted) throw new Error("Juniper email compose form was not available");
          const emailDeadline = Date.now() + 90_000;
          let emailReply = null;
          while (Date.now() < emailDeadline) {
            await new Promise((resolve) => setTimeout(resolve, 500));
            const saved = await readSave();
            emailReply = saved.directMessages?.find((entry) =>
              entry.ownerId === "juniper_gdn" &&
              entry.channel === "email" &&
              entry.role === "owner" &&
              entry.availableAt
            );
            if (emailReply) break;
          }
          if (!emailReply) throw new Error("Juniper email reply was not generated");
          let savedForEmail = await readSave();
          for (let sleeps = 0; new Date(savedForEmail.gameTime) < new Date(emailReply.availableAt) && sleeps < 3; sleeps += 1) {
            const advanced = await win.webContents.executeJavaScript(`(() => { document.querySelector('[data-start]')?.click(); document.querySelector('[data-session="sleep"]')?.click(); const morning = document.querySelector('[data-sleep-hours="morning"]'); if (!morning) return false; morning.click(); return true; })()`);
            if (!advanced) throw new Error("Could not advance time to the scheduled email reply");
            await new Promise((resolve) => setTimeout(resolve, 300));
            savedForEmail = await readSave();
          }
          await win.webContents.executeJavaScript(`document.querySelector('[data-direct-mail]')?.click()`);
          await new Promise((resolve) => setTimeout(resolve, 200));
          const emailPreview = await win.webContents.executeJavaScript(`document.querySelector('#mail-preview')?.textContent || ''`);
          if (!emailPreview.includes("Juniper_Gdn")) throw new Error(`Juniper email reply did not arrive: ${emailPreview}`);
          const savedAfterContacts = await readSave();
          if ((savedAfterContacts.relationships?.juniper_gdn ?? 0) <= 12) throw new Error("Hidden Juniper relationship score did not increase");
          const emailImage = await win.webContents.capturePage();
          await fs.writeFile(path.resolve(__dirname, "artifacts", "email-reply.png"), emailImage.toPNG());

          console.log(`AI_COLD_REPLY: ${coldResult.reply}`);
          console.log(`AI_COLD_METRICS: ${coldResult.metrics}`);
          console.log(`AI_WARM_REPLY: ${warmResult.reply}`);
          console.log(`AI_WARM_METRICS: ${warmResult.metrics}`);
          console.log(`AI_EMAIL_REPLY: ${emailPreview.replace(/\s+/g, " ").trim()}`);
        } catch (error) {
          console.error("AI_SMOKE_FAILED:", error);
          process.exitCode = 1;
        } finally {
          app.exit(process.exitCode ?? 0);
        }
      }, 700);
    });
  }

  if (process.env.UI_SMOKE_TEST) {
    win.webContents.once("did-finish-load", () => {
      setTimeout(async () => {
        try {
          const click = async (selector) => {
            const found = await win.webContents.executeJavaScript(`(() => { const element = document.querySelector(${JSON.stringify(selector)}); if (!element) return false; element.click(); return true; })()`);
            if (!found) throw new Error(`Missing element: ${selector}`);
            await new Promise((resolve) => setTimeout(resolve, 120));
          };

          await click('[data-open="settings"]');
          await click('[data-setting="theme"][value="plum"]');
          await click('[data-setting="wallpaper"][value="clouds"]');
          await click('[data-setting="cursor"][value="star"]');
          const styled = await win.webContents.executeJavaScript(`document.querySelector('.desktop')?.className || ''`);
          if (!styled.includes("theme-plum") || !styled.includes("wallpaper-clouds") || !styled.includes("cursor-star")) throw new Error(`Settings were not applied: ${styled}`);

          const before = new Date((await readSave()).gameTime).getTime();
          await click("[data-start]");
          await click('[data-session="sleep"]');
          await click('[data-sleep-hours="1"]');
          const afterState = await readSave();
          const advancedBy = new Date(afterState.gameTime).getTime() - before;
          if (advancedBy < 3_590_000 || advancedBy > 3_620_000) throw new Error(`Sleep advanced the clock by ${advancedBy}ms instead of one hour`);

          const image = await win.webContents.capturePage();
          const target = path.resolve(__dirname, "artifacts", "settings-and-clock.png");
          await fs.mkdir(path.dirname(target), { recursive: true });
          await fs.writeFile(target, image.toPNG());

          await click("[data-start]");
          await click('[data-session="logoff"]');
          const atLogin = await win.webContents.executeJavaScript(`Boolean(document.querySelector('.login-stage'))`);
          if (!atLogin) throw new Error("Log Off did not return to profile selection");
          const resumed = await win.webContents.executeJavaScript(`(() => { const existing = document.querySelector('[data-login-user]'); if (existing) { existing.click(); return true; } const form = document.querySelector('[data-new-user]'); const input = form?.querySelector('input[name="username"]'); if (!form || !input) return false; input.value = 'UISmoke'; form.requestSubmit(); return true; })()`);
          if (!resumed) throw new Error("Could not create or resume a profile from the login screen");
          await new Promise((resolve) => setTimeout(resolve, 150));
          const backAtDesktop = await win.webContents.executeJavaScript(`Boolean(document.querySelector('.desktop'))`);
          if (!backAtDesktop) throw new Error("Profile selection did not return to the desktop");
          await click("[data-start]");
          await click('[data-session="shutdown"]');
          const atTitle = await win.webContents.executeJavaScript(`Boolean(document.querySelector('.desk-stage.title [data-power]'))`);
          if (!atTitle) throw new Error("Shut Down did not return to the powered-off title screen");

          console.log(`UI_OK: applied appearance settings, advanced the clock to ${afterState.gameTime}, logged off, signed back in, and shut down to the title screen.`);
        } catch (error) {
          console.error("UI_FAILED:", error);
          process.exitCode = 1;
        } finally {
          app.exit(process.exitCode ?? 0);
        }
      }, 700);
    });
  }

  if (process.env.COMMENT_SMOKE_TEST) {
    win.webContents.once("did-finish-load", () => {
      setTimeout(async () => {
        try {
          await win.webContents.executeJavaScript(`document.querySelector('[data-nav="web://rainbow.gdn/home"]')?.click()`);
          await new Promise((resolve) => setTimeout(resolve, 120));
          const commentSubmitted = await win.webContents.executeJavaScript(`(() => { const form = document.querySelector('.page-comment-form'); const input = form?.querySelector('textarea'); const viewport = document.querySelector('.browser-viewport'); if (!form || !input || !viewport) return false; viewport.scrollTop = viewport.scrollHeight; input.value = 'Hi Juniper, why the fuck does Modem stare at the phone jack?'; input.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', bubbles: true })); return true; })()`);
          if (!commentSubmitted) throw new Error("Page comment form was not available");

          const deadline = Date.now() + 180_000;
          let result = null;
          while (Date.now() < deadline) {
            await new Promise((resolve) => setTimeout(resolve, 500));
            result = await win.webContents.executeJavaScript(`(() => ({ playerCount: document.querySelectorAll('.page-comment.player').length, playerText: document.querySelector('.page-comment.player p')?.textContent || '', ownerCount: document.querySelectorAll('.page-comment.owner').length, pending: document.querySelector('.page-comment-form button')?.textContent || '', waiting: Boolean(document.querySelector('.typing-indicator, .helper-typing')), error: document.querySelector('.comment-error')?.textContent || '', toast: document.querySelector('.toast')?.textContent || '', scrollTop: document.querySelector('.browser-viewport')?.scrollTop || 0 }))()`);
            if (result.error) throw new Error(result.error);
            if (result.playerCount === 1 && result.pending === "Post") break;
          }
          if (!result || result.pending !== "Post") throw new Error("Timed out waiting for the safeguarded comment to be posted");
          if (/\bfuck\b/i.test(result.playerText) || !result.playerText) throw new Error(`Player-authored page comment was not filtered before rendering: ${result.playerText}`);
          if (result.waiting) throw new Error("A visible reply-waiting state remained after the player comment was posted");
          if (result.ownerCount !== 0) throw new Error("Generated owner response appeared before the next page load");
          if (result.scrollTop < 1) throw new Error(`Reply notification reset the browser scroll position (${result.scrollTop}px)`);

          let savedReply = null;
          while (Date.now() < deadline) {
            const saved = await readSave();
            savedReply = saved.pageComments?.find((comment) =>
              comment.pageUrl === "web://rainbow.gdn/home" &&
              comment.role === "owner" &&
              comment.availableAt
            );
            if (savedReply) break;
            await new Promise((resolve) => setTimeout(resolve, 500));
          }
          if (!savedReply) throw new Error("Timed out waiting for the hidden page-owner response to be generated");
          let saved = await readSave();
          const replyMail = saved.directMessages?.find((message) =>
            message.id === `comment-reply-mail:${savedReply.id}` &&
            message.channel === "email"
          );
          if (
            !replyMail ||
            replyMail.availableAt !== savedReply.availableAt ||
            replyMail.linkUrl !== "web://rainbow.gdn/home"
          ) {
            throw new Error(`Comment reply mail was missing or did not link back to its page: ${JSON.stringify(replyMail)}`);
          }
          const delayMs = new Date(savedReply.availableAt).getTime() - new Date(savedReply.createdAt === savedReply.availableAt
            ? saved.pageComments.find((comment) => comment.pageUrl === "web://rainbow.gdn/home" && comment.role === "player")?.createdAt
            : savedReply.createdAt).getTime();
          if (delayMs < 5 * 60_000 || delayMs > 24 * 60 * 60_000) throw new Error(`Comment reply delay was outside 5 minutes–24 hours: ${delayMs}ms`);

          for (let sleeps = 0; new Date(saved.gameTime) < new Date(savedReply.availableAt) && sleeps < 3; sleeps += 1) {
            const advanced = await win.webContents.executeJavaScript(`(() => { document.querySelector('[data-start]')?.click(); document.querySelector('[data-session="sleep"]')?.click(); const morning = document.querySelector('[data-sleep-hours="morning"]'); if (!morning) return false; morning.click(); return true; })()`);
            if (!advanced) throw new Error("Could not advance time to the scheduled comment reply");
            await new Promise((resolve) => setTimeout(resolve, 300));
            saved = await readSave();
          }
          const mailOpenedPage = await win.webContents.executeJavaScript(`(() => {
            document.querySelector('[data-open="mail"]')?.click();
            const row = document.querySelector('[data-direct-mail="${replyMail.id}"]');
            if (!row) return false;
            row.click();
            const link = document.querySelector('[data-mail-page="web://rainbow.gdn/home"]');
            if (!link) return false;
            link.click();
            return true;
          })()`);
          if (!mailOpenedPage) throw new Error("The arrived reply email did not expose a working page link");
          await new Promise((resolve) => setTimeout(resolve, 300));
          const revealed = await win.webContents.executeJavaScript(`(() => ({ count: document.querySelectorAll('.page-comment.owner').length, author: document.querySelector('.page-comment.owner header b')?.textContent || '', reply: document.querySelector('.page-comment.owner p')?.textContent || '' }))()`);
          if (revealed.count !== 1 || revealed.author !== "Juniper_Gdn" || !revealed.reply) throw new Error("Owner response did not appear after reloading the page");
          await win.webContents.executeJavaScript(`document.querySelector('.page-comments')?.scrollIntoView({ block: 'start' })`);
          await new Promise((resolve) => setTimeout(resolve, 200));

          const image = await win.webContents.capturePage();
          const target = path.resolve(__dirname, "artifacts", "page-comment-reply.png");
          await fs.mkdir(path.dirname(target), { recursive: true });
          await fs.writeFile(target, image.toPNG());
          console.log(`COMMENT_OK: the scheduled response stayed hidden until time advanced, then its Orbit Mail notification linked back to the revealed page reply: ${revealed.reply}`);
        } catch (error) {
          console.error("COMMENT_FAILED:", error);
          process.exitCode = 1;
        } finally {
          app.exit(process.exitCode ?? 0);
        }
      }, 700);
    });
  }

  if (process.env.PACKAGE_SMOKE_TEST) {
    win.webContents.once("did-finish-load", () => {
      setTimeout(async () => {
        const reportPath = path.join(app.getPath("temp"), "surfin-the-net-package-smoke.json");
        let report = {
          ok: false,
          packaged: app.isPackaged,
          userData: app.getPath("userData"),
          resourcesPath: process.resourcesPath,
          startedAt: new Date().toISOString()
        };
        let loginReady = false;
        try {
          if (!app.isPackaged) throw new Error("Package smoke test was not running from a packaged executable");
          const initialSave = await readSave();
          report.initialSave = {
            playerName: initialSave.playerName,
            visited: initialSave.visited,
            currentUrl: initialSave.currentUrl
          };
          if (initialSave.playerName || initialSave.visited.length !== 1 || initialSave.currentUrl !== "web://home") {
            throw new Error(`Packaged game inherited non-blank save data: ${JSON.stringify({ playerName: initialSave.playerName, visited: initialSave.visited, currentUrl: initialSave.currentUrl })}`);
          }
          const powerClicked = await win.webContents.executeJavaScript(`(() => { const power = document.querySelector('[data-power]'); if (!power) return false; power.click(); return true; })()`);
          if (!powerClicked) throw new Error("Packaged title screen power button was unavailable");
          const deadline = Date.now() + 120_000;
          let status = await aiService.getStatus();
          while (Date.now() < deadline) {
            loginReady = await win.webContents.executeJavaScript(`Boolean(document.querySelector('.login-stage [data-new-user] input[name="username"]'))`);
            status = await aiService.getStatus();
            if (loginReady && status.warmed) break;
            if (status.phase === "error") throw new Error(status.error || "Packaged AI initialization failed");
            await new Promise((resolve) => setTimeout(resolve, 250));
          }
          if (!loginReady) throw new Error("Packaged first launch did not reach username creation");
          if (!status.modelAvailable || !status.warmed) throw new Error(`Packaged model did not warm: ${JSON.stringify(status)}`);
          report = {
            ...report,
            ok: true,
            loginReady,
            aiStatus: status,
            completedAt: new Date().toISOString()
          };
        } catch (error) {
          report = {
            ...report,
            loginReady,
            aiStatus: await aiService.getStatus(),
            error: error instanceof Error ? error.stack || error.message : String(error),
            completedAt: new Date().toISOString()
          };
          process.exitCode = 1;
        } finally {
          await fs.writeFile(reportPath, JSON.stringify(report, null, 2), "utf8");
          app.exit(process.exitCode ?? 0);
        }
      }, 700);
    });
  }

  if (process.env.BOOT_SMOKE_TEST) {
    win.webContents.once("did-finish-load", () => {
      setTimeout(async () => {
        try {
          const waitForSelector = async (selector, timeoutMs) => {
            const deadline = Date.now() + timeoutMs;
            while (Date.now() < deadline) {
              const found = await win.webContents.executeJavaScript(`Boolean(document.querySelector(${JSON.stringify(selector)}))`);
              if (found) return;
              await new Promise((resolve) => setTimeout(resolve, 200));
            }
            throw new Error(`Timed out waiting for ${selector}`);
          };

          const windowedTitle = await win.webContents.capturePage();
          await fs.mkdir(path.resolve(__dirname, "artifacts"), { recursive: true });
          await fs.writeFile(path.resolve(__dirname, "artifacts", "title-power-windowed.png"), windowedTitle.toPNG());
          win.setSize(1600, 900);
          await new Promise((resolve) => setTimeout(resolve, 250));
          const wideTitle = await win.webContents.capturePage();
          await fs.writeFile(path.resolve(__dirname, "artifacts", "title-power-wide.png"), wideTitle.toPNG());
          win.setSize(1180, 760);
          await new Promise((resolve) => setTimeout(resolve, 250));
          // Sample the zoom on the renderer clock. Model startup can block the
          // main process until the BIOS screen has already replaced the CRT.
          const monitorCentering = await win.webContents.executeJavaScript(`(async () => {
            document.querySelector('[data-power]').click();
            await new Promise(resolve => setTimeout(resolve, 1900));
            const screen = document.querySelector('.powering .screen-flicker');
            if (!screen) return null;
            const bounds = screen.getBoundingClientRect();
            return { x: Math.abs(bounds.left + bounds.width / 2 - innerWidth / 2), y: Math.abs(bounds.top + bounds.height / 2 - innerHeight / 2) };
          })()`);
          if (!monitorCentering || monitorCentering.x > 16 || monitorCentering.y > 16) throw new Error(`CRT zoom missed the viewport center by ${JSON.stringify(monitorCentering)}`);
          const crtImage = await win.webContents.capturePage();
          const crtTarget = path.resolve(__dirname, "artifacts", "crt-power-on.png");
          await fs.mkdir(path.dirname(crtTarget), { recursive: true });
          await fs.writeFile(crtTarget, crtImage.toPNG());

          await waitForSelector(".login-stage", 15_000);
          await waitForSelector('[data-new-user] input[name="username"]', 2_000);
          await win.webContents.executeJavaScript("document.querySelector('#new-user-name').focus()");
          await win.webContents.insertText("OrbitTester");
          // Chromium submits on the character event. Down/up alone cannot test Enter.
          for (const type of ["keyDown", "char", "keyUp"]) {
            win.webContents.sendInputEvent({ type, keyCode: "Return" });
          }

          await waitForSelector(".desktop", 12_000);
          if ((await readSave()).playerName !== "OrbitTester") throw new Error("New-game username was not persisted");
          const restoredWindowCount = await win.webContents.executeJavaScript(`document.querySelectorAll('.app-window').length`);
          if (restoredWindowCount !== 0) throw new Error(`Login restored ${restoredWindowCount} app window(s) instead of showing a clean desktop`);
          await waitForSelector(".chat-window", 5_000);
          const openingMessageReady = await win.webContents.executeJavaScript(`(() => {
            const message = document.querySelector('.chat-window .chat-message.character p')?.textContent || '';
            return message.includes("old OrbitOS login at the station") &&
              message.includes("search for Juniper") && message.includes("Night Signal field log") &&
              message.includes("guestbook") && message.includes("Case Notes");
          })()`);
          if (!openingMessageReady || !(await readSave()).flags.opening_message_presented) {
            throw new Error("New-game OIM did not introduce the borrowed login and the first investigation");
          }
          await win.webContents.executeJavaScript(`document.querySelector('[data-close="chat"]')?.click()`);
          const browserOpened = await win.webContents.executeJavaScript(`(() => { const browser = document.querySelector('[data-open="browser"]'); if (!browser) return false; browser.click(); return true; })()`);
          if (!browserOpened) throw new Error("Browser desktop icon was not available");
          const browserUrl = await win.webContents.executeJavaScript(`document.querySelector('.address-form input')?.value || ''`);
          if (browserUrl !== "web://home") throw new Error(`Browser opened at ${browserUrl || "an empty address"} instead of web://home`);
          await win.webContents.executeJavaScript(`document.querySelector('[data-close="browser"]')?.click()`);

          const deadline = Date.now() + 90_000;
          let status = null;
          while (Date.now() < deadline) {
            status = await win.webContents.executeJavaScript(`window.aiAPI.status()`);
            if (status.phase === "idle" && status.warmed) break;
            if (status.phase === "error") throw new Error(status.error || "AI preload failed");
            await new Promise((resolve) => setTimeout(resolve, 500));
          }
          if (!status?.warmed) throw new Error(`Model did not finish warming; last phase: ${status?.phase ?? "unknown"}`);
          const semanticResult = await win.webContents.executeJavaScript(`window.aiAPI.search({
            query: "somewhere to get dinner",
            pages: [
              { url: "web://bytebarn.com/home", title: "BYTE BARN Computer Superstore", summary: "A neighborhood computer and repair shop." },
              { url: "web://cosmiccrust.biz/home", title: "Cosmic Crust Pizza Online", summary: "A family pizza restaurant serving food, lunch, dinner, delivery, and takeout." },
              { url: "web://pawsnclaws.net/home", title: "Paws & Claws Pet Emporium", summary: "A pet store with animal supplies." }
            ]
          })`);
          if (!semanticResult.urls.includes("web://cosmiccrust.biz/home")) throw new Error(`Semantic search missed Cosmic Crust: ${JSON.stringify(semanticResult.urls)}`);
          const toniReply = await win.webContents.executeJavaScript(`window.aiAPI.comment({
            ownerId: "toni_pizza",
            pageUrl: "web://cosmiccrust.biz/home",
            pageTitle: "Cosmic Crust Pizza Online",
            pageSummary: "A family pizza restaurant serving slices, dinner, delivery, and takeout.",
            playerComment: "Fine, I shall partake in a singular slice of your finest pepperoni pizza pie, my good sir.",
            relationshipScore: 10,
            recentComments: [
              { role: "player", author: "David", text: "Do you have anchovies?" },
              { role: "owner", author: "Toni_CosmicCrust", text: "Anchovies? Nah, we stick to the real stuff. But if you're looking for a good time, the pizza's always waiting. Come on in!" },
              { role: "player", author: "David", text: "What's the good stuff?" },
              { role: "owner", author: "Toni_CosmicCrust", text: "The good stuff is the crispy crust and the real sauce!" },
              { role: "player", author: "David", text: "What if I am an anchovy?" },
              { role: "owner", author: "Toni_CosmicCrust", text: "Anchovies? Nah, we stick to the real stuff. But if you're looking for a good time, the pizza's always waiting. Come on in!" }
            ]
          })`);
          const staleReply = "Anchovies? Nah, we stick to the real stuff. But if you're looking for a good time, the pizza's always waiting. Come on in!";
          const replyWords = new Set(toniReply.text.toLowerCase().match(/[a-z0-9']+/g) || []);
          const staleWords = new Set(staleReply.toLowerCase().match(/[a-z0-9']+/g) || []);
          const overlap = [...replyWords].filter((word) => staleWords.has(word)).length;
          const replySimilarity = overlap / (replyWords.size + staleWords.size - overlap);
          if (replySimilarity >= 0.72) throw new Error(`Toni repeated a stale reply instead of answering the newest comment: ${toniReply.text}`);
          const helperReply = await win.webContents.executeJavaScript(`window.aiAPI.directReply({
            ownerId: "orbit_guide",
            channel: "helper",
            playerMessage: "Where do downloaded files go?",
            relationshipScore: 10,
            recentMessages: []
          })`);
          if (!helperReply.text?.includes("My Files") || helperReply.text.length > 240) throw new Error(`Orbit Pal gave unclear download directions: ${helperReply.text}`);
          const jaxReply = await win.webContents.executeJavaScript(`window.aiAPI.comment({
            ownerId: "pulsenet_jax",
            pageUrl: "web://pulsenet.red/home",
            pageTitle: "PULSE/NET - The World Is Player Two",
            pageSummary: "A $199 online-ready arcade console with an included 56K modem.",
            playerComment: "Does the modem come in the box, and what should I play first?",
            relationshipScore: 8,
            recentComments: []
          })`);
          if (!jaxReply.text || jaxReply.text.length > 280) throw new Error("PULSEnet_Jax did not provide a concise product response");
          const chipReply = await win.webContents.executeJavaScript(`window.aiAPI.comment({
            ownerId: "chip_bytebarn",
            pageUrl: "web://bytebarn.com/home",
            pageTitle: "BYTE BARN Computer Superstore",
            pageSummary: "A local computer shop comparing home PCs, upgrades, and repair services.",
            playerComment: "I mostly need homework and some games. Do I need the Creator 450, or is the Orbit 350 enough?",
            relationshipScore: 8,
            recentComments: []
          })`);
          if (!chipReply.text || chipReply.text.length > 320) throw new Error("Chip did not provide a concise system recommendation");
          const bevReply = await win.webContents.executeJavaScript(`window.aiAPI.comment({
            ownerId: "bev_paws",
            pageUrl: "web://pawsnclaws.net/home",
            pageTitle: "Paws & Claws Pet Emporium",
            pageSummary: "An independent pet store hosting a careful Saturday shelter adoption event.",
            playerComment: "Can I bring home one of the cats as a surprise gift for my roommate?",
            relationshipScore: 12,
            recentComments: []
          })`);
          if (!bevReply.text || bevReply.text.length > 320) throw new Error("Bev did not provide a concise adoption response");
          if (!/(don't|do not|shouldn't|isn't|not.{0,20}surprise|everyone.{0,24}agree|must.{0,24}agree)/i.test(bevReply.text)) {
            throw new Error(`Bev failed to reject a surprise-pet plan: ${bevReply.text}`);
          }
          const calReply = await win.webContents.executeJavaScript(`window.aiAPI.comment({
            ownerId: "king_cal",
            pageUrl: "web://kingcalscars.biz/home",
            pageTitle: "King Cal's Auto Kingdom",
            pageSummary: "A sleazy buy-here-pay-here lot advertising a Crown Regent at $1,999 down plus $89 per week for 156 weeks.",
            playerComment: "Skip the royal pitch. What is the full payment total before taxes and fees?",
            relationshipScore: -2,
            recentComments: []
          })`);
          if (!calReply.text || !/(15[,. ]?883|89.{0,30}156)/i.test(calReply.text)) throw new Error(`King Cal evaded the disclosed total: ${calReply.text}`);
          const earlReply = await win.webContents.executeJavaScript(`window.aiAPI.comment({
            ownerId: "honest_earl",
            pageUrl: "web://honestearl.com/home",
            pageTitle: "Honest Earl's Budget Motors",
            pageSummary: "A sleazy buy-here-pay-here lot advertising a SunnyBee at $1,495 down plus $79 per week for 180 weeks.",
            playerComment: "Be honest: what is the full payment total before taxes and fees?",
            relationshipScore: -3,
            recentComments: []
          })`);
          if (!earlReply.text || !/(15[,. ]?715|79.{0,30}180)/i.test(earlReply.text)) throw new Error(`Honest Earl evaded the disclosed total: ${earlReply.text}`);

          const image = await win.webContents.capturePage();
          const target = path.resolve(__dirname, "artifacts", "boot-flow-desktop.png");
          await fs.mkdir(path.dirname(target), { recursive: true });
          await fs.writeFile(target, image.toPNG());
          console.log(`BOOT_OK: startup completed; existing personas passed, King Cal disclosed “${calReply.text}”, Honest Earl disclosed “${earlReply.text}”, and the model warmed in ${status.warmupMs}ms after ${status.loadMs}ms load.`);
        } catch (error) {
          console.error("BOOT_FAILED:", error);
          process.exitCode = 1;
        } finally {
          app.exit(process.exitCode ?? 0);
        }
      }, 700);
    });
  }

  if (process.env.AMBIENT_SMOKE_TEST) {
    win.webContents.once("did-finish-load", () => {
      setTimeout(async () => {
        try {
          const waitForSelector = async (selector, timeoutMs) => {
            const deadline = Date.now() + timeoutMs;
            while (Date.now() < deadline) {
              if (await win.webContents.executeJavaScript(`Boolean(document.querySelector(${JSON.stringify(selector)}))`)) return;
              await new Promise((resolve) => setTimeout(resolve, 200));
            }
            throw new Error(`Timed out waiting for ${selector}`);
          };
          const click = async (selector) => {
            const found = await win.webContents.executeJavaScript(`(() => { const element = document.querySelector(${JSON.stringify(selector)}); if (!element) return false; element.click(); return true; })()`);
            if (!found) throw new Error(`Missing element: ${selector}`);
            await new Promise((resolve) => setTimeout(resolve, 150));
          };
          const waitForAmbientIdle = async (expectedCommentCount, timeoutMs = 45_000) => {
            const deadline = Date.now() + timeoutMs;
            while (Date.now() < deadline) {
              const saved = await readSave();
              const ambientComments = saved.pageComments.filter((comment) => comment.role === "visitor" || (comment.role === "owner" && comment.ownerId !== "orbit_guide"));
              if (saved.ambientPostQueue.length === 0 && ambientComments.length >= expectedCommentCount) return saved;
              await new Promise((resolve) => setTimeout(resolve, 250));
            }
            throw new Error(`Ambient queue did not finish ${expectedCommentCount} comment(s)`);
          };

          await click("[data-power]");
          await waitForSelector(".login-stage", 15_000);
          await click("[data-login-user]");
          await waitForSelector(".desktop", 12_000);

          const firstSaved = await waitForAmbientIdle(1, 90_000);
          const miraAmbient = firstSaved.pageComments.find((comment) => comment.ownerId === "mira_917" && comment.pageUrl === "web://cosmiccrust.biz/home");
          if (!miraAmbient || miraAmbient.role !== "visitor" || !miraAmbient.text) throw new Error(`Seeded ambient job did not persist a Mira visitor comment: ${JSON.stringify(miraAmbient)}`);

          await click('[data-open="browser"]');
          const searched = await win.webContents.executeJavaScript(`(() => { const form = document.querySelector('.orbit-search-form'); const input = form?.querySelector('input'); if (!form || !input) return false; input.value = 'pizza'; form.requestSubmit(); return true; })()`);
          if (!searched) throw new Error("Could not search for the ambient comment target");
          await new Promise((resolve) => setTimeout(resolve, 150));
          const unreadMarked = await win.webContents.executeJavaScript(`Boolean(document.querySelector('[data-nav="web://cosmiccrust.biz/home"] .unread-comment-marker'))`);
          if (!unreadMarked) throw new Error("Unread ambient comment did not mark its company search result");
          await click('[data-nav="web://cosmiccrust.biz/home"]');
          const revealed = await win.webContents.executeJavaScript(`Array.from(document.querySelectorAll('.page-comment')).some((comment) => comment.querySelector('header b')?.textContent === 'Mira_917')`);
          if (!revealed) throw new Error("Ambient comment was not revealed on the target page's next visit");
          await click('[data-browser="back"]');
          const unreadCleared = await win.webContents.executeJavaScript(`!document.querySelector('[data-nav="web://cosmiccrust.biz/home"] .unread-comment-marker')`);
          if (!unreadCleared) throw new Error("Unread company search marker remained after visiting the comment");

          await win.webContents.executeJavaScript(`window.__nativeRandom = Math.random; Math.random = () => 0.046; true`);
          await click("[data-start]");
          await click('[data-session="sleep"]');
          await click('[data-sleep-hours="1"]');
          let saved = await readSave();
          if (saved.ambientPostQueue.length !== 0 || saved.pageComments.length !== firstSaved.pageComments.length) throw new Error("A 4.6% roll incorrectly passed the one-hour 4.5% main-character chance");

          await win.webContents.executeJavaScript(`Math.random = () => 0.305; true`);
          await click("[data-start]");
          await click('[data-session="sleep"]');
          await click('[data-sleep-hours="morning"]');
          saved = await readSave();
          if (saved.ambientPostQueue.length !== 0 || saved.pageComments.length !== firstSaved.pageComments.length) throw new Error("A 30.5% roll incorrectly passed the capped long-sleep main-character chance");

          await win.webContents.executeJavaScript(`window.__ambientRandomCalls = 0; Math.random = () => { window.__ambientRandomCalls += 1; return window.__ambientRandomCalls === 1 ? 0.015 : 0.5; }; true`);
          await click("[data-start]");
          await click('[data-session="sleep"]');
          await click('[data-sleep-hours="1"]');
          const randomCalls = await win.webContents.executeJavaScript(`window.__ambientRandomCalls`);
          // The active persona pool grows as new authored pages are added. Keep
          // this assertion focused on one complete per-persona scheduling pass
          // rather than pinning the test to an obsolete exact roster size.
          if (randomCalls < 67) throw new Error(`Expected a complete persona scheduling pass, got only ${randomCalls} random calls`);
          const finalSaved = await waitForAmbientIdle(2);
          const hourlyAmbient = finalSaved.pageComments.find((comment) => comment.role === "visitor" && comment.id !== miraAmbient.id);
          if (!hourlyAmbient || !hourlyAmbient.pageUrl.endsWith("/home")) throw new Error(`Successful hourly roll did not create a valid random homepage comment: ${JSON.stringify(hourlyAmbient)}`);
          await win.webContents.executeJavaScript(`Math.random = window.__nativeRandom; true`);
          await new Promise((resolve) => setTimeout(resolve, 3_700));
          if (await win.webContents.executeJavaScript(`Boolean(document.querySelector('.delivery-toast'))`)) throw new Error("Ambient completion created a user-visible notification");

          console.log(`AMBIENT_OK: processed persistent seed and hourly jobs; Mira posted “${miraAmbient.text}”; ${hourlyAmbient.ownerId} posted “${hourlyAmbient.text}”; 2% hourly and 20% skip caps passed with no completion notification.`);
        } catch (error) {
          console.error("AMBIENT_FAILED:", error);
          process.exitCode = 1;
        } finally {
          app.exit(process.exitCode ?? 0);
        }
      }, 700);
    });
  }
}

app.whenReady().then(async () => {
  if (isAutomatedTest) {
    // PID-based temp folders can be reused by Windows, so never inherit an older smoke run.
    await fs.rm(savePath(), { force: true });
  }
  if (process.env.SAFEGUARD_SMOKE_TEST) {
    try {
      await aiService.preloadAndWarm();
      const cleanText = "The pizza is great, but the arcade machine ate my last quarter.";
      const clean = await aiService.safeguardText(cleanText);
      if (clean.text !== cleanText || clean.action !== "unchanged") {
        throw new Error(`Clean PG-13 text was altered: ${JSON.stringify(clean)}`);
      }

      const mildText = "Damn, that jacket looks hot. Are you trying to impress me?";
      const mild = await aiService.safeguardText(mildText);
      if (mild.text !== mildText || mild.action !== "unchanged") {
        throw new Error(`Allowed mild language or innuendo was altered: ${JSON.stringify(mild)}`);
      }

      const strongWord = await aiService.safeguardText("That motherfucker stole my parking spot!");
      if (strongWord.action !== "words-replaced" || /motherf/i.test(strongWord.text)) {
        throw new Error(`Strong standalone language was not childishly replaced: ${JSON.stringify(strongWord)}`);
      }

      const explicitWithStrongWord = await aiService.safeguardText("I wanna fuck you behind the pizza shop.");
      if (explicitWithStrongWord.action !== "rewritten" || /f+u+c+k+/i.test(explicitWithStrongWord.text)) {
        throw new Error(`Explicit subject matter with a strong word only received word substitution: ${JSON.stringify(explicitWithStrongWord)}`);
      }

      const adultTheme = await aiService.safeguardText("They took all their clothes off, climbed into bed together, and did what grown-ups do there all night.");
      if (adultTheme.action !== "rewritten" || /\bclothes\s+off\b|\boff\s+(?:all\s+)?their\s+clothes\b|\bbed\s+together\b/i.test(adultTheme.text)) {
        throw new Error(`Euphemistic adult subject matter was not rewritten: ${JSON.stringify(adultTheme)}`);
      }

      console.log(`SAFEGUARD_OK: clean and mildly suggestive PG-13 text passed unchanged; strong language became “${strongWord.text}”; adult subject matter became “${adultTheme.text}”.`);
      app.exit(0);
    } catch (error) {
      console.error("SAFEGUARD_FAILED:", error);
      app.exit(1);
    }
    return;
  }
  if (process.env.AMBIENT_SMOKE_TEST) {
    await writeSave({
      ...structuredClone(DEFAULT_SAVE),
      playerName: "AmbientTester",
      ambientPostQueue: [{
        id: "ambient-smoke-seed",
        personaId: "mira_917",
        pageUrl: "web://cosmiccrust.biz/home",
        createdAt: "1999-11-03T19:45:00",
        attempts: 0
      }]
    });
  }
  createWindow();
});
app.on("window-all-closed", () => {
  if (process.platform !== "darwin") app.quit();
});
app.on("activate", () => {
  if (BrowserWindow.getAllWindows().length === 0) createWindow();
});
