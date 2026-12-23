/* Run with: node pixel-assets/spin-academy/library-self-test.js
   Runs every library experiment with every option and compares key results with theory. */
'use strict';require('./physics.js');require('./library/engine.js');const Q=globalThis.QSeq;
['nmr-fundamentals','nmr-transfer','nmr-2d','nmr-bio','nmr-solids','nmr-imaging','epr-cw','epr-pulsed','epr-hyperfine','epr-dipolar','qis-control','qis-gates','qis-algorithms','qis-sensing','odmr'].forEach(f=>require('./library/'+f+'.js'));
let bad=0,runs=0;const fail=m=>{bad++;console.error('FAIL',m);},def=e=>Object.fromEntries(e.params.map(p=>[p.key,p.options?p.options[0]:p.def]));
const run=(id,o={})=>{const e=Q.registry[id];if(!e)throw Error('missing '+id);return e.run({...def(e),...o});};
const metric=(o,s)=>{const m=o.metrics.find(([k])=>k.includes(s));if(!m)throw Error('metric '+s);return m[1];};
const near=(n,a,b,t)=>{runs++;if(!(Math.abs(a-b)<=t))fail(`${n}: ${a}, expected ${b} ± ${t}`);};
const finite=(id,o)=>{runs++;for(const p of o.plots||[])for(const s of p.series)if(!s.x.length||s.x.length!==s.y.length||!Array.from(s.x).every(Number.isFinite)||!Array.from(s.y).every(Number.isFinite))fail(id+' plot '+p.title);for(const m of o.maps||[])if(m.z.length!==m.xs.length*m.ys.length||!Array.from(m.z).every(Number.isFinite))fail(id+' map '+m.title);};
for(const e of Object.values(Q.registry)){for(const v of [{},...e.params.filter(p=>p.options).flatMap(p=>p.options.slice(1).map(o=>({[p.key]:o,...(e.presets&&e.presets.key===p.key?e.presets.values[o]:{})})))])try{finite(e.id,run(e.id,v));}catch(x){fail(`${e.id} ${JSON.stringify(v)}: ${x.message}`);}}
const T=(n,f)=>{try{f();}catch(x){fail(n+': '+x.message);}};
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
console.log(`${Object.keys(Q.registry).length} experiments, ${runs} checks, ${bad} failures`);process.exit(bad?1:0);
