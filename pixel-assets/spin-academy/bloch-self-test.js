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
 /* Each preset as the page loads it: the chosen option together with the values it sets. A preset can
    pick a system the sequence words differently, which is how a sphere came to stand still. */
 const pre=e.presets,fixed=new Set();if(pre&&pre.values)for(const [name,vals] of Object.entries(pre.values)){sets.push({[pre.key]:name,...vals});fixed.add(JSON.stringify({[pre.key]:name,...vals}));}
 for(const s of sets){const n=e.id+' '+JSON.stringify(s),p={...base,...s};let out=null;try{out=e.run(p);}catch(x){continue;/* the page shows the message of the experiment instead */}let t;try{t=Q.trajectory(e,p,out);}catch(x){runs++;fail(n+' '+x.message);continue;}
  const seen=new Set(t.frames.map(f=>f.c));let zero=[],z=0;t.d.cols.forEach((c,i)=>{if(c.type==='step'&&!seen.has(i))zero.push(i);});if(zero.length&&Object.values(s)[0]===0)zero=[];// a loop with zero repeats is skipped
  ok(n+' unvisited '+zero,!zero.length);ok(n+' length '+t.frames.length,t.frames.length>=30&&t.frames.length<=1300);ok(n+' vectors',t.frames.every(f=>f.v.every(a=>a.every(v=>Math.hypot(...v)<1.002))));ok(n+' text',![...t.texts,t.note,...t.frames.map(f=>f.x)].some(x=>!String(x??'')&&x!==''||/undefined|NaN|Infinity|null/.test(x)));
  ok(n+' names',t.spheres.every((q,i)=>!q.names.length||q.names.length===t.frames[0].v[i].length));
  /* At the settings a visitor meets first — the defaults and each preset — something must move, or the
     page shows a sphere that looks broken. At the ends of the number ranges a still sphere can be right
     (a pulse of no angle, a sample of no polarization), so it is not checked there. */
  if(!Object.keys(s).length||fixed.has(JSON.stringify(s)))ok(n+' moves',t.frames.some(f=>f.v.some((a,k)=>a.some((v,j)=>v.some((x,d)=>Math.abs(x-t.frames[0].v[k][j][d])>1e-6)))));}}
