/* Eternal Magic II — pure simulation and puzzle rules, independent of the DOM. */
(function(root,factory){const api=factory();if(typeof module==='object'&&module.exports)module.exports=api;else root.EternalGames=api})(typeof globalThis==='object'?globalThis:this,function(){
'use strict';
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const discoveries={snitch:'The captured snitch',duel:'The dueling certificate',hat:'A house within',cabinet:'The vanishing cabinet',deluminator:'The gathered light',stone:'The echo stone',cloak:'The unseen passage',elder:'The elder resonance',hallows:'The three hallows',prophecy:'The sealed prophecy',express:'The midnight train',architect:'The adaptive chamber'};
const prereq={cabinet:['snitch','duel'],stone:['cabinet'],cloak:['cabinet'],elder:['cabinet'],hallows:['stone','cloak','elder'],prophecy:['hallows'],architect:['prophecy']};
function clean(raw){const result={found:[],best:{},light:0,rooms:{},hat:null};if(!raw||typeof raw!=='object')return result;result.found=[...new Set(Array.isArray(raw.found)?raw.found.filter(x=>Object.hasOwn(discoveries,x)):[])];for(const k of ['snitch','duel','express'])if(Number.isFinite(raw.best?.[k])&&raw.best[k]>=0)result.best[k]=clamp(raw.best[k],0,9999);result.light=Number.isInteger(raw.light)?clamp(raw.light,0,3):0;for(const k of ['study','listening','sanctuary']){const r=raw.rooms?.[k];if(r&&typeof r==='object')result.rooms[k]={glow:clamp(Number(r.glow)||0,0,100),depth:clamp(Number(r.depth)||0,0,100),fog:!!r.fog}}if(['Slytherin','Ravenclaw','Hufflepuff','Gryffindor'].includes(raw.hat))result.hat=raw.hat;return result}
function unlocked(s,id){return (prereq[id]||[]).every(k=>s.found.includes(k))}
function discover(s,id){if(!Object.hasOwn(discoveries,id)||!unlocked(s,id)||s.found.includes(id))return false;s.found.push(id);return true}
function snitch(t,level=1){const a=t*(.75+level*.24);return {x:.5+Math.sin(a*1.17+.8)*.31+Math.sin(a*2.7)*.09,y:.5+Math.cos(a*1.43)*.27+Math.sin(a*3.1)*.07}}
function hit(x,y,t,level=1){const p=snitch(t,level);return Math.hypot((x-p.x)*1.6,y-p.y)<(.13-level*.012)}
const duelMoves=['shield','counter','dodge'];
function duelSequence(seed=19,level=1){let x=seed|0;return Array.from({length:5+level*2},()=>{x=(Math.imul(x,1664525)+1013904223)|0;return duelMoves[(x>>>0)%3]})}
function duelScore(sequence,answers){return sequence.reduce((n,x,i)=>n+(x===answers[i]?1:0),0)}
const questions=[
['A locked door stands ahead.',['Find another entrance','Study the lock','Ask a companion','Try the handle']],
['What matters most in a difficult task?',['Resourcefulness','Understanding','Loyalty','Courage']],
['Which place would you choose?',['A quiet strategy room','An ancient library','A warm gathering','An unknown passage']],
['A friend makes a mistake.',['Help them find a solution','Explain what went wrong','Stay by their side','Stand up for them']],
['What would you preserve?',['An opportunity','A discovery','A friendship','A brave decision']]
];
const houses=['Slytherin','Ravenclaw','Hufflepuff','Gryffindor'];
function sortHouse(answers){const counts=[0,0,0,0];for(const a of answers)if(Number.isInteger(a)&&a>=0&&a<4)counts[a]++;return houses[counts.indexOf(Math.max(...counts))]}
function rotate(v,step=1){return ((v+step)%8+8)%8}
function align(values,target){return values.length===target.length&&values.every((v,i)=>v===target[i])}
function light(s,action){if(action==='collect')s.light=clamp(s.light+1,0,3);else if(action==='release')s.light=clamp(s.light-1,0,3);if(s.light===3)discover(s,'deluminator');return s.light}
function route(a,b,graph){const seen=new Set([a]),queue=[[a]];while(queue.length){const p=queue.shift(),u=p.at(-1);if(u===b)return p;for(const v of graph[u]||[])if(!seen.has(v)){seen.add(v);queue.push([...p,v])}}return []}
return {discoveries,prereq,clean,unlocked,discover,snitch,hit,duelSequence,duelScore,questions,sortHouse,rotate,align,light,route};
});
