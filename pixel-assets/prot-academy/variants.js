/* Protein Biophysics Academy — conservation, variants and mutational scanning. */
(()=>{'use strict';const {family,plot,map,lin,rng}=QSeq,{mean,sd,hist}=QSeq.sg,{AA,ORD,SEQ,blosum,kcal}=QSeq.pr;
const E=family('prot-variants',{title:'Variants & Scanning',tag:'VARIANTS',blurb:'Substitution matrices and what they encode, conservation from an alignment, deep mutational scans, predicting the effect of a variant, maps of epistasis, walks on a fitness landscape, constraint in human populations, how well a classifier really does, recurrent variants, and which changes the genetic code puts within reach.',model:'Matrices are the published BLOSUM62 scores; alignments, scans and population samples are simulated with fixed seeds from explicit models of selection; classifier performance is computed exactly from the simulated score distributions.'});
const R=kcal,T0=c=>c+273.15;
const CODE={TTT:'F',TTC:'F',TTA:'L',TTG:'L',CTT:'L',CTC:'L',CTA:'L',CTG:'L',ATT:'I',ATC:'I',ATA:'I',ATG:'M',GTT:'V',GTC:'V',GTA:'V',GTG:'V',TCT:'S',TCC:'S',TCA:'S',TCG:'S',CCT:'P',CCC:'P',CCA:'P',CCG:'P',ACT:'T',ACC:'T',ACA:'T',ACG:'T',GCT:'A',GCC:'A',GCA:'A',GCG:'A',TAT:'Y',TAC:'Y',TAA:'*',TAG:'*',CAT:'H',CAC:'H',CAA:'Q',CAG:'Q',AAT:'N',AAC:'N',AAA:'K',AAG:'K',GAT:'D',GAC:'D',GAA:'E',GAG:'E',TGT:'C',TGC:'C',TGA:'*',TGG:'W',CGT:'R',CGC:'R',CGA:'R',CGG:'R',AGT:'S',AGC:'S',AGA:'R',AGG:'R',GGT:'G',GGC:'G',GGA:'G',GGG:'G'};

E('substitution-matrices','What a scoring matrix knows','','A substitution matrix is a table of how often one residue replaces another in proteins that are related. It has no structure in it at all, and yet it encodes size, charge and water-hating almost perfectly.',
 'a:Residue=Leu|Ala|Asp|Lys|Trp|Gly|Cys|Ser|Phe|Arg;b:Replaced by=Ile|Val|Glu|Arg|Phe|Ala|Ser|Pro|Tyr|Gly;t:Score threshold for a conservative change:0:-2:3',
 p=>{const A=Object.keys(AA).find(c=>AA[c].n===p.a),B=Object.keys(AA).find(c=>AA[c].n===p.b),
 sc=blosum(A,B),
 odds=Math.pow(2,sc/2),                               /* BLOSUM62 is in half bits */
 self=blosum(A,A),
 best=[...ORD].filter(c=>c!==A).sort((x,y)=>blosum(A,y)-blosum(A,x))[0],
 worst=[...ORD].sort((x,y)=>blosum(A,x)-blosum(A,y))[0],
 row=[...ORD].map(c=>blosum(A,c)),
 cons=[...ORD].filter(c=>c!==A&&blosum(A,c)>=p.t).length,
 dv=Math.abs(AA[A].v-AA[B].v),dh=Math.abs(AA[A].kd-AA[B].kd),
 corr=(()=>{const xs=[...ORD].map(c=>blosum(A,c)),ys=[...ORD].map(c=>-Math.abs(AA[A].kd-AA[c].kd));
  const mx=mean(xs),my=mean(ys);let n=0,d1=0,d2=0;xs.forEach((x,i)=>{n+=(x-mx)*(ys[i]-my);d1+=(x-mx)**2;d2+=(ys[i]-my)**2;});return n/Math.sqrt(d1*d2);})();
 return {metrics:[['Substitution',AA[A].n+' to '+AA[B].n],['BLOSUM62 score',sc],['Times more likely than chance',odds],['Score of keeping the residue',self],['Most acceptable replacement',AA[best].n],['Least acceptable replacement',AA[worst].n],['Replacements scoring '+p.t+' or better',cons],['Difference in volume (Å³)',dv],['Agreement of the row with hydrophobicity',corr],['Reading',sc>=0?'a conservative change that alignments see all the time':'a change that alignments treat as evidence against homology']],
 note:'BLOSUM62 was built by counting substitutions in blocks of aligned protein families, with no chemistry put in by hand. That the rows come out ordered by hydrophobicity and size is a result, not an assumption, and it is the strongest evidence that the physical properties of side chains are what selection actually sees.',
 plots:[plot('How this residue may be replaced','Residue','BLOSUM62 score',[['Scores',lin(0,19,20),row,'bar']],{labels:[...ORD].map(c=>AA[c].n)}),
  plot('Score against difference in hydrophobicity','Difference in Kyte and Doolittle value','BLOSUM62 score',[['Replacements',[...ORD].map(c=>Math.abs(AA[A].kd-AA[c].kd)),row,'dots']])],
 tables:[{title:'The whole BLOSUM62 matrix',head:['',...[...ORD]],rows:[...ORD].map(x=>[x,...[...ORD].map(y=>blosum(x,y))])}]};});

E('conservation-score','Reading conservation from an alignment','','Line up a family of sequences and the positions that never change are the ones that matter. How strongly a position is conserved is measured as the information it carries, in bits.',
 'n:Sequences in the alignment#:200:10:2000;l:Positions#:60:10:300;c:Fraction of positions under strong constraint (%):20:0:100;e:Effective number of residues at a free position:12:2:20;g:Gaps (%):5:0:40;S:Seed#:71:1:999;t:Threshold to call a position conserved (bits):2.5:0:4.3',
 p=>{const G=rng(p.S),
 cols=Array.from({length:p.l},(_,i)=>{
  const strong=i<p.l*p.c/100,k=strong?1+Math.round(Math.abs(G.normal())):p.e;
  const w=Array.from({length:20},(_,j)=>j<k?Math.abs(G())+0.2:0.002),Z=w.reduce((a,b)=>a+b,0);
  return w.map(x=>x/Z);}),
 ent=cols.map(c=>-c.reduce((a,x)=>a+(x>0?x*Math.log2(x):0),0)),
 info=ent.map(e=>Math.log2(20)-e),
 consv=info.filter(x=>x>p.t).length,
 mi=mean(info),
 h=hist(info,0,Math.log2(20),20),
 eff=p.n*(1-p.g/100),
 err=1/Math.sqrt(eff)*2,
 top=info.map((x,i)=>[x,i]).sort((a,b)=>b[0]-a[0]).slice(0,5).map(x=>x[1]+1);
 return {metrics:[['Sequences',p.n],['Positions',p.l],['Mean information per position (bits)',mi],['Most a position can carry (bits)',Math.log2(20)],['Positions above '+p.t+' bits',consv],['Share of positions conserved (%)',100*consv/p.l],['Effective number of sequences',eff],['Uncertainty on a score (bits)',err],['Five most conserved positions',top.join(', ')],['Reading',p.n<50?'too few sequences to trust a single position':'enough sequences for position-by-position conservation']],
 note:'Information content is the right measure because it is zero when a position is free and four point three bits when it is fixed, whatever the residue. Fewer than about fifty effective sequences and the sampling error swamps the signal, which is why conservation methods fail on small or very close families.',
 plots:[plot('Conservation along the sequence','Position','Information (bits)',[['Alignment',lin(1,p.l,p.l),info,'bar'],['Threshold',lin(1,p.l,p.l),info.map(()=>p.t),'dash']],{ymin:0}),
  plot('Distribution of conservation','Information (bits)','Positions',[['Positions',h.x,h.n,'bar']],{ymin:0})]};});

E('deep-mutational-scan','Every mutation at once','','Make every single mutation of a protein, put them all through one selection, and sequence what survives. The result is a picture of the protein in which every residue says what it will and will not accept.',
 'l:Residues scanned#:40:10:120;b:Fraction buried (%):30:5:60;c:Fraction catalytic (%):8:0:30;s:Selection strength:2.5:0.2:8;n:Reads per variant#:200:10:10000;S:Seed#:83:1:999;d:Depth of the library (%):95:10:100',
 p=>{const G=rng(p.S),aas=[...ORD],L=p.l,
 kind=Array.from({length:L},(_,i)=>i%10<p.b/10?'buried':i%17<p.c/6?'catalytic':'exposed'),
 z=[];
 for(let a=0;a<20;a++){const row=[];
  for(let i=0;i<L;i++){const k=kind[i],c=aas[a];
   let f=0;
   if(k==='buried')f=-(AA[c].kd<0?2.2:0.5)-Math.abs(AA[c].v-150)/120+G.normal()*0.3;
   else if(k==='catalytic')f=-2.6+G.normal()*0.4;
   else f=-0.25+G.normal()*0.3;
   if(c==='P')f-=1.2;if(c==='G')f-=0.4;
   row.push(G()<p.d/100?f*p.s/2.5:NaN);}
  z.push(row);}
 const flat=z.flat().filter(x=>x===x),
 dead=flat.filter(x=>x<-2).length,
 tol=flat.filter(x=>x>-0.5).length,
 noise=1/Math.sqrt(p.n),
 perPos=Array.from({length:L},(_,i)=>mean(z.map(r=>r[i]).filter(x=>x===x))),
 sens=perPos.map((x,i)=>[x,i]).filter(x=>x[0]===x[0]).sort((a,b)=>a[0]-b[0]).slice(0,5).map(x=>x[1]+1),
 h=hist(flat,-6,2,32),
 missing=100*(1-flat.length/(20*L));
 return {metrics:[['Variants measured',flat.length],['Variants missing from the library (%)',missing],['Strongly deleterious (%)',100*dead/flat.length],['Tolerated (%)',100*tol/flat.length],['Mean fitness effect',mean(flat)],['Noise from the read depth',noise],['Five most sensitive positions',sens.join(', ')],['Buried positions',kind.filter(k=>k==='buried').length],['Reading',100*dead/flat.length>30?'a tightly constrained protein, as enzymes usually are':'a tolerant protein with room to change']],
 note:'A scan of this kind turns a protein into a quantitative map: buried positions reject anything polar, catalytic positions reject everything, and the surface accepts almost all of it. The same data predict which human variants will be pathogenic better than most algorithms, because they are a measurement rather than a model.',
 maps:[map('Fitness of every mutation','Position','Replacement residue',lin(1,L,L),lin(0,19,20),z.flat().map(x=>x===x?x:0),{ylabels:aas,div:true})],
 plots:[plot('Sensitivity along the sequence','Position','Mean fitness effect',[['Positions',lin(1,L,L),perPos,'bar']]),
  plot('Distribution of effects','Fitness effect','Variants',[['Variants',h.x,h.n,'bar']],{ymin:0})]};});

E('variant-effect-prediction','Guessing what a variant does','','Prediction works because the same few signals keep coming back: is the position conserved, is the side chain buried, and does the change cost stability. Putting them together is most of what any predictor does.',
 'c:Conservation (bits):3.5:0:4.3;b:Burial (%):80:0:100;d:Change in stability (kcal/mol):2.5:-1:6;s:Score of the substitution (BLOSUM62):-2:-4:11;w:Weight on conservation:1.0:0:2;x:Weight on stability:0.6:0:2;y:Weight on the matrix:0.3:0:2;p:Prior that a variant is pathogenic (%):20:1:80',
 p=>{const sc=p.w*(p.c/4.3)+p.x*(Math.max(0,p.d)/4)+p.y*(-p.s/4)+0.4*(p.b/100),
 norm=sc/(p.w+p.x+p.y+0.4),
 lr=Math.exp(4*(norm-0.5)),
 prior=p.p/100,
 post=prior*lr/(prior*lr+(1-prior)),
 call=post>0.9?'likely pathogenic':post<0.1?'likely benign':'uncertain',
 cs=lin(0,4.3,44),ps=cs.map(x=>{const s2=(p.w*(x/4.3)+p.x*(Math.max(0,p.d)/4)+p.y*(-p.s/4)+0.4*(p.b/100))/(p.w+p.x+p.y+0.4),l=Math.exp(4*(s2-0.5));return prior*l/(prior*l+(1-prior));}),
 ds=lin(-1,6,71),dp=ds.map(x=>{const s2=(p.w*(p.c/4.3)+p.x*(Math.max(0,x)/4)+p.y*(-p.s/4)+0.4*(p.b/100))/(p.w+p.x+p.y+0.4),l=Math.exp(4*(s2-0.5));return prior*l/(prior*l+(1-prior));});
 return {metrics:[['Conservation (bits)',p.c],['Burial (%)',p.b],['Change in stability (kcal/mol)',p.d],['Substitution score',p.s],['Combined score',norm],['Likelihood ratio',lr],['Prior probability (%)',p.p],['Posterior probability of being pathogenic (%)',100*post],['Call',call]],
 note:'Every signal here is correlated with the others, so adding more of them helps far less than it should: a predictor built on conservation alone gets most of the way, and one built on conservation and stability gets nearly all of it. The honest output is a probability with a prior in it, not a verdict.',
 plots:[plot('Probability against conservation','Conservation (bits)','Probability of being pathogenic',[['This variant',cs,ps],['This conservation',[p.c],[post],'dots']],{ymin:0,ymax:1}),
  plot('Probability against the stability cost','Change in stability (kcal/mol)','Probability of being pathogenic',[['This variant',ds,dp],['This variant now',[p.d],[post],'dots']],{ymin:0,ymax:1})]};});

E('epistasis-maps','Pairs of mutations','','Measure every double mutant as well as every single one and you can see which positions depend on each other. The pattern is mostly contacts, and it is the signal that structure prediction learned to read.',
 'n:Positions#:30:10:60;c:Contacts per position:3:1:8;e:Coupling at a contact:0.8:0:2;v:Noise:0.25:0:1;S:Seed#:97:1:999;t:Threshold for calling a pair coupled:0.5:0:2;r:Fraction of pairs measured (%):80:10:100',
 p=>{const G=rng(p.S),n=p.n,
 contact=Array.from({length:n},()=>new Set()),
 pairsAll=[];
 for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)pairsAll.push([i,j]);
 for(let i=0;i<n;i++){for(let k=1;k<=p.c;k++){const j=(i+k)%n;if(j!==i){contact[i].add(j);contact[j].add(i);}}}
 for(let k=0;k<Math.round(n*p.c/4);k++){const i=Math.floor(G()*n),j=Math.floor(G()*n);if(i!==j){contact[i].add(j);contact[j].add(i);}}
 const z=Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>{
  if(i===j)return 0;
  const near=contact[i].has(j),seen=G()<p.r/100;
  return seen?(near?p.e:0)+G.normal()*p.v:0;})),
 flat=z.flat(),
 called=[],truth=[];
 for(const [i,j] of pairsAll){called.push(Math.abs(z[i][j])>p.t);truth.push(contact[i].has(j));}
 const tp=called.filter((c,i)=>c&&truth[i]).length,
 fp=called.filter((c,i)=>c&&!truth[i]).length,
 fn=called.filter((c,i)=>!c&&truth[i]).length,
 prec=tp/Math.max(1,tp+fp),rec=tp/Math.max(1,tp+fn),
 nContacts=truth.filter(Boolean).length,
 h=hist(flat.filter(x=>x!==0),-2,3,24);
 return {metrics:[['Positions',n],['Pairs',pairsAll.length],['True contacts',nContacts],['Pairs called coupled',tp+fp],['Correctly called',tp],['Precision (%)',100*prec],['Recall (%)',100*rec],['Mean coupling at a contact',p.e],['Reading',prec>0.7?'good enough to use as distance restraints, which is how contact prediction began':'too noisy to use directly, so the map needs more sequences or more data']],
 maps:[map('Coupling between positions','Position','Position',lin(1,n,n),lin(1,n,n),z.flat(),{div:true})],
 plots:[plot('Distribution of couplings','Coupling','Pairs',[['Pairs',h.x,h.n,'bar']],{ymin:0})]};});

