/* The seven original Spin Academy module simulations, in the library format:
   CW EPR powder spectra, the magnetic-isotope atlas, thermal polarization, triplet zero-field splitting,
   the three-channel pulse laboratory, pulse sequences and quantum gates. Each page holds one experiment. */
(()=>{'use strict';const {plot,map,lin,fmt}=QSeq,Q=QSeq.Q,{scale,add,mul,eye,z,tr,expect,evolve,local,rotation,eig,propagator,hamiltonian,thermal,pure,relax,bloch,gate,ops,norm,lor}=Q;
const rad=x=>x*Math.PI/180,MU=13.99624555;

/* ---- 1. CW EPR powder spectroscopy -------------------------------------------------------- */
const eprPresets={'Carbon radical':[.5,.5,2.0026,2.0026,20,20,0,.3,0,9.5,340,20],'Nitroxide':[.5,1,2.002,2.009,100,18,0,.35,0,9.5,339,25],'Thiyl radical':[.5,0,2.04,2.008,0,0,0,.6,0,9.5,335,40],'Cu(II)':[.5,1.5,2.25,2.06,540,60,0,1.4,0,9.5,320,120],'Mn(II)':[2.5,2.5,2.002,2.002,250,250,150,1,30,9.5,340,130],'Gd(III)':[3.5,0,1.99,1.99,0,0,1000,2,200,9.5,340,180],'Vanadyl':[.5,3.5,1.93,1.98,500,180,0,1,0,9.5,348,180]};
const eprKeys=['S','I','gp','gt','ap','at','D','w','strain','mw','center','span'];
const E1=QSeq.family('cw-epr',{title:'CW EPR Powder Spectroscopy',tag:'EPR',blurb:'Axial g and hyperfine anisotropy, zero-field splitting, strain and broadening in a field-swept powder spectrum.',
 model:'H/h = (μB/h) B·g·S + D[Sz² − S(S+1)/3]. Exact electron-only eigenenergies and transverse transition strengths are calculated on a field grid at each sampled orientation; resonance fields are found by interpolation and carry the 1/(dν/dB) field-sweep intensity factor. Hyperfine is first-order with one nucleus and axial collinear tensors.'});
E1('cw_epr','CW EPR Powder Spectroscopy','MW:=CW+B₀:/swept+signal:!absorption','Sweep the field through a frozen solution and watch the powder pattern build from every molecular orientation at once.',
 'preset:Example species=Carbon radical|Nitroxide|Thiyl radical|Cu(II)|Mn(II)|Gd(III)|Vanadyl; S:Electron S:0.5:0.5:3.5; I:Nuclear I:0.5:0:3.5; gp:g ∥:2.0026:0.1:5; gt:g ⊥:2.0026:0.1:5; ap:A ∥ (MHz):20:-2000:2000; at:A ⊥ (MHz):20:-2000:2000; D:Axial D (MHz):0:-10000:10000; w:Linewidth FWHM (mT):0.3:0.01:100; strain:D strain σ (MHz):0:0:5000; mw:Microwave (GHz):9.5:0.01:100; center:Sweep centre (mT):340:0:10000; span:Full sweep span (mT):20:0.1:10000; display:Display=Absorption|First derivative',
 p=>{const mw=p.mw*1000,lo=Math.max(0,p.center-p.span/2),hi=p.center+p.span/2,points=Math.min(4001,Math.max(1001,Math.ceil(4*(hi-lo)/p.w)+1)),
  r=Q.eprPowder({S:p.S,I:p.I,gp:p.gp,gt:p.gt,ap:p.ap,at:p.at,D:p.D,strain:p.strain,w:p.w,mw,lo,hi,points}),giso=(p.gp+2*p.gt)/3,abs=p.display==='Absorption';
  if(!r.y.some(v=>v>0))throw Error('No allowed resonance within reach of this field window.');
  const y=norm(abs?r.y:r.dy),peak=r.x[r.y.indexOf(Math.max(...r.y))],
   half=(()=>{const m=Math.max(...r.y),i=r.y.findIndex(v=>v>=m/2),j=r.y.length-1-[...r.y].reverse().findIndex(v=>v>=m/2);return r.x[j]-r.x[i];})();
  return {metrics:[['g isotropic',giso],['Nominal resonance (mT)',mw/(MU*giso)],['A ∥ in field units (mT)',p.ap/(MU*p.gp)],['Strongest line at (mT)',peak],['Width of the pattern (mT)',half]],
   note:(hi-lo)/(points-1)>p.w/3?'The field grid is coarse next to the linewidth, so narrow peaks may be under-resolved: reduce the sweep span or raise the linewidth.':
    Math.max(Math.abs(p.ap),Math.abs(p.at))*Math.max(p.I,.5)>.1*mw?'The hyperfine coupling is not small next to the microwave quantum, so the first-order hyperfine treatment is inaccurate here.':
    'Every orientation of the molecule contributes a line at its own field; the peaks of the pattern mark the principal values of g, and the absorption is what a slow field sweep records.',
   plots:[plot('CW powder EPR','Field (mT)','Normalized signal',[[p.display,r.x,y]])]};},
 {key:'preset',values:Object.fromEntries(Object.entries(eprPresets).map(([k,v])=>[k,Object.fromEntries(eprKeys.map((q,i)=>[q,v[i]]))]))});

/* ---- 2. The magnetic isotope atlas --------------------------------------------------------- */
const isotopes=[['H',1,.5,42.577,99.9885],['H',2,1,6.536,.0115],['He',3,.5,-32.434,.000137],['Li',6,1,6.266,7.59],['Li',7,1.5,16.546,92.41],['B',10,3,4.575,19.9],['B',11,1.5,13.663,80.1],['C',13,.5,10.708,1.07],['N',14,1,3.077,99.636],['N',15,.5,-4.317,.364],['O',17,2.5,-5.774,.038],['F',19,.5,40.078,100],['Na',23,1.5,11.262,100],['Si',29,.5,-8.465,4.685],['P',31,.5,17.251,100],['S',33,1.5,3.272,.75],['Cl',35,1.5,4.177,75.76],['Cl',37,1.5,3.477,24.24],['Br',79,1.5,10.705,50.69],['Br',81,1.5,11.538,49.31],['I',127,2.5,8.577,100]];
const elements=[...new Set(isotopes.map(a=>a[0]))];
const E2=QSeq.family('magnetic-isotopes',{title:'Magnetic Isotopes',tag:'NMR',blurb:'Which isotopes carry spin, how fast they precess, and how much of each element is magnetic.',
 model:'Tabulated spin quantum numbers, gyromagnetic ratios and natural abundances; the Larmor frequency is |γ/2π| B. Receptivity relative to ¹H is (γ/γH)³ I(I+1)/0.75 × abundance.'});
E2('magnetic_isotopes','Magnetic Isotopes','B₀:=static_field+I:=Larmor_precession+NMR:!ν__L','Choose an element and read the spin, the precession frequency and the natural abundance of each of its magnetic isotopes.',
 'element:Element=H|He|Li|B|C|N|O|F|Na|Si|P|S|Cl|Br|I; B:Magnetic field (T):9.4:0:100',
 p=>{const items=isotopes.filter(a=>a[0]===p.element),f=items.map(a=>Math.abs(a[3])*p.B),
  rec=a=>Math.abs(a[3]/42.577)**3*(a[2]*(a[2]+1)/.75)*(a[4]/100),best=items.reduce((a,b)=>rec(b)>rec(a)?b:a);
  return {metrics:[['Magnetic isotopes listed',items.length],['Most receptive',best[1]+best[0]],['Its frequency (MHz)',Math.abs(best[3])*p.B],['Its receptivity vs ¹H',rec(best)],['¹H frequency here (MHz)',42.577*p.B]],
   note:'The frequency of a nucleus is set by its gyromagnetic ratio alone; what makes an isotope easy or hard to see is that ratio cubed, times the spin factor, times how much of it nature provides.',
   tables:[{title:'Magnetic isotopes of '+p.element,head:['Isotope','I','γ/2π (MHz/T)','Natural abundance (%)','|ν| at this field (MHz)','Receptivity vs ¹H'],
    rows:items.map((a,i)=>[a[1]+a[0],a[2],a[3],a[4],f[i],rec(a)])}],
   plots:[plot('Larmor frequency of each isotope','Mass number','Frequency (MHz)',[[p.element,items.map(a=>a[1]),f,'stick']],{ymin:0}),
    plot('Receptivity relative to ¹H','Mass number','Relative receptivity',[['Natural abundance included',items.map(a=>a[1]),items.map(rec),'stick']],{ymin:0})]};});

/* ---- 3. Thermal polarization --------------------------------------------------------------- */
const spinList=[['e',.5,-28024.951],...isotopes.map(a=>[a[1]+a[0],a[2],a[3]])];
const E3=QSeq.family('thermal-polarization',{title:'Thermal Spin Polarization',tag:'NMR',blurb:'How few spins actually line up with the field, and how that changes with field, temperature and species.',
 model:'Exact Boltzmann polarization of an isolated spin: P = Σ m exp(−mħγB/kT) / (I Σ exp(−mħγB/kT)), with the sign of γ retained. No relaxation, sample or line shape is modelled.'});
E3('thermal_polarization','Thermal Spin Polarization','B₀:=static_field+bath:=thermal_equilibrium+signal:!P','Count the surplus of spins pointing along the field at a given field and temperature, for an electron or any magnetic nucleus.',
 'species:Spin species=e|1H|2H|3He|6Li|7Li|10B|11B|13C|14N|15N|17O|19F|23Na|29Si|31P|33S|35Cl|37Cl|79Br|81Br|127I; B:Field B₀ (T):9.4:0:100; T:Temperature (K):298:0.01:2000; tmin:Minimum temperature (K):0.1:0.001:1000; tmax:Maximum temperature (K):1000:0.01:10000',
 p=>{const a=spinList.find(s=>s[0]===p.species),P=Q.polarization(a[1],a[2],p.B,p.T);
  if(p.tmax<=p.tmin)throw Error('The maximum temperature must exceed the minimum.');
  const x=lin(Math.log10(p.tmin),Math.log10(p.tmax),201),show=[...new Set([p.species,'e','1H','13C','15N','2H'])].map(s=>spinList.find(q=>q[0]===s));
  return {metrics:[['Signed polarization',P],['Magnitude (ppm)',Math.abs(P)*1e6],['Larmor frequency (MHz)',Math.abs(a[2])*p.B],['Frequency relative to ¹H',Math.abs(a[2])/42.577],['Spins to turn over for equal numbers, per million',Math.abs(P)*1e6/2]],
   note:'At room temperature and a high field only some tens of nuclei in a million take part in the signal; an electron, with a ratio 658 times larger, is far ahead of any nucleus.',
   plots:[plot('Thermal polarization against temperature','log₁₀ temperature (K)','log₁₀ |P|',show.map(s=>[s[0],x,x.map(t=>Math.log10(Math.max(1e-18,Math.abs(Q.polarization(s[1],s[2],p.B,10**t)))))]),{marker:Math.log10(p.T)})]};});

/* ---- 4. Triplet zero-field splitting ------------------------------------------------------- */
const E4=QSeq.family('triplet-zfs',{title:'Triplet Zero-Field Splitting',tag:'EPR',blurb:'The three levels of a triplet state, split without any field at all, and how a field moves them.',
 model:'Exact diagonalization of H/h = D[Sz² − 2/3] + E(Sx² − Sy²) + (g μB/h) B·S for S = 1 at one orientation of the field in the zero-field axis frame.'});
E4('triplet_zfs','Triplet Zero-Field Splitting','light:flash+MW:=CW+B₀:/swept+signal:!absorption','Set the axial and rhombic splitting of a triplet and follow its three levels as the field grows.',
 'D:Axial D (MHz):1200:-10000:10000; E:Rhombic E (MHz):150:-10000:10000; g:g factor:2.0023:0.1:5; theta:Field angle (degrees):35:0:180; range:Field sweep max (T):0.15:0.0001:5; marker:Marker (mT):25:0:5000',
 p=>{if(p.marker>p.range*1000)throw Error('The marker must lie inside the field sweep.');
  const th=rad(p.theta),x=lin(0,p.range*1000,301),y=x.map(b=>Q.triplet(p.D,p.E,p.g,b/1000,th)),
   zero=Q.triplet(p.D,p.E,p.g,0,th),m=Q.triplet(p.D,p.E,p.g,p.marker/1000,th);
  return {metrics:[['Zero-field 1→2 (MHz)',zero[1]-zero[0]],['Zero-field 1→3 (MHz)',zero[2]-zero[0]],['Zero-field 2→3 (MHz)',zero[2]-zero[1]],['Marker 1→2 (MHz)',m[1]-m[0]],['Marker 2→3 (MHz)',m[2]-m[1]],['D in field units (mT)',p.D/(MU*p.g)]],
   note:'Two electrons that feel each other split their triplet into three levels before any magnet is switched on; D measures how far apart the pair is on average, and E how far the arrangement is from axial.',
   plots:[plot('Spin-1 eigenenergies','Field (mT)','E/h (MHz)',[0,1,2].map(i=>['Level '+(i+1),x,y.map(a=>a[i])]),{marker:p.marker}),
    plot('Transition frequencies','Field (mT)','Frequency (MHz)',[['1 → 2',x,y.map(a=>a[1]-a[0])],['2 → 3',x,y.map(a=>a[2]-a[1])],['1 → 3',x,y.map(a=>a[2]-a[0])]],{marker:p.marker})]};});

/* ---- 5. Three-channel pulse laboratory ----------------------------------------------------- */
const sampled=(duration,fmax,min=121,cap=601)=>{const want=Math.max(min,Math.ceil(8*duration*fmax)+1);return {x:lin(0,duration,Math.min(want,cap)),warn:want>cap};};
const kraus=(rho,n,k,t,T1,T2)=>{const A=Math.exp(-t/T1),B=Math.exp(-t*Math.max(0,1/T2-1/(2*T1))),u=.55,mk=(a,b,c,d)=>Float64Array.of(a,0,b,0,c,0,d,0),
 ks=[scale(mk(1,0,0,Math.sqrt(A)),Math.sqrt(u)),scale(mk(0,Math.sqrt(1-A),0,0),Math.sqrt(u)),scale(mk(Math.sqrt(A),0,0,1),Math.sqrt(1-u)),scale(mk(0,0,Math.sqrt(1-A),0),Math.sqrt(1-u))];
 let r=z(2**n);for(const K of ks)r=add(r,evolve(rho,local(K,k,n)));return add(scale(r,(1+B)/2),scale(evolve(r,local(Q.Z,k,n)),(1-B)/2));};
const E5=QSeq.family('three-channel',{title:'Three-Channel Pulse Laboratory',tag:'EPR',blurb:'Two electrons and a nucleus, three pulse channels, and the echoes of Hahn, DEER, ESEEM and ENDOR from one Hamiltonian.',
 model:'Exact 8 × 8 density-matrix propagation of two electrons and one nucleus with offsets, a secular dipolar coupling and secular plus pseudosecular hyperfine terms. Pulses are ideal rotations on the chosen channel; relaxation is a T₁/T₂ Kraus channel on each electron and a dephasing map on the nucleus. Phase cycles of the stimulated echo are summed with their signs.'});
E5('three_channel','Three-Channel Pulse Laboratory',p=>{const names=['MW1','MW2','RF'],ch=[p.mw1,p.mw2,p.rf];
  return [...Q.threeChannelSteps(p.experiment,p.tau,p.tau,p.fixed)[0].steps.map(s=>s.t!==undefined?`|${fmt(s.t)}_µs|`:ch[s.ch]==='On'?`${names[s.ch]}:${s.ang}${s.ax?'y':'x'}`:''),
   names[p.detect.startsWith('Observer')?0:p.detect.startsWith('Partner')?1:2]+':!⟨σ'+(p.detect.endsWith('Y')?'y':'x')+'⟩'].filter(Boolean).join(' ');},
 'Switch the three channels on and off and watch a Hahn echo become a DEER trace, an ESEEM modulation or an ENDOR effect.',
 'experiment:Experiment=Hahn echo|DEER (two electron echo)|Three-pulse ESEEM|ENDOR (RF echo perturbation); mw1:MW1 observer=On|Off; mw2:MW2 partner=On|Off; rf:RF nucleus=On|Off; detect:Detect=Observer X|Observer Y|Partner X|Nuclear X; tau:Maximum scanned delay — fixed τ in DEER (µs):2:0.01:20; fixed:Stimulated-echo fixed τ (µs):0.3:0:20; spread:Observer offset spread (MHz):0.2:0:5; d:Dipolar secular coefficient (MHz):1:-20:20; A:Hyperfine A (MHz):2:-30:30; B:Pseudosecular B (MHz):0.8:-30:30; nu:Nuclear frequency (MHz):1.5:-30:30; oa:Observer offset (MHz):0.3:-30:30; ob:Pump offset (MHz):-0.2:-30:30; t1:Electron T₁ (µs):40:0.01:10000; t2:Electron T₂ (µs):10:0.01:10000; nt2:Nuclear T₂ (µs):30:0.01:10000',
 p=>{const n=3,on=['mw1','mw2','rf'].map(k=>p[k]==='On'),
  s=sampled(p.tau,2*(Math.abs(p.oa)+Math.abs(p.ob)+Math.abs(p.nu)+Math.abs(p.d)+Math.abs(p.A)+Math.abs(p.B)+p.spread)),x=s.x,
  offsets=p.spread?[-1,0,1]:[0],detect=p.detect.startsWith('Observer')?0:p.detect.startsWith('Partner')?1:2,axis=p.detect.endsWith('Y')?1:0,
  configs=offsets.map(a=>eig(hamiltonian(n,[p.oa+a*p.spread,p.ob,p.nu],[[0,1,2,2,p.d],[0,2,2,2,p.A],[0,2,2,0,p.B]]))),
  cycles=t=>Q.threeChannelSteps(p.experiment,t,p.tau,p.fixed),memos=configs.map(()=>new Map()),
  signal=x.map(t=>configs.reduce((sum,ev,ic)=>{const paths=cycles(t),memo=memos[ic];if(memo.size>300)memo.clear();
   return sum+paths.reduce((acc,path)=>{let rho=thermal(n),key='';
    for(const st of path.steps){key+=JSON.stringify(st);if(memo.has(key)){rho=memo.get(key);continue;}
     if(st.t!==undefined){rho=evolve(rho,propagator(ev,st.t));for(let k=0;k<2;k++)rho=kraus(rho,n,k,st.t,p.t1,p.t2);
      const c=Math.exp(-st.t/p.nt2);rho=add(scale(rho,(1+c)/2),scale(evolve(rho,local(Q.Z,2,n)),(1-c)/2));}
     else if(on[st.ch])rho=evolve(rho,local(rotation(st.ax,rad(st.ang)),st.ch,n));
     memo.set(key,rho);}
    return acc+path.sign*bloch(rho,detect,n)[axis];},0)/paths.length;},0)/configs.length),
  scanName=p.experiment.startsWith('DEER')?'Pump pulse delay t (µs)':p.experiment.startsWith('Three')?'Storage delay T (µs)':'τ (µs)',
  depth=Math.max(...signal)-Math.min(...signal);
  return {metrics:[['Hilbert dimension',8],['Offsets sampled',offsets.length],['Phase-cycle steps',cycles(p.tau).length],['Signal at the final delay',signal.at(-1)],['Modulation depth',depth],['Signal at the start',signal[0]]],
   note:s.warn?'The time grid has reached its limit, so the fastest modulation may be under-resolved: shorten the scanned delay.':
    'All four experiments are the same three spins and the same Hamiltonian; only which channel fires, and when, decides whether the trace shows a plain echo decay, a dipolar oscillation, a nuclear modulation or an ENDOR step.',
   plots:[plot('Echo against the scanned delay',scanName,'Detected ⟨σ⟩',[[p.detect,x,signal]])]};});

/* ---- 6. Pulse sequences --------------------------------------------------------------------- */
const pulseSeqs={'FID':[['90y',0],['detect',0]],'Hahn echo':[['90y',0],['delay',0],['180x',0],['delay',0],['detect',0]],
 'Ramsey':[['90y',0],['delay',0],['90y',0],['detect',0]],
 'INEPT transfer':[['90x',0],['delay',0],['180x',0],['180x',1],['delay',0],['90y',0],['90x',1],['detect',1]],
 'Coupled-spin phase evolution':[['90y',1],['delay',0],['90x',1],['detect',1]]};
const gateSeqs={'Bell pair':[['H',0],['CNOT',0]],'Bell phase flip':[['H',0],['CNOT',0],['Z',1]],'SWAP demonstration':[['X',0],['SWAP',0]],'Ramsey':[['H',0],['delay',0],['H',0]]};
const TWO=['CNOT','CZ','SWAP','√SWAP','iSWAP'];
const usable=(s,n)=>n===2||!(s[1]===1||TWO.includes(s[0]));
const seqText=(steps,n,gates)=>steps.filter(s=>usable(s,n)).map(([g,k])=>{const a='AB'[k],b='BA'[k];
 return g==='delay'?'|τ|':g==='detect'?`${a}:*FID`:!gates?`${a}:${g}`:g==='CNOT'?`${a}:●+${b}:⊕`:g==='CZ'?`${a}:●+${b}:#Z`:g==='SWAP'?'A:×+B:×':TWO.includes(g)?`A:##${g}+B:##${g}`:`${a}:#${g}`;}).join(' ');
const vectors=(rho,n)=>({title:'Bloch vector of each spin now',head:['Spin','x','y','z','Length'],
 rows:Array.from({length:n},(_,i)=>{const v=bloch(rho,i,n);return ['Spin '+'AB'[i],...v.map(q=>Math.abs(q)<1e-12?0:q),Math.hypot(...v)];})});
const E6=QSeq.family('pulse-sequences',{title:'Pulse Sequences',tag:'NMR',blurb:'The classics — free induction decay, Hahn echo, Ramsey and INEPT — built from ideal pulses and free evolution.',
 model:'Exact density-matrix propagation of one or two spins with offsets and an Ising J coupling. Pulses are ideal rotations; relaxation uses a T₁/T₂ Kraus channel applied during every delay and during acquisition. The detected signal is the transverse magnetization of the chosen spin.'});
E6('pulse_sequences','Pulse Sequences',p=>seqText(pulseSeqs[p.example],p.spinB==='On'?2:1,false),
 'Run the sequences that magnetic resonance is built from and watch what each one does to the signal that follows.',
 'example:Example sequence=FID|Hahn echo|Ramsey|INEPT transfer|Coupled-spin phase evolution; spinB:Spin B=On|Off; oa:Offset A (MHz):0.15:-30:30; ob:Offset B (MHz):-0.2:-30:30; j:Ising J (MHz):0.5:-20:20; tau:Delay (µs):0.5:0.001:100; t1:T₁ (µs):40:0.01:10000; t2:T₂ (µs):15:0.01:10000; acq:Acquisition (µs):10:0.01:100',
 p=>{const n=p.spinB==='On'?2:1,N=2**n,o=ops(n),J=p.j,steps=pulseSeqs[p.example].filter(s=>usable(s,n)),
  ev=eig(hamiltonian(n,[p.oa,...(n===2?[p.ob]:[])],n===2?[[0,1,2,2,J]]:[])),
  free=(r,t)=>relax(evolve(r,propagator(ev,t)),n,t,p.t1,p.t2);
  let rho=thermal(n),det=null,t=0;
  for(const [g,k] of steps){if(g==='delay'){rho=free(rho,p.tau);t+=p.tau;}
   else if(g==='detect'){det={rho,k};}
   else{const a=g.endsWith('x')?0:1,ang=g.startsWith('90')?Math.PI/2:Math.PI;rho=evolve(rho,local(rotation(a,ang),k,n));}}
  const d=det||{rho,k:0},s=sampled(p.acq,Math.abs(d.k===0?p.oa:p.ob)+(n===2?Math.abs(J)/2:0),241,10001),x=s.x,
   m=x.map(q=>bloch(free(d.rho,q),d.k,n)),a=bloch(rho,0,n);
  return {metrics:[['Steps in the sequence',steps.length],['Free evolution (µs)',t],['Trace',tr(rho)],['Purity',expect(rho,rho)],
    ['A in-phase ⟨σxA⟩',a[0]],['A antiphase ⟨σxA σzB⟩',n===2?expect(rho,scale(mul(o[0][0],o[1][2]),4)):'spin B is off'],
    ['Signal at the start of acquisition',m[0][0]]],
   note:s.warn?'The acquisition grid has reached its limit, so fast oscillations may be under-resolved: shorten the acquisition.':
    'What the receiver sees is the transverse magnetization after the sequence: a refocusing pulse brings back what the offset had dephased, and a transfer step moves magnetization from one spin to its coupled partner.',
   tables:[vectors(rho,n)],
   plots:[plot('Acquired transverse magnetization','Acquisition time (µs)','⟨σ⟩',[['Real / X',x,m.map(v=>v[0])],['Imaginary / Y',x,m.map(v=>v[1])]])]};});

/* ---- 7. Quantum gates ----------------------------------------------------------------------- */
const E7=QSeq.family('quantum-gates',{title:'Quantum Gates',tag:'QIS',blurb:'Hadamard, CNOT and SWAP on one or two spins, and the entangled states they build.',
 model:'Exact state propagation of one or two spins starting from |00⟩. Gates are ideal unitaries; the free evolution of the Ramsey example uses offsets and an Ising J coupling. No relaxation is applied.'});
E7('quantum_gates','Quantum Gates',p=>seqText(gateSeqs[p.example],p.spinB==='On'?2:1,true),
 'Build a Bell pair, flip its phase or swap two spins, and read the probabilities and the entanglement that follow.',
 'example:Example circuit=Bell pair|Bell phase flip|SWAP demonstration|Ramsey; spinB:Spin B=On|Off; oa:Offset A (MHz):0.15:-30:30; ob:Offset B (MHz):-0.2:-30:30; j:Ising J (MHz):0.5:-20:20; tau:Delay (µs):0.5:0.001:100',
 p=>{const n=p.spinB==='On'?2:1,N=2**n,steps=gateSeqs[p.example].filter(s=>usable(s,n)),
  ev=eig(hamiltonian(n,[p.oa,...(n===2?[p.ob]:[])],n===2?[[0,1,2,2,p.j]]:[]));
  let rho=pure(n),t=0;
  for(const [g,k] of steps){if(g==='delay'){rho=evolve(rho,propagator(ev,p.tau));t+=p.tau;}else rho=evolve(rho,gate(g,k,n));}
  const xs=Array.from({length:N},(_,i)=>i),pop=xs.map(i=>rho[2*(i*N+i)]),a=bloch(rho,0,n),
   conc=n===2?Math.sqrt(Math.max(0,1-a.reduce((s,v)=>s+v*v,0))):0;
  return {metrics:[['Gates applied',steps.length],['Free evolution (µs)',t],['Trace',tr(rho)],['Purity',expect(rho,rho)],
    ['Concurrence (pure state)',n===2?conc:'spin B is off'],['Largest probability',Math.max(...pop)]],
   note:'A Hadamard followed by a controlled-NOT leaves each spin pointing nowhere on its own Bloch sphere while the pair is perfectly correlated: that is what entanglement looks like in the numbers.',
   tables:[vectors(rho,n)],
   plots:[plot('Probability of each basis state','Basis state','Probability',[['Population',xs,pop,'bar']],{ymin:0,ymax:1,labels:xs.map(i=>i.toString(2).padStart(n,'0'))})]};});
})();
