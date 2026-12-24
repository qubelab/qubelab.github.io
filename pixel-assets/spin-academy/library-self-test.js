/* Run with: node pixel-assets/spin-academy/library-self-test.js
   Runs every library experiment with every option and compares key results with theory. */
'use strict';require('./physics.js');require('./library/engine.js');require('./library/sequence.js');const Q=globalThis.QSeq;
['nmr-fundamentals','nmr-transfer','nmr-2d','nmr-bio','nmr-solids','nmr-imaging','epr-cw','epr-pulsed','epr-hyperfine','epr-dipolar','qis-control','qis-gates','qis-algorithms','qis-sensing','odmr','spin-chemistry'].forEach(f=>{require('./library/notes/'+f+'.js');require('./library/'+f+'.js');});require('./library/refs.js');const LIB=Object.keys(QSeq.theory).length;require('./library/notes/foundations.js');
let bad=0,runs=0;const fail=m=>{bad++;console.error('FAIL',m);},def=e=>Object.fromEntries(e.params.map(p=>[p.key,p.options?p.options[0]:p.def]));
const run=(id,o={})=>{const e=Q.registry[id];if(!e)throw Error('missing '+id);return e.run({...def(e),...o});};
const metric=(o,s)=>{const m=o.metrics.find(([k])=>k.includes(s));if(!m)throw Error('metric '+s);return m[1];};
const near=(n,a,b,t)=>{runs++;if(!(Math.abs(a-b)<=t))fail(`${n}: ${a}, expected ${b} ± ${t}`);};
const finite=(id,o)=>{runs++;for(const p of o.plots||[])for(const s of p.series)if(!s.x.length||s.x.length!==s.y.length||!Array.from(s.x).every(Number.isFinite)||!Array.from(s.y).every(Number.isFinite))fail(id+' plot '+p.title);for(const m of o.maps||[])if(m.z.length!==m.xs.length*m.ys.length||!Array.from(m.z).every(Number.isFinite))fail(id+' map '+m.title);};
for(const e of Object.values(Q.registry)){for(const v of [{},...e.params.filter(p=>p.options).flatMap(p=>p.options.slice(1).map(o=>({[p.key]:o,...(e.presets&&e.presets.key===p.key?e.presets.values[o]:{})})))])try{finite(e.id,run(e.id,v));}catch(x){fail(`${e.id} ${JSON.stringify(v)}: ${x.message}`);}}
if(LIB!==Object.keys(Q.registry).length)fail('notes without an experiment');
{const fs=require('fs'),dir=__dirname+'/../../tutorials/',tools=fs.readdirSync(dir).filter(f=>fs.readFileSync(dir+f,'utf8').includes('data-note="'+f.slice(0,-5)+'"')).map(f=>f.slice(0,-5));runs++;if(tools.length!==Object.keys(Q.theory).length-LIB||tools.some(t=>!Q.theory[t]))fail('foundation pages and notes do not match');}
{const n=new Set(Object.keys(Q.theory));require('./library/notes/radicalpy.js');const extra=Object.keys(Q.theory).filter(k=>!n.has(k));if(extra.length!==5)fail('RadicalPy experiment guides');for(const id in Q.theory){runs++;const t=Q.theory[id];if(t.measured.length<20||!t.pros.length||!t.cons.length||[t.measured,...t.pros,...t.cons].some(x=>!/[.]$/.test(x)))fail(id+': experiment guide missing or incomplete');}for(const k of extra)delete Q.theory[k];}
// glossary: every concept compares at least two fields, every link leads to an experiment or a page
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
// every bracket must sit in a group with its partner, and every fraction, root and exponent must have the right number of parts
T('brackets',()=>{const tree=h=>{const r={t:'',c:[]},s=[r];for(const m of h.matchAll(/<(\/?)([a-z]+)([^>]*?)(\/?)>|[^<]+/g)){if(!m[2]){s.at(-1).x=m[0];}else if(m[1])s.pop();else{const n={t:m[2],a:m[3],c:[]};s.at(-1).c.push(n);if(!m[4])s.push(n);}}return r;},need={mfrac:2,msup:2,msub:2,mover:2,munder:2,msubsup:3,munderover:3},pair={'(':')','[':']','{':'}','⌊':'⌋','‖':'‖'};
 const walk=(n,q)=>{if(need[n.t]&&n.c.length!==need[n.t])fail(`brackets: ${n.t} has ${n.c.length} parts in ${q}`);n.c.forEach((k,i)=>{if(k.t==='mo'&&/^[()[\]{}‖⟨⟩⌊⌋|]$/.test(k.x)){const a=n.c[0],b=n.c.at(-1),mid=k.x==='|'&&/infix/.test(k.a),ok=n.t==='mrow'&&/prefix/.test(a.a)&&/postfix/.test(b.a)&&(pair[a.x]===b.x||'|⟨'.includes(a.x)&&'|⟩'.includes(b.x))&&/stretchy="(\w+)"/.exec(a.a)[1]===/stretchy="(\w+)"/.exec(b.a)[1];if(!ok||!(mid||i===0||i===n.c.length-1))fail(`brackets: ${k.x} without partner in ${q}`);}walk(k,q);});};
 const all=Object.values(Q.theory).flatMap(t=>t.eq.map(e=>e[0]));for(const q of [...all,'(\\frac{a}{b})^2','\\frac{1}{1+k(B)}','|ψ⟩⟨ψ|','⟨a|H|b⟩','P(x|y)','|+⟩','[^1O_2]']){runs++;walk(tree(Q.mathml(q)),q);}
 for(const [q,big] of [['(\\frac{a}{b})^2',1],['f(x) = \\frac{a}{b}',0],['|\\frac{a}{b}|',1]]){runs++;if(/stretchy="true"/.test(Q.mathml(q))!==!!big)fail('bracket size: '+q);}});
