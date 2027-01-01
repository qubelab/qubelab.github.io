/* Protein Biophysics Academy — the thermodynamics of folding. */
(()=>{'use strict';const {family,plot,lin,rng}=QSeq,{mean,sd}=QSeq.sg,{gibbsHelmholtz,fracFolded,kcal}=QSeq.pr;
const E=family('prot-stability',{title:'Folding Thermodynamics',tag:'STABILITY',blurb:'Stability curves and cold denaturation, heat capacity from buried surface, calorimetry and the two-state test, m values, the hydrophobic effect with temperature, intermediates, thermal shift from a bound ligand, osmolytes and crowding, hydrogen exchange, and the stability of oligomers.',model:'Stability follows the Gibbs and Helmholtz equation with a constant heat capacity change; denaturant curves use the linear extrapolation method; hydrogen exchange uses the EX1 and EX2 limits of the Linderstrøm-Lang scheme.'});
const R=kcal,T0=c=>c+273.15;

E('gibbs-helmholtz','The stability curve','','A protein is not simply more stable when it is colder. Stability rises to a maximum and falls away at both ends, so every protein can in principle be unfolded by cooling as well as by heating.',
 'h:Enthalpy of unfolding at Tm (kcal/mol):100:20:300;m:Melting temperature (°C):60:20:110;c:Heat capacity change (kcal per mol per K):1.5:0.3:4;T:Temperature (°C):25:-40:120;n:Residues#:120:20:600',
 p=>{const Tm=T0(p.m),T=T0(p.T),
 dG=t=>gibbsHelmholtz(p.h,Tm,p.c,t),
 here=dG(T),
 ts=lin(-40,120,161),gs=ts.map(t=>dG(T0(t))),
 /* the top lies where the entropy of unfolding is zero */
 Ttop=Tm*Math.exp(-p.h/(Tm*p.c))-273.15,Ts=Math.min(120,Math.max(-40,Ttop)),
 best=dG(T0(Ts)),
 cold=ts.find(t=>dG(T0(t))>0),
 hot=[...ts].reverse().find(t=>dG(T0(t))>0),
 f=fracFolded(here,T),
 perRes=best/p.n*1e3,
 dS=p.h/Tm;
 return {metrics:[['Stability at this temperature (kcal/mol)',here],['Folded fraction (%)',100*f],['Greatest stability (kcal/mol)',best],['Temperature of greatest stability (°C)',Ttop<-40?'below −40 °C':Ts],['Melting temperature (°C)',p.m],['Cold denaturation below (°C)',cold>-39.5?cold:'below −40 °C'],['Entropy of unfolding at Tm (cal per mol per K)',dS*1e3],['Stability per residue (cal/mol)',perRes],['Reading',best<15?'marginal, as almost all proteins are':'unusually stable']],
 note:'The curve is a parabola because the heat capacity of unfolding is large and positive: the unfolded chain exposes oily surface, and oily surface in water has a big heat capacity. Cold denaturation is predicted for every protein but usually hides below freezing, so it is seen only in destabilised mutants or under pressure.',
 plots:[plot('Stability against temperature','Temperature (°C)','Stability (kcal/mol)',[['This protein',ts,gs],['Zero',ts,ts.map(()=>0),'dash'],['This temperature',[p.T],[here],'dots']]),
  plot('Folded fraction against temperature','Temperature (°C)','Folded fraction',[['This protein',ts,ts.map(t=>fracFolded(dG(T0(t)),T0(t)))],['This temperature',[p.T],[f],'dots']],{ymin:0,ymax:1})]};},
 [['A typical small protein',{h:100,m:60,c:1.5}],['A thermophilic protein',{h:140,m:95,c:1.8}]]);

E('heat-capacity-and-burial','Where the heat capacity comes from','','The heat capacity of unfolding is almost entirely a count of how much oily surface the unfolded chain exposes, and that makes it predictable from a structure or even from a sequence.',
 'n:Residues#:120:20:600;a:Non-polar area buried (Å² per residue):40:10:80;b:Polar area buried (Å² per residue):25:5:60;x:Coefficient for non-polar area (cal per mol per K per Å²):0.45:0.2:0.7;y:Coefficient for polar area (cal per mol per K per Å²):-0.26:-0.5:0;m:Melting temperature (°C):60:20:110;h:Enthalpy at 60 °C (cal per mol per residue):800:200:1600',
 p=>{const np=p.a*p.n,pol=p.b*p.n,
 dCp=(p.x*np+p.y*pol)/1e3,                           /* kcal per mol per K */
 dH=p.h*p.n/1e3,
 perRes=dCp/p.n*1e3,
 Tm=T0(p.m),
 Th=385,                                              /* K, where the enthalpy of unfolding converges */
 Ts=112+273.15,                                       /* K, where the entropy converges */
 dHconv=dH+dCp*(Th-Tm),
 dSconv=dH/Tm+dCp*Math.log(Ts/Tm),
 ns=lin(20,600,80),cs=ns.map(n=>(p.x*p.a*n+p.y*p.b*n)/1e3),
 ar=lin(10,80,60),cr=ar.map(a=>(p.x*a*p.n+p.y*p.b*p.n)/1e3);
 return {metrics:[['Non-polar area buried (Å²)',np],['Polar area buried (Å²)',pol],['Heat capacity change (kcal per mol per K)',dCp],['Per residue (cal per mol per K)',perRes],['Enthalpy of unfolding at Tm (kcal/mol)',dH],['Enthalpy extrapolated to 112 °C (kcal/mol)',dHconv],['Entropy extrapolated to 112 °C (cal per mol per K)',dSconv*1e3],['Ratio of non-polar to polar area',np/pol],['Reading',perRes>10?'the usual twelve to sixteen calories per mole per kelvin per residue':'low, as it is for proteins that stay partly folded']],
 note:'Privalov found that the enthalpies and entropies of unfolding of small proteins converge at around one hundred and ten degrees when they are divided by the number of residues. That convergence is the signature of the hydrophobic effect, and it is why a heat capacity measured in a calorimeter can be turned into an area buried.',
 plots:[plot('Heat capacity against size','Residues','Heat capacity change (kcal per mol per K)',[['Proteins',ns,cs],['This protein',[p.n],[dCp],'dots']]),
  plot('Heat capacity against non-polar burial','Non-polar area per residue (Å²)','Heat capacity change (kcal per mol per K)',[['This protein',ar,cr],['This burial',[p.a],[dCp],'dots']])]};});

E('dsc-thermogram','Reading a calorimeter','','A scanning calorimeter measures the heat a protein absorbs as it unfolds. The area under the peak is the true enthalpy and the shape gives another; if the two disagree, the protein is not unfolding in one step.',
 'h:Enthalpy of unfolding (kcal/mol):110:20:400;m:Melting temperature (°C):62:20:110;c:Heat capacity change (kcal per mol per K):1.6:0:4;u:Cooperative unit (molecules per unit):1:0.3:3;n:Noise (µcal per °C):0:0:200;S:Seed#:3:1:999',
 p=>{const Tm=T0(p.m),vH=p.h*p.u,G=rng(p.S),
 ts=lin(p.m-30,p.m+30,241),
 K=t=>Math.exp(-vH/R*(1/T0(t)-1/Tm)),
 f=t=>K(t)/(1+K(t)),
 cp=ts.map(t=>{const Tk=T0(t),k=K(t),fr=k/(1+k);
  return vH*p.h/(R*Tk*Tk)*fr*(1-fr)+p.c*fr+(p.n?G.normal()*p.n*1e-3:0);}),
 peak=Math.max(...cp),
 tPeak=ts[cp.indexOf(peak)],
 area=cp.reduce((a,v,i)=>a+(i?(v-p.c*f(ts[i]))*(ts[i]-ts[i-1]):0),0),
 ratio=area/p.h,
 width=(()=>{/* height above the sloping base line, read between the points */const e=cp.map((v,i)=>v-p.c*f(ts[i])),k=e.indexOf(Math.max(...e)),half=e[k]/2,at=(i,j)=>ts[i]+(ts[j]-ts[i])*(half-e[i])/(e[j]-e[i]);let a=k,b=k;while(a>0&&e[a]>half)a--;while(b<e.length-1&&e[b]>half)b++;return (b>k&&e[b]<=half?at(b-1,b):ts[b])-(a<k&&e[a]<=half?at(a,a+1):ts[a]);})(),
 fs=ts.map(f);
 return {metrics:[['Melting temperature from the peak (°C)',tPeak],['Peak height (kcal per mol per K)',peak],['Calorimetric enthalpy (kcal/mol)',area],['Enthalpy put in (kcal/mol)',p.h],['van \u2019t Hoff enthalpy (kcal/mol)',vH],['Ratio of van \u2019t Hoff to calorimetric',vH/area],['Width at half height (°C)',width],['Heat capacity change (kcal per mol per K)',p.c],['Reading',Math.abs(vH/area-1)<0.15?'the two enthalpies agree, so the protein unfolds in one step':vH/area>1.15?'the van \u2019t Hoff enthalpy is larger, so molecules unfold together in groups':'the van \u2019t Hoff enthalpy is smaller, so there is an intermediate']],
 note:'The ratio of the van \u2019t Hoff to the calorimetric enthalpy is the oldest test of two-state behaviour, and it needs no model beyond the measurement itself. A ratio below one means the transition is broader than two states allow, which is what an intermediate does; above one means the molecules are unfolding in cooperative groups, as subunits do.',
 plots:[plot('Thermogram','Temperature (°C)','Excess heat capacity (kcal per mol per K)',[['Measured',ts,cp],['Baseline',ts,ts.map(t=>p.c*f(t)),'dash']]),
  plot('Unfolded fraction','Temperature (°C)','Unfolded fraction',[['From the thermogram',ts,fs]],{ymin:0,ymax:1})]};});

E('m-value-and-burial','Urea, guanidine and the m value','','Denaturants unfold proteins in proportion to the new surface they expose, so the slope of stability against denaturant measures how much of the protein was hidden in the first place.',
 'g:Stability in water (kcal/mol):8:1:20;d:Denaturant=Urea|Guanidinium chloride;n:Residues#:120:20:600;a:Fraction of the chain that unfolds (%):100:20:100;c:Denaturant concentration (mol/L):2:0:8;T:Temperature (°C):25:0:60;s:Noise on the signal (%):0:0:10;S:Seed#:5:1:999',
 p=>{const G=rng(p.S),
 /* m value from the area newly exposed, after Myers, Pace and Scholtz */
 dASA=(-907+93*p.n)*p.a/100,                          /* Å² exposed on unfolding */
 mv=(p.d==='Urea'?(374+0.11*dASA)/1e3:(953+0.23*dASA)/1e3),
 cm=p.g/mv,
 dG=p.g-mv*p.c,
 f=fracFolded(dG,T0(p.T)),
 cs=lin(0,8,161),fs=cs.map(x=>{const y=fracFolded(p.g-mv*x,T0(p.T));return Math.min(1,Math.max(0,y+(p.s?G.normal()*p.s/100:0)));}),
 gs=cs.map(x=>p.g-mv*x),
 sens=mv*1000/p.n;
 return {metrics:[['Denaturant',p.d],['Area exposed on unfolding (Å²)',dASA],['m value (kcal per mol per mol/L)',mv],['Midpoint of the transition (mol/L)',cm],['Stability in water (kcal/mol)',p.g],['Stability at '+p.c+' mol/L (kcal/mol)',dG],['Folded fraction here (%)',100*f],['m value per residue (cal per mol per mol/L)',sens],['Reading',cm>6?'this protein needs more denaturant than most experiments can supply':'a transition in the usual range']],
 note:'Myers, Pace and Scholtz showed the m value is proportional to the area newly exposed, with guanidinium worth about two and a half times urea on a molar basis. A measured m value much smaller than the sequence predicts is the clearest evidence that an intermediate is hiding in the transition.',
 plots:[plot('Unfolding curve','Denaturant (mol/L)','Folded fraction',[['This protein',cs,fs],['This concentration',[p.c],[f],'dots']],{ymin:0,ymax:1}),
  plot('Stability against denaturant','Denaturant (mol/L)','Stability (kcal/mol)',[['Linear extrapolation',cs,gs],['Zero',cs,cs.map(()=>0),'dash'],['Midpoint',[cm],[0],'dots']])]};},
 [['Urea unfolding',{d:'Urea'}],['Guanidinium unfolding',{d:'Guanidinium chloride'}]]);

E('hydrophobic-effect','Oil, water and temperature','','Transferring a hydrocarbon into water is opposed by entropy at room temperature and by enthalpy when hot. That change of sign, and the heat capacity behind it, is the hydrophobic effect.',
 'a:Surface of the solute (Å²):200:50:800;T:Temperature (°C):25:0:140;c:Heat capacity of transfer (cal per mol per K per Å²):0.45:0.2:0.7;s:Temperature where the entropy vanishes (°C):113:80:140;h:Temperature where the enthalpy vanishes (°C):22:0:60;n:Such groups in the core#:20:1:100',
 p=>{const T=T0(p.T),Ts=T0(p.s),Th=T0(p.h),
 dCp=p.c*p.a/1e3,
 dH=dCp*(T-Th),
 dS=dCp*Math.log(T/Ts),
 dG=dH-T*dS,
 ts=lin(0,140,141),
 hs=ts.map(t=>dCp*(T0(t)-Th)),
 ss=ts.map(t=>T0(t)*dCp*Math.log(T0(t)/Ts)),
 gsv=ts.map((t,i)=>hs[i]-ss[i]),
 best=ts[gsv.indexOf(Math.max(...gsv))],
 total=dG*p.n;
 return {metrics:[['Area of the solute (Å²)',p.a],['Heat capacity of transfer (cal per mol per K)',dCp*1e3],['Enthalpy of transfer (kcal/mol)',dH],['Entropy term at this temperature (kcal/mol)',T*dS],['Free energy of transfer into water (kcal/mol)',dG],['Same for '+p.n+' groups (kcal/mol)',total],['Temperature where transfer is hardest (°C)',best],['Enthalpy at 25 °C (kcal/mol)',dCp*(298.15-Th)],['Reading',Math.abs(dH)<Math.abs(T*dS)?'entropy dominates here, the classical hydrophobic effect':'enthalpy dominates here, as it does at high temperature']],
 note:'At room temperature putting oil in water costs almost nothing in enthalpy and a great deal in entropy, because the water orders around it. Near one hundred and thirteen degrees the entropy term vanishes and the cost is pure enthalpy. The free energy of transfer barely changes over that range, which is why protein stability is so flat in temperature compared with its parts.',
 plots:[plot('Transfer thermodynamics against temperature','Temperature (°C)','Energy (kcal/mol)',[['Enthalpy',ts,hs],['Entropy term',ts,ss],['Free energy',ts,gsv],['This temperature',[p.T],[dG],'dots']]),
  plot('Free energy of transfer','Temperature (°C)','Free energy (kcal/mol)',[['Transfer into water',ts,gsv],['This temperature',[p.T],[dG],'dots']])]};});

E('three-state-unfolding','When there is something in between','','Many proteins pass through a partly folded state on the way out. It shows up as two transitions, as a mismatch between probes, and as an m value smaller than the sequence allows.',
 'a:Stability of the first step (kcal/mol):3:0.5:12;b:Stability of the second step (kcal/mol):6:0.5:12;x:m value of the first step (kcal per mol per mol/L):1.0:0.2:3;y:m value of the second step (kcal per mol per mol/L):1.6:0.2:3;c:Denaturant (mol/L):2:0:8;s:Signal of the intermediate (0 folded, 1 unfolded):0.3:0:1;T:Temperature (°C):25:0:60',
 p=>{const T=T0(p.T),RT=R*T,
 K1=c=>Math.exp(-(p.a-p.x*c)/RT),
 K2=c=>Math.exp(-(p.b-p.y*c)/RT),
 pops=c=>{const k1=K1(c),k2=K2(c),Z=1+k1+k1*k2;return [1/Z,k1/Z,k1*k2/Z];},
 cs=lin(0,8,161),
 N=cs.map(c=>pops(c)[0]),I=cs.map(c=>pops(c)[1]),U=cs.map(c=>pops(c)[2]),
 sig=cs.map((c,i)=>N[i]*0+I[i]*p.s+U[i]*1),
 here=pops(p.c),
 maxI=Math.max(...I),cI=cs[I.indexOf(maxI)],
 c1=p.a/p.x,c2=p.b/p.y,
 appM=(p.x+p.y),
 twoState=(()=>{const lo=cs.find((c,i)=>sig[i]>0.25),hi=cs.find((c,i)=>sig[i]>0.75);return (hi-lo);})();
 return {metrics:[['Folded at this denaturant (%)',100*here[0]],['Intermediate (%)',100*here[1]],['Unfolded (%)',100*here[2]],['Most intermediate at (mol/L)',cI],['Greatest amount of intermediate (%)',100*maxI],['Midpoint of the first step (mol/L)',c1],['Midpoint of the second step (mol/L)',c2],['Sum of the two m values (kcal per mol per mol/L)',appM],['Reading',maxI>0.2?'the intermediate is populated enough to see':'the intermediate never builds up, so the protein looks two-state']],
 note:'An intermediate that never exceeds a few per cent is invisible to equilibrium experiments, however real it is kinetically. When it does build up, the giveaway is that a probe of secondary structure and a probe of the core report different midpoints, because the molten globule has one and not the other.',
 plots:[plot('Populations against denaturant','Denaturant (mol/L)','Fraction',[['Folded',cs,N],['Intermediate',cs,I],['Unfolded',cs,U]],{ymin:0,ymax:1}),
  plot('What a single probe would see','Denaturant (mol/L)','Signal',[['Measured signal',cs,sig],['Unfolded fraction only',cs,U,'dash']],{ymin:0,ymax:1})]};},
 [['A clear intermediate',{a:3,b:6,x:0.8,y:1.8}],['An intermediate that stays hidden',{a:6,b:2,x:1.4,y:1.0}]]);

E('thermal-shift','A ligand raises the melting temperature','','Anything that binds the folded state and not the unfolded one makes the protein harder to melt. The shift is a clean way to find binders, and with care it gives the affinity.',
 'm:Melting temperature with no ligand (°C):50:20:90;h:Enthalpy of unfolding (kcal/mol):100:20:300;k:Dissociation constant at Tm (µmol/L):1:0.001:1000;c:Ligand concentration (µmol/L):100:0.1:10000;n:Sites per molecule#:1:1:4;c2:Heat capacity change (kcal per mol per K):1.5:0:4;p:Protein concentration (µmol/L):5:0.1:200',
 p=>{const Tm=T0(p.m),
 /* Brandts and Lin: the shift from a ligand bound only to the folded state */
 freeOf=(c,K)=>{/* half of the protein is folded at Tm and takes its share: free + sites × free/(free + K) = total */const b=K+p.p*p.n*.5-c;return b>0?2*c*K/(b+Math.sqrt(b*b+4*c*K)):(-b+Math.sqrt(b*b+4*c*K))/2;},free=freeOf(p.c,p.k),
 lnTerm=p.n*Math.log(1+free/p.k),
 /* the temperature where unfolding, with its heat capacity, balances the binding term */
 melt=ln=>{const g=t=>p.h*(1-t/Tm)-p.c2*((Tm-t)+t*Math.log(t/Tm))+R*t*ln;let lo=Tm,hi=473.15;if(g(hi)>0)return hi-Tm;
  for(let i=0;i<60;i++){const m=(lo+hi)/2;if(g(m)>0)lo=m;else hi=m;}return (lo+hi)/2-Tm;},
 shift=melt(lnTerm),
 Tm2=p.m+shift,off=Tm2>199.99,
 cs=[0.1,1,10,100,1000,10000],
 shifts=cs.map(x=>{const f=freeOf(x,p.k);return melt(p.n*Math.log(1+f/p.k));}),
 ks=lin(-3,3,61),kshift=ks.map(lk=>{const K=Math.pow(10,lk);return melt(p.n*Math.log(1+freeOf(p.c,K)/K));}),
 occ=free/(free+p.k),
 dG=-R*Tm*Math.log(1/(p.k*1e-6));
 return {metrics:[['Melting temperature with no ligand (°C)',p.m],['Melting temperature with ligand (°C)',off?'above 200 °C':Tm2],['Shift (°C)',shift],['Free ligand (µmol/L)',free],['Site occupied at Tm (%)',100*occ],['Binding free energy at Tm (kcal/mol)',dG],['Enthalpy of unfolding (kcal/mol)',p.h],['Shift per tenfold in affinity (°C)',kshift[30]-kshift[40]],['Reading',shift>2?'a shift any screen would call a hit':'too small to call, which is what weak binders look like']],
 note:'A millimolar binder shifts a melting temperature by a degree or so and a nanomolar one by ten or more, which is why thermal shift screens find tight binders easily and miss fragments. The relation needs the enthalpy of unfolding, so a shift alone is a rank order, not an affinity.',
 plots:[plot('Shift against ligand','log₁₀ ligand (µmol/L)','Shift (°C)',[['This protein',cs.map(Math.log10),shifts],['This concentration',[Math.log10(p.c)],[shift],'dots']]),
  plot('Shift against affinity','log₁₀ dissociation constant (µmol/L)','Shift (°C)',[['This protein',ks,kshift],['This binder',[Math.log10(p.k)],[shift],'dots']])]};});

E('osmolytes-and-crowding','Sugars, salts and a crowded cell','','Cells defend their proteins with small molecules that are pushed away from the backbone, and with the sheer bulk of everything else in the cytoplasm. Both make the compact state more likely.',
 'g:Stability in buffer (kcal/mol):6:0:15;o:Osmolyte=Trimethylamine oxide|Glycerol|Sucrose|Urea|Proline;c:Osmolyte concentration (mol/L):1:0:4;f:Crowder volume fraction (%):25:0:40;r:Radius of the folded protein (Å):17:8:40;u:Radius of the unfolded chain (Å):34:10:80;R:Radius of the crowder (Å):30:5:100;T:Temperature (°C):37:0:60',
 p=>{const T=T0(p.T),
 mval={'Trimethylamine oxide':1.1,'Glycerol':0.2,'Sucrose':0.5,Urea:-1.1,Proline:0.4}[p.o],
 osm=mval*p.c,
 /* scaled particle theory: free energy of inserting a sphere into a crowded solution */
 ins=(a)=>{const phi=p.f/100,q=a/p.R;if(phi<=0)return 0;
  return R*T*(-Math.log(1-phi)+(3*q+3*q*q+q*q*q)*phi/(1-phi)+(4.5*q*q+3*q*q*q)*Math.pow(phi/(1-phi),2)+3*q*q*q*Math.pow(phi/(1-phi),3));},
 crowd=ins(p.u)-ins(p.r),
 total=p.g+osm+crowd,
 f=fracFolded(total,T),
 fs=lin(0,40,41),cw=fs.map(x=>{const keep=p.f;p.f=x;const v=ins(p.u)-ins(p.r);p.f=keep;return v;}),
 cs=lin(0,4,41),os=cs.map(x=>p.g+mval*x+crowd);
 return {metrics:[['Osmolyte',p.o],['Effect of the osmolyte (kcal/mol)',osm],['Effect of crowding (kcal/mol)',crowd],['Stability in buffer (kcal/mol)',p.g],['Stability in the cell (kcal/mol)',total],['Folded fraction (%)',100*f],['Volume taken by crowders (%)',p.f],['Size ratio of crowder to unfolded chain',p.R/p.u],['Reading',total>p.g+1?'the cell is a more stabilising place than a test tube':total<p.g-1?'these conditions destabilise the protein':'much the same as buffer']],
 note:'Trimethylamine oxide is the standard stabiliser, worth about a kilocalorie per mole per molar, and deep-sea animals carry it in proportion to the urea they also carry. Crowding adds one to two kilocalories per mole for a typical globular protein, which is small but enough to rescue a marginal mutant.',
 plots:[plot('Crowding against volume fraction','Crowder volume fraction (%)','Stabilisation (kcal/mol)',[['Crowding',fs,cw],['This fraction',[p.f],[crowd],'dots']]),
  plot('Stability against osmolyte','Osmolyte (mol/L)','Stability (kcal/mol)',[['This protein',cs,os],['This concentration',[p.c],[total],'dots']])]};},
 [['An osmolyte that protects',{o:'Trimethylamine oxide',c:1}],['A crowded cytoplasm',{o:'Glycerol',c:0,f:35}]]);

E('hydrogen-exchange','Counting the breathing of a fold','','Amide protons swap with the solvent whenever the structure around them opens. Measuring how fast gives the free energy of opening, residue by residue, without ever unfolding the protein.',
 'g:Free energy of opening (kcal/mol):8:1:15;k:Intrinsic exchange rate (per s):10:0.01:1000;c:Closing rate (per s):1e4:1:1e8;p:pH:7.0:2:11;T:Temperature (°C):25:0:60;d:Time of the experiment (h):24:0.01:720',
 p=>{const T=T0(p.T),
 kint=p.k*Math.pow(10,p.p-7)*Math.exp(17*(1/298.15-1/T)*1e3/1.987),
 Kop=Math.exp(-p.g/(R*T)),
 kop=p.c*Kop,
 ex2=Kop*kint,
 ex1=kop,
 kex=kop*kint/(p.c+kint),
 regime=kint>p.c?'EX1':'EX2',
 P=kint/kex,
 half=Math.log(2)/kex/3600,
 left=Math.exp(-kex*p.d*3600),
 gs=lin(1,15,57),hs=gs.map(G=>{const K=Math.exp(-G/(R*T)),k=p.c*K*kint/(p.c+kint);return Math.log10(Math.log(2)/k/3600);}),
 ps=lin(2,11,91),pk=ps.map(x=>{const ki=p.k*Math.pow(10,x-7)*Math.exp(17*(1/298.15-1/T)*1e3/1.987),k=p.c*Kop*ki/(p.c+ki);return Math.log10(Math.log(2)/k/3600);});
 return {metrics:[['Intrinsic exchange rate (per s)',kint],['Equilibrium constant for opening',Kop],['Opening rate (per s)',kop],['Measured exchange rate (per s)',kex],['Protection factor',P],['Free energy from the protection factor (kcal/mol)',R*T*Math.log(P)],['Half-life of a protected proton (h)',half],['Protons still unexchanged after '+p.d+' h (%)',100*left],['Regime',regime]],
 note:'In the EX2 limit, which is where most experiments sit, the protection factor is simply the equilibrium constant for opening, so a factor of ten million is a free energy of about nine and a half kilocalories per mole. Raise the pH and the intrinsic rate rises tenfold per unit until the protein crosses into EX1, where the measurement gives the opening rate instead.',
 plots:[plot('Half-life against the free energy of opening','Free energy of opening (kcal/mol)','log₁₀ half-life (h)',[['This protein',gs,hs],['This proton',[p.g],[Math.log10(half)],'dots']]),
  plot('Half-life against pH','pH','log₁₀ half-life (h)',[['This proton',ps,pk],['This pH',[p.p],[Math.log10(half)],'dots']])]};});

E('oligomer-stability','Dimers unfold at a concentration','','A monomeric protein melts at the same temperature however much you have. A dimer does not: it is held together by its own concentration, and dilution alone will take it apart.',
 'g:Free energy of the whole assembly (kcal/mol):12:5:40;n:Subunits#:2:1:6;c:Protein concentration (µmol/L):10:0.001:1000;T:Temperature (°C):37:0:90;m:Model=All or nothing|Folded monomers that then associate;u:Stability of one monomer (kcal/mol):3:0:12',
 p=>{const T=T0(p.T),RT=R*T,
 C=p.c*1e-6,n=p.n,
 /* nN ⇌ N_n with total monomer concentration C */
 K=Math.exp(p.g/RT),                                  /* association constant, (mol/L)^(1−n) */
 solve=(Ct)=>{let lo=0,hi=Ct;for(let i=0;i<80;i++){const m=(lo+hi)/2,tot=m+n*K*Math.pow(m,n);if(tot>Ct)hi=m;else lo=m;}return (lo+hi)/2;},
 mono=solve(C),
 inOlig=1-mono/C,
 cs=lin(-3,3,61).map(x=>Math.pow(10,x)*1e-6),
 fs=cs.map(x=>1-solve(x)/x),
 c50=(()=>{let lo=1e-16,hi=1e-1;for(let i=0;i<60;i++){const m=Math.sqrt(lo*hi);if(1-solve(m)/m>0.5)hi=m;else lo=m;}return Math.sqrt(lo*hi)*1e6;})(),
 app=p.g/n,
 dGmon=p.m==='Folded monomers that then associate'?p.u:0,
 total=p.g+n*dGmon;
 return {metrics:[['Subunits',n],['Association constant (per mol/L to the power n−1)',K],['Free monomer (µmol/L)',mono*1e6],['Fraction in the assembly (%)',100*inOlig],['Concentration for half assembly (µmol/L)',c50],['Free energy per subunit (kcal/mol)',app],['Stability of one folded monomer (kcal/mol)',dGmon],['Total free energy including the monomers (kcal/mol)',total],['Reading',inOlig>0.9?'fully assembled at this concentration':inOlig>0.1?'partly assembled, so the measurement depends on concentration':'mostly monomeric here']],
 note:'For a dimer the apparent melting temperature rises by a few degrees for every tenfold increase in concentration, and that dependence is the test for whether unfolding and dissociation happen together. Oligomers also unfold more slowly than their size suggests, because every subunit has to let go at once.',
 plots:[plot('Assembly against concentration','log₁₀ concentration (µmol/L)','Fraction in the assembly',[['This protein',cs.map(x=>Math.log10(x*1e6)),fs],['This concentration',[Math.log10(p.c)],[inOlig],'dots']],{ymin:0,ymax:1}),
  plot('Free monomer against total','log₁₀ total (µmol/L)','log₁₀ free monomer (µmol/L)',[['Monomer',cs.map(x=>Math.log10(x*1e6)),cs.map(x=>Math.log10(solve(x)*1e6))]])]};});
})();
