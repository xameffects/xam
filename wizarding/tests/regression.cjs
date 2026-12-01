/* Browser regression for the wizarding profile. Run from repository root with:
   npm install --no-save --no-package-lock playwright@1.51.1
   npx playwright install chromium
   node wizarding/tests/regression.cjs
*/
'use strict';
const assert=require('node:assert/strict');
const fs=require('node:fs/promises');
const http=require('node:http');
const path=require('node:path');
const {chromium}=require('playwright');
const root=path.resolve(__dirname,'../..');
const artifacts=process.env.WIZARDING_ARTIFACTS||path.join(root,'.wizarding-test-output');
const types={'.html':'text/html;charset=utf-8','.js':'application/javascript;charset=utf-8','.css':'text/css;charset=utf-8','.svg':'image/svg+xml','.webp':'image/webp','.mp3':'audio/mpeg'};
const server=http.createServer(async(req,res)=>{
 try{const u=new URL(req.url,'http://127.0.0.1'),pathname=decodeURIComponent(u.pathname).replace(/^\/xam(?=\/)/,'');let p=path.resolve(root,'.'+pathname);if(p!==root&&!p.startsWith(root+path.sep)){res.writeHead(403);return res.end()}if(pathname.endsWith('/'))p=path.join(p,'index.html');const buf=await fs.readFile(p);res.writeHead(200,{'Content-Type':types[path.extname(p)]||'application/octet-stream','Cache-Control':'no-store'});res.end(buf)}
 catch{res.writeHead(404);res.end('Not found')}
});
const wait=(page,id,visible=true)=>page.locator('#'+id).waitFor({state:visible?'visible':'hidden',timeout:12000});
async function enterQuiet(page){await page.locator('.xi-fast').click();await wait(page,'gate',false)}
async function openAtlas(page,mobile=false){await page.locator(mobile?'#xiiiQuick':'#xiiiQuickTop').click();await wait(page,'xiiiHub');await page.locator('#xiiiSearch').fill('Marauder');await page.locator('#xiiiSearch').press('Enter');await wait(page,'xiiAtlas')}
async function tab(page,id){await page.locator('#xiiTab-'+id).click();await wait(page,'xiiPanel-'+id)}
async function spell(page,name){await page.locator('#xiiSpell').fill(name);await page.locator('#xiiCommand button[type=submit]').click()}
async function route(page,id){await tab(page,'map');await page.locator('#xiiList-'+id).click();await page.locator('#xiiTravel').click()}
async function screenshot(page,name){await page.screenshot({path:path.join(artifacts,name+'.png'),animations:'disabled'})}
async function fresh(browser,base,viewport,extra={}){
 const context=await browser.newContext({viewport,...extra});const page=await context.newPage(),errors=[];
 page.on('pageerror',e=>errors.push(String(e)));
 await page.route('https://api.lanyard.rest/**',r=>r.fulfill({status:200,contentType:'application/json',body:JSON.stringify({success:true,data:{discord_status:'offline',activities:[],listening_to_spotify:false}})}));
 // Real quote playback is a separate external service and is not assumed to be reachable in CI.
 await page.route('https://www.myinstants.com/**',r=>r.abort());
 await page.goto(base,{waitUntil:'domcontentloaded'});await wait(page,'enter');assert.equal(await page.locator('#xiiAtlas').count(),1,'XII module initializes');
 return {context,page,errors}
}
async function transitionStress(browser,base,viewport,touch=false){
 const {context,page,errors}=await fresh(browser,base,viewport,touch?{isMobile:true,hasTouch:true,deviceScaleFactor:1}:{});
 const warnings=[];page.on('console',m=>{if(m.type()==='warning'&&/Visual effect skipped|Entrance effects unavailable/.test(m.text()))warnings.push(m.text())});
 const replay=async()=>{await page.locator('#settingsButton').click();await wait(page,'settings');await page.locator('#replay').click();await wait(page,'gate');assert.equal(await page.locator('.xii-floo').count(),0)};
 const clean=async()=>{await wait(page,'gate',false);assert.equal(await page.evaluate(()=>!entryBusy&&!document.body.classList.contains('gate-active')&&!document.body.classList.contains('gate-reveal')&&!document.getElementById('layout').inert&&!document.getElementById('top').inert&&!document.getElementById('dock').inert&&!document.getElementById('gate').classList.contains('xii-floo-active')&&!document.getElementById('gate').classList.contains('xii-floo-fading')&&entryTimers.length===0),true,'Entrance state fully cleaned');assert.equal(await page.locator('.xii-floo').count(),0)};
 try{
  // Exercise the real UI, normal Floo completion, immediate skip, Escape, resize, and replay.
  await page.locator('#xiiFloo').click();await page.locator('.xii-floo').waitFor({state:'visible'});
  assert.equal(await page.locator('#gate .gateInner').isVisible(),false,'Legacy letter is hidden during Floo');
  await screenshot(page,touch?'floo-mobile-active':'floo-desktop-active');
  await clean();
  await replay();await page.locator('#xiiFloo').click();await page.locator('.xii-floo+button').click();await clean();
  await replay();await page.locator('#xiiFloo').click();await page.keyboard.press('Escape');await clean();
  await replay();await page.locator('#xiiFloo').click();await page.setViewportSize({width:viewport.width+17,height:viewport.height-17});await clean();await page.setViewportSize(viewport);
  await replay();await page.locator('#xiiFloo').click();await page.locator('#gate.xii-floo-fading').waitFor({state:'attached'});await clean();
  await replay();await enterQuiet(page);await clean();
  // Four actual style-chooser interactions.
  for(const world of ['moon','patina','ember','gold']){
   await page.locator('#houseButton').click();await wait(page,'styleChooser');await page.locator('#styleChooser .preset[data-world='+world+']').click();await page.waitForFunction(()=>worldBlend===null);
   assert.equal(await page.locator('body').getAttribute('data-world'),world);
   assert.equal(await page.evaluate(()=>JSON.stringify(displayPalette)===JSON.stringify(palettes[state.world])),true,'Settled palette equals selected theme');
  }
  // 48 rapid switches, all four palettes, no frozen full-screen snapshot or lost particle positions.
  const stress=await page.evaluate(async()=>{
   let checks=0;const worlds=['gold','moon','patina','ember'],pool=motes;
   for(let i=0;i<48;i++){
    const before=displayPalette.rgb.slice();state.world=worlds[i%4];apply();
    if(worldBlend?.snapshot)throw Error('Unexpected snapshot allocation');
    if(motes!==pool)throw Error('Particle population reinitialized during theme switch');
    if(displayPalette.rgb.some((v,j)=>Math.abs(v-before[j])>25))throw Error('Palette jumped on retarget');
    await new Promise(r=>setTimeout(r,19+(i%3)*7));checks++;
   }return checks
  });
  assert.equal(stress,48);await page.waitForFunction(()=>worldBlend===null);assert.equal(await page.evaluate(()=>JSON.stringify(displayPalette)===JSON.stringify(palettes[state.world])),true);
  await screenshot(page,touch?'transition-mobile-final':'transition-desktop-final');
  assert.deepEqual(errors,[]);assert.deepEqual(warnings,[]);
  console.log('PASS '+(touch?'touch':'desktop')+' transition stress: 48 rapid theme changes, 4 actual style selections, 6 entrance cycles and cleanup');
 }finally{await context.close()}
}
async function desktop(browser,base){
 const {context,page,errors}=await fresh(browser,base,{width:1440,height:900});
 try{
  await screenshot(page,'desktop-entrance');await enterQuiet(page);await screenshot(page,'desktop-profile');
  const density=await page.evaluate(()=>{const original=g.fillRect.bind(g),image=g.drawImage.bind(g),clear=g.clearRect.bind(g);let count=0;g.fillRect=(...a)=>{count++;return original(...a)};g.drawImage=(...a)=>{count++;return image(...a)};g.clearRect=(...a)=>clear(...a);const prev=adaptiveLevel;try{const results=[];for(const level of [0,1,2]){count=0;adaptiveLevel=level;paintField(1000,1);results.push(count)}return results}finally{adaptiveLevel=prev;g.fillRect=original;g.drawImage=image;g.clearRect=clear}});
  assert.equal(density[0],density[1],'Stable particle count at adaptive level 1');assert.equal(density[1],density[2],'Stable particle count at adaptive level 2');assert.ok(density[0]>300,'Desktop retains dense atmosphere');
  assert.ok(await page.evaluate(()=>document.getElementById('field').width*document.getElementById('field').height<=2005000),'Canvas pixel budget capped');
  assert.equal(await page.locator('#xiiMapTop').isVisible(),false);assert.equal(await page.locator('#xiOpen').isVisible(),false);assert.equal(await page.locator('#xiiiQuickTop').isVisible(),true);console.log('PASS stable particle density '+density.join('/')+' and consolidated shortcuts');

  assert.equal(await page.locator('.xii-world svg').count(),0,'Illustrated background scenes removed');
  assert.equal(await page.locator('.xi-arch').isVisible(),false,'Legacy arch art hidden');
  assert.equal(await page.locator('.chamberArchitect').isVisible(),false,'Legacy geometric overlay hidden');
  assert.equal(await page.locator('#avatar').count(),1);assert.equal(await page.locator('#portraitVoice').count(),1);
  assert.equal(await page.locator('.socials a').count(),4,'Social links preserved');
  await openAtlas(page);await screenshot(page,'desktop-atlas');await page.locator('#xiiList-wing').click();assert.match(await page.locator('#xiiRouteText').innerText(),/Room of Requirement/);
  await page.locator('#xiiTravel').click();await wait(page,'xiRoom');await page.locator('#xiClose').click();
  await openAtlas(page);await tab(page,'wand');await spell(page,'Aguamenti');assert.equal(await page.locator('#weather').inputValue(),'rain');
  await page.locator('#xiiUndo').click();assert.equal(await page.locator('#weather').inputValue(),'none');
  await spell(page,'Lumos');assert.equal(await page.locator('body').evaluate(e=>e.classList.contains('xii-lumos')),true);
  await spell(page,'Nox');assert.equal(await page.locator('body').evaluate(e=>e.classList.contains('xii-lumos')),false);
  await spell(page,'not a charm');assert.match(await page.locator('#xiiSpellStatus').innerText(),/Unknown/);
  await tab(page,'director');await page.locator('#xiiPrints button').nth(1).click();assert.equal(await page.locator('body').getAttribute('data-world'),'moon');
  await page.locator('#xiiExport').click();const print=await page.locator('#xiiCode').inputValue();assert.match(print,/#xii=/);
  await page.locator('#xiiPrints button').first().click();assert.equal(await page.locator('body').getAttribute('data-world'),'gold');
  await page.locator('#xiiCode').fill(print);await page.locator('#xiiImport').click();await wait(page,'xiiPreview');assert.equal(await page.locator('body').getAttribute('data-world'),'gold');
  await page.locator('#xiiApplyPrint').click();assert.equal(await page.locator('body').getAttribute('data-world'),'moon');
  await page.locator('#xiiCode').fill('bad!');await page.locator('#xiiImport').click();await wait(page,'xiiPreview',false);
  await screenshot(page,'desktop-director');await route(page,'director');await wait(page,'xiiPanel-director');
  await route(page,'sound');await wait(page,'xiiPanel-sound');await page.locator('#xiiAcoustics button').nth(1).click();
  await page.locator('#xiiSoundPlay').click();await page.waitForFunction(()=>!document.getElementById('audio').paused,null,{timeout:12000});
  assert.match(await page.locator('#xiiSoundStatus').innerText(),/9% wet mix/);
  await page.locator('#xiiSoundDry').click();assert.match(await page.locator('#xiiSoundStatus').innerText(),/0% wet mix/);
  await page.locator('#xiiSoundPlay').click();await route(page,'worlds');await wait(page,'styleChooser');await page.locator('[data-close=styleChooser]').click();
  await openAtlas(page);await wait(page,'xiiNode-restricted');await route(page,'restricted');await wait(page,'xiiPanel-director');assert.match(await page.locator('#xiiDirectorStatus').innerText(),/Restricted Print/);
  await page.locator('#xiiClose').click();await screenshot(page,'desktop-restricted');
  await page.locator('#portraitButton').click();await wait(page,'portraitDialog');await page.locator('[data-close=portraitDialog]').click();
  await page.locator('#settingsButton').click();await wait(page,'settings');await page.locator('#reset').click();await page.locator('[data-close=settings]').click();
  assert.equal(await page.evaluate(()=>JSON.parse(localStorage.getItem('wizard-xii-director-1')).acoustic),'dry');
  assert.ok(await page.evaluate(()=>JSON.parse(localStorage.getItem('wizard-xii-atlas-1')).length>=4));
  await page.reload({waitUntil:'domcontentloaded'});await enterQuiet(page);await openAtlas(page);await wait(page,'xiiNode-restricted');
  assert.deepEqual(errors,[],'No uncaught desktop errors');console.log('PASS desktop interactions, state, export/import, audio, discovery persistence');
 }finally{await context.close()}
}
async function silentHour(browser,base){
 const {context,page,errors}=await fresh(browser,base,{width:1366,height:768});
 try{
  assert.equal(await page.locator('#xiiiHub').count(),1,'XIII initialized');
  await page.locator('#enter').click();await page.locator('#gate.opening').waitFor({state:'visible'});assert.equal(await page.locator('.xiii-dissolve').count(),0,'Original entrance restored');await screenshot(page,'xiii-original-letter');await wait(page,'gate',false);
  await screenshot(page,'xiii-profile');assert.equal(await page.locator('.xii-world svg').count(),0);
  await page.locator('#xiiiQuickTop').click();await wait(page,'xiiiHub');await page.locator('#xiiiSearch').fill('Hermione');
  assert.equal(await page.locator('#xiiiIndex button').count(),1);
  await page.locator('#xiiiSearch').fill('no matching passage');assert.equal(await page.locator('#xiiiIndex button').count(),0);
  await page.locator('#xiiiSearch').fill('optics');await page.locator('#xiiiSearch').fill('optical');await page.locator('#xiiiSearch').press('Enter');await wait(page,'xiiiPanel-lens');
  await page.locator('[data-xiii-lens=quiet]').click();assert.equal(await page.locator('body').evaluate(e=>e.classList.contains('xiii-lens-flat')),true);
  await page.locator('#xiiiLensReset').click();assert.equal(await page.locator('body').evaluate(e=>e.classList.contains('xiii-lens-flat')),false);
  await screenshot(page,'xiii-optics');
  await page.locator('#xiiiTab-cut').click();await wait(page,'xiiiPanel-cut');
  await page.locator('#xiiiDefaultCut').click();assert.equal(await page.locator('#xiiiCues .xiii-cue').count(),4);
  await page.locator('#xiiiAddCue').click();assert.equal(await page.locator('#xiiiCues .xiii-cue').count(),5);
  await page.locator('#xiiiCutToggle').click();assert.equal(await page.locator('#xiiiCutToggle').getAttribute('aria-pressed'),'true');
  await page.locator('#xiiiCutPreview').click();await page.waitForFunction(()=>['fog','light','vignette','tint'].some(k=>Number(document.documentElement.style.getPropertyValue('--xiii-cue-'+k))>0),null,{timeout:8000});
  await screenshot(page,'xiii-cut');await page.locator('#xiiiCutToggle').click();assert.equal(await page.locator('#xiiiCutToggle').getAttribute('aria-pressed'),'false');
  await page.locator('#xiiiTab-spirit').click();await wait(page,'xiiiPanel-spirit');
  for(const name of ['otter','stag','hare']){await page.locator('#xiiiGuardian').selectOption(name);for(let i=0;i<4;i++)await page.locator('#xiiiPulse').click();assert.match(await page.locator('#xiiiSpiritStatus').innerText(),/conjured/)}
  await wait(page,'xiiiMemento');await screenshot(page,'xiii-patronus');await page.locator('#xiiiSilver').click();await wait(page,'xiiiHub',false);assert.equal(await page.locator('body').getAttribute('data-world'),'moon');
  await page.reload({waitUntil:'domcontentloaded'});await enterQuiet(page);await page.locator('#xiiiQuickTop').click();await page.locator('#xiiiTab-spirit').click();await wait(page,'xiiiMemento');
  assert.deepEqual(errors,[],'No uncaught XIII errors');console.log('PASS XIII original letter, index, optics, cue engine, guardian reward and persistence');
 }finally{await context.close()}
}
async function eternal(browser,base){
 const {context,page,errors}=await fresh(browser,base,{width:1280,height:800});
 try{
  assert.equal(await page.locator('#volume').inputValue(),'7.5');
  await enterQuiet(page);await page.locator('#xiiiQuickTop').click();await page.locator('#emIndex').click();await wait(page,'emArchive');
  const room=id=>page.locator('[data-room='+id+']').click();
  const press=name=>page.locator('.em-content').getByRole('button',{name,exact:true}).click();
  await room('wand');await page.locator('.em-select').selectOption('alohomora');
  for(const d of ['U','R','D'])await page.getByRole('button',{name:'Direction '+d,exact:true}).click();
  await press('Cast');assert.match(await page.locator('.em-status').innerText(),/Spell cast/);
  await room('potions');for(const n of ['Night fern','Phoenix ash','Silver dew'])await press(n);
  await page.getByRole('slider',{name:'Heat level'}).fill('1');await page.getByLabel('Stir direction').selectOption('right');await press('Brew');
  assert.match(await page.locator('.em-status').innerText(),/verdant draught/);await room('sanctum');await press('Inspect the inscription');
  await room('mirror');await page.getByLabel('Horizontal angle').fill('64');await page.getByLabel('Vertical angle').fill('36');await press('Inspect reflection');
  await room('runes');for(const n of ['Upward','Inward','Outward','Downward'])await press(n);await press('Confirm');
  await room('memory');for(const n of ['Invitation','Light','Reflection','Return'])await press(n);await press('Confirm');
  await room('time');for(const n of ['Dawn','Noon','Dusk','Midnight'])await press(n);await press('Confirm');
  await screenshot(page,'eternal-hour');await page.locator('#emClose').click();await wait(page,'emArchive',false);
  assert.deepEqual(errors,[]);console.log('PASS Eternal archive progression, spell controls, brewing and original volume');
 }finally{await context.close()}
}
async function mobile(browser,base,viewport,name,reduce=false){
 const {context,page,errors}=await fresh(browser,base,viewport,{isMobile:true,hasTouch:true,deviceScaleFactor:1,reducedMotion:reduce?'reduce':'no-preference'});
 try{
  await screenshot(page,name+'-entrance');await page.locator('#xiiFloo').click();await wait(page,'gate',false);await screenshot(page,name+'-profile');
  assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+2),true,'No document overflow');
  if(viewport.height<500){const card=await page.locator('#card').boundingBox(),dock=await page.locator('#dock').boundingBox();assert.ok(card&&dock&&card.y+card.height<=dock.y+2,'Short profile clears the fixed audio dock')}
  await page.locator('#xiiiQuick').click();await wait(page,'xiiiHub');await page.locator('#xiiiTab-spirit').click();await wait(page,'xiiiPanel-spirit');await page.locator('#xiiiPulse').click();await screenshot(page,name+'-xiii');await page.locator('#xiiiClose').click();await openAtlas(page,true);await screenshot(page,name+'-atlas');
  await tab(page,'wand');await spell(page,'Glacius');assert.equal(await page.locator('#weather').inputValue(),'snow');await page.locator('#xiiUndo').click();
  await tab(page,'director');await page.locator('#xiiPrints button').nth(2).click();assert.equal(await page.locator('body').getAttribute('data-world'),'patina');
  assert.equal(await page.locator('#xiiAtlas').evaluate(e=>e.scrollWidth<=e.clientWidth+2),true,'No modal overflow');
  const closeBox=await page.locator('#xiiClose').boundingBox();assert.ok(closeBox&&closeBox.y>=0&&closeBox.y+closeBox.height<=viewport.height,'Close button remains visible');await screenshot(page,name+'-director');
  await page.locator('#xiiClose').click();await page.locator('#xiiLamp').click();assert.equal(await page.locator('#xiiLamp').getAttribute('aria-pressed'),'true');
  assert.deepEqual(errors,[],'No uncaught mobile errors');console.log('PASS '+name+' Floo entrance, mobile navigation, responsive layout and reduced-motion behavior');
 }finally{await context.close()}
}
async function routeMigration(browser,base){
 const context=await browser.newContext();
 try {
  const page=await context.newPage();
  await page.route('https://api.lanyard.rest/**',r=>r.fulfill({status:200,contentType:'application/json',body:JSON.stringify({success:true,data:{discord_status:'offline',activities:[],listening_to_spotify:false}})}));
  await page.goto(base+'wizarding/?style=moon#migration',{waitUntil:'domcontentloaded'});
  await page.waitForURL(base+'?style=moon#migration');
  await wait(page,'enter');
  assert.equal(await page.locator('#xiiAtlas').count(),1,'Legacy wizarding URL loads the root application');
  for(const file of ['portrait.webp','soundtrack.mp3','castle-xii.css','castle-xii.js','silent-xiii.css','silent-xiii.js','eternal.css','eternal-archive.js','eternal-rules.js','wing-xi.js','anime/assets/marin.webp','anime/assets/floki-underwater.mp3','anime/assets/kawaii-kaiwai.mp3','football/','football/07/']){
   const response=await context.request.get(base+file);
   assert.equal(response.status(),200,'Migrated asset or page: '+file);
  }
  await page.goto(base+'anime/',{waitUntil:'domcontentloaded'});
  assert.equal(await page.title(),'xam ♡');
  assert.equal(await page.evaluate(()=>document.baseURI),base+'anime/');
  console.log('PASS root, anime, football, assets and legacy redirect');
 }finally{await context.close()}
}
(async()=>{
 await fs.mkdir(artifacts,{recursive:true});await new Promise(r=>server.listen(0,'127.0.0.1',r));const base='http://127.0.0.1:'+server.address().port+'/xam/';
 let browser;try{browser=await chromium.launch({headless:true,args:['--autoplay-policy=no-user-gesture-required']});await routeMigration(browser,base);await transitionStress(browser,base,{width:1366,height:768});await transitionStress(browser,base,{width:375,height:812},true);await desktop(browser,base);await silentHour(browser,base);await eternal(browser,base);await mobile(browser,base,{width:375,height:812},'mobile');await mobile(browser,base,{width:667,height:375},'landscape',true)}
 finally{if(browser)await browser.close();await new Promise(r=>server.close(r))}
})().catch(e=>{console.error(e);process.exitCode=1});
