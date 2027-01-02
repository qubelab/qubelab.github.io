/* Run with: node pixel-assets/spin-academy/library-self-test.js
   Runs every library experiment with every option and compares key results with theory. */
'use strict';require('./physics.js');require('./radical-physics.js');require('./advanced-physics.js');require('./library/engine.js');require('./library/sequence.js');const Q=globalThis.QSeq;
['nmr-fundamentals','nmr-transfer','nmr-2d','nmr-bio','nmr-solids','nmr-imaging','epr-cw','epr-pulsed','epr-hyperfine','epr-dipolar','qis-control','qis-gates','qis-algorithms','qis-sensing','odmr','spin-chemistry','foundations','radical-pairs','radicalpy'].forEach(f=>{require('./library/notes/'+({'radical-pairs':'foundations','foundations':'foundations','radicalpy':'radicalpy'}[f]||f)+'.js');require('./library/'+f+'.js');});require('./library/refs.js');const LIB=Object.keys(QSeq.theory).length;
let bad=0,runs=0;const fail=m=>{bad++;console.error('FAIL',m);},def=e=>Object.fromEntries(e.params.map(p=>[p.key,p.options?p.options[0]:p.def]));
const run=(id,o={})=>{const e=Q.registry[id];if(!e)throw Error('missing '+id);return e.run({...def(e),...o});};
const metric=(o,s)=>{const m=o.metrics.find(([k])=>k.includes(s));if(!m)throw Error('metric '+s);return m[1];};
const near=(n,a,b,t)=>{runs++;if(!(Math.abs(a-b)<=t))fail(`${n}: ${a}, expected ${b} ± ${t}`);};
const finite=(id,o)=>{runs++;for(const p of o.plots||[])for(const s of p.series)if(!s.x.length||s.x.length!==s.y.length||!Array.from(s.x).every(Number.isFinite)||!Array.from(s.y).every(Number.isFinite))fail(id+' plot '+p.title);for(const m of o.maps||[])if(m.z.length!==m.xs.length*m.ys.length||!Array.from(m.z).every(Number.isFinite))fail(id+' map '+m.title);};
for(const e of Object.values(Q.registry)){for(const v of [{},...e.params.filter(p=>p.options).flatMap(p=>p.options.slice(1).map(o=>({[p.key]:o,...(e.presets&&e.presets.key===p.key?e.presets.values[o]:{})})))])try{finite(e.id,run(e.id,v));}catch(x){fail(`${e.id} ${JSON.stringify(v)}: ${x.message}`);}}
if(LIB!==Object.keys(Q.registry).length)fail('notes without an experiment');
for(const id in Q.theory){runs++;const t=Q.theory[id];if(t.measured.length<20||!t.pros.length||!t.cons.length||[t.measured,...t.pros,...t.cons].some(x=>!/[.]$/.test(x)))fail(id+': experiment guide missing or incomplete');}
// glossary: every concept compares at least two fields, every link leads to an experiment or a page
/* whole numbers are marked with '#', which must never show in a label */
for(const e of Object.values(Q.registry))for(const q of e.params){runs++;if(/#/.test(q.label))fail(e.id+': # in the label '+q.label);}
{const a=Object.fromEntries([run('mary',{Bm:8}),run('mary',{Bm:68.8})].map((o,i)=>[i,metric(o,'Low-field extremum')]));near('mary: low-field extremum independent of the range',a[1],a[0],.1);}
{const G=require('./library/glossary.js'),fs=require('fs'),seen=new Set();for(const c of G.compare){runs++;if(!c.text||G.fields.some(([k])=>!c.f[k])||Object.values(c.f).filter(v=>v!=='—').length<2)fail('glossary '+c.name);if(seen.has(c.name))fail('glossary twice '+c.name);seen.add(c.name);for(const id of c.ids){const l=G.link(id);if(!fs.existsSync(__dirname+'/../../tutorials/'+l.href.split('#')[0]))fail('glossary link '+id);}}for(const c of G.bridge)if(c.text.split(' | ').length!==3)fail('glossary bridge '+c.name);for(const c of G.traps)if(c.text.split(' | ').length<2||c.text.split(' | ').some(x=>!x.includes(': ')))fail('glossary word '+c.name);const n=G.az.map(a=>a.name);if(new Set(n).size!==n.length||G.az.some(a=>a.fields.some(k=>k!=='all'&&!G.fields.some(f=>f[0]===k))))fail('glossary A–Z');}
for(const id in Q.theory){runs++;const t=Q.theory[id];if(!t||t.text.length<60||!t.eq.length)fail(id+': theory or equations missing');else{for(const [q,d] of t.eq)try{if(!d||!Q.mathml(q))fail(id+': equation '+q);}catch(x){fail(id+': '+x.message);}if(!t.ref.some(k=>Q.refs[k]))fail(id+': no reference');for(const k of t.ref)if(!Q.refs[k])fail(id+': unknown reference '+k);}}
for(const [k,r] of Object.entries(Q.refs)){runs++;if(!r.a||!r.t||!r.j||!r.y||(r.d&&!/^10\.\d{4,}\//.test(r.d)))fail('reference '+k);}
/* Sequence diagrams: every option must parse and draw, and every drawn spin echo must refocus:
   +τ before and −τ after a 180° pulse, 90° pulses store and recall, for random values of the delays. */
const EXEMPT=new Set(['solid-echo','magic-echo','quadrupole-echo','exchange-2d-deuterium','electron-nuclear-memory']); // quadrupolar or dipolar refocusing by 90° pulses; coherence stored on the nucleus
const seqStats={drawn:0,echoes:0,refocused:0,skipped:new Set()};
const refocuses=(id,seq)=>{const d=Q.parseSequence(seq),sym={},num=t=>{const js=t.replace(/\u0001\w+/g,m=>'_'+m.slice(1)).replace(/−/g,'-').replace(/·/g,'*').replace(/[₀-₉]/g,c=>'_'+(c.charCodeAt(0)-0x2080)).replace(/(\d)(?=[A-Za-zͰ-Ͽ(])/g,'$1*');if(!/^[\w\sͰ-Ͽ()+\-*/.]+$/.test(js)||/[\wͰ-Ͽ]\s+[\wͰ-Ͽ]/.test(js))return null;const e=js.replace(/[A-Za-zͰ-Ͽ][\wͰ-Ͽ]*/g,v=>sym[v]??=1+Math.random());try{const v=Function('return '+e)();return Number.isFinite(v)?v:null;}catch(x){return null;}};
 const row=d.cols.flatMap(c=>c.items).find(i=>i.kind==='echo').row;let s=1,on=false,terms=[0],stored=false,known=true,done=null;
 for(const c of d.cols){if(done!==null)break;if(c.type!=='step')continue;const it=c.items.find(i=>i.row===row);
  if(it&&it.kind==='echo'){done=known?terms:null;if(!known)return null;break;}
  if(it&&(it.kind==='pulse'||it.kind==='shape')){const g=Q.flipAngle(it.label);if(g===180)terms=terms.map(v=>-v);else if(g===90||g===45){if(!on)on=true,terms=[0];else if(!stored)stored=true;else{stored=false;terms=[...terms,...terms.map(v=>-v)];}}else return null;}
  else if(it&&['block','chirp','gate','ramp'].includes(it.kind)&&on)return null;
  if(c.delay&&on&&!stored){const v=num(c.delay);if(v===null)return null;terms=terms.map(q=>q+v);}}
 return done?done.some(v=>Math.abs(v)<1e-9):null;};
if(Q.flipAngle('π/2')!==90||Q.flipAngle('π')!==180||Q.flipAngle('90x')!==90||Q.flipAngle('X/2')!==90||Q.flipAngle('Y')!==180||Q.flipAngle('θ')!==null)fail('flip angles');
for(const e of Object.values(Q.registry)){const def=Object.fromEntries(e.params.map(p=>[p.key,p.options?p.options[0]:p.def]));if(!e.seq){fail(e.id+': no sequence');continue;}
 for(const s of new Set([{},...e.params.filter(p=>p.options).flatMap(p=>p.options.map(o=>({[p.key]:o})))].map(v=>Q.sequence(e,{...def,...v})))){runs++;try{const d=Q.diagram(s);seqStats.drawn++;if(/NaN|undefined|Infinity/.test(d.svg))fail(e.id+': bad diagram');
   for(const m of d.svg.matchAll(/data-flip="(\d+)" x="[^"]+" y="[^"]+" width="([\d.]+)"/g))if(+m[1]===180&&+m[2]<=8)fail(e.id+': 180° pulse not wider than 90°');
   if(/:@/.test(s)&&!EXEMPT.has(e.id)){seqStats.echoes++;const r=refocuses(e.id,s);if(r===null)seqStats.skipped.add(e.id);else if(!r)fail(e.id+': echo drawn away from the refocusing time: '+s);else seqStats.refocused++;}}catch(x){fail(e.id+' sequence: '+x.message);}}}
if(process.argv.includes('-v'))console.log(seqStats);
const T=(n,f)=>{try{f();}catch(x){fail(n+': '+x.message);}};
// brackets and structure of the equations of all academies: equation-self-test.js
T('equation renderer',()=>{const m=Q.mathml;for(const [q,x] of [['k_BT','<msub><mi>k</mi><mi>B</mi></msub><mi>T</mi>'],['N_An^4','<msub><mi>N</mi><mi>A</mi></msub><msup><mi>n</mi><mn>4</mn></msup>'],['x_{iso}','<mi mathvariant="normal">iso</mi>'],['B_1\\text{ on}','<mtext>\u00a0on</mtext>']]){runs++;if(!m(q).includes(x))fail('equation renderer: '+q+' gives '+m(q));}});
T('fast Rabi oscillation',()=>{const e=Q.registry['odmr-rabi'],P={};for(const q of e.params)P[q.key]=q.options?q.options[0]:q.def;for(const w1 of [5,100,1000]){runs++;const m=Object.fromEntries(e.run({...P,w1}).metrics);if(m['Best inversion']<.8||Math.abs(m['Reached at (µs)']*w1/.5-1)>.1)fail(`ν₁ = ${w1}: inversion ${m['Best inversion']} at ${m['Reached at (µs)']}`);}});
T('tiny metrics',()=>{for(const [k,v,w] of [['Dissociation constant (mol/L)',7.943282e-14,'7.943×10⁻¹⁴'],['Rate constant (1/s)',7.0811e-28,'7.081×10⁻²⁸'],['Length (m)',1.5e-9,'1.5×10⁻⁹'],['Dipole moment (D)',1.4e-13,'0'],['Net polarization of spin 1',-2.7e-17,'0'],['Rate (1/s)',0,'0']]){runs++;if(Q.fmtMetric(k,v)!==w)fail(`${k} = ${v} is shown as ${Q.fmtMetric(k,v)}`);}});
T('grover',()=>near('Grover search',metric(run('grover',{e:0}),'Success'),Math.sin(7*Math.asin(.25))**2,1e-9));
T('landau-zener',()=>near('Landau–Zener',metric(run('adiabatic-passage',{W:400}),'Numerical'),metric(run('adiabatic-passage',{W:400}),'Landau'),.01));
T('five-qubit',()=>['Five-qubit [[5,1,3]]','Steane [[7,1,3]]','Shor [[9,1,3]]'].forEach(c=>near(c+' corrects single errors',metric(run('stabilizer-codes',{c}),'Uncorrected'),0,0)));
T('vqe',()=>near('H₂ ground energy',metric(run('vqe',{n:0}),'Exact'),-1.1373,2e-4));
T('teleport',()=>near('Teleportation',metric(run('teleportation',{e:0}),'Output'),1,1e-9));
T('w',()=>near('W-state concurrence',metric(run('w-state',{n:5}),'Pairwise concurrence in W'),.4,1e-6));
T('cnot',()=>near('J-coupling CNOT',metric(run('j-cnot'),'Average gate'),1,1e-6));
T('crot',()=>near('Synchronized CROT',metric(run('crot',{w:10/Math.sqrt(3)}),'Average gate'),1,1e-6));
T('swap',()=>near('√SWAP',metric(run('exchange-swap',{n:0}),'√SWAP'),1,1e-9));
T('rb',()=>near('Randomized benchmarking',metric(run('randomized-benchmarking',{ang:0}),'Error per Clifford'),.002,2e-4));
T('cross-resonance',()=>{const o=run('cross-resonance',{w:5,J:1}),t=metric(o,'CNOT-equivalent'),s=o.plots[0].series.map(s=>{const k=Array.from(s.x).findIndex(x=>x>=t);return s.y[k];});near('Conditional rotation splits by 180°',Math.abs(s[0]-s[1]),2,.05);});
T('pulsepol',()=>near('PulsePol full transfer',Math.max(...run('pulsepol').plots[1].series[0].y),1,.01));
const preset=(id,n)=>{const v=Q.registry[id].presets.values,k=Object.keys(v).find(x=>x.includes(n));return {sys:k,...v[k]};};
T('odmr lines',()=>{const f=(n,B=0)=>run('odmr-cw',{...preset('odmr-cw',n),B}).tables[0].rows.map(r=>r[0]).sort((a,b)=>a-b);near('PL5 lower line',f('PL5')[1],1341.7,.1);near('PL5 upper line',f('PL5')[2],1374.3,.1);near('Pentacene X–Z',f('Pentacene')[2],1448.9,.1);near('V2 zero-field line',f('V2').at(-1),70,1e-6);near('NV at 5 mT',f('¹⁴N',5)[2],2870+5*13.99624493*2.0028,1e-3);});
T('odmr revival',()=>{const s=run('odmr-hahn-echo',{tm:80}).plots[1].series[0],at=x=>s.y[Array.from(s.x).findIndex(v=>v>=x)];near('¹³C revival at 2τ = 2/ν_L',at(37.36),Math.exp(-37.36/300),.03);near('Echo collapse between revivals',at(18.7),0,.1);});
T('odmr cycle without light',()=>{for(const [id,k] of [['odmr-g2','w'],['odmr-optical-cycle','kr'],['odmr-pl-field','k1']]){let m='';try{run(id,{[k]:0});}catch(e){m=e.message;}if(!/above zero/.test(m))throw Error(id+' should explain itself');}});
T('odmr cycle',()=>near('Optical pumping steady state',run('odmr-g2',{tm:20,bg:0}).plots[0].series[0].y.at(-1),1,1e-3));
const top=(o,i=0,j=0)=>{const s=o.plots[i].series[j];return [s.x,s.y];},peak=([x,y],f=Math.max)=>x[y.indexOf(f(...y))];
T('radical pair, analytical',()=>{const o=run('delta-g-mechanism',{a1:0,a2:0,a3:0,dg:2,k:100,Bm:10}),[x,y]=top(o),B=x.at(-1),w=2*Math.PI*.002*13.99624493*B*1e3;near('Δg-only singlet yield',y.at(-1),.5+.5*1e4/(1e4+w*w),1e-6);});
T('J resonance, wide sweep',()=>near('found on a coarse grid',metric(run('j-resonance',{sJ:0,Bm:2000}),'Extremum'),20,1.4));
T('Chirp echo, long pulses',()=>near('no copy of the echo',metric(run('chirp-echo',{t1:2000}),'Echo maximum'),1000,30));
T('J resonance',()=>near('S–T crossing at 2|J|',metric(run('j-resonance',{J:-15,sJ:0}),'Extremum'),30,1.4));
T('low-field CIDNP',()=>near('Field of maximum',peak(top(run('cidnp-low-field',{J:-10})),Math.min),20,1.5));
T('Kaptein',()=>{for(const b of ['Triplet','Singlet'])for(const prod of ['Recombination (cage)','Escape'])for(const dg of [3,-3])for(const a of [1.5,-1.5]){const o=run('cidnp-net',{b,prod,dg,a});runs++;if((metric(o,'Nuclear')>0)!==(metric(o,'Kaptein')[0]==='+'))fail('Kaptein rule '+[b,prod,dg,a]);}});
T('CIDEP sign',()=>{runs++;if(metric(run('cidep-rpm'),'Pattern')!=='E/A')fail('triplet precursor with J < 0 must give E/A');});
T('SCRP',()=>{const o=run('scrp-trepr',{b:'Triplet',J:-3,D:0,dg:3,a1:0,a2:0,pow:'Single orientation, pair ∥ B₀'});runs++;if(metric(o,'Polarization')!=='E/A/E/A')fail('SCRP doublets');});
const at=(s,x)=>{const k=s.x.reduce((b,v,i)=>Math.abs(v-x)<Math.abs(s.x[b]-x)?i:b,0);return s.y[k];},last=(s,f)=>{const a=s.y.slice(Math.floor(s.y.length*f));return Math.max(...a)-Math.min(...a);};
T('Averages over a spread stay decayed',()=>{/* a sum over too few values of the spread comes back into phase */near('dot, no gradient: long-time singlet',metric(run('quantum-dot-st'),'Long-time singlet probability'),.5,1e-3);for(const tm of [2,10,100])near('dot after '+tm+' µs',last(run('quantum-dot-st',{tm}).plots[0].series[0],.3),0,.1);near('dot decay, exact Gaussian',at(run('quantum-dot-st').plots[0].series[0],.02),.5+.5*Math.exp(-((2*Math.PI*13.99624493*.44*2*at({x:run('quantum-dot-st').plots[0].series[0].x,y:run('quantum-dot-st').plots[0].series[0].x},.02))**2)/2),1e-3);near('Rabi with strong noise',last(run('rabi',{s:0,a:20,tm:50,n:0}).plots[0].series[1],.3),0,.06);{const s=run('spin-pair-edmr',{dw:20,tm:1}).plots[0].series[0];near('pair EDMR',at(s,.95),at(run('spin-pair-edmr',{dw:20,tm:1.3}).plots[0].series[0],.95),.005);}});
T('Hahn echo of a wide line',()=>{const s=run('hahn-echo',{sig:2000}).plots[0].series[0];near('echo at 2τ',at(s,80),Math.exp(-80/200),1e-4);near('between pulse and echo',at(s,65),0,1e-6);});
T('J-resonance with a wide spread of J',()=>near('yield at the top, 61 values of J',metric(run('j-resonance',{sJ:5}),'Yield at extremum'),.0395,.002));
T('Free radicals after the flash',()=>{near('exact step',metric(run('transient-absorption-mfe'),'Radical yield change at end (%)'),-1.7276,.002);near('long time',metric(run('transient-absorption-mfe',{tm:50}),'Radical yield change at end (%)'),-1.59,.005);});
T('MAS powder averages',()=>{/* SU(2) steps, 120 for each rotor turn, 6000 quasi-random crystals */const c=run('cp').plots[0].series[0];near('CP at 0.05 ms',at(c,.05),.5273,.003);near('CP at 0.1 ms',at(c,.1),.6059,.004);const r=run('rotational-resonance').plots[0].series[1];near('R² at 1 ms',at(r,1),-.3135,.004);near('R² at 5 ms',at(r,5),-.1566,.006);const f=run('rfdr',{T2:100}).plots[0].series[0];near('RFDR at 1 ms',at(f,1),.4062,.004);});
T('INADEQUATE doublets are in absorption',()=>{const s=run('inadequate-1d').plots[0].series[0],a=Math.max(...s.y.map(Math.abs)),k=s.y.findIndex(v=>Math.abs(v)>.99*a),h=s.y.findIndex((v,i)=>i>k&&Math.abs(v)<a/20);near('a line falls off as 1/offset²',s.x[h]-s.x[k],4.4,2);});
T('Radical–triplet pair polarization',()=>{near('start',metric(run('cidep-rtpm'),'Polarization, n(lower) − n(upper)'),-.0612,.0008);near('large D',metric(run('cidep-rtpm',{D:50}),'Polarization, n(lower) − n(upper)'),-.000289,.00005);});
T('Concatenated drive',()=>{/* fine steps and 161 × 31 error values; with too few values a lost coherence would come back */const q=run('concatenated-drive',{tm:60}).plots[0].series;const k=q[1].x.findIndex(v=>v>=29.9999);near('coherence after 300 turns',q[1].y[k],.1900,.002);near('single drive',q[0].y[k],.00247,.003);});
T('Fast oscillations are drawn with enough points',()=>{for(const [id,o] of [['rabi',{d:100}],['odmr-ramsey',{d:200}],['quantum-dot-st',{J:500}],['dq-magnetometry',{B:500}],['quad-nutation',{w1:300,tm:200}]]){const r=run(id,o),s=r.plots[0].series.find(s=>s.style!=='dots'),y=Array.from(s.y),m=Math.max(...y)-Math.min(...y);let t=0;for(let i=1;i<y.length-1;i++)if((y[i]-y[i-1])*(y[i+1]-y[i])<0&&Math.abs(y[i+1]-y[i])>.02*m)t++;near(id+': turning points for each step',t/y.length,0,.25);}near('a note when no grid is fine enough',+/too fast to draw/.test(run('rabi',{w1:1000,tm:1000}).note),1,0);near('no note at the start',+/too fast/.test(run('rabi').note||''),0,0);});
T('Rabi far from resonance',()=>{for(const d of [50,500])near('first maximum 1/(2Ω_eff)',metric(run('odmr-rabi',{d}),'Reached'),.5/Math.hypot(5,d),.05*.5/d);});
T('ALC without a dip',()=>{if(metric(run('alc-musr',{c:'Δ₁ resonance (muon flip)',Dm:0}),'Minimum')!=='no dip in this window')throw Error('the edge of the window is no resonance');});
T('ALC',()=>{const o=run('alc-musr');near('ALC position',metric(o,'Minimum'),metric(o,'Predicted'),1);near('ALC position in a window that reaches zero field',metric(run('alc-musr',{w:5000}),'Minimum'),metric(o,'Predicted'),15);});
T('coupled protons',()=>{
 const P=globalThis.QPhysics,rows=o=>o.tables[0].rows.map(r=>[+r[1],+r[2]]),base={n:4,d1:1,d2:1.13,d3:1.21,d4:1.4,B0:9.4,J12:9,J13:9,J14:9,J23:9,J24:9,J34:9,lw:.5},o=run('coupled-protons',base),MHz=42.577*9.4,c=(1+1.13+1.21+1.4)/4;
 near('intensity sum',metric(o,'Total intensity'),4,1e-6);
 // independent route: real symmetric Hamiltonian of physics.js, equal J for every pair (method of the retired page)
 const off=[1,1.13,1.21,1.4].map(v=>(v-c)*MHz),terms=[];for(let i=0;i<4;i++)for(let k=i+1;k<4;k++)for(let a=0;a<3;a++)terms.push([i,k,a,a,9]);
 const op=P.ops(4),ev=P.eig(P.hamiltonian(4,off,terms)),mx=op.reduce((s,a)=>P.add(s,a[0]),P.z(16)),my=op.reduce((s,a)=>P.add(s,a[1]),P.z(16)),pl=mx.map((v,i)=>v+(i%2?my[i-1]:-my[i+1])),M=P.mul(P.mul(P.adj(ev.v),pl),ev.v),tr=[];
 for(let i=0;i<16;i++)for(let k=0;k<16;k++){const q=2*(i*16+k),w=(M[q]**2+M[q+1]**2)/8;if(w>1e-7)tr.push([ev.e[i]-ev.e[k],w]);}
 const q=o.plots[0].series[0];near('spectrum against the independent route',Math.max(...Array.from(q.x,(x,i)=>Math.abs(q.y[i]-tr.reduce((s,l)=>s+l[1]/(1+(2*((x-c)*MHz-l[0])/.5)**2),0)))),0,1e-5);
 near('centre of gravity',tr.reduce((s,l)=>s+l[0]*l[1],0)/4,0,1e-6);
 const e=run('coupled-protons',{...base,d2:1,d3:1,d4:1});near('equivalent protons: one line',metric(e,'Lines, exact'),1,0);
 const ab=run('coupled-protons',{n:2,d1:1,d2:1.04,J12:12}),r=rows(ab).map(v=>v[1]).sort((a,b)=>a-b),dv=.04*400.2238,C=Math.hypot(dv,12);near('AB roof effect',r[3]/r[0],(C+12)/(C-12),2e-3);});
T('compass',()=>{const y=top(run('compass-anisotropy'))[1];near('Inclination symmetry',y[0],y.at(-1),1e-9);});
T('TTA',()=>{const o=run('triplet-triplet-annihilation',{D:0,E:0});near('Pair of isotropic triplets',metric(o,'zero field'),1/18,1e-6);const q=run('triplet-triplet-annihilation',{avg:'Single orientation',Bm:10000}),y=q.plots[0].series[0].y;near('Zero field: three states with 1/3 singlet character',metric(q,'zero field'),1/12,1e-6);near('High field: two states with 1/3 and 2/3',y.at(-1),100*((.25+.4)/.75-1),.05);});
/* ---- the simulations that came from the spin and radical-pair modules --------------------------- */
T('CW EPR powder',()=>{const o=run('cw_epr'),h=6.62607015e-34,uB=9.2740100783e-24,g=metric(o,'g isotropic');
 near('resonance field',metric(o,'Nominal resonance'),9.5e9*h/(g*uB)*1e3,1e-3);
 const flat=run('cw_epr',{gp:2,gt:2,ap:0,at:0,D:0,strain:0,center:339.4}),y=flat.plots[0].series[0];
 near('isotropic g gives one line at the nominal field',y.x[y.y.indexOf(Math.max(...y.y))],metric(flat,'Nominal resonance'),.05);});
T('magnetic isotopes',()=>{const o=run('magnetic_isotopes');near('¹H at 9.4 T',metric(o,'frequency here'),42.5774785*9.4,.01); /* the stored γ is rounded */
 near('¹H receptivity',metric(o,'receptivity'),.999885,1e-6);near('hydrogen has two magnetic isotopes',metric(o,'Magnetic isotopes listed'),2,0);});
T('thermal polarization',()=>{const o=run('thermal_polarization'),k=1.380649e-23,h=6.62607015e-34,Temp=Q.registry.thermal_polarization.params.find(p=>p.key==='T').def;
 near('Boltzmann electron polarization',metric(o,'Signed polarization'),-Math.tanh(h*metric(o,'Larmor frequency')*1e6/(2*k*Temp)),1e-9);
 near('ppm matches the polarization',metric(o,'Magnitude (ppm)'),Math.abs(metric(o,'Signed polarization'))*1e6,1e-6);
 near('¹H is the reference',metric(run('thermal_polarization',{species:'1H'}),'Frequency relative'),1,1e-12);});
T('triplet zero-field splitting',()=>{const o=run('triplet_zfs');
 near('the three zero-field gaps add up',metric(o,'1→2')+metric(o,'2→3'),metric(o,'1→3'),1e-9);
 const iso=run('triplet_zfs',{D:0,E:0});near('no splitting without D and E',metric(iso,'Zero-field 1→3'),0,1e-9);});
T('three-channel laboratory',()=>{const flat=run('three_channel',{A:0,B:0,nu:0,t1:1e6,t2:1e6});
 near('no modulation without a coupling and without relaxation',metric(flat,'Modulation depth'),0,1e-6);
 const off=run('three_channel',{mw1:'Off',mw2:'Off',rf:'Off'});near('nothing is detected with every channel off',metric(off,'Signal at the final delay'),0,1e-12);});
T('pulse sequences',()=>{const o=run('pulse_sequences',{example:'Hahn echo',t1:1e9,t2:1e9,offset:.3,tau:1});
 near('the echo refocuses the offset',metric(o,'Signal at the start of acquisition'),metric(run('pulse_sequences',{example:'Hahn echo',t1:1e9,t2:1e9,offset:0,tau:1}),'Signal at the start of acquisition'),1e-9);});
T('quantum gates',()=>{const o=run('quantum_gates');near('a Bell pair is pure',metric(o,'Purity'),1,1e-9);
 near('and maximally entangled',metric(o,'Concurrence'),1,1e-9);near('with two equal outcomes',metric(o,'Largest probability'),.5,1e-9);});
T('radical pair levels',()=>{const o=run('rp_energy');near('two electrons and one ¹⁴N',metric(o,'Hilbert dimension'),12,0);
 near('exchange splitting',metric(o,'Exchange splitting'),2,1e-9);
 near('singlet and triplet yields add to one',metric(o,'Singlet yield')+metric(o,'Triplet yield'),100,1e-9);
 near('no spread without couplings',metric(run('rp_energy',{Axy:0,Az:0,J:0,r:0}),'Zero-field spread'),0,1e-9);});
T('radical pair entanglement',()=>{near('a singlet pair starts with perfect fidelity',metric(run('rp_entanglement'),'fidelity at t = 0'),1,1e-9);
 near('and a triplet pair with none',metric(run('rp_entanglement',{initial:'Triplet T₀'}),'fidelity at t = 0'),0,1e-9);});
T('pulsed radical pair',()=>{near('a 360° pulse changes nothing',metric(run('rp_pulse',{angle:360}),'Change made by the pulse'),0,1e-9);
 near('and no pulse changes nothing',metric(run('rp_pulse',{angle:0}),'Change made by the pulse'),0,1e-9);});
T('pulsed RYDMR',()=>{const big=x=>Math.abs(metric(run('pulsed-rydmr',x),'Largest change of the yield')),t90=250/(28.0249514*2),few={B1:20,tp:t90/10};
 near('a 180° pulse on both electrons does far less than a 90° pulse',big({...few,tp:2*few.tp})/big(few),0,.05);
 near('and the default pulse is close to 90°',metric(run('pulsed-rydmr'),'Flip angle'),90,5);});
T('menus',()=>{const st=f=>metric(run('state-tomography',{mix:0,n:100000,...f}),'Fidelity');for(const o of ['|0⟩','|+⟩','|+i⟩','Custom'])near('a known state '+o,st({st:o}),1,.01);
 const row=o=>run('state-tomography',{st:o,mix:0,n:100000}).plots[0].series[0].y;near('|0⟩ points along z',row('|0⟩')[2],1,1e-9);near('|+i⟩ points along y',row('|+i⟩')[1],1,1e-9);
 for(const F of Object.values(Q.families))for(const e of F.exps)for(const q of e.params)if(q.options&&(q.options.some(o=>!o.trim()||/^.?⟩/.test(o))||new Set(q.options).size<q.options.length))fail('broken menu '+e.id+' '+q.key+': '+q.options.join(' / '));});
T('RFDR zero-quantum relaxation',()=>{const last=T2=>run('rfdr',{T2}).plots[0].series[0].y;if(JSON.stringify(Array.from(last(.5)))===JSON.stringify(Array.from(last(50))))fail('T₂ has no effect');});
T('magnetic isotope effect',()=>{const R=globalThis.QRadical,o=run('rp_isotopes');
 near('the coupling scales with γ',metric(o,'Signed scaling'),R.isotopes.H2.gamma/R.isotopes.H1.gamma,1e-9);
 near('¹²C carries no coupling',metric(run('rp_isotopes',{sub:'¹³C → ¹²C'}),'Signed scaling'),0,1e-9);});
T('exchange and dipolar coupling',()=>{const o=run('rp_dipolar');near('no dipolar coupling at r = 0',metric(o,'Dipolar d (MHz)'),0,1e-9);
 near('the dipolar coupling follows 1/r³',metric(run('rp_dipolar',{r2:2}),'at r₂'),metric(run('rp_dipolar',{r2:4}),'at r₂')*8,1e-6);});
T('three-channel radical pair',()=>{near('no RF effect without a nuclear spin',metric(run('rp_three_channel',{iso:'¹²C'}),'Largest RF effect'),0,1e-9);
 near('and none with the channel off',metric(run('rp_three_channel',{rf:'Off'}),'Largest RF effect'),0,1e-9);});
T('semiclassical radical pair',()=>{const o=run('rp_semiclassical',{draws:64});
 near('the bath is read as written',metric(o,'Nuclei in the bath'),3,0);near('two electrons',metric(o,'Electron Hilbert dimension'),4,0);
 near('the standard error falls as 1/√N',metric(run('rp_semiclassical',{draws:256}),'standard error')*2,metric(run('rp_semiclassical',{draws:1024}),'standard error')*4,.002);});
T('radical pair reaction network',()=>{const o=run('rp_advanced_kinetics');
 near('every pair ends in one of the four channels',metric(o,'Sum of the channels'),1,1e-9);
 const esc=run('rp_advanced_kinetics',{ks:0,kt:0,kbet:0});near('only escape is left when the other rates are zero',metric(esc,'Escape'),1,1e-9);});
T('radical pairs in a gradient',()=>{const o=run('rp_gradient',{Gx:0,Gy:0});
 near('a flat field gives a flat image',metric(o,'Contrast of the image'),0,1e-9);
 near('and no change across the sample',metric(o,'Signal change across x'),0,1e-9);});
/* ---- the five RadicalPy pages, now browser-local ------------------------------------------------ */
T('RadicalPy levels',()=>{const split=run('radicalpy_levels',{a:0,D:1,maxB:.1,field:0});near('the dipolar coupling splits T₀ from T₊ and T₋ by D',metric(split,'Zero-field spread'),28.025,1e-6);
 const o=run('radicalpy_levels'),G=28.025;near('eight levels',metric(o,'Levels'),8,0);
 near('the zero-field spread is the hyperfine coupling',metric(o,'Zero-field spread'),1.5*G,1e-9);
 near('the Zeeman splitting follows the field',metric(o,'Zeeman splitting at the mark'),G*(5/2)/2.5,1e-9);});
T('First minimum of the singlet population',()=>{/* half a turn at the hyperfine frequency: 1/(2a) */for(const duration of [.1,.3,1,5])near('time in a window of '+duration+' µs',metric(run('radicalpy_time',{duration}),'Time of that'),.5/metric(run('radicalpy_time'),'Hyperfine coupling'),2e-5);});
T('RadicalPy time evolution',()=>{const o=run('radicalpy_time');near('a singlet pair starts in the singlet',metric(o,'Singlet at t = 0'),1,1e-9);
 near('a T₀ pair does not',metric(run('radicalpy_time',{initial:'Triplet T₀'}),'Singlet at t = 0'),0,1e-9);
 near('the lifetime is 1/k',metric(o,'Lifetime (µs)'),1/metric(o,'Recombination rate'),1e-12);});
T('RadicalPy MARY',()=>{const o=run('radicalpy_mary');
 /* one spin-½ nucleus, recombination much slower than the hyperfine coupling: 5/8 at zero field, 1/2 at high field */
 near('zero-field singlet yield of a one-proton pair',metric(o,'Yield at zero field'),5/8,2e-3);
 near('high-field singlet yield',metric(run('radicalpy_mary',{maxB:50}),'Yield at the highest field'),.5,2e-3);
 near('no field effect without a hyperfine coupling',metric(run('radicalpy_mary',{a:0}),'Field effect'),0,1e-9);});
T('RadicalPy anisotropy',()=>{near('an isotropic coupling has no direction',metric(run('radicalpy_anisotropy',{az:1,axy:1}),'Anisotropy'),0,1e-9);
 const o=run('radicalpy_anisotropy');near('the anisotropy is the spread of the yields',metric(o,'Largest yield')-metric(o,'Smallest yield'),metric(o,'Anisotropy')/100,1e-9);});
T('RadicalPy relaxation',()=>{/* values from a separate Liouville-space calculation */const fast=run('radicalpy_relaxation',{rate:'1 × 10⁸'}),d=run('radicalpy_relaxation');near('random fields',metric(d,'Yield with random fields'),.30891,1e-5);near('dephasing',metric(d,'Yield with singlet'),.39339,1e-5);near('fast reaction',metric(fast,'Yield with random fields'),.6245,1e-4);near('window does not matter',metric(run('radicalpy_relaxation',{duration:.5}),'Yield with random fields'),.30891,1e-5);
 const o=run('radicalpy_relaxation',{relax:'1 × 10⁵'});
 near('slow relaxation moves the yield a little',metric(o,'Yield with random fields'),.38849,1e-5);
 const f=run('radicalpy_relaxation');runs++;if(!(metric(f,'Yield with random fields')<metric(f,'Yield without relaxation')))fail('relaxation should move the yield towards 1/4');});
T('extreme settings stay readable',()=>{const all=(id,o)=>run(id,o).plots.every(q=>q.series.every(s=>s.y.length&&Array.from(s.y).every(Number.isFinite)));
 for(const [id,o] of [['power-saturation',{T1:10000}],['heisenberg-limit',{tau:590100}],['rf-magnetic-field-effect',{b:'Triplet',a1:0}]]){runs++;if(!all(id,o))fail(id+': empty or endless curve');}
 near('SECSY: exchange makes all peaks equal, however weak',metric(run('secsy',{T1:.05,Tm:41.5,k:13}),'Outer cross'),1,1e-6);
 near('SECSY: T₁ does not change the ratio',metric(run('secsy',{T1:1}),'Adjacent cross'),metric(run('secsy',{T1:30}),'Adjacent cross'),1e-9);});
try{const v=metric(run('cpmg-dispersion',{kex:31900,pB:25.44,dw:8065,R2:.5254,T:402.8}),'Rex at lowest νCPMG (s⁻¹)');near('CPMG: a very fast decay stays finite',v,6804,3);}catch(x){fail('CPMG: '+x.message);}
console.log(`${Object.keys(Q.registry).length} experiments, ${runs} checks, ${bad} failures`);process.exit(bad?1:0);