// the 16 interactive tool pages: the last frame of every step is compared with the page's own model
const tools=()=>{['radical-physics','advanced-physics'].forEach(f=>require('./'+f+'.js'));require('./library/bloch-tools.js');const P=globalThis.QPhysics,R=globalThis.QRadical,A=globalThis.QRPAdvanced,g=o=>({num:k=>{if(!(k in o))throw Error('missing '+k);return +o[k];},str:k=>String(o[k]),on:k=>!!o[k],...o}),dir=path.join(__dirname,'../../tutorials'),older=readdirSync(dir).filter(f=>f.endsWith('.html')).map(f=>[f,readFileSync(path.join(dir,f),'utf8')]).filter(([,h])=>/bloch-overlay\.js/.test(h));
 ok('16 tool pages',older.length===16);for(const [f,h] of older){const at=['physics','library/engine','library/sequence','library/bloch','library/bloch-tools'].map(n=>h.indexOf('spin-academy/'+n+'.js'));ok(f+' script order',at.every((x,i)=>x>0&&(!i||x>at[i-1]))&&h.search(/spin-academy\/library\/(foundations|radical-pairs)\.js/)>at[4]&&h.indexOf('spin-academy/library/ui.js')>h.search(/spin-academy\/library\/(foundations|radical-pairs)\.js/));const m=/data-(spin-module|radical-module|advanced-rp)="([a-z]+)"/.exec(h);ok(f+' has a model',Q.toolBlochModules[{'spin-module':'spin','radical-module':'radical','advanced-rp':'advanced'}[m[1]]].includes(m[2]));}
 const last=(t,c)=>t.frames.filter(f=>c==null||f.c===c).at(-1),sound=(n,t)=>ok(n+' frames',t.frames.every(f=>f.v.length===t.spheres.length&&f.v.flat().every(v=>v.every(Number.isFinite)&&Math.hypot(...v)<1.002))&&!t.texts.some(x=>/undefined|NaN/.test(x)));
 // gates and pulse sequences: random programs against the page's step-by-step product
 const set={spinB:true,oa:.31,ob:-.22,j:.83,tau:.47,t1:9,t2:4,acq:6},ev=P.eig(P.hamiltonian(2,[.31,-.22],[[0,1,2,2,.83]]));let s=5;const rnd=n=>(s=(s*16807)%2147483647)%n;
 for(const gates of [true,false])for(let r=0;r<12;r++){const names=gates?['X','Y','Z','H','S','T','√X','CNOT','CZ','SWAP','√SWAP','iSWAP','delay']:['90x','90y','180x','180y','delay'],seq=Array.from({length:6},()=>({n:names[rnd(names.length)],k:rnd(2)}));let rho=gates?P.pure(2):P.thermal(2);
  for(const q of seq)if(q.n==='delay'){rho=P.evolve(rho,P.propagator(ev,.47));if(!gates)rho=P.relax(rho,2,.47,9,4);}else rho=P.evolve(rho,gates?P.gate(q.n,q.k,2):P.local(P.rotation(q.n.endsWith('x')?0:1,q.n.startsWith('90')?Math.PI/2:Math.PI),q.k,2));
  const t=Q.toolBloch('spin',gates?'gates':'pulse',g({...set,seq,from:''})),v=last(t).v,b=[0,1].map(k=>P.bloch(rho,k,2)),n=(gates?'gates ':'pulse ')+seq.map(q=>q.n+q.k);sound(n,t);
  if(gates)near(n,v.flat(2),b.flat(),1e-6);else{/* mean over the partner, weighted with its population */const w=[0,1].map(k=>(1+b[1-k][2])/2),m=v.map((a,k)=>[0,1,2].map(d=>a[0][d]*w[k]+a[1][d]*(1-w[k]))),k=Math.hypot(...m.flat())/Math.hypot(...b.flat());near(n,m.flat(),b.flat().map(x=>x*k),1e-6);ok(n+' scale',k<=10.0001);}
  ok(n+' columns',Q.diagram(Q.toolSequence(gates,seq,2)).x.length-1===seq.length);}
 {const t=Q.toolBloch('spin','gates',g({...set,seq:[{n:'H',k:0},{n:'CNOT',k:0}],from:'last'}));near('Bell state',last(t).v.flat(2),Array(6).fill(0),1e-9);ok('Bell state is shared',last(t).h>.999&&t.frames[t.start].c===0);}
 {const t=Q.toolBloch('spin','pulse',g({...set,spinB:false,t1:1e4,t2:1e4,seq:[{n:'90y',k:0},{n:'delay',k:0},{n:'180x',k:0},{n:'delay',k:0}]}));near('spin echo',last(t).v[0][0],[1,0,0],1e-3);}
 // three-channel page: weighted mean of the conditional arrows is the reduced state
 for(const experiment of ['Hahn echo','DEER (two electron echo)','Three-pulse ESEEM','ENDOR (RF echo perturbation)']){const o={experiment,a:1,b:1,c:1,tau:1.3,fixed:.3,spread:0,d:1,A:2,B:.8,nu:1.5,oa:.3,ob:-.2,t1:1e7,t2:1e7,nt2:1e7},t=Q.toolBloch('spin','three',g(o)),e=P.eig(P.hamiltonian(3,[.3,-.2,1.5],[[0,1,2,2,1],[0,2,2,2,2],[0,2,2,0,.8]]));let rho=P.thermal(3);for(const q of P.threeChannelSteps(experiment,1.3,1.3,.3)[0].steps)rho=P.evolve(rho,q.t!==undefined?P.propagator(e,q.t):P.local(P.rotation(q.ax,q.ang*Math.PI/180),q.ch,3));
  sound(experiment,t);const v=last(t).v,b=[0,1,2].map(k=>P.bloch(rho,k,3)),k=/ESEEM|ENDOR/.test(experiment)?2:1,w=(1+b[k][2])/2,m=[0,1,2].map(d=>v[0][0][d]*w+v[0][1][d]*(1-w)),c=Math.hypot(...m,...v[1][0],...v[2][0])/Math.hypot(...b.flat());near(experiment+' state',[...m,...v[1][0],...v[2][0]],b.flat().map(x=>x*c),1e-5);}
 // radical pairs: populations and electron vectors against the 4(2I+1)-dimensional model
 const rp={iso:'N14',initial:'S',site:0,B:1,gA:2.003,gB:2.002,Axy:8,Az:16,J:1,r:1.8,theta:40,k:1},two=n=>n.replace('−','-'),pct=x=>+(/singlet (\d+)/.exec(x)[1]);
 for(const iso of ['none','H1','H2'])for(const initial of ['S','T0','T+','T−','T','mixed']){const o={...rp,iso,initial,delay:.15,target:1,axis:1,angle:90},t=Q.toolBloch('radical','pulse',g(o)),m=R.model({...rp,iso,initial});let r=R.evolve(m,m.rho,.15);const a=last(t,1);sound('rp '+iso+initial,t);const mean=k=>[0,1,2].map(d=>a.v[k].reduce((q,v)=>q+v[d],0)/a.v[k].length);
  near('rp z '+iso+initial,mean(0)[2],P.expect(m.PS,r)-P.expect(m.P0,r),1e-6);const e=R.reduced(m,r);near('rp A,B '+iso+initial,[...mean(1),...mean(2)],[...P.bloch(e,0,2),...P.bloch(e,1,2)],1e-6);
  r=R.pulse(m,r,1,1,Math.PI/2);const b=last(t,2),e2=R.reduced(m,r);near('rp after pulse '+iso+initial,[0,1,2].map(d=>b.v[2].reduce((q,v)=>q+v[d],0)/b.v[2].length),P.bloch(e2,1,2),1e-6);near('rp S '+iso+initial,pct(b.x),100*P.expect(m.PS,r),.6);}
 for(const [mod,o] of [['entangle',{operation:'z',duration:2}],['isotope',{sub:'C'}],['levels',{maxB:10}],['dip',{r2:1.5,j2:10}],['three',{iso:'H1',tau:.4,mw1:1,mw2:1,rf:1,angle1:90,angle2:180,angle3:180}]])sound(mod,Q.toolBloch('radical',mod,g({...rp,...o})));
 {const t=Q.toolBloch('radical','entangle',g({...rp,operation:'z',duration:1}));near('180°z turns S into T₀',t.frames.filter(f=>/rotation/.test(t.texts[f.s])).at(-1).v[0].map(v=>v[2]),[-1,-1,-1],1e-6);}
 // Liouvillian page
 {const p={gA:2.003,gB:2.002,J:0,r:0,theta:0,B:.6,ks:.7,kt:.4,kbet:.6,kesc:.2,kD:.1,kHFC:.2},t=Q.toolBloch('advanced','kinetics',g({...p,hA:4,hB:6,duration:1})),k=A.timeKinetics(A.hamiltonian(p,[4,0,1.2],[0,0,6]),p,1,201),v=last(t);sound('kinetics',t);const surv=+/· ([\d.]+) %/.exec(v.x)[1];near('kinetics: survival',surv,100*k.surv.at(-1),.2);near('kinetics: singlet share',pct(v.x),100*k.ps.at(-1)/k.surv.at(-1),.6);}
 sound('gradient',Q.toolBloch('advanced','gradient',g({gA:2.003,gB:2.002,J:0,r:0,theta:0,B:.75,Gx:.65,span:1,A:8,k:1})));
 {const n='A,N14,10\nA,H1,8\nB,H1,5',p={gA:2.003,gB:2.002,J:0,r:0,theta:0,B:1},t=Q.toolBloch('advanced','semiclassical',g({...p,nuclei:n,draws:64,seed:503,duration:.05})),d=A.bathDraws(A.parseNuclei(n),64,503);sound('semiclassical',t);near('semiclassical mean',pct(last(t).x.replace('mean ','')),100*d.reduce((q,[a,b])=>q+A.timeSinglet(A.cEig(A.hamiltonian(p,a,b)),.05),0)/64,.6);}
 // single-spin pages
 {const t=Q.toolBloch('spin','isotopes',g({B:9.4,blochProbeTime:.002,rows:[{name:'1H',I:.5,gamma:42.577},{name:'15N',I:.5,gamma:-4.317}]})),a=2*Math.PI*42.577*9.4*.002;near('Larmor angle ¹H',last(t).v[0][0],[Math.cos(a),-Math.sin(a),0],1e-9);ok('¹⁵N starts against the field',t.frames[0].v[1][0][2]===-1);}
 {const t=Q.toolBloch('spin','polar',g({B:9.4,T:298,tmin:.1,tmax:1000,species:{name:'1H',I:.5,gamma:42.577}})),f=t.frames.find(q=>/selected/.test(t.texts[q.s]));near('Boltzmann polarization',f.v[0][0][2]*1e5,Math.tanh(6.62607015e-34*42.577e6*9.4/(2*1.380649e-23*298))*1e5,1e-3);}
 {const o={D:1200,E:150,g:2.0023,theta:0,range:5,marker:3000},t=Q.toolBloch('spin','triplet',g(o));near('triplet at zero field',t.frames[0].v[0].flat(),Array(9).fill(0),1e-9);near('triplet at 5 T: −1, 0, +1',last(t).v[0].map(v=>v[2]),[-1,0,1],1e-3);const q=t.frames.filter(f=>/microwave/.test(t.texts[f.s])).at(-1).v[0].map(v=>v[2]);ok('triplet pulse exchanges two levels',Math.abs(q[1])>.99);}
 {const o={S:.5,I:.5,gp:2.0026,gt:2.0026,ap:20,at:20,D:0,w:.3,mw:9.5,center:339,span:4},t=Q.toolBloch('spin','epr',g(o)),B=k=>{const f=t.frames.reduce((a,b)=>b.v[0][k][1]<a.v[0][k][1]?b:a);return +/([\d.]+) mT/.exec(f.x)[1];};near('EPR lines at (ν ∓ A/2)/gμB',[B(0),B(1)],[(9500-10)/(13.99624555*2.0026),(9500+10)/(13.99624555*2.0026)],.03);for(const S of [2.5,3.5])sound('EPR S='+S,Q.toolBloch('spin','epr',g({...o,S,I:2.5,D:500,center:340,span:200,w:1})));}};
