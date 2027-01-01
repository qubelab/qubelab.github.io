/* Checks every learning path: node self-test.js [path …]
   Each experiment must exist, each setting must be allowed, and each number must be what the experiment gives. */
'use strict';const fs=require('fs'),vm=require('vm'),path=require('path'),T=path.join(__dirname,'../../tutorials');
require('./core.js');const Q=globalThis.QPath,all=fs.readdirSync(__dirname).filter(f=>/^[a-z]+\.js$/.test(f)&&!['core.js','page.js','bar.js','hub.js'].includes(f)).map(f=>f.slice(0,-3));
let n=0,bad=0;const ok=(c,m)=>{n++;if(!c){bad++;console.log('FAIL',m);}};
const pages={};function family(page){if(pages[page])return pages[page];const h=fs.readFileSync(path.join(T,page+'.html'),'utf8'),c={console,setTimeout,performance};c.window=c.self=c.globalThis=c;vm.createContext(c);
 for(const m of h.matchAll(/<script src="([^"]+)"/g))if(!/\/ui\.js$/.test(m[1]))vm.runInContext(fs.readFileSync(path.join(T,m[1]),'utf8'),c,{filename:m[1]});
 return pages[page]=vm.runInContext('QSeq',c).families[h.match(/data-library="([^"]+)"/)[1]];}
for(const [t,v] of [['0.25',.25],['−1.5',-1.5],['1,5',1.5],['3.2e-5',3.2e-5],['3.2 × 10^-5',3.2e-5],['3.2×10⁻⁵',3.2e-5],['219,819.7',219819.7],['4396 nm',4396],['.5',.5],['1.2.3',NaN],['abc',NaN],['',NaN],['-0,087',-.087],['5 %',5]])ok(Object.is(Q.number(t),v)||Math.abs(Q.number(t)-v)<1e-12*Math.abs(v),`number "${t}" = ${Q.number(t)}`);
const want=process.argv.slice(2);for(const id of want.length?want:all){require('./'+id+'.js');const p=Q.paths[id],h=fs.readFileSync(path.join(T,`path_${id}.html`),'utf8');
 ok(p.title&&p.level&&p.intro&&p.before&&p.goals.length>1,id+': head is incomplete');ok(p.steps.length>=10,id+': too few steps');ok(p.final.length===5,id+': final test needs 5 questions');ok(h.includes(`data-path="${id}"`)&&(h.match(/href="#step-/g)||[]).length===p.steps.length,id+': page and data differ, build the page again');
 const seen=new Set(),bagOf=[...p.steps.map((s,i)=>[`${id} step ${i+1}`,s.q]),[id+' final',p.final]];
 for(const [w,qs] of bagOf)for(const q of qs){ok(q.why,w+': explanation is missing');ok(!seen.has(q.text),w+': question appears twice');seen.add(q.text);if(!q.num){ok(q.right&&q.wrong.length===3,w+': needs one right and three wrong choices');ok(new Set([q.right,...q.wrong]).size===4,w+': equal choices');}}
 p.steps.forEach((s,i)=>{const w=`${id} step ${i+1}`;ok(s.title&&s.why&&s.task&&s.key,w+': text is missing');ok(s.q.length===2,w+': needs two questions');const e=family(s.page)?.exps.find(e=>e.id===s.exp);ok(e,`${w}: ${s.page}#${s.exp} does not exist`);if(!e)return;
  ok(fs.readFileSync(path.join(T,s.page+'.html'),'utf8').includes('tutorial-theme.js'),w+': the page cannot show the panel');
  for(const q of s.q)if(q.num){let changed=0;const P={};for(const x of e.params)P[x.key]=x.options?x.options[0]:x.def;
   for(const x of q.set){const d=e.params.find(d=>d.key===x.key);ok(d&&d.label.trim().replace(/#$/,'')===x.label,`${w}: no setting "${x.label}"`);if(!d)continue;ok(d.options?d.options.includes(x.value):+x.value>=d.min&&+x.value<=d.max,`${w}: ${x.label} cannot be ${x.value}`);if(String(d.options?d.options[0]:d.def)!==x.value)changed++;P[x.key]=d.options?x.value:+x.value;if(e.presets?.key===x.key)Object.assign(P,e.presets.values[x.value]||{});}
   ok(changed,w+': the settings change nothing');
   const m=(e.run(P).metrics||[]).find(m=>m[0]===q.read),v=m&&(typeof m[1]==='number'?m[1]:Q.number(m[1]));ok(m,`${w}: no output "${q.read}"`);ok(Math.abs(v-q.answer)<=1e-3*Math.abs(q.answer),`${w}: ${q.read} is ${v}, not ${q.answer}`);ok(Q.near(q,v)&&Q.near(q,Q.number(Q.show(q.answer))),w+': the answer as shown is not accepted');}});}
if(!want.length){const h=fs.readFileSync(path.join(T,'learning_paths.html'),'utf8'),P=all.map(i=>Q.paths[i]),s=P.reduce((a,p)=>a+p.steps.length,0);ok(h.includes(`${P.length} guided courses`)&&h.includes(`${s} steps and ${2*s+5*P.length} questions`),`learning_paths.html must say ${P.length} courses, ${s} steps, ${2*s+5*P.length} questions`);}
console.log(`${want.length||all.length} learning paths, ${n} checks, ${bad} failures`);process.exit(bad?1:0);
