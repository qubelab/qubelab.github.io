/* Lab partner: a guide on the experiment pages of the Spin Academy.
   It says one thing about the numbers the experiment has just produced and one thing to try next.
   Everything is browser-local: the lines come from partner lines.js, nothing is sent anywhere, and
   the component never answers free text. ui.js calls QPartner.react() after each successful run. */
(()=>{'use strict';
const E=Object.create(null),KEY='qube-partner',esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c])),rich=s=>(window.QSeq&&window.QSeq.rich||(x=>x))(esc(s));
let box=null,talk=null,hint=null,shown=false;
const off=()=>{try{return localStorage.getItem(KEY)==='off';}catch(e){return false;}};
const store=v=>{try{localStorage.setItem(KEY,v);}catch(e){}};
function build(){const res=document.getElementById('results');if(!box&&res&&res.parentNode){box=document.createElement('section');box.className='lab-partner';box.hidden=true;
 box.innerHTML='<div class="partner-row"><img alt="" class="partner-face" height="112" src="../pixel-assets/sprites/lewis.png" width="44"/>'+
  '<div class="partner-talk"><p class="partner-name">LAB PARTNER</p><p class="partner-line" aria-live="polite" id="partnerLine"></p><p class="partner-hint" id="partnerHint"></p></div>'+
  '<button class="partner-toggle" type="button">HIDE</button></div>';
 res.parentNode.insertBefore(box,res);talk=box.querySelector('#partnerLine');hint=box.querySelector('#partnerHint');
 box.querySelector('.partner-toggle').addEventListener('click',()=>{const o=box.classList.toggle('is-folded');store(o?'off':'on');box.querySelector('.partner-toggle').textContent=o?'LAB PARTNER':'HIDE';});
 if(off()){box.classList.add('is-folded');box.querySelector('.partner-toggle').textContent='LAB PARTNER';}}
 return box;}
/* The first rules that match are what the partner mentions; at most two, so the panel stays short.
   self-test.js calls this through QPartner.linesFor, so the test and the page choose the same way. */
/* own:1 marks an entry whose ok line describes the starting values: away from them the partner says so. */
const moved=(exp,p)=>!!(exp&&exp.params)&&exp.params.some(q=>p[q.key]!==(q.options?q.options[0]:q.def));
function pick(entry,p,m,away){const out=[];for(const [name,test,line] of entry.rules){if(!(name in m))continue;let hit=false;try{hit=!!test(m[name],p,m);}catch(e){hit=false;}if(hit)out.push(line);if(out.length===2)break;}
 return out.length?out:entry.own&&away?['Nothing stands out at these settings. For comparison, this was the start: '+entry.ok]:[entry.ok];}
/* Entries are kept under page#id, because an experiment id can be used on more than one page (the
   double slit belongs to both interference and quantum waves) and each page needs its own lines. */
const PAGE=((typeof location==='object'&&location&&location.pathname||'').split('/').pop()||'').replace(/\.html$/,'');
const find=(id,page)=>E[(page||PAGE)+'#'+id]||null;
function react(exp,p,out){const entry=find(exp&&exp.id);if(!build())return;
 if(!entry){box.hidden=true;shown=false;return;}
 const m=Object.create(null);for(const [k,v] of (out&&out.metrics)||[])m[k]=typeof v==='number'?v:v;
 box.hidden=false;shown=true;talk.innerHTML=pick(entry,p,m,moved(exp,p)).map(rich).join(' ');hint.innerHTML='<b>Try:</b> '+rich(entry.try);}
window.QPartner={add:(id,entry)=>{E[entry.page+'#'+id]=entry;},react:(exp,p,out)=>{try{react(exp,p,out);}catch(e){console.error(e);}},
 linesFor:(id,p,m,page,exp)=>{const e=find(id,page);return e?pick(e,p,m,moved(exp,p)):[];},lines:E,isShown:()=>shown};
})();