// RadicalPy pages: populations S, T0, T+, T− after n steps of 5 ns, computed with the Python package radicalpy 1.0.9
// [hyperfine, J, D, B (mT), initial state, relaxation model at 4e6 s⁻¹, n, populations]
const RADICALPY=[[1.5,0,0,5,"singlet","none",40,[0.380739,0.592353,0.013454,0.013454]],
[1.5,0,0,5,"triplet","none",40,[0.20642,0.135882,0.328849,0.328849]],
[1.5,0,0,5,"triplet_plus","none",40,[0.013454,0.013454,0.973092,0.0]],
[1.5,0,0,5,"triplet_minus","none",40,[0.013454,0.013454,0.0,0.973092]],
[1.5,0,0,5,"triplet_zero","none",40,[0.592353,0.380739,0.013454,0.013454]],
[1.5,0,0,0,"singlet","none",40,[0.311591,0.22947,0.22947,0.22947]],
[1.5,0,0,0,"triplet","none",40,[0.22947,0.256843,0.256843,0.256843]],
[1.5,0,0,0,"triplet_plus","none",40,[0.22947,0.22947,0.541061,0.0]],
[1.5,0,0,0,"triplet_minus","none",40,[0.22947,0.22947,0.0,0.541061]],
[1.5,0,0,0,"triplet_zero","none",40,[0.22947,0.311591,0.22947,0.22947]],
[2.3,0.7,-1.2,3,"singlet","none",40,[0.535184,0.277422,0.174988,0.012406]],
[2.3,0.7,-1.2,3,"triplet","none",40,[0.154939,0.240859,0.275004,0.329198]],
[2.3,0.7,-1.2,3,"triplet_plus","none",40,[0.174988,0.06311,0.761901,0.0]],
[2.3,0.7,-1.2,3,"triplet_minus","none",40,[0.012406,0.00895,0.0,0.978644]],
[2.3,0.7,-1.2,3,"triplet_zero","none",40,[0.277422,0.650517,0.06311,0.00895]],
[0.8,-2,1.5,40,"singlet","none",40,[0.999605,0.000238,4.1e-05,0.000116]],
[0.8,-2,1.5,40,"triplet","none",40,[0.000132,0.333254,0.33332,0.333295]],
[0.8,-2,1.5,40,"triplet_plus","none",40,[4.1e-05,3.8e-05,0.999921,0.0]],
[0.8,-2,1.5,40,"triplet_minus","none",40,[0.000116,8.9e-05,0.0,0.999795]],
[0.8,-2,1.5,40,"triplet_zero","none",40,[0.000238,0.999635,3.8e-05,8.9e-05]],
[1.5,0.3,-0.6,5,"singlet","singlet_triplet_dephasing",40,[0.707806,0.259493,0.027247,0.005453]],
[1.5,0.3,-0.6,5,"triplet_plus","singlet_triplet_dephasing",40,[0.027247,0.024408,0.948345,0.0]],
[1.5,0.3,-0.6,5,"singlet","random_fields",40,[0.379863,0.217203,0.204987,0.197947]],
[1.5,0.3,-0.6,5,"triplet_plus","random_fields",40,[0.204987,0.205548,0.511058,0.078407]],
[1.5,0.3,-0.6,5,"singlet","t1",40,[0.447267,0.203982,0.016114,0.002957]],
[1.5,0.3,-0.6,5,"triplet_plus","t1",40,[0.016114,0.017109,0.637097,0.0]],
[1.5,0.3,-0.6,5,"singlet","t2",40,[0.458476,0.138666,0.206115,0.196743]],
[1.5,0.3,-0.6,5,"triplet_plus","t2",40,[0.206115,0.204988,0.511455,0.077443]],
[1.5,0.3,-0.6,5,"singlet","triplet_triplet_dephasing",40,[0.84116,0.12982,0.024011,0.005008]],
[1.5,0.3,-0.6,5,"triplet_plus","triplet_triplet_dephasing",40,[0.024011,0.023992,0.951997,0.0]]];
// anisotropy page: hyperfine, J, D, B, initial state, field angle, time (µs), singlet population
const FLAVIN=[[1.5,0,0,5,"singlet",0,0.2,0.727303],[1.5,0,0,5,"singlet",45,0.2,0.939675],[1.5,0,0,5,"singlet",90,0.2,0.305139],[1.5,0,0,5,"triplet_plus",0,0.2,0.013688],[1.5,0,0,5,"triplet_plus",45,0.2,0.014758],[1.5,0,0,5,"triplet_plus",90,0.2,0.207418],[2.3,0.7,-1.2,3,"singlet",0,0.2,0.756627],[2.3,0.7,-1.2,3,"singlet",45,0.2,0.661211],[2.3,0.7,-1.2,3,"singlet",90,0.2,0.599426],[2.3,0.7,-1.2,3,"triplet_plus",0,0.2,0.016611],[2.3,0.7,-1.2,3,"triplet_plus",45,0.2,0.080598],[2.3,0.7,-1.2,3,"triplet_plus",90,0.2,0.085881]];
const radicalpy=()=>{const P=globalThis.QPhysics,o=P.ops(3),I=P.eye(8),D=o[0].reduce((s,a,k)=>P.add(s,P.mul(a,o[1][k])),P.z(8)),zz=P.mul(o[0][2],o[1][2]),dz=P.scale(P.add(o[0][2],o[1][2]),.5),q4=P.scale(I,.25),ops=[P.add(q4,P.scale(D,-1)),P.add(P.add(q4,D),P.scale(zz,-2)),P.add(P.add(q4,zz),dz),P.add(P.add(q4,zz),P.scale(dz,-1))];
 for(const [hf,J,D,B,state,kind,n,want] of RADICALPY){const q={hf,J,D,B,state,k:1,T:n*.005},r=Q.radicalpyStates(q,B,kind,4,.005,n).at(-1);near(`RadicalPy ${kind} ${state} B=${B}`,want.map((_,i)=>P.expect(ops[i],r)),want,2e-6);
  const num=k=>({relaxation_rate_s:4e6,field_max_mT:B})[k],end=t=>t.frames.at(-1).v[0].reduce((s,v)=>s+v[2],0)/2;
  {const t=Q.toolBloch('radicalpy',kind==='none'?'time':'relaxation',{num,q,models:[kind]}),tr=kind==='t1'?P.tr(r):1;near(`RadicalPy page ${kind} ${state} B=${B}: S − T0 at the end`,end(t),(want[0]-want[1])/tr,2e-5);}}
 for(const [hf,J,D,B,state,th,t,want] of FLAVIN)near(`RadicalPy flavin ${state} θ=${th} D=${D}`,Q.radicalpyFlavin({hf,J,D,state},B,th,t),want,2e-5);
 // the spheres and the plots of the same page must be the same molecule
 require('./library/radicalpy.js');const plotOf=(id,o)=>{const e=Q.registry[id],r=e.run({...def(e),...o});return {m:k=>r.metrics.find(x=>x[0].startsWith(k))[1],s:r.plots[0].series};};
 for(const o of [{a:1.5,B:1},{a:1.5,B:1,J:.3,D:-1.4},{a:2,B:5,J:-.5,D:2}]){const c=plotOf('radicalpy_time',{...o,duration:.1}).s[0],r=Q.radicalpyStates({hf:o.a,J:o.J||0,D:o.D||0,B:o.B,state:'singlet'},o.B,'none',0,.01,10);r.forEach((x,i)=>near(`time page, sphere and plot, D=${o.D||0}`,P.expect(ops[0],x),(c.y||c[2])[60*i],5e-3));}
 for(const o of [{az:2,axy:.5,B:1},{az:0,axy:4,B:3,J:.4,D:-1.5}]){const r=plotOf('radicalpy_anisotropy',{...o,rate:'1 × 10⁸',nth:5,nph:4});for(const [th,k] of [[0,'Yield with the field along'],[90,'Yield with the field across']]){let y=0;const n=150,h=.1/n;for(let i=0;i<=n;i++)y+=(i&&i<n?i%2?4:2:1)*h/3*100*Math.exp(-100*i*h)*Q.radicalpyAxial({J:0,D:0,...o,state:'singlet'},o.B,th,i*h);near(`direction page, sphere and plot, θ=${th}`,y,r.m(k),2e-3);}}};
