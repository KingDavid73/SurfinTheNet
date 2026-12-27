// Load a pre-Spare Desk cleanup profile in an isolated renderer and resume Side A.
const { app, BrowserWindow } = require("electron");
const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");
const assert = require("node:assert/strict");
const root = path.resolve(__dirname, "..");
app.setPath("userData", fs.mkdtempSync(path.join(os.tmpdir(),"spare-desk-")));
const wait = ms => new Promise(resolve => setTimeout(resolve,ms));
app.whenReady().then(async () => {
  const win = new BrowserWindow({width:1024,height:720,show:false,webPreferences:{offscreen:true,backgroundThrottling:false}});
  const js = code => win.webContents.executeJavaScript(code);
  const load = async () => {
    await win.loadFile(path.join(root,"dist/index.html"), {query:{skipBoot:"1"}});
    await wait(600);
  };
  const click = async selector => {
    assert(await js(`(() => {const b = document.querySelector(${JSON.stringify(selector)}); if (!b) return false; b.click(); return true;})()`), selector);
    await wait(200);
  };
  const checkPrint = async name => {
    await click(".photo-"+name+" summary");
    assert(await js(`document.querySelector('.photo-${name}[open] img')?.naturalWidth===420`),name);
    await click(".photo-"+name+" summary");
  };
  const openNotes = async () => {
    await click('.desktop-icons [data-open="browser"]');
    await click('[data-casebook]');
  };
  try {
    await load();
    await js(`localStorage.setItem("surfin-save",JSON.stringify({version:18,playerName:"Reader",storyPhase:7,flags:{radio_correction:true},infection:{cleanupComplete:true,level:0}}))`);
    await load();
    await openNotes();
    await click('[data-trace="web://byteforge.club/rollcall"]');
    await checkPrint("lanes");
    await click('[data-start-shift]');
    await click('[data-nav="web://foldedwire.net/attendance"]');
    await click('[data-nav="web://nightsignal.net/school-tapes"]');
    await click('[data-nav="web://raven.web/spare-desk"]');
    await js(`(() => {const f=document.querySelector('[data-shift-proof]');f.elements.call.value='kid'; f.elements.proof.value='log'; f.requestSubmit()})()`);
    await wait(700);
    assert(await js(`document.querySelector('.desk-copy article').getBoundingClientRect().top < document.querySelector('.browser-viewport').getBoundingClientRect().bottom - 60`),"Mira's answer was off screen");
    fs.mkdirSync(path.join(root,"artifacts"),{recursive:true});
    fs.writeFileSync(path.join(root,"artifacts/story-spare-side-a.png"),(await win.webContents.capturePage()).toPNG());
    await load();
    await openNotes();
    await click('[data-trace="web://raven.web/spare-desk"]');
    assert(await js("Boolean(document.querySelector('.end-side'))"),"Lost Side A across reload");
    const capture = async (selector, name) => {
      await js(`document.querySelector('${selector}').scrollIntoView({block:"center"})`);
      await wait(350);
      assert(await js("document.querySelector('.browser-viewport').scrollWidth <= document.querySelector('.browser-viewport').clientWidth + 2"), name+" overflows");
      fs.writeFileSync(path.join(root,'artifacts',name+'.png'),(await win.webContents.capturePage()).toPNG());
    };
    await click('[data-nav="web://nightsignal.net/second-track"]');
    await click('[data-match-tape]');
    assert(await js("document.querySelector('.bench [role=status]').textContent.includes('chair')"));
    await click('[data-hear="dub"]');
    for (let i=0;i<3;i++) await click('[data-nudge="1"]');
    await capture(".bench","side-b-mixer");
    await click('[data-match-tape]');
    await checkPrint("booth");
    await click('[data-hear="clean"]');
    await click('[data-nav="web://byteforge.club/party-line"]');
    await click('[data-jack="31"]');
    assert(await js("document.querySelector('.jack-panel [role=status]').textContent.includes('work orders')"));
    await click('[data-nav="web://foldedwire.net/line-cards"]');
    await click('[data-nav="web://byteforge.club/party-line"]');
    await click('[data-jack="21"]');
    await capture(".jack-panel","side-b-panel");
    await click('[data-jack="31"]');
    await checkPrint("lid");
    await capture(".pink-slip","side-b-slip");
    const before = await js("localStorage.getItem('surfin-save')");
    for (const choice of ["answer","quiet"]) {
      await js("localStorage.setItem('surfin-save',"+JSON.stringify(before)+")");
      await load();
      await openNotes();
      await click('[data-trace="web://raven.web/absent"]');
      await click('.flip-card summary');
      await click('[data-bedtime="'+choice+'"]');
      assert(await js("document.querySelector('.night-return').textContent.includes('[no reply]')") === (choice === "quiet"));
      await capture(".night-return","side-b-"+choice);
      await load();
      await openNotes();
      await click('[data-trace="web://raven.web/absent"]');
      assert(await js("document.querySelector('.end-side').textContent.includes('END OF SIDE B') && !document.querySelector('[data-bedtime]')"));
    }
    console.log("SPARE_DESK_OK both sides, old save, replay, wrong answers, both bedtime outcomes.");
    app.exit(0);
  } catch (error) { console.error(error); app.exit(1); }
});
