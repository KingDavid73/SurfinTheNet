// electron scripts/test-festival.cjs after npm run build. All audio stays inside the muted test window.
const { app, BrowserWindow } = require("electron");
const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");
const assert = require("node:assert/strict");
app.setPath("userData", fs.mkdtempSync(path.join(os.tmpdir(), "orbit-festival-")));
const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
const festival = "web://soundwave.zone/features/byte-barn-forever";
const station = "web://nightsignal.net/home";
const invitation = "reunion-ring-invitation";

app.whenReady().then(async () => {
  const win = new BrowserWindow({
    width: 1024,
    height: 720,
    show: false,
    webPreferences: { offscreen: true, backgroundThrottling: false },
  });
  win.webContents.setAudioMuted(true);
  const js = (code) => win.webContents.executeJavaScript(code, true);
  const load = async () => {
    await win.loadFile(path.resolve(__dirname, "../dist/index.html"), { query: { skipBoot: "1" } });
    await wait(600);
  };
  const click = async (selector) => {
    assert(
      await js(`(() => {
      const b = document.querySelector(${JSON.stringify(selector)});
      if(!b || b.disabled) return false;
      b.click();
      return true;
    })()`),
      selector,
    );
    await wait(170);
  };
  const nav = async (url) => {
    await js(`document.querySelector('#orbit-address').value=${JSON.stringify(url)};
      document.querySelector('.address-form').requestSubmit()`);
    await wait(240);
  };
  const save = () => js("JSON.parse(localStorage.getItem('surfin-save'))");
  const checkInvite = async (expected) => {
    const s = await save();
    assert.equal(s.storyPhase, 4);
    assert(!s.flags.phase_five_transition_pending, "Opening the album or letter started Randy's story");
    assert.equal(Boolean(s.flags.randy_first_page_revealed), expected);
    assert.equal(
      s.directMessages.filter((m) => m.id === invitation && m.channel === "email").length,
      Number(expected),
    );
  };
  const queue = () =>
    js(`({
    tracks: Array.from(document.querySelectorAll('.orbitamp-library li small'), e => e.textContent),
    counter: document.querySelector('.orbitamp-library-title span').textContent,
    selected: document.querySelector('.orbitamp-library li.active small').textContent,
    playing: document.querySelector('[data-global-music]').textContent === 'STOP'
  })`);
  const until = async (code, label) => {
    const end = Date.now() + 12000;
    while (Date.now() < end) {
      if (await js(code)) return;
      await wait(75);
    }
    const media = await js(
      "window.song && [song.currentSrc, song.currentTime, song.duration, song.error?.message, song.paused]",
    );
    assert.fail(label + " timed out, media " + JSON.stringify(media));
  };
  try {
    await load();
    await nav("web://home");
    const base = await save();
    base.storyPhase = 4;
    base.discoveredMysteries = ["glass_lake", "morrow_five", "quiet_county", "adaptive_index"];
    Object.assign(base.flags, { continuity_console_unlocked: true, reports_compared: true });
    const resume = async (corrected) => {
      base.flags.radio_correction = corrected;
      await js(`localStorage.setItem('surfin-save', ${JSON.stringify(JSON.stringify(base))})`);
      await load();
    };
    await resume(false);
    await nav(festival);
    await checkInvite(false);
    await resume(true);
    await nav(station);
    assert(await js("!!document.querySelector('.tape-end')"));
    await checkInvite(false);
    await click(`.tape-end [data-nav="${festival}"]`);
    await checkInvite(true);
    await click(`.tribute-cue [data-direct-mail="${invitation}"]`);
    assert.match(await js("document.querySelector('#mail-preview').innerText"), /Big Randy/);
    await click('[data-close="mail"]');
    await nav(station);
    await click(`.tape-end [data-nav="${festival}"]`);
    await checkInvite(true);

    // Capture the real, detached OrbitAmp element. Keep native playback, decoding and end events.
    await click('[data-open="music"]');
    await js(`(() => {
      const play = HTMLMediaElement.prototype.play;
      HTMLMediaElement.prototype.play = function(...args) {
        window.song = this;
        return play.apply(this, args);
      };
    })()`);
    await click('[data-global-music-track="1"]');
    await until("window.song && !song.paused && song.currentTime > 0", "Original playlist");
    await click("[data-global-music]");
    const original = await queue();
    assert(!original.playing && original.selected === original.tracks[1]);
    await click('[data-minimize="music"]');
    const tracks = await js(
      "Array.from(document.querySelectorAll('.tribute-track [data-song-file]'), b => b.dataset.songFile)",
    );
    assert.equal(new Set(tracks).size, 10);
    await click(".tribute-masthead [data-play-album]");
    assert.deepEqual((await queue()).tracks, tracks);
    await js(`window.album = song; window.endCount = 0;
      album.addEventListener('ended', () => ++window.endCount)`);
    for (const [i, file] of tracks.entries()) {
      // Vite inserts a content hash just ahead of the file extension.
      const stem = file.replace(/\.mp3$/i, "");
      await until(
        `!album.paused && album.readyState >= 2 && album.currentTime > 0 &&
        Number.isFinite(album.duration) && decodeURI(album.currentSrc).includes(${JSON.stringify("/" + stem)})`,
        file,
      );
      const current = await queue();
      assert.equal(current.counter, i + 1 + "/10");
      assert.equal(current.selected, file);
      assert(current.playing);
      await js("album.currentTime = album.duration - 0.35");
      await until("window.endCount === " + (i + 1), "Native end of " + file);
    }
    assert(await js("album.paused"));
    assert(!(await queue()).playing);
    await click("[data-return-library]");
    assert.deepEqual(await queue(), original, "My Playlist lost its original tracks or selection");
    assert.deepEqual((await save()).musicLibrary, base.musicLibrary, "Streaming overwrote saved music");
    await checkInvite(true);
    console.log(
      "FESTIVAL_OK one optional invitation, ten native track endings, playback stopped and playlist restored.",
    );
    app.exit(0);
  } catch (e) {
    console.error(e);
    app.exit(1);
  }
});