E('fitness-landscape','Walking uphill','','Evolution can only take one step at a time and each step has to be an improvement. When mutations interact, some routes to a better protein are closed, and the order in which changes happen starts to matter.',
 'n:Mutations in the set#:5:2:8;e:Mean benefit of each:0.4:-0.5:2;c:Coupling between pairs:-0.3:-1.5:1.5;v:Scatter:0.2:0:1;S:Seed#:101:1:999;p:Population size:1e6:1e2:1e9;m:Mutation rate per site:1e-8:1e-10:1e-5',
 p=>{const G=rng(p.S),n=p.n,N=1<<n,
 single=Array.from({length:n},()=>p.e+G.normal()*p.v),
 coup=Array.from({length:n},()=>Array.from({length:n},()=>p.c+G.normal()*p.v/2)),
 fit=g=>{let f=0;for(let i=0;i<n;i++)if(g>>i&1){f+=single[i];for(let j=i+1;j<n;j++)if(g>>j&1)f+=coup[i][j];}return f;},
 all=Array.from({length:N},(_,g)=>fit(g)),
 top=all.indexOf(Math.max(...all)),
 peaks=Array.from({length:N},(_,g)=>{for(let i=0;i<n;i++){if(fit(g^(1<<i))>fit(g))return false;}return true;}).filter(Boolean).length,
 /* count the monotonic paths from the empty genotype to the best one */
 paths=(()=>{let count=0;const walk=g=>{if(g===top){count++;return;}
   for(let i=0;i<n;i++){const h=g|(1<<i);if(h!==g&&(top>>i&1)&&fit(h)>fit(g))walk(h);}};walk(0);return count;})(),
 fact=(k=>{let f=1;for(let i=2;i<=k;i++)f*=i;return f;})(n),
 reach=paths>0,
 mus=p.p*p.m,
 xs=lin(0,n,n+1).map(Math.round),
 bestAt=xs.map(k=>Math.max(...Array.from({length:N},(_,g)=>g).filter(g=>{let c=0;for(let i=0;i<n;i++)c+=g>>i&1;return c===k;}).map(fit)));
 return {metrics:[['Mutations in the set',n],['Genotypes',N],['Fitness of the best genotype',Math.max(...all)],['Local peaks',peaks],['Accessible uphill paths to the best',paths],['All possible orders',fact],['Share of orders that work (%)',100*paths/fact],['Supply of new mutations per generation',mus],['Reading',peaks>1?'more than one peak, so a population can get stuck on the wrong one':reach?'a single peak reachable by every order':'the best genotype cannot be reached one step at a time']],
 note:'Weinreich and co-workers measured all thirty-two combinations of five mutations in a β-lactamase and found that only a few of the hundred and twenty orders were accessible, because most intermediates were worse than their parents. The landscape, not the mutations, decides what evolution can find.',
 plots:[plot('Best fitness at each number of mutations','Mutations','Fitness',[['Best genotype',xs,bestAt],['Additive expectation',xs,xs.map(k=>k*mean(single))]]),
  plot('All genotypes','Genotype','Fitness',[['Genotypes',lin(0,N-1,N),all,'bar']])]};});

