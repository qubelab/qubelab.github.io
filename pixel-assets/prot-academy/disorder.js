/* Protein Biophysics Academy — disorder, modification and design. */
(()=>{'use strict';const {family,plot,lin,rng}=QSeq,{mean,sd,hist}=QSeq.sg,{AA,ORD,SEQ,charge,pI,hydro,compose,kcal}=QSeq.pr;
const E=family('prot-disorder',{title:'Disorder, Modification & Design',tag:'DISORDER',blurb:'Charge against hydropathy, predicting disorder from a sequence, how big an unfolded chain is, folding on binding, tethers and effective concentration, many phosphates at once, sugars and stability, repacking a core by design, designing a helical bundle, and reading a fold with a protease.',model:'Disorder predictions use published propensity scales and the Uversky boundary; chain dimensions follow polymer scaling with excluded volume; design calculations use rotamer counting and coiled-coil geometry; proteolysis follows the EX1 and EX2 limits of local unfolding.'});
const R=kcal,T0=c=>c+273.15;

E('charge-hydropathy','The line between folded and not','','Plot the net charge of a protein against how oily it is and the folded proteins fall on one side of a straight line and the disordered ones on the other. Two numbers from the sequence decide it.',
 'q:Sequence=Ubiquitin|Lysozyme|Barnase|α-synuclein;p:pH:7.4:2:12;b:Boundary slope:2.785:1:4;c:Boundary intercept:1.151:0.5:2;f:Fraction of charged residues added (%):0:0:30',
 p=>{const s=SEQ[p.q],n=s.length,
 kd=[...s].map(c=>AA[c]?AA[c].kd:0),
 H=(mean(kd)+4.5)/9,                                  /* Kyte and Doolittle scaled to 0 to 1 */
 Q=Math.abs(charge(s,p.p))/n+p.f/100,
 limit=p.b*H-p.c,
 disordered=Q>limit,
 Hs=lin(0,1,51),ls=Hs.map(x=>Math.max(0,p.b*x-p.c)),
 others=Object.keys(SEQ).map(k=>{const t=SEQ[k],h=(mean([...t].map(c=>AA[c]?AA[c].kd:0))+4.5)/9;return [h,Math.abs(charge(t,p.p))/t.length];}),
 fcr=[...s].filter(c=>AA[c]&&AA[c].q!==0).length/n,
 kappa=Math.abs(charge(s,p.p))/Math.max(1e-9,[...s].filter(c=>AA[c]&&AA[c].q!==0).length);
 return {metrics:[['Sequence',p.q],['Residues',n],['Mean hydropathy (scaled)',H],['Mean net charge per residue',Q],['Boundary at this hydropathy',limit],['Distance from the boundary',Q-limit],['Fraction of charged residues',fcr],['Net charge over charged residues',kappa],['Reading',disordered?'above the line, so this sequence is predicted to be disordered':Q-limit>-0.06?'below the line but close to it, which is where the borderline cases sit':'below the line, so this sequence should fold on its own']],
 note:'Uversky, Gillespie and Fink drew the line through a few dozen proteins and it has held up over thousands: disorder needs both a high net charge, which pushes the chain apart, and a low hydropathy, which gives it nothing to pack. Either alone is not enough, which is why the plot needs two axes. α-synuclein is the instructive borderline case: its hydrophobic NAC region keeps its mean hydropathy as high as a folded protein, so the plot puts it only just on the folded side of the line although the molecule is disordered.',
 plots:[plot('Charge against hydropathy','Mean hydropathy (scaled)','Mean net charge per residue',[['Boundary',Hs,ls,'dash'],['Other sequences here',others.map(o=>o[0]),others.map(o=>o[1]),'dots'],['This sequence',[H],[Q],'dots']],{ymin:0}),
  plot('Hydropathy along the chain','Residue','Kyte and Doolittle value',[['Window of 9',lin(1,n,n),hydro(s,9)],['Zero',lin(1,n,n),kd.map(()=>0),'dash']])]};},
 [['A folded protein',{q:'Ubiquitin'}],['A disordered one',{q:'α-synuclein'}]]);

E('disorder-prediction','Finding the floppy parts','','Disorder is predicted from the same handful of signals every time: few bulky oily residues, many prolines and charges, and little that could form a core. A window along the sequence is enough to find most of it.',
 'q:Sequence=α-synuclein|Ubiquitin|Lysozyme|Barnase;w:Window#:21:5:51;t:Threshold:0.5:0:1;m:Scale=Propensity|Hydropathy only|Charge only;n:Shortest stretch called disordered#:20:4:60',
 p=>{const s=SEQ[p.q],n=s.length,
 /* a TOP-IDP-like propensity: positive means disorder-promoting */
 prop={A:0.06,R:0.18,N:0.01,D:0.19,C:-0.02,Q:0.32,E:0.74,G:0.17,H:0.30,I:-0.49,L:-0.33,K:0.59,M:-0.40,F:-0.70,P:0.99,S:0.34,T:0.06,W:-0.88,Y:-0.51,V:-0.12},
 raw=[...s].map(c=>p.m==='Propensity'?(prop[c]||0):p.m==='Hydropathy only'?-(AA[c]?AA[c].kd:0)/4.5:(AA[c]&&AA[c].q!==0?1:0)-0.3),
 ref={Propensity:0.18,'Hydropathy only':0.10,'Charge only':0.0}[p.m],   /* where a folded protein sits on this scale */
 h=Math.floor(p.w/2),
 sm=raw.map((_,i)=>{let t=0,c=0;for(let j=Math.max(0,i-h);j<=Math.min(n-1,i+h);j++){t+=raw[j];c++;}return t/c;}),
 scaled=sm.map(x=>1/(1+Math.exp(-20*(x-ref)))),
 called=scaled.map(x=>x>p.t),
 runs=(()=>{const out=[];let st=-1;called.forEach((c,i)=>{if(c&&st<0)st=i;if((!c||i===n-1)&&st>=0){const end=c?i:i-1;if(end-st+1>=p.n)out.push([st+1,end+1]);st=-1;}});return out;})(),
 frac=100*called.filter(Boolean).length/n,
 longest=runs.length?Math.max(...runs.map(r=>r[1]-r[0]+1)):0;
 return {metrics:[['Sequence',p.q],['Residues',n],['Residues called disordered (%)',frac],['Stretches longer than '+p.n+' residues',runs.length],['Longest stretch (residues)',longest],['First stretch',runs.length?runs[0][0]+' to '+runs[0][1]:'none'],['Mean score',mean(scaled)],['Window',p.w],['Reading',frac>50?'mostly disordered, as the small acidic proteins are':frac>15?'a folded protein with disordered pieces, which is the commonest arrangement':'compact throughout']],
 note:'Predictors agree best on long disordered regions and worst on short loops, which is where most of their errors are. Proline and glutamate are the strongest signals for disorder and tryptophan and phenylalanine the strongest against, which is just the hydrophobic effect read backwards. Composition alone is not enough: small charged proteins such as ubiquitin score part way towards disorder on every scale and are nevertheless folded.',
 plots:[plot('Disorder along the sequence','Residue','Disorder score',[['Score',lin(1,n,n),scaled],['Threshold',lin(1,n,n),scaled.map(()=>p.t),'dash']],{ymin:0,ymax:1}),
  plot('Raw propensity','Residue','Propensity',[['Residue',lin(1,n,n),raw,'bar']])]};});

E('idp-dimensions','How big is an unfolded chain','','An unfolded protein is a polymer, and polymers obey scaling laws. How far the ends are apart tells you whether the chain likes the solvent or itself, and almost nothing else matters.',
 'n:Residues#:140:20:600;v:Scaling exponent:0.55:0.33:0.65;b:Segment length (Å):5.5:3:8;q:Net charge per residue:0.1:0:0.4;s:Ionic strength (mol/L):0.15:0.001:1;g:Denaturant (mol/L):0:0:8',
 p=>{const nu=Math.min(0.65,p.v+0.012*p.g+0.25*p.q*Math.exp(-Math.sqrt(p.s)/0.3)),
 Rg=p.b/Math.sqrt(6)*Math.pow(p.n,nu)*1.2,
 Ree=Rg*Math.sqrt(6),
 globule=p.b/Math.sqrt(6)*Math.pow(p.n,1/3)*1.2,
 folded=2.2*Math.pow(p.n,0.38),
 conc=(p.n*110/6.022e23)/((4/3)*Math.PI*Math.pow(Rg*1e-8,3)*1e-3),  /* g/L inside the coil */
 ns=lin(20,600,80),rs=ns.map(x=>p.b/Math.sqrt(6)*Math.pow(x,nu)*1.2),
 fs=ns.map(x=>2.2*Math.pow(x,0.38)),
 state=nu>0.55?'expanded, as a charged chain in good solvent':nu>0.45?'close to a random coil':'collapsed towards a globule';
 return {metrics:[['Residues',p.n],['Scaling exponent used',nu],['Radius of gyration (Å)',Rg],['End-to-end distance (Å)',Ree],['Radius if folded (Å)',folded],['Radius if fully collapsed (Å)',globule],['Expansion over the folded state (times)',Rg/folded],['Protein concentration inside the chain (g/L)',conc],['Reading',state]],
 note:'Chemically denatured chains sit close to the excluded-volume exponent of three fifths, while many disordered proteins in water sit near one half because the chain likes itself about as much as it likes water. Charge pushes the exponent up and salt brings it back down, which is the clearest single-molecule test that the expansion is electrostatic.',
 plots:[plot('Size against chain length','Residues','Radius of gyration (Å)',[['Unfolded',ns,rs],['Folded',ns,fs],['This chain',[p.n],[Rg],'dots']]),
  plot('Size against the exponent','Scaling exponent','Radius of gyration (Å)',[['This chain',lin(0.33,0.65,41),lin(0.33,0.65,41).map(x=>p.b/Math.sqrt(6)*Math.pow(p.n,x)*1.2)],['This case',[nu],[Rg],'dots']])]};});

E('coupled-folding-and-binding','Folding only when it has to','','Many disordered regions fold only when they meet their partner. Paying for the folding out of the binding energy makes the complex specific without making it tight, which is what signalling needs.',
 'k:Affinity if it were already folded (nmol/L):10:0.01:10000;f:Free energy of folding alone (kcal/mol):2.5:-2:8;c:Capture radius effect on the rate:3:1:20;o:Partner concentration (nmol/L):100:0.1:100000;T:Temperature (°C):37:0:50;r:Rate if folded (per M per s):1e6:1e4:1e9;m:Mechanism=Fold then bind|Bind then fold',
 p=>{const T=T0(p.T),RT=R*T,
 pen=p.f,
 Kd=p.k*Math.exp(pen/RT),
 dG=RT*Math.log(Kd*1e-9),
 dGfold=RT*Math.log(p.k*1e-9),
 kon=p.m==='Fold then bind'?p.r*Math.exp(-pen/RT):p.r*p.c/3,
 koff=kon*Kd*1e-9,
 occ=p.o/(p.o+Kd),
 life=1/koff,
 ks=lin(-2,8,61),kd=ks.map(x=>Math.log10(p.k*Math.exp(x/RT))),
 cs=lin(-1,5,61),os=cs.map(x=>{const c=Math.pow(10,x);return c/(c+Kd);});
 return {metrics:[['Affinity if already folded (nmol/L)',p.k],['Price of folding (kcal/mol)',pen],['Affinity measured (nmol/L)',Kd],['Binding free energy (kcal/mol)',dG],['Association rate (per M per s)',kon],['Dissociation rate (per s)',koff],['Lifetime of the complex (s)',life],['Partner bound at this concentration (%)',100*occ],['Reading',Kd>100?'weak and short-lived, exactly what a signalling switch needs':'tight enough to behave like a permanent complex']],
 note:'Paying about four kilocalories per mole to fold turns a nanomolar interaction into a micromolar one without changing anything about the interface. That is how the same short motif can be read specifically and still let go in seconds, and it is why so much of signalling is built out of disordered regions.',
 plots:[plot('Affinity against the price of folding','Free energy of folding alone (kcal/mol)','log₁₀ affinity (nmol/L)',[['This motif',ks,kd],['This case',[p.f],[Math.log10(Kd)],'dots']]),
  plot('Occupancy against partner concentration','log₁₀ partner (nmol/L)','Fraction bound',[['This motif',cs,os],['This concentration',[Math.log10(p.o)],[occ],'dots']],{ymin:0,ymax:1})]};});

E('effective-concentration','Tethers and the concentration they create','','Tie two binding partners to the same chain and they find each other as though they were present at a concentration no beaker could hold. The length of the tether sets that concentration.',
 'n:Linker length (residues)#:40:2:300;b:Segment length (Å):3.8:2:6;r:Distance to be bridged (Å):25:5:150;k:Intrinsic affinity (µmol/L):50:0.01:10000;c:Free concentration (µmol/L):1:0.001:1000;v:Excluded volume=Ideal chain|Self-avoiding',
 p=>{const nu=p.v==='Ideal chain'?0.5:0.6,
 b=p.b,
 r2=Math.pow(b*Math.pow(p.n,nu),2),
 /* probability density of the ends meeting, Gaussian chain */
 Pr=Math.pow(3/(2*Math.PI*r2),1.5)*Math.exp(-3*p.r*p.r/(2*r2)),
 ceff=Pr*1e27/6.022e23*1e6,                           /* µmol/L */
 boost=ceff/p.c,
 occTether=ceff/(ceff+p.k),
 occFree=p.c/(p.c+p.k),
 ns=lin(2,300,80),cs=ns.map(x=>{const q=Math.pow(b*Math.pow(x,nu),2);return Math.log10(Math.max(1e-12,Math.pow(3/(2*Math.PI*q),1.5)*Math.exp(-3*p.r*p.r/(2*q))*1e27/6.022e23*1e6));}),
 best=Math.min(300,Math.max(2,Math.pow(p.r/b,1/nu)))/* the density is largest when the mean square size equals the distance squared */,
 rs=lin(5,150,80),rc=rs.map(x=>Math.log10(Math.max(1e-12,Math.pow(3/(2*Math.PI*r2),1.5)*Math.exp(-3*x*x/(2*r2))*1e27/6.022e23*1e6)));
 return {metrics:[['Linker length (residues)',p.n],['Root mean square end separation (Å)',Math.sqrt(r2)],['Distance to bridge (Å)',p.r],['Effective concentration (µmol/L)',ceff],['Times the free concentration',boost],['Bound when tethered (%)',100*occTether],['Bound when free (%)',100*occFree],['Best linker length (residues)',best],['Reading',ceff>1e3?'a millimolar effective concentration, which is how weak domains make strong complexes':'the tether is the wrong length to help much']],
 note:'Effective concentrations of a tenth to ten millimolar are typical for linkers of twenty to fifty residues, which is why multidomain proteins can use interactions far too weak to work on their own. Too short a linker cannot reach and too long a one dilutes the end, so there is always an optimum.',
 plots:[plot('Effective concentration against linker length','Linker length (residues)','log₁₀ effective concentration (µmol/L)',[['This tether',ns,cs],['This linker',[p.n],[Math.log10(Math.max(1e-12,ceff))],'dots']]),
  plot('Effective concentration against distance','Distance to bridge (Å)','log₁₀ effective concentration (µmol/L)',[['This tether',rs,rc],['This distance',[p.r],[Math.log10(Math.max(1e-12,ceff))],'dots']])]};});

E('multisite-phosphorylation','Many phosphates, one decision','','A disordered tail with a dozen phosphorylation sites does not behave like a dozen switches. Taken together they make one sharp, tunable decision, and the sharpness comes from the counting.',
 'n:Sites#:9:1:30;k:Kinase activity (per s):0.05:0.001:1;f:Phosphatase activity (per s):0.05:0.001:1;t:Sites needed to trigger#:6:1:30;m:Mechanism=Independent|Processive|Distributive with priming;T:Time (min):10:0.1:120;q:Charge added per phosphate:-2:-2:0',
 p=>{const r=p.k/(p.k+p.f),
 /* binomial over the sites at steady state */
 C=(n,k)=>{let v=1;for(let i=0;i<k;i++)v=v*(n-i)/(i+1);return v;},
 probs=Array.from({length:p.n+1},(_,k)=>C(p.n,k)*Math.pow(r,k)*Math.pow(1-r,p.n-k)),
 fire=probs.slice(p.t).reduce((a,b)=>a+b,0),
 mean_=p.n*r,
 hill=(()=>{const f=x=>{const rr=x/(x+1);let s=0;for(let k=p.t;k<=p.n;k++)s+=C(p.n,k)*Math.pow(rr,k)*Math.pow(1-rr,p.n-k);return s;};
  const lo=(()=>{let a=1e-4,b=1e4;for(let i=0;i<60;i++){const m=Math.sqrt(a*b);if(f(m)>0.1)b=m;else a=m;}return Math.sqrt(a*b);})(),
   hi=(()=>{let a=1e-4,b=1e4;for(let i=0;i<60;i++){const m=Math.sqrt(a*b);if(f(m)>0.9)b=m;else a=m;}return Math.sqrt(a*b);})();
  return Math.log(81)/Math.log(hi/lo);})(),
 proc=p.m==='Processive'?1:p.m==='Distributive with priming'?0.5:0,
 tau=p.m==='Processive'?1/p.k:p.n/p.k*(1+proc),
 done=1-Math.exp(-p.T*60/tau),
 charge=p.q*mean_,
 xs=lin(-2,2,81),ys=xs.map(x=>{const rr=Math.pow(10,x)/(Math.pow(10,x)+1);let s=0;for(let k=p.t;k<=p.n;k++)s+=C(p.n,k)*Math.pow(rr,k)*Math.pow(1-rr,p.n-k);return s;});
 return {metrics:[['Sites',p.n],['Chance one site is phosphorylated',r],['Average sites phosphorylated',mean_],['Chance of reaching the threshold (%)',100*fire],['Effective Hill coefficient',p.t>p.n?'none, more phosphates needed than sites':hill],['Mechanism',p.m],['Time constant to phosphorylate the set (s)',tau],['Reaction complete after '+p.T+' min (%)',100*done],['Charge added to the tail',charge]],
 note:'Sic1 in yeast must take six phosphates before it is destroyed, and the result is a switch far sharper than any single site could give: the response goes as roughly the sixth power of kinase activity. Distributive kinases, which let go between phosphates, are what make the counting possible.',
 plots:[plot('Response against kinase to phosphatase ratio','log₁₀ ratio of kinase to phosphatase','Chance of firing',[['This tail',xs,ys],['This ratio',[Math.log10(p.k/p.f)],[fire],'dots']],{ymin:0,ymax:1}),
  plot('How many sites are modified','Sites phosphorylated','Probability',[['Distribution',lin(0,p.n,p.n+1),probs,'bar'],['Threshold',[p.t,p.t],[0,Math.max(...probs)],'dash']],{ymin:0})]};});

E('glycosylation-and-stability','Sugars on the outside','','A sugar attached to a surface asparagine stabilises the protein without touching its core. It does it by making the unfolded chain less comfortable, and by getting in the way of everything that would attack it.',
 'n:Glycans#:2:0:8;s:Stability added per glycan (kcal/mol):0.8:0:2;m:Mass of each glycan (kDa):2.0:0.5:10;g:Stability of the protein (kcal/mol):6:0:20;a:Aggregation rate without sugar (per h):0.05:0.0001:1;p:Protease susceptibility without sugar (per h):0.5:0.001:5;r:Shielding per glycan (%):40:0:90;T:Temperature (°C):37:0:60',
 p=>{const stab=p.g+p.n*p.s,
 shield=Math.pow(1-p.r/100,p.n),
 agg=p.a*shield,
 prot=p.p*shield,
 life=Math.log(2)/Math.max(1e-9,prot),
 mass=p.n*p.m,
 fU=1/(1+Math.exp(stab/(R*T0(p.T)))),
 fU0=1/(1+Math.exp(p.g/(R*T0(p.T)))),
 ns=lin(0,8,9).map(Math.round),
 gs=ns.map(x=>p.g+x*p.s),
 ls=ns.map(x=>Math.log10(Math.log(2)/Math.max(1e-9,p.p*Math.pow(1-p.r/100,x)))),
 tm=p.n*p.s/0.3;                                     /* about 0.3 kcal/mol per degree near the melting temperature */
 return {metrics:[['Glycans',p.n],['Stability with the sugars (kcal/mol)',stab],['Rise in melting temperature (°C)',tm],['Unfolded fraction without sugar (%)',100*fU0],['Unfolded fraction with sugar (%)',100*fU],['Mass added (kDa)',mass],['Aggregation rate (per h)',agg],['Half-life against protease (h)',life],['Reading',p.n===0?'the bare protein':shield<0.2?'well protected, which is why secreted and serum proteins are so heavily glycosylated':'partly protected']],
 note:'N-linked glycans add a few tenths to a kilocalorie per mole each, mostly by restricting the unfolded chain rather than by binding the folded state, and the gain is largest when the sugar sits in a turn. Their bigger effect is kinetic: they keep proteases and other proteins away, and they are why so many therapeutic proteins are made in cells that can glycosylate.',
 plots:[plot('Stability against the number of glycans','Glycans','Stability (kcal/mol)',[['This protein',ns,gs],['This case',[p.n],[stab],'dots']]),
  plot('Protection against protease','Glycans','log₁₀ half-life (h)',[['This protein',ns,ls],['This case',[p.n],[Math.log10(life)],'dots']])]};});

E('core-repacking','Designing a core','','Designing the inside of a protein is a counting problem: pick a residue and a rotamer at every buried position so that the volumes add up and nothing clashes. The number of possibilities is why it took computers.',
 'n:Core positions#:12:3:30;a:Residues allowed at each#:6:2:20;r:Rotamers per residue#:5:1:20;v:Volume of the cavity (Å³):1800:300:5000;t:Tolerance on the volume (%):5:1:20;c:Clash rate (%):70:0:95;S:Seed#:131:1:999',
 p=>{const space=Math.pow(p.a*p.r,p.n),
 logSpace=p.n*Math.log10(p.a*p.r),
 target=p.v,
 G=rng(p.S),
 trials=20000,
 sizes=[88.6,114.1,140,166.7,189.9,227.8,108.5,162.9],
 hits=(()=>{let k=0;for(let i=0;i<trials;i++){let v=0;for(let j=0;j<p.n;j++)v+=sizes[Math.floor(G()*Math.min(sizes.length,p.a))];
  if(Math.abs(v-target)/target<p.t/100&&G()>p.c/100)k++;}return k;})(),
 frac=hits/trials,
 good=space*frac,
 perSec=1e7,
 time=space/perSec,
 ns=lin(3,30,28).map(Math.round),ls=ns.map(x=>x*Math.log10(p.a*p.r)),
 meanV=mean(sizes.slice(0,Math.min(sizes.length,p.a)))*p.n;
 return {metrics:[['Core positions',p.n],['Sequences and rotamers to consider',space],['log₁₀ of that number',logSpace],['Mean volume of a random core (Å³)',meanV],['Target volume (Å³)',target],['Fraction that fit and do not clash (%)',100*frac],['Designs that would work',good],['Time for a brute-force search (s)',time],['Reading',logSpace>12?'far too many to enumerate, which is why dead-end elimination and simulated annealing are used':'small enough to search exhaustively']],
 note:'Dahiyat and Mayo designed a whole zinc-finger fold this way in 1997 by searching some ten to the twenty-seventh combinations with dead-end elimination, which removes rotamers that cannot be in the best answer. Cores designed by packing alone are usually too tight, and the best designs leave a little room.',
 plots:[plot('Size of the search','Core positions','log₁₀ combinations',[['This design',ns,ls],['This case',[p.n],[logSpace],'dots']]),
  plot('How well the volume matches','Volume of the core (Å³)','Target',[['Random cores',[meanV*0.8,meanV,meanV*1.2],[target,target,target],'dots'],['Target volume',[meanV*0.8,meanV*1.2],[target,target],'dash']])]};});

E('helical-bundle-design','Designing a coiled coil','','A coiled coil is the one piece of protein structure that can be written down as geometry. Two parameters and a repeat of seven residues decide how many helices there are and how they sit.',
 'n:Helices#:2:2:7;h:Heptad positions buried=a and d|a, d and e|a, d, e and g;l:Length (heptads)#:5:2:12;r:Superhelical radius (Å):5.0:4:14;p:Superhelical pitch (Å):140:80:300;c:Core residue=Leu|Ile|Ala|Val|Phe',
 p=>{const res=p.l*7,
 rise=1.495,                                          /* Å per residue along the helix */
 len=res*rise,
 alpha=Math.atan(2*Math.PI*p.r/p.p),
 degrees=alpha*180/Math.PI,
 turns=len/p.p,
 nBuried={'a and d':2,'a, d and e':3,'a, d, e and g':4}[p.h]*p.l,
 code=Object.keys(AA).find(c=>AA[c].n===p.c),
 burial=(AA[code].sa-AA.G.sa)*0.8,                     /* side chain alone */
 dG=-nBuried*burial*25/1e3*p.n,
 radiusWanted={2:4.9,3:6.3,4:7.2,5:8.6,6:9.5,7:9.8}[p.n],
 fit=Math.abs(p.r-radiusWanted),
 pack=p.c==='Ile'||p.c==='Leu'?'good':p.c==='Ala'?'too small, the helices come too close':'possible but unusual',
 ls=lin(2,12,11).map(Math.round),gs=ls.map(x=>-{'a and d':2,'a, d and e':3,'a, d, e and g':4}[p.h]*x*burial*25/1e3*p.n),
 rs=lin(4,14,51),fs=rs.map(x=>Math.atan(2*Math.PI*x/p.p)*180/Math.PI);
 return {metrics:[['Helices',p.n],['Residues per helix',res],['Length of the bundle (Å)',len],['Superhelical angle (°)',degrees],['Superhelical turns over the bundle',turns],['Buried positions per helix',nBuried],['Hydrophobic burial energy (kcal/mol)',dG],['Radius expected for '+p.n+' helices (Å)',radiusWanted],['Reading',fit<0.6?'the radius matches the number of helices, so this bundle should form':'the radius does not match the oligomer state, so another number of helices would win']],
 note:'Crick worked out the geometry in 1953 and it still holds: the heptad repeat exists because three and a half residues per turn makes a stripe that winds slowly around the helix, and the supercoil is what keeps that stripe straight. Harbury showed that changing the residues at a and d alone switches a designed peptide between dimer, trimer and tetramer.',
 plots:[plot('Burial energy against length','Length (heptads)','Burial energy (kcal/mol)',[['This design',ls,gs],['This length',[p.l],[dG],'dots']]),
  plot('Superhelical angle against radius','Superhelical radius (Å)','Angle (°)',[['This pitch',rs,fs],['This design',[p.r],[degrees],'dots']])]};});

E('limited-proteolysis','Reading a fold with a protease','','A protease cuts only where the chain can reach its active site stretched out. Add a little of one to a folded protein and it finds the loops, the tails and anything that has come loose.',
 'g:Stability (kcal/mol):8:0:20;k:Rate of cutting an exposed site (per s):0.01:0.0001:10;n:Cleavage sites#:12:1:60;f:Sites in flexible regions#:2:0:20;c:Protease concentration (nmol/L):10:0.01:1000;t:Time (min):30:0.1:600;m:Mechanism=Local unfolding|Global unfolding;T:Temperature (°C):25:0:60',
 p=>{const T=T0(p.T),
 Kglobal=Math.exp(-p.g/(R*T)),
 Klocal=Math.exp(-(p.g*0.4)/(R*T)),
 K=p.m==='Global unfolding'?Kglobal:Klocal,
 rate=K*p.k*(p.c/10),
 flexRate=p.k*(p.c/10),
 tSec=p.t*60,
 cutStruct=1-Math.exp(-rate*tSec),
 cutFlex=1-Math.exp(-flexRate*tSec),
 frags=p.f*cutFlex+(p.n-p.f)*cutStruct,
 window=Math.log(2)/Math.max(1e-12,flexRate)/60,
 ratio=flexRate/Math.max(1e-30,rate),
 ts=lin(0,p.t,120),
 fs=ts.map(x=>1-Math.exp(-flexRate*x*60)),
 ss=ts.map(x=>1-Math.exp(-rate*x*60)),
 gs=lin(0,20,81),rs=gs.map(x=>Math.log10(Math.max(1e-20,Math.exp(-(p.m==='Global unfolding'?x:x*0.4)/(R*T))*p.k*(p.c/10))));
 return {metrics:[['Equilibrium constant for opening',K],['Rate of cutting a structured site (per s)',rate],['Rate of cutting a flexible site (per s)',flexRate],['Times faster at a flexible site',ratio],['Flexible sites cut after '+p.t+' min (%)',100*cutFlex],['Structured sites cut (%)',100*cutStruct],['Fragments expected',frags],['Half-life of a flexible site (min)',window],['Reading',cutFlex>0.8&&cutStruct<0.2?'a clean separation, so the experiment maps the flexible regions':cutStruct>0.5?'the protein is cut everywhere, so the conditions are too harsh':'too little cutting to see anything yet']],
 note:'Pulse proteolysis turns this into a stability measurement: give the protein a short, hard burst of protease and only the molecules that were folded at that moment survive, so the fraction left is the folded fraction. It needs no spectroscopic signal at all, which is why it works on proteins in cell lysate.',
 plots:[plot('Cutting against time','Time (min)','Fraction cut',[['Flexible sites',ts,fs],['Structured sites',ts,ss]],{ymin:0,ymax:1}),
  plot('Cutting rate against stability','Stability (kcal/mol)','log₁₀ rate at a structured site (per s)',[['This protein',gs,rs],['This stability',[p.g],[Math.log10(Math.max(1e-20,rate))],'dots']])]};});
})();