T('equation renderer',()=>{const m=Q.mathml;for(const [q,x] of [['k_BT','<msub><mi>k</mi><mi>B</mi></msub><mi>T</mi>'],['N_An^4','<msub><mi>N</mi><mi>A</mi></msub><msup><mi>n</mi><mn>4</mn></msup>'],['x_{iso}','<mi mathvariant="normal">iso</mi>'],['B_1\\text{ on}','<mtext>\u00a0on</mtext>']]){runs++;if(!m(q).includes(x))fail('equation renderer: '+q+' gives '+m(q));}});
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
T('odmr cycle',()=>near('Optical pumping steady state',run('odmr-g2',{tm:20,bg:0}).plots[0].series[0].y.at(-1),1,1e-3));
const top=(o,i=0,j=0)=>{const s=o.plots[i].series[j];return [s.x,s.y];},peak=([x,y],f=Math.max)=>x[y.indexOf(f(...y))];
T('radical pair, analytical',()=>{const o=run('delta-g-mechanism',{a1:0,a2:0,a3:0,dg:2,k:100,Bm:10}),[x,y]=top(o),B=x.at(-1),w=2*Math.PI*.002*13.99624493*B*1e3;near('Δg-only singlet yield',y.at(-1),.5+.5*1e4/(1e4+w*w),1e-6);});
T('J resonance',()=>near('S–T crossing at 2|J|',metric(run('j-resonance',{J:-15,sJ:0}),'Extremum'),30,1.4));
T('low-field CIDNP',()=>near('Field of maximum',peak(top(run('cidnp-low-field',{J:-10})),Math.min),20,1.5));
T('Kaptein',()=>{for(const b of ['Triplet','Singlet'])for(const prod of ['Recombination (cage)','Escape'])for(const dg of [3,-3])for(const a of [1.5,-1.5]){const o=run('cidnp-net',{b,prod,dg,a});runs++;if((metric(o,'Nuclear')>0)!==(metric(o,'Kaptein')[0]==='+'))fail('Kaptein rule '+[b,prod,dg,a]);}});
T('CIDEP sign',()=>{runs++;if(metric(run('cidep-rpm'),'Pattern')!=='E/A')fail('triplet precursor with J < 0 must give E/A');});
T('SCRP',()=>{const o=run('scrp-trepr',{b:'Triplet',J:-3,D:0,dg:3,a1:0,a2:0,pow:'Single orientation, pair ∥ B₀'});runs++;if(metric(o,'Polarization')!=='E/A/E/A')fail('SCRP doublets');});
T('ALC',()=>{const o=run('alc-musr');near('ALC position',metric(o,'Minimum'),metric(o,'Predicted'),1);});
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
console.log(`${Object.keys(Q.registry).length} experiments, ${runs} checks, ${bad} failures`);process.exit(bad?1:0);
