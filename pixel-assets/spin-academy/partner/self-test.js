/* Checks the lab partner: node self-test.js
   QPONLY=id,id checks only those entries; QPTIME=1 reports what each entry cost, on stderr.
   Every experiment named must exist on the page claimed, every output a rule reads must be one the
   experiment produces, every rule must be able to fire, and the default run must have something to say. */
'use strict';const fs=require('fs'),vm=require('vm'),path=require('path'),T=path.join(__dirname,'../../../tutorials');
global.window={};require('./partner.js');require('./lines.js');const E=window.QPartner.lines;
let n=0,bad=0;const ok=(c,m)=>{n++;if(!c){bad++;console.log('FAIL',m);}};
const pages={};function family(page){if(pages[page])return pages[page];const h=fs.readFileSync(path.join(T,page+'.html'),'utf8'),c={console,setTimeout,performance};c.window=c.self=c.globalThis=c;vm.createContext(c);
 for(const m of h.matchAll(/<script src="([^"]+)"/g))if(!/\/(ui|partner|lines)\.js$|tutorial-theme\.js$/.test(m[1]))vm.runInContext(fs.readFileSync(path.join(T,m[1]),'utf8'),c,{filename:m[1]});
 return pages[page]=vm.runInContext('QSeq',c).families[h.match(/data-library="([^"]+)"/)[1]];}
const sentence=s=>typeof s==='string'&&s.length>25&&!/ {2}/.test(s);
/* Settings that turn on a rule which the sweeps below never meet, because it needs one exact point (a pole,
   a resonance, a quiet window in the chaos). The experiment is run there for real. */
const REACH={'struct_phasing#map-quality':[{e:45}],'em_waves#plane-wave':[{I:20}],'cell_cytoskeleton#treadmilling':[{a:1,b:5,A:10,B:.5,c:1}],'cell_transport#nuclear-transport':[{g:1},{M:10,s:'No'}],'cell_excitability#synaptic-transmission':[{p:1},{q:1,c:20}],
 'cell_membranes#bilayer-capacitance':[{V:0}],'cell_membranes#osmosis-and-volume':[{o:300}],'cell_membranes#membrane-diffusion':[{r:20,e:.01}],
 'cell_channels#channel-noise-analysis':[{N:10,b:5,n:5}],'cell_channels#selectivity':[{c:'Sodium channel',r:.5}],
 'cell_excitability#action-potential':[{I:60,d:2,N:20}],'cell_excitability#ionic-currents-in-the-spike':[{n:100,k:100}],
 'cell_excitability#propagation-speed':[{d:10,m:'Myelinated'},{d:20,m:'Myelinated',T:37}],'cell_excitability#pacemaker-rhythm':[{v:80},{f:5},{v:40},{a:0},{f:14},{r:200}],
 'cell_cytoskeleton#cilia-and-swimming':[{r:1000,v:1000}],'cell_cytoskeleton#spindle-forces':[{L:20,v:20,e:5000,n:1,F:.5}],
 'cell_mechanics#micropipette-aspiration':[{b:1.7}],'cell_mechanics#cell-migration':[{S:.05,d:3,t:10}],'cell_energetics#proton-motive-force':[{v:0,d:-1}],
 'molbio_expression#toggle-switch':[{p:100},{p:10},{p:100,s:100}],'molbio_dna#replication-origins':[{i:.0005,a:.0005,v:.5}],
 'molbio_dna#telomere-shortening':[{t:.3},{t:.4}],
 'molbio_expression#repressilator':[{n:3,b:.03,t:3000},{n:3,b:.03}],
 'molbio_proteins#charge-and-pi':[{g:7,G:5}],
 'molbio_proteins#membrane-helices':[{p:'Lysozyme (hen egg white)',t:.3},{t:1.4},{t:.8}],
 'molbio_proteins#aggregation':[{f:5},{s:0,t:100,p:1e-7}],
 'molbio_methods#elisa':[{n:.2,g:1,c:.1}],
 'molbio_methods#flow-cytometry':[{b:150}],
 'molbio_sequences#pairwise-alignment':[{a:'Distant',n:40},{a:'Closely related',t:'Local (best piece)',g:0}],
 'molbio_sequences#dotplot':[{d:0,i:0}],
 'molbio_sequences#molecular-clock':[{n:.6}],
 'molbio_cells#bacterial-growth':[{m:600,K:1000}],
 'molbio_cells#growth-laws':[{g:3,k:5}],
 'molbio_cells#receptor-occupancy':[{d:80,e:80}],
 'molbio_cells#chemotaxis':[{c:20},{c:.05}],
 'molbio_cells#apoptosis-switch':[{s:.02,b:20}],
 'molbio_cells#virus-infection':[{m:2.5}],
 'molbio_genetics#hardy-weinberg':[{n:1000,s:9}],
 'molbio_genetics#coalescent-diversity':[{b:500},{b:5000}],
 'solid_bands#square-lattice-bands':[{f:1}],'struct_crystals#unit-cells':[{c:28},{A:40,B:40,G:120},{z:2}],
 'struct_crystals#bragg-and-resolution':[{l:3,d:1},{l:3,h:40,k:40}],
 'struct_crystals#systematic-absences':[{g:'F 2 2 2'},{g:'P 1'},{g:'I 4'}],
 'struct_crystals#laue-symmetry':[{g:'Cubic (m-3m)'}],
 'struct_crystals#temperature-factors':[{q:40,Q:200,B:10}],
 'struct_crystals#diffraction-image':[{o:15},{o:3.5,c:16},{B:100}],
 'struct_crystals#powder-pattern':[{a:3,t:22}],
 'struct_phasing#phase-problem':[{f:0},{f:50},{e:60}],
 'struct_phasing#patterson-map':[{e:35,l:0},{n:8}],
 'struct_phasing#anomalous-scattering':[{a:'Sulfur (K edge)',m:60,n:20,M:15}],
 'struct_cryoem#contrast-transfer':[{a:3,z:0.1}],
 'struct_scattering#pair-distance-distribution':[{D:20}],
 'struct_scattering#scattering-with-separation':[{r:26}],
 'struct_scattering#flexible-molecules':[{a:60}],
 'struct_scattering#concentration-effects':[{c:60,k:5}],
 'struct_scattering#contrast-matching':[{B:'Protein'}],
 'struct_nmr#chemical-shift-index':[{e:1,w:1}],
 'struct_nmr#structure-bundles':[{b:1.5}],
 'struct_prediction#coevolution-signal':[{i:90,N:4}],
 'struct_prediction#model-comparison':[{t:0,e:0.3}],'struct_prediction#model-to-map':[{d:2,e:0.2}],
 'struct_analysis#secondary-structure':[{f:'Beta strand',e:1.2}],
 'struct_analysis#surface-electrostatics':[{q:0}],
 'struct_analysis#docking-scoring':[{f:0.4,e:4,r:1.5}],
 'math_calculus#orthogonal-polynomials':[{n:2,m:2}],'prot_electrostatics#electrostatic-steering':[{k:1000,z:0}],'prot_residues#transfer-free-energy':[{r:'Lys'},{r:'Gly'}],'prot_residues#helix-propensities':[{r:'Pro'},{r:'Gly'}],'prot_residues#peptide-bond-and-proline':[{d:0,r:'Aromatic'}],'prot_residues#composition-and-cost':[{c:100,v:1000}],'prot_mutations#cavity-mutations':[{f:'Val',t:'Val'}],
 'prot_variants#substitution-matrices':[{a:'Ala',b:'Ala'}],'prot_electrostatics#titratable-groups':[{g:'Lys',p:14}],'prot_electrostatics#salt-and-screening':[{z:0}],
 'prot_kinetics#two-state-kinetics':[{f:0.01,u:0.000001}],'prot_kinetics#folding-funnel':[{n:400,q:25,r:3}],'prot_kinetics#chaperone-cycle':[{f:0.5,a:0,n:200}],'prot_kinetics#activation-thermodynamics':[{c:0}],
 'prot_disorder#multisite-phosphorylation':[{n:30,t:15}],'prot_disorder#helical-bundle-design':[{n:4,r:7}],
 'md_integrators#energy-conservation':[{dt:0.02},{t:1}],'md_integrators#reversibility':[{ty:'Single (32 bit)',t:1}],'md_integrators#rigid-body':[{e:0.5,dt:0.2}],'md_integrators#langevin-splitting':[{n:3000},{g:0.02},{g:12}],
 'md_forcefields#bond-stretching':[{D:10,nu:5000,mu:2},{D:60},{T:5000}],'md_forcefields#electrostatics':[{er:2,I:0}],'md_forcefields#ewald':[{nr:0,al:6}],'md_forcefields#polarization':[{q:0}],
 'md_ensembles#thermostats':[{tau:2},{n:1000},{tau:0.04}],'md_ensembles#barostats':[{P:0.05},{P:8},{n:1200}],'md_ensembles#fluctuations':[{n:1200},{rho:0.9},{rho:0.1}],'md_ensembles#widom':[{rho:0.9},{rho:0.2}],'md_ensembles#annealing':[{N:20},{T0:15,c:18000}],
 'md_liquids#lj-fluid':[{T:2,rho:0.1},{T:3,rho:0.95},{eq:250},{T:0.2,rho:1}],'md_liquids#radial-distribution':[{T:0.5,rho:1},{rho:0.1},{T:3}],'md_liquids#melting':[{T0:0.9,T1:3,rho:0.85},{k:4},{T0:0.05}],
 'md_liquids#diffusion':[{n:1000,seed:2},{rho:0.2},{T:0.7},{eta:0.2}],'md_liquids#velocity-correlation':[{ty:'Crystal',T:0.3,rho:1.05},{ty:'Gas',T:1.5,rho:0.05},{T:3}],'md_liquids#viscosity':[{rho:0.3},{n:3000},{T:3},{tm:0.4}],
 'md_liquids#shear-flow':[{g:0.4},{g:4},{n:800},{rho:0.4}],'md_liquids#hard-spheres':[{ph:0.5},{n:300},{ph:0.02}],
 'md_freeenergy#free-energy-profile':[{a:-1,w:0.2}],'md_freeenergy#umbrella-sampling':[{w:6},{n:600},{h:1},{w:40}],'md_freeenergy#perturbation':[{k1:1}],'md_freeenergy#thermodynamic-integration':[{l:3},{T:1},{rho:0.85}],'md_freeenergy#bar':[{n:40},{k1:1}],
 'md_freeenergy#metadynamics':[{n:60},{s:0.4}],'md_freeenergy#replica-exchange':[{Tm:1.5},{R:2,Tm:20},{R:12}],'md_freeenergy#kramers':[{h:12,N:50},{h:9},{g:0.1}],'md_freeenergy#committor':[{x:0.05},{n:100}],
 'md_freeenergy#minimum-energy-path':[{c:'Off',n:8}],'md_freeenergy#accelerated-md':[{E:0},{E:10,al:1}],'md_freeenergy#adaptive-biasing-force':[{n:20000}],
 'md_analysis#ramachandran':[{aR:-10},{aL:-8},{T:150},{T:900}],'md_analysis#markov-model':[{h:10},{n:60000,q:4,h:6},{l:1}],'md_analysis#tica':[{n:20000,h:9},{l:1500},{l:200}],'md_analysis#clustering':[{k:2,g:4,s:0.8}],'md_analysis#order-parameters':[{n:5000,te:2000,seed:3}],
 'md_quantum#nuclear-quantum':[{P:2}],'md_quantum#surface-hopping':[{k:7,N:50},{k:20,C:0.02,N:300},{C:0.001,N:100}],'md_quantum#car-parrinello':[{mu:0.03,t:150},{mu:0.0001,dt:0.002}],
 'chem_stereo#disubstituted-rings':[{c:'cis',n:'1,2'}],'chem_substitution#elimination-map':[{a:84},{c:84}],'chem_reactivity#transition-state-position':[{x:0}],'chem_reactivity#nucleophile-strength':[{a:'acetate',ca:5,b:'azide',cb:0.01}],
 'chem_metabolism#glycolytic-oscillations':[{a:0.005}],'chem_metabolism#glycolysis-energetics':[{a:0.149,d:1.35},{a:0.1,d:3}],'chem_enzymes#nadh-hydride-transfer':[{h:9,l:50,d:5}],
 'ml_basics#data-leakage':[{k:'Features chosen before the split'}],'ml_basics#learning-curve':[{d:6,m:'Nearest neighbour'}],'ml_classify#logistic-regression':[{n:8,m:10,w:0.01}],
 'ml_classify#linear-discriminant':[{c:0}],'ml_probab#network-ensemble':[{M:2,a:'relu',g:0}],'ml_probab#optimal-design':[{w:'Random',n:3}],'ml_probab#multi-armed-bandit':[{b:50,c:50},{T:20,b:52},{e:0}],
 'ml_unsup#principal-components':[{a:0,b:0}],'ml_unsup#gaussian-mixture':[{d:'Two moons',k:4},{s:0.5},{n:50,k:6},{k:5}],'ml_unsup#density-clustering':[{o:0,s:0.06}],
 'ml_unsup#independent-components':[{a:'Bell-shaped noise',b:'Bell-shaped noise'}],'ml_nets#hidden-layers':[{d:'Two moons',s:0.6,L:3}],'ml_nets#learning-rate':[{l:1,h:30,o:'Momentum'},{l:1}],
 'ml_nets#skip-connections':[{t:0},{L:4,g:1.5},{L:40,g:0.6}],'ml_nets#autoencoder':[{d:'S-curve',h:2,s:0.4}],'ml_physics#equation-discovery':[{l:0.002,s:0.1,S:3}],
 'ml_physics#physics-informed-network':[{w:100},{w:0.01},{eq:'Decay'}],'ml_physics#diffusion-model':[{t:50},{T:5}],'ml_physics#boltzmann-machine':[{t:10,l:0.05},{n:50}],
 'ml_physics#spectrum-to-parameters':[{n:50,s:30},{g:2,w:6}],'ml_molecules#message-passing':[{R:0},{e:'Yes'}],'ml_molecules#learned-functional':[{N:2,n:150},{N:4}],
 'ml_molecules#where-the-model-fails':[{m:'Nearest neighbours',r:0.2,s:0.5},{n:20,k:10,r:3}],
 'math_calculus#taylor-series':[{f:'ln(1 + x)',x:1},{f:'ln(1 + x)',x:-2}],'math_calculus#complex-functions':[{f:'1/z',x:0,y:0}],
 'math_calculus#residue-theorem':[{x:-1}],'math_calculus#vector-fields':[{x:1,y:0}],'math_computing#optimizers':[{r:-1}],
 'math_differential#bifurcations':[{k:'Pitchfork (\u03bcx \u2212 x\u00b3)',m:-0.08}],'math_differential#logistic-map':[{r:3.83}],
 'math_differential#greens-function':[{g:0,v:3},{g:3}],'math_operators#random-field-relaxation':[{b:16.5}],'math_symmetry#wigner-matrices':[{m:3}],
 'math_fields#laplace-relaxation':[{m:'Over-relaxation',w:1.96}],'math_fields#split-operator':[{v:'Barrier',k:2}],'math_fields#kdv-solitons':[{a:6}],
 'stat_networks#autocatalysis-front':[{m:'A + 2 B \u2192 3 B',w:1}],'stat_networks#consecutive-reactions':[{b:1}],'stat_networks#lotka-volterra':[{K:100}],
 'stat_networks#thermal-runaway':[{t:300}],'stat_networks#turing-pattern':[{a:0.4,b:0.3}],'stat_partition#counting-states':[{n:50,m:50}],
 'stat_partition#quantum-statistics':[{k:'Bosons',d:5}],'stat_phases#percolation':[{p:0.58}],'stat_phases#regular-solution':[{x:0.205}],
 'stat_random#anomalous-diffusion':[{m:'Moves with memory (fractional)'},{m:'Moves with memory (fractional)',H:0.8},{m:'Long jumps (L\u00e9vy flights)'}],
 'stat_random#detailed-balance':[{d:0}],'stat_rates#hammett-plot':[{r:0,q:0},{r:2,q:2},{r:-2,q:-2}]};
const wired=new Set();
const ONLY=process.env.QPONLY?new Set(process.env.QPONLY.split(',')):null;
for(const [key,e] of Object.entries(E)){const id=key.slice(key.indexOf('#')+1);if(ONLY&&!ONLY.has(id)&&!ONLY.has(key))continue;const w='partner '+key;
 ok(e.page&&e.try&&e.ok&&e.start&&Array.isArray(e.rules)&&e.rules.length>=3,w+': entry is incomplete');if(!e.page)continue;
 const h=fs.readFileSync(path.join(T,e.page+'.html'),'utf8');wired.add(e.page);
 ok(h.includes('partner/partner.js')&&h.includes('partner/lines.js')&&h.includes('partner/partner.css'),w+': '+e.page+' does not load the partner');
 ok(h.indexOf('partner/partner.js')<h.indexOf('library/ui.js'),w+': the partner must load before ui.js');
 const exp=family(e.page).exps.find(x=>x.id===id);ok(exp,`${w}: ${e.page}#${id} does not exist`);if(!exp)continue;
 ok(sentence(e.ok)&&/[.!?]$/.test(e.ok),w+': the fallback line is not a sentence');
 ok(sentence(e.try)&&/^[a-z]/.test(e.try)&&/\.$/.test(e.try),w+': "try" should continue the word Try and end in a full stop');
 const P={};for(const q of exp.params)P[q.key]=q.options?q.options[0]:q.def;
 const t0=Date.now(),out=exp.run(P),cost=Date.now()-t0,m=Object.create(null);for(const [k,v] of out.metrics||[])m[k]=v;
 /* Some models take seconds a run at the ends of their ranges (Monte Carlo, variational loops,
    deep circuits), so the probe runs below are given a time budget rather than a count: whatever
    fits in a couple of seconds, plus the first run whatever it costs. */
 let spent=0;const budget=1000+6*cost;
 /* Probe runs keep a number within a few times its default: a setting at the end of its range can
    be a hundred times dearer to run (more qubits, more shots, more steps), and the sweep of
    settings above already reaches those ends with the outputs stood in for. */
 /* A setting that counts in whole steps over a short range (a base to exponentiate, a number of
    qubits or of pulses) stays whole in a probe run: a fraction can send such a model round a loop
    that never ends. Anything with a fractional end to its range is left alone, because there a
    rounded value can be the one that breaks it. */
 const whole=q=>Number.isInteger(q.def)&&Number.isInteger(q.min)&&Number.isInteger(q.max)&&q.max-q.min<=64;
 const near=(q,v)=>typeof v==='number'&&whole(q)?Math.round(v):v;
 const probe1=(S,must)=>{if(spent>budget&&!must)return null;for(const q of exp.params)S[q.key]=near(q,S[q.key]);const a=Date.now();
  try{const mm=Object.create(null);for(const [k,x] of exp.run(S).metrics||[])mm[k]=x;spent+=Date.now()-a;return [S,mm];}
  catch(err){spent+=Date.now()-a;return null;}};
 ok(Object.keys(m).length,w+': the experiment reports no outputs');
 const TSTART=Date.now();
 /* Real runs for each choice of a list-valued setting, so that rules keyed on a worded output
    (a state that is coherent or squeezed, a material that is a metal or an insulator) meet the
    words the experiment actually produces. Capped, because some of these models are slow. */
 const real=[[P,m]];
 for(const q of exp.params){if(!q.options||real.length>=9)continue;
  for(const v of q.options.slice(0,4)){if(v===P[q.key]||real.length>=9)continue;
   const r=probe1(Object.assign({},P,{[q.key]:v}));if(r)real.push(r);}}
 for(const S of REACH[key]||[]){ok(Object.keys(S).every(k=>k in P),w+': a recorded setting does not exist');
  const Q=Object.assign({},P,S),mm=Object.create(null);try{for(const [k,v] of exp.run(Q).metrics)mm[k]=v;real.push([Q,mm]);}catch(err){ok(false,w+': the experiment fails at a recorded setting');}}
 /* Both ends of every number, whatever they cost: this runs only for a rule that has not fired yet,
    and the setting that turns one on is as often the last number in the list as the first. */
 const nums=exp.params.filter(q=>!q.options).slice(0,8);
 let edged=null;const edges=()=>edged||(edged=[...nums.map(q=>[q,q.max]),...nums.map(q=>[q,q.min])]
  .map(([q,v])=>probe1(Object.assign({},P,{[q.key]:v}),true)).filter(Boolean));
 const seen=new Set();
 for(const [name,test,line] of e.rules){
  ok(name in m,`${w}: no output "${name}"`);
  ok(typeof test==='function'&&test.length>=1,w+': the test of "'+name+'" is not a function of the value');
  ok(sentence(line)&&/[.!?]$/.test(line),w+': a line is not a sentence ('+String(line).slice(0,40)+'…)');
  ok(!seen.has(line),w+': a line is repeated');seen.add(line);
  if(!(name in m))continue;
  /* a rule that can never fire, or always fires, is a mistake: try it against a spread of values and
     of settings, because many rules read a setting as well as the value */
  const v0=typeof m[name]==='number'?m[name]:1,probe=[m[name],0,1e-9,.001,.01,.05,.1,.3,.5,.9,1,1.5,2,3,10,100,1e4,1e6].flatMap(x=>typeof x==='number'?[x,x*v0||x,-x]:[x]);
  const sets=[P];for(const q of exp.params)for(const v of q.options||[q.min,(q.min+q.def)/2,q.def,(q.def+q.max)/2,q.max])sets.push(Object.assign({},P,{[q.key]:v}));
  /* a rule may read the other outputs too, so scale them as well as the one it is keyed on */
  const others=[x=>x,x=>0,x=>x*0.1,x=>x*10,()=>1,()=>0.5];
  let hit=0,miss=0;const tryIt=(v,S,mm)=>{let r;try{r=!!test(v,S,mm);}catch(err){r=false;}r?hit++:miss++;};
  for(const S of sets)for(const g of others)for(const v of probe){const mm=Object.create(null);
   for(const q in m)mm[q]=typeof m[q]==='number'?g(m[q]):m[q];mm[name]=v;tryIt(v,S,mm);}
  for(const [S,mm] of real)if(name in mm)tryIt(mm[name],S,mm);
  /* A rule may read two settings at once, which one-at-a-time sweeps never satisfy together, so try a
     fixed spread of whole settings as well. Deterministic, and no run: the outputs are synthetic here. */
  if(!hit){let r=12345;const rnd=()=>(r=(r*1103515245+12345)%2147483648)/2147483648;
   for(let i=0;i<24&&!hit;i++){const S=Object.assign({},P);
    for(const q of exp.params)S[q.key]=q.options?q.options[Math.floor(rnd()*q.options.length)]:q.min+rnd()*(q.max-q.min);
    for(const g of others)for(const v of probe){if(hit)break;const mm=Object.create(null);
     for(const q in m)mm[q]=typeof m[q]==='number'?g(m[q]):m[q];mm[name]=v;tryIt(v,S,mm);}}}
  /* Still nothing? Run the experiment at the ends of its number ranges too, which is dear enough
     to be worth doing only for a rule that has not fired yet. */
  if(!hit)for(const [S,mm] of edges())if(name in mm)tryIt(mm[name],S,mm);
  /* Last resort for a rule keyed on a worded output that needs two settings at once: run the
     experiment itself at a few whole settings, which is the only way to meet words it never
     produces one parameter at a time. Dear, so only for a rule that has not fired yet. */
  if(!hit){let r=777;const rnd=()=>(r=(r*1103515245+12345)%2147483648)/2147483648;
   for(let i=0;i<16&&!hit;i++){const S=Object.assign({},P);
    for(const q of exp.params)S[q.key]=q.options?q.options[Math.floor(rnd()*q.options.length)]:q.min+rnd()*(q.max-q.min);
    const r=probe1(S);if(!r)break;if(name in r[1])tryIt(r[1][name],S,r[1]);}}
  ok(hit,w+': the rule on "'+name+'" can never fire');ok(miss,w+': the rule on "'+name+'" always fires');}
 /* What the partner says at the starting values is written down in the entry, and checked here with
    the page's own selection logic. A changed default, here or in the experiment, breaks this: read the
    new line, make sure it is true of the new starting values, and only then write it into `start`. */
 if(process.env.QPTIME)console.error((Date.now()-TSTART)+' ms  '+id);
 const said=window.QPartner.linesFor(id,P,m,e.page).join(' ');
 /* a fallback line about the starting values must be marked as such once a setting has changed */
 if(e.own){const q=exp.params.find(x=>!x.options)||exp.params[0];if(q){const none=Object.create(null),W=Object.assign({},P,{[q.key]:q.options?q.options[1]:q.def+1});
  ok(window.QPartner.linesFor(id,W,none,e.page,exp)[0].includes('this was the start: '+e.ok),w+': the starting line is not marked after a change');
  ok(window.QPartner.linesFor(id,P,none,e.page,exp)[0]===e.ok,w+': the starting line is marked at the start');}}
 ok(said===e.start,`${w}: at the starting values it says\n    ${said}\n  but the entry claims\n    ${e.start}`);
 ok(sentence(e.start)&&/[.!?]$/.test(e.start),w+': the recorded starting line is not a sentence');}
for(const p of wired)ok(fs.readFileSync(path.join(T,p+'.html'),'utf8').includes('data-library='),p+': not an experiment page');
ok(fs.readFileSync(path.join(__dirname,'../library/ui.js'),'utf8').includes('QPartner?.react(exp,p,o)'),'ui.js does not call the partner');
console.log(`${Object.keys(E).length} experiments, ${wired.size} pages, ${n} checks, ${bad} failures`);process.exit(bad?1:0);