E('constraint-and-depletion','What is missing from a population','','Count the variants a large population actually carries and compare it with the number expected by chance. Genes that matter are missing variants, and the shortfall measures how strongly they are held.',
 'n:People sampled:140000:1000:1000000;l:Coding length (bases)#:1500:300:10000;u:Mutation rate per base per generation:1.2e-8:1e-9:1e-7;s:Selection coefficient against a missense variant:0.02:0:0.1;g:Generations since the population grew:100:0:500;f:Fraction of sites that are constrained (%):40:0:100',
 p=>{const sites=p.l,
 expMis=sites*0.72,                                   /* roughly three quarters of changes are missense */
 theta=4*1e4*p.u,                                     /* expected diversity per site for Ne = 10⁴ */
 frac=p.f/100,
 /* mutations per site on the family tree of the sample: the old tree of a small population, and one long recent branch for each sampled chromosome */
 old=theta*Math.log(2*p.n),recent=2*p.n*p.g*p.u,sg=s=>s*p.g<1e-9?1:(1-Math.exp(-s*p.g))/(s*p.g),
 seen=m=>3*(1-Math.exp(-m/3)),                        /* a base can change in three ways, each counted once */
 neutralSite=seen(old+recent),keptSite=s=>seen(old/(1+4*1e4*s)+recent*sg(s)),ratio=s=>(1-frac)+frac*keptSite(s)/neutralSite,
 neutral=expMis*neutralSite,
 obs=neutral*ratio(p.s),
 oe=obs/neutral,
 z=(neutral-obs)/Math.sqrt(Math.max(1e-9,neutral)),
 pLI=1/(1+Math.exp(-(z-3))),
 ss=lin(0,0.05,60),os=ss.map(ratio),
 ns=lin(3,6.2,40),zs=ns.map(L=>{const nn=Math.pow(10,L)*0.72*neutralSite;return (nn-nn*oe)/Math.sqrt(nn);});
 return {metrics:[['People sampled',p.n],['Missense sites',expMis],['Variants expected if neutral',neutral],['Variants observed',obs],['Ratio of observed to expected',oe],['Shortfall in standard deviations',z],['Probability the gene is constrained',pLI],['Selection against one variant',p.s],['Reading',oe<0.4?'strongly constrained, the pattern of a dosage-sensitive gene':oe<0.8?'moderately constrained':z>3?'a slight shortfall, but too large to be chance':'no sign of constraint, which is also the answer for a short gene with too few sites']],
 note:'The observed-to-expected ratio is the whole method, and its weakness is sample size: a short gene simply has too few expected variants for any shortfall to be significant, so it scores as unconstrained whatever its biology. That is why constraint scores come with confidence intervals and why they should never be read as a verdict on one variant.',
 plots:[plot('Depletion against selection','Selection coefficient','Observed over expected',[['This gene',ss,os],['This selection',[p.s],[oe],'dots']],{ymin:0,ymax:1}),
  plot('Power against gene length','log₁₀ coding length (bases)','Shortfall in standard deviations',[['Detectable shortfall',ns,zs],['This gene',[Math.log10(p.l)],[z],'dots']])]};});

