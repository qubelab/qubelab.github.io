/* Checks the index of terms: node self-test.js
   Every term must be unique within its academy, read as a sentence, and link to an experiment that exists. */
'use strict';const fs=require('fs'),vm=require('vm'),path=require('path'),T=path.join(__dirname,'../../tutorials');
globalThis.window=globalThis;const Terms=require('./terms.js');
const keys=fs.readdirSync(__dirname).filter(f=>/^[a-z]+\.js$/.test(f)&&!['terms.js','self-test.js'].includes(f)).map(f=>f.slice(0,-3));
for(const k of keys)require('./'+k+'.js');
let n=0,bad=0;const ok=(c,m)=>{n++;if(!c){bad++;console.log('FAIL',m);}};
const pages={};function family(page){if(page in pages)return pages[page];const f=path.join(T,page);if(!fs.existsSync(f))return pages[page]=null;
 const h=fs.readFileSync(f,'utf8'),lib=h.match(/data-library="([^"]+)"/);if(!lib)return pages[page]=undefined;
 const c={console,setTimeout,performance};c.window=c.self=c.globalThis=c;vm.createContext(c);
 for(const m of h.matchAll(/<script src="([^"]+)"/g))if(!/\/ui\.js$|tutorial-theme\.js$/.test(m[1]))vm.runInContext(fs.readFileSync(path.join(T,m[1]),'utf8'),c,{filename:m[1]});
 return pages[page]=vm.runInContext('QSeq',c).families[lib[1]];}
const page=fs.readFileSync(path.join(T,'terms.html'),'utf8');
ok(keys.length===20,'20 academies, not '+keys.length);
ok(Terms.academies.length===keys.length,'every file must register one academy');
for(const k of keys)ok(page.includes('terms/'+k+'.js'),k+': the page does not load this file');
ok((page.match(/<script src="\.\.\/pixel-assets\/terms\/[a-z]+\.js"/g)||[]).length===keys.length+1,'the page loads a file that is not there');
for(const a of Terms.academies){const mine=Terms.list.filter(t=>t.key===a.key);
 ok(a.name&&a.hub,a.key+': the academy needs a name and a hub');
 ok(fs.existsSync(path.join(T,a.hub)),a.key+': '+a.hub+' does not exist');
 ok(mine.length>=30,a.key+': only '+mine.length+' terms');
 const seen=new Set();for(const t of mine){const w=a.key+' "'+t.term+'"';
  ok(!seen.has(t.term.toLowerCase()),w+': the term appears twice');seen.add(t.term.toLowerCase());
  ok(t.meaning.endsWith('.'),w+': the meaning must end with a full stop');
  ok(t.meaning.length>19&&t.meaning.split(' ').length>1,w+': the meaning is too short');
  ok(!/\s{2,}/.test(t.meaning),w+': double space in the meaning');
  const [file,id]=t.href.split('#');
  ok(fs.existsSync(path.join(T,file)),w+': '+file+' does not exist');
  if(!id){ok(file===a.hub,w+': a link without an experiment must point at the hub');continue;}
  const fam=family(file);ok(fam,w+': '+file+' runs no experiment library');
  if(fam)ok(fam.exps.some(e=>e.id===id),w+': '+file+' has no experiment '+id);}}
const all=Terms.sorted();
ok(all.length===Terms.list.length,'sorting must keep every term');
const sortkey=s=>s.toLowerCase().normalize('NFKD').replace(/[\u0300-\u036f]/g,'').replace(/^[^a-z0-9]+/,'');
ok(all.every((t,i)=>!i||sortkey(all[i-1].term).localeCompare(sortkey(t.term),'en')<=0),'the list must be in alphabetical order');
ok(new Set(all.map(t=>Terms.letter(t))).size>=20,'the jump bar needs at least twenty letters');
console.log(`${Terms.academies.length} academies, ${Terms.list.length} terms, ${n} checks, ${bad} failures`);process.exit(bad?1:0);
