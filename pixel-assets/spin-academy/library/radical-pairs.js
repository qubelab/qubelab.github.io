/* The nine Radical Pair Academy simulations in the library format: six exact small-pair modules
   (energy levels, time evolution and entanglement, pulses, isotopes, exchange and dipolar coupling,
   three-channel pulses) and three larger ones (semiclassical bath, reaction network, field gradient). */
(()=>{'use strict';const {plot,map,lin,fmt}=QSeq,Q=QSeq.Q,R=(typeof window==='undefined'?globalThis:window).QRadical,P=(typeof window==='undefined'?globalThis:window).QRPAdvanced,
 {scale,add,mul,adj,tr,expect,evolve,eig}=Q;
const ISOKEY={'¹⁴N':'N14','¹H':'H1','²H':'H2','¹³C':'C13','¹⁵N':'N15','¹²C':'C12','No nucleus':'none'},
 INITKEY={'Singlet':'S','Triplet T₀':'T0','Triplet T₊':'T+','Triplet T₋':'T−','Triplet mixture':'T','Uncorrelated mixture':'mixed'},
 ISO=Object.keys(ISOKEY).join('|'),INIT=Object.keys(INITKEY).join('|'),
 common='preset:Illustrative system=Flavin–Trp inspired (one ¹⁴N)|Flavin–Trp inspired (one ¹H)|Exchange-coupled pair|Two-electron Δg model|Triplet-born pair; iso:Explicit nucleus='+ISO+'; site:Nucleus coupled to=Radical A|Radical B; initial:Electronic precursor='+INIT+'; B:Magnetic field (mT):1:0:1000; gA:g factor A:2.003:1:3; gB:g factor B:2.002:1:3; Axy:A⊥ (MHz):8:-500:500; Az:A∥ (MHz):16:-500:500; J:Exchange J (MHz):1:-500:500; r:Distance r (nm, 0 = off):0:0:100; theta:Dipolar angle (°):0:0:180; k:Common reaction rate k (µs⁻¹):1:0.001:1000',
 /* the illustrative systems of the original pages, unchanged */
 presetValues={'Flavin–Trp inspired (one ¹⁴N)':['N14',8,16,2.003,2.002,1,0,0,'S'],'Flavin–Trp inspired (one ¹H)':['H1',12,12,2.003,2.002,1,0,0,'S'],
  'Exchange-coupled pair':['H1',5,8,2.003,2.002,4,3,30,'S'],'Two-electron Δg model':['none',0,0,2.003,2.002,0,0,0,'S'],'Triplet-born pair':['N14',8,16,2.003,2.002,1,0,0,'T0']},
 presetKeys=['iso','Axy','Az','gA','gB','J','r','theta','initial'],
 label=(key,v)=>key==='iso'?Object.keys(ISOKEY).find(k=>ISOKEY[k]===v):key==='initial'?Object.keys(INITKEY).find(k=>INITKEY[k]===v):v,
 presets={key:'preset',values:Object.fromEntries(Object.entries(presetValues).map(([k,v])=>[k,Object.fromEntries(presetKeys.map((q,i)=>[q,label(q,v[i])]))]))};
const pars=p=>{const q={iso:ISOKEY[p.iso],initial:INITKEY[p.initial],site:p.site==='Radical B'?1:0};for(const k of ['B','gA','gB','Axy','Az','J','r','theta','k'])q[k]=p[k];
 if(q.r>0&&q.r<.5)throw Error('The distance must be zero (off) or at least 0.5 nm.');return q;};
const model=p=>R.model(pars(p)),pc=y=>100*y,
 base=(m,y)=>[['Hilbert dimension',m.n],['Lifetime (µs)',1/m.p.k],['Dipolar d (MHz)',m.d],['Singlet yield (%)',pc(y.S)],['Triplet yield (%)',pc(y.T)]],
 fieldGrid=maxB=>Q.fieldGrid(maxB,201),
 sampled=(duration,fmax,min=201,cap=2001)=>{const want=Math.max(min,Math.ceil(8*duration*fmax)+1);return {x:lin(0,duration,Math.min(want,cap)),warn:want>cap};},
 timeGrid=(m,duration)=>sampled(duration,Math.max(...m.ev.e)-Math.min(...m.ev.e)),
 popNames=['Singlet','T₀','T₊','T₋'],
 probs=(m,r)=>[m.PS,m.P0,m.Pp,m.Pm].map(X=>expect(X,r)),
 slow='The sampling limit has been reached, so the fastest coherence may be under-resolved: shorten the time window or lower the field.';

/* ---- 1. Energy levels ----------------------------------------------------------------------- */
const E1=QSeq.family('rp-energy',{title:'Radical Pair Energy Levels',tag:'SPIN CHEMISTRY',blurb:'Where the singlet and triplet levels of a radical pair sit, and where they cross as the field is raised.',
 model:'Exact diagonalization of the full radical-pair Hamiltonian — Zeeman terms with separate g factors, one explicit hyperfine-coupled nucleus, isotropic exchange and a secular dipolar term — at each field. Singlet character is the diagonal element of the singlet projector in the eigenbasis.'});
E1('rp_energy','Radical Pair Energy Levels','light:=excitation+B₀:/swept+levels:!E(B₀)','Follow every level of the pair as the field grows, and see which of them keep any singlet character.',
 common+'; maxB:Maximum field (mT):10:0.001:1000',
 p=>{const q=pars(p),x=fieldGrid(p.maxB),ms=x.map(B=>R.model({...q,B})),m=model(p),y=R.yields(m),
  levels=Array.from({length:m.n},(_,k)=>['E'+(k+1),x,ms.map(a=>a.ev.e[k])]),
  chars=Array.from({length:m.n},(_,k)=>['E'+(k+1),x,ms.map(a=>mul(mul(adj(a.ev.v),a.PS),a.ev.v)[2*(k*a.n+k)])]),
  gap=Math.max(...ms[0].ev.e)-Math.min(...ms[0].ev.e);
  return {metrics:[...base(m,y),['Zero-field spread (MHz)',gap],['Exchange splitting 2J (MHz)',2*p.J]],
   note:'At low field the singlet and the three triplet levels lie within a hyperfine coupling of each other and mix freely; as the field grows T₊ and T₋ move away and only S and T₀ are left to mix.',
   plots:[plot('Radical-pair eigenenergies','Field (mT)','Energy / h (MHz)',levels,{marker:p.B}),
    plot('Singlet character of each eigenstate','Field (mT)','Singlet weight',chars,{ymin:0,ymax:1,marker:p.B})]};},presets);

/* ---- 2. Entanglement and time evolution ----------------------------------------------------- */
const E2=QSeq.family('rp-entanglement',{title:'Radical Pair Entanglement',tag:'SPIN CHEMISTRY',blurb:'Singlet fidelity, purity and an entanglement witness of a pair that is mixing and reacting.',
 model:'Exact propagation of the pair density matrix under the full Hamiltonian from the chosen precursor, with an optional ideal pulse on radical A first. The concurrence lower bound 2Fs − 1 and the reduced electronic purity are read from the same state.'});
E2('rp_entanglement','Radical Pair Entanglement','light:pair_formed |t| pair:!fidelity_and_concurrence','Watch the singlet fidelity and the entanglement of a pair decay and revive as the two radicals evolve.',
 common+'; operation:Initial operation=None|180° x on A|180° z on A|90° y on A; duration:Time window (µs):2:0.001:100',
 p=>{const m=model(p),op={'None':null,'180° x on A':0,'180° z on A':2,'90° y on A':1}[p.operation];
  if(op!==null)m.rho=R.pulse(m,m.rho,0,op,p.operation.startsWith('90')?Math.PI/2:Math.PI);
  const s=timeGrid(m,p.duration),x=s.x,rows=x.map(t=>{const r=R.evolve(m,m.rho,t),f=expect(m.PS,r),e=R.reduced(m,r);
   return [f,Math.max(0,2*f-1),tr(mul(e,e)),2*Math.hypot(e[2*6],e[2*6+1])];}),y=R.yields(m);
  return {metrics:[...base(m,y),['Singlet fidelity at t = 0',rows[0][0]],['Lowest singlet fidelity',Math.min(...rows.map(a=>a[0]))],['Largest concurrence bound',Math.max(...rows.map(a=>a[1]))]],
   note:'A singlet-born pair starts maximally entangled; the hyperfine field of the nucleus turns that entanglement into populations and back, and the reaction removes what it finds in the singlet state.',
   plots:[plot('Singlet fidelity and entanglement witness','Time (µs)','Dimensionless',
    [['Singlet fidelity',x,rows.map(a=>a[0])],['Concurrence lower bound',x,rows.map(a=>a[1])],['Electron reduced purity',x,rows.map(a=>a[2])],['2|ρ(αβ,βα)|',x,rows.map(a=>a[3])]],{ymin:0,ymax:1})],
   ...(s.warn?{note:slow}:{})};},presets);

/* ---- 3. Microwave pulse on a reacting pair --------------------------------------------------- */
const E3=QSeq.family('rp-pulse',{title:'Pulsed Radical Pair',tag:'SPIN CHEMISTRY',blurb:'One microwave pulse during the life of a pair, and the reaction yield it changes.',
 model:'Exact propagation to the pulse, an ideal rotation on the chosen radical, then propagation of the remaining pairs; the yield is the Haberkorn singlet product integrated over the whole lifetime.'});
E3('rp_pulse','Pulsed Radical Pair',p=>`light:pair_formed |${fmt(p.delay)}_µs| MW_${p.target==='Radical B'?'B':'A'}:${String(p.angle).replace('-','−')}${'xyz'['xyz'.indexOf(p.axis)]} yield:!Φ__S`,
 'Fire a microwave pulse at a pair that is already reacting and measure how much the product yield moves.',
 common+'; delay:Pulse delay (µs):0.15:0:100; angle:Pulse angle (°):180:-720:720; target:Microwave target=Radical A|Radical B; axis:Pulse axis=x|y|z; scan:Maximum pulse delay (µs):2:0.001:100',
 p=>{const m=model(p),site=p.target==='Radical B'?1:0,ax='xyz'.indexOf(p.axis),
  steps=t=>[{delay:t},{site,axis:ax,angle:p.angle}],orig=R.yields(m),res=R.sequence(m,steps(p.delay)),
  s=sampled(p.scan,Math.max(...m.ev.e)-Math.min(...m.ev.e)),x=s.x,ys=x.map(t=>R.sequence(m,steps(t)).S);
  return {metrics:[...base(m,res),['Yield without the pulse (%)',pc(orig.S)],['Change made by the pulse (%)',pc(res.S-orig.S)],['Pairs still alive at the pulse (%)',pc(Math.exp(-m.p.k*p.delay))],
    ['Largest change over the scan (%)',pc(Math.max(...ys.map(v=>Math.abs(v-orig.S))))]],
   note:s.warn?slow:'A pulse can only change the yield of the pairs that are still alive when it arrives, so the effect fades with the delay even when the spin physics would allow more.',
   plots:[plot('Reaction-yield-detected pulse delay scan','Pulse delay (µs)','Singlet product yield',
    [['With the microwave pulse',x,ys],['No pulse',x,x.map(()=>orig.S)]],{ymin:0,ymax:1,marker:p.delay})]};},presets);

/* ---- 4. Magnetic isotope effect -------------------------------------------------------------- */
const E4=QSeq.family('rp-isotopes',{title:'Magnetic Isotope Effect',tag:'SPIN CHEMISTRY',blurb:'Swap one isotope for another and the chemistry changes, because the hyperfine coupling scales with the magnetic moment.',
 model:'The hyperfine couplings are scaled by the ratio of the gyromagnetic ratios of the two isotopes, keeping everything else fixed; yields come from the same exact Haberkorn treatment at each field.'});
E4('rp_isotopes','Magnetic Isotope Effect','light:=excitation+B₀:/swept+yield:!Φ(B₀)','Replace ¹H by ²H, ¹⁴N by ¹⁵N or ¹³C by ¹²C and watch the whole field response change.',
 common+'; sub:Substitution=¹H → ²H|¹⁴N → ¹⁵N|¹³C → ¹²C; maxB:Maximum field (mT):10:0.001:1000',
 p=>{const q=pars(p),fam=({'¹H → ²H':['H1','H2'],'¹⁴N → ¹⁵N':['N14','N15'],'¹³C → ¹²C':['C13','C12']})[p.sub],
  ref=R.isotopes[fam[0]],x=fieldGrid(p.maxB),
  at=(iso,B)=>{const f=R.isotopes[iso].gamma/ref.gamma;return R.yields(R.model({...q,iso,B,Axy:q.Axy*f,Az:q.Az*f})).S;},
  curves=fam.map(iso=>x.map(B=>at(iso,B))),
  effect=Math.max(...curves[0].map((v,i)=>Math.abs(v-curves[1][i])));
  return {metrics:[['Reference isotope',ref.label],['Substituted isotope',R.isotopes[fam[1]].label],['Signed scaling of A',R.isotopes[fam[1]].gamma/ref.gamma],
    ['Largest yield difference (%)',pc(effect)],['Difference at the chosen field (%)',pc(at(fam[1],p.B)-at(fam[0],p.B))],['Zero-field yield, reference (%)',pc(curves[0][0])],['Zero-field yield, substituted (%)',pc(curves[1][0])]],
   note:'The substitution family overrides the nucleus chosen above. Nothing about the chemistry changes except the nuclear magnetic moment, and yet the product yield does: this is the magnetic isotope effect.',
   plots:[plot('Singlet yield of each isotope','Field (mT)','Singlet product yield',fam.map((a,i)=>[R.isotopes[a].label,x,curves[i]]),{ymin:0,ymax:1}),
    plot('Field effect measured from zero field','Field (mT)','ΔΦS',fam.map((a,i)=>[R.isotopes[a].label,x,curves[i].map(v=>v-curves[i][0])]))]};},presets);

/* ---- 5. Exchange and dipolar coupling --------------------------------------------------------- */
const E5=QSeq.family('rp-dipolar',{title:'Exchange & Dipolar Coupling',tag:'SPIN CHEMISTRY',blurb:'What the two couplings between the radicals do to the field response, and how they can cancel.',
 model:'The same exact pair model is solved with four sets of couplings and over the angle of the inter-radical axis. The dipolar term is the full tensor, with d = 52.04 (g_A g_B / g_e²) / r³ MHz nm³, and the exchange term is isotropic.'});
E5('rp_dipolar','Exchange & Dipolar Coupling','light:=excitation+B₀:/swept+yield:!Φ(B₀)','Compare a pair with no coupling, with exchange, and with a dipolar partner at two distances.',
 common+'; maxB:Maximum field (mT):10:0.001:1000; r2:Comparison distance (nm):1.5:0.5:100; j2:Comparison exchange (MHz):10:-500:500',
 p=>{const q=pars(p),x=fieldGrid(p.maxB),
  cases=[['Selected system',q],['No electron–electron coupling',{...q,r:0,J:0}],['Changed distance',{...q,r:p.r2}],['Changed exchange',{...q,J:p.j2}]],
  ys=cases.map(([name,v])=>[name,x,x.map(B=>R.yields(R.model({...v,B})).S)]),
  theta=lin(0,180,91),r=q.r||p.r2,ori=theta.map(t=>R.yields(R.model({...q,theta:t,r})).S),m=model(p);
  return {metrics:[...base(m,R.yields(m)),['Dipolar coupling at r₂ (MHz)',R.model({...q,r:p.r2}).d],
    ['Yield range over the angle (%)',pc(Math.max(...ori)-Math.min(...ori))],['Magic angle yield (%)',pc(R.yields(R.model({...q,theta:Math.acos(1/Math.sqrt(3))*180/Math.PI,r})).S)]],
   note:'Exchange and the dipolar coupling both hold the singlet and triplet levels apart, so each can suppress the field effect; at the magic angle the secular dipolar term vanishes and the pair behaves as if it had no partner.',
   plots:[plot('Exchange and dipolar effects on the field response','Field (mT)','Singlet yield',ys,{ymin:0,ymax:1}),
    plot('Orientation of the inter-radical axis','Dipolar angle (°)','Singlet yield',[['r = '+fmt(r)+' nm',theta,ori]],{ymin:0,ymax:1})]};},presets);

/* ---- 6. Three-channel pulses on a pair --------------------------------------------------------- */
const E6=QSeq.family('rp-three-channel',{title:'Three-Channel Radical Pair',tag:'SPIN CHEMISTRY',blurb:'Microwaves on both radicals and radio waves on the nucleus, read out as a reaction yield.',
 model:'Exact propagation with ideal rotations on radical A, radical B and the nucleus around a variable interpulse delay; the yield is the Haberkorn singlet product of the whole sequence.'});
E6('rp_three_channel','Three-Channel Radical Pair',p=>`light:pair_formed ${p.mw1==='On'?`MW1:${String(p.angle1).replace('-','−')}x `:''}|τ| ${[p.mw2==='On'&&`MW2:${String(p.angle2).replace('-','−')}x`,p.rf==='On'&&!/^(No nucleus|¹²C)$/.test(p.iso)&&`RF:${String(p.angle3).replace('-','−')}x`].filter(Boolean).join('+')} |τ| yield:!Φ__S`,
 'Pulse the two radicals and their nucleus in turn, and measure the reaction yield left behind.',
 common+'; mw1:MW1 on radical A=On|Off; mw2:MW2 on radical B=On|Off; rf:RF on the nucleus=On|Off; angle1:MW1 rotation (°):90:-720:720; angle2:MW2 rotation (°):180:-720:720; angle3:RF rotation (°):180:-720:720; tau:Maximum interpulse delay (µs):1:0.001:100',
 p=>{const m=model(p),rfOn=p.rf==='On'&&m.iso.I>0;
  const s=sampled(2*p.tau,Math.max(...m.ev.e)-Math.min(...m.ev.e)),x=s.x.map(t=>t/2),
   steps=(t,rf)=>[{site:0,angle:p.mw1==='On'?p.angle1:0},{delay:t},{site:1,angle:p.mw2==='On'?p.angle2:0},...(rf&&rfOn?[{site:2,angle:p.angle3}]:[]),{delay:t}],
   on=x.map(t=>R.sequence(m,steps(t,true)).S),off=x.map(t=>R.sequence(m,steps(t,false)).S),
   diff=on.map((v,i)=>v-off[i]);
  return {metrics:[...base(m,R.yields(m)),['Largest RF effect (%)',pc(Math.max(...diff.map(Math.abs)))],['Yield at the longest delay (%)',pc(on.at(-1))]],
   note:s.warn?slow:rfOn?'The radio-frequency pulse only reaches the electrons through the nucleus they are coupled to, so the difference between the two traces is a measure of that hyperfine coupling.':'This nucleus has no spin, so the radio-frequency channel has nothing to turn and the two traces lie on top of one another.',
   plots:[plot('MW1 → delay → MW2 and RF → delay → reaction','Interpulse delay (µs)','Singlet yield',[['RF on',x,on],['RF off',x,off]],{ymin:0,ymax:1}),
    plot('Effect of the radio-frequency pulse','Interpulse delay (µs)','ΔΦS',[['RF on − off',x,diff]])]};},presets);

/* ---- 7. Semiclassical bath -------------------------------------------------------------------- */
const advCommon='gA:g factor · radical A:2.003:1:3; gB:g factor · radical B:2.002:1:3; J:Exchange J / h (MHz):0:-100:100; r:Distance (nm, 0 = no dipole):0:0:100; theta:Dipolar axis angle (°):0:0:180',
 advBase=p=>{const v={gA:p.gA,gB:p.gB,J:p.J??0,r:p.r??0,theta:p.theta??0,B:p.B??0};if(v.r>0&&v.r<.5)throw Error('The dipolar distance must be zero (off) or at least 0.5 nm.');return v;},
 rateParams='ks:Singlet-product rate kS (µs⁻¹):0.7:0:50; kt:Triplet-product rate kT (µs⁻¹):0.4:0:50; kbet:Singlet back electron transfer kBET (µs⁻¹):0.6:0:50; kesc:Spin-independent escape kesc (µs⁻¹):0.2:0:50; kD:Dipolar-modulation dephasing kD (µs⁻¹):0:0:50; kHFC:Random-field relaxation kHFC (µs⁻¹):0:0:50',
 rateValues=p=>({ks:p.ks,kt:p.kt,kbet:p.kbet,kesc:p.kesc,kD:p.kD,kHFC:p.kHFC}),
 baths={'¹⁴N and ¹H on A, ¹H on B':'A,N14,10\nA,H1,8\nB,H1,5','One ¹H on each radical':'A,H1,10\nB,H1,10',
  'Four nuclei, two on each radical':'A,N14,10\nA,H1,8\nB,N14,6\nB,H1,5','A single ¹⁴N on A':'A,N14,10','Eight small ¹H couplings':'A,H1,4\nA,H1,3\nA,H1,2.5\nA,H1,2\nB,H1,4\nB,H1,3\nB,H1,2.5\nB,H1,2'};
QSeq.rpBaths=baths; /* the Bloch readout reads the chosen bath by its label */
const E7=QSeq.family('rp-semiclassical',{title:'Semiclassical Radical Pair',tag:'SPIN CHEMISTRY',blurb:'Many nuclei replaced by one random field each, so a realistic pair becomes a calculation that finishes.',
 model:'Each nucleus contributes an independent isotropic Gaussian quasi-static hyperfine field of variance A²I(I+1)/3; only the two electrons are propagated quantum mechanically. The reported error is a Monte Carlo standard error, not an experimental uncertainty.'});
E7('rp_semiclassical','Semiclassical Radical Pair','light:=excitation+B₀:/swept+yield:!Φ(B₀)','Give each radical a random nuclear field, average over many draws, and recover the MARY curve of a pair with many nuclei.',
 advCommon+'; bath:Nuclear bath=¹⁴N and ¹H on A, ¹H on B|One ¹H on each radical|Four nuclei, two on each radical|A single ¹⁴N on A|Eight small ¹H couplings; maxB:Maximum sweep B (mT):5:0.1:30; B:Time-trace field B (mT):1:0:30; k:Common Haberkorn rate k (µs⁻¹):1:0.001:30; draws#:Overhauser samples:256:2:1024; seed#:Random seed:503:1:999999; duration:Time window (µs):1.5:0.05:10',
 p=>{const q=advBase(p),nuc=P.parseNuclei(baths[p.bath]),draws=P.bathDraws(nuc,p.draws,p.seed),
  x=Q.fieldGrid(p.maxB,61),res=x.map(B=>P.ensemble({...q,B},draws,p.k)),
  evs=draws.map(([a,b])=>P.cEig(P.hamiltonian(q,a,b))),
  want=Math.max(201,Math.ceil(8*p.duration*Math.max(...evs.map(v=>v.e[3]-v.e[0])))+1),nt=Math.min(want,2001),
  time=lin(0,p.duration,nt),curve=new Array(nt).fill(0);
  for(const ev of evs)time.forEach((t,i)=>{curve[i]+=P.timeSinglet(ev,t)/draws.length;});
  const y=P.ensemble(q,draws,p.k),zero=res[0].mean,top=res.at(-1).mean;
  return {metrics:[['Nuclei in the bath',nuc.length],['Monte Carlo samples',draws.length],['Yield at the selected field',y.mean],['Monte Carlo standard error',y.se],
    ['Field effect over the sweep (%)',100*(top-zero)],['Electron Hilbert dimension',4]],
   note:want>2001?slow:'Replacing every nucleus by one random static field costs nothing in Hilbert space and still gives the right width and shape of the MARY curve; what it loses is the quantum beats of a single nucleus.',
   plots:[plot('Semiclassical MARY curve','B (mT)','Singlet reaction yield',[['Ensemble ΦS',x,res.map(r=>r.mean)]],{ymin:0,ymax:1}),
    plot('Singlet probability of the surviving pairs','Time (µs)','PS(t), decay removed',[['Ensemble PS(t)',time,curve]],{ymin:0,ymax:1})]};});

/* ---- 8. Reaction network ----------------------------------------------------------------------- */
const E8=QSeq.family('rp-advanced-kinetics',{title:'Radical Pair Reaction Network',tag:'SPIN CHEMISTRY',blurb:'Four competing channels — singlet product, back transfer, triplet product and escape — from one Liouvillian.',
 model:'Haberkorn loss kS PS, kBET PS and kT PT with spin-independent escape, plus positive Lindblad terms for random local fields (kHFC) and a modulated dipolar tensor (kD). Yields are the exact stationary solution of the Liouvillian; the traces are its time dependence.'});
E8('rp_advanced_kinetics','Radical Pair Reaction Network','light:pair_formed |t| products:!Φ__S,_Φ__T,_escape','Let the pair choose between four fates and watch the magnetic field change the balance.',
 advCommon+'; B:Selected B field (mT):0.6:0:20; maxB:Field sweep upper bound (mT):4:0.1:20; hA:Hyperfine x-field at A (MHz):4:-100:100; hB:Hyperfine z-field at B (MHz):6:-100:100; '+rateParams+'; duration:Time trace (µs):2:0.05:8',
 p=>{const q={...advBase(p),...rateValues(p)},fields=Q.fieldGrid(p.maxB,801),a=[p.hA,0,p.hA*.3],b=[0,0,p.hB],
  solver=P.kineticSolver(q),H=P.hamiltonian(q,a,b),ev=P.cEig(H),res=solver(H),
  scan=fields.map(B=>solver(P.hamiltonian({...q,B},a,b))),
  want=Math.max(201,Math.ceil(8*p.duration*(ev.e[3]-ev.e[0]))+1),trace=P.timeKinetics(H,q,p.duration,Math.min(want,2001)),
  span=Math.max(...scan.map(y=>y.S))-Math.min(...scan.map(y=>y.S));
  return {metrics:[['Singlet product ΦS',res.S],['Back transfer ΦBET',res.BET],['Triplet product ΦT',res.T],['Escape Φescape',res.escape],
    ['Sum of the channels',res.total],['Field effect on ΦS (%)',100*span]],
   note:'Every pair ends in one of four places, and the sum of the four is always one; the magnetic field does not change the chemistry, only which door the pair leaves by.',
   plots:[plot('Product yields against magnetic field','B (mT)','Branching fraction',
     [['Singlet product',fields,scan.map(y=>y.S)],['Singlet back transfer',fields,scan.map(y=>y.BET)],['Triplet product',fields,scan.map(y=>y.T)],['Escape',fields,scan.map(y=>y.escape)]],{ymin:0,ymax:1,marker:p.B}),
    plot('Surviving radical-pair populations','Time (µs)','Unconditional population',
     [['Singlet population',trace.t,trace.ps],['Triplet population',trace.t,trace.pt],['Total survival',trace.t,trace.surv]],{ymin:0,ymax:1}),
    plot('Product formed so far','Time (µs)','Yield formed',[['All channels',trace.t,trace.product]],{ymin:0,ymax:1})]};});

/* ---- 9. Field gradient --------------------------------------------------------------------------- */
const E9=QSeq.family('rp-gradient',{title:'Radical Pairs in a Field Gradient',tag:'SPIN CHEMISTRY',blurb:'A magnetic gradient across a sample turns the magnetic field effect into a picture.',
 model:'B(x, y) = B₀ + Gx x + Gy y with the singlet yield solved exactly at each field. The intensity proxy is I/I₀ = 1 + α[ΦS(B) − ΦS(B₀)]; each pixel is averaged over its own area, so features narrower than a pixel are blurred as in a real image, while the line scan is not.'});
E9('rp_gradient','Radical Pairs in a Field Gradient','light:=excitation+B₀:/gradient+yield:!Φ(x)','Put a gradient across the sample and read the magnetic field effect as a line scan and an image.',
 advCommon+'; B:Central field B₀ (mT):0.75:0:10; Gx:Gradient Gx (mT/mm):0.65:-5:5; Gy:Gradient Gy (mT/mm):0.1:-5:5; span:Half-width of the sample (mm):1:0.1:10; A:Local hyperfine field A (MHz):8:-100:100; k:Common rate k (µs⁻¹):1:0.001:30; gain:Optical transduction gain α:0.8:-5:5',
 p=>{const q=advBase(p),hA=[p.A,0,p.A*.2],hB=[0,0,-p.A*.75],
  ref=P.singletYield(P.hamiltonian(q,hA,hB),p.k),signal=B=>1+p.gain*(P.singletYield(P.hamiltonian({...q,B},hA,hB),p.k)-ref),
  x=lin(-p.span,p.span,401),line=x.map(v=>signal(p.B+p.Gx*v)),
  grid=lin(-p.span,p.span,25),half=p.span/24,reach=(Math.abs(p.Gx)+Math.abs(p.Gy))*(p.span+half),low=p.B-reach,
  bs=lin(low,p.B+reach,2001),mapped=bs.map(signal),
  lookup=B=>{const t=(B-low)/(2*reach||1)*(bs.length-1),i=Math.max(0,Math.min(bs.length-2,Math.floor(t)));return mapped[i]+(mapped[i+1]-mapped[i])*(t-i);},
  sub=[-.8,-.4,0,.4,.8].map(v=>v*half),
  pixel=(px,py)=>{let s=0;for(const u of sub)for(const v of sub)s+=lookup(p.B+p.Gx*(px+u)+p.Gy*(py+v));return s/25;},
  data=grid.flatMap(y=>grid.map(v=>pixel(v,y))),
  minB=p.B-(Math.abs(p.Gx)+Math.abs(p.Gy))*p.span,maxB=p.B+(Math.abs(p.Gx)+Math.abs(p.Gy))*p.span;
  return {metrics:[['Central ΦS',ref],['Lowest field in the sample (mT)',minB],['Highest field in the sample (mT)',maxB],
    ['Signal change across x (%)',100*(Math.max(...line)-Math.min(...line))],['Pixels in the preview',grid.length+' × '+grid.length],['Contrast of the image (%)',100*(Math.max(...data)-Math.min(...data))]],
   note:'The chemistry reports the field it sits in, so a gradient writes the field onto the sample; the width of the magnetic field effect, not the gradient alone, sets how finely the picture can resolve.',
   plots:[plot('Line scan across the sample (y = 0)','x position (mm)','Normalized fluorescence proxy',[['I(x) / I(centre)',x,line]])],
   maps:[map('Predicted image in the gradient','x position (mm)','y position (mm)',grid,grid,data)]};});
})();