E('classifier-performance','How good is the predictor really','','A predictor that calls ninety per cent of variants correctly may be useless, because most variants are benign and most test sets are not. The curve that does not lie is the one against the base rate.',
 'd:Separation of the two score distributions:2.0:0:5;v:Spread of each:1:0.2:3;n:Variants in the test set#:1000:50:20000;b:Fraction that are pathogenic (%):20:1:90;t:Score threshold:0.5:-3:5;S:Seed#:107:1:999;p:Prevalence in the clinic (%):2:0.1:50',
 p=>{const G=rng(p.S),nP=Math.round(p.n*p.b/100),nB=p.n-nP,
 path=Array.from({length:nP},()=>p.d+G.normal()*p.v),
 ben=Array.from({length:nB},()=>G.normal()*p.v),
 tp=path.filter(x=>x>p.t).length,fn=nP-tp,
 fp=ben.filter(x=>x>p.t).length,tn=nB-fp,
 sens=tp/Math.max(1,nP),spec=tn/Math.max(1,nB),
 ppvTest=tp/Math.max(1,tp+fp),
 prev=p.p/100,
 called=sens*prev+(1-spec)*(1-prev),cleared=spec*(1-prev)+(1-sens)*prev,
 ppvClinic=called>0?sens*prev/called:0,
 npv=cleared>0?spec*(1-prev)/cleared:0,
 ts=lin(-4,7,111),
 roc=ts.map(t=>[1-ben.filter(x=>x>t).length/Math.max(1,nB),path.filter(x=>x>t).length/Math.max(1,nP)]),
 auc=(()=>{let a=0;for(let i=1;i<roc.length;i++)a+=Math.abs(roc[i-1][0]-roc[i][0])*(roc[i][1]+roc[i-1][1])/2;return a;})(),
 hp=hist(path,-4,7,28),hb=hist(ben,-4,7,28);
 return {metrics:[['Variants tested',p.n],['Sensitivity (%)',100*sens],['Specificity (%)',100*spec],['Area under the curve',auc],['Positive predictive value in this test set (%)',100*ppvTest],['Positive predictive value at a '+p.p+'% prevalence (%)',called>0?100*ppvClinic:'no positive calls'],['Negative predictive value (%)',cleared>0?100*npv:'no negative calls'],['False positives per true positive in the clinic',called===0?'no positive calls':ppvClinic>0?(1-ppvClinic)/ppvClinic:'every positive call is false'],['Reading',called===0?'the threshold is so high that nothing is called pathogenic':ppvClinic<0.5?'most positive calls would be wrong at a realistic prevalence, however good the area under the curve looks':'the predictor is usable at this prevalence']],
 note:'An area under the curve of nine tenths sounds decisive and still gives more false than true positives when only one variant in fifty is pathogenic. Test sets are also circular: many predictors were trained on the same databases they are tested against, which inflates every number here.',
 plots:[plot('Receiver operating characteristic','1 − specificity','Sensitivity',[['Predictor',roc.map(r=>r[0]),roc.map(r=>r[1])],['Chance',[0,1],[0,1],'dash'],['This threshold',[1-spec],[sens],'dots']],{ymin:0,ymax:1}),
  plot('The two score distributions','Score','Variants',[['Benign',hb.x,hb.n,'bar'],['Pathogenic',hp.x,hp.n,'bar'],['Threshold',[p.t,p.t],[0,Math.max(...hp.n,...hb.n)],'dash']],{ymin:0})]};});

