/* Run with: node pixel-assets/spin-academy/equation-self-test.js
   Equations of all academies. Every notes folder below pixel-assets is found by itself, so a new academy is tested too.
   Each bracket must sit in a group with its partner and have the same size; brackets around tall contents must grow, others must not;
   every fraction, root, accent and exponent must have the right number of parts. */
'use strict';const fs=require('fs'),path=require('path');require('./physics.js');require('./library/engine.js');
const Q=globalThis.QSeq,ROOT=path.join(__dirname,'..'),NEED={mfrac:2,msup:2,msub:2,mover:2,munder:2,msubsup:3,munderover:3},PAIR={'(':')','[':']','{':'}','⌊':'⌋','⌈':'⌉','‖':'‖'},TALL=/^(mfrac|msqrt|munder|munderover)$/;
const VOID=/^(mspace)$/;
// MathML text to a tree {t: tag, a: attributes, x: text, c: children}
function tree(h){const r={t:'',a:'',c:[]},s=[r];for(const m of h.matchAll(/<(\/?)([a-z]+)([^>]*?)(\/?)>|[^<]+/g)){if(!m[2])s.at(-1).x=m[0];else if(m[1]){if(s.pop().t!==m[2])throw Error('tag </'+m[2]+'> does not match');}else{const n={t:m[2],a:m[3],c:[]};s.at(-1).c.push(n);if(!m[4]&&!VOID.test(n.t))s.push(n);}}if(s.length!==1)throw Error('open tag');return r;}
const tall=n=>TALL.test(n.t)||n.t==='mover'&&!/accent/.test(n.a)||n.x==='∫'||n.c.some(tall),grows=n=>/stretchy="true"/.test(n.a);
function check(q){const bad=[];let pairs=0;let root;try{root=tree(Q.mathml(q));}catch(e){return {bad:[e.message],pairs};}
 const walk=n=>{if(NEED[n.t]&&n.c.length!==NEED[n.t])bad.push(`${n.t} has ${n.c.length} parts`);
  if(n.t==='mrow'&&n.c.length>1&&/prefix/.test(n.c[0].a)&&n.c[0].t==='mo'){const a=n.c[0],b=n.c.at(-1),inner=n.c.slice(1,-1);pairs++;
   if(!/postfix/.test(b.a)||!(PAIR[a.x]===b.x||'|⟨'.includes(a.x)&&'|⟩'.includes(b.x)))bad.push(`${a.x} closed by ${b.x}`);
   if(grows(a)!==grows(b))bad.push(`${a.x} and ${b.x} have different sizes`);if(grows(a)!==inner.some(tall))bad.push(`${a.x} ${b.x} ${grows(a)?'too large':'too small'}`);}
  n.c.forEach((k,i)=>{if(k.t==='mo'&&/^[()[\]{}‖⟨⟩⌊⌋⌈⌉|]$/.test(k.x)&&!(/prefix/.test(k.a)&&i===0||/postfix/.test(k.a)&&i===n.c.length-1||k.x==='|'&&/infix/.test(k.a)))bad.push(`${k.x} without partner`);walk(k);});};
 walk(root);return {bad,pairs};}
let failures=0,total=0,brackets=0;const fail=m=>{failures++;console.error('FAIL',m);};
// the check itself: these must pass …
for(const q of ['(\\frac{a}{b})^2','f(x) = \\frac{a}{b}','\\frac{1}{1+k(B)}','|\\frac{a}{b}|','|ψ⟩⟨ψ|','⟨a|H|b⟩','P(x|y)','|+⟩','[^1O_2]','‖x‖_2','\\{0,1\\}']){const r=check(q);if(r.bad.length||!r.pairs)fail(`sample ${q}: ${r.bad}`);}
// … and these must be found
for(const q of ['(a+b','a)','[a)','|a','\\frac{a}{b']){if(!check(q).bad.length)fail(`error not found in ${q}`);}
// symbols that were once read wrongly: a function after a single letter, products of letters, chemical names, short names in an index
for(const [q,w,n] of [['d ln p','>ln<'],['dln p','>ln<','>dln<'],['qlog q','>log<','>qlog<'],['arctan z','>arctan</mi><mspace'],['det A','>det</mi><mspace'],['ΔpH','>pH<'],['pK_a','<mi mathvariant="normal">p</mi>'],['[Na]','>Na<'],['J_{sc}','>sc<'],['a_{ij}','<mi>i</mi>','>ij<'],['e^{-E/RT}','<mi>R</mi>','>RT<'],['µ_0','>μ<','>µ<']]){const h=Q.mathml(q);if(!h.includes(w)||n&&h.includes(n))fail(`${q} is read as ${h}`);}
// labels of plots, controls and results
for(const [q,w] of [['Energy (k_BT)','Energy (k<sub>B</sub>T)'],['Φ_S','Φ<sub>S</sub>'],['k_H/k_D','k<sub>H</sub>/k<sub>D</sub>'],['t_mix (ms)','t<sub>mix</sub> (ms)'],['⟨S_z(0)S_z(d)⟩','⟨S<sub>z</sub>(0)S<sub>z</sub>(d)⟩'],['I_zS_z','I<sub>z</sub>S<sub>z</sub>'],['size^(1/8)','size<sup>1/8</sup>'],['a₀^(−3/2)','a₀<sup>−3/2</sup>'],['e^(−(Ω+2γ)t)','e<sup>−(Ω+2γ)t</sup>'],['(V/m)^½','(V/m)<sup>½</sup>'],['Time (ms)','Time (ms)']])if(Q.rich(q)!==w)fail(`label ${q} is shown as ${Q.rich(q)}`);
if(!/^Φ<tspan dy="[^>]*>S<\/tspan><tspan dy="-[^>]*> \(x\)<\/tspan>$/.test(Q.rich('Φ_S (x)',1)))fail('label in a plot: '+Q.rich('Φ_S (x)',1));
const dirs=[];(function find(d){for(const e of fs.readdirSync(d,{withFileTypes:true}))if(e.isDirectory()&&!e.name.startsWith('_')){const p=path.join(d,e.name);e.name==='notes'?dirs.push(p):find(p);}})(ROOT);
for(const d of dirs.sort()){let n=0,p=0,ids=0;for(const f of fs.readdirSync(d).filter(f=>f.endsWith('.js'))){for(const k in Q.theory)delete Q.theory[k];require(path.join(d,f));
  const lines=(fs.readFileSync(path.join(d,f),'utf8').match(/^=/gm)||[]).length,eq=Object.entries(Q.theory).flatMap(([id,t])=>{ids++;return t.eq.map(e=>[id,e[0]]);});if(eq.length!==lines)fail(`${f}: ${lines} equations written, ${eq.length} read`);
  for(const [id,q] of eq){const r=check(q);n++;p+=r.pairs;for(const b of r.bad)fail(`${path.relative(ROOT,path.join(d,f))} #${id}: ${b} in ${q}`);}}
 total+=n;brackets+=p;if(!n)fail('no equations in '+d);console.log(`${path.relative(ROOT,d)}: ${n} equations, ${p} bracket pairs`);}
// every academy has to be there
for(const a of fs.readdirSync(ROOT).filter(a=>a.endsWith('-academy')))if(!dirs.some(d=>path.relative(ROOT,d).split(path.sep)[0]===a))fail('no notes found for '+a);
console.log(`${total} equations, ${brackets} bracket pairs, ${failures} failures`);process.exitCode=failures?1:0;
