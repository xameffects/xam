/* Generation XII — The Castle Between Frames. No dependencies, no new permanent animation loop. */
(()=>{
'use strict';
const q=id=>document.getElementById(id);
if(q('xiiAtlas')||!q('xiRoom')||!q('gate'))return;
const E=(t,c,txt)=>{const e=document.createElement(t);if(c)e.className=c;if(txt!==undefined)e.textContent=txt;return e};
const S=(t,a={})=>{const e=document.createElementNS('http://www.w3.org/2000/svg',t);for(const [k,v] of Object.entries(a))e.setAttribute(k,String(v));return e};
const cap=(n,a,b)=>Math.max(a,Math.min(b,n)), set=(id,v)=>{q(id).textContent=v}, canMove=()=>quality!=='off'&&!reduced.matches&&prefs.motion&&!document.hidden;
const configKey='wizard-xii-director-1',visitKey='wizard-xii-atlas-1';
const initial={lens:72,light:64,grade:'cinema',framing:'standard',motion:true,lamp:false,acoustic:'dry',mix:50,entry:'letter'};
const enums={grade:['cinema','silver','warm'],framing:['standard','wide','portrait'],acoustic:['dry','hall','lake','tower'],entry:['letter','floo']};
function cleanPrefs(raw){
 const out={...initial};if(!raw||typeof raw!=='object')return out;
 for(const k of Object.keys(initial)){const v=raw[k];if(typeof initial[k]==='boolean'&&typeof v==='boolean')out[k]=v;
 else if(typeof initial[k]==='number'&&typeof v==='number'&&Number.isFinite(v))out[k]=cap(v,0,100);
 else if(enums[k]?.includes(v))out[k]=v}return out
}
function get(key,fallback){try{return JSON.parse(localStorage.getItem(key)||'null')??fallback}catch{return fallback}}
function put(key,value){try{localStorage.setItem(key,JSON.stringify(value))}catch{}}
let prefs=cleanPrefs(get(configKey,initial)),visited=new Set(),pending=null,history=[],logs=[],current='profile',destination='wing',activeTab='map',origin=null,entryOverlay=null,entrySkip=null;
const places=[
 {id:'profile',name:'The Archive',x:350,y:180,mark:'A',desc:'Return to the central social profile.'},
 {id:'wing',name:'Room of Requirement',x:151,y:103,mark:'R',desc:'Charms, astronomy, owl post and Time-Turner memories.'},
 {id:'portrait',name:'Portrait Gallery',x:120,y:255,mark:'P',desc:'Hermione’s enchanted portrait and movie quote.'},
 {id:'worlds',name:'Floo Network',x:347,y:65,mark:'F',desc:'Change the world and travel through the castle.'},
 {id:'pensieve',name:'The Pensieve',x:580,y:101,mark:'V',desc:'Enter the soundtrack visualizer and saved memory.'},
 {id:'director',name:'Director’s Tower',x:578,y:260,mark:'D',desc:'Compose a cinematic scene and share its visual settings.'},
 {id:'sound',name:'Echo Chamber',x:348,y:313,mark:'E',desc:'Explore spatial soundtrack acoustics.'},
 {id:'settings',name:'Enchantment Lab',x:660,y:181,mark:'S',desc:'The original advanced settings and local media.'},
 {id:'restricted',name:'Restricted Section',x:44,y:172,mark:'X',desc:'A secret film print discovered by exploring the castle.',hidden:true}
];
const edges=[['profile','worlds'],['profile','wing'],['profile','portrait'],['profile','pensieve'],['profile','sound'],['profile','director'],['worlds','wing'],['worlds','pensieve'],['portrait','wing'],['portrait','sound'],['sound','director'],['pensieve','settings'],['settings','director'],['wing','restricted'],['portrait','restricted']];
const allIds=places.map(p=>p.id),restoreVisit=get(visitKey,[]);if(Array.isArray(restoreVisit))visited=new Set(restoreVisit.filter(x=>allIds.includes(x)&&x!=='profile'));
const unlocked=()=>[...visited].filter(x=>x!=='restricted').length>=4;
const available=()=>places.filter(p=>!p.hidden||unlocked());
const point=id=>places.find(p=>p.id===id);
function shortest(from,to,ids){
 if(!ids.includes(from)||!ids.includes(to))return [];
 const dist=new Map(ids.map(id=>[id,Infinity])),prev=new Map(),remaining=new Set(ids);dist.set(from,0);
 while(remaining.size){let u=null,best=Infinity;for(const id of remaining){if(dist.get(id)<best){best=dist.get(id);u=id}}if(u===null)break;if(u===to)break;remaining.delete(u);
  for(const [a,b] of edges){const v=a===u?b:b===u?a:null;if(!v||!remaining.has(v))continue;const p=point(u),z=point(v),weight=Math.hypot(p.x-z.x,p.y-z.y),alt=best+weight;if(alt<dist.get(v)){dist.set(v,alt);prev.set(v,u)}}}
 if(!Number.isFinite(dist.get(to)))return [];const route=[to];while(route[0]!==from){const p=prev.get(route[0]);if(!p)return [];route.unshift(p)}return route
}
function shape(parent,tag,attrs){const n=S(tag,attrs);parent.append(n);return n}
function gradient(parent,id,stops,radial=false){const d=S(radial?'radialGradient':'linearGradient',{id,...(radial?{cx:'.5',cy:'.32',r:'.78'}:{x1:'0',x2:'0',y1:'0',y2:'1'})});for(const [offset,color,opacity] of stops)shape(d,'stop',{offset,'stop-color':color,'stop-opacity':opacity??1});parent.append(d)}
function archPath(x,y,w,h){return 'M'+(x-w/2)+' '+(y+h)+'V'+(y+h*.31)+'Q'+(x-w/2)+' '+(y+h*.13)+' '+x+' '+y+'Q'+(x+w/2)+' '+(y+h*.13)+' '+(x+w/2)+' '+(y+h*.31)+'V'+(y+h)+'Z'}
function buildWorld(id,i){
 const palettes=[['#141c20','#71604a','#d7bd85','#9a7951'],['#111c2c','#354e70','#c1d9f3','#5f86a6'],['#0b2424','#2e6960','#a0e1ce','#579886'],['#271719','#653632','#efae84','#9d503d']];
 const [dark,mid,light,trim]=palettes[i],s=S('svg',{viewBox:'0 0 1440 900',preserveAspectRatio:'xMidYMid slice','data-scene':id,'aria-hidden':'true'}),d=S('defs'),prefix='xii'+id;
 gradient(d,prefix+'Sky',[[0,mid,.85],[.55,dark,.75],[1,'#04080e',.98]],true);
 gradient(d,prefix+'Floor',[[0,dark,.18],[1,'#03060a',1]]);
 gradient(d,prefix+'Window',[[0,light,.55],[1,mid,.12]]);
 s.append(d);shape(s,'rect',{width:1440,height:900,fill:'url(#'+prefix+'Sky)'});
 const far=S('g',{opacity:.8});
 // Each chamber has its own architecture, rather than a palette swap.
 if(i===0){
  for(let j=0;j<7;j++){const x=120+j*200;shape(far,'path',{d:archPath(x,90,116,430),fill:'url(#'+prefix+'Window)',stroke:trim,'stroke-width':4});shape(far,'path',{d:archPath(x,105,86,400),fill:'none',stroke:light,'stroke-opacity':.38,'stroke-width':1.4});shape(far,'path',{d:'M'+x+' 126V520M'+(x-42)+' 280H'+(x+42),stroke:light,'stroke-opacity':.36,'stroke-width':1.7});for(let k=0;k<4;k++)shape(far,'path',{d:'M'+x+' '+(188+k*64)+'l-31 31 31 31 31-31Z',fill:'none',stroke:light,'stroke-opacity':.23,'stroke-width':1})}
  for(let j=0;j<9;j++){const x=150+j*145,y=550+(j%3)*28;shape(far,'path',{d:'M'+(x-17)+' '+(y+12)+'H'+(x+17)+'M'+x+' '+y+'v32',stroke:trim,'stroke-width':3});shape(far,'ellipse',{cx:x,cy:y-7,rx:4,ry:9,fill:light,opacity:.8})}
 }else if(i===1){
  shape(far,'circle',{cx:1100,cy:155,r:66,fill:light,opacity:.8});
  for(let k=0;k<6;k++){let d='M0 640';for(let j=0;j<13;j++)d+=' L'+(j*120)+' '+(420+k*33+(j*97+k*67)%124);d+=' L1440 900H0Z';shape(far,'path',{d,fill:k%2?'#101b2c':dark,opacity:.55+k*.07})}
  for(let j=0;j<9;j++){const x=80+j*158,y=250+(j*67)%180;shape(far,'path',{d:'M'+(x-28)+' 690V'+y+'L'+x+' '+(y-80)+'L'+(x+28)+' '+y+'V690Z',fill:'#0a101d',stroke:trim,'stroke-opacity':.45,'stroke-width':1.5});shape(far,'path',{d:archPath(x,y+30,17,75),fill:light,opacity:.25})}
 }else if(i===2){
  for(let j=0;j<5;j++){const x=100+j*310;shape(far,'path',{d:archPath(x,65,215,550),fill:dark,stroke:trim,'stroke-width':6});shape(far,'path',{d:archPath(x,88,174,510),fill:'url(#'+prefix+'Window)',stroke:light,'stroke-opacity':.29,'stroke-width':2});for(let k=0;k<5;k++)shape(far,'path',{d:'M'+(x-81)+' '+(175+k*72)+'Q'+(x-40)+' '+(150+k*72)+' '+x+' '+(175+k*72)+'T'+(x+81)+' '+(175+k*72),fill:'none',stroke:light,'stroke-width':1.5,'stroke-opacity':.24})}
  shape(far,'path',{d:'M730 100Q850 150 760 240T690 400Q820 520 720 680',fill:'none',stroke:light,'stroke-width':8,'stroke-opacity':.15,'stroke-linecap':'round'});
 }else{
  for(let j=0;j<9;j++){const x=70+j*163,y=180+(j%2)*45;shape(far,'path',{d:archPath(x,y,105,480),fill:'#120c10',stroke:trim,'stroke-width':3});shape(far,'path',{d:'M'+(x-43)+' '+(y+110)+'H'+(x+43)+'M'+x+' '+(y+28)+'V'+(y+430),stroke:trim,'stroke-width':1.2,'stroke-opacity':.65});shape(far,'path',{d:'M'+x+' '+(y+135)+'v48m-10 0h20',stroke:light,'stroke-width':1.6});shape(far,'ellipse',{cx:x,cy:y+130,rx:6,ry:13,fill:light,opacity:.67})}
 }
 s.append(far);
 const floor=S('g',{});shape(floor,'path',{d:'M0 640H1440V900H0Z',fill:'url(#'+prefix+'Floor)'});
 for(let j=0;j<21;j++)shape(floor,'path',{d:'M720 587L'+(-1000+j*172)+' 900',stroke:trim,'stroke-opacity':.18,'stroke-width':1.3});for(let j=0;j<10;j++){const y=650+Math.pow(j/9,1.8)*250;shape(floor,'path',{d:'M0 '+y+'H1440',stroke:trim,'stroke-opacity':.15,'stroke-width':1})}s.append(floor);
 const near=S('g',{});for(const x of [25,1415])for(let k=0;k<3;k++)shape(near,'path',{d:archPath(x, -110+k*25,390-k*55,1110),fill:k===0?dark:'none',stroke:trim,'stroke-width':k===0?13:2,'stroke-opacity':.38,opacity:.86-k*.17});
 for(const x of [195,1245]){shape(near,'path',{d:'M'+(x-20)+' 900V210L'+(x-30)+' 190H'+(x+30)+'L'+(x+20)+' 210V900Z',fill:dark,stroke:trim,'stroke-width':2,'stroke-opacity':.35});for(let k=0;k<7;k++)shape(near,'path',{d:'M'+(x-20)+' '+(290+k*85)+'H'+(x+20),stroke:trim,'stroke-opacity':.2})}s.append(near);
 return s
}
const worldLayer=E('div','xii-world');worldLayer.setAttribute('aria-hidden','true');['gold','moon','patina','ember'].forEach((id,i)=>worldLayer.append(buildWorld(id,i)));
const scene=document.querySelector('.scene'),gradeLayer=E('div','xii-grade');gradeLayer.setAttribute('aria-hidden','true');const shade=scene.querySelector('.shade');if(shade)shade.before(worldLayer,gradeLayer);else scene.append(worldLayer,gradeLayer);
const title=E('div','xii-title','The Castle Between Frames');title.setAttribute('aria-hidden','true');q('stage').prepend(title);
const edition=document.querySelector('.xi-edition');if(edition)edition.textContent='XII / BETWEEN FRAMES';
function smallIcon(type){const s=S('svg',{viewBox:'0 0 24 24','aria-hidden':'true'}),d=type==='lamp'?'M9 21h6m-5-3h4m-2-2c-6-4-5-8 0-13 5 5 6 9 0 13Zm0-7v4':type==='floo'?'M3 21V10Q3 4 12 2Q21 4 21 10V21H3ZM12 8c-5 5-4 9 0 11 4-2 5-6 0-11Z':'M3 5l6-3 6 3 6-3v17l-6 3-6-3-6 3V5Zm6-3v17m6-14v17M6 9l2 1m8 3 3-2';shape(s,'path',{d,fill:'none',stroke:'currentColor','stroke-width':1.35,'stroke-linecap':'round','stroke-linejoin':'round'});return s}
const lamp=E('button','xii-lamp');lamp.id='xiiLamp';lamp.type='button';lamp.title='Lumos / Nox';lamp.setAttribute('aria-label','Toggle Lumos illumination');lamp.append(smallIcon('lamp'));const ct=q('card').querySelector('.cardTop'),seal=q('archiveSeal');const rail=E('span','xii-rail');seal.before(rail);rail.append(seal,lamp);
const mapTop=E('button','iconButton');mapTop.id='xiiMapTop';mapTop.type='button';mapTop.title='Marauder’s Atlas';mapTop.setAttribute('aria-label','Open Marauder’s Atlas');mapTop.setAttribute('aria-haspopup','dialog');mapTop.append(smallIcon('map'),E('i','xii-map-dot'));q('settingsButton').before(mapTop);
const mapSmall=E('button','xii-map-trigger');mapSmall.id='xiiMapSmall';mapSmall.type='button';mapSmall.setAttribute('aria-label','Open Marauder’s Atlas');mapSmall.append(smallIcon('map'),E('span','','atlas'));q('share').before(mapSmall);
const extra=E('button','action','Marauder’s Atlas ↗');extra.id='xiiSettingsLink';extra.type='button';q('reset').before(extra);
const dialog=E('dialog');dialog.id='xiiAtlas';dialog.setAttribute('aria-labelledby','xiiTitle');
const tabs=[['map','The Atlas'],['wand','Wand console'],['sound','Echo chamber'],['director','Director’s table']];
dialog.innerHTML='<header class="xii-head"><div><span class="xii-kicker">Generation XII · The Castle Between Frames</span><h2 id="xiiTitle">Marauder’s Atlas.</h2><p>A castle of moving passages, echoes and hidden frames.</p></div><button class="xii-close" id="xiiClose" aria-label="Close atlas">×</button></header><nav class="xii-tabs" role="tablist" aria-label="Atlas sections">'+tabs.map(([id,n],i)=>'<button class="xii-tab" role="tab" id="xiiTab-'+id+'" aria-controls="xiiPanel-'+id+'" aria-selected="'+(i===0)+'" tabindex="'+(i===0?0:-1)+'" data-xii-tab="'+id+'">'+n+'</button>').join('')+'</nav><div class="xii-body">'+
'<section class="xii-panel" id="xiiPanel-map" role="tabpanel" aria-labelledby="xiiTab-map"><h3>The moving passages</h3><p>Select a chamber. The atlas calculates a route from your current location. Visit four distinct chambers to reveal a hidden passage.</p><div id="xiiMap" class="xii-map"><svg id="xiiMapSvg" viewBox="0 0 700 370" preserveAspectRatio="none" aria-hidden="true"></svg></div><div class="xii-map-details"><div><strong id="xiiDestination"></strong><p id="xiiRouteText"></p></div><button class="xii-btn xii-primary" id="xiiTravel">Enter chamber ↗</button></div><div id="xiiDestinations" class="xii-destinations" aria-label="Chamber destinations"></div><p class="xii-status" id="xiiMapStatus" role="status"></p><div class="xii-secret" id="xiiSecret" hidden><strong>A passage has appeared.</strong><p>Seek the Restricted Section at the western end of the map.</p></div></section>'+
'<section class="xii-panel" id="xiiPanel-wand" role="tabpanel" aria-labelledby="xiiTab-wand" hidden><h3>Words become magic.</h3><p>Cast an incantation to change the live archive. Every visual spell can be undone; nothing affects your files or social links.</p><form id="xiiCommand" class="xii-command"><input id="xiiSpell" class="xii-input" maxlength="60" autocomplete="off" spellcheck="false" aria-label="Incantation" placeholder="Lumos"><button class="xii-btn xii-primary" type="submit">Cast</button></form><div class="xii-cards" id="xiiSpells"></div><div class="xii-row"><button class="xii-btn" id="xiiUndo">Reparo · undo last look</button><button class="xii-btn" id="xiiClearLog">Clear journal</button></div><p class="xii-status" id="xiiSpellStatus" role="status"></p><div class="xii-log" id="xiiJournal" aria-label="Spell journal"></div></section>'+
'<section class="xii-panel" id="xiiPanel-sound" role="tabpanel" aria-labelledby="xiiTab-sound" hidden><h3>The Echo Chamber</h3><p>Change the acoustics of your existing soundtrack. Short, filtered stereo-free reflections are mixed at bounded levels; the original volume, underwater mode and portrait ducking still work.</p><div class="xii-cards" id="xiiAcoustics"></div><div class="xii-setting"><label for="xiiMix">Reflection presence <output id="xiiMixValue"></output></label><input id="xiiMix" type="range" min="0" max="100"></div><svg id="xiiImpulse" class="xii-impulse" viewBox="0 0 600 95" preserveAspectRatio="none" aria-label="Illustrative reflection timing"></svg><div class="xii-row"><button id="xiiSoundPlay" class="xii-btn">Play / pause soundtrack</button><button id="xiiSoundDry" class="xii-btn">Original acoustics</button></div><p class="xii-status" id="xiiSoundStatus" role="status"></p></section>'+
'<section class="xii-panel" id="xiiPanel-director" role="tabpanel" aria-labelledby="xiiTab-director" hidden><h3>Compose the frame.</h3><p>Direct the castle lighting, background depth and composition. Film prints combine the existing visual engine with XII’s new cinematic layers.</p><div class="xii-cards" id="xiiPrints"></div><div class="xii-settings"><div class="xii-setting"><label for="xiiLens">Scenery depth <output id="xiiLensValue"></output></label><input type="range" id="xiiLens" min="0" max="100"></div><div class="xii-setting"><label for="xiiLight">Light level <output id="xiiLightValue"></output></label><input type="range" id="xiiLight" min="0" max="100"></div><div class="xii-setting"><label for="xiiGrade">Film grade</label><select class="xii-select" id="xiiGrade"><option value="cinema">Cinematic</option><option value="silver">Silver print</option><option value="warm">Candlelight</option></select></div><div class="xii-setting"><label for="xiiFraming">Composition</label><select class="xii-select" id="xiiFraming"><option value="standard">Original</option><option value="wide">Wide frame</option><option value="portrait">Portrait focus</option></select></div><div class="xii-setting"><label for="xiiEntry">Preferred entrance</label><select class="xii-select" id="xiiEntry"><option value="letter">Hogwarts letter</option><option value="floo">Floo passage</option></select></div><div class="xii-setting"><label for="xiiMotion">Additional camera motion</label><input type="checkbox" id="xiiMotion"></div></div><p class="xii-kicker" style="margin-top:19px">Share a film print</p><p>Only appearance settings are included. No profile name, local files, audio settings or discovery history.</p><textarea id="xiiCode" class="xii-export" aria-label="Shareable film print link or code" placeholder="Generate a link or paste someone’s print here"></textarea><div class="xii-row" style="margin-top:8px"><button class="xii-btn" id="xiiExport">Create share link</button><button class="xii-btn" id="xiiCopy">Copy link</button><button class="xii-btn" id="xiiImport">Preview imported print</button></div><div class="xii-import-preview" id="xiiPreview" hidden><p id="xiiPreviewText"></p><div class="xii-row"><button class="xii-btn xii-primary" id="xiiApplyPrint">Apply print</button><button class="xii-btn" id="xiiCancelPrint">Cancel</button></div></div><p class="xii-status" id="xiiDirectorStatus" role="status"></p></section></div><footer class="xii-footer"><span>THE CASTLE BETWEEN FRAMES · XII</span><span id="xiiExplored" aria-live="polite"></span></footer>';
body.append(dialog);
const lookKeys=['world','intensity','depth','glow','transparency','weather','tilt','reactive','livingAtmosphere','magneticGlass'];
const prefKeys=['lens','light','grade','framing','motion','lamp'];
function capture(){return {s:Object.fromEntries(lookKeys.map(k=>[k,state[k]])),p:Object.fromEntries(prefKeys.map(k=>[k,prefs[k]]))}}
function restoreLook(v){state=sanitize({...state,...v.s});prefs=cleanPrefs({...prefs,...v.p});apply();applyPrefs();put(configKey,prefs)}
function remember(){history.push(capture());if(history.length>12)history.shift();q('xiiUndo').disabled=!history.length}
function undo(){if(!history.length)return false;restoreLook(history.pop());q('xiiUndo').disabled=!history.length;return true}
function commitLook(s={},p={}){remember();restoreLook({s,p})}
function applyPrefs(){
 body.dataset.xiiGrade=prefs.grade;body.classList.toggle('xii-lumos',prefs.lamp);body.classList.toggle('xii-wide',prefs.framing==='wide');body.classList.toggle('xii-portrait',prefs.framing==='portrait');body.classList.toggle('xii-still',!prefs.motion||reduced.matches);
 root.style.setProperty('--xii-lens',String(prefs.lens/100));root.style.setProperty('--xii-light',String(.5+prefs.light/100*.75));root.style.setProperty('--xii-grade',prefs.grade==='silver'?'.88':prefs.grade==='cinema'?'.45':'.18');root.style.setProperty('--xii-warm',prefs.grade==='warm'?'1':'0');root.style.setProperty('--xii-framing',prefs.framing==='portrait'?'1.8':prefs.framing==='wide'?'.05':'1');
 lamp.setAttribute('aria-pressed',String(prefs.lamp));lamp.title=prefs.lamp?'Nox · extinguish':'Lumos · illuminate';
 for(const [k,id] of [['lens','xiiLens'],['light','xiiLight'],['grade','xiiGrade'],['framing','xiiFraming'],['entry','xiiEntry'],['mix','xiiMix']]){if(document.activeElement!==q(id))q(id).value=prefs[k]}
 q('xiiMotion').checked=prefs.motion;set('xiiLensValue',Math.round(prefs.lens)+'%');set('xiiLightValue',Math.round(prefs.light)+'%');set('xiiMixValue',Math.round(prefs.mix)+'%');
 if(!canMove()){root.style.setProperty('--xii-px','0px');root.style.setProperty('--xii-py','0px')}
 syncAcoustic();drawImpulse()
}
let pointerFrame=0,pointerX=0,pointerY=0;
function resetCamera(){pointerX=pointerY=0;if(pointerFrame){cancelAnimationFrame(pointerFrame);pointerFrame=0}root.style.setProperty('--xii-px','0px');root.style.setProperty('--xii-py','0px')}
document.addEventListener('pointermove',e=>{if(e.pointerType!=='mouse'||!canMove()||quality!=='full'||coarse.matches||!q('gate').hidden||mirrorActive||document.querySelector('dialog[open]'))return;pointerX=(e.clientX/Math.max(1,innerWidth)-.5)*-17;pointerY=(e.clientY/Math.max(1,innerHeight)-.5)*-11;if(!pointerFrame)pointerFrame=requestAnimationFrame(()=>{pointerFrame=0;root.style.setProperty('--xii-px',pointerX.toFixed(2)+'px');root.style.setProperty('--xii-py',pointerY.toFixed(2)+'px')})},{passive:true});
document.addEventListener('pointerleave',resetCamera);addEventListener('blur',resetCamera);document.addEventListener('visibilitychange',()=>{if(document.hidden)resetCamera()});
reduced.addEventListener?.('change',()=>{applyPrefs();resetCamera()});
function flash(){if(!canMove())return;const x=E('div','xii-flash');x.setAttribute('aria-hidden','true');body.append(x);setTimeout(()=>x.remove(),750)}
lamp.onclick=()=>{commitLook({}, {lamp:!prefs.lamp});flash();notify(prefs.lamp?'Lumos.':'Nox.')};
const mapSvg=q('xiiMapSvg'),map=q('xiiMap');
function mapDraw(){
 const visible=available(),ids=visible.map(p=>p.id);if(!ids.includes(destination))destination='profile';if(!ids.includes(current))current='profile';const route=shortest(current,destination,ids);
 mapSvg.replaceChildren();for(let i=0;i<80;i++)shape(mapSvg,'circle',{cx:(i*97+21)%700,cy:(i*71+13)%370,r:i%7===0?1.1:.55,fill:'#b9ad89',opacity:.12+(i%5)*.05});
 for(let j=0;j<3;j++)shape(mapSvg,'rect',{x:7+j*7,y:7+j*7,width:686-j*14,height:356-j*14,rx:7,fill:'none',stroke:'#c1ac7a','stroke-opacity':.12,'stroke-width':.8});
 for(const p of visible){shape(mapSvg,'circle',{cx:p.x,cy:p.y,r:34,fill:'none',stroke:'#c1ac7a','stroke-opacity':.19,'stroke-dasharray':'2 4'});shape(mapSvg,'circle',{cx:p.x,cy:p.y,r:40,fill:'none',stroke:'#c1ac7a','stroke-opacity':.09})}
 for(const [a,b] of edges){if(!ids.includes(a)||!ids.includes(b))continue;const p=point(a),r=point(b);shape(mapSvg,'path',{d:'M'+p.x+' '+p.y+'L'+r.x+' '+r.y,stroke:'#b6a47f','stroke-width':.9,'stroke-opacity':.29,fill:'none','stroke-dasharray':'3 5','vector-effect':'non-scaling-stroke'})}
 if(route.length>1){const d=route.map((id,i)=>{const p=point(id);return (i?'L':'M')+p.x+' '+p.y}).join(' ');shape(mapSvg,'path',{d,stroke:'#e2bc73','stroke-width':7,'stroke-opacity':.10,fill:'none','stroke-linecap':'round','vector-effect':'non-scaling-stroke'});shape(mapSvg,'path',{d,class:'xii-route',pathLength:1,'vector-effect':'non-scaling-stroke'});if(canMove()&&quality==='full'){const dot=shape(mapSvg,'circle',{r:3.2,fill:'#fff2cf'});shape(dot,'animateMotion',{path:d,dur:'.7s',fill:'freeze'})}}
 const update=(b,p)=>{b.setAttribute('aria-pressed',String(p.id===destination));b.dataset.current=String(p.id===current);b.dataset.visited=String(visited.has(p.id))};
 // Keep existing nodes and keyboard focus while route selection changes.
 for(const p of places){let b=q('xiiNode-'+p.id),list=q('xiiList-'+p.id);const show=ids.includes(p.id);if(!b){b=E('button','xii-node');b.type='button';b.id='xiiNode-'+p.id;b.style.left=p.x/700*100+'%';b.style.top=p.y/370*100+'%';b.textContent=p.mark;b.append(E('span','',p.name));b.setAttribute('aria-label',p.name);b.onclick=()=>selectDestination(p.id);map.append(b);list=E('button','xii-btn',p.name);list.id='xiiList-'+p.id;list.type='button';list.onclick=()=>selectDestination(p.id);q('xiiDestinations').append(list)}b.hidden=list.hidden=!show;update(b,p);update(list,p)}
 const p=point(destination);set('xiiDestination',p.name);set('xiiRouteText',route.map(x=>point(x).name).join(' → '));set('xiiMapStatus',p.desc);q('xiiSecret').hidden=!unlocked()||visited.has('restricted');set('xiiExplored',[...visited].filter(x=>x!=='restricted').length+' / 7 chambers visited');q('xiiTravel').disabled=!route.length;printCards()
}
function selectDestination(id){if(!available().some(p=>p.id===id))return;destination=id;mapDraw()}
function navigate(id){
 if(!available().some(p=>p.id===id))return;current=id;if(id!=='profile'){visited.add(id);put(visitKey,[...visited])}set('xiiExplored',[...visited].filter(x=>x!=='restricted').length+' / 7 chambers visited');
 if(id==='director'||id==='sound'){tab(id);return}
 if(id==='restricted'){tab('director');applyPrint('restricted');set('xiiDirectorStatus','The Restricted Print is yours. A hidden chamber has been recorded.');return}
 if(dialog.open)dialog.close();
 if(id==='profile'){if(immersive)setImmersion(false);return}
 if(id==='wing'){if(immersive)setImmersion(false);q('xiOpen').click()}
 if(id==='portrait'){if(immersive)setImmersion(false);q('portraitButton').click()}
 if(id==='worlds')showDialog('styleChooser');
 if(id==='settings')showDialog('settings');
 if(id==='pensieve'&&!immersive)setImmersion(true)
}
q('xiiTravel').onclick=()=>navigate(destination);
function tab(id,focus=false){
 if(!tabs.some(t=>t[0]===id))return;const changed=activeTab!==id;activeTab=id;if(changed)dialog.querySelector('.xii-body').scrollTop=0;for(const [k] of tabs){const on=k===id,b=q('xiiTab-'+k);b.setAttribute('aria-selected',String(on));b.tabIndex=on?0:-1;q('xiiPanel-'+k).hidden=!on;if(on&&focus){b.focus();b.scrollIntoView?.({block:'nearest',inline:'nearest'})}}if(id==='map')mapDraw();if(id==='sound'){syncAcoustic();drawImpulse()}if(id==='director'){applyPrefs();printCards()}
}
const tabbar=dialog.querySelector('.xii-tabs');tabbar.onclick=e=>{const b=e.target.closest('[data-xii-tab]');if(b)tab(b.dataset.xiiTab)};tabbar.onkeydown=e=>{const i=tabs.findIndex(t=>q('xiiTab-'+t[0])===document.activeElement);if(i<0||!['ArrowLeft','ArrowRight','Home','End'].includes(e.key))return;e.preventDefault();const n=e.key==='Home'?0:e.key==='End'?tabs.length-1:(i+(e.key==='ArrowRight'?1:-1)+tabs.length)%tabs.length;tab(tabs[n][0],true)};
function openAtlas(id='map'){
 if(!q('gate').hidden||mirrorActive||dialog.open||document.querySelector('dialog[open]'))return;origin=document.activeElement;resetCamera();tab(id);showDialog('xiiAtlas');q('xiiClose').focus();mapTop.querySelector('.xii-map-dot').hidden=true
}
mapTop.onclick=mapSmall.onclick=()=>openAtlas('map');extra.onclick=()=>{q('settings').close();mapSmall.focus({preventScroll:true});openAtlas('map')};
q('xiiClose').onclick=()=>dialog.close();dialog.addEventListener('close',()=>{if(!document.querySelector('dialog[open]')&&origin?.isConnected&&!origin.closest('[hidden]'))origin.focus({preventScroll:true})});
dialog.addEventListener('click',e=>{if(e.target!==dialog)return;const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close()});
const spells=[
 ['Lumos','Illuminate the profile and castle.','lumos'],['Nox','Extinguish the added illumination.','nox'],['Aguamenti','Call rain into the existing weather engine.','aguamenti'],['Glacius','Change rain or clear sky to snow.','glacius'],['Incendio','Travel to the Forbidden Hour.','incendio'],['Protego','Reduce decorative intensity.','protego'],['Finite','Dispel weather and added light.','finite'],['Accio Pensieve','Open the listening visualizer.','accio pensieve'],['Accio Portrait','Summon the enchanted portrait.','accio portrait'],['Reparo','Undo the last visual incantation or film print.','reparo']];
function normalize(s){return String(s).trim().toLowerCase().replace(/\s+/g,' ')}
function recordLog(name,message){logs.unshift([name,message]);logs=logs.slice(0,8);q('xiiJournal').replaceChildren();for(const [n,m] of logs)q('xiiJournal').append(E('div','',n+' — '+m))}
function cast(raw){
 const spell=normalize(raw);let msg='';switch(spell){
 case 'lumos':commitLook({}, {lamp:true});msg='The archive is illuminated.';break;
 case 'nox':commitLook({}, {lamp:false});msg='The light has been extinguished.';break;
 case 'aguamenti':commitLook({weather:'rain'});msg='Rain has arrived.';break;
 case 'glacius':commitLook({weather:'snow'});msg='Snow has arrived.';break;
 case 'incendio':commitLook({world:'ember'});msg='The Forbidden Hour is awake.';break;
 case 'protego':commitLook({intensity:25,glow:35,depth:25},{lens:25,motion:false});msg='The archive is sheltered from excess motion.';break;
 case 'finite':commitLook({weather:'none'},{lamp:false});msg='The weather and added light are cleared.';break;
 case 'reparo':msg=undo()?'The previous visual moment is restored.':'There is no earlier visual moment to restore.';break;
 case 'accio pensieve':recordLog(raw,'Pensieve summoned.');navigate('pensieve');return;
 case 'accio portrait':recordLog(raw,'Portrait summoned.');navigate('portrait');return;
 default:set('xiiSpellStatus','Unknown incantation. Try one of the listed spells.');return
 }recordLog(spell,msg);set('xiiSpellStatus',msg)
}
for(const [n,desc,cmd] of spells){const b=E('button','xii-card');b.type='button';b.append(E('b','',n),E('small','',desc));b.onclick=()=>{q('xiiSpell').value=n;cast(cmd)};q('xiiSpells').append(b)}
q('xiiCommand').onsubmit=e=>{e.preventDefault();cast(q('xiiSpell').value)};q('xiiUndo').onclick=()=>cast('reparo');q('xiiUndo').disabled=true;q('xiiClearLog').onclick=()=>{logs=[];q('xiiJournal').replaceChildren();set('xiiSpellStatus','Journal cleared.')};
// A bounded parallel reflection bus: post-master gain, pre-analyser. Two taps, no feedback.
const acoustics={dry:{name:'Original',desc:'Direct, unmodified soundtrack.',times:[.04,.08],cutoff:16000},hall:{name:'Great Hall',desc:'Warm, spacious reflections.',times:[.065,.128],cutoff:5400},lake:{name:'Black Lake',desc:'Dark, close reflections.',times:[.045,.085],cutoff:900},tower:{name:'Astronomy Tower',desc:'Light, distant reflections.',times:[.095,.185],cutoff:7600}};
let bus=null,busFailed=false;
function weights(mode,mix){const w=mode==='dry'?0:cap(mix,0,100)/100*.18;return {dry:1-w,a:w*.65,b:w*.35}}
function ensureBus(){
 if(bus||busFailed||!ctx||!gain||!analyser)return;
 const made=[];let disconnected=false;
 try{
  const dry=ctx.createGain(),filter=ctx.createBiquadFilter(),d1=ctx.createDelay(.4),d2=ctx.createDelay(.4),a=ctx.createGain(),b=ctx.createGain();made.push(dry,filter,d1,d2,a,b);dry.gain.value=1;a.gain.value=b.gain.value=0;filter.type='lowpass';filter.frequency.value=acoustics.dry.cutoff;d1.delayTime.value=.04;d2.delayTime.value=.08;
  gain.disconnect(analyser);disconnected=true;gain.connect(dry);dry.connect(analyser);gain.connect(filter);filter.connect(d1);filter.connect(d2);d1.connect(a);d2.connect(b);a.connect(analyser);b.connect(analyser);bus={dry,filter,d1,d2,a,b};syncAcoustic();
 }catch(e){for(const node of made){try{gain.disconnect(node)}catch{}try{node.disconnect()}catch{}}if(disconnected){try{gain.connect(analyser)}catch{}}bus=null;busFailed=true;console.warn('Optional XII acoustic bus unavailable',e)}
}
const originalInit=initAudio;initAudio=function(){originalInit();ensureBus()};
function syncAcoustic(){
 const mode=acoustics[prefs.acoustic]||acoustics.dry,w=weights(prefs.acoustic,prefs.mix);
 if(bus&&ctx){const t=ctx.currentTime;for(const [param,value] of [[bus.dry.gain,w.dry],[bus.a.gain,w.a],[bus.b.gain,w.b],[bus.filter.frequency,mode.cutoff],[bus.d1.delayTime,mode.times[0]],[bus.d2.delayTime,mode.times[1]]])param.setTargetAtTime(value,t,.12)}
 for(const b of q('xiiAcoustics').children)b.setAttribute('aria-pressed',String(b.dataset.mode===prefs.acoustic));
 set('xiiSoundStatus',busFailed?'Audio reflections are unavailable in this browser. Original audio is unchanged.':bus?'Acoustic profile: '+mode.name+' · '+Math.round((1-w.dry)*100)+'% wet mix.':'Profile selected: '+mode.name+'. Play the soundtrack to activate the acoustic engine.')
}
function drawImpulse(){const s=q('xiiImpulse');s.replaceChildren();const mode=acoustics[prefs.acoustic]||acoustics.dry,w=weights(prefs.acoustic,prefs.mix);for(let i=0;i<7;i++)shape(s,'line',{x1:20+i*90,x2:20+i*90,y1:10,y2:81,stroke:'#91866d','stroke-opacity':.16});shape(s,'line',{x1:20,x2:580,y1:80,y2:80,stroke:'#a39b85','stroke-opacity':.4});shape(s,'line',{x1:23,x2:23,y1:80,y2:80-w.dry*63,stroke:'#e3dbc4','stroke-width':2});if(w.a>0)for(const [i,amp] of [[0,w.a],[1,w.b]]){const x=23+mode.times[i]/.22*545;shape(s,'line',{x1:x,x2:x,y1:80,y2:80-amp*330,stroke:'var(--accent)','stroke-width':2});shape(s,'circle',{cx:x,cy:80-amp*330,r:2.4,fill:'var(--accent)'})}}
for(const [id,m] of Object.entries(acoustics)){const b=E('button','xii-card');b.type='button';b.dataset.mode=id;b.append(E('b','',m.name),E('small','',m.desc));b.onclick=()=>{prefs.acoustic=id;put(configKey,prefs);ensureBus();syncAcoustic();drawImpulse()};q('xiiAcoustics').append(b)}
q('xiiMix').oninput=e=>{prefs.mix=cap(Number(e.target.value),0,100);set('xiiMixValue',Math.round(prefs.mix)+'%');syncAcoustic();drawImpulse()};q('xiiMix').onchange=()=>put(configKey,prefs);
q('xiiSoundDry').onclick=()=>{prefs.acoustic='dry';put(configKey,prefs);syncAcoustic();drawImpulse()};q('xiiSoundPlay').onclick=()=>setPlaying(audio.paused);
const prints=[
 {id:'dusk',name:'Half-Blood / Dusk',desc:'Golden hall · soft lens · wide composition',s:{world:'gold',weather:'none',intensity:68,glow:70,depth:78},p:{grade:'warm',framing:'wide',lens:76,light:66,lamp:false,motion:true}},
 {id:'winter',name:'Azkaban / Winter',desc:'Silver moon · snow · portrait focus',s:{world:'moon',weather:'snow',intensity:52,glow:60,depth:60},p:{grade:'silver',framing:'portrait',lens:68,light:46,lamp:false,motion:true}},
 {id:'lake',name:'Slytherin / Depth',desc:'Emerald currents · restrained reflections',s:{world:'patina',weather:'none',intensity:52,glow:54,depth:88},p:{grade:'cinema',framing:'wide',lens:85,light:48,lamp:false,motion:true}},
 {id:'red',name:'Forbidden / Ember',desc:'Copper corridors · dramatic vignette',s:{world:'ember',weather:'none',intensity:72,glow:60,depth:65},p:{grade:'silver',framing:'standard',lens:75,light:40,lamp:true,motion:true}},
 {id:'restricted',name:'Restricted / Silver Flame',desc:'A hidden, high-contrast nocturnal print.',s:{world:'moon',weather:'none',intensity:32,glow:90,depth:90},p:{grade:'silver',framing:'wide',lens:100,light:31,lamp:true,motion:true},secret:true}
];
function applyPrint(id){const p=prints.find(x=>x.id===id);if(!p||p.secret&&!unlocked())return;commitLook(p.s,p.p);set('xiiDirectorStatus',p.name+' applied. Reparo can undo it.')}
function printCards(){const host=q('xiiPrints');if(!host)return;const existing=host.children.length,needed=unlocked()?5:4;if(existing===needed)return;host.replaceChildren();for(const p of prints.filter(x=>!x.secret||unlocked())){const b=E('button','xii-card');b.type='button';b.append(E('b','',p.name),E('small','',p.desc));b.onclick=()=>applyPrint(p.id);host.append(b)}}
for(const [k,id] of [['lens','xiiLens'],['light','xiiLight']]){const e=q(id);let snapshot=false;e.addEventListener('pointerdown',()=>{if(!snapshot){remember();snapshot=true}});e.addEventListener('input',()=>{if(!snapshot){remember();snapshot=true}prefs[k]=cap(Number(e.value),0,100);applyPrefs()});e.addEventListener('change',()=>{snapshot=false;put(configKey,prefs)});e.addEventListener('blur',()=>{snapshot=false;put(configKey,prefs)})}
for(const [k,id] of [['grade','xiiGrade'],['framing','xiiFraming'],['entry','xiiEntry'],['motion','xiiMotion']])q(id).onchange=e=>{if(k!=='entry')remember();prefs=cleanPrefs({...prefs,[k]:k==='motion'?e.target.checked:e.target.value});applyPrefs();put(configKey,prefs)};
// Export only explicitly allowed visual fields; reject invalid structure and oversized input.
function encodePrint(v){return btoa(JSON.stringify({v:1,s:v.s,p:v.p})).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'')}
function decodePrint(raw){
 let code=String(raw).trim();if(code.length>4000)throw Error('Print is too long.');if(code.includes('#')){const h=code.slice(code.indexOf('#')+1);code=new URLSearchParams(h).get('xii')||''}if(code.startsWith('XII1:'))code=code.slice(5);
 if(!/^[A-Za-z0-9_-]{1,2500}$/.test(code))throw Error('Invalid print code.');let v;try{v=JSON.parse(atob(code.replace(/-/g,'+').replace(/_/g,'/')))}catch{throw Error('Invalid print code.')}
 if(!v||v.v!==1||!v.s||typeof v.s!=='object'||!v.p||typeof v.p!=='object'||Array.isArray(v.s)||Array.isArray(v.p))throw Error('Unsupported print.');
 const s={},p={};for(const k of lookKeys){if(!Object.hasOwn(v.s,k))continue;const val=v.s[k];if(k==='world'&&!['gold','moon','patina','ember'].includes(val)||k==='weather'&&!['none','snow','rain'].includes(val))throw Error('Unknown world or weather.');if(['intensity','depth','glow','transparency'].includes(k)){if(typeof val!=='number'||!Number.isFinite(val)||val<0||val>100)throw Error('Invalid visual value.')}else if(!['world','weather'].includes(k)&&typeof val!=='boolean')throw Error('Invalid visual switch.');s[k]=val}
 for(const k of prefKeys){if(!Object.hasOwn(v.p,k))continue;const val=v.p[k];if(['lens','light'].includes(k)&&(typeof val!=='number'||!Number.isFinite(val)||val<0||val>100))throw Error('Invalid camera value.');if(enums[k]&&!enums[k].includes(val))throw Error('Unknown film grade.');if(['motion','lamp'].includes(k)&&typeof val!=='boolean')throw Error('Invalid camera switch.');p[k]=val}
 if(!Object.keys(s).length&&!Object.keys(p).length)throw Error('Empty print.');return {s,p}
}
function preview(raw){try{pending=decodePrint(raw);q('xiiPreview').hidden=false;set('xiiPreviewText','Preview: '+(titles[pending.s.world]?.[0]||titles[state.world][0])+' · '+(pending.p.grade||prefs.grade)+' grade · '+(pending.p.framing||prefs.framing)+' composition. Existing audio and profile details are preserved.');set('xiiDirectorStatus','Review the print before applying.')}catch(e){pending=null;q('xiiPreview').hidden=true;set('xiiDirectorStatus',e.message)}}
q('xiiExport').onclick=()=>{const url=new URL(location.href);url.search='';url.hash='xii='+encodePrint(capture());q('xiiCode').value=url.href;set('xiiDirectorStatus','Share link generated. Only appearance settings are included.')};
q('xiiCopy').onclick=async()=>{if(!q('xiiCode').value)q('xiiExport').click();try{await navigator.clipboard.writeText(q('xiiCode').value);set('xiiDirectorStatus','Print copied.')}catch{q('xiiCode').focus();q('xiiCode').select();set('xiiDirectorStatus','Copy the selected link manually.')}};
q('xiiImport').onclick=()=>preview(q('xiiCode').value);q('xiiApplyPrint').onclick=()=>{if(!pending)return;commitLook(pending.s,pending.p);pending=null;q('xiiPreview').hidden=true;set('xiiDirectorStatus','Imported print applied. Reparo can undo it.')};q('xiiCancelPrint').onclick=()=>{pending=null;q('xiiPreview').hidden=true;set('xiiDirectorStatus','Import cancelled.')};
function hashPreview(){if(!location.hash.startsWith('#xii='))return;q('xiiCode').value=location.href;preview(location.href);if(pending){mapTop.title=mapSmall.title='A shared film print is waiting';mapTop.querySelector('.xii-map-dot').hidden=false;mapTop.onclick=mapSmall.onclick=()=>{openAtlas('director');mapTop.onclick=mapSmall.onclick=()=>openAtlas('map')}}}
addEventListener('hashchange',hashPreview);
// Alternate entrance: bounded CSS animation, independent of the legacy Dark Mark cinematic.
const gate=q('gate'),film=E('div','xii-film');film.setAttribute('aria-hidden','true');gate.prepend(film);
const flooButton=E('button','xii-entry-door');flooButton.type='button';flooButton.id='xiiFloo';flooButton.append(smallIcon('floo'),E('span','','Floo passage · with music'));q('silentEnter').before(flooButton);
const originalEntryRender=startEntryRender;startEntryRender=function(){if(!entryOverlay)originalEntryRender()};
const originalFinish=finishEntrance;finishEntrance=function(){if(entryOverlay){entryOverlay.remove();entryOverlay=null}if(entrySkip){entrySkip.remove();entrySkip=null}flooButton.disabled=false;gate.classList.remove('xii-floo-fading');originalFinish()};
function floo(sound){
 if(entryBusy||gate.hidden)return;entryBusy=true;flooButton.disabled=true;q('enter').disabled=true;q('silentEnter').disabled=true;setPlaying(sound);stopEntryRender();
 if(!canMove()){finishEntrance();return}
 gate.classList.add('opening');entryOverlay=E('div','xii-floo');entryOverlay.setAttribute('aria-hidden','true');const s=S('svg',{viewBox:'0 0 1200 800',preserveAspectRatio:'xMidYMid slice'}),d=S('defs');gradient(d,'xiiFlooGlow',[[0,'#83cbb0',.32],[.55,'#1e453e',.48],[1,'#05090c',1]],true);s.append(d);shape(s,'rect',{width:1200,height:800,fill:'url(#xiiFlooGlow)'});
 for(let i=0;i<4;i++){const g=shape(s,'g',{class:'xii-ring'});shape(g,'path',{d:archPath(600,180-i*26,260+i*82,480+i*44),fill:'none',stroke:i%2?'#8cd4b9':'#c3d6a1','stroke-width':2,'stroke-opacity':.85});shape(g,'ellipse',{cx:600,cy:400,rx:170+i*43,ry:205+i*40,fill:'none',stroke:'#b3ddba','stroke-opacity':.4,'stroke-dasharray':'2 13'})}
 for(let i=0;i<(quality==='lite'?22:52);i++){const a=i*2.399963,r=60+(i*37)%360,p=shape(s,'circle',{cx:600+Math.cos(a)*r,cy:400+Math.sin(a)*r,r:1+(i%3)*.65,class:'xii-spark',fill:i%3?'#a7d6b7':'#eff3c9'});p.style.setProperty('--d',(i%9)*.055+'s')}
 entryOverlay.append(s,E('strong','','Through the Floo network'));gate.append(entryOverlay);
 entrySkip=E('button','xii-btn','Skip passage ↗');entrySkip.type='button';entrySkip.style.cssText='position:absolute;z-index:14;bottom:24px;left:50%;transform:translateX(-50%);background:#101a1d;color:#d9e7ce';entrySkip.onclick=()=>finishEntrance();gate.append(entrySkip);entrySkip.focus();
 entryTimers.push(setTimeout(()=>{if(entryOverlay){body.classList.add('gate-reveal');gate.classList.add('xii-floo-fading')}},1250),setTimeout(()=>finishEntrance(),1740))
}
flooButton.onclick=()=>floo(true);const originalEnter=q('enter').onclick;q('enter').onclick=function(e){if(prefs.entry==='floo')floo(true);else originalEnter.call(this,e)};
addEventListener('keydown',e=>{if(entryOverlay){if(e.key==='Escape'){e.preventDefault();finishEntrance()}else if(e.key==='Tab'){e.preventDefault();entrySkip?.focus()}return}if(e.defaultPrevented||e.ctrlKey||e.metaKey||e.altKey||e.repeat||!gate.hidden||mirrorActive||document.querySelector('dialog[open]')||/INPUT|SELECT|TEXTAREA|BUTTON|A/.test(e.target.tagName)||e.target.isContentEditable)return;const k=e.key.toLowerCase();if(k==='a')openAtlas('map');if(k==='w')openAtlas('wand');if(k==='l')lamp.click()});
const oldReset=q('reset').onclick;q('reset').onclick=function(e){oldReset.call(this,e);prefs={...initial};history=[];q('xiiUndo').disabled=true;put(configKey,prefs);applyPrefs();resetCamera();set('xiiDirectorStatus','Original film settings restored. Discoveries are preserved.')};
const oldApply=apply;apply=function(){oldApply();if(quality!=='full'||!canMove())resetCamera()};
if(ctx)ensureBus();applyPrefs();mapDraw();hashPreview();
})();
