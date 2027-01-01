/* Protein Biophysics Academy — how fast proteins fold, and what the rate tells you. */
(()=>{'use strict';const {family,plot,lin,rng}=QSeq,{mean,sd}=QSeq.sg,{kcal}=QSeq.pr;
const E=family('prot-kinetics',{title:'Folding Kinetics',tag:'KINETICS',blurb:'Relaxation to equilibrium, chevron plots and their rollovers, φ values and the structure of a transition state, topology and the speed limit, funnels and the Levinthal paradox, burst phases, slow proline phases, chaperone cycles, folding one molecule at a time under force, and the thermodynamics of the barrier.',model:'Rates follow transition state theory with linear free energy relations in denaturant; single-molecule trajectories are simulated with fixed seeds; chaperone cycles are solved as a kinetic scheme.'});
const R=kcal,T0=c=>c+273.15;

E('two-state-kinetics','Folding and unfolding as one step','','If a protein has no intermediates then only one rate can be measured, and it is the sum of the folding and unfolding rates. Everything else has to be teased out of how that sum changes.',
 'f:Folding rate in water (per s):1000:0.01:1e6;u:Unfolding rate in water (per s):0.01:1e-6:1000;t:Time of the measurement (s):0.01:0.0001:100;T:Temperature (°C):25:0:60;j:Jump=Refolding|Unfolding',
 p=>{const kobs=p.f+p.u,
 tau=1/kobs,
 Keq=p.f/p.u,
 dG=-R*T0(p.T)*Math.log(Keq),
 eqU=1/(1+Keq),
 start=p.j==='Refolding'?1:0,
 ts=lin(0,Math.max(5*tau,p.t),200),
 ys=ts.map(t=>eqU+(start-eqU)*Math.exp(-kobs*t)),
 now=eqU+(start-eqU)*Math.exp(-kobs*p.t),
 done=1-Math.exp(-kobs*p.t),
 half=Math.log(2)/kobs;
 return {metrics:[['Observed rate (per s)',kobs],['Relaxation time (s)',tau],['Half-life of the relaxation (s)',half],['Equilibrium constant for folding',Keq],['Free energy of folding (kcal/mol)',dG],['Unfolded at equilibrium (%)',100*eqU],['Unfolded fraction at '+p.t+' s (%)',100*now],['Reaction complete (%)',100*done],['Reading',tau<0.005?'too fast for stopped flow, so it needs a temperature jump or a laser':'within reach of a stopped-flow instrument']],
 note:'Because the measured rate is the sum, a refolding experiment deep in water measures the folding rate alone and an unfolding experiment in strong denaturant measures the unfolding rate alone. The two meet in the middle, and the meeting point is the midpoint of the equilibrium transition.',
 plots:[plot('Relaxation','Time (s)','Unfolded fraction',[['This jump',ts,ys],['Equilibrium',ts,ts.map(()=>eqU),'dash'],['This time',[p.t],[now],'dots']],{ymin:0,ymax:1}),
  plot('The same on a logarithmic scale','log₁₀ time (s)','Unfolded fraction',[['This jump',lin(-6,2,81),lin(-6,2,81).map(l=>eqU+(start-eqU)*Math.exp(-kobs*Math.pow(10,l)))]],{ymin:0,ymax:1})]};});

E('chevron-plot','The chevron','','Plot the logarithm of the measured rate against denaturant and you get a V. The two arms give the folding and unfolding rates and their slopes say how much surface the transition state has already buried.',
 'f:Folding rate in water (per s):2000:1:1e7;u:Unfolding rate in water (per s):0.1:1e-7:100;a:Slope of the folding arm (per mol/L):1.6:0.1:3;b:Slope of the unfolding arm (per mol/L):0.5:0.05:2;c:Denaturant (mol/L):2:0:8;r:Rollover above (mol/L):0:0:8;T:Temperature (°C):25:0:60',
 p=>{const RT=R*T0(p.T),
 kfold=c=>p.f*Math.exp(-p.a*c)*(p.r>0&&c<p.r?Math.exp(-0.3*(p.r-c)):1),
 kunf=c=>p.u*Math.exp(p.b*c),
 kobs=c=>kfold(c)+kunf(c),
 cs=lin(0,8,161),ks=cs.map(c=>Math.log10(kobs(c))),
 here=kobs(p.c),
 cm=(()=>{let lo=0,hi=8;for(let i=0;i<60;i++){const m=(lo+hi)/2;if(kfold(m)>kunf(m))lo=m;else hi=m;}return (lo+hi)/2;})(),
 mkin=(p.a+p.b)*RT,
 beta=p.a/(p.a+p.b),
 dG=RT*Math.log(p.f/p.u),
 dGk=mkin*cm;
 return {metrics:[['Observed rate at '+p.c+' mol/L (per s)',here],['Folding rate here (per s)',kfold(p.c)],['Unfolding rate here (per s)',kunf(p.c)],['Midpoint of the chevron (mol/L)',cm],['Tanford β of the transition state',beta],['Kinetic m value (kcal per mol per mol/L)',mkin],['Stability from the rates (kcal/mol)',dG],['Stability from the midpoint (kcal/mol)',dGk],['Reading',beta>0.7?'a late transition state, nearly as compact as the folded protein':beta<0.4?'an early transition state, still largely open':'a transition state about two thirds of the way there']],
 note:'The Tanford β value is the fraction of the surface already buried at the top of the barrier, and for small single-domain proteins it clusters between zero point six and zero point nine. A chevron arm that curves instead of running straight usually means a hidden intermediate, or a transition state that moves as conditions change.',
 plots:[plot('Chevron','Denaturant (mol/L)','log₁₀ observed rate (per s)',[['Measured',cs,ks],['Folding arm',cs,cs.map(c=>Math.log10(kfold(c))),'dash'],['Unfolding arm',cs,cs.map(c=>Math.log10(kunf(c))),'dash'],['This denaturant',[p.c],[Math.log10(here)],'dots']]),
  plot('Fraction folded at equilibrium','Denaturant (mol/L)','Folded fraction',[['From the rates',cs,cs.map(c=>kfold(c)/(kfold(c)+kunf(c)))]],{ymin:0,ymax:1})]};},
 [['A fast two-state protein',{f:2000,u:0.1}],['One with a rollover',{f:2000,u:0.1,r:2}]]);

E('phi-value-analysis','Where the transition state is formed','','Mutate a residue, see how much it slows folding and how much it destabilises the protein, and the ratio says whether that part of the structure was already made at the top of the barrier.',
 'g:Destabilisation by the mutation (kcal/mol):1.5:0.1:4;k:Change in the folding rate (times slower):5:1:1000;u:Change in the unfolding rate (times faster):2.5:0.1:1000;T:Temperature (°C):25:0:60;n:Mutations in the set#:25:1:100;s:Scatter of the set:0.15:0:0.5;S:Seed#:11:1:999',
 p=>{const RT=R*T0(p.T),G=rng(p.S),
 ddGf=RT*Math.log(p.k),
 ddGu=-RT*Math.log(p.u),
 ddG=p.g,
 phi=ddGf/ddG,
 set=Array.from({length:p.n},(_,i)=>{const d=0.4+2.6*((i+0.5)/p.n),f=Math.min(1,Math.max(0,0.35+G.normal()*p.s));return [d,f*d,f];}),
 xs=set.map(x=>x[0]),ys=set.map(x=>x[1]),ph=set.map(x=>x[2]),
 avg=mean(ph),
 nucleus=ph.filter(x=>x>0.6).length,
 open=ph.filter(x=>x<0.2).length,
 fit=(()=>{const mx=mean(xs),my=mean(ys);let a=0,b=0;xs.forEach((x,i)=>{a+=(x-mx)*(ys[i]-my);b+=(x-mx)**2;});return b>0?a/b:avg;})();
 return {metrics:[['Destabilisation by this mutation (kcal/mol)',ddG],['Change in the barrier to folding (kcal/mol)',ddGf],['Change in the barrier to unfolding (kcal/mol)',ddGu],['φ value',phi],['Average φ of the set',avg],['Residues with φ above 0.6',nucleus],['Residues with φ below 0.2',open],['Slope of the set, a β for the whole protein',fit],['Reading',phi>0.7?'this residue is as well packed in the transition state as in the folded protein':phi<0.3?'this part of the structure has not formed yet at the barrier':'partly formed, which is what most residues give']],
 note:'A φ of one means the interactions that residue makes are already present at the top of the barrier; zero means they are not. Chymotrypsin inhibitor 2 gave a nearly uniform spread of low values, which is how the idea of a diffuse nucleus with a few high-φ residues at its heart came about. Values outside the range zero to one are usually a sign that the mutation has changed the pathway, not probed it.',
 plots:[plot('The set of mutations','Destabilisation (kcal/mol)','Change in the folding barrier (kcal/mol)',[['Mutations',xs,ys,'dots'],['φ = 1',xs,xs,'dash'],['φ = 0',xs,xs.map(()=>0),'dash'],['This mutation',[ddG],[ddGf],'dots']]),
  plot('Distribution of φ','Rank','φ value',[['Mutations',lin(1,p.n,p.n),ph.slice().sort((a,b)=>a-b),'bar']],{ymin:0,ymax:1.2})]};});

E('contact-order','Topology sets the speed','','Proteins whose contacts are all local fold in microseconds; proteins stitched together from distant parts of the chain take seconds. One number about the topology predicts the rate over eight orders of magnitude.',
 'n:Residues#:100:30:400;c:Relative contact order (%):15:5:35;a:Slope of the correlation:-0.3:-0.6:-0.1;b:Intercept (log₁₀ rate):7.0:4:10;t:Topology=Mixed α and β|All α|All β',
 p=>{const adj={'Mixed α and β':0,'All α':-3,'All β':4}[p.t],
 rco=p.c+adj,
 logk=p.b+p.a*rco,
 k=Math.pow(10,logk),
 tau=1/k,
 speed=1e8/p.n,                                       /* the n/100 µs speed limit */
 ratio=k/speed,
 cs=lin(5,35,61),ks=cs.map(x=>p.b+p.a*x),
 ns=lin(30,400,60),ss=ns.map(x=>Math.log10(1e8/x)),
 absCO=rco/100*p.n;
 return {metrics:[['Relative contact order (%)',rco],['Absolute contact order (residues)',absCO],['Predicted folding rate (per s)',k],['log₁₀ of the rate',logk],['Folding time',tau<1e-3?(tau*1e6).toPrecision(3)+' µs':tau<1?(tau*1e3).toPrecision(3)+' ms':tau.toPrecision(3)+' s'],['Speed limit for this size (per s)',speed],['Fraction of the speed limit (%)',100*ratio],['Residues',p.n],['Reading',ratio>1?'faster than the speed limit, which no protein can be: the correlation does not hold for these numbers':ratio>0.3?'close to the speed limit, so this protein folds downhill or nearly so':'well below the speed limit, so there is a real barrier']],
 note:'Plaxco, Simons and Baker found that the logarithm of the folding rate falls almost linearly with relative contact order across unrelated proteins, while chain length hardly matters. Helical proteins with their local contacts sit at the fast end and β sandwiches at the slow end, and the famous microsecond folders are all helical bundles.',
 plots:[plot('Rate against contact order','Relative contact order (%)','log₁₀ folding rate (per s)',[['The correlation',cs,ks],['This protein',[rco],[logk],'dots']]),
  plot('The speed limit','Residues','log₁₀ rate (per s)',[['Speed limit',ns,ss],['This protein',[p.n],[logk],'dots']])]};},
 [['A helical bundle',{t:'All α',c:10}],['A β sandwich',{t:'All β',c:20}]]);

E('folding-funnel','Levinthal, and why folding is not a search','','If a chain had to try every shape it would never fold. It does not search: the landscape slopes towards the folded state, and the slope is what makes seconds out of eternity.',
 'n:Residues#:100:10:400;c:Conformations per residue:3:2:10;t:Time to try one shape (ps):1:0.1:100;b:Energy bias per correct residue (kT):0.5:0:3;r:Roughness of the landscape (kT):1.5:0:5;q:Nucleation barrier (kT):12:0:25',
 p=>{const states=Math.pow(p.c,p.n),
 levin=states*p.t*1e-12,
 logL=p.n*Math.log10(p.c)+Math.log10(p.t*1e-12),
 /* a biased search: each residue finds its place with probability raised by the bias */
 pr=Math.exp(p.b)/(Math.exp(p.b)+p.c-1),
 biased=p.t*1e-12*p.n/pr,                            /* a guided search, residue by residue */
 /* Bryngelson and Wolynes: glass slowdown from roughness */
 slow=Math.exp(p.r*p.r/2),
 barrier=Math.exp(p.q),
 real=biased*slow*barrier,
 ns=lin(10,400,60),ls=ns.map(x=>x*Math.log10(p.c)+Math.log10(p.t*1e-12)),
 bs=lin(0,3,61),rs=bs.map(b=>{const q=Math.exp(b)/(Math.exp(b)+p.c-1);return Math.log10(p.t*1e-12*p.n/q*slow*barrier);}),
 age=4.3e17,big=x=>Number.isFinite(x)?x:'more than 10³⁰⁸';
 return {metrics:[['Shapes available',big(states)],['log₁₀ of that number',p.n*Math.log10(p.c)],['Levinthal search time (s)',big(levin)],['log₁₀ of the search time (s)',logL],['Times the age of the universe',big(levin/age)],['Chance a residue is right',pr],['Time for a guided search (s)',biased],['Slowing from roughness (times)',slow],['Slowing from the nucleation barrier (times)',barrier],['Folding time in the end (s)',real],['Reading',real<1?'folds in under a second, as real proteins do':'still too slow, so the bias is not enough']],
 note:'Levinthal\u2019s point was never that folding is impossible but that it cannot be a blind search. A bias of half a thermal unit per residue is enough to turn an impossible number into milliseconds, and the residual roughness of the landscape is what separates a fast folder from one that gets stuck.',
 plots:[plot('Levinthal time against length','Residues','log₁₀ search time (s)',[['Blind search',ns,ls],['Age of the universe',ns,ns.map(()=>Math.log10(age)),'dash'],['This protein',[p.n],[logL],'dots']]),
  plot('Folding time against the bias','Energy bias per residue (kT)','log₁₀ folding time (s)',[['Biased search',bs,rs],['This bias',[p.b],[Math.log10(real)],'dots']])]};});

E('burst-phase','What happened before the first measurement','','Mix a protein with buffer and a good deal of the signal is already gone by the time the instrument starts. Whether that burst is a real intermediate or just the chain collapsing is an old argument with a clear test.',
 'k:Rate of the slow phase (per s):20:0.1:1000;b:Burst amplitude (%):40:0:90;d:Dead time (ms):1:0.1:20;f:Rate of the fast phase (per s):2000:100:1e5;m:Model=Real intermediate|Continuous collapse;n:Noise (%):1:0:10;S:Seed#:17:1:999;t:Time followed (s):0.5:0.01:10',
 p=>{const G=rng(p.S),
 ts=lin(0,p.t,300),
 sig=ts.map(t=>{const fast=p.b/100*(1-Math.exp(-p.f*t)),slow=(1-p.b/100)*(1-Math.exp(-p.k*t));
  return fast+slow+G.normal()*p.n/100;}),
 atDead=p.b/100*(1-Math.exp(-p.f*p.d*1e-3))+(1-p.b/100)*(1-Math.exp(-p.k*p.d*1e-3)),
 missed=100*atDead,
 seen=100*(1-atDead),
 slowAmp=100*(1-p.b/100),
 ds=lin(0.1,20,60),ms=ds.map(d=>100*(p.b/100*(1-Math.exp(-p.f*d*1e-3))+(1-p.b/100)*(1-Math.exp(-p.k*d*1e-3)))),
 test=p.m==='Real intermediate'?'the burst amplitude changes with denaturant in a sigmoid':'the burst amplitude changes smoothly and never saturates';
 return {metrics:[['Dead time (ms)',p.d],['Signal lost in the dead time (%)',missed],['Signal still to come (%)',seen],['Amplitude of the slow phase (%)',slowAmp],['Rate of the slow phase (per s)',p.k],['Rate of the fast phase (per s)',p.f],['Half-life of the slow phase (ms)',Math.log(2)/p.k*1e3],['Test that distinguishes the two',test],['Reading',missed>30?'most of the reaction is over before the first point, so the burst has to be characterised another way':'the instrument catches most of the reaction']],
 note:'A burst phase that titrates with denaturant like a cooperative transition is an intermediate; one that drifts smoothly is the unfolded chain contracting as the solvent gets better. The argument over apomyoglobin and cytochrome c ran for years on exactly this distinction, and the answer came from faster instruments rather than better arguments.',
 plots:[plot('Stopped-flow trace','Time (s)','Signal',[['Measured',ts,sig],['Dead time',[p.d*1e-3,p.d*1e-3],[0,1],'dash']],{ymin:0,ymax:1.1}),
  plot('What the dead time costs','Dead time (ms)','Signal already lost (%)',[['This protein',ds,ms],['This instrument',[p.d],[missed],'dots']],{ymin:0})]};});

E('proline-isomerisation','The slow phase nobody wanted','','Refolding curves often have a tail that takes a minute and has nothing to do with the fold. It is a proline turning over, and the cell keeps enzymes whose only job is to hurry it along.',
 'n:Prolines#:4:1:20;c:Fraction cis in the unfolded chain (%):12:0:40;k:Isomerisation rate at 25 °C (per s):0.013:0.0005:1;f:Folding rate of the fast fraction (per s):50:0.1:1000;e:Isomerase concentration (µmol/L):0:0:50;K:Catalytic efficiency (per µmol/L per s):0.02:0.001:0.2;T:Temperature (°C):25:0:50;t:Time followed (s):300:10:3000',
 p=>{const fast=Math.pow(1-p.c/100,p.n),
 slow=1-fast,
 k0=p.k*Math.exp(20/R*(1/298.15-1/T0(p.T))),        /* a barrier of 20 kcal/mol, the usual value for prolyl bonds */
 kobs=k0+p.e*p.K,
 ts=lin(0,p.t,300),
 ys=ts.map(t=>fast*(1-Math.exp(-p.f*t))+slow*(1-Math.exp(-kobs*t))),
 half=Math.log(2)/kobs,
 speed=kobs/k0,
 es=lin(0,50,51),hs=es.map(e=>Math.log(2)/(k0+e*p.K)),
 at60=fast*(1-Math.exp(-p.f*60))+slow*(1-Math.exp(-kobs*60));
 return {metrics:[['Prolines',p.n],['Molecules with every proline already right (%)',100*fast],['Molecules that must wait (%)',100*slow],['Rate of the slow phase (per s)',kobs],['Half-life of the slow phase (s)',half],['Speed-up from the isomerase (times)',speed],['Folded after 60 s (%)',100*at60],['Folded after the whole '+p.t+' s (%)',100*ys[ys.length-1]],['Reading',slow>0.3?'a large slow phase, as ribonuclease A famously shows':'most molecules fold fast']],
 note:'Ribonuclease A refolds in two phases whose amplitudes match the proline statistics almost exactly, which is how the explanation was found. Cyclophilin and the FK506-binding proteins catalyse the step a hundredfold, and both were discovered as drug targets before anyone connected them to folding.',
 plots:[plot('Refolding with a slow phase','Time (s)','Folded fraction',[['Total',ts,ys],['Fast fraction only',ts,ts.map(t=>fast*(1-Math.exp(-p.f*t))),'dash']],{ymin:0,ymax:1}),
  plot('How much an isomerase helps','Isomerase (µmol/L)','Half-life of the slow phase (s)',[['Slow phase',es,hs],['This concentration',[p.e],[half],'dots']],{ymin:0})]};});

E('chaperone-cycle','Buying a protein another chance','','A chaperone does not fold anything. It holds a chain that is going wrong, lets it go, and lets it try again, paying in ATP for every attempt.',
 'f:Chance of folding in one attempt (%):10:0.5:90;a:Chance of aggregating instead (%):20:0:80;c:Cycle time (s):10:0.5:60;A:ATP per cycle#:7:1:14;n:Attempts allowed#:20:1:200;x:Chaperone concentration (µmol/L):10:0.1:100;k:Binding rate (per µmol/L per s):0.5:0.01:5',
 p=>{const over=Math.max(1,(p.f+p.a)/100),f=p.f/100/over,a=p.a/100/over,   /* the two chances cannot add to more than one */
 /* each cycle: fold, aggregate, or go round again */
 pf=f/(f+a),
 survive=Array.from({length:p.n},(_,i)=>Math.pow(Math.max(0,1-f-a),i)),
 folded=survive.reduce((s,x)=>s+x*f,0),
 lost=survive.reduce((s,x)=>s+x*a,0),
 cycles=survive.reduce((s,x)=>s+x,0),
 atp=cycles*p.A,
 time=cycles*p.c,
 onRate=p.x*p.k,
 cs=lin(1,200,60).map(Math.round),
 ys=cs.map(n=>{let s=0;for(let i=0;i<n;i++)s+=Math.pow(Math.max(0,1-f-a),i)*f;return s;}),
 noChap=f/(f+a);
 return {metrics:[['Folded in the end (%)',100*folded],['Lost to aggregation (%)',100*lost],['Still cycling after '+p.n+' attempts (%)',100*Math.pow(Math.max(0,1-f-a),p.n)],['Average number of cycles',cycles],['ATP spent per molecule',atp],['Time spent (s)',time],['Yield with no limit on attempts (%)',100*pf],['Rate of capture (per s)',onRate],['Reading',folded>0.8?'the chaperone rescues nearly everything, at a price in ATP':'even with help a good share is lost']],
 note:'GroEL hydrolyses seven ATP per cycle and holds a substrate for about ten seconds, and the yield comes from repetition rather than from any folding instruction. A cell spends a few per cent of its ATP this way, and the proteins that need it most are the large multi-domain ones that aggregate fastest.',
 plots:[plot('Yield against the number of attempts','Attempts allowed','Folded fraction',[['With the chaperone',cs,ys],['Limit',cs,cs.map(()=>noChap),'dash'],['This case',[p.n],[folded],'dots']],{ymin:0,ymax:1}),
  plot('Where the molecules end up','Attempt','Fraction of molecules',[['Folded on this attempt',lin(1,p.n,p.n),survive.map(x=>x*f)],['Lost on this attempt',lin(1,p.n,p.n),survive.map(x=>x*a)]],{ymin:0})]};});

E('single-molecule-folding','One molecule at a time, under force','','Pull on the two ends of a protein and it unfolds in a single step you can see. Hold the force just right and the molecule hops between folded and unfolded for as long as you care to watch.',
 'g:Stability (kcal/mol):8:2:20;x:Distance from folded to the barrier (nm):4:0.5:15;k:Unfolding rate at zero force (per s):0.01:1e-5:10;f:Force (pN):5:0:40;L:Extension gained on unfolding (nm):12:2:60;t:Time watched (s):10:1:120;T:Temperature (°C):25:0:50;S:Seed#:23:1:999',
 p=>{const T=T0(p.T),kT=0.0138065*T,                   /* pN·nm */
 xu=Math.min(p.x,p.L*0.95),xf=p.L-xu,
 dGkT=p.g/(R*T),
 kU=p.k*Math.exp(p.f*xu/kT),
 kF0=p.k*Math.exp(dGkT),
 kF=kF0*Math.exp(-p.f*xf/kT),
 fEq=dGkT*kT/p.L,                                     /* pN, where the two rates are equal */
 G=rng(p.S),times=lin(0,p.t,1500),trace=[],
 hops=p.t*kU*kF/(kU+kF),                              /* unfolding events expected in the time watched */
 fast=hops>1e5;                                       /* too fast to follow one by one: draw each reading from equilibrium */
 let st=1,now=0,nU=0,inF=0,k=0;
 if(fast){const pf=kF/(kU+kF);times.forEach(()=>trace.push(G()<pf?0:p.L));nU=Math.round(hops);inF=pf*p.t;}
 else while(now<p.t){const end=now-Math.log(1-G())/(st?kU:kF),stop=Math.min(p.t,end);   /* jump straight to the next event */
  if(st)inF+=stop-now;
  while(k<times.length&&(times[k]<stop||stop===p.t)){trace.push(st?0:p.L);k++;}
  now=end;if(now<p.t){st=1-st;if(!st)nU++;}}
 const folded=inF/p.t,
 fs=lin(0,40,81),ks=fs.map(x=>Math.log10(p.k*Math.exp(x*xu/kT))),
 kfs=fs.map(x=>Math.log10(kF0*Math.exp(-x*xf/kT))),
 life=1/kU,
 work=p.f*p.L/kT;
 return {metrics:[['Unfolding rate at this force (per s)',kU],['Refolding rate at this force (per s)',kF],['Lifetime of the folded state (s)',life],['Force at which the two states are equal (pN)',fEq],['Unfolding events seen in '+p.t+' s',nU],['Time spent folded (%)',100*folded],['Work done by the force (kT)',work],['Distance from unfolded to the barrier (nm)',xf],['Reading',nU>2&&folded>0.1&&folded<0.9?'hopping, which is where the kinetics are easiest to measure':nU===0?'never unfolded, so the force is too low':'unfolded and stayed there']],
 note:'The Bell relation makes the logarithm of the unfolding rate linear in force, with a slope that gives the distance to the barrier, usually a nanometre or two for a globular domain. At the equilibrium force the molecule hops between the two states with equal rates, and that is the condition optical tweezer experiments are run at.',
 plots:[plot('A single molecule','Time (s)','Extension (nm)',[['Molecule',times,trace]]),
  plot('Rates against force','Force (pN)','log₁₀ rate (per s)',[['Unfolding',fs,ks],['Refolding',fs,kfs],['This force',[p.f],[Math.log10(kU)],'dots']])]};});

E('activation-thermodynamics','What the barrier is made of','','Folding rates often fall when the temperature rises, which no simple barrier can do. The reason is the same heat capacity that bends the stability curve: the barrier itself has one.',
 'h:Enthalpy of activation at 25 °C (kcal/mol):10:-20:40;c:Heat capacity of activation (kcal per mol per K):-0.8:-3:1;s:Entropy of activation (cal per mol per K):-10:-60:40;T:Temperature (°C):25:0:80;p:Prefactor (per s):1e6:1e4:1e9',
 p=>{const Tr=298.15,
 dH=t=>p.h+p.c*(t-Tr),
 dS=t=>p.s/1e3+p.c*Math.log(t/Tr),
 dG=t=>dH(t)-t*dS(t),
 k=t=>p.p*Math.exp(-dG(t)/(R*t)),
 T=T0(p.T),
 ts=lin(0,80,81),ks=ts.map(t=>Math.log10(k(T0(t)))),
 best=ts[ks.indexOf(Math.max(...ks))],
 ea=(()=>{const h=1e-3;return R*T*T*((Math.log(k(T+h))-Math.log(k(T-h)))/(2*h));})(),
 here=k(T),
 q10=k(T+10)/k(T);
 return {metrics:[['Rate at this temperature (per s)',here],['Free energy of activation (kcal/mol)',dG(T)],['Enthalpy of activation (kcal/mol)',dH(T)],['Entropy of activation (cal per mol per K)',dS(T)*1e3],['Arrhenius activation energy (kcal/mol)',ea],['Fastest at (°C)',best],['Factor for a ten degree rise',q10],['Prefactor (per s)',p.p],['Reading',ea<0?'the rate falls as it gets hotter, the signature of a hydrophobic barrier':'the rate rises with temperature, as an ordinary reaction does']],
 note:'A negative heat capacity of activation means the transition state buries hydrophobic surface, and it makes the Arrhenius plot curve so far that the rate can have a maximum. Several small proteins fold fastest near forty degrees and more slowly on both sides, which no Arrhenius fit can describe.',
 plots:[plot('Arrhenius plot','Temperature (°C)','log₁₀ rate (per s)',[['This protein',ts,ks],['This temperature',[p.T],[Math.log10(here)],'dots']]),
  plot('The barrier against temperature','Temperature (°C)','Free energy of activation (kcal/mol)',[['Barrier',ts,ts.map(t=>dG(T0(t)))],['This temperature',[p.T],[dG(T)],'dots']])]};});
})();
