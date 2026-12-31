/* Cellular Biophysics Academy — where the energy comes from and what it costs. */
(()=>{'use strict';const {family,plot,lin,rng}=QSeq,{mean}=QSeq.sg,{FAR,RGAS,VT,nernst}=QSeq.cb,PI=Math.PI;
const E=family('cell-energetics',{title:'Bioenergetics',tag:'ENERGETICS',blurb:'Redox potentials and the respiratory chain, the proton-motive force, the stoichiometry of ATP synthase, respiratory control and proton leak, the real free energy of ATP, the budget of a cell, the light reactions and the reach of oxygen.',model:'Thermodynamics uses the Nernst and mass-action expressions with standard potentials at pH 7, fluxes are steady-state balances between supply and demand, and oxygen diffusion follows the Krogh cylinder.'});

E('redox-potentials','Electrons falling downhill','','Respiration is a staircase of redox couples. The drop in potential between two of them, times the charge moved, is all the free energy there is.',
 'a:Donor=NADH/NAD⁺|Succinate/fumarate|Ubiquinol/ubiquinone|Cytochrome c reduced/oxidised;b:Acceptor=Oxygen/water|Ubiquinone/ubiquinol|Cytochrome c oxidised/reduced;n#:Electrons transferred:2:1:4;r:Ratio of reduced to oxidised for the donor:1:0.001:1000;T:Temperature (°C):37:0:50;p:Protons pumped per two electrons:10:0:12;m:Proton-motive force (mV):200:100:260',
 p=>{const T=p.T+273.15,
 E0={'NADH/NAD⁺':-320,'Succinate/fumarate':30,'Ubiquinol/ubiquinone':45,'Cytochrome c reduced/oxidised':250,'Oxygen/water':820,'Ubiquinone/ubiquinol':45,'Cytochrome c oxidised/reduced':250},
 Ea=E0[p.a]+VT(T)/p.n*Math.log(1/p.r),
 Eb=E0[p.b],
 dE=(Eb-Ea)/1e3,
 dG=-p.n*FAR*dE/1e3,                                  /* kJ/mol */
 perProton=FAR*p.m*1e-3/1e3,
 maxH=dG/-perProton,
 eff=100*p.p*p.n/2*perProton/-dG,
 rs=lin(-3,3,80).map(x=>Math.pow(10,x)),
 es=rs.map(r=>E0[p.a]+VT(T)/p.n*Math.log(1/r));
 return {metrics:[['Standard potential of the donor (mV)',E0[p.a]],['Potential at this ratio (mV)',Ea],['Standard potential of the acceptor (mV)',E0[p.b]],['Potential difference (mV)',Eb-Ea],['Free energy released (kJ/mol)',dG],['Energy of one proton at '+p.m+' mV (kJ/mol)',perProton],['Protons this could pump at best',dG<0?maxH:'none, it needs energy itself'],['Protons actually pumped',p.p*p.n/2],['Efficiency of the pumping (%)',dG>=0?'no energy to pump with':eff<=100?eff:'more than the energy allows'],['Reading',dG<0&&eff>100?'the transfer runs forwards, but cannot pay for so many protons':dG<0?'the transfer runs forwards':'the transfer would have to be driven']],
 note:'A sixty-millivolt change in a redox couple is a tenfold change in the ratio of reduced to oxidised, just as for an ion gradient. The whole chain from NADH to oxygen drops about 1.1 volts and releases around 220 kilojoules per mole of electron pairs, enough to pump ten protons against a two-hundred-millivolt force with something to spare.',
 plots:[plot('Potential against the redox ratio','log₁₀ (reduced / oxidised)','Potential (mV)',[['Donor',rs.map(Math.log10),es],['Acceptor',rs.map(Math.log10),rs.map(()=>Eb),'dash'],['This ratio',[Math.log10(p.r)],[Ea],'dots']])]};});

E('proton-motive-force','Voltage and pH together','','The force that drives ATP synthesis is partly electrical and partly chemical, and a mitochondrion and a chloroplast divide it quite differently.',
 'v:Membrane potential (mV):160:0:250;d:pH difference across the membrane:0.75:-1:3.5;T:Temperature (°C):37:0:50;o:Organelle=Mitochondrion|Chloroplast thylakoid|Bacterium;n:Protons per ATP:2.7:1:5;G:Free energy needed per ATP (kJ/mol):50:30:70',
 p=>{const T=p.T+273.15,
 Z=2.303*RGAS*T/FAR*1e3,                              /* mV per pH unit */
 pmf=p.v+Z*p.d,
 perProton=FAR*pmf*1e-3/1e3,
 avail=p.n*perProton,
 need=p.G,
 margin=avail-need,
 ring={Mitochondrion:8,'Chloroplast thylakoid':14,Bacterium:10}[p.o]/3,   /* protons per ATP from the size of the c ring */
 ds=lin(-1,3.5,80),ps=ds.map(d=>p.v+Z*d),
 minH=need/perProton;
 return {metrics:[['Millivolts per pH unit',Z],['Electrical part (mV)',p.v],['Chemical part (mV)',Z*p.d],['Proton-motive force (mV)',pmf],['Energy per proton (kJ/mol)',perProton],['Energy from '+p.n+' protons (kJ/mol)',avail],['Energy needed per ATP (kJ/mol)',need],['Spare energy (kJ/mol)',margin],['Protons needed at least',pmf>0?minH:'no number is enough'],['Protons per ATP in this organelle',ring],['Force this organelle would need (mV)',need*1e6/(ring*FAR)],['Reading',pmf<=0?'there is no force to drive synthesis':margin>0?'synthesis can run':'the force is too small to make ATP at this cost']],
 note:'A mitochondrion keeps most of its force as voltage, because its matrix pH is only a little alkaline, while a thylakoid builds almost all of it as a pH difference of three units and runs with hardly any voltage. The sum is what matters: about two hundred millivolts, which is why between two and three protons are needed for each molecule of ATP. An organelle with a larger ring spends more protons per ATP and gets by with less force.',
 plots:[plot('Force against the pH difference','pH difference','Proton-motive force (mV)',[['Total force',ds,ps],['Electrical part',ds,ds.map(()=>p.v),'dash'],['This organelle',[p.d],[pmf],'dots']])]};});

E('atp-synthase','A rotary motor that counts','','The number of c subunits in the ring fixes how many protons it takes to turn the motor once, and three molecules of ATP come out per turn. That ratio is not a round number, and it matters.',
 'c#:Subunits in the c ring:8:8:17;m:Proton-motive force (mV):200:100:260;G:Free energy per ATP (kJ/mol):50:30:70;r:Rotation rate (Hz):100:1:700;N:Synthases per mitochondrion:30000:1000:200000;T:Temperature (°C):37:0:50',
 p=>{const T=p.T+273.15,
 perTurn=p.c,
 Hper=p.c/3,
 perProton=FAR*p.m*1e-3/1e3,
 avail=Hper*perProton,
 eff=100*p.G/avail,
 atpRate=eff<100?3*p.r:-3*p.r,
 perMito=atpRate*p.N/6.02214076e23*1e18,              /* amol/s */
 torque=perTurn*FAR*p.m*1e-3/6.02214076e23/(2*PI)*1e21,  /* pN·nm */
 cs=lin(8,17,10),hs=cs.map(c=>c/3),
 effs=cs.map(c=>100*p.G/(c/3*perProton));
 return {metrics:[['Subunits in the c ring',p.c],['Protons per turn',perTurn],['Protons per ATP',Hper],['Energy available per ATP (kJ/mol)',avail],['Energy stored per ATP (kJ/mol)',p.G],['Efficiency (%)',eff<100?eff:'the protons do not pay for it'],['Energy stored per ATP in units of kT',p.G*1e3/(RGAS*T)],['ATP per second per synthase',atpRate],['ATP from one mitochondrion (amol/s)',perMito],['Torque on the rotor (pN·nm)',torque],['Reading',eff<100?'the motor can turn forwards':'at this force the motor would run backwards and hydrolyse ATP']],
 note:'Mammalian mitochondria have eight c subunits and so need 2.7 protons per ATP, chloroplasts have fourteen and need 4.7, and the difference follows the force each organelle can hold. Running the motor backwards is not a thought experiment: when the force collapses, the synthase hydrolyses ATP to defend it.',
 plots:[plot('Protons per ATP against ring size','Subunits in the c ring','Protons per ATP',[['Stoichiometry',cs,hs,'bar']]),
  plot('Efficiency against ring size','Subunits in the c ring','Efficiency (%)',[['Efficiency',cs,effs],['This ring',[p.c],[eff],'dots']])]};});

E('respiratory-control','Respiration follows demand','','Mitochondria do not burn fuel because fuel is there; they burn it because ATP is being used. Take the demand away and respiration falls to the rate of the leak.',
 'd:ATP demand (% of maximum):70:0:100;l:Leak conductance (nmol H⁺ per s per mV):0.25:0:3;m:Maximum pumping (nmol H⁺/s):300:50:2000;n:Protons per ATP:2.7:1:5;o:Protons pumped per oxygen:20:10:24;u:Uncoupler added (times the leak):1:1:20',
 p=>{const leak=p.l*p.u,
 /* steady state: pumping = use by the synthase + leak, with the force setting both */
 solve=dem=>{let lo=0,hi=300;for(let k=0;k<40;k++){const pmf=(lo+hi)/2,
   pump=p.m*(1-Math.pow(pmf/240,6)),
   use=dem/100*p.m*.9*(pmf>100?1:pmf/100),
   out=use+leak*pmf;
   if(pump>out)lo=pmf;else hi=pmf;}
  const pmf=(lo+hi)/2,pump=p.m*(1-Math.pow(pmf/240,6));
  return {pmf,pump,atp:dem/100*p.m*.9*(pmf>100?1:pmf/100)/p.n,leak:leak*pmf,o2:pump/p.o};},
 st3=solve(100),st4=solve(0),now=solve(p.d),
 rcr=st3.o2/Math.max(st4.o2,1e-9),
 wasted=100*now.leak/Math.max(now.pump,1e-9),
 ds=lin(0,100,60),os=ds.map(d=>solve(d).o2),ps=ds.map(d=>solve(d).pmf);
 return {metrics:[['Proton-motive force now (mV)',now.pmf],['Oxygen used now (nmol/s)',now.o2],['ATP made now (nmol/s)',now.atp],['Force with no demand (mV)',st4.pmf],['Oxygen with no demand (nmol/s)',st4.o2],['Oxygen at full demand (nmol/s)',st3.o2],['Respiratory control ratio',p.l?rcr:'no leak, so nothing at rest to compare with'],['Protons wasted as leak (%)',wasted],['Uncoupler (times the leak)',p.u],['Reading',!p.l?'perfectly tight: respiration stops when the demand stops':rcr>3?'well coupled mitochondria':'poorly coupled: most of the fuel is spent on the leak']],
 note:'Adding ADP speeds respiration several-fold and drops the force a little: that ratio of rates is the respiratory control ratio, and it falls towards one as the membrane becomes leaky. An uncoupler removes the force entirely, so respiration runs flat out and makes nothing but heat.',
 plots:[plot('Oxygen use against demand','ATP demand (%)','Oxygen used (nmol/s)',[['Respiration',ds,os],['Now',[p.d],[now.o2],'dots']]),
  plot('Force against demand','ATP demand (%)','Proton-motive force (mV)',[['Force',ds,ps]])]};});

E('mitochondrial-potential','Reading the potential with a dye','','A charged dye collects inside a mitochondrion in proportion to its potential, by a factor of ten for every sixty millivolts. That is how the potential is measured in a living cell.',
 'v:Membrane potential (mV):160:0:220;c:Dye outside (nmol/L):2:0.05:1000;T:Temperature (°C):37:0:50;z#:Charge on the dye:1:1:2;f:Volume of mitochondria (% of the cell):5:0.5:30;q:Quenching above (µmol/L):5:0.1:100;p:Plasma membrane potential (mV):-30:-90:0',
 p=>{const T=p.T+273.15,vt=VT(T),
 intoCell=Math.exp(-p.z*p.p/vt),
 cyto=p.c*intoCell,
 intoMito=Math.exp(p.z*p.v/vt),
 inside=cyto*intoMito,
 slope=vt*Math.log(10)/p.z,
 quench=inside/1e3>p.q,
 vs=lin(0,220,80),cs=vs.map(v=>cyto*Math.exp(p.z*v/vt)/1e3),
 total=p.f/100*inside/1e3,
 dropTo=p.v-slope;
 return {metrics:[['Dye outside (nmol/L)',p.c],['In the cytoplasm (nmol/L)',cyto],['Inside the mitochondria (µmol/L)',inside<1e8?inside/1e3:'more than could ever dissolve'],['Accumulation into the cell (times)',intoCell],['Accumulation into the mitochondria (times)',intoMito],['Millivolts per tenfold accumulation',slope],['Potential giving a tenfold lower signal (mV)',dropTo],['Dye held in mitochondria as a share of the cell (µmol/L)',inside<1e8?total:'more than could ever dissolve'],['Does the dye quench itself?',quench?'yes, the signal no longer follows the concentration':'no, the signal is proportional'],['Reading',p.v>140?'a healthy, well polarised mitochondrion':'the potential is low: the mitochondrion is depolarised']],
 note:'Because the accumulation is exponential in the potential, a dye reports small changes very loudly: thirty millivolts is a threefold change in concentration. The same sensitivity is the trap, since at high loading the dye quenches itself and the signal stops following the potential, which is why calibration matters.',
 plots:[plot('Dye inside against potential','Membrane potential (mV)','Inside the mitochondria (µmol/L)',[['Accumulation',vs,cs],['Quenching starts',vs,vs.map(()=>p.q),'dash'],['This potential',[p.v],[inside/1e3],'dots']])]};});

E('proton-leak-and-heat','Burning fuel to keep warm','','Brown fat has a protein whose only job is to let protons back in. The energy that would have made ATP comes out as heat, and the arithmetic is straightforward.',
 'm:Mass of tissue (g):50:1:500;o:Oxygen used (µmol per g per min):3:0.1:20;u:Uncoupled fraction (%):90:0:100;G:Heat from oxygen (kJ/mol O₂):470:400:500;b:Basal heat production (W):80:20:200;t:Time (min):30:1:240;c:Heat capacity of the body (kJ/K):250:50:400',
 p=>{const rate=p.m*p.o*1e-6/60,                       /* mol O₂ per s */
 heat=rate*p.G*1e3,                                   /* W */
 atpHeat=heat*(p.u/100),
 useful=heat*(1-p.u/100),
 share=100*heat/(p.b+heat),
 dT=heat*p.t*60/(p.c*1e3),
 atp=rate*5*(1-p.u/100)*1e6*60,                       /* µmol ATP per minute, about 5 per O₂ */
 us=lin(0,100,60),hs=us.map(u=>heat),
 perGram=heat/p.m*1e3;
 return {metrics:[['Oxygen used (µmol/s)',rate*1e6],['Heat produced (W)',heat],['Heat per gram (mW/g)',perGram],['Of that, uncoupled (W)',atpHeat],['ATP still made (µmol/min)',atp],['Share of the whole body\u2019s heat (%)',share],['Warming in '+p.t+' min with no loss (K)',dT],['Basal heat production (W)',p.b],['Reading',share>20?'this tissue dominates heat production':'a useful contribution, but the body makes most of its heat elsewhere']],
 note:'Oxygen is the common currency: about 470 kilojoules of heat per mole of oxygen whatever the fuel. Fully uncoupled brown fat turns all of that into heat, which is why a few tens of grams can warm a newborn, and why an uncoupler taken as a drug is so dangerous.',
 plots:[plot('Heat against the uncoupled fraction','Uncoupled fraction (%)','Heat (W)',[['Total heat',us,hs],['Heat not made into ATP',us,us.map(u=>heat*u/100)],['This tissue',[p.u],[heat],'dots']])]};});

E('free-energy-of-atp','What ATP is really worth','','The textbook thirty kilojoules is a standard value nobody ever meets. In a cell the concentrations are far from standard, and the real figure is almost twice as large.',
 'a:ATP (mmol/L):3:0.1:10;d:ADP (µmol/L):30:1:1000;i:Phosphate (mmol/L):2:0.1:20;m:Magnesium (mmol/L):1:0.01:10;T:Temperature (°C):37:0:50;G:Standard free energy at 1 mmol/L magnesium (kJ/mol):-30.5:-40:-20',
 p=>{const T=p.T+273.15,RT=RGAS*T/1e3,
 /* magnesium binds ATP (50 µmol/L) more tightly than ADP (0.7 mmol/L) or phosphate (15 mmol/L), so it moves the standard value; the slider gives that value at 1 mmol/L */
 mg=x=>(1+x/.7)*(1+x/15)/(1+x/.05),
 G0=p.G-RT*Math.log(mg(p.m)/mg(1)),
 Q=(p.d*1e-6*p.i*1e-3)/(p.a*1e-3),
 dG=G0+RT*Math.log(Q),
 ratio=p.a*1e-3/(p.d*1e-6*p.i*1e-3),
 eq=Math.exp(-G0/RT),
 away=eq/Q,
 perAtp=-dG*1e3/6.02214076e23/1.380649e-23/T,
 ds=lin(1,1000,80),gs=ds.map(d=>G0+RT*Math.log((d*1e-6*p.i*1e-3)/(p.a*1e-3))),
 charge=p.a/(p.a+p.d*1e-3);
 return {metrics:[['Mass-action ratio',Q],['Free energy of hydrolysis (kJ/mol)',dG],['Standard free energy (kJ/mol)',p.G],['Standard value at this magnesium (kJ/mol)',G0],['Extra from the concentrations (kJ/mol)',dG-G0],['Equilibrium constant',eq],['How far from equilibrium (times)',away],['Energy in units of kT',perAtp],['Energy charge of the pool',charge],['Reading',dG<-50?'the pool is held far from equilibrium, as in a living cell':'the pool is running down towards equilibrium']],
 note:'Holding ATP at a hundred times the ADP, billions of times further than equilibrium would allow, is what makes hydrolysis worth around fifty-eight kilojoules per mole, some twenty-three times the thermal energy. Magnesium matters too: it holds on to ATP more tightly than to ADP, so a cell without it would get several kilojoules more. That margin is why a single molecule of ATP can drive a motor step of eight nanometres against several piconewtons.',
 plots:[plot('Free energy against ADP','ADP (µmol/L)','Free energy (kJ/mol)',[['Hydrolysis',ds,gs],['Standard value',ds,ds.map(()=>G0),'dash'],['This cell',[p.d],[dG],'dots']])]};});

E('atp-budget','What a cell spends its ATP on','','A person makes and spends about their own weight in ATP every day, and a busy cell many times its weight. Knowing where it goes explains why the sodium pump and protein synthesis are the first things to stop when oxygen runs out.',
 'v:Volume of the cell (µm³):2000:100:50000;a:ATP concentration (mmol/L):3:0.5:10;t:Turnover of the pool (per minute):12:0.1:600;p:Spent on the sodium pump (%):40:0:60;s:Spent on protein synthesis (%):30:0:40;g:Glucose used (amol/s):40:1:2000;o:ATP per glucose:30:2:38',
 p=>{const pool=p.a*1e-3*p.v*1e-15*6.02214076e23,      /* molecules */
 rate=pool*p.t/60,                                    /* per second */
 fromGlucose=p.g*1e-18*6.02214076e23*p.o,
 cover=100*fromGlucose/rate,
 life=pool/rate,
 pump=rate*p.p/100,synth=rate*p.s/100,other=rate*(1-(p.p+p.s)/100),
 perDay=rate*86400/6.02214076e23*507*1e3,             /* mg of ATP made per day */
 mass=p.v*1e-15*1.1*1e3*1e3,                          /* mg of cell */
  ps=[p.p,p.s,100-p.p-p.s];
 return {metrics:[['ATP molecules in the cell',pool],['ATP used per second',rate],['Lifetime of one ATP molecule (s)',life],['ATP made from glucose per second',fromGlucose],['Share of the use that glucose covers (%)',cover],['Used by the sodium pump (per second)',pump],['Used by protein synthesis (per second)',synth],['Everything else (per second)',other],['ATP turned over per day (mg)',perDay],['Mass of the cell (mg)',mass],['ATP per day as a multiple of the cell\u2019s mass',perDay/mass],['Reading',life<60?'the whole pool turns over in under a minute':'a slowly turning pool']],
 note:'The pool is tiny and the flux is enormous: a molecule of ATP survives only a few seconds, so a cell carries no energy reserve worth the name. That is why stopping oxidative phosphorylation stops the sodium pump within a minute or two, and the cell swells.',
 plots:[plot('Where the ATP goes','','Share (%)',[['Sodium pump, protein synthesis, everything else',[1,2,3],ps,'bar']])]};});

E('photosynthesis-light-reactions','Counting photons into sugar','','Two photosystems in series lift an electron from water to NADPH. Counting the photons needed, and what they buy, gives the efficiency of the whole process.',
 'I:Light (µmol photons per m² per s):500:1:2000;A:Leaf area (cm²):50:1:500;a:Absorbed (%):85:10:95;q:Photons per oxygen molecule:8:8:12;p:ATP per NADPH wanted:1.5:1:2;c:Protons per ATP:4.67:3:5;l:Wavelength (nm):680:400:720',
 p=>{const h=6.62607015e-34,cc=2.99792458e8,
 Ephoton=h*cc/(p.l*1e-9)*6.02214076e23/1e3,           /* kJ/mol photons */
 flux=p.I*1e-6*p.A*1e-4*p.a/100,                      /* mol photons/s */
 electrons=flux*2/p.q,                                /* two pairs for each oxygen, mol of electron pairs per second */
 o2=electrons/2,
 nadph=electrons,
 protons=electrons*(4+2),                             /* 4 from the Q cycle and splitting, plus 2 */
 atp=protons/p.c,
 ratio=atp/nadph,
 energyIn=flux*Ephoton,
 stored=electrons*220,                                /* kJ/s stored as NADPH, roughly */
 eff=100*stored/Math.max(energyIn,1e-12),
 Is=lin(1,2000,80),os=Is.map(I=>I*1e-6*p.A*1e-4*p.a/100*2/p.q/2*1e9);
 return {metrics:[['Energy of one mole of photons (kJ)',Ephoton],['Photons absorbed (µmol/s)',flux*1e6],['Electron pairs moved (nmol/s)',electrons*1e9],['Oxygen released (nmol/s)',o2*1e9],['NADPH made (nmol/s)',nadph*1e9],['Protons pumped (nmol/s)',protons*1e9],['ATP made (nmol/s)',atp*1e9],['ATP per NADPH',ratio],['ATP per NADPH wanted',p.p],['Energy kept in NADPH as a share of the light absorbed (%)',eff],['Reading',ratio<p.p?'short of ATP: cyclic flow around photosystem I must make up the difference':'enough ATP for the Calvin cycle']],
 note:'Eight photons move two pairs of electrons from water to NADPH and release one molecule of oxygen, so the quantum requirement is eight to ten in practice. Linear flow alone does not quite make the ATP the Calvin cycle needs, which is why cyclic flow around photosystem I exists.',
 plots:[plot('Oxygen against light','Light (µmol m⁻² s⁻¹)','Oxygen released (nmol/s)',[['Linear flow',Is,os],['This light',[p.I],[o2*1e9],'dots']])]};});

E('oxygen-supply-limit','How far oxygen reaches','','Oxygen arrives by diffusion alone once it leaves a capillary. That sets how far a cell can be from a blood vessel and how large a cell can be before its middle suffocates.',
 'c:Oxygen at the surface (µmol/L):100:5:300;M:Consumption (µmol per L per s):20:0.5:200;D:Diffusion coefficient (µm²/s):2000:500:3000;R:Radius of the cell or tissue (µm):50:1:500;r:Capillary radius (µm):4:1:20;t:Tissue=Sphere|Krogh cylinder',
 p=>{const Rc=Math.sqrt(6*p.D*p.c/p.M),                 /* µm, critical radius of a sphere */
 ball=p.t==='Sphere',
 /* Krogh and Erlang: a cylinder of tissue around a capillary of radius r, no flow across its outer edge */
 drop=(R,x)=>x<=p.r||R<=p.r?0:p.M/(4*p.D)*(2*R*R*Math.log(x/p.r)-x*x+p.r*p.r),
 krogh=(()=>{let lo=p.r,hi=5000;for(let i=0;i<60;i++){const m=(lo+hi)/2;if(drop(m,m)<p.c)lo=m;else hi=m;}return lo;})(),
 use=ball?Rc:krogh,
 dead=p.R>use,
 /* radius of the core of a sphere that is too large, where both the oxygen and its slope vanish */
 core=ball&&dead?(()=>{let lo=0,hi=p.R;for(let i=0;i<60;i++){const m=(lo+hi)/2;if(p.M/(6*p.D)*(p.R*p.R+2*m*m*m/p.R-3*m*m)>p.c)lo=m;else hi=m;}return lo;})():0,
 anoxic=ball?core:dead?p.R-krogh:0,
 lowest=dead?0:ball?p.c-p.M*p.R*p.R/(6*p.D):p.c-drop(p.R,p.R),
 rs=ball?lin(0,p.R,120):lin(Math.min(p.r,p.R),p.R,120),
 profile=rs.map(x=>ball?(x<=core?0:Math.max(0,p.c-p.M/(6*p.D)*(p.R*p.R-x*x+2*core*core*core*(1/p.R-1/x)*(core?1:0)))):Math.max(0,x>=krogh&&dead?0:p.c-drop(Math.min(p.R,krogh),x))),
 Ms=lin(.5,200,80),Rs=Ms.map(M=>Math.sqrt(6*p.D*p.c/M)),
 flux=p.M*1e-6*4/3*PI*Math.pow(p.R*1e-6,3)*1e3;
 return {metrics:[['Oxygen at the surface (µmol/L)',p.c],['Oxygen where it is lowest (µmol/L)',lowest],['Largest sphere still supplied (µm)',Rc],['Largest tissue cylinder around the capillary (µm)',krogh],['Radius used for this geometry (µm)',use],['Thickness without oxygen (µm)',anoxic],['Oxygen used by the whole sphere (fmol/s)',ball?flux*1e15:'this is a cylinder, not a sphere'],['Consumption (µmol L⁻¹ s⁻¹)',p.M],['Reading',dead?'part of it is anoxic: the cell or tissue is too large':'oxygen reaches every part']],
 note:'Diffusion alone supplies a sphere of a couple of hundred micrometres at this consumption rate, and much less in a hard-working tissue, which is why few cells sit more than a hundred micrometres from a capillary and why large cells are thin, flat or stuffed with channels. The limit shrinks as the square root of the consumption rate.',
 plots:[plot('Oxygen through the tissue','Distance from the middle of the sphere or capillary (µm)','Oxygen (µmol/L)',[['Profile',rs,profile]]),
  plot('Largest radius against consumption','Consumption (µmol L⁻¹ s⁻¹)','Largest radius (µm)',[['Limit for a sphere',Ms,Rs],['This consumption',[p.M],[Rc],'dots']])]};});
})();
