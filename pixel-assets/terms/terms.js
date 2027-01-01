/* The index of terms of every academy. Each academy registers its own list with QTerms.add; this file
   parses the lists, draws the page and is also loaded by the self-test, which checks every link. */
(root=>{'use strict';const T={list:[],academies:[]};
T.add=(key,name,hub,text)=>{const terms=[];
 for(const raw of text.split('\n')){const l=raw.trim();if(!l)continue;
  const p=l.split('|');if(p.length!==3)throw Error('Term line in '+key+': '+l);
  const [term,href,meaning]=p.map(x=>x.trim());
  if(!term||!meaning)throw Error('Term line in '+key+': '+l);
  const t={term,href:href||hub,meaning,key,academy:name,hub};terms.push(t);T.list.push(t);}
 T.academies.push({key,name,hub,terms});return terms;};
/* sorting ignores case, accents and the symbols a term may start with */
const key=s=>s.toLowerCase().normalize('NFKD').replace(/[\u0300-\u036f]/g,'').replace(/^[^a-z0-9]+/,''),
 norm=s=>s.toLowerCase().normalize('NFKD').replace(/[\u0300-\u036f]/g,'').replace(/[–—-]/g,' '),
 esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c])),
 /* k_B, e^{−E/k_BT}: real subscripts and powers */rich=s=>esc(s).replace(/_(B(?=T)|[xyz](?=[A-Z]_)|[A-Za-zα-ω0-9]+)/g,'<sub>$1</sub>').replace(/\^\{([^{}]+)\}/g,'<sup>$1</sup>');
T.sorted=()=>T.list.slice().sort((a,b)=>key(a.term).localeCompare(key(b.term),'en')||a.key.localeCompare(b.key));
T.letter=t=>{const k=key(t.term);return /^[a-z]/.test(k)?k[0].toUpperCase():'#';};
T.draw=()=>{const get=id=>document.getElementById(id),words=norm(get('find').value).split(/\s+/).filter(Boolean),pick=get('academy').value;
 const hit=T.sorted().filter(t=>(pick==='all'||t.key===pick)&&words.every(w=>norm(t.term+' '+t.meaning+' '+t.academy).includes(w)));
 const by={};for(const t of hit)(by[T.letter(t)]??=[]).push(t);
 get('results').innerHTML=Object.keys(by).map(L=>`<div class="module-label" id="letter-${L==='#'?'other':L}"><span>${L==='#'?'SYMBOLS AND NUMBERS':L}</span><span>${by[L].length}</span></div>`+
  `<div class="glossary-wrap"><table class="glossary az"><tbody>${by[L].map(t=>`<tr><th scope="row"><a href="${esc(t.href)}">${esc(t.term)}</a></th><td><a href="${esc(t.hub)}">${esc(t.academy)}</a></td><td>${rich(t.meaning)}</td></tr>`).join('')}</tbody></table></div>`).join('');
 const na=new Set(hit.map(t=>t.key)).size;
 get('status').textContent=hit.length?`${hit.length} term${hit.length>1?'s':''} shown, from ${na>1?na+' academies':'one academy'}.`:'No term matches these words.';
const tot=get('total');if(tot)tot.textContent=String(T.list.length);
 const nav=get('letters');if(nav)nav.innerHTML=[...'ABCDEFGHIJKLMNOPQRSTUVWXYZ','#'].map(L=>by[L]?`<a href="#letter-${L==='#'?'other':L}">${L}</a>`:`<span>${L}</span>`).join('');};
root.QTerms=T;if(typeof module!=='undefined')module.exports=T;
if(typeof document!=='undefined')document.addEventListener('DOMContentLoaded',()=>{const g=document.getElementById('find');if(!g)return;
 const sel=document.getElementById('academy');sel.innerHTML='<option value="all">Every academy</option>'+T.academies.slice().sort((a,b)=>a.name.localeCompare(b.name)).map(a=>`<option value="${a.key}">${esc(a.name)} (${a.terms.length})</option>`).join('');
 g.addEventListener('input',T.draw);sel.addEventListener('change',T.draw);T.draw();});
})(globalThis);
