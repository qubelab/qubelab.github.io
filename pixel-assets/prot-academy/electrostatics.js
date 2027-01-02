/* Protein Biophysics Academy — charge, pKa and electrostatics. */
(()=>{'use strict';const {family,plot,lin,rng}=QSeq,{mean}=QSeq.sg,{AA,ORD,SEQ,charge,pI,protonated,born,debye,coulomb,kcal}=QSeq.pr;
const E=family('prot-electrostatics',{title:'Charge, pKa & Electrostatics',tag:'CHARGE',blurb:'Which groups take up protons and when, how burial and neighbours shift a pKa, the titration curve of a whole protein, pH–rate profiles, protons taken up on binding, pH and stability, salt screening, electrostatic steering, salt bridges, and why a protein is least soluble at its isoelectric point.',model:'Ionisation follows Henderson and Hasselbalch with shifts from a Born desolvation term and screened Coulomb interactions; screening uses Debye and Hückel; association rates follow the Debye and Smoluchowski treatment of a charged pair.'});
const T0=c=>c+273.15,RT=T=>kcal*T,LN10=Math.log(10);

E('titratable-groups','Groups that take up protons','','Only seven kinds of group in a protein change their charge over the range of pH that life uses, and each has its own window. Everything electrostatic a protein does begins here.',
 'g:Group=Asp|Glu|His|Cys|Tyr|Lys|Arg|N-terminus|C-terminus;p:pH:7.0:0:14;k:pKa shift from the environment:0:-4:4;n:Copies of the group#:4:1:40',
 p=>{const base={Asp:3.9,Glu:4.2,His:6.0,Cys:8.3,Tyr:10.1,Lys:10.5,Arg:12.5,'N-terminus':9.0,'C-terminus':3.65}[p.g],
 acid=['Asp','Glu','Cys','Tyr','C-terminus'].includes(p.g),
 pKa=base+p.k,
 prot=protonated(pKa,p.p),
 q=acid?-(1-prot):prot,
 buf=LN10*prot*(1-prot)*p.n,                           /* protons per pH unit */
 half=pKa,
 ps=lin(0,14,141),qs=ps.map(x=>{const f=protonated(pKa,x);return (acid?-(1-f):f)*p.n;}),
 bs=ps.map(x=>{const f=protonated(pKa,x);return LN10*f*(1-f)*p.n;});
 return {metrics:[['Group',p.g],['Model pKa',base],['pKa in this protein',pKa],['Protonated fraction (%)',100*prot],['Charge of one group',q],['Charge of all '+p.n,q*p.n],['Buffering (protons per pH unit)',buf],['pH of half ionisation',half],['Reading',Math.abs(p.p-pKa)<1?'this group is poised, so small changes in pH move it':'this group is locked in one state at this pH']],
 note:'Histidine is the only side chain whose model pKa falls inside the physiological range, which is why it does most of the proton chemistry in enzymes and most of the pH sensing in proteins. Everything else has to be shifted by its surroundings before it can take part.',
 plots:[plot('Charge against pH','pH','Charge of these groups',[['Group',ps,qs],['This pH',[p.p],[q*p.n],'dots']]),
  plot('Buffering against pH','pH','Protons per pH unit',[['Group',ps,bs],['This pH',[p.p],[buf],'dots']],{ymin:0})]};},
 [['Histidine at neutral pH',{g:'His',p:7.0}],['A buried aspartate',{g:'Asp',k:3}]]);

E('pka-shifts','Why a buried group changes its mind','','Take a charged group out of water and it costs a great deal of energy, so a buried acid holds its proton far longer than it would in solution. Neighbouring charges then push the pKa back the other way.',
 'g:Group=Asp|Glu|His|Lys|Cys|Tyr;b:Fraction buried (%):80:0:100;e:Effective dielectric constant:20:4:60;r:Radius of the charge (Å):2.5:1:4;d:Distance to a nearby charge (Å):8:3:20;z:Charge of the neighbour:1:-2:2;I:Ionic strength (mol/L):0.1:0.001:1;h:Hydrogen bond to the charged form (kcal/mol):0:-3:0',
 p=>{const base={Asp:3.9,Glu:4.2,His:6.0,Lys:10.5,Cys:8.3,Tyr:10.1}[p.g],
 acid=['Asp','Glu','Cys','Tyr'].includes(p.g),
 zSelf=acid?-1:1,
 desolv=born(1,p.r,p.e,78.5)*p.b/100,                 /* kcal/mol, always opposes the charged form */
 inter=coulomb(zSelf,p.z,p.d,p.e,p.I),
 hb=p.h,
 dG=desolv+inter+hb,                                  /* kcal/mol cost of being charged */
 shift=dG/(RT(298.15)*LN10)*(acid?1:-1),
 pKa=base+shift,
 bs=lin(0,100,60),ss=bs.map(b=>{const d=born(1,p.r,p.e,78.5)*b/100+inter+hb;return base+d/(RT(298.15)*LN10)*(acid?1:-1);}),
 ds=lin(3,20,60),is=ds.map(x=>{const d=desolv+coulomb(zSelf,p.z,x,p.e,p.I)+hb;return base+d/(RT(298.15)*LN10)*(acid?1:-1);}),
 at7=protonated(pKa,7);
 return {metrics:[['Group',p.g],['Model pKa',base],['Desolvation penalty (kcal/mol)',desolv],['Interaction with the neighbour (kcal/mol)',inter],['Hydrogen bond to the charged form (kcal/mol)',hb],['Total cost of being charged (kcal/mol)',dG],['Shift in pKa',shift],['pKa in this protein',pKa],['Protonated at pH 7 (%)',100*at7],['Reading',Math.abs(shift)>2?'a shift of this size can only come from burial, and it is how catalytic residues are made':'a shift typical of a surface group']],
 note:'The record holders are extreme: a lysine buried in the core of a staphylococcal nuclease variant titrates near pH 5 instead of 10, and the catalytic glutamate of lysozyme titrates near pH 6 instead of 4. Both are desolvation, and both are tuned back by placing another charge nearby.',
 plots:[plot('pKa against burial','Fraction buried (%)','pKa',[['This group',bs,ss],['This burial',[p.b],[pKa],'dots']]),
  plot('pKa against the distance to a neighbour','Distance (Å)','pKa',[['This group',ds,is],['This distance',[p.d],[pKa],'dots']])]};},
 [['A buried aspartate',{g:'Asp',b:95,e:12,z:0}],['A lysine pushed into the core',{g:'Lys',b:95,e:12,z:0}]]);

E('protein-titration-curve','Titrating a whole protein','','Add acid or base to a protein solution and you measure the sum of every group at once. The curve gives the net charge, the isoelectric point and the buffering, which is all that most experiments need.',
 'q:Sequence=Ubiquitin|Lysozyme|Barnase|α-synuclein;p:pH:7.0:0:14;s:Shift applied to every acid:0:-1.5:1.5;b:Shift applied to every base:0:-1.5:1.5;c:Protein concentration (mg/mL):10:0.1:100',
 p=>{const seq=SEQ[p.q],n=seq.length,
 pkAdj=c=>{const a=AA[c];if(!a||!a.pk)return 0;return a.q>0?a.pk+p.b:a.pk+p.s;},
 q=pH=>{let t=1/(1+Math.pow(10,pH-(9.0+p.b)))-1/(1+Math.pow(10,(3.65+p.s)-pH));
  for(const c of seq){const a=AA[c];if(!a||!a.pk)continue;const k=pkAdj(c);
   t+=a.q>0?1/(1+Math.pow(10,pH-k)):-1/(1+Math.pow(10,k-pH));}
  return t;},
 net=q(p.p),
 ps=lin(0,14,141),qs=ps.map(q),
 iso=(()=>{let lo=0,hi=14;for(let k=0;k<60;k++){const m=(lo+hi)/2;if(q(m)>0)lo=m;else hi=m;}return (lo+hi)/2;})(),
 buf=(q(p.p-0.05)-q(p.p+0.05))/0.1,
 mw=[...seq].reduce((a,c)=>a+(AA[c]?AA[c].m:0),0)+18,
 molar=p.c/mw*1e3,                                     /* mmol/L */
 bufSol=buf*molar,                                     /* mmol of protons per litre per pH unit */
 acidic=[...seq].filter(c=>AA[c]&&AA[c].q<0&&AA[c].pk).length,
 basic=[...seq].filter(c=>AA[c]&&AA[c].q>0&&AA[c].pk).length,
 dens=net/(4*Math.PI*Math.pow(2.2*Math.pow(n,0.38),2));
 return {metrics:[['Sequence',p.q],['Residues',n],['Net charge at this pH',net],['Isoelectric point',iso],['Acidic side chains',acidic],['Basic side chains',basic],['Buffering (protons per pH unit per molecule)',buf],['Buffering of the solution (mmol per L per pH unit)',bufSol],['Charge per 100 Å² of surface',100*dens],['Reading',Math.abs(p.p-iso)<0.5?'close to the isoelectric point, where proteins aggregate and precipitate':'the protein carries a net charge and should stay in solution']],
 note:'The isoelectric point calculated from model pKa values is usually within half a unit of the measured one, and the difference is itself informative: it is the sum of every shift the structure imposes. Buffering peaks wherever a group titrates, which is why histidine-rich proteins buffer near neutrality.',
 plots:[plot('Net charge against pH','pH','Net charge',[['This protein',ps,qs],['Zero',ps,ps.map(()=>0),'dash'],['This pH',[p.p],[net],'dots']]),
  plot('Buffering against pH','pH','Protons per pH unit',[['This protein',ps,ps.map(x=>(q(x-0.05)-q(x+0.05))/0.1)]],{ymin:0})]};});

E('ph-rate-profile','Enzymes have a favourite pH','','An enzyme that needs one group protonated and another deprotonated works best between the two pKa values, and its rate falls away on both sides in a bell that gives the two numbers directly.',
 'a:pKa of the group that must lose its proton:6.0:2:10;b:pKa of the group that must keep it:9.0:4:12;k:Rate when both are right (per s):200:1:5000;p:pH:7.5:2:12;m:Model=Bell (two groups)|Only the acid matters|Only the base matters;s:Substrate pKa effect:0:-2:2',
 p=>{const f=pH=>{const fa=1/(1+Math.pow(10,p.a+p.s-pH)),fb=1/(1+Math.pow(10,pH-p.b));
  return p.m==='Bell (two groups)'?fa*fb:p.m==='Only the acid matters'?fa:fb;},
 rate=p.k*f(p.p),
 ps=lin(2,12,101),rs=ps.map(x=>p.k*f(x)),
 opt=ps[rs.indexOf(Math.max(...rs))],
 width=(()=>{const mx=Math.max(...rs),i=rs.findIndex(v=>v>mx/2),j=rs.findLastIndex(v=>v>mx/2),c=(a,b)=>{/* a is above half height, b below */for(let k=0;k<50;k++){const m=(a+b)/2;p.k*f(m)>mx/2?a=m:b=m;}return a;};return (j<rs.length-1?c(ps[j],ps[j+1]):ps[j])-(i?c(ps[i],ps[i-1]):ps[i]);})(),
 rel=rate/Math.max(...rs);
 return {metrics:[['pH chosen',p.p],['Rate here (per s)',rate],['Best pH',opt],['Rate at the best pH (per s)',Math.max(...rs)],['Fraction of the best rate (%)',100*rel],['Width at half height (pH units)',width],['Acidic limb pKa',p.a+p.s],['Basic limb pKa',p.b],['Reading',rel>0.8?'near the top of the bell, where measurements are least sensitive to pH':'well down the side, so small pH errors matter a great deal']],
 note:'Chymotrypsin shows the classic bell with limbs near pH six and nine, for the histidine of the catalytic triad and the amino terminus that holds the active site together. Reading pKa values off a rate profile assumes the ionisations are independent and that only the chemistry, not the binding, changes with pH.',
 plots:[plot('Rate against pH','pH','Rate (per s)',[['Enzyme',ps,rs],['This pH',[p.p],[rate],'dots']],{ymin:0}),
  plot('Fraction of each form','pH','Fraction',[['Acid group deprotonated',ps,ps.map(x=>1/(1+Math.pow(10,p.a+p.s-x)))],['Base group protonated',ps,ps.map(x=>1/(1+Math.pow(10,x-p.b)))],['Both at once',ps,ps.map(x=>1/(1+Math.pow(10,p.a+p.s-x))/(1+Math.pow(10,x-p.b)))]],{ymin:0,ymax:1})]};});

E('proton-linked-binding','Binding that takes up protons','','If a ligand binds better to the protonated protein, then binding takes protons out of solution, and the affinity depends on pH exactly as much as the pKa shifts.',
 'k:Dissociation constant of the protonated form (µmol/L):1:0.001:1000;a:pKa when free:6.5:3:11;b:pKa when bound:8.0:3:12;p:pH:7.4:3:11;n:Groups linked#:1:1:4;T:Temperature (°C):25:0:50;c:Ligand concentration (µmol/L):10:0.01:10000',
 p=>{const RTv=RT(T0(p.T)),
 /* linkage: Kd(pH) = Kd(protonated) × (1+10^(pH−pKa_free))/(1+10^(pH−pKa_bound)) */
 kd=pH=>p.k*Math.pow((1+Math.pow(10,pH-p.a))/(1+Math.pow(10,pH-p.b)),p.n),
 K=kd(p.p),
 occ=p.c/(p.c+K),
 uptake=p.n*(1/(1+Math.pow(10,p.p-p.b))-1/(1+Math.pow(10,p.p-p.a))),
 dpk=(p.b-p.a)*p.n,
 dG=RTv*Math.log(K*1e-6),
 ps=lin(3,11,81),ks=ps.map(x=>Math.log10(kd(x))),
 us=ps.map(x=>p.n*(1/(1+Math.pow(10,x-p.b))-1/(1+Math.pow(10,x-p.a)))),
 best=Math.pow(10,Math.min(...ks));
 return {metrics:[['pH',p.p],['Dissociation constant here (µmol/L)',K],['Dissociation constant of the protonated form (µmol/L)',p.k],['Tightest it ever gets (µmol/L)',best],['Protons taken up on binding',uptake],['Total pKa shift on binding',dpk],['Binding free energy (kcal/mol)',dG],['Site occupied at this ligand (%)',100*occ],['Reading',Math.abs(uptake)>0.3?'binding and protonation are strongly linked, so the buffer takes part in the reaction':'binding is nearly independent of pH']],
 note:'Linkage runs both ways: a ligand that raises a pKa by one and a half units binds thirty times more tightly to the protonated protein, and binding it releases or takes up that many protons. Haemoglobin is the textbook case, where oxygen binding releases protons and gives the Bohr effect.',
 plots:[plot('Affinity against pH','pH','log₁₀ dissociation constant (µmol/L)',[['Complex',ps,ks],['This pH',[p.p],[Math.log10(K)],'dots']]),
  plot('Protons taken up','pH','Protons per molecule bound',[['Uptake',ps,us],['This pH',[p.p],[uptake],'dots']])]};});

E('ph-and-stability','Acid, base and unfolding','','A protein is most stable where its charges are best arranged, and least stable at the extremes, where the folded state has to hold like charges together and simply gives up.',
 'q:Sequence=Ubiquitin|Lysozyme|Barnase|α-synuclein;g:Stability at the best pH (kcal/mol):9:1:20;o:pH of greatest stability:5.5:3:9;w:Width of the stability curve (pH units):2.2:1:5;p:pH:7.0:1:13;T:Temperature (°C):25:0:80;c:Charge repulsion (kcal per mol per unit charge squared):0.02:0:0.1',
 p=>{const seq=SEQ[p.q],
 net=pH=>charge(seq,pH),
 dG=pH=>p.g-Math.pow((pH-p.o)/p.w,2)-p.c*Math.pow(net(pH),2),
 here=dG(p.p),
 f=1/(1+Math.exp(-here/RT(T0(p.T)))),
 ps=lin(1,13,121),gs=ps.map(dG),fs=ps.map(x=>1/(1+Math.exp(-dG(x)/RT(T0(p.T))))),
 acidLim=ps.find(x=>dG(x)>0),baseLim=[...ps].reverse().find(x=>dG(x)>0),
 lowEnd=acidLim>1.05?acidLim:'folded down to pH 1',highEnd=baseLim<12.95?baseLim:'folded up to pH 13',
 best=ps[gs.indexOf(Math.max(...gs))],
 q7=net(7);
 return {metrics:[['Sequence',p.q],['pH',p.p],['Stability here (kcal/mol)',here],['Folded fraction (%)',100*f],['Greatest stability (kcal/mol)',Math.max(...gs)],['pH of greatest stability',best],['Unfolds below pH',lowEnd],['Unfolds above pH',highEnd],['Net charge at this pH',net(p.p)],['Reading',here>3?'comfortably folded':here>0?'marginally folded, as proteins are near their limits':'unfolded at this pH']],
 note:'Acid denaturation is simple arithmetic: at pH two every carboxylate is neutral and every base is charged, so the folded state has to pack twenty or thirty like charges into a small volume. Adding salt screens the repulsion and often brings the protein back, which is the classic test that acid unfolding is electrostatic.',
 plots:[plot('Stability against pH','pH','Stability (kcal/mol)',[['This protein',ps,gs],['Zero',ps,ps.map(()=>0),'dash'],['This pH',[p.p],[here],'dots']]),
  plot('Folded fraction against pH','pH','Folded fraction',[['This protein',ps,fs],['This pH',[p.p],[f],'dots']],{ymin:0,ymax:1})]};});

E('salt-and-screening','What salt does to charges','','Ions in solution crowd around a charge and hide it. Everything electrostatic in a protein weakens as salt goes up, and the way it weakens tells you how buried the charges are.',
 'I:Salt concentration (mol/L):0.15:0.001:2;d:Distance between the charges (Å):8:3:30;z:Product of the two charges:-1:-4:4;e:Effective dielectric constant:40:4:80;T:Temperature (°C):25:0:60;v:Valency of the salt=1 to 1 (NaCl)|2 to 1 (MgCl₂)|2 to 2 (MgSO₄)',
 p=>{const mult={'1 to 1 (NaCl)':1,'2 to 1 (MgCl₂)':3,'2 to 2 (MgSO₄)':4}[p.v],
 I=p.I*mult,
 lam=debye(I),
 U=332*p.z/(p.e*p.d)*Math.exp(-p.d/lam),
 U0=332*p.z/(p.e*p.d),
 screen=Math.exp(-p.d/lam),
 Is=lin(0.001,2,80),us=Is.map(x=>332*p.z/(p.e*p.d)*Math.exp(-p.d/debye(x*mult))),
 ls=Is.map(x=>debye(x*mult)),
 kt=U/RT(T0(p.T)),
 cell=debye(0.15),
 shift=-U/(RT(298.15)*LN10);
 return {metrics:[['Salt concentration (mol/L)',p.I],['Effective ionic strength (mol/L)',I],['Debye length (Å)',lam],['Debye length in a cell (Å)',cell],['Interaction energy (kcal/mol)',U],['Unscreened energy (kcal/mol)',U0],['Fraction left after screening (%)',100*screen],['Same energy in units of kT',kt],['Shift in pKa it would cause',shift],['Reading',lam<p.d?'the charges are further apart than the Debye length, so salt has hidden them':'the charges still see each other']],
 note:'At the ionic strength of a cell the Debye length is about eight ångströms, which is two or three residues. Beyond that, charges on a protein surface barely feel each other, and only buried or paired charges keep their full strength because water and salt cannot reach them.',
 plots:[plot('Energy against salt','Salt concentration (mol/L)','Interaction energy (kcal/mol)',[['This pair',Is,us],['This salt',[p.I],[U],'dots']]),
  plot('Debye length against salt','Salt concentration (mol/L)','Debye length (Å)',[['Solution',Is,ls],['This salt',[p.I],[lam],'dots']],{ymin:0})]};});

E('electrostatic-steering','Charges that guide a partner in','','Two proteins that attract each other find each other faster than diffusion alone would allow. Barnase and barstar do it a thousand times over, and the effect disappears in salt.',
 'k:Rate with no charges (per M per s):1e6:1e3:1e8;z:Product of the charges:-20:-60:20;d:Distance of closest approach (Å):12:5:40;I:Ionic strength (mol/L):0.05:0.001:1;e:Dielectric constant:78.5:20:80;T:Temperature (°C):25:0:50;f:Fraction of the surface that is reactive (%):5:0.1:100',
 p=>{const lam=debye(p.I),
 U=332*p.z/(p.e*p.d)*Math.exp(-p.d/lam),              /* kcal/mol */
 boost=Math.exp(-U/RT(T0(p.T))),
 u=U/RT(T0(p.T)),pull=Math.abs(u)<1e-6?1:-u/(1-Math.exp(u)),   /* Debye: how far attraction widens the diffusive catch */
 diff=4*Math.PI*(2*1e-6)*(p.d*1e-8)*6.022e23/1e3*pull,     /* M^-1 s^-1, Smoluchowski for two 10 µm²/s partners */
 lim=(chem,x)=>{const v=x/RT(T0(p.T)),d0=diff/pull*(Math.abs(v)<1e-6?1:-v/(1-Math.exp(v)));return chem*d0/(chem+d0);},
 kOn=lim(p.k*boost*(p.f/100)/0.05,U),                       /* arriving and reacting take place one after the other */
 Is=lin(0.001,1,80),bs=Is.map(x=>Math.exp(-(332*p.z/(p.e*p.d)*Math.exp(-p.d/debye(x)))/RT(T0(p.T)))),
 ks=Is.map((x,i)=>Math.log10(lim(p.k*bs[i]*(p.f/100)/0.05,332*p.z/(p.e*p.d)*Math.exp(-p.d/debye(x))))),
 frac=kOn/diff;
 return {metrics:[['Interaction energy at contact (kcal/mol)',U],['Speed-up from charge (times)',boost],['Association rate (per M per s)',kOn],['Rate with no charges (per M per s)',p.k],['Debye length (Å)',lam],['Diffusion limit (per M per s)',diff],['Fraction of the diffusion limit (%)',100*frac],['Half-life of finding a partner at 1 µmol/L (ms)',Math.log(2)/(kOn*1e-6)*1e3],['Reading',boost>100?'steering of the kind barnase and barstar show':'charge makes little difference here']],
 note:'Barnase and barstar associate at about ten to the ninth per molar per second at low salt, some three orders of magnitude faster than an uncharged pair of the same size, and the rate falls by two orders when the salt is raised to half a molar. The rate of leaving hardly changes, so the faster approach appears in full as a tighter complex.',
 plots:[plot('Speed-up against salt','Ionic strength (mol/L)','Speed-up (times)',[['This pair',Is,bs],['This salt',[p.I],[boost],'dots']],{ymin:0}),
  plot('Association rate against salt','Ionic strength (mol/L)','log₁₀ rate (per M per s)',[['This pair',Is,ks],['This salt',[p.I],[Math.log10(kOn)],'dots']])]};},
 [['Barnase and barstar at low salt',{z:-20,I:0.02}],['The same pair in physiological salt',{z:-20,I:0.15}]]);

E('salt-bridges','Are salt bridges worth anything','','A pair of opposite charges looks like an obvious way to hold a protein together, and measurements keep saying it is worth less than it looks, because both partners have to give up their water first.',
 'd:Distance between the charges (Å):3.5:2.5:12;e:Effective dielectric constant:40:4:80;b:Fraction buried (%):50:0:100;r:Radius of each charge (Å):2:1:4;I:Ionic strength (mol/L):0.15:0.001:1;T:Temperature (°C):25:0:80;s:Entropy cost of fixing the pair (cal per mol per K):2:0:12',
 p=>{const Tk=T0(p.T),
 attr=coulomb(1,-1,p.d,p.e,p.I),                       /* kcal/mol, negative */
 desolv=2*born(1,p.r,p.e,78.5)*p.b/100,               /* both partners pay */
 ent=Tk*p.s*1e-3,
 net=attr+desolv+ent,
 ds=lin(2.5,12,60),ns=ds.map(x=>coulomb(1,-1,x,p.e,p.I)+desolv+ent),
 bs=lin(0,100,60),bn=bs.map(b=>attr+2*born(1,p.r,p.e,78.5)*b/100+ent),
 kt=net/RT(Tk),
 mutant=-net;
 return {metrics:[['Coulomb attraction (kcal/mol)',attr],['Desolvation of both partners (kcal/mol)',desolv],['Entropy cost at this temperature (kcal/mol)',ent],['Net worth of the salt bridge (kcal/mol)',net],['Same in units of kT',kt],['Change on mutating it away (kcal/mol)',mutant],['Distance (Å)',p.d],['Fraction buried (%)',p.b],['Reading',net<-0.5?'a salt bridge worth keeping, as buried networks can be':net<0.5?'worth a few tenths of a kilocalorie per mole either way, the usual answer':'this pair costs more than it gives']],
 note:'Double-mutant cycles on surface ion pairs usually return a quarter to half a kilocalorie per mole, and sometimes nothing at all. Buried and networked bridges are different: the ion pairs that stitch together proteins from hot springs are worth several kilocalories each, because the desolvation is paid once for a whole network.',
 plots:[plot('Worth against distance','Distance between the charges (Å)','Net energy (kcal/mol)',[['This pair',ds,ns],['Zero',ds,ds.map(()=>0),'dash'],['This distance',[p.d],[net],'dots']]),
  plot('Worth against burial','Fraction buried (%)','Net energy (kcal/mol)',[['This pair',bs,bn],['Zero',bs,bs.map(()=>0),'dash'],['This burial',[p.b],[net],'dots']])]};});

E('charge-and-solubility','Why proteins fall out at their isoelectric point','','A protein with no net charge has nothing to keep its neighbours away. Add charge or add the right salt and it dissolves again; add too much salt and it comes out once more.',
 'q:Sequence=Ubiquitin|Lysozyme|Barnase|α-synuclein;p:pH:7.0:2:12;I:Ionic strength (mol/L):0.15:0.001:4;s:Salting-out constant (per mol/L):0.6:0.1:2;c:Intrinsic solubility (mg/mL):5:0.01:100;m:Salt=Ammonium sulfate|Sodium chloride|Sodium citrate',
 p=>{const seq=SEQ[p.q],net=charge(seq,p.p),iso=pI(seq),
 ks={'Ammonium sulfate':1.0,'Sodium chloride':0.55,'Sodium citrate':1.2}[p.m]*p.s,
 inSalt=0.5*Math.abs(net)*Math.sqrt(p.I)/(1+Math.sqrt(p.I)),    /* salting in, Debye and Hückel like */
 out=ks*p.I,
 logS=Math.log10(p.c)+0.006*net*net+inSalt-out,
 S=Math.pow(10,logS),
 Is=lin(0.001,4,80),ss=Is.map(x=>Math.log10(p.c)+0.006*net*net+0.5*Math.abs(net)*Math.sqrt(x)/(1+Math.sqrt(x))-ks*x),
 ps=lin(2,12,101),pls=ps.map(x=>{const q=charge(seq,x);return Math.log10(p.c)+0.006*q*q+0.5*Math.abs(q)*Math.sqrt(p.I)/(1+Math.sqrt(p.I))-out;}),
 best=(()=>{/* where salting in and salting out balance */let a=0,b=4;for(let i=0;i<60;i++){const m=(a+b)/2;0.25*Math.abs(net)/(Math.sqrt(m)*(1+Math.sqrt(m))**2)>ks?a=m:b=m;}return a<1e-9?0:a;})();
 return {metrics:[['Sequence',p.q],['Net charge at this pH',net],['Isoelectric point',iso],['Solubility (mg/mL)',S],['log₁₀ solubility',logS],['Salting-in term',inSalt],['Salting-out term',out],['Salt that dissolves it best (mol/L)',best],['Reading',Math.abs(p.p-iso)<0.5?'at the isoelectric point, where solubility is lowest and crystals are grown':S<1?'close to coming out of solution':'comfortably soluble']],
 note:'Ammonium sulfate is the classic precipitant because it salts out hard without denaturing, and the Cohn equation that describes it is a straight line of the logarithm of solubility against salt. Crystallographers work just on the edge of that line, usually within half a unit of the isoelectric point.',
 plots:[plot('Solubility against salt','Ionic strength (mol/L)','log₁₀ solubility (mg/mL)',[['This protein',Is,ss],['This salt',[p.I],[logS],'dots']]),
  plot('Solubility against pH','pH','log₁₀ solubility (mg/mL)',[['This protein',ps,pls],['This pH',[p.p],[logS],'dots']])]};});
})();