E('recurrent-variants','The same change again and again','','Some positions turn up mutated in patient after patient. Telling a real hot spot from the chance repetition of a common mutational accident is a counting problem with a clear answer.',
 'n:Samples#:5000:100:100000;l:Residues in the protein#:400:50:2000;m:Mutations per sample in this gene:0.03:0.001:2;h:Hot spot positions#:2:0:10;s:Extra rate at a hot spot (times):300:1:3000;S:Seed#:109:1:999;c:Context effect at CpG sites (times):5:1:20',
 p=>{const G=rng(p.S),L=p.l,
 baseRate=p.m/L,
 isHot=i=>i<p.h,
 isCpG=i=>i%13===0,
 rate=i=>baseRate*(isHot(i)?p.s:1)*(isCpG(i)?p.c:1),
 counts=Array.from({length:L},(_,i)=>{let k=0;const lam=rate(i)*p.n;
  /* Poisson by inversion, normal when large; a sample counts once at a position */
  if(lam>500)return Math.min(p.n,Math.max(0,Math.round(lam+Math.sqrt(lam)*G.normal())));
  let L0=Math.exp(-lam),q=1,x=0;do{x++;q*=G();}while(q>L0&&x<1e5);k=x-1;return Math.min(p.n,k);}),
 expected=p.n*baseRate,
 top=counts.map((c,i)=>[c,i]).sort((a,b)=>b[0]-a[0]).slice(0,6),
 pval=k=>{let s=0,t=Math.exp(-expected);for(let i=0;i<k;i++){s+=t;t*=expected/(i+1);}if(k<=expected)return 1-s;
  /* sum the tail itself, since one minus the rest runs out of digits */
  let u=0;for(let i=k;i<k+400;i++){u+=t;t*=expected/(i+1);}return u;},
 sig=counts.filter((c,i)=>pval(c)*L<0.05).length,
 found=top.filter(([,i])=>isHot(i)).length,
 cpgCalled=counts.filter((c,i)=>pval(c)*L<0.05&&isCpG(i)&&!isHot(i)).length,
 h=hist(counts,0,Math.max(5,Math.max(...counts)),Math.min(30,Math.max(5,Math.max(...counts))));
 return {metrics:[['Samples',p.n],['Mutations expected at one position',expected],['Most mutated position',top[0][1]+1],['Times it was hit',top[0][0]],['Positions significant after correction',sig],['Real hot spots among the top six',found],['False hot spots from mutational context',cpgCalled],['Probability of that many hits by chance',pval(top[0][0])],['Reading',cpgCalled>0?'some apparent hot spots are only places that mutate easily, which is the commonest error in this analysis':'the significant positions look like real selection']],
 note:'Cancer gene discovery lives on this calculation, and its failures are all background: regions that replicate late, CpG dinucleotides and long genes all collect mutations without being selected. The fix is a background model that varies along the sequence rather than one average rate.',
 plots:[plot('Mutations at each position','Residue','Samples mutated',[['Counts',lin(1,L,L),counts,'bar']],{ymin:0}),
  plot('Distribution of counts','Times mutated','Positions',[['Positions',h.x,h.n,'bar']],{ymin:0})]};});

