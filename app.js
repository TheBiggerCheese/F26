const CAP=18400000, POS={DEF:8,MID:10,RUCK:3,FWD:8,UTIL:1};
let players=[], squad={DEF:Array(8).fill(null),MID:Array(10).fill(null),RUCK:Array(3).fill(null),FWD:Array(8).fill(null),UTIL:[null]};
let activeSlot=null;
const money=n=>n==null?'TBC':n.toLocaleString('en-AU',{style:'currency',currency:'AUD',maximumFractionDigits:0});
const pid=p=>p.name+'|'+p.team;
async function init(){const d=await fetch('players.json').then(r=>r.json());players=d.players;render();document.getElementById('search').oninput=renderPool;document.getElementById('position').onchange=renderPool;document.getElementById('sort').onchange=renderPool;document.getElementById('affordable').onchange=renderPool;document.getElementById('clear').onclick=()=>{Object.keys(squad).forEach(k=>squad[k].fill(null));render()};document.getElementById('export').onclick=exportTeam;document.getElementById('close').onclick=()=>document.getElementById('picker').close();document.getElementById('picksearch').oninput=renderPicker}
function allSelected(){return Object.values(squad).flat().filter(Boolean)}
function used(p){return allSelected().some(x=>pid(x)===pid(p))}
function spent(){return allSelected().reduce((s,p)=>s+(p.price||0),0)}
function render(){renderSlots();renderPool();let selected=allSelected(),cost=spent(),remaining=CAP-cost;
document.getElementById('spent').textContent=money(cost);document.getElementById('remaining').textContent=money(remaining);
document.getElementById('count').textContent=selected.length+' / 30';
let avgs=selected.map(p=>p.avg2026).filter(x=>x!=null);document.getElementById('projected').textContent=avgs.length? (avgs.reduce((a,b)=>a+b,0)/avgs.length).toFixed(1):'—';
document.getElementById('warning').textContent=selected.length<30?'· Squad incomplete':'· Squad full'}
function renderSlots(){let root=document.getElementById('slots');root.innerHTML='';
for(let group of ['DEF','MID','RUCK','FWD','UTIL']){let wrap=document.createElement('div');wrap.className='slotgroup';wrap.innerHTML=`<h3>${group==='UTIL'?'UTILITY':group} · ${squad[group].filter(Boolean).length}/${squad[group].length}</h3>`;
squad[group].forEach((p,i)=>{let el=document.createElement('div');el.className='slot'+(p?'':' empty');el.innerHTML=p?`<div><span class="player">${p.name}</span><small>${p.team} · ${p.positions.join('/')}</small></div><div><b>${money(p.price)}</b> <button data-remove="${group}:${i}">×</button></div>`:`<span>＋ Add ${group==='UTIL'?'utility':group} player</span><span>Choose</span>`;
if(!p)el.onclick=()=>openPicker(group,i);wrap.appendChild(el)});root.appendChild(wrap)}
root.querySelectorAll('[data-remove]').forEach(b=>b.onclick=e=>{e.stopPropagation();let [g,i]=b.dataset.remove.split(':');squad[g][+i]=null;render()})}
function eligible(p,g){return g==='UTIL'||p.positions.includes(g)}
function playerCard(p,addFn){let el=document.createElement('div');el.className='playercard';el.title=p.priceBasis||'';el.innerHTML=`<div class="pinfo"><b>${p.name}</b><small>${p.team} · ${p.positions.join('/')} · ${p.avg2026!=null?p.avg2026+' avg ('+p.games2026+'g)':'No 2026 games'}</small></div><div class="price">${money(p.price)}<small>${p.status}</small></div><button>Add</button>`;el.querySelector('button').onclick=()=>addFn(p);return el}
function renderPool(){let root=document.getElementById('pool');if(!root)return;root.innerHTML='';let q=document.getElementById('search').value.toLowerCase(),pos=document.getElementById('position').value,sort=document.getElementById('sort').value;
let list=players.filter(p=>!used(p)&&(!q||(p.name+' '+p.team).toLowerCase().includes(q))&&(pos==='ALL'||p.positions.includes(pos))&&(!document.getElementById('affordable').checked||(p.price!=null&&p.price<=CAP-spent())));
list.sort((a,b)=>sort==='avgDesc'?(b.avg2026||0)-(a.avg2026||0):sort==='avgAsc'?(a.avg2026||0)-(b.avg2026||0):sort==='priceAsc'?(a.price??1e12)-(b.price??1e12):sort==='priceDesc'?(b.price??-1)-(a.price??-1):a.name.localeCompare(b.name));
list.forEach(p=>root.appendChild(playerCard(p,()=>{let g=p.positions.find(x=>['DEF','MID','RUCK','FWD'].includes(x)&&squad[x].some(y=>!y))||['DEF','MID','RUCK','FWD'].find(x=>squad[x].some(y=>!y));if(!g){alert('No eligible empty position.');return}let i=squad[g].findIndex(x=>!x);squad[g][i]=p;render()})));
if(!list.length)root.innerHTML='<div class="muted">No matching players.</div>'}
function openPicker(g,i){activeSlot={g,i};document.getElementById('picktitle').textContent='Choose '+g+' player';document.getElementById('picksearch').value='';renderPicker();document.getElementById('picker').showModal()}
function renderPicker(){let root=document.getElementById('picklist');root.innerHTML='';let q=document.getElementById('picksearch').value.toLowerCase();let list=players.filter(p=>!used(p)&&eligible(p,activeSlot.g)&&(p.name+' '+p.team).toLowerCase().includes(q));list.forEach(p=>root.appendChild(playerCard(p,()=>{squad[activeSlot.g][activeSlot.i]=p;document.getElementById('picker').close();render()})));if(!list.length)root.innerHTML='<div class="muted">No eligible players found.</div>'}
function exportTeam(){let payload={salaryCap:CAP,spent:spent(),remaining:CAP-spent(),squad};let blob=new Blob([JSON.stringify(payload,null,2)],{type:'application/json'});let a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download='my-afl-fantasy-team.json';a.click();URL.revokeObjectURL(a.href)}
init();
