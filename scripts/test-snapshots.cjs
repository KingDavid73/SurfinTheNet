const { app, BrowserWindow } = require("electron");
const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");
const assert = require("node:assert/strict");
const root = path.resolve(__dirname, "..");
app.setPath("userData", fs.mkdtempSync(path.join(os.tmpdir(),"snapshots-")));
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
  try {
    const calendar = {version:18, playerName:"Reader", storyPhase:7, gameTime:"2000-01-31T23:59:59",
      phaseReachedAt:{2:"1999-12-18T12:00:00",4:"2000-01-01T12:00:00"},
      flags:{radio_correction:true}, infection:{cleanupComplete:true,level:0}};
    await load();
    await js(`localStorage.setItem("surfin-save", JSON.stringify(${JSON.stringify(calendar)}))`);
    await load();
    await click('.desktop-icons [data-open="browser"]');
    const {buildSync} = require("esbuild");
    const code = buildSync({stdin:{contents:'export * from "./src/neighborhood.ts"; export * from "./src/snapshots.ts"',resolveDir:root},bundle:true,write:false,format:"esm"}).outputFiles[0].text;
    const {publishedStories,snapshotFor} = await import("data:text/javascript;base64,"+Buffer.from(code).toString("base64"));
    const posts = publishedStories(calendar).filter(p => snapshotFor(p.id));
    assert.equal(new Set(posts.map(p=>p.serial)).size,16);
    assert.equal(posts.length,49);
    let links = 0;
    for (const post of posts) {
      const name = snapshotFor(post.id)[0];
      await js(`document.querySelector('#orbit-address').value = ${JSON.stringify(post.pageUrl)};document.querySelector('.address-form').requestSubmit()`);
      await wait(450);
      const selector = ".photo-"+name;
      if (name==="supper" || name==="triangles") {
        const color = await js(`getComputedStyle(document.querySelector('${selector}').closest('.page-update-body').querySelector('h2')).color`);
        assert.equal(color,name==="supper" ? "rgb(220, 120, 255)" : "rgb(156, 245, 164)");
      }
      for(const open of [false,true]){
        if (open) await click(selector+" summary");
        assert(await js(`(() => {
          const el=document.querySelector('${selector}');
          if(!el || el.open !== ${open}) return false;
          el.scrollIntoView({block:"center"});
          const img=el.querySelector("img"), vp=document.querySelector(".browser-viewport");
          return img.naturalWidth===420 && img.width>60 && vp.scrollWidth<=vp.clientWidth+2;
        })()`), post.pageUrl+" / "+name+" open="+open);
        if (["pads","encore","city"].includes(name)) {
          await wait(200);
          fs.mkdirSync(path.join(root,'artifacts'),{recursive:true});
          fs.writeFileSync(path.join(root,'artifacts',name+(open?"-print":"-post")+'.png'),(await win.webContents.capturePage()).toPNG());
        }
      }
      const follow = selector+" [data-open-print]";
      const target = await js(`document.querySelector('${follow}')?.dataset.readPost`);
      if (target) {
        await click(follow);
        await wait(150);
        assert(await js(`!!document.querySelector('[data-post-id="${target}"] details.member-print[open]')`), name+" to "+target);
        links++;
      }
    }
    assert.equal(links,25);
    console.log("SNAPSHOTS_OK",posts.length,"posts, thumbnails and expanded scans");
    app.exit(0);
  } catch (err) {console.error(err);app.exit(1);}
});