E('codon-accessibility','What the genetic code allows in one step','','A protein cannot reach every substitution at once. One change of one base reaches only a few of the nineteen alternatives, and the code decides which, so the code itself shapes which mutations evolution ever sees.',
 'a:Residue=Leu|Ala|Asp|Lys|Trp|Gly|Cys|Ser|Phe|Arg|Met|Pro;c:Codon bias=Even|Rich in G and C|Rich in A and T;t:Transition to transversion ratio:2.5:0.5:10;n:Mutations simulated#:2000:100:100000;S:Seed#:113:1:999',
 p=>{const G=rng(p.S),A=Object.keys(AA).find(c=>AA[c].n===p.a),
 codons=Object.keys(CODE).filter(c=>CODE[c]===A),
 pick=(()=>{const w=codons.map(c=>p.c==='Even'?1:p.c==='Rich in G and C'?Math.pow(2,[...c].filter(x=>x==='G'||x==='C').length):Math.pow(2,[...c].filter(x=>x==='A'||x==='T').length));
  const Z=w.reduce((a,b)=>a+b,0);return w.map(x=>x/Z);})(),
 isTs=(a,b)=>(a==='A'&&b==='G')||(a==='G'&&b==='A')||(a==='C'&&b==='T')||(a==='T'&&b==='C'),
 reach={};
 let nStop=0;
 for(let k=0;k<p.n;k++){
  let r=G(),ci=0,acc=0;while(ci<codons.length-1&&(acc+=pick[ci])<r)ci++;
  const cod=codons[ci],pos=Math.floor(G()*3),from=cod[pos],
  others='ACGT'.split('').filter(x=>x!==from),
  w=others.map(x=>isTs(from,x)?p.t:1),Z=w.reduce((a,b)=>a+b,0);
  let r2=G()*Z,bi=0,ac2=0;while(bi<2&&(ac2+=w[bi])<r2)bi++;
  const nc=cod.slice(0,pos)+others[bi]+cod.slice(pos+1),aa=CODE[nc];
  if(aa==='*'){nStop++;continue;}
  if(aa===A){reach['(silent)']=(reach['(silent)']||0)+1;continue;}
  reach[aa]=(reach[aa]||0)+1;}
 const kinds=Object.keys(reach).filter(k=>k!=='(silent)'),
 counts=kinds.map(k=>reach[k]),
 tot=counts.reduce((a,b)=>a+b,0),
 silent=reach['(silent)']||0,
 meanB=kinds.length?mean(kinds.map(k=>blosum(A,k))):0,
 allB=mean([...ORD].filter(c=>c!==A).map(c=>blosum(A,c))),
 order=kinds.map((k,i)=>[counts[i],k]).sort((a,b)=>b[0]-a[0]);
 return {metrics:[['Residue',AA[A].n],['Codons for it',codons.length],['Residues reachable in one base change',kinds.length],['Out of nineteen possible',19],['Silent changes (%)',100*silent/p.n],['Changes to a stop codon (%)',100*nStop/p.n],['Commonest neighbour',order.length?AA[order[0][1]]?AA[order[0][1]].n:order[0][1]:'none'],['Mean BLOSUM62 score of the reachable set',meanB],['Mean score over all nineteen',allB],['Reading',meanB>allB?'the code puts chemically similar residues within one step, which softens the effect of mutation':'this residue has awkward neighbours in the code']],
 note:'The genetic code is arranged so that single base changes usually give a similar amino acid, especially at the third position, and transitions are both commoner and more conservative than transversions. Tryptophan and methionine have one codon each and so are the most isolated residues in the code, which is part of why they are rare and informative.',
 plots:[plot('Residues reached in one step','Residue','Times reached',[['Neighbours',order.map((o,i)=>i),order.map(o=>o[0]),'bar']],{labels:order.map(o=>AA[o[1]]?AA[o[1]].n:o[1]),ymin:0}),
  plot('How conservative the neighbours are','Residue','BLOSUM62 score',[['Reachable',order.map((o,i)=>i),order.map(o=>blosum(A,o[1])),'bar']],{labels:order.map(o=>AA[o[1]]?AA[o[1]].n:o[1])})]};});
})();
