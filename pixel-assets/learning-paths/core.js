/* Guided learning paths: text format, questions and progress. Used by the path pages, the experiment pages and the self-test.
   One path = QPath.add(id, `text`). Lines of the text start with a code:
   T title | L level | I introduction | B what is needed before | G goal (several)
   @ page#experiment | title of the step       W why this step   D what to do   K what to remember
   Q question with choices, + right choice, - wrong choices, X explanation
   N question with a number || key:label := value; … || output to read || answer || tolerance in %, then X explanation ({a} = answer)
   = FINAL starts the final test */
(function(root){'use strict';const P={},S={},L=[];
function parse(id,text){const p={id,goals:[],steps:[],final:[]};let s=null,q=null;const bag=()=>s?s.q:p.final;
 for(const raw of text.split('\n')){const l=raw.trim();if(!l)continue;const c=l[0],v=l.slice(2).trim();
  if(l==='= FINAL'){s=null;q=null;p.end=true;}
  else if(c==='@'){const [e,t]=v.split(' | ');const [page,exp]=e.split('#');s={page,exp,title:t,q:[]};p.steps.push(s);}
  else if(c==='W')s.why=v;else if(c==='D')s.task=v;else if(c==='K')s.key=v;
  else if(c==='T')p.title=v;else if(c==='L')p.level=v;else if(c==='I')p.intro=v;else if(c==='B')p.before=v;else if(c==='G')p.goals.push(v);
  else if(c==='Q'){q={text:v,right:null,wrong:[]};bag().push(q);}
  else if(c==='N'){const [t,set,read,a,tol]=v.split(' || ');q={text:t,num:true,read,answer:+a,tol:+tol||2,set:set.split('; ').map(x=>{const [k,val]=x.split(' := '),i=k.indexOf(':');return {key:k.slice(0,i),label:k.slice(i+1).replace(/#$/,''),value:val};})};bag().push(q);}
  else if(c==='+')q.right=v;else if(c==='-')q.wrong.push(v);else if(c==='X')q.why=v;
  else throw Error(`Learning path ${id}: cannot read "${l}"`);}
 return p;}
// "−1.5", "1,5", "3.2e-5", "3.2 × 10^-5", "3.2 × 10⁻⁵" and units after the number are accepted
function number(s){let t=String(s).trim().replace(/[−–]/g,'-').replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹⁻]+/g,m=>'^'+[...m].map(c=>'⁰¹²³⁴⁵⁶⁷⁸⁹'.includes(c)?'⁰¹²³⁴⁵⁶⁷⁸⁹'.indexOf(c):'-').join('')).replace(/\s*[×x*·]\s*10\s*\^?\s*(-?\d+)/i,'e$1');
 if(/^[+-]?\d{1,3}(,\d{3})+(\.\d+)?(?!\d)/.test(t)&&(/,\d{3},|\.\d/.test(t)))t=t.replace(/,/g,'');else t=t.replace(',','.');
 const m=t.match(/^[+-]?(\d+\.?\d*|\.\d+)(e[+-]?\d+)?(?![\d.])/i);return m?+m[0]:NaN;}
const near=(q,x)=>Math.abs(x-q.answer)<=Math.abs(q.answer)*q.tol/100+1e-12;
const show=x=>{const a=Math.abs(x);if(a&&(a<1e-3||a>=1e6)){const e=Math.floor(Math.log10(a)),m=+(x/10**e).toPrecision(3);return `${String(m).replace('-','−')} × 10${[...String(e)].map(c=>c==='-'?'⁻':'⁰¹²³⁴⁵⁶⁷⁸⁹'[c]).join('')}`;}return String(+x.toPrecision(4)).replace('-','−');};
// progress stays in this browser; without storage it lasts until the page is closed
let mem={};const KEY='qube-learning-paths';
function load(){try{const x=JSON.parse(localStorage.getItem(KEY));if(x&&typeof x==='object')return x;}catch(e){}return mem;}
function save(x){mem=x;try{localStorage.setItem(KEY,JSON.stringify(x));}catch(e){}}
const get=(id,k)=>(load()[id]||{})[k];function put(id,k,v){const x=load();(x[id]=x[id]||{})[k]=v;save(x);}
function reset(id){const x=load();delete x[id];save(x);}
const key=(step,i)=>step==='final'?`f${i}`:`${step}.${i}`; // steps count from 1
const stepDone=(p,n)=>p.steps[n-1].q.every((q,i)=>get(p.id,key(n,i)));
function status(p){const n=p.steps.filter((s,i)=>stepDone(p,i+1)).length,all=[];p.steps.forEach((s,i)=>s.q.forEach((q,j)=>all.push(get(p.id,key(i+1,j)))));const f=p.final.map((q,j)=>get(p.id,key('final',j)));
 return {steps:n,total:p.steps.length,answered:all.filter(Boolean).length,questions:all.length,first:all.filter(x=>x===1).length,final:f.filter(Boolean).length,finalRight:f.filter(x=>x===1).length,finalTotal:f.length,done:n===p.steps.length&&f.every(Boolean)};}
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const settings=q=>q.set.map(x=>`<li>${esc(x.label)}: <strong>${esc(x.value)}</strong></li>`).join('');
/* One question. 1 = right at the first try, 2 = right later, 3 = solution shown. In the final test there is one try. */
let uid=0;
function question(p,step,i,changed){const q=step==='final'?p.final[i]:p.steps[step-1].q[i],k=key(step,i),n=++uid,el=document.createElement('div');el.className='quiz';let tries=0;
 const why=()=>`<p class="quiz-why">${esc(q.num?q.why.replaceAll('{a}',show(q.answer)):q.why)}</p>`;
 function solved(r){el.className='quiz '+(r===3?'shown':'right');const w=r===1?'Right.':r===2?'Right now.':step==='final'?'Not right. The answer is:':'The answer is:';
  el.innerHTML=`<p class="quiz-text">${esc(q.text)}</p>${q.num?`<ul class="quiz-set">${settings(q)}</ul>`:''}<p class="quiz-result" tabindex="-1"><strong>${w}</strong> ${q.num?`${esc(q.read)} = ${show(q.answer)}`:esc(q.right)}</p>${why()}`;}
 function finish(r){put(p.id,k,r);solved(r);el.querySelector('.quiz-result').focus();changed&&changed();}
 function wrong(t){tries++;if(step==='final')return finish(3);el.querySelector('.quiz-hint').textContent=t;const b=el.querySelector('.quiz-show');if(tries>1)b.hidden=false;}
 function open(){el.className='quiz';const tail=`<p class="quiz-hint" role="status"></p><button class="spin-btn quiz-show" type="button" hidden>SHOW THE SOLUTION</button>`;
  if(q.num){el.innerHTML=`<p class="quiz-text" id="q${n}">${esc(q.text)}</p><p class="quiz-lead">Start from the starting values of the experiment and change only this:</p><ul class="quiz-set">${settings(q)}</ul><form class="quiz-form"><label for="i${n}">${esc(q.read)}</label><input id="i${n}" type="text" inputmode="text" autocomplete="off" aria-describedby="q${n}"/><button class="spin-btn" type="submit">CHECK</button></form>${tail}`;
   el.querySelector('form').addEventListener('submit',e=>{e.preventDefault();const x=number(el.querySelector('input').value);if(!Number.isFinite(x))el.querySelector('.quiz-hint').textContent='Please type a number, for example 0.25 or 3.2e-5.';else if(near(q,x))finish(tries?2:1);else wrong(Math.abs(x)>0&&near(q,-x)?'The size is right. Check the sign.':'Not yet. Check that only the listed settings were changed, and read three digits.');});}
  else{const o=[q.right,...q.wrong].map((t,j)=>({t,ok:!j}));for(let j=o.length-1;j>0;j--){const r=Math.floor(Math.random()*(j+1));[o[j],o[r]]=[o[r],o[j]];}
   el.innerHTML=`<p class="quiz-text" id="q${n}">${esc(q.text)}</p><div class="quiz-options" role="group" aria-labelledby="q${n}">${o.map((x,j)=>`<button type="button" data-j="${j}">${esc(x.t)}</button>`).join('')}</div>${tail}`;
   el.querySelectorAll('.quiz-options button').forEach(b=>b.addEventListener('click',()=>{if(o[b.dataset.j].ok)finish(tries?2:1);else{b.disabled=true;wrong('Not this one. Try again.');}}));}
  el.querySelector('.quiz-show').addEventListener('click',()=>finish(3));}
 const r=get(p.id,k);if(r)solved(r);else open();return el;}
const link=(p,n)=>{const s=p.steps[n-1];return `${s.page}.html?path=${p.id}&step=${n}#${s.exp}`;};
root.QPath={add:(id,t)=>{P[id]=parse(id,t);L.push(id);},paths:P,list:L,parse,number,near,show,status,stepDone,question,reset,link,esc,get};
})(typeof window!=='undefined'?window:globalThis);
