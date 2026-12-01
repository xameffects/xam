/* Run from repo root: npm install --no-save playwright && npx playwright install chromium && node football/tests/immortal.cjs */
'use strict';
const assert=require('node:assert/strict'),http=require('node:http'),fs=require('node:fs/promises'),path=require('node:path');
const M=require('../07/immortal-model.js');
const root=path.resolve(__dirname,'../..'),out=path.join(root,'.immortal-test-output');
let tests=0;const check=(value,label)=>{assert.ok(value,label);tests++;console.log('PASS',label)};
function modelTests(){
 check(M.chapters.length===7,'seven career chapters');
 check(M.chapters.every(c=>c.source.startsWith('https://')),'career sources');
 check(M.questions.length===12&&M.questions.every(q=>q[2].length===4&&q[2][q[3]]&&q[5].startsWith('https://')),'quiz answer integrity');
 check(M.discoveries.length===28&&M.discoveries.length===new Set(M.discoveries.map(d=>d[0])).size,'28 unique discovery IDs');
 check(M.chapters.filter(c=>c.photo).length>=5,'career photographs');
 check(M.derived({photos:M.chapters.filter(c=>c.photo).map(c=>c.id)}).found.includes('contact-sheet'),'contact sheet progression');
 check(M.requirements.every(k=>M.discoveries.some(d=>d[0]===k)),'requirements exist');
 check(!M.ready({})&&M.ready({found:M.requirements}),'final lock gating');
 check(M.sanitize({best:99,quizBest:-1,found:['bad','prime','prime']}).best===5,'sanitization and bounds');
 check(M.derived({visited:M.chapters.map(x=>x.id)}).found.includes('journey'),'timeline progression');
 check(M.derived({trophies:M.trophies.map(x=>x.id)}).found.includes('allcups'),'trophy progression');
 check(M.derived({cameras:['tunnel','pitch','stands'],found:['lights']}).found.includes('stadium'),'stadium progression');
 check(!M.derived({cameras:['tunnel','pitch','stands']}).found.includes('stadium'),'stadium must illuminate');
 let seq=[];for(const digit of [7,2,0,0,8,7])seq=M.puzzleStep(seq,digit).sequence;
 check(seq.length===6&&M.puzzleStep([7,2],7).sequence[0]===7,'cipher and recovery');
 check(M.penalty({aim:90,power:75,lift:70,timing:50,keeper:0}).goal,'penalty corner goal');
 check(M.penalty({aim:0,curve:60,power:75}).x>M.penalty({aim:0,curve:0,power:75}).x,'curve changes trajectory');
 check(M.penalty({aim:0,power:65,lift:30,timing:50,keeper:0}).saved,'keeper save');
 check(M.penalty({power:0}).outside&&M.penalty({aim:100,lift:100,power:100,timing:100}).outside,'penalty misses');
 check(M.rhythmScore(.079,.08)&&!M.rhythmScore(.081,.08),'rhythm tolerance');
 for(let i=0;i<1000;i++){const p=M.penalty({aim:(i%201)-100,lift:i%101,power:(i*7)%101,timing:(i*11)%101,keeper:Math.sin(i),difficulty:'hard'});assert.ok(Number.isFinite(p.x)&&Number.isFinite(p.y)&&[p.goal,p.saved,p.outside].filter(Boolean).length===1)}
 check(true,'1000 simulated shots remain finite and mutually exclusive');
}
const mime={'.html':'text/html; charset=utf-8','.js':'application/javascript','.css':'text/css','.webp':'image/webp','.mp3':'audio/mpeg','.svg':'image/svg+xml'};
async function server(){const srv=http.createServer(async(req,res)=>{try{let u=decodeURIComponent(new URL(req.url,'http://localhost').pathname);if(u.startsWith('/xam/'))u=u.slice(4);let f=path.resolve(root,'.'+u);if(!f.startsWith(root+path.sep))throw Error('bad path');if((await fs.stat(f)).isDirectory())f=path.join(f,'index.html');const b=await fs.readFile(f);res.setHeader('content-type',mime[path.extname(f)]||'application/octet-stream');const range=req.headers.range;if(range&&path.extname(f)==='.mp3'){const m=/bytes=(\d+)-(\d*)/.exec(range);if(m){const start=Number(m[1]),end=m[2]?Math.min(Number(m[2]),b.length-1):b.length-1;if(start>end){res.writeHead(416);res.end();return}res.writeHead(206,{'Content-Range':'bytes '+start+'-'+end+'/'+b.length,'Accept-Ranges':'bytes','Content-Length':end-start+1});res.end(b.subarray(start,end+1));return}}res.end(b)}catch{res.writeHead(404);res.end('Not found')}});await new Promise(r=>srv.listen(0,'127.0.0.1',r));return srv}
async function run(){
 modelTests();
 const {chromium}=require('playwright'),srv=await server(),base='http://127.0.0.1:'+srv.address().port+'/xam/football/';
 const browser=await chromium.launch({headless:true});await fs.mkdir(out,{recursive:true});
 try{
 for(const [name,width,height,touch] of [['desktop',1440,900,false],['laptop',1280,720,false],['phone',390,844,true],['small',320,640,true],['tablet',820,1180,true],['landscape',844,390,true]]){
  const ctx=await browser.newContext({viewport:{width,height},isMobile:touch,hasTouch:touch,reducedMotion:'reduce'}),page=await ctx.newPage(),errors=[];
  page.on('pageerror',e=>errors.push(String(e)));
  // Offline-photo path: prevent unreliable remote downloads; local fallback remains available.
  await page.route('https://**/*',route=>route.abort());
  await page.goto(base,{waitUntil:'domcontentloaded'});await page.locator('#enterSilent').waitFor();await page.locator('#enterSilent').click();await page.locator('#intro').waitFor({state:'hidden'});await page.reload({waitUntil:'domcontentloaded'});await page.locator('#enterSilent').waitFor();check(await page.locator('#intro').isVisible(),name+' refresh restores entrance');await page.locator('#enterSilent').click();await page.locator('#intro').waitFor({state:'hidden'});await page.locator('#xName').waitFor();
  await page.waitForTimeout(300);
  check(await page.locator('#xName').getAttribute('href')==='07/',name+' archive route');
  const pref=await page.evaluate(()=>JSON.parse(localStorage.getItem('xam-ftb-prime-v5')||'{}'));
  check(pref.volume===4&&pref.underwater===true&&pref.world===2,name+' 4% underwater Blackout default');
  check(await page.locator('#worlds [data-world-choice]').evaluateAll(els=>els.map(e=>Number(e.dataset.worldChoice))).then(v=>v.join(',')==='2,0,1,3'),name+' Blackout then Prime order');
  await page.waitForFunction(()=>document.querySelector('#portraitStack [data-layer-state="current"] img')?.naturalWidth>0);check(await page.evaluate(()=>document.documentElement.dataset.world==='2'&&document.querySelector('#portraitStack [data-layer-state="current"] img').getAttribute('src')==='assets/immortal-blackout.webp'),name+' local Blackout image');
  check(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+2),name+' profile width');
  await page.screenshot({path:path.join(out,name+'-profile.png'),fullPage:true});
  await page.locator('#xName').click();await page.waitForURL('**/07/');
  await page.locator('#im-nav-legacy').waitFor();
  check(await page.locator('#immortal').isVisible(),name+' archive wing mounted');
  const click=async id=>page.locator('#im-'+id).click();
  const show=async id=>{await click('nav-'+id);check(await page.locator('#im-panel-'+id).isVisible(),name+' room '+id)};
  await show('legacy');for(let i=0;i<7;i++)await page.locator('#im-eras button').nth(i).click();
  check(await page.locator('#im-era-progress').innerText()==='7 / 7',name+' timeline complete');
  await page.locator('#im-eras button').nth(1).click();await click('era-inspect');check(await page.locator('#im-photo-dialog').evaluate(e=>e.open),name+' photo inspector');await page.locator('#im-photo-zoom').fill('2');await click('photo-grade');await click('photo-grid');check(await page.locator('#im-photo-stage').getAttribute('data-mono')==='true'&&await page.locator('#im-photo-stage').getAttribute('data-guide')==='true',name+' photo grade and guide');for(let i=1;i<M.chapters.filter(c=>c.photo).length;i++)await click('photo-next');if(name==='desktop')await page.screenshot({path:path.join(out,'photo-inspector.png')});await click('photo-reset');check(await page.locator('#im-photo-zoom').inputValue()==='1',name+' photo reset');await click('photo-close');
  await show('trophy');for(let i=0;i<5;i++)await page.locator('#im-trophies button').nth(i).click();
  check(await page.locator('#im-trophy-progress').innerText()==='5 / 5',name+' vault inspected');
  await show('stadium');for(let i=0;i<3;i++)await page.locator('#im-cameras button').nth(i).click();await click('lights-all');await click('blackout');await click('lights-all');await click('match-start');for(let i=0;i<5;i++)await click('match-next');check((await page.locator('#im-match-description').textContent()).includes('Matchday complete'),name+' matchday director');
  await show('chamber');for(const digit of [7,2,0,0,8,7])await page.locator('#im-keypad button').filter({hasText:new RegExp('^'+digit+'$')}).click();
  check(await page.locator('#im-lock').getAttribute('data-solved')==='true',name+' cipher solved');
  await show('rhythm');await click('rhythm-start');for(let i=0;i<7;i++){await page.locator('#im-rhythm-hit').click();if(i<6)await page.waitForTimeout(250)}
  check(await page.locator('#im-rhythm-hits').innerText()==='7',name+' accessible timing');
  await show('quiz');await click('quiz-hard');for(let i=0;i<7;i++){const q=await page.locator('#im-quiz-question').innerText();const a=M.questions.find(x=>x[1]===q);assert.ok(a,q);await page.locator('#im-quiz-answers button[data-choice="'+a[3]+'"]').click();await click('quiz-next')}
  check((await page.locator('#im-quiz-question').innerText()).includes('7 / 7'),name+' expert quiz');
  await show('penalty');for(let i=0;i<5;i++){await click('shot-assist');await click('shoot')}
  check(await page.locator('#im-shot-goals').innerText()==='5',name+' shootout result');await click('celebrate');check(await page.locator('#im-shot-celebration').isVisible(),name+' winning celebration');
  await show('records');await page.locator('#im-measures button').nth(1).click();await page.locator('#im-measures button').nth(2).click();
  await show('final');check(await page.locator('#im-final-play').isEnabled(),name+' finale unlocked');await click('final-play');await click('final-pause');check(await page.locator('#im-final-pause').textContent()==='Resume',name+' finale pause');await click('final-pause');await click('final-skip');check(await page.locator('#im-final-export').isVisible(),name+' finale reward');
  await page.screenshot({path:path.join(out,name+'-archive.png'),fullPage:true});
  check(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+2),name+' archive width');
  await page.reload({waitUntil:'domcontentloaded'});await page.locator('#im-nav-final').waitFor();await click('nav-final');check(await page.locator('#im-final-export').isVisible(),name+' persisted progress');
  const discoveries=await page.evaluate(()=>JSON.parse(localStorage.getItem('xam-immortal-v1')||'{}').found);check(['photographer','monochrome','framer','contact-sheet','reveal','matchday','celebration'].every(x=>discoveries.includes(x)),name+' photography and finale discoveries persisted');
  if(name==='desktop'||name==='phone'){await page.locator('#sound').click();await page.waitForFunction(()=>!document.getElementById('audio').paused&&document.getElementById('audio').currentTime>=9.15);check(true,name+' archive audio start near drop');await page.locator('#sound').click();await page.waitForFunction(()=>document.getElementById('audio').paused);check(true,name+' archive audio pause');await page.goto(base+'?return=07',{waitUntil:'domcontentloaded'});await page.locator('#controlOpen').click();const finish=page.locator('#immortalFinish');await finish.waitFor();await finish.click();check(await page.evaluate(()=>document.documentElement.dataset.immortalFinish==='true'),name+' earned profile material');await finish.click();check(await page.evaluate(()=>document.documentElement.dataset.immortalFinish==='false'),name+' material opt-out');await page.locator('#controlRoom [data-close]').click();await page.reload({waitUntil:'domcontentloaded'});await page.locator('#enterSilent').waitFor();check(await page.locator('#intro').isVisible(),name+' refresh after archive return restores entrance')}
  check(errors.length===0,name+' no page exceptions: '+errors.join('; '));await ctx.close();
 }
 // Normal-motion entrance and interruptions, separate from reduced-motion accessibility run.
 const ctx=await browser.newContext({viewport:{width:1440,height:900}}),p=await ctx.newPage(),err=[];p.on('pageerror',e=>err.push(String(e)));await p.route('https://**/*',r=>r.abort());await p.goto(base,{waitUntil:'domcontentloaded'});await p.locator('#enterSilent').waitFor();await p.screenshot({path:path.join(out,'entrance.png')});
 check(await p.locator('#immortalPrologue').count()===0,'stadium and portrait prologue removed');const start=Date.now();await p.locator('#enterSilent').click();await p.locator('#intro').waitFor({state:'hidden',timeout:4000});check(Date.now()-start<3500,'short FORGE entrance completes');await p.reload({waitUntil:'domcontentloaded'});await p.locator('#enterSilent').waitFor();check(await p.locator('#intro').isVisible(),'normal motion refresh restores entrance');await p.locator('#enterSilent').click();await p.locator('#intro').waitFor({state:'hidden',timeout:4000});check(await p.locator('#site').isVisible(),'normal motion entrance completion');check(await p.evaluate(()=>document.getElementById('audio').paused),'silent entry does not play audio');
 await p.locator('#play').click();await p.waitForFunction(()=>!document.getElementById('audio').paused&&document.getElementById('audio').currentTime>=9.15);check(true,'main soundtrack starts at drop');await p.locator('#mix').click();check(await p.locator('#mix').innerText()==='OR','audio original mix toggle');await p.locator('#mix').click();check(await p.locator('#mix').innerText()==='UW','underwater mix restored');await p.locator('#play').click();await p.waitForFunction(()=>document.getElementById('audio').paused);check(true,'soundtrack pauses');
 await p.locator('#settingsOpen').click();await p.locator('#replay').click();await p.locator('#enterSound').click();await p.locator('#skipStrike').waitFor({state:'visible'});await p.setViewportSize({width:1280,height:720});if(await p.locator('#skipStrike').isVisible())await p.locator('#skipStrike').click();await p.locator('#intro').waitFor({state:'hidden',timeout:12000});check(await p.evaluate(()=>!document.getElementById('site').inert),'resize/skip restores interaction');await p.waitForFunction(()=>!document.getElementById('audio').paused&&document.getElementById('audio').currentTime>=9.15);check(true,'sound entrance skip resumes at drop');await p.locator('#play').click();
 await p.evaluate(()=>{const buttons=[...document.querySelectorAll('#worlds [data-world-choice]')];for(let i=0;i<24;i++)buttons[i%4].click();buttons[0].click()});await p.waitForFunction(()=>document.documentElement.dataset.world==='2'&&!document.body.classList.contains('edition-changing'));check(await p.evaluate(()=>document.querySelectorAll('#portraitStack [data-layer-state="current"]').length===1),'rapid edition switching settles one current image');
 await p.locator('#posterExpand').click();await p.locator('#artImage').waitFor();await p.waitForFunction(()=>document.getElementById('artImage').naturalWidth>0);check(await p.locator('#artImage').getAttribute('src').then(v=>v.includes('immortal-blackout.webp')),'artwork uses actual bundled Blackout image');await p.locator('#artwork [data-close]').click();
 const intervals=await p.evaluate(()=>new Promise(resolve=>{let last=performance.now(),a=[];const frame=t=>{a.push(t-last);last=t;if(a.length<60)requestAnimationFrame(frame);else resolve(a.slice(1).sort((a,b)=>a-b))};requestAnimationFrame(frame)}));console.log('METRIC headless RAF median ms',intervals[Math.floor(intervals.length*.5)].toFixed(2),'p95',intervals[Math.floor(intervals.length*.95)].toFixed(2));
 await p.locator('#xName').click();await p.waitForURL('**/07/');await p.locator('#im-nav-legacy').waitFor();check(err.length===0,'normal motion no page exceptions: '+err.join('; '));await ctx.close();
 }finally{await browser.close();srv.close()}console.log('TOTAL',tests,'assertions');
}
run().catch(e=>{console.error(e);process.exitCode=1});
