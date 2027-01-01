/* Shared checks for the optics and molecular dynamics academies: runs every experiment with every
   option, then checks theory notes, equations, references and pages. Used by <academy>/self-test.js.
   An optional argument limits the run to modules whose id contains it, so parts can run in parallel. */
'use strict';const fs=require('fs'),path=require('path');
module.exports=(dir,files,prefix,theory)=>{
 require('./physics.js');require('./library/engine.js');const Q=globalThis.QSeq,only=process.argv[2]||'';
 for(const f of ['common',...files])require(path.join(dir,f+'.js'));for(const f of files)require(path.join(dir,'notes',f+'.js'));require(path.join(dir,'refs.js'));
 let bad=0,runs=0;const fail=m=>{bad++;console.error('FAIL',m);},on=id=>Q.registry[id]&&Object.values(Q.families).find(f=>f.exps.some(e=>e.id===id)).id.includes(only);
 const run=(id,o={})=>{const e=Q.registry[id];if(!e)throw Error('missing '+id);return e.run({...Q.defaults(e),...o});};
 const metric=(o,s)=>{const m=o.metrics.find(([k])=>k.includes(s));if(!m)throw Error('metric '+s);return m[1];};
 const near=(n,a,b,t)=>{runs++;if(!(Math.abs(a-b)<=t))fail(`${n}: ${a}, expected ${b} ± ${t}`);};
 const ok=(n,c)=>{runs++;if(!c)fail(n);};
 const all=a=>Array.from(a).every(Number.isFinite);
 for(const f of Object.values(Q.families))if(f.id.includes(only))for(const e of f.exps)for(const q of e.params){runs++;if(/#/.test(q.label)){bad++;console.error('FAIL',e.id+': # in the label '+q.label);}}
 for(const f of Object.values(Q.families))if(f.id.includes(only))for(const e of f.exps)for(const v of [{},...e.params.filter(p=>p.options).flatMap(p=>p.options.slice(1).map(o=>({[p.key]:o,...(e.presets&&e.presets.key===p.key?e.presets.values[o]:{})})))]){runs++;const id=e.id+' '+JSON.stringify(v);try{const o=run(e.id,v);
  for(const p of o.plots||[])for(const s of p.series)if(!s.x.length||s.x.length!==s.y.length||!all(s.x)||!all(s.y))fail(id+' plot '+p.title);
  // names under an axis are a list placed at 0, 1, 2 … (an empty one hides the ticks); the page reads labels for plots, xlabels and ylabels for maps
  const names=(l,xs)=>l===undefined||Array.isArray(l)&&(!l.length||Array.from(xs).every(x=>x>=0&&x<=l.length-1));
  for(const p of o.plots||[])for(const k in p.opt)if(!/^(ymin|ymax|min|max|rev|revx|labels|marker)$/.test(k))fail(id+' plot '+p.title+': the page does not know the option '+k);
  for(const p of o.plots||[])if(p.opt.xlabels||p.opt.ylabels||!names(p.opt.labels,p.series.flatMap(s=>Array.from(s.x))))fail(id+' axis names of plot '+p.title);
  for(const m of o.maps||[])if(m.opt.labels||!names(m.opt.xlabels,m.xs)||!names(m.opt.ylabels,m.ys))fail(id+' axis names of map '+m.title);
  for(const m of o.maps||[])if(m.z.length!==m.xs.length*m.ys.length||!all(m.z))fail(id+' map '+m.title);
  for(const g of o.figs||[])if(/NaN|undefined|Infinity/.test(g.svg))fail(id+' figure '+g.title);
  if((o.metrics||[]).some(m=>m[1]===undefined||Number.isNaN(m[1])))fail(id+' metric');}catch(x){fail(id+': '+x.message);}}
 // experiment guide: what is measured, with at least one advantage and one drawback
 const guide=id=>{runs++;const t=Q.theory[id];if(!t||t.measured.length<20||!t.pros.length||!t.cons.length||[t.measured,...t.pros,...t.cons].some(x=>!/[.]$/.test(x)))fail(id+': experiment guide missing or incomplete');};
 for(const id in Q.registry){runs++;const t=Q.theory[id];if(!t||t.text.length<60||!t.eq.length||!t.ref.length){fail(id+': theory, equations or references missing');continue;}
  for(const [q,d] of t.eq)try{if(!d||!Q.mathml(q))fail(id+': equation '+q);}catch(x){fail(id+': '+x.message);}
  for(const r of t.ref)if(!Q.refs[r])fail(id+': reference '+r);}
 for(const id in Q.theory){if(!Q.registry[id])fail(id+': notes without an experiment');guide(id);}
 for(const [k,r] of Object.entries(Q.refs)){runs++;if(!r.a||!r.t||!r.j||!r.y||(r.d&&!/^10\.\d{4,}\//.test(r.d)))fail('reference '+k);if(!Object.values(Q.theory).some(t=>t.ref.includes(k)))fail('unused reference '+k);}
 const tut=path.join(dir,'..','..','tutorials');for(const f of Object.values(Q.families)){runs++;const p=path.join(tut,f.id.replace(/-/g,'_')+'.html');if(!fs.existsSync(p)||!fs.readFileSync(p,'utf8').includes(`data-library="${f.id}"`))fail('page of '+f.id);}
 for(const p of ['academy','index']){runs++;if(!fs.existsSync(path.join(tut,prefix+'_'+p+'.html')))fail('page '+prefix+'_'+p);}
 theory({run,metric,near,ok,T:(id,f)=>{if(on(id))try{f();}catch(x){fail(id+': '+x.message);}else if(!Q.registry[id])fail('unknown experiment '+id);}});
 console.log(`${prefix}${only?' ('+only+')':''}: ${Object.keys(Q.registry).length} experiments, ${runs} checks, ${bad} failures`);process.exit(bad?1:0);
};
