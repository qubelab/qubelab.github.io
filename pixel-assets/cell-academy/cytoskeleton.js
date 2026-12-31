/* Cellular Biophysics Academy — filaments, motors and the forces they make. */
(()=>{'use strict';const {family,plot,lin,rng}=QSeq,{mean,sd,hist}=QSeq.sg,{KB,bell,drag,motorV}=QSeq.cb,PI=Math.PI;
const E=family('cell-cytoskeleton',{title:'Filaments & Motors',tag:'CYTOSKELETON',blurb:'Polymerisation and critical concentrations, dynamic instability, treadmilling, the force a growing filament makes, motor force-velocity curves and stepping, teams of motors, muscle, swimming at low Reynolds number and the forces in a spindle.',model:'Polymerisation uses on and off rate constants measured for actin and tubulin, motors a Michaelis dependence on ATP with a linear force-velocity relation, muscle the Hill equation, and random processes are simulated with fixed seeds.'});

E('filament-polymerisation','Growing a filament from both ends','','A filament grows while subunits arrive faster than they leave. The concentration where those two rates match is the critical concentration, and it is different at the two ends.',
 'c:Free subunits (µmol/L):1:0.01:30;a:On rate at the fast end (µM⁻¹s⁻¹):11.6:0.1:30;b:Off rate at the fast end (1/s):1.4:0.05:10;A:On rate at the slow end (µM⁻¹s⁻¹):1.3:0.05:10;B:Off rate at the slow end (1/s):0.8:0.05:10;d:Rise per subunit (nm):2.7:0.1:10;t:Time (s):60:1:600;n#:Filaments per µm³:100:1:5000',
 p=>{const CcF=p.b/p.a,CcS=p.B/p.A,
 rF=p.a*p.c-p.b,rS=p.A*p.c-p.B,
 vF=rF*p.d/1e3*60,vS=rS*p.d/1e3*60,                  /* µm/min */
 ts=lin(0,p.t,120),Lf=ts.map(t=>Math.max(0,rF*t*p.d/1e3)),Ls=ts.map(t=>Math.max(0,rS*t*p.d/1e3)),
 cs=lin(0,Math.max(5,p.c*1.5),120),
 rfs=cs.map(c=>(p.a*c-p.b)*p.d/1e3*60),rss=cs.map(c=>(p.A*c-p.B)*p.d/1e3*60),
 poly=p.c>CcF,
 Css=(p.b+p.B)/(p.a+p.A),                             /* both ends together: what one end gains the other loses */
 mass=Math.max(0,p.c-Css);
 return {metrics:[['Critical concentration, fast end (µmol/L)',CcF],['Critical concentration, slow end (µmol/L)',CcS],['Net rate at the fast end (subunits/s)',rF],['Net rate at the slow end (subunits/s)',rS],['Growth at the fast end (µm/min)',vF],['Growth at the slow end (µm/min)',vS],['Length after '+p.t+' s (µm)',Lf[Lf.length-1]],['Subunits left free at steady state (µmol/L)',Math.min(p.c,Css)],['Polymer formed (µmol/L)',mass],['Length of each filament at steady state (µm)',602*mass/p.n*p.d/1e3],['Reading',poly?'the filament grows at the fast end':'below the critical concentration: filaments dissolve']],
 note:'Both ends obey the same rule, but with different constants, so the fast end of actin has a critical concentration about five times lower than the slow end. Add subunits above that value and they all go into polymer until the free concentration settles between the two critical values, which is why the free pool is buffered.',
 plots:[plot('Growth rate against concentration','Free subunits (µmol/L)','Growth (µm/min)',[['Fast end',cs,rfs],['Slow end',cs,rss],['No growth',cs,cs.map(()=>0),'dash'],['This concentration',[p.c],[vF],'dots']]),
  plot('Length against time','Time (s)','Length (µm)',[['Fast end',ts,Lf],['Slow end',ts,Ls]])]};});

E('dynamic-instability','Microtubules that grow and collapse','','A microtubule does not settle at a length. It grows steadily, then falls apart at full speed, and the four rate constants decide how long it lives and how far it reaches.',
 'g:Growth rate (µm/min):2:0.2:10;s:Shrink rate (µm/min):25:2:60;c:Catastrophe rate (1/min):0.5:0.01:5;r:Rescue rate (1/min):0.2:0:5;t:Time watched (min):30:1:200;n#:Microtubules:200:10:2000;S#:Random seed:5:1:999',
 p=>{const r=rng(p.S),lens=[],traces=[];
 let hitZero=0;
 for(let k=0;k<p.n;k++){let L=0,grow=true,t=0,zero=false;const tr=[[0,0]];
  while(t<p.t){const rate=grow?p.c:p.r,dt=-Math.log(1-r())/Math.max(rate,1e-9),left=p.t-t,
   step=Math.min(dt,left);
   if(!grow&&L-p.s*step<=0){                          /* it reaches zero before the next event */
    t+=L/p.s;L=0;grow=true;zero=true;if(k<3)tr.push([t,0]);continue;}
   L+=(grow?p.g:-p.s)*step;t+=step;if(k<3)tr.push([t,L]);
   if(dt<=left)grow=!grow;}
  if(zero)hitZero++;
  lens.push(L);if(k<3)traces.push(tr);}
 const mL=mean(lens),sL=sd(lens),
  vNet=(p.g*p.r-p.s*p.c)/(p.c+p.r),
 bounded=p.g*p.r<p.s*p.c,
 Lss=bounded?p.g*p.s/(p.s*p.c-p.g*p.r):Infinity,
 life=1/p.c,
 fracGrow=bounded?p.s/(p.g+p.s):p.r/(p.r+p.c),       /* a tube that shrinks to nothing starts again at once */
 h=hist(lens,0,Math.max(...lens)*1.05+1e-9,30);
 return {metrics:[['Mean length (µm)',mL],['Spread of lengths (µm)',sL],['Predicted mean length (µm)',bounded?Lss:'no limit: it grows for ever'],['Net growth rate (µm/min)',vNet],['Time growing (%)',100*fracGrow],['Mean time before a catastrophe (min)',life],['Distance grown before a catastrophe (µm)',p.g*life],['Microtubules that vanished at least once (%)',100*hitZero/p.n],['Behaviour',bounded?'bounded: the lengths reach a steady distribution':'unbounded: microtubules keep growing on average']],
 note:'The population is bounded when shrinking wins on average, and then the lengths settle into an exponential distribution whose mean follows from the four rates. That is how a cell can hold a dynamic array that still explores the whole cytoplasm within a few minutes.',
 plots:[plot('Three microtubules','Time (min)','Length (µm)',traces.map((tr,i)=>['Microtubule '+(i+1),tr.map(v=>v[0]),tr.map(v=>v[1])])),
  plot('Distribution of lengths','Length (µm)','Count',[['Lengths',h.x,h.n,'bar']])]};});

E('treadmilling','Subunits in at one end, out at the other','','Between the two critical concentrations a filament gains at one end and loses at the other, so it keeps its length while subunits travel through it.',
 'c:Free subunits (µmol/L):0.2:0.01:5;a:On rate at the fast end (µM⁻¹s⁻¹):11.6:0.1:30;b:Off rate at the fast end (1/s):1.4:0.05:10;A:On rate at the slow end (µM⁻¹s⁻¹):1.3:0.05:10;B:Off rate at the slow end (1/s):0.8:0.05:10;d:Rise per subunit (nm):2.7:0.1:10;L:Length of the filament (µm):5:0.2:50',
 p=>{const CcF=p.b/p.a,CcS=p.B/p.A,
 rF=p.a*p.c-p.b,rS=p.A*p.c-p.B,
 net=rF+rS,
 flux=Math.min(rF,-rS),
 speed=flux*p.d/1e3*60,
 Css=(p.b+p.B)/(p.a+p.A),
 through=p.L*1e3/p.d/Math.max(flux,1e-9),
 cs=lin(0,1.5,120),fs=cs.map(c=>Math.min(p.a*c-p.b,-(p.A*c-p.B))),
 nets=cs.map(c=>(p.a*c-p.b)+(p.A*c-p.B)),
 tread=p.c>CcF&&p.c<CcS,back=p.c<CcF&&p.c>CcS;
 return {metrics:[['Critical concentration, fast end (µmol/L)',CcF],['Critical concentration, slow end (µmol/L)',CcS],['Steady-state concentration (µmol/L)',Css],['Gain at the fast end (subunits/s)',rF],['Loss at the slow end (subunits/s)',-rS],['Net change in length (subunits/s)',net],['Treadmilling flux (subunits/s)',Math.max(0,flux)],['Speed a subunit travels (µm/min)',Math.max(0,speed)],['Time for a subunit to pass through (s)',flux>0?through:'nothing passes through'],['Reading',tread?'the filament treadmills: subunits flow from one end to the other':back?'the filament treadmills the other way round':p.c>=CcF?'both ends grow: no treadmilling':'both ends shrink: no treadmilling']],
 note:'Treadmilling needs energy, and in actin it comes from hydrolysis of ATP after the subunit is added, which makes the two ends behave differently. The flux is small, around half a subunit a second, and a lamellipodium advances micrometres a minute only because cofilin, profilin and other proteins speed up the cycle.',
 plots:[plot('Flux against concentration','Free subunits (µmol/L)','Subunits per second',[['Treadmilling flux',cs,fs],['Net growth',cs,nets,'dash'],['Zero',cs,cs.map(()=>0),'dash'],['This concentration',[p.c],[flux],'dots']])]};});

E('polymerisation-force','Pushing with a growing filament','','A filament can push a membrane simply by growing: thermal motion opens a gap, a subunit slips in, and the gap cannot close again. The force follows from the free energy of adding one subunit.',
 'c:Free subunits (µmol/L):5:0.05:50;a:On rate (µM⁻¹s⁻¹):11.6:0.1:30;b:Off rate (1/s):1.4:0.05:10;d:Rise per subunit (nm):2.7:0.1:10;F:Load on the filament (pN):1:0:20;T:Temperature (°C):37:0:45;n#:Filaments pushing:100:1:2000',
 p=>{const T=p.T+273.15,kT=KB*T*1e21,               /* pN·nm */
 grows=p.a*p.c>p.b,                                  /* above the critical concentration */
 stall=grows?kT/p.d*Math.log(p.a*p.c/p.b):0,
 v=F=>(p.a*p.c*Math.exp(-F*p.d/kT)-p.b)*p.d/1e3*60,  /* µm/min */
 vel=v(p.F),
 vmax=v(0),
 Fs=lin(0,Math.max(5,stall*1.2),80),vs=Fs.map(v),
 team=stall*p.n,
 power=p.F*1e-12*vel/60*1e-6*1e18,                  /* aW */
 eff=100*p.F*p.d/(kT*Math.log(p.a*p.c/p.b));
 return {metrics:[['Thermal energy kT (pN·nm)',kT],['Stall force of one filament (pN)',stall],['Growth with no load (µm/min)',vmax],['Growth under '+p.F+' pN (µm/min)',vel],['Slowing by the load (%)',grows?100*(1-vel/vmax):'it shrinks without any load'],['Stall force of '+p.n+' filaments (pN)',team],['Work done per subunit (pN·nm)',p.F*p.d],['Fraction of the available free energy used (%)',!grows?'there is none to use':vel>0?eff:'the load asks for more than there is'],['Reading',!grows?'too few subunits: the filament shrinks and cannot push':vel>0?'the filament still grows against this load':'the load has stalled the filament']],
 note:'The stall force is the free energy of adding a subunit divided by the length it adds, which for actin at a few micromolar is about five to nine piconewtons per filament. A lamellipodium pushes with hundreds of filaments at once, which is more than enough to bend a membrane.',
 plots:[plot('Growth against load','Load (pN)','Growth (µm/min)',[['Brownian ratchet',Fs,vs],['Stalled',Fs,Fs.map(()=>0),'dash'],['This load',[p.F],[vel],'dots']])]};});

E('motor-force-velocity','How a motor slows under load','','A motor steps fastest with nothing to pull and stops at its stall force. Between the two, the curve and the ATP dependence say how the chemistry and the mechanics are coupled.',
 'm:Motor=Kinesin-1|Myosin V|Dynein;F:Load (pN):2:0:10;A:ATP (µmol/L):1000:1:5000;K:Michaelis constant for ATP (µmol/L):50:5:500;v:Unloaded speed (nm/s):800:50:3000;S:Stall force (pN):6:1:15;d:Step size (nm):8:4:40',
 p=>{const lib={'Kinesin-1':[800,6,8],'Myosin V':[400,2.5,36],'Dynein':[700,4,8]},
 [v0,Fs,step]=lib[p.m],
 vmax=p.v===800?v0:p.v,stall=p.S===6?Fs:p.S,d=p.d===8?step:p.d,
 atp=p.A/(p.A+p.K),
 v=F=>vmax*atp*Math.max(0,1-F/stall),
 vel=v(p.F),
 rate=vel/d,
 power=p.F*vel*1e-3,                                  /* pN·nm/s → aW·10³; keep as pN·nm/s */
 fs=lin(0,stall*1.2,80),vs=fs.map(v),
 as=lin(1,5000,80),avs=as.map(A=>vmax*A/(A+p.K)*Math.max(0,1-p.F/stall)),
 work=p.F*d;
 return {metrics:[['Motor',p.m],['Unloaded speed (nm/s)',vmax],['Stall force (pN)',stall],['Step size (nm)',d],['Saturation by ATP',atp],['Speed under this load (nm/s)',vel],['Steps per second',rate],['Work per step (pN·nm)',work],['Share of the ATP energy used (%)',p.F>=stall?'it does not step':work<83?100*work/83:'more than the ATP holds'],['Power output (pN·nm/s)',power*1e3],['Reading',p.F<stall&&work>=83?'no real motor: each step costs more than the ATP holds':p.F<stall?'the motor still moves forwards':'the motor is stalled or walking backwards']],
 note:'Kinesin stalls near six piconewtons and takes eight-nanometre steps, so one step against half the stall force does about twenty-five piconewton-nanometres of work, a quarter of what a molecule of ATP provides. The speed saturates with ATP like an enzyme, with a Michaelis constant near fifty micromolar, well below the millimolar concentration in a cell.',
 plots:[plot('Speed against load','Load (pN)','Speed (nm/s)',[['Force-velocity',fs,vs],['This load',[p.F],[vel],'dots']]),
  plot('Speed against ATP','ATP (µmol/L)','Speed (nm/s)',[['Michaelis curve',as,avs]])]};});

E('motor-stepping','Watching the steps one at a time','','A single motor moves in jumps of a fixed size at random times. The scatter of its position tells you how many hidden steps there are in each cycle.',
 'd:Step size (nm):8:4:40;k:Stepping rate (1/s):100:1:500;n#:Steps in the run:120:10:2000;h#:Hidden steps per cycle:2:1:6;b:Chance of a back step (%):1:0:30;e:Noise in the position (nm):1:0:10;S#:Random seed:9:1:999',
 p=>{const r=rng(p.S),xs=[0],ts=[0];let x=0,t=0;
 const dwell=[];
 for(let k=0;k<p.n;k++){let w=0;for(let j=0;j<p.h;j++)w+=-Math.log(1-r())/(p.k*p.h);
  t+=w;dwell.push(w*1e3);
  x+=r()<p.b/100?-p.d:p.d;ts.push(t);xs.push(x+p.e*r.normal());}
 const hd=hist(dwell,0,Math.max(...dwell)*1.05+1e-9,30),
 total=x,
 vel=total/t,
 mD=mean(dwell),sD=sd(dwell),
 rand=Math.pow(sD/mD,2),
 nFromRand=1/rand,
 run=p.n*p.d/1e3,
 back=100*p.b/100;
 return {metrics:[['Steps taken',p.n],['Distance travelled (nm)',total],['Time taken (s)',t],['Speed (nm/s)',vel],['Mean dwell time (ms)',mD],['Spread of dwell times (ms)',sD],['Randomness parameter',rand],['Hidden steps from the randomness',nFromRand],['Hidden steps put in',p.h],['Distance if no step went back (µm)',run],['Step size over noise',p.e?p.d/p.e:'no noise at all']],
 note:'The randomness parameter, the variance of the dwell time over its mean squared, is one for a single rate-limiting step and falls as one over the number of hidden steps. Measuring it is how the number of chemical transitions in a motor cycle was counted without ever seeing them.',
 plots:[plot('Position against time','Time (s)','Position (nm)',[['One motor',ts,xs]]),
  plot('Dwell times','Dwell time (ms)','Count',[['Dwells',hd.x,hd.n,'bar']])]};});

E('many-motors','Several motors on one cargo','','Motors share a load, and a cargo carried by several of them goes further before it falls off. Put motors of both directions on the same cargo and it argues with itself.',
 'n#:Motors of the first kind:3:1:12;m#:Motors of the other direction:0:0:12;F:Load (pN):0:0:30;S:Stall force of one motor (pN):6:1:15;v:Unloaded speed (nm/s):800:50:3000;e:Detachment rate (1/s):1:0.05:10;d:Detachment force (pN):3:0.5:10;r:Reattachment rate (1/s):5:0.1:50',
 p=>{const
 /* net motion from a tug of war, solved for the velocity where the two teams balance */
 solve=()=>{let lo=-p.v,hi=p.v;
  for(let k=0;k<60;k++){const v=(lo+hi)/2,
   f1=p.n*p.S*(1-v/p.v),f2=p.m*p.S*(1+v/p.v),
   net=f1-f2-p.F;
   if(net>0)lo=v;else hi=v;}
  return (lo+hi)/2;},
 vel=p.m?solve():p.v*Math.max(0,1-p.F/(p.n*p.S)),
 perMotor=(p.F+(p.m?p.m*p.S*(1+vel/p.v):0))/Math.max(p.n,1),
 off=p.e*Math.exp(perMotor/p.d),
 /* run length of a team that starts with one motor on the track: the others bind at rate r and let go under
    their share of the load, and u is the distance covered before one more motor is lost */
 runOf=n=>{let u=0;for(let k=n;k>=1;k--){const v=p.m?Math.abs(vel):p.v*Math.max(0,1-p.F/(k*p.S)),
   total=p.F+(p.m?p.m*p.S*(1+vel/p.v):0);
   u=(v+(n-k)*p.r*u)/(k*p.e*Math.exp(Math.min(500,total/k/p.d)));}
  return u/1e3;},
 run=runOf(p.n),
 runs=lin(1,8,8).map(runOf),
 stall=p.n*p.S;
 return {metrics:[['Motors pulling forwards',p.n],['Motors pulling back',p.m],['Load (pN)',p.F],['Force per motor (pN)',perMotor],['Velocity of the cargo (nm/s)',vel],['Team stall force (pN)',stall],['Detachment rate per motor (1/s)',off],['Run length (µm)',run<1e6?run:'more than a metre'],['Run length with one motor (µm)',runs[0]],['Reading',p.m?Math.abs(vel)<50?'the two teams nearly cancel: the cargo jitters':vel>0?'the forward team wins':'the backward team wins':p.F>=stall?'the load has stalled the team':'a one-way cargo']],
 note:'Because detachment is exponential in force, sharing a load between two motors does more than halve the force. A motor that has let go can also bind again while the others hold on, so every extra motor lengthens the run several-fold. A cargo with motors of both polarities moves in a rapid back and forth, and small changes in the number on each side flip its direction.',
 plots:[plot('Run length against the number of motors','Motors','log₁₀ run length (µm)',[['Run length',lin(1,8,8),runs.map(v=>Math.log10(Math.max(v,1e-9)))],['This team',[p.n],[Math.log10(Math.max(run,1e-9))],'dots']])]};});

E('muscle-contraction','Sliding filaments and the Hill curve','','Muscle force comes from the overlap between two sets of filaments, and its speed follows a hyperbola that A. V. Hill fitted in 1938. Power is largest at about a third of the top speed.',
 'L:Sarcomere length (µm):2.2:1.2:4;P:Maximum force (N/cm²):30:5:60;a:Hill constant a / P₀:0.25:0.05:0.6;v:Maximum shortening (lengths/s):5:0.5:15;F:Load (fraction of maximum):0.3:0:1;A:Cross-section (cm²):5:0.1:100;M:Muscle length (cm):10:1:60',
 p=>{const                                              /* Gordon, Huxley and Julian: corners at 1.27, 1.67, 2.0, 2.25 and 3.65 µm */
 overlap=L=>L<=1.27||L>=3.65?0:L<1.67?(L-1.27)/.4*.84:L<2?.84+(L-1.67)/.33*.16:L<=2.25?1:(3.65-L)/1.4,
 f=overlap(p.L),
 P0=p.P*f,
 b=p.a*p.v,
 vel=p.F<1?b*(1-p.F)/(p.F+p.a)*1:0,                   /* lengths per second, Hill */
 force=p.F*P0*p.A,
 power=force*vel*p.M/100,
 Fs=lin(0,1,80),vs=Fs.map(F=>b*(1-F)/(F+p.a)),
 ps=Fs.map((F,i)=>F*P0*p.A*vs[i]*p.M/100),
 best=Math.sqrt(p.a*p.a+p.a)-p.a,                      /* where F·v is largest on the Hill curve */
 top=best*P0*p.A*b*(1-best)/(best+p.a)*p.M/100,
 Ls=lin(1.2,4,80),fs=Ls.map(overlap);
 return {metrics:[['Overlap of the filaments',f],['Force available (N/cm²)',P0],['Force at this load (N)',force],['Shortening speed (lengths/s)',vel],['Shortening speed (cm/s)',vel*p.M],['Power (W)',power],['Load giving the most power',f?best:'no force at this length'],['Highest power (W)',top],['Maximum shortening speed (lengths/s)',p.v],['Reading',f>.95?'the sarcomere is at its best length':f===0?'no overlap: the muscle makes no force':'the sarcomere is off its plateau']],
 note:'The length-tension curve is a direct picture of the filaments: a plateau where every crossbridge can reach, falling off as overlap is lost at long lengths and as the thin filaments collide at short ones. Hill\u2019s hyperbola has its maximum power near a third of the isometric force, which is where muscle is usually worked.',
 plots:[plot('Length and tension','Sarcomere length (µm)','Relative force',[['Overlap',Ls,fs],['This length',[p.L],[f],'dots']]),
  plot('Force and velocity','Load (fraction of maximum)','Speed (lengths/s)',[['Hill curve',Fs,vs],['This load',[p.F],[vel],'dots']]),
  plot('Power','Load (fraction of maximum)','Power (W)',[['Power',Fs,ps]])]};});

E('cilia-and-swimming','Swimming where inertia means nothing','','A bacterium lives in a world of syrup. Stop pushing and it stops within a fraction of a nanometre, so it can only move by waving something in a way that is not the same backwards.',
 'r:Radius of the swimmer (µm):1:0.1:1000;v:Swimming speed (µm/s):25:0.5:10000;e:Viscosity (mPa·s):1:0.5:1000;f:Beat or rotation frequency (Hz):100:1:1000;L:Length of the flagellum (µm):7:0.5:100;d:Density (kg/m³):1050:900:1200',
 p=>{const eta=p.e*1e-3,
 Re=p.d*p.v*1e-6*p.r*1e-6/eta,
 F=6*PI*eta*p.r*1e-6*p.v*1e-6*1e12*(1+.15*Math.pow(2*Re,.687)),   /* pN, Stokes drag with the Schiller and Naumann correction */
 Ff=2*PI*eta*p.L*1e-6*p.v*1e-6*1e12/(Math.log(p.L/.01)-.5),   /* pN, a thin rod of radius 10 nm pulled along its axis */
 power=(F+Ff)*1e-12*p.v*1e-6*1e18,                         /* aW */
 coast=p.d*Math.pow(p.r*1e-6,2)*2/(9*eta),            /* s */
 dist=p.v*1e-6*coast*1e9,                             /* nm */
 perBeat=p.v/p.f,                                     /* µm per beat */
 atp=power*1e-18/(50e3/6.02214076e23)*1,              /* ATP per second */
 res=lin(.1,Math.max(50,p.r),80),Res=res.map(r=>p.d*p.v*1e-6*r*1e-6/eta);
 return {metrics:[['Reynolds number',Re],['Drag force (pN)',F],['Drag along the flagellum (pN)',Ff],['Power to swim (aW)',power],['Time to coast to a stop (s)',coast],['Distance coasted (nm)',dist],['Distance per beat (µm)',perBeat],['ATP per second if this is all the cost',atp],['Speed in body lengths per second',p.v/(2*p.r)],['Reading',Re<1?'inertia is irrelevant: a reciprocal stroke gets nowhere':'inertia begins to matter, as it does for a fish']],
 note:'At a Reynolds number of a hundred-thousandth, a bacterium that stops swimming coasts less than an atom\u2019s width. Purcell\u2019s scallop theorem follows: a stroke that looks the same run backwards produces no net motion, which is why flagella rotate or beat with a travelling wave.',
 plots:[plot('Reynolds number against size','Radius (µm)','Reynolds number',[['Reynolds number',res,Res],['This swimmer',[p.r],[Re],'dots']])]};});

E('spindle-forces','Pulling a chromosome','','Chromosomes move slowly and the cytoplasm is viscous but not that viscous, so the force needed to drag one is tiny compared with the force a kinetochore can make.',
 'L:Length of the chromosome (µm):2:0.2:20;v:Speed of movement (µm/min):2:0.1:20;e:Viscosity of the cytoplasm (mPa·s):50:1:5000;n#:Microtubules at the kinetochore:20:1:60;F:Force per microtubule (pN):4:0.5:20;d:Distance to travel (µm):10:1:50;s:Spindle stiffness (pN/µm):100:1:2000',
 p=>{const eta=p.e*1e-3,
 drag6=6*PI*eta*(p.L/2*1e-6)*(p.v*1e-6/60)*1e12,      /* pN, sphere of that radius */
 avail=p.n*p.F,
 margin=avail/drag6,
 time=p.d/p.v,
 work=avail*1e-12*p.d*1e-6*1e18,                      /* aJ */
 inkT=work*1e-18/(1.380649e-23*310),
 stretch=avail/p.s,
 vs=lin(.1,20,80),ds=vs.map(v=>6*PI*eta*(p.L/2*1e-6)*(v*1e-6/60)*1e12);
 return {metrics:[['Drag on the chromosome (pN)',drag6],['Force available at the kinetochore (pN)',avail],['Force available over drag (times)',margin],['Time to travel '+p.d+' µm (min)',time],['Most work it could do (aJ)',work],['That work in units of kT',inkT],['Stretch of the spindle (µm)',stretch],['Microtubules needed to move it',Math.ceil(drag6/p.F)],['Reading',margin>100?'the force is enormously more than the drag, so something else sets the speed':'drag matters at this speed and viscosity']],
 note:'A chromosome moving a micrometre a minute needs only a fraction of a piconewton to overcome drag, while a kinetochore with twenty microtubules can make tens of piconewtons. The speed is therefore set by the chemistry of depolymerisation, not by viscosity, and the spare force is what holds the chromosomes under tension until every one is attached.',
 plots:[plot('Drag against speed','Speed (µm/min)','Drag (pN)',[['Drag',vs,ds],['Force available',vs,vs.map(()=>avail),'dash'],['This speed',[p.v],[drag6],'dots']])]};});
})();
