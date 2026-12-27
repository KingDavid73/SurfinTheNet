// Run with electron scripts/web-gallery.cjs. Local previews only, no player save.
const { app, BrowserWindow } = require("electron");
const { buildSync } = require("esbuild");
const { writeFileSync, mkdirSync, readFileSync } = require("node:fs");
const { pathToFileURL } = require("node:url");
const path = require("node:path");
// Keep the gallery in the same cascade as the game, including optional story pages.
const styles = Array.from(readFileSync("src/main.ts", "utf8").matchAll(/^import "\.\/(.+?\.css)";/gm),
  ([,file]) => `<link rel="stylesheet" href="../../src/${file}">`).join("");
const out = path.resolve("tmp/web-gallery");
mkdirSync(out, {recursive:true});
app.whenReady().then(async () => {
  const bundle = buildSync({stdin:{contents:'export {pages} from "./src/pages";export {webmasterCredit} from "./src/webmasters";',resolveDir:process.cwd()},bundle:true,format:"esm",write:false,
    define:{"import.meta.url":JSON.stringify(pathToFileURL(path.resolve("src/pages.ts")).href)}});
  const {pages,webmasterCredit} = await import("data:text/javascript;base64,"+Buffer.from(bundle.outputFiles[0].text).toString("base64"));
  const state = {storyPhase:7, flags:new Proxy({},{get:()=>true}), downloads:[],guestbookEntries:[],visited:[],
    discoveredMysteries:["morrow_five","glass_lake","quiet_county","adaptive_index"],
    infection:{discoveredRandyPages:Object.keys(pages),evidenceIds:[],invadedPersonalPages:[],level:0}};
  const win = new BrowserWindow({width:1320,height:1080,useContentSize:true,show:false,webPreferences:{backgroundThrottling:false}});
  const all=Object.values(pages), over=[], sheets=[];
  for(let i=0;i<all.length;i+=20){
    sheets.push('<h2>Pages '+(i+1)+'–'+Math.min(i+20,all.length)+'</h2><img width="1320" src="'+i+'.png" alt="Orbit page previews">');
    const rows=all.slice(i,i+20).map((p,n)=>{
      const frame=p.hubId?.startsWith("zone-");
      const body=p.render(state)+webmasterCredit(p);
      return '<div><label>'+(i+n+1)+' '+p.site+' / '+p.ownerId+'</label><div class="shot"><div class="browser-viewport site-'+p.site+(frame?' user-page-viewport':'')+'" data-author="'+p.ownerId+'"><div class="browser-page-scale text-medium">'+(frame?'<div class="user-page-frame">'+body+'</div>':body)+'</div></div></div></div>';
    });
    const file=path.join(out,"gallery.html");
    writeFileSync(file,'<!doctype html><meta charset="utf-8">'+styles+'<style>body{display:grid;grid-template-columns:repeat(4,330px);grid-auto-rows:216px;margin:0;background:#333;color:white}label{font:12px monospace;color:white}.shot{width:328px;height:195px;overflow:hidden}.browser-viewport{width:872px;height:520px;transform:scale(.375);transform-origin:0 0;color:black}</style>'+rows.join(""));
    await win.loadFile(file);
    over.push(...await win.webContents.executeJavaScript(`Array.from(document.querySelectorAll('.browser-viewport')).flatMap((v,n)=>{
      const root=v.querySelector('.page'), frame=v.querySelector('.user-page-frame');
      if(frame&&root){const s=getComputedStyle(root); v.style.background=s.background;frame.style.setProperty('--user-page-frame-color',s.backgroundColor);root.classList.add('page-frame-ready')}
      const scale=v.querySelector('.browser-page-scale');
      const issues=[];
      for(const size of ['extra-large','medium']){
        scale.className='browser-page-scale text-'+size;
        if(v.scrollWidth>v.clientWidth+3) {
          const right=v.getBoundingClientRect().left+v.clientWidth*.375;
          const culprit=[...v.querySelectorAll('*')].find(el=>el.getBoundingClientRect().right>right+2);
          issues.push([n+1+${i},size,v.scrollWidth-v.clientWidth,culprit?.className||culprit?.tagName]);
        }
      }
      return issues;
    })`));
    await new Promise(r=>setTimeout(r,110));
    writeFileSync(path.join(out,i+".png"),(await win.webContents.capturePage()).toPNG());
  }
  const credits=all.map(webmasterCredit).filter(Boolean);
  sheets.push('<h2>Webmaster buttons</h2><div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(330px,1fr))">'+credits.join("")+'</div>');
  writeFileSync(path.join(out,"index.html"),'<!doctype html><meta charset="utf-8"><title>OrbitNet web directory</title><link rel="stylesheet" href="../../src/websites.css"><style>body{margin:auto;max-width:1320px;font:14px Verdana;background:#333;color:white}img{max-width:100%;height:auto}h2{color:#ffdc69;border-top:2px groove silver;padding:6px}</style><h1>OrbitNet web directory</h1>Story spoilers ahead. Page previews use the final story phase without message boards or posts.'+sheets.join(""));
  console.log(credits.length+" buttons, "+all.length+" pages. Horizontal overflow at medium or extra-large:",JSON.stringify(over));app.quit();
}).catch(e=>{console.error(e.message);app.exit(1)});
