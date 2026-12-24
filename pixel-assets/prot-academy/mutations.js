/* Protein Biophysics Academy — what mutations do to a fold. */
(()=>{'use strict';const {family,plot,lin,rng}=QSeq,{mean,sd,hist}=QSeq.sg,{AA,ORD,SEQ,fracFolded,kcal}=QSeq.pr;
const E=family('prot-mutations',{title:'Mutations & Stability',tag:'MUTATIONS',blurb:'Cavities left by cutting a side chain back, double-mutant cycles, alanine scanning of an interface, additivity and where it fails, designing for heat, the distribution of effects over a whole protein, the price function charges stability, aggregation, abundance in the cell, and what glycine and proline do to the backbone.',model:'Stability changes are built from transfer free energies, cavity volumes and backbone entropy with published coefficients; coupling energies come from thermodynamic cycles; distributions are simulated with fixed seeds.'});
const R=kcal,T0=c=>c+273.15;

E('cavity-mutations','Cutting a side chain back','','Replace a large buried residue with a small one and the protein loses the contacts the side chain made and gains a hole. Matthews measured the price in lysozyme, and it is about twenty-five calories per cubic ångström.',
 'f:Residue removed=Leu|Ile|Phe|Met|Val|Trp|Tyr;t:Replaced by=Ala|Gly|Ser|Val;b:Fraction buried (%):95:0:100;c:Cost of the cavity (cal per mol per Å³):24:10:40;h:Hydrophobic term (cal per mol per Å²):25:15:35;r:Relaxation of the structure (%):30:0:80;g:Stability of the parent (kcal/mol):9:1:20;T:Temperature (°C):25:0:80',
 p=>{const from=Object.keys(AA).find(c=>AA[c].n===p.f),to=Object.keys(AA).find(c=>AA[c].n===p.t),
 dV=(AA[from].v-AA[to].v)*(1-p.r/100),
 dA=(AA[from].sa-AA[to].sa)*p.b/100,
 cav=dV*p.c/1e3,
 hyd=dA*p.h/1e3,
 ddG=cav+hyd,                                         /* both terms oppose the mutant */
 left=p.g-ddG,
 f=fracFolded(left,T0(p.T)),
 vs=lin(0,170,60),gs=vs.map(v=>v*p.c/1e3+v*1.1*p.h/1e3),
 bs=lin(0,100,51),bg=bs.map(b=>dV*p.c/1e3+(AA[from].sa-AA[to].sa)*b/100*p.h/1e3),
 slope=(p.c+1.1*p.h)/1e3;
 return {metrics:[['Mutation',AA[from].n+' to '+AA[to].n],['Volume lost (Å³)',dV],['Surface no longer buried (Å²)',dA],['Cost of the hole (kcal/mol)',dV*p.c/1e3],['Cost of the lost contacts (kcal/mol)',hyd],['Total destabilisation (kcal/mol)',ddG],['Stability of the mutant (kcal/mol)',left],['Folded fraction of the mutant (%)',100*f],['Reading',left<0?'this mutant would be unfolded in the cell':left<3?'marginally folded, and likely to be degraded':'still comfortably folded']],
 note:'The large-to-small series in T4 lysozyme gave a straight line of destabilisation against cavity volume with a slope near twenty-four to thirty-three calories per mole per cubic ångström, and the structures showed the protein relaxing only partly into the hole. The same arithmetic explains why leucine to alanine in a core costs three to five kilocalories per mole almost wherever it is tried.',
 plots:[plot('Destabilisation against the volume lost','Volume lost (Å³)','Destabilisation (kcal/mol)',[['The series',vs,gs],['This mutation',[dV],[ddG],'dots']]),
  plot('Destabilisation against burial','Fraction buried (%)','Destabilisation (kcal/mol)',[['This mutation',bs,bg],['This burial',[p.b],[ddG],'dots']])]};},
 [['Leucine to alanine in a core',{f:'Leu',t:'Ala',b:95}],['A surface mutation',{f:'Leu',t:'Ala',b:10}]]);

E('double-mutant-cycles','Measuring one interaction','','Make two mutations separately and then together. If the effects simply add, the two residues were not talking to each other; if they do not, the difference is the energy of the interaction between them.',
 'a:First mutation alone (kcal/mol):1.8:0:5;b:Second mutation alone (kcal/mol):2.1:0:5;d:Both together (kcal/mol):2.7:0:10;e:Error on each measurement (kcal/mol):0.1:0:0.5;r:Distance between the residues (Å):4:2:20;T:Temperature (°C):25:0:60;S:Seed#:31:1:999',
 p=>{const G=rng(p.S),
 coupling=p.a+p.b-p.d,
 err=p.e*2,
 fold=Math.exp(coupling/(R*T0(p.T))),
 sig=Math.abs(coupling)/Math.max(err,1e-9),
 rs=lin(2,20,60),cs=rs.map(x=>coupling*Math.exp(-(x-p.r)/3)),
 reps=Array.from({length:40},()=>p.a+p.b-p.d+G.normal()*err),
 m=mean(reps),s=sd(reps),
 h=hist(reps,m-4*s-1e-9,m+4*s+1e-9,14);
 return {metrics:[['First mutation (kcal/mol)',p.a],['Second mutation (kcal/mol)',p.b],['Both together (kcal/mol)',p.d],['Sum if they were independent (kcal/mol)',p.a+p.b],['Coupling energy (kcal/mol)',coupling],['Uncertainty on the coupling (kcal/mol)',err],['Significance (standard deviations)',sig],['Factor in the equilibrium constant',fold],['Reading',sig<2?'not distinguishable from zero, so these residues are independent':coupling>0?'the two residues help each other, as a contact pair does':'the two residues work against each other']],
 note:'The method is exact in the sense that it needs no structure and no model: whatever the mutations do to the rest of the protein cancels in the cycle. It is how the barnase and barstar interface was mapped residue by residue, and how ion pairs were shown to be worth far less than their geometry suggests.',
 plots:[plot('The cycle','Mutations made','Destabilisation (kcal/mol)',[['Measured',[0,1,2,3],[0,p.a,p.b,p.d],'bar']],{xlabels:['Wild type','First','Second','Both']}),
  plot('Repeated measurements of the coupling','Coupling energy (kcal/mol)','Times seen',[['Repeats',h.x,h.n,'bar']],{ymin:0})]};});

E('alanine-scanning','Hot spots in an interface','','Cut every side chain in an interface back to alanine and most of them cost nothing. A handful cost more than a kilocalorie and a half, and those few hold the complex together.',
 'n:Residues in the interface#:24:5:60;h:Hot spots#:3:0:10;s:Energy of a hot spot (kcal/mol):2.5:1:5;c:Energy of the rest (kcal/mol):0.2:0:1.5;v:Scatter (kcal/mol):0.2:0:1;k:Affinity of the complex (nmol/L):10:0.001:10000;T:Temperature (°C):25:0:50;S:Seed#:41:1:999',
 p=>{const G=rng(p.S),T=T0(p.T),
 vals=Array.from({length:p.n},(_,i)=>Math.max(0,(i<p.h?p.s:p.c)+G.normal()*p.v)),
 total=vals.reduce((a,b)=>a+b,0),
 hot=vals.filter(x=>x>1).length,
 share=100*vals.filter(x=>x>1).reduce((a,b)=>a+b,0)/total,
 dG=R*T*Math.log(p.k*1e-9),
 worst=Math.max(...vals),
 kdWorst=p.k*Math.exp(worst/(R*T)),
 srt=vals.slice().sort((a,b)=>b-a);
 return {metrics:[['Residues scanned',p.n],['Residues worth more than 1 kcal/mol',hot],['Sum of all the effects (kcal/mol)',total],['Share held by the hot spots (%)',share],['Binding free energy of the complex (kcal/mol)',dG],['Largest single effect (kcal/mol)',worst],['Affinity after the worst mutation (nmol/L)',kdWorst],['Mean effect per residue (kcal/mol)',total/p.n],['Reading',share>50?'a classic hot spot, where a few residues do most of the binding':'the binding energy is spread out, which is harder to target with a drug']],
 note:'Clackson and Wells scanned the growth hormone receptor interface and found that of some thirty residues in contact, two accounted for most of the binding energy. Hot spots are usually tryptophan, arginine and tyrosine, and they sit in the middle of the interface surrounded by a ring of residues that keeps water out.',
 plots:[plot('The scan','Residue','Loss of binding energy (kcal/mol)',[['Interface residues',lin(1,p.n,p.n),vals,'bar']],{ymin:0}),
  plot('Sorted, as it is usually shown','Rank','Loss of binding energy (kcal/mol)',[['Sorted',lin(1,p.n,p.n),srt,'bar'],['Hot spot threshold',lin(1,p.n,p.n),vals.map(()=>1),'dash']],{ymin:0})]};});

E('additivity-and-epistasis','When two mutations do not add up','','Most pairs of mutations add their effects, which is what makes protein engineering possible at all. The exceptions are the interesting ones, and they come in two kinds.',
 'n:Mutations combined#:6:1:15;e:Mean effect of one (kcal/mol):-0.8:-3:2;v:Scatter (kcal/mol):0.5:0:2;c:Mean coupling between pairs (kcal/mol):0.1:-0.5:0.5;g:Stability of the parent (kcal/mol):8:0:20;t:Threshold for function (kcal/mol):3:0:10;S:Seed#:53:1:999',
 p=>{const G=rng(p.S),
 eff=Array.from({length:p.n},()=>p.e+G.normal()*p.v),
 pairs=[];for(let i=0;i<p.n;i++)for(let j=i+1;j<p.n;j++)pairs.push(p.c+G.normal()*p.v/2);
 const addSum=eff.reduce((a,b)=>a+b,0),
 coup=pairs.reduce((a,b)=>a+b,0),
 real=addSum+coup,
 pred=p.g+addSum,
 obs=p.g+real,
 ks=lin(1,p.n,p.n).map(Math.round),
 padd=ks.map(k=>p.g+eff.slice(0,k).reduce((a,b)=>a+b,0)),
 idx=(i,j)=>{let t=0;for(let a=0;a<i;a++)t+=p.n-1-a;return t+(j-i-1);},
 pobs=ks.map(k=>{let s=0,c=0;for(let i=0;i<k;i++){s+=eff[i];for(let j=i+1;j<k;j++)c+=pairs[idx(i,j)];}return p.g+s+c;}),
 works=obs>p.t,
 worksAdd=pred>p.t,
 nPairs=pairs.length;
 return {metrics:[['Mutations combined',p.n],['Sum of the single effects (kcal/mol)',addSum],['Pairs that can interact',nPairs],['Total coupling (kcal/mol)',coup],['Predicted stability if additive (kcal/mol)',pred],['Stability actually reached (kcal/mol)',obs],['Difference (kcal/mol)',obs-pred],['Still above the threshold for function',works?'yes':'no'],['Reading',Math.abs(obs-pred)<0.5?'additive to within the error of most measurements':coup>0?'positive epistasis, so the combination is better than the parts':'negative epistasis, so the mutations get in each other\u2019s way']],
 note:'Additivity holds because most mutations are far apart on the structure and share no contacts. It fails when they touch, when both act on the same bond, or when the protein is already so destabilised that the next mutation has nothing left to take away. That last kind of epistasis is what limits how far a protein can be evolved in one go.',
 plots:[plot('Stability as mutations are added','Mutations','Stability (kcal/mol)',[['If additive',ks,padd],['With coupling',ks,pobs],['Threshold',ks,ks.map(()=>p.t),'dash']]),
  plot('The single effects','Mutation','Effect on stability (kcal/mol)',[['Mutations',lin(1,p.n,p.n),eff,'bar']])]};});

E('thermostability-design','Making a protein survive the heat','','There are only a few ways to raise a melting temperature, and they all come down to adding stability at the temperature where you need it. The arithmetic says how many mutations a given rise will take.',
 'm:Melting temperature now (°C):55:20:95;h:Enthalpy of unfolding (kcal/mol):110:30:300;c:Heat capacity change (kcal per mol per K):1.6:0.3:4;d:Target melting temperature (°C):75:30:120;s:Stability added per mutation (kcal/mol):0.6:0.1:2;f:Fraction of mutations that work (%):30:5:100;m2:Strategy=Consensus|Proline and glycine|Salt-bridge networks|Disulfides',
 p=>{const Tm=T0(p.m),Td=T0(p.d),
 need=(()=>{const dG=t=>p.h*(1-t/Tm)-p.c*((Tm-t)+t*Math.log(t/Tm));return -dG(Td);})(),
 per=p.s*{Consensus:1,'Proline and glycine':0.9,'Salt-bridge networks':1.1,Disulfides:1.6}[p.m2],
 nMut=need/per,
 tried=nMut/(p.f/100),
 ds=lin(0,60,61),ns=ds.map(d=>{const t=T0(p.m+d);const dG=p.h*(1-t/Tm)-p.c*((Tm-t)+t*Math.log(t/Tm));return -dG/per;}),
 perDeg=ns[10]/10,
 risk=nMut>12?'high':nMut>6?'moderate':'low',
 dGat25=p.h*(1-298.15/Tm)-p.c*((Tm-298.15)+298.15*Math.log(298.15/Tm));
 return {metrics:[['Melting temperature now (°C)',p.m],['Target (°C)',p.d],['Stability needed at the target (kcal/mol)',need],['Strategy',p.m2],['Stability per successful mutation (kcal/mol)',per],['Successful mutations needed',nMut],['Mutations that must be tried',tried],['Mutations per degree',perDeg],['Risk to activity',risk],['Stability at 25 °C now (kcal/mol)',dGat25]],
 note:'A degree of melting temperature costs roughly a tenth to a fifth of a kilocalorie per mole for a typical small protein, so twenty degrees takes two to four kilocalories per mole and a handful of good mutations. Consensus design finds them without a structure by taking the commonest residue at each position in a family, and typically gets ten to twenty degrees for a dozen changes.',
 plots:[plot('Mutations needed for a given rise','Rise in melting temperature (°C)','Successful mutations needed',[['This protein',ds,ns],['This target',[p.d-p.m],[nMut],'dots']],{ymin:0}),
  plot('Stability curve now and after','Temperature (°C)','Stability (kcal/mol)',[['Now',lin(0,120,121),lin(0,120,121).map(t=>{const x=T0(t);return p.h*(1-x/Tm)-p.c*((Tm-x)+x*Math.log(x/Tm));})],['After',lin(0,120,121),lin(0,120,121).map(t=>{const x=T0(t);return p.h*(1-x/Tm)-p.c*((Tm-x)+x*Math.log(x/Tm))+need;})],['Zero',lin(0,120,121),lin(0,120,121).map(()=>0),'dash']])]};});

E('ddg-distribution','Every mutation of a whole protein','','Mutate every residue to everything else and the distribution of effects is always the same shape: a narrow peak near zero, a long tail of destabilising changes, and almost nothing that helps.',
 'n:Residues#:100:20:400;b:Fraction buried (%):30:5:60;c:Mean effect at buried sites (kcal/mol):2.2:0.5:4;s:Mean effect at exposed sites (kcal/mol):0.6:0:1.5;v:Scatter (kcal/mol):0.5:0.1:2;g:Stability of the parent (kcal/mol):5:1:20;t:Threshold for folding (kcal/mol):0:-3:5;S:Seed#:61:1:999',
 p=>{const G=rng(p.S),N=p.n*19,
 vals=[];
 for(let i=0;i<p.n;i++){const bur=i<p.n*p.b/100;
  for(let j=0;j<19;j++){const z=G.normal();vals.push((bur?p.c:p.s)+p.v*z+(G()<0.1?1.5*Math.abs(G.normal()):0));}}
 const dead=vals.filter(x=>p.g-x<p.t).length,
 helps=vals.filter(x=>x<-0.25).length,
 neutral=vals.filter(x=>Math.abs(x)<=0.5).length,
 m=mean(vals),s2=sd(vals),
 h=hist(vals,-3,8,44),
 med=vals.slice().sort((a,b)=>a-b)[Math.floor(N/2)],
 worst=Math.max(...vals);
 return {metrics:[['Mutations considered',N],['Mean effect (kcal/mol)',m],['Median effect (kcal/mol)',med],['Spread (kcal/mol)',s2],['Within half a kilocalorie of neutral (%)',100*neutral/N],['Stabilising by more than 0.25 kcal/mol (%)',100*helps/N],['Mutations that would unfold the protein (%)',100*dead/N],['Worst single mutation (kcal/mol)',worst],['Reading',100*helps/N<5?'almost nothing improves a protein by chance, which is why directed evolution needs numbers':'this protein has room to be improved']],
 note:'Large stability datasets agree on the shape: a mode near zero point five kilocalories per mole of destabilisation, a quarter of mutations costing more than two, and under five per cent stabilising. A protein sitting five kilocalories per mole above the folding threshold can therefore absorb most single mutations and very few doubles at buried sites.',
 plots:[plot('Distribution of effects','Change in stability (kcal/mol)','Mutations',[['All mutations',h.x,h.n,'bar']],{ymin:0}),
  plot('Fraction of the protein left folded','Change in stability (kcal/mol)','Mutations that still fold (%)',[['Cumulative',h.x,h.x.map(x=>100*vals.filter(v=>v<=x&&p.g-v>=p.t).length/N)]],{ymin:0})]};});

E('stability-function-tradeoff','Function costs stability','','Active sites are made of strained geometry and buried charges, which is exactly what a stable fold avoids. Taking the active site apart almost always makes the protein more stable and useless.',
 'g:Stability of the enzyme (kcal/mol):7:0:20;n:Active-site residues#:5:1:15;c:Stability each costs (kcal/mol):1.2:0:3;k:Turnover number (per s):300:0.1:10000;r:Activity kept after removing one (%):5:0:100;t:Threshold for folding (kcal/mol):2:0:8;T:Temperature (°C):37:0:80;m:Mutations removed#:0:0:15',
 p=>{const removed=Math.min(p.m,p.n),
 gain=removed*p.c,
 stab=p.g+gain,
 act=p.k*Math.pow(p.r/100,removed),
 ideal=p.g+p.n*p.c,
 ms=lin(0,p.n,p.n+1).map(Math.round),
 gs=ms.map(x=>p.g+x*p.c),
 as=ms.map(x=>Math.log10(Math.max(1e-12,p.k*Math.pow(p.r/100,x)))),
 f=fracFolded(stab,T0(p.T)),
 margin=stab-p.t;
 return {metrics:[['Active-site residues',p.n],['Residues removed',removed],['Stability now (kcal/mol)',stab],['Stability if the site were taken out entirely (kcal/mol)',ideal],['Price the active site charges (kcal/mol)',p.n*p.c],['Turnover number now (per s)',act],['Activity left (%)',100*act/p.k],['Margin above the folding threshold (kcal/mol)',margin],['Reading',removed===0?'the working enzyme, paying for its active site in stability':act/p.k<0.01?'stable and nearly dead, the usual outcome of this experiment':'part way along the trade-off']],
 note:'Barnase, T4 lysozyme and triosephosphate isomerase all gain one to four kilocalories per mole when their catalytic residues are replaced, and all lose most of their activity. The trade-off is why enzymes are marginally stable: evolution has spent the margin on the active site rather than on the fold.',
 plots:[plot('Stability against residues removed','Residues removed','Stability (kcal/mol)',[['Stability',ms,gs],['Threshold',ms,ms.map(()=>p.t),'dash'],['This case',[removed],[stab],'dots']]),
  plot('Activity against residues removed','Residues removed','log₁₀ turnover (per s)',[['Activity',ms,as],['This case',[removed],[Math.log10(Math.max(1e-12,act))],'dots']])]};});

E('mutation-and-aggregation','Destabilise a protein and it clumps','','Aggregation needs unfolded or partly unfolded molecules, so anything that makes those more common makes aggregation faster. That is the mechanism behind a long list of disease mutations.',
 'g:Stability of the parent (kcal/mol):8:0:20;d:Destabilisation by the mutation (kcal/mol):3:0:8;c:Protein concentration (µmol/L):20:0.1:500;k:Aggregation rate constant (per µmol/L per s):0.01:1e-5:1;T:Temperature (°C):37:0:60;a:Aggregation-prone stretch (0 to 1):0.5:0:1;t:Time (h):24:0.1:720;h:Chaperone capacity (µmol/L):0:0:1',
 p=>{const T=T0(p.T),
 fU=g=>1/(1+Math.exp(g/(R*T))),
 u0=fU(p.g),u1=fU(p.g-p.d),
 free=Math.max(0,p.c*u1-p.h),
 rate=p.k*p.a*free*free,
 half=rate>0?p.c/(2*rate)/3600:Infinity,
 done=1-Math.exp(-rate*p.t*3600/p.c),
 fold=u1/u0,
 ds=lin(0,8,81),rs=ds.map(x=>{const u=fU(p.g-x),fr=Math.max(0,p.c*u-p.h);return Math.log10(Math.max(1e-20,p.k*p.a*fr*fr));}),
 cs=lin(0.1,500,80),cr=cs.map(x=>{const fr=Math.max(0,x*u1-p.h);return Math.log10(Math.max(1e-20,p.k*p.a*fr*fr));});
 return {metrics:[['Unfolded fraction of the parent (%)',100*u0],['Unfolded fraction of the mutant (%)',100*u1],['Increase in the unfolded population (times)',fold],['Free unfolded protein above the chaperones (µmol/L)',free],['Aggregation rate (µmol per L per s)',rate],['Half of the protein aggregated after (h)',isFinite(half)?half:'never at this rate'],['Aggregated after '+p.t+' h (%)',100*Math.min(1,Math.max(0,done))],['Chaperone capacity (µmol/L)',p.h],['Reading',free<=0?'the chaperones mop up everything that unfolds':fold>100?'a hundredfold change in the unfolded population, which is how destabilising disease mutations act':'a modest increase in risk']],
 note:'Because the unfolded population depends exponentially on stability, two kilocalories per mole can change it thirtyfold and the rate of a second-order aggregation nearly a thousandfold. Transthyretin, lysozyme and superoxide dismutase all have amyloid mutations whose only measurable biophysical effect is that they lower stability.',
 plots:[plot('Rate against destabilisation','Destabilisation (kcal/mol)','log₁₀ aggregation rate',[['This protein',ds,rs],['This mutant',[p.d],[Math.log10(Math.max(1e-20,rate))],'dots']]),
  plot('Rate against concentration','Concentration (µmol/L)','log₁₀ aggregation rate',[['This mutant',cs,cr],['This concentration',[p.c],[Math.log10(Math.max(1e-20,rate))],'dots']])]};});

E('stability-and-abundance','Why unstable proteins disappear','','A cell degrades what it cannot fold. The amount of a mutant protein that survives is set by the competition between folding and the machinery that clears away what has not folded.',
 'g:Stability (kcal/mol):6:-2:15;s:Synthesis rate (molecules per s):10:0.1:1000;d:Degradation of the folded protein (per h):0.05:0.001:1;u:Degradation of the unfolded state (per h):20:0.1:200;T:Temperature (°C):37:0:45;c:Cell volume (µm³):1000:0.1:5000;m:Destabilisation by a mutation (kcal/mol):2:0:8',
 p=>{const T=T0(p.T),
 fU=g=>1/(1+Math.exp(g/(R*T))),
 abundance=g=>{const u=fU(g),k=(1-u)*p.d+u*p.u;return p.s*3600/k;},
 wt=abundance(p.g),mut=abundance(p.g-p.m),
 ratio=mut/wt,
 uw=fU(p.g),um=fU(p.g-p.m),
 gs=lin(-2,15,70),as=gs.map(g=>Math.log10(abundance(g))),
 conc=mut/(p.c*1e-15*6.022e23)*1e9,
 half=Math.log(2)/((1-um)*p.d+um*p.u);
 return {metrics:[['Unfolded fraction, wild type (%)',100*uw],['Unfolded fraction, mutant (%)',100*um],['Molecules of wild type at steady state',wt],['Molecules of mutant at steady state',mut],['Fraction of wild-type level (%)',100*ratio],['Half-life of the mutant (h)',half],['Concentration of the mutant (nmol/L)',conc],['Effective degradation rate (per h)',(1-um)*p.d+um*p.u],['Reading',ratio<0.2?'most of the mutant is destroyed before it can work, which is how many disease alleles act':'the mutant survives well enough to function']],
 note:'This is why so many loss-of-function variants are simply unstable: the protein is made normally and then cleared. It is also why a chemical chaperone can rescue them, and why the rescue works on the amount of protein rather than on its activity.',
 plots:[plot('Abundance against stability','Stability (kcal/mol)','log₁₀ molecules per cell',[['Steady state',gs,as],['Wild type',[p.g],[Math.log10(wt)],'dots'],['Mutant',[p.g-p.m],[Math.log10(mut)],'dots']]),
  plot('Unfolded fraction against stability','Stability (kcal/mol)','Unfolded fraction',[['At this temperature',gs,gs.map(fU)]],{ymin:0,ymax:1})]};});

E('backbone-substitutions','Glycine, proline and the backbone','','Two residues act on the chain itself rather than on its contacts. Glycine gives the unfolded state freedom it has to pay back on folding; proline takes freedom away.',
 'm:Mutation=Glycine to alanine|Alanine to glycine|Anything to proline|Proline to anything;n:Sites changed#:1:1:10;s:Backbone entropy of glycine (cal per mol per K):4.0:2:6;T:Temperature (°C):25:0:80;a:Strain introduced by proline (kcal/mol):0.8:0:3;g:Stability of the parent (kcal/mol):8:0:20;r:Residue is in a turn=No|Yes',
 p=>{const T=T0(p.T),
 turn=p.r==='Yes',
 ent=p.s*1e-3*T,
 base={'Glycine to alanine':ent,'Alanine to glycine':-ent,'Anything to proline':ent*0.75-p.a,'Proline to anything':-(ent*0.75-p.a)}[p.m],
 pen=turn&&/to alanine|to proline/.test(p.m)?-1.2:0,
 per=base+pen,
 total=per*p.n,
 after=p.g+total,
 ts=lin(0,80,81),es=ts.map(t=>p.s*1e-3*T0(t)*(p.m==='Alanine to glycine'?-1:1)),
 ns=lin(1,10,10).map(Math.round),gs=ns.map(x=>p.g+per*x);
 return {metrics:[['Mutation',p.m],['Entropy term at this temperature (kcal/mol)',ent],['Change per site (kcal/mol)',per],['Penalty for being in a turn (kcal/mol)',pen],['Sites changed',p.n],['Total change in stability (kcal/mol)',total],['Stability after (kcal/mol)',after],['Factor in the folding equilibrium',Math.exp(total/(R*T))],['Reading',per>0.3?'a real gain, of the kind used to stabilise enzymes':per<-0.3?'destabilising, as replacing a turn residue usually is':'close to neutral']],
 note:'Matthews stabilised T4 lysozyme by putting glycines into alanines and alanines into glycines in the right places, gaining a few tenths of a kilocalorie per mole each time. The gain is entropic and so grows with temperature, which is one reason thermophilic proteins are rich in proline at the ends of their loops.',
 plots:[plot('Entropic term against temperature','Temperature (°C)','Change in stability (kcal/mol)',[['Backbone entropy',ts,es],['This temperature',[p.T],[per],'dots']]),
  plot('Stability as sites are changed','Sites changed','Stability (kcal/mol)',[['This protein',ns,gs],['Parent',ns,ns.map(()=>p.g),'dash']])]};});
})();
