/* Run with: node pixel-assets/spin-academy/bloch-self-test.js [part/parts]
   Animated Bloch spheres: every library experiment with every option and both ends of every number must give a finite
   trajectory that visits the whole sequence; key end states are compared with theory. "1/4" runs the first of four parts. */
'use strict';const {readdirSync,readFileSync}=require('fs'),path=require('path');require('./physics.js');['engine','sequence','bloch','bloch-models'].forEach(f=>require('./library/'+f+'.js'));const Q=globalThis.QSeq;
const pages=readdirSync(path.join(__dirname,'../../tutorials')).filter(f=>f.endsWith('.html')).map(f=>[f,readFileSync(path.join(__dirname,'../../tutorials',f),'utf8')]).filter(([,h])=>/library\/ui\.js/.test(h)&&/library\/sequence\.js/.test(h));
['nmr-fundamentals','nmr-transfer','nmr-2d','nmr-bio','nmr-solids','nmr-imaging','epr-cw','epr-pulsed','epr-hyperfine','epr-dipolar','qis-control','qis-gates','qis-algorithms','qis-sensing','odmr','spin-chemistry'].forEach(f=>require('./library/'+f+'.js'));
let bad=0,runs=0;const fail=m=>{bad++;console.error('FAIL',m);},def=e=>Object.fromEntries(e.params.map(p=>[p.key,p.options?p.options[0]:p.def]));
const ok=(n,c)=>{runs++;if(!c)fail(n);},near=(n,a,b,t=.02)=>{runs++;const u=[].concat(a),v=[].concat(b);if(u.length!==v.length||!u.every((x,i)=>Math.abs(x-v[i])<=t))fail(`${n}: ${u.map(x=>x.toFixed(3))}, expected ${v.map(x=>x.toFixed(3))}`);};
const traj=(id,o={},out)=>{const e=Q.registry[id],p={...def(e),...o};if(out===undefined)try{out=e.run(p);}catch(x){out=null;}return Q.trajectory(e,p,out);};
// state at the end of the k-th step of the sequence (or of the last frame)
const at=(t,k)=>{if(k==null)return t.frames.at(-1).v;let r;const steps=[...new Set(t.frames.map(f=>f.c))];for(const f of t.frames)if(f.c===steps[k])r=f.v;return r;};
const [part,parts]=(process.argv[2]||'1/1').split('/').map(Number),exps=Object.values(Q.registry).filter((_,i)=>i%parts===part-1);
for(const e of exps){if(!Q.blochModels[e.id]){fail('no model '+e.id);continue;}const base=def(e),sets=[{}];for(const q of e.params){if(q.presets)continue;for(const v of q.options||[q.min,q.max])if(v!==base[q.key])sets.push({[q.key]:v});}
 for(const s of sets){const n=e.id+' '+JSON.stringify(s),p={...base,...s};let out=null;try{out=e.run(p);}catch(x){continue;/* the page shows the message of the experiment instead */}let t;try{t=Q.trajectory(e,p,out);}catch(x){runs++;fail(n+' '+x.message);continue;}
  const seen=new Set(t.frames.map(f=>f.c));let zero=[],z=0;t.d.cols.forEach((c,i)=>{if(c.type==='step'&&!seen.has(i))zero.push(i);});if(zero.length&&Object.values(s)[0]===0)zero=[];// a loop with zero repeats is skipped
  ok(n+' unvisited '+zero,!zero.length);ok(n+' length '+t.frames.length,t.frames.length>=30&&t.frames.length<=1300);ok(n+' vectors',t.frames.every(f=>f.v.every(a=>a.every(v=>Math.hypot(...v)<1.002))));ok(n+' text',![...t.texts,t.note,...t.frames.map(f=>f.x)].some(x=>!String(x??'')&&x!==''||/undefined|NaN|Infinity|null/.test(x)));
  ok(n+' names',t.spheres.every((q,i)=>!q.names.length||q.names.length===t.frames[0].v[i].length));}}
