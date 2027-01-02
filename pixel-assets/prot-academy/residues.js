/* Protein Biophysics Academy — the twenty side chains and what they can do. */
(()=>{'use strict';const {family,plot,lin,rng}=QSeq,{mean,sd}=QSeq.sg,{AA,ORD,SEQ,compose,kcal}=QSeq.pr;
const E=family('prot-residues',{title:'Amino Acids & Side Chains',tag:'RESIDUES',blurb:'The twenty side chains compared by size, charge and water-hating; the cost of moving one out of water; rotamers and the entropy of fixing a side chain; the peptide bond and proline; helix propensities; aromatic and cation–π contacts; disulfides; metal sites; burial; and what a composition costs to make.',model:'Residue volumes follow Zamyatnin, areas Tien and co-workers, hydrophobicity the Kyte and Doolittle and Wimley and White scales, helix propensities Pace and Scholtz, and biosynthetic costs the ATP accounting of Akashi and Gojobori.'});
const L=Math.log,E10=Math.log(10),RT=T=>kcal*T;

E('side-chain-inventory','The twenty side chains at a glance','','Everything a protein does is built from twenty parts. Sorting them by volume, by charge and by how much they dislike water already explains most of what goes on inside a fold.',
 'x:Sort by=Volume|Hydrophobicity (Kyte and Doolittle)|Transfer energy (Wimley and White)|Mass|Maximum accessible area;c:Only this class=All|hydrophobic|polar|acidic|basic|aromatic|special',
 p=>{const key={Volume:'v','Hydrophobicity (Kyte and Doolittle)':'kd','Transfer energy (Wimley and White)':'ww',Mass:'m','Maximum accessible area':'sa'}[p.x],
 all=[...ORD].filter(c=>p.c==='All'||AA[c].cl===p.c),
 srt=all.slice().sort((a,b)=>AA[b][key]-AA[a][key]),
 vs=srt.map(c=>AA[c][key]),
 big=srt[0],small=srt[srt.length-1],
 vol=all.map(c=>AA[c].v),kd=all.map(c=>AA[c].kd),
 charged=all.filter(c=>AA[c].q!==0).length,
 water=all.filter(c=>AA[c].kd>0).length,
 range=Math.max(...vol)/Math.min(...vol);
 return {metrics:[['Side chains shown',all.length],['Largest by this measure',AA[big].n],['Smallest by this measure',AA[small].n],['Mean volume (Å³)',mean(vol)],['Spread of volume (largest over smallest)',range],['Carrying a charge at pH 7',charged],['Water-avoiding on the Kyte and Doolittle scale',water],['Mean mass of a residue (Da)',mean(all.map(c=>AA[c].m))],['Reading',range>3?'the parts differ in size by more than threefold, which is why packing a core is hard':'a narrow range of sizes']],
 note:'Tryptophan is nearly four times the volume of glycine, so swapping one for the other leaves a hole or a clash that no amount of small adjustment can hide. Only five of the twenty carry a charge at neutral pH, and those five do almost all of the long-range electrostatics.',
 plots:[plot('Side chains in order','Residue','Value of the chosen measure',[['Side chain',lin(0,srt.length-1,srt.length),vs,'bar']],{labels:srt.map(c=>AA[c].n)}),
  plot('Size against water-hating','Volume (Å³)','Kyte and Doolittle hydrophobicity',[['Side chain',vol,kd,'dots']])],
 tables:[{title:'Properties of the side chains shown',head:['Residue','Code','Mass (Da)','Volume (Å³)','Max area (Å²)','Kyte–Doolittle','Wimley–White (kcal/mol)','pKa','Class'],
  rows:srt.map(c=>[AA[c].n,c,AA[c].m,AA[c].v,AA[c].sa,AA[c].kd,AA[c].ww,AA[c].pk||'—',AA[c].cl])}]};},
 [['All twenty by volume',{x:'Volume',c:'All'}],['The hydrophobic set',{x:'Hydrophobicity (Kyte and Doolittle)',c:'hydrophobic'}]]);

E('transfer-free-energy','The cost of leaving water','','A hydrophobic side chain gains free energy by leaving water for an oily interior, and the gain is close to proportional to the surface it buries. That single number sets the scale of protein stability.',
 'r:Residue=Leu|Ala|Val|Ile|Phe|Trp|Met|Gly|Ser|Asn|Asp|Lys;b:Fraction of the side chain buried (%):85:0:100;g:Energy per buried area (cal per mol per Å²):25:15:35;T:Temperature (°C):25:0:80;n:Hydrophobic residues in the core#:30:1:200',
 p=>{const code=Object.keys(AA).find(c=>AA[c].n===p.r),a=AA[code],
 T=p.T+273.15,
 side=c=>AA[c].sa-AA.G.sa,                            /* side chain alone: whole residue less the backbone, which is glycine */
 area=side(code)*p.b/100,
 dG=-area*p.g/1000,                                  /* kcal/mol from buried area */
 ww=a.ww,                                            /* measured water to interface transfer */
 total=dG*p.n,
 perRes=dG,
 keq=Math.exp(-dG/RT(T)),
 bs=lin(0,100,60),gs=bs.map(b=>-side(code)*b/100*p.g/1000),
 codes=[...ORD],xs=codes.map(c=>side(c)*p.b/100),ys=xs.map(x=>-x*p.g/1000);
 return {metrics:[['Side chain',a.n],['Area buried (Å²)',area],['Transfer free energy (kcal/mol)',dG],['Measured water-to-interface value (kcal/mol)',ww],['Equilibrium constant for burial',keq],['Same in units of kT',-dG/RT(T)],['A core of '+p.n+' such residues (kcal/mol)',total],['Per residue (kcal/mol)',perRes],['Reading',Math.abs(total)>50?'far more than enough to fold a protein, so most of it must be paid back in lost entropy':'a modest driving force']],
 note:'Twenty-five calories per mole per square ångström is the usual conversion from buried area to free energy. A whole small protein buries some four thousand square ångströms of oily surface and so earns about a hundred kilocalories per mole, yet folds with only five to fifteen to spare: almost all of it is spent on the chain entropy that folding destroys.',
 plots:[plot('Energy against burial','Fraction buried (%)','Transfer free energy (kcal/mol)',[['This residue',bs,gs],['Chosen burial',[p.b],[dG],'dots']]),
  plot('All twenty at this burial','Area buried (Å²)','Transfer free energy (kcal/mol)',[['Side chains',xs,ys,'dots']])]};},
 [['Leucine in a core',{r:'Leu',b:85}],['Lysine on the surface',{r:'Lys',b:15}]]);

E('rotamers-and-entropy','Rotamers and the entropy of being tidy','','A side chain rattles between a few staggered shapes. Folding picks one of them, and the ones that are given up are paid for out of the stability of the fold.',
 'd:Energy of the second rotamer (kcal/mol):0.5:0:3;e:Energy of the third rotamer (kcal/mol):0.9:0:3;n:Rotamers available when free#:3:1:9;T:Temperature (°C):25:-20:100;s:Rotamers left when folded#:1:1:9;N:Side chains fixed on folding#:40:1:300',
 p=>{const T=p.T+273.15,R=kcal,
 en=[0,p.d,p.e].concat(Array(Math.max(0,p.n-3)).fill(1.2)).slice(0,p.n),
 w=en.map(x=>Math.exp(-x/(R*T))),Z=w.reduce((a,b)=>a+b,0),
 pop=w.map(x=>x/Z),
 Sfree=-R*pop.reduce((a,x)=>a+(x>0?x*Math.log(x):0),0),
 Sfold=p.s>1?R*Math.log(p.s):0,
 dS=Sfold-Sfree,
 cost=-T*dS,                                          /* kcal/mol, positive means it opposes folding */
 total=cost*p.N,
 ds=lin(0,3,60),fs=ds.map(d=>{const u=[0,d,p.e].concat(Array(Math.max(0,p.n-3)).fill(1.2)).slice(0,p.n).map(x=>Math.exp(-x/(R*T))),z=u.reduce((a,b)=>a+b,0);return u[0]/z;});
 return {metrics:[['Rotamers when free',p.n],['Population of the best rotamer (%)',100*pop[0]],['Population of the second (%)',100*(pop[1]||0)],['Entropy when free (cal per mol per K)',Sfree*1e3],['Entropy when folded (cal per mol per K)',Sfold*1e3],['Entropy lost per side chain (cal per mol per K)',-dS*1e3],['Cost per side chain (kcal/mol)',cost],['Cost for '+p.N+' side chains (kcal/mol)',total],['Reading',total>20?'side-chain entropy alone could unfold the protein if the core gained nothing':'a cost the hydrophobic effect can cover']],
 note:'A side chain with three equally good rotamers loses about two point two calories per mole per kelvin when it is pinned, which is two thirds of a kilocalorie per mole at room temperature. Forty of them cost some twenty-five kilocalories per mole, and that is why the measured stability of a protein is the small difference between two large numbers.',
 plots:[plot('Population of the best rotamer','Energy of the second rotamer (kcal/mol)','Population',[['Best rotamer',ds,fs],['This case',[p.d],[pop[0]],'dots']],{ymin:0,ymax:1}),
  plot('Rotamer populations','Rotamer','Population',[['Free side chain',lin(1,p.n,p.n),pop,'bar']],{ymin:0})]};});

E('peptide-bond-and-proline','The peptide bond, and the one residue that breaks the rules','','The peptide bond is flat and nearly always trans. Proline is the exception: it is content either way, and the slow swap between the two is a bottleneck in folding.',
 'd:Energy difference trans to cis (kcal/mol):1.2:0:6;b:Barrier to rotation (kcal/mol):20:10:30;T:Temperature (°C):25:0:80;r:Residue before the proline=Any|Aromatic|Glycine;n:Prolines in the chain#:5:0:40;w:Twist of the peptide bond (°):0:-30:30;k:Pre-exponential factor (per s):6e12:1e10:1e14',
 p=>{const T=p.T+273.15,R=kcal,
 shift={Any:0,Aromatic:-0.6,Glycine:0.2}[p.r],
 dG=p.d+shift,
 cis=1/(1+Math.exp(dG/(R*T))),
 rate=p.k*Math.exp(-p.b/(R*T)),
 tau=1/rate,
 anyCis=1-Math.pow(1-cis,p.n),
 strain=0.5*0.012*p.w*p.w,                            /* kcal/mol for a twist away from planarity */
 ts=lin(0,80,60),cs=ts.map(t=>1/(1+Math.exp(dG/(R*(t+273.15))))),
 bs=lin(10,30,60),ls=bs.map(b=>Math.log10(1/(p.k*Math.exp(-b/(R*T)))));
 return {metrics:[['Free energy difference (kcal/mol)',dG],['Cis fraction at one proline (%)',100*cis],['Chance of a cis proline somewhere (%)',100*anyCis],['Rate of isomerisation (per s)',rate],['Time constant (s)',tau],['Energy of a '+p.w+'° twist (kcal/mol)',strain],['Barrier (kcal/mol)',p.b],['Same barrier in units of kT',p.b/(R*T)],['Reading',tau>1?'slow enough to show up as a separate phase in folding':'fast on the folding timescale']],
 note:'About five per cent of prolines sit cis in folded proteins, against a few in ten thousand of the bonds before every other residue. The barrier of twenty kilocalories per mole makes the swap take tens of seconds at room temperature, which is why refolding curves have a slow tail and why cells keep a family of prolyl isomerases.',
 plots:[plot('Cis fraction against temperature','Temperature (°C)','Cis fraction',[['Proline',ts,cs],['This temperature',[p.T],[cis],'dots']],{ymin:0}),
  plot('How long isomerisation takes','Barrier (kcal/mol)','log₁₀ time constant (s)',[['Time constant',bs,ls],['This barrier',[p.b],[Math.log10(tau)],'dots']])]};});

E('helix-propensities','Which residues like to be in a helix','','Alanine makes helices; glycine and proline break them. Each residue is worth only a fraction of a kilocalorie per mole, but a helix is a chain of such decisions and the total decides whether there is a helix at all.',
 'h:Helix length#:15:3:60;r:Residue tested=Ala|Leu|Met|Gln|Glu|Lys|Ser|Asn|Thr|Val|Gly|Pro;f:Fraction of the helix that is the tested residue (%):100:0:100;T:Temperature (°C):0:-10:60;sg:Nucleation parameter σ:0.003:0.0003:0.03;sa:Propagation constant of alanine:1.6:0.5:3;x:Scale of the measured propensities:0.45:0.1:1',
 p=>{const T=p.T+273.15,R=kcal,code=Object.keys(AA).find(c=>AA[c].n===p.r),a=AA[code],
 dd=a.hp*p.x,                                         /* kcal/mol relative to alanine, scaled to the host */
 sRes=p.sa*Math.exp(-dd/(R*T)),
 frac=p.f/100,
 /* Zimm and Bragg for a chain of n residues, by transfer matrix */
 theta=(n,s1,s2,fr)=>{let M=[[1,0],[0,1]];const mul=(A,B)=>[[A[0][0]*B[0][0]+A[0][1]*B[1][0],A[0][0]*B[0][1]+A[0][1]*B[1][1]],[A[1][0]*B[0][0]+A[1][1]*B[1][0],A[1][0]*B[0][1]+A[1][1]*B[1][1]]];
  const Zof=d=>{let A=[[1,0],[0,1]];for(let i=0;i<n;i++){const si=(i/n<fr?s1:s2)*(1+d);A=mul(A,[[si,1],[p.sg*si,1]]);}return A[1][0]+A[1][1];/* the residue before the chain counts as coil */};
  const e=1e-4,Z=Zof(0);return (Math.log(Zof(e))-Math.log(Zof(-e)))/(2*e)/n;},
 fHelix=theta(p.h,sRes,p.sa,frac),
 fAla=theta(p.h,p.sa,p.sa,1),
 ls=lin(3,60,58).map(Math.round),fs=ls.map(n=>theta(n,sRes,p.sa,frac)),
 codes=[...ORD],hp=codes.map(c=>AA[c].hp),
 best=codes.slice().sort((x,y)=>AA[x].hp-AA[y].hp)[0],
 dGres=-R*T*Math.log(sRes);
 return {metrics:[['Residue tested',a.n],['Propensity relative to alanine (kcal/mol)',a.hp],['Propagation constant of this residue',sRes],['Free energy of adding one residue (kcal/mol)',dGres],['Helix content (%)',100*fHelix],['Helix content of an all-alanine peptide (%)',100*fAla],['Residues in helix on average',fHelix*p.h],['Best helix former',AA[best].n],['Reading',fHelix>0.5?'this peptide is mostly helical':'mostly disordered, as short peptides usually are']],
 note:'Pace and Scholtz measured the whole set in a helical host peptide: alanine is the best by a nose, glycine costs about a kilocalorie per mole and proline more than three. Nucleation is the real obstacle, since starting a helix costs about three kilocalories per mole, as much as a dozen alanines give back, which is why peptides shorter than about ten residues barely form one on their own.',
 plots:[plot('Helix content against length','Residues in the helix','Helix content',[['This peptide',ls,fs],['Chosen length',[p.h],[fHelix],'dots']],{ymin:0,ymax:1}),
  plot('Propensity of every residue','Residue','Cost relative to alanine (kcal/mol)',[['Residue',lin(0,19,20),hp,'bar']],{labels:codes.map(c=>AA[c].n)})]};});

E('aromatic-and-cation-pi','Rings that stick to things','','Aromatic rings stack on each other and hold cations over their faces. The energies are small but they are everywhere, and a cation–π pair can be worth as much as a salt bridge.',
 'm:Interaction=Cation–π|π stacking|π edge-to-face;d:Distance between centres (Å):4.5:3:10;a:Angle between the rings (°):0:0:90;e:Dielectric constant:10:2:80;z:Charge of the cation:1:1:2;T:Temperature (°C):25:0:80;s:Number of such contacts#:4:1:40',
 p=>{const T=p.T+273.15,R=kcal,
 base={'Cation–π':-3.3,'π stacking':-2.0,'π edge-to-face':-1.5}[p.m],
 ref={'Cation–π':4.0,'π stacking':3.8,'π edge-to-face':5.0}[p.m],
 pw={'Cation–π':3,'π stacking':6,'π edge-to-face':6}[p.m],
 ang=p.m==='π stacking'?Math.cos(p.a*Math.PI/180)**2:p.m==='π edge-to-face'?Math.sin(p.a*Math.PI/180)**2:1,
 screen=p.m==='Cation–π'?(10/p.e):1,
 q=p.m==='Cation–π'?p.z:1,
 dG=base*q*screen*ang*Math.pow(ref/p.d,pw),
 total=dG*p.s,
 K=Math.exp(-dG/(R*T)),
 ds=lin(3,10,70),gs=ds.map(d=>base*q*screen*ang*Math.pow(ref/d,pw)),
 as=lin(0,90,46),ags=as.map(A=>{const f=p.m==='π stacking'?Math.cos(A*Math.PI/180)**2:p.m==='π edge-to-face'?Math.sin(A*Math.PI/180)**2:1;return base*q*screen*f*Math.pow(ref/p.d,pw);});
 return {metrics:[['Interaction',p.m],['Energy of one contact (kcal/mol)',dG],['Same in units of kT',-dG/(R*T)],['Equilibrium constant it buys',K],['Energy of '+p.s+' such contacts (kcal/mol)',total],['Best distance (Å)',ref],['Angle factor',ang],['Screening factor',screen],['Reading',Math.abs(dG)>2?'as strong as a good hydrogen bond':'a weak contact that matters only in numbers']],
 note:'A cation over the face of a tryptophan is worth two to five kilocalories per mole in a protein interior and far less in open water, because water solvates the bare cation nearly as well. Acetylcholine binding sites are built from several such rings, and so are many lysine- and arginine-reading domains.',
 plots:[plot('Energy against distance','Distance between centres (Å)','Energy (kcal/mol)',[['Contact',ds,gs],['This distance',[p.d],[dG],'dots']]),
  plot('Energy against angle','Angle between the rings (°)','Energy (kcal/mol)',[['Contact',as,ags],['This angle',[p.a],[dG],'dots']])]};});

E('disulfide-bonds','Cross-links and the entropy of a loop','','A disulfide does not hold the folded state together so much as it punishes the unfolded one, by cutting down the number of shapes an open chain can take.',
 'n:Residues in the loop#:40:3:400;N:Disulfides#:2:1:8;r:Redox potential of the protein pair (mV):-220:-400:-100;g:Ratio of reduced to oxidised glutathione:30:0.1:300;G:Total glutathione (mmol/L):5:0.1:20;T:Temperature (°C):37:0:80;s:Constant part of the entropy (cal per mol per K):2.1:0:6',
 p=>{const T=p.T+273.15,R=kcal,
 dS=-(p.s*1e-3+1.5*R*Math.log(p.n)),                  /* loop entropy after Pace, −2.1 − 3/2 R ln n, kcal/(mol·K) */
 dG=-T*dS,                                            /* stabilisation, kcal/mol, positive */
 total=dG*p.N,
 EgshStd=-240,
 gssg=p.G*1e-3/(p.g+2),gsh=p.g*gssg,                   /* mol/L, from the ratio and the total */
 Eg=EgshStd-(8.314*T/(2*96485))*Math.log(gsh*gsh/gssg)*1e3,  /* mV, Nernst for 2GSH to GSSG */
 Kox=Math.exp(2*96485*((Eg-p.r)*1e-3)/(8.314*T)),
 frac=Kox/(1+Kox),
 ns=lin(3,400,80),gs=ns.map(n=>T*(p.s*1e-3+1.5*R*Math.log(n))),
 rs=lin(-400,-100,60),fs=rs.map(r=>{const K=Math.exp(2*96485*((Eg-r)*1e-3)/(8.314*T));return K/(1+K);});
 return {metrics:[['Loop closed (residues)',p.n],['Entropy lost by the open chain (cal per mol per K)',-dS*1e3],['Stability added by one bond (kcal/mol)',dG],['Stability added by '+p.N+' bonds (kcal/mol)',total],['Redox potential of the glutathione pool (mV)',Eg],['Protein redox potential (mV)',p.r],['Oxidised fraction at equilibrium (%)',100*frac],['Equilibrium constant for oxidation',Kox],['Glutathione reduced (mmol/L)',gsh*1e3],['Reading',frac>0.9?'the bond forms, as it would in the endoplasmic reticulum':frac>0.3?'the two states are close in energy, so the bond comes and goes':'the bond stays reduced, as it would in the cytoplasm']],
 note:'Flory\u2019s estimate makes the stabilisation grow as the logarithm of the loop, so a forty-residue loop is worth about four kilocalories per mole and doubling it adds only two thirds of a kilocalorie. The cytoplasm is held near minus two hundred and eighty millivolts and keeps cysteines reduced; the endoplasmic reticulum sits near minus one hundred and eighty and lets them pair.',
 plots:[plot('Stability against loop size','Residues in the loop','Stability added (kcal/mol)',[['One disulfide',ns,gs],['This loop',[p.n],[dG],'dots']]),
  plot('Oxidation against redox potential','Protein redox potential (mV)','Oxidised fraction',[['Protein',rs,fs],['This protein',[p.r],[frac],'dots']],{ymin:0,ymax:1})]};});

E('metal-sites','Holding a metal','','Metal sites are made of a handful of side chains placed with care. Which metal wins is set partly by chemistry that no protein can change, and partly by the geometry the protein imposes.',
 'm:Metal=Zn²⁺|Cu²⁺|Ni²⁺|Co²⁺|Fe²⁺|Mn²⁺|Mg²⁺|Ca²⁺;l:Ligands#:4:2:8;t:Type of site=Structural (4 Cys)|Catalytic (3 His and water)|Mixed (2 Cys 2 His)|Carboxylate (Asp and Glu);c:Free metal in the cell (log₁₀ mol/L):-11:-18:-3;T:Temperature (°C):37:0:60;p:pH:7.4:4:9',
 p=>{const T=p.T+273.15,R=kcal,
 /* Irving and Williams order, as log K for a reference site */
 irv={'Zn²⁺':10.5,'Cu²⁺':12.0,'Ni²⁺':9.0,'Co²⁺':7.5,'Fe²⁺':6.5,'Mn²⁺':5.0,'Mg²⁺':3.0,'Ca²⁺':3.5}[p.m],
 site={'Structural (4 Cys)':2.0,'Catalytic (3 His and water)':0.0,'Mixed (2 Cys 2 His)':1.2,'Carboxylate (Asp and Glu)':-1.5}[p.t],
 nl=(p.l-4)*0.8,
 thiol=/Cys/.test(p.t)?-Math.max(0,(8.3-p.p))*1.0:0,  /* protonated cysteines cannot bind */
 logK=irv+site+nl+thiol,
 Kd=Math.pow(10,-logK),
 dG=-R*T*logK*Math.log(10),
 occ=1/(1+Kd/Math.pow(10,p.c)),
 order={'Zn²⁺':10.5,'Cu²⁺':12.0,'Ni²⁺':9.0,'Co²⁺':7.5,'Fe²⁺':6.5,'Mn²⁺':5.0,'Mg²⁺':3.0,'Ca²⁺':3.5},
 metals=Object.keys(order),
 ks=metals.map(m=>order[m]+site+nl+thiol),
 cs=lin(-18,-3,60),os=cs.map(c=>1/(1+Kd/Math.pow(10,c)));
 return {metrics:[['Metal',p.m],['log₁₀ of the binding constant',logK],['Dissociation constant (mol/L)',Kd],['Binding free energy (kcal/mol)',dG],['Free metal in the cell (mol/L)',Math.pow(10,p.c)],['Site occupied (%)',100*occ],['Ligands',p.l],['Tightest binder at this site',metals[ks.indexOf(Math.max(...ks))]],['Reading',occ>0.9?'the site is filled at the free concentration given':occ>0.3?'the site is only partly filled, so the metal has to be delivered':'the free metal is far too scarce to fill this site by itself']],
 note:'The Irving and Williams series puts copper first, then nickel, cobalt, iron and manganese, at almost any site, and zinc usually comes close behind copper, so a cell cannot sort metals by affinity alone. It sorts them by keeping free copper below one atom per cell and handing metals over by dedicated carriers.',
 plots:[plot('Affinity of each metal at this site','Metal','log₁₀ binding constant',[['Metal',lin(0,metals.length-1,metals.length),ks,'bar']],{labels:metals}),
  plot('Occupancy against free metal','log₁₀ free metal (mol/L)','Site occupied',[['This site',cs,os],['The cell',[p.c],[occ],'dots']],{ymin:0,ymax:1})]};});

E('residue-burial','Inside or outside','','Fold a protein and the oily residues go in while the charged ones stay out. Counting how completely they do this is one of the oldest and best tests of a model or a structure.',
 'q:Sequence=Ubiquitin|Lysozyme|Barnase|α-synuclein;r:Radius of the protein (Å):0:0:40;f:Fraction of residues buried (%):35:5:70;s:Strength of the sorting:2.5:0:6;S:Seed#:7:1:999',
 p=>{const s=SEQ[p.q],n=s.length,R=rng(p.S),
 /* a residue is buried with a probability that follows its hydrophobicity */
 pb=[...s].map(c=>{const h=AA[c]?AA[c].kd:0;return 1/(1+Math.exp(-p.s*h/4.5));}),
 norm=p.f/100*n/pb.reduce((a,b)=>a+b,0),
 prob=pb.map(x=>Math.min(1,x*norm)),
 buried=prob.map(x=>R()<x?1:0),
 nb=buried.reduce((a,b)=>a+b,0),
 hydIn=[...s].filter((c,i)=>buried[i]&&AA[c]&&AA[c].kd>0).length,
 hydAll=[...s].filter(c=>AA[c]&&AA[c].kd>0).length,
 chIn=[...s].filter((c,i)=>buried[i]&&AA[c]&&AA[c].q!==0).length,
 chAll=[...s].filter(c=>AA[c]&&AA[c].q!==0).length,
 area=[...s].reduce((a,c)=>a+(AA[c]?AA[c].sa:0),0),
 Rg=2.2*Math.pow(n,0.38),
 radius=p.r>0?p.r:Math.pow(3*n*135/(4*Math.PI),1/3),
 folded=1.9*4*Math.PI*radius*radius,   /* a smooth sphere underestimates a real surface by about nineteen tenths */
 burAll=area-folded,
 xs=[...ORD],ins=xs.map(c=>{const idx=[...s].map((x,i)=>[x,i]).filter(([x])=>x===c);return idx.length?100*idx.filter(([,i])=>buried[i]).length/idx.length:0;});
 return {metrics:[['Sequence',p.q],['Residues',n],['Residues buried',nb],['Water-avoiding residues buried (%)',hydAll?100*hydIn/hydAll:0],['Charged residues buried (%)',chAll?100*chIn/chAll:0],['Area of the extended chain (Å²)',area],['Area of the folded protein (Å²)',folded],['Area buried on folding (Å²)',burAll],['Radius of gyration expected (Å)',Rg],['Reading',(hydAll?hydIn/hydAll:0)>2*(chAll?chIn/chAll:1)?'the sorting is as clean as in a real structure':'the sorting is weak, as in a molten globule']],
 note:'A hundred-residue protein buries some eight thousand square ångströms when it folds, and its leucines and isoleucines hide almost nine tenths of their surface while its lysines keep about half of theirs in the water. Any structure, measured or predicted, that fails this test is wrong, however good its geometry looks.',
 plots:[plot('How often each residue is buried','Residue','Buried (%)',[['Residue',lin(0,19,20),ins,'bar']],{labels:xs,ymin:0,ymax:100}),
  plot('Burial along the chain','Residue number','Kyte and Doolittle hydrophobicity',[['Hydrophobicity',lin(1,n,n),[...s].map(c=>AA[c]?AA[c].kd:0)],['Buried',lin(1,n,n),buried.map(b=>b?4.5:-4.5),'dots']])]};});

E('composition-and-cost','What a protein costs to build','','Amino acids are not equally cheap. A cell that makes a protein by the million pays attention, and the bias shows up in the sequences of the most abundant proteins.',
 'q:Sequence=Ubiquitin|Lysozyme|Barnase|α-synuclein;c:Copies made per cell:10000:100:1000000;a:ATP per peptide bond:4.3:3:6;v:Cell volume (µm³):1:0.1:1000',
 p=>{const s=SEQ[p.q],n=s.length,comp=compose(s),
 /* biosynthetic cost in high-energy phosphate bonds per residue, after Akashi and Gojobori */
 cost={A:11.7,R:27.3,N:14.7,D:12.7,C:24.7,Q:16.3,E:15.3,G:11.7,H:38.3,I:32.3,L:27.3,K:30.3,M:34.3,F:52.0,P:20.3,S:11.7,T:18.7,W:74.3,Y:50.0,V:23.3},
 syn=[...s].reduce((a,c)=>a+(cost[c]||0),0),
 bond=n*p.a,
 per=syn+bond,
 all=per*p.c,
 mean1=per/n,
 dear=Object.keys(cost).sort((a,b)=>cost[b]-cost[a])[0],
 cheap=Object.keys(cost).sort((a,b)=>cost[a]-cost[b])[0],
 conc=p.c/(p.v*1e-15*6.022e23)*1e6,                   /* µmol/L */
 xs=[...ORD],fr=xs.map(c=>100*comp[c]/n),
 cs=xs.map(c=>cost[c]);
 return {metrics:[['Sequence',p.q],['Residues',n],['Cost of making the side chains (ATP)',syn],['Cost of the peptide bonds (ATP)',bond],['Total per molecule (ATP)',per],['Per residue (ATP)',mean1],['For '+p.c+' copies (ATP)',all],['Concentration in the cell (µmol/L)',conc],['Dearest residue',AA[dear].n],['Cheapest residue',AA[cheap].n]],
 note:'Tryptophan costs about seventy-four high-energy bonds and alanine about twelve, and the peptide bonds themselves add four each. Highly expressed proteins in fast-growing bacteria are measurably poorer in tryptophan and phenylalanine than the rest of the proteome, which is selection acting on a few per cent of a cell\u2019s energy budget.',
 plots:[plot('Composition of this protein','Residue','Share of the sequence (%)',[['Residue',lin(0,19,20),fr,'bar']],{labels:xs,ymin:0}),
  plot('Cost of each residue','Residue','ATP per residue',[['Residue',lin(0,19,20),cs,'bar']],{labels:xs,ymin:0})]};});
})();
