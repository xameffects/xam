/* Eternal Magic I: deterministic, local-only magical progression. */
(function(root,factory){const api=factory();if(typeof module==='object'&&module.exports)module.exports=api;else root.EternalRules=api})(typeof globalThis==='object'?globalThis:this,function(){
'use strict';
const recipes={silver:{ingredients:['moon','dew','ash'],heat:2,stir:'left'},verdant:{ingredients:['fern','ash','dew'],heat:1,stir:'right'},nocturne:{ingredients:['ash','moon','fern'],heat:3,stir:'left'}};
const spells={lumos:['U'],nox:['D'],alohomora:['U','R','D'],accio:['L','R'],reparo:['D','R','U','L'],revelio:['R','U','L'],protego:['U','R','D','L'],leviosa:['D','U']};
const discoveries={letter:'The invitation',light:'First light',lock:'The sealed cabinet',silver:'Silver draught',verdant:'Verdant draught',nocturne:'Nocturne draught',mirror:'The true reflection',memory:'The recovered memory',sanctum:'The green hour',runes:'The ancient inscription',time:'The broken hour',finale:'Eternal magic',shield:'The ward',attract:'The summoned fragment',repair:'The restored relic',levitate:'The suspended fragment'};
const requirements={sanctum:['lock','verdant'],runes:['sanctum','mirror'],time:['memory','runes'],finale:['time','silver','nocturne','shield','repair','levitate']};
function fresh(){return {found:[],best:{},light:true,fragment:0}}
function clean(raw){const s=fresh();if(!raw||typeof raw!=='object')return s;s.found=[...new Set(Array.isArray(raw.found)?raw.found.filter(k=>Object.hasOwn(discoveries,k)):[])];for(const k of ['memory','runes','time'])if(Number.isFinite(raw.best?.[k])&&raw.best[k]>=0)s.best[k]=Math.min(99999,raw.best[k]);s.light=raw.light!==false;s.fragment=Number.isInteger(raw.fragment)?Math.max(0,Math.min(3,raw.fragment)):0;return s}
function available(s,id){return (requirements[id]||[]).every(k=>s.found.includes(k))}
function discover(s,id){if(!Object.hasOwn(discoveries,id)||!available(s,id)||s.found.includes(id))return false;s.found.push(id);return true}
function cast(s,id){if(!Object.hasOwn(spells,id))return false;switch(id){case'lumos':s.light=true;discover(s,'light');break;case'nox':s.light=false;break;case'alohomora':discover(s,'lock');break;case'accio':s.fragment=Math.max(s.fragment,1);discover(s,'attract');break;case'reparo':if(s.fragment<1)return false;s.fragment=Math.max(s.fragment,2);discover(s,'repair');break;case'leviosa':if(s.fragment<2)return false;s.fragment=3;discover(s,'levitate');break;case'protego':discover(s,'shield');break;case'revelio':return true}return true}
function brew(s,ingredients,heat,stir){const id=Object.keys(recipes).find(k=>{const r=recipes[k];return r.heat===heat&&r.stir===stir&&r.ingredients.join(',')===ingredients.join(',')});if(id)discover(s,id);return id||null}
function recognize(points){if(!Array.isArray(points)||points.length<2)return [];const out=[];let a=points[0];for(let i=1;i<points.length;i++){const b=points[i],x=b[0]-a[0],y=b[1]-a[1];if(Math.hypot(x,y)<22)continue;const d=Math.abs(x)>Math.abs(y)?x>0?'R':'L':y>0?'D':'U';if(out.at(-1)!==d)out.push(d);a=b;if(out.length>8)break}return out}
function match(id,path){return Object.hasOwn(spells,id)&&spells[id].join('')===path.join('')}
function solved(order,target){return order.length===target.length&&order.every((x,i)=>x===target[i])}
return {recipes,spells,discoveries,requirements,fresh,clean,available,discover,cast,brew,recognize,match,solved};
});