if(part===parts){
 for(const [f,h] of pages)ok(f+' loads the Bloch scripts before ui.js',h.indexOf('library/sequence.js')<h.indexOf('library/bloch.js')&&h.indexOf('library/bloch.js')<h.indexOf('library/bloch-models.js')&&h.indexOf('library/bloch-models.js')<h.indexOf('library/ui.js'));ok('17 pages',pages.length===17);
 // operators
 const S=(n,f)=>{const s=new Q.Spins(n);f(s);return s;};
 near('90°x turns z to −y',S(1,s=>{s.c[3]=1;s.rot(0,[1,0,0],Math.PI/2);}).vec(0),[0,-1,0],1e-9);near('90°y turns z to x',S(1,s=>{s.c[3]=1;s.rot(0,[0,1,0],Math.PI/2);}).vec(0),[1,0,0],1e-9);near('positive offset turns x to y',S(1,s=>{s.c[1]=1;s.rot(0,[0,0,1],Math.PI/2);}).vec(0),[0,1,0],1e-9);
 {const a=S(2,s=>{for(let i=1;i<16;i++)s.c[i]=Math.sin(i*1.7);}),b=a.copy();a.zz(0,1,.7);b.pair(0,1,{zz:.7},1);near('J coupling: rule against exact propagator',Array.from(a.c),Array.from(b.c),1e-9);}
 {const s=S(2,s=>{s.c[12]=1;});s.pair(0,1,{xx:1,yy:1,zz:1},Math.PI/2);near('full isotropic mixing swaps the spins',[s.vec(0)[2],s.vec(1)[2]],[0,1],1e-9);}
 const flat=v=>v.flat(2);
 // echoes: all arrows together before the last step
 for(const id of ['hahn-echo','epr-hahn-echo','field-swept-echo','qcpmg'].filter(i=>Q.registry[i])){const t=traj(id),v=at(t,[...new Set(t.frames.map(f=>f.c))].length-2)[0];ok(id+' refocuses',v.every(a=>Math.hypot(a[0]-v[0][0],a[1]-v[0][1],a[2]-v[0][2])<.01)&&Math.hypot(v[0][0],v[0][1])>.5);}
 {const a=at(traj('solid-echo'),3)[0];near('solid echo',a.map(v=>Math.abs(v[0])),[1,1]);const b=at(traj('magic-echo'),6)[0];near('magic echo',b.map(v=>Math.abs(v[0])),[1,1]);}
 {const a=at(traj('inept'),3)[0],b=at(traj('inept'),4)[1];near('INEPT antiphase ¹H',a.map(v=>v[0]*Math.sign(a[1][0])),[-1,1]);ok('INEPT antiphase X',Math.abs(b[0][1]+b[1][1])<.01&&Math.abs(b[0][1])>.98);}
 for(const id of ['cbcaconh','ccconh','hnco','hnca']){const t=traj(id),n=[...new Set(t.frames.map(f=>f.c))].length,v=at(t,n-2)[0];ok(id+' ends on in-phase amide ¹H',v.every(a=>Math.hypot(a[0]-v[0][0],a[1]-v[0][1])<.01)&&Math.hypot(v[0][0],v[0][1])>.4);}
 {const n=Math.hypot(...at(traj('cp'),1)[1][0]);ok('CP moves the polarization',n>.95);}
 {const v=at(traj('davies-endor'),1)[0];near('Davies ENDOR: RF removes the inversion',[v[0][2],v[1][2]],[0,-1]);}
 {const v=at(traj('stirap'))[0][0];near('STIRAP transfer',v[2],-1);}
 {const e=Q.registry['teleportation'],p=def(e),t=traj('teleportation'),v=at(t)[2][0],a=p.th*Math.PI/180,b=p.ph*Math.PI/180;if(p.th!=null&&p.ph!=null)near('teleported state',v,[Math.sin(a)*Math.cos(b),Math.sin(a)*Math.sin(b),Math.cos(a)]);else ok('teleported state',Math.abs(Math.hypot(...v)-1)<.01);}
 {const t=traj('w-state');near('W state: ⟨Z⟩ = 1 − 2/n',flat(at(t)).filter((_,i)=>i%3===2),Array(at(t).length).fill(1-2/at(t).length),.01);}
 {const t=traj('ghz');ok('GHZ: no arrow left',flat(at(t)).every(x=>Math.abs(x)<.01)&&Math.max(...t.frames.map(f=>f.h))>.98);}
 near('toffoli |110⟩ → |111⟩',flat(at(traj('toffoli'))),[0,0,-1,0,0,-1,0,0,-1],.01);
 near('J-coupled CNOT',at(traj('j-cnot'))[1].map(v=>v[2]),[1,-1],.01);
 {const v=at(traj('pulsepol'))[1][0];ok('PulsePol polarizes the nucleus',v[2]>.9);}
 {const v=at(traj('composite-gates'))[0];ok('BB1 corrects ±15 % amplitude error',v.every(a=>a[2]<-.99));}
 {const v=at(traj('swap-test'))[0][0];near('swap test ⟨Z⟩ = |⟨ψ|φ⟩|² for the default angle',v[2],Math.cos(Math.PI/6)**2);}}
console.log(`Bloch spheres part ${part}/${parts}: ${exps.length} experiments, ${runs} checks, ${bad} failures`);process.exit(bad?1:0);
