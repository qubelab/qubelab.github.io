/* Run with: node pixel-assets/spin-academy/presets-self-test.js
   Checks the examples of every experiment in every academy: each example is in the menu, uses controls
   that exist, stays inside their range, and the page opens with the values of the first example. */
'use strict';const fs=require('fs'),vm=require('vm'),path=require('path'),T=path.join(__dirname,'../../tutorials');
let bad=0,n=0,pages=0;const src={},fail=m=>{bad++;console.error('FAIL',m);};
const SHARED=new Set(['Dg','De']); // the optical cycles in odmr.js share one list; not each of them has these controls
for(const f of fs.readdirSync(T).filter(f=>f.endsWith('.html'))){const h=fs.readFileSync(path.join(T,f),'utf8'),lib=h.match(/data-library="([^"]+)"/);if(!lib)continue;pages++;
 const c=vm.createContext({console:{log(){},warn(){},error(){}},setTimeout,clearTimeout,performance,TextEncoder,TextDecoder});vm.runInContext('globalThis.window=globalThis.self=globalThis',c);
 for(const m of h.matchAll(/<script src="([^"]+)"/g))if(!/\/(ui|partner|lines)\.js$|tutorial-theme\.js$/.test(m[1])){const p=path.join(T,m[1]);(src[p]??=new vm.Script(fs.readFileSync(p,'utf8'),{filename:p})).runInContext(c);}
 for(const e of vm.runInContext('QSeq',c).families[lib[1]].exps){const q=e.presets,id=f.slice(0,-5)+'#'+e.id;if(!q)continue;const K=Object.fromEntries(e.params.map(p=>[p.key,p])),menu=q.key&&K[q.key];
  if(!Array.isArray(q)&&!(menu&&menu.options)){fail(id+': examples without a menu');continue;}
  for(const [name,v] of Array.isArray(q)?q:Object.entries(q.values)){n++;if(menu&&!menu.options.includes(name))fail(`${id}: "${name}" is not in the menu`);
   for(const [k,x] of Object.entries(v)){const p=K[k];if(!p){if(!SHARED.has(k))fail(`${id} ${name}: no control ${k}`);continue;}if(p.options?!p.options.includes(x):!(x>=p.min&&x<=p.max&&(!p.int||x===Math.round(x))))fail(`${id} ${name}: ${k} = ${x} is not allowed`);}}
  if(menu){for(const [k,x] of Object.entries(q.values[menu.options[0]]||{}))if(K[k]&&(K[k].options?K[k].options[0]:K[k].def)!==x)fail(`${id}: opens with ${k} = ${K[k].def}, but the first example has ${x}`);
   /* an example changes some controls, so every other example has to set them too, or the last values stay behind */
   const all=new Set(Object.values(q.values).flatMap(Object.keys));for(const o of menu.options){const v=q.values[o];if(!v)fail(`${id}: "${o}" has no values`);else if(Object.keys(v).length&&!/^(Free choice|Your own)/.test(o)&&e.id!=='anomalous-diffusion')/* there each kind of walk has its own control */for(const k of all)if(K[k]&&!(k in v))fail(`${id}: "${o}" leaves ${k} as it was`);}}}}
console.log(`${pages} pages, ${n} examples, ${bad} failures`);if(bad)process.exitCode=1;