if(part===parts){tools();radicalpy();
 // Spin Academy pages take their models from bloch-models.js, the other academies from their own spheres.js (which may build on bloch-models.js)
 const own=h=>/-academy\/spheres\.js/.test(h),tool=h=>/bloch-(overlay|radicalpy)\.js/.test(h),order=(h,...l)=>l.every((x,i)=>h.includes(x)&&(!i||h.indexOf(l[i-1])<h.indexOf(x)));
 /* the 21 pages that came from the stand-alone simulations animate their spheres from bloch-tools.js, through the overlay, instead of from a bloch-models.js film */
 for(const [f,h] of pages)ok(f+' loads the Bloch scripts before ui.js',tool(h)?order(h,'library/sequence.js','library/bloch.js','library/bloch-tools.js','library/ui.js'):order(h,'library/sequence.js','library/bloch.js',...(!own(h)||h.includes('mag-academy/')?['library/bloch-models.js']:[]),...(own(h)?['-academy/spheres.js']:[]),'library/ui.js'));
 ok('17 Spin Academy pages',pages.filter(([,h])=>!own(h)&&!tool(h)).length===17);ok('6 quantum and 7 magnetoreception pages',pages.filter(([,h])=>own(h)).length===13);
 ok('21 converted simulation pages',pages.filter(([,h])=>tool(h)).length===21);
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
