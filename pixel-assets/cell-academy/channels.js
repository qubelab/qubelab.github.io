/* Cellular Biophysics Academy — ion channels, one molecule at a time. */
(()=>{'use strict';const {family,plot,lin,rng}=QSeq,{mean,sd,hist}=QSeq.sg,{VT,nernst,ghkV,KB,FAR,RGAS}=QSeq.cb,PI=Math.PI;
const E=family('cell-channels',{title:'Ion Channels',tag:'CHANNELS',blurb:'Single-channel currents and their statistics, noise analysis, dwell times, voltage and ligand gating, selectivity and reversal potentials, rectification, blockers and the limits of a patch-clamp recording.',model:'Channels are simulated as Markov switches with fixed seeds, currents follow Ohm\u2019s law or the constant-field equation, gating curves the Boltzmann distribution, and patch noise the Johnson and shot formulas.'});

E('single-channel-currents','One channel, one current step','','A patch clamp sees a single protein open and shut. The size of the step gives the conductance, and how long it stays open gives the kinetics.',
 'g:Single-channel conductance (pS):20:1:300;V:Membrane potential (mV):0:-150:80;E:Reversal potential (mV):-89:-100:70;P:Open probability:0.3:0.01:1;t:Record length (ms):200:20:2000;f:Bandwidth (kHz):5:0.5:50;n:Noise in the record (pA RMS):0.15:0:1;s#:Random seed:3:1:999',
 p=>{const r=rng(p.s),dt=1/(p.f*1e3)*1e3,              /* ms per sample */
 N=Math.min(20000,Math.round(p.t/dt)),
 i=p.g*1e-12*(p.V-p.E)*1e-3*1e12,                      /* pA */
 kOpen=p.P/2,kShut=(1-p.P)/2,                          /* per ms, mean open time 2 ms when fully open */
 ts=[],cur=[],st=[];let open=r()<p.P;
 for(let k=0;k<N;k++){const t=k*dt;
  if(r()<(open?kShut:kOpen)*dt)open=!open;
  ts.push(t);st.push(open?1:0);cur.push((open?i:0)+p.n*r.normal());}
 const openFrac=mean(st),Imean=mean(cur),
 /* amplitude histogram */
 h=hist(cur,Math.min(...cur),Math.max(...cur),40),
 noise=sd(cur.filter((v,k)=>!st[k])),
 res=Math.abs(i)/(p.n||1e-9),
 vs=lin(-150,80,80),iv=vs.map(V=>p.g*(V-p.E)*1e-3);
 return {metrics:[['Single-channel current (pA)',i],['Driving force (mV)',p.V-p.E],['Open probability asked for',p.P],['Open probability measured',openFrac],['Mean current (pA)',Imean],['Expected mean current (pA)',i*p.P],['Noise in the shut state (pA RMS)',noise],['Step over noise',p.n?res:'no noise at all'],['Samples',N],['Can the step be seen?',res>3?'yes, the openings are clear':'no, the step is lost in the noise']],
 note:'The single-channel current is the conductance times the driving force, so it vanishes at the reversal potential and changes sign across it. The mean current of a patch is that step times the open probability, which is the bridge from one molecule to the whole cell.',
 plots:[plot('A piece of the record','Time (ms)','Current (pA)',[['Current',ts.slice(0,Math.min(ts.length,4000)),cur.slice(0,4000)],['Channel open',ts.slice(0,Math.min(ts.length,4000)),st.slice(0,4000).map(v=>v*i),'dash']]),
  plot('Amplitude histogram','Current (pA)','Counts',[['Samples',h.x,h.n,'bar']]),
  plot('Current against voltage','Membrane potential (mV)','Single-channel current (pA)',[['One channel',vs,iv],['This point',[p.V],[i],'dots']])]};});

E('channel-noise-analysis','Counting channels from the noise','','A current carried by a few large channels is noisy; the same current carried by many small ones is smooth. The parabola of variance against mean gives both numbers without ever seeing one channel.',
 'N#:Channels in the patch:500:10:20000;g:Single-channel conductance (pS):20:1:200;d:Driving force (mV):100:10:200;n#:Sweeps averaged:50:5:400;b:Background noise (pA RMS):0.5:0:5;s#:Random seed:7:1:999',
 p=>{const r=rng(p.s),i=p.g*p.d*1e-3,                  /* pA */
 Ps=lin(.01,1,40),
 pts=Ps.map(P=>{const I=p.N*i*P,v=i*I-I*I/p.N;
  const noise=Math.sqrt(Math.max(0,v)+p.b*p.b)/Math.sqrt(p.n);
  return [I+noise*r.normal(),Math.max(0,v*(1+2*r.normal()/Math.sqrt(p.n))+p.b*p.b)];}),
 Imax=p.N*i,
 /* fit the parabola variance = i·I − I²/N */
 X1=pts.map(v=>v[0]),X2=pts.map(v=>v[0]*v[0]),Y=pts.map(v=>v[1]-p.b*p.b),
 S11=X1.reduce((a,v)=>a+v*v,0),S12=X1.reduce((a,v,k)=>a+v*X2[k],0),S22=X2.reduce((a,v)=>a+v*v,0),
 T1=X1.reduce((a,v,k)=>a+v*Y[k],0),T2=X2.reduce((a,v,k)=>a+v*Y[k],0),
 det=S11*S22-S12*S12,a1=(T1*S22-T2*S12)/det,a2=(S11*T2-S12*T1)/det,
 iFit=a1,NFit=a2?-1/a2:NaN,
 gFit=iFit/p.d*1e3;
 return {metrics:[['Single-channel current (pA)',i],['Channels put in',p.N],['Largest mean current (pA)',Imax],['Variance at half activation (pA²)',i*Imax*.5-Math.pow(Imax*.5,2)/p.N],['Single-channel current from the fit (pA)',iFit],['Conductance from the fit (pS)',gFit],['Channels from the fit',NFit>0?NFit:'the parabola does not close'],['Error in the channel count (%)',NFit>0?100*(NFit/p.N-1):'no count to compare'],['Background noise (pA RMS)',p.b],['Verdict',Math.abs(NFit/p.N-1)<.3?'the fit recovers both numbers':'too noisy: average more sweeps']],
 note:'Variance against mean is a parabola whose initial slope is the single-channel current and whose curvature gives the number of channels. It works because the channels are independent, so the variance of a binomial sum is N i² P(1 − P).',
 plots:[plot('Variance against mean current','Mean current (pA)','Variance (pA²)',[['Measured',X1,pts.map(v=>v[1]),'dots'],['Fitted parabola',X1,X1.map(I=>iFit*I-I*I/NFit+p.b*p.b)]])]};});

E('dwell-times','How long a channel stays open','','Open and shut times are exponential because a channel has no memory. Their means are the inverse of the rate constants, and a second exponential means a second closed state.',
 'o:Mean open time (ms):2:0.2:50;c:Mean shut time (ms):8:0.2:200;n#:Openings recorded:800:200:20000;d:Second shut state (fraction):0:0:0.9;D:Its mean time (ms):80:5:500;m:Missed events shorter than (ms):0.05:0:0.5;s#:Random seed:11:1:999',
 p=>{const r=rng(p.s),ops=[],shs=[];
 /* an event too short to be seen joins its two neighbours into one long event */
 let now=null,len=0;const ev=(open,t)=>{if(now===null){if(t>p.m){now=open;len=t;}return;}if(open===now||t<=p.m){len+=t;return;}(now?ops:shs).push(len);now=open;len=t;};
 for(let k=0;k<p.n;k++){ev(true,-p.o*Math.log(1-r()));
  const slow=r()<p.d,u=-(slow?p.D:p.c)*Math.log(1-r());ev(false,u);}
 if(now!==null)(now?ops:shs).push(len);if(ops.length<2||shs.length<2)throw Error('Nearly all events are shorter than the recording can show. Lower the limit for missed events.');
 const mo=mean(ops),mc=mean(shs),
 Po=mo/(mo+mc),
 kClose=1/mo,kOpen=1/mc,
 lo=ops.map(Math.log10),ls=shs.map(Math.log10),
 ho=hist(lo,Math.min(...lo),Math.max(...lo),30),hc=hist(ls,Math.min(...ls),Math.max(...ls),30),
 /* how much the missed events bias the mean */
 bias=100*(mo/p.o-1),
 ts=lin(0,Math.max(5*p.o,1),100),surv=ts.map(t=>100*Math.exp(-t/p.o));
 return {metrics:[['Mean open time asked for (ms)',p.o],['Mean open time measured (ms)',mo],['Bias from missed events (%)',bias],['Mean shut time measured (ms)',mc],['Open probability',Po],['Closing rate (1/s)',kClose*1e3],['Opening rate (1/s)',kOpen*1e3],['Openings kept',ops.length],['Second shut state (fraction)',p.d],['Shape of the shut-time histogram',p.d>.05?'two components: there is a second shut state':'one exponential: a single shut state']],
 note:'A memoryless channel gives exponential dwell times, so one histogram component means one state. An event shorter than the filter can resolve is missed, and the two events around it look like one. This lengthens the apparent mean times and is the main systematic error in single-channel work.',
 plots:[plot('Open times','log₁₀ open time (ms)','Counts',[['Measured',ho.x,ho.n,'bar']]),
  plot('Shut times','log₁₀ shut time (ms)','Counts',[['Measured',hc.x,hc.n,'bar']]),
  plot('Survival of the open state','Time (ms)','Still open (%)',[['Exponential',ts,surv]])]};});

E('voltage-gating','A sensor that feels the field','','Voltage-gated channels carry charged residues that move when the field changes. How many charges move sets how steeply the channel switches on.',
 'h:Half-activation voltage (mV):-25:-80:40;z:Gating charges that move:4:0.5:14;T:Temperature (°C):22:0:40;V:Membrane potential (mV):-20:-120:60;g:Maximum conductance (nS):50:1:500;E:Reversal potential (mV):60:-100:100',
 p=>{const T=p.T+273.15,vt=VT(T),
 Po=V=>1/(1+Math.exp(-p.z*(V-p.h)/vt)),
 vs=lin(-120,60,120),
 slope=vt/p.z,                                   /* mV for an e-fold change */
 tenfold=slope*Math.log(10),
 po=Po(p.V),
 I=p.g*po*(p.V-p.E)*1e-3*1e3,                    /* pA with nS and mV */
 iv=vs.map(V=>p.g*Po(V)*(V-p.E)),
 Qmax=p.z*1.602176634e-19,
 dPo=p.z/vt*.25;
 return {metrics:[['Open probability at this voltage',po],['Half-activation voltage (mV)',p.h],['Gating charges',p.z],['Voltage for an e-fold change (mV)',slope],['Voltage for a ten-fold change (mV)',tenfold],['Steepest slope (per mV)',dPo],['Conductance now (nS)',p.g*po],['Current now (pA)',I],['Charge moved per channel (10⁻¹⁹ C)',Qmax*1e19],['Reading',p.z>3?'a steep sensor: a few millivolts change everything':'a shallow sensor: activation is gradual']],
 note:'The Boltzmann curve of open probability against voltage has a steepness set by the gating charge: four charges give an e-fold change about every six millivolts at room temperature. The current curve is that probability times the driving force, which is why it turns over near the reversal potential.',
 plots:[plot('Activation curve','Membrane potential (mV)','Open probability',[['Boltzmann',vs,vs.map(Po)],['This voltage',[p.V],[po],'dots']]),
  plot('Current against voltage','Membrane potential (mV)','Current (pA)',[['Whole-cell current',vs,iv],['Zero',vs,vs.map(()=>0),'dash']])]};});

E('selectivity','Telling one ion from another','','A channel is called a potassium channel because it passes potassium a hundred times better than sodium. The reversal potential is how that ratio is measured.',
 'r:Permeability of sodium relative to potassium:0.01:0.0001:1;K:Potassium outside (mmol/L):5:1:150;k:Potassium inside (mmol/L):140:5:200;N:Sodium outside (mmol/L):145:10:200;n:Sodium inside (mmol/L):12:1:150;T:Temperature (°C):37:0:45;c:Channel=Potassium channel|Sodium channel|Non-selective cation|Chloride channel',
 p=>{const T=p.T+273.15,vt=VT(T),
 ratios={'Potassium channel':p.r,'Sodium channel':1/Math.max(p.r,1e-6),'Non-selective cation':1,'Chloride channel':0},
 a=ratios[p.c],
 Erev=p.c==='Chloride channel'?nernst(-1,110,10,T):vt*Math.log((p.K+a*p.N)/(p.k+a*p.n)),
 EK=nernst(1,p.K,p.k,T),ENa=nernst(1,p.N,p.n,T),
 /* what a measured reversal potential implies */
 implied=(p.K-Math.exp(Erev/vt)*p.k)/(Math.exp(Erev/vt)*p.n-p.N),
 rs=lin(-4,4,120).map(x=>Math.pow(10,x)),
 es=rs.map(a=>vt*Math.log((p.K+a*p.N)/(p.k+a*p.n))),
 shift=vt*Math.log((p.K+.1*p.N)/(p.k+.1*p.n))-EK;
 return {metrics:[['Channel',p.c],['Permeability ratio used',p.c==='Chloride channel'?'neither cation passes':a],['Reversal potential (mV)',Erev],['Potassium equilibrium potential (mV)',EK],['Sodium equilibrium potential (mV)',ENa],['Distance from the potassium potential (mV)',Erev-EK],['Permeability ratio recovered from the reversal potential',p.c==='Chloride channel'?'no cation goes through':implied],['Shift if the ratio were 0.1 (mV)',shift],['Selectivity',p.c==='Chloride channel'?'passes chloride and no cations':Math.abs(Erev-EK)<10?'strongly selective for potassium':Math.abs(Erev-ENa)<10?'strongly selective for sodium':'poorly selective']],
 note:'With two permeant ions the reversal potential sits between their equilibrium potentials, weighted by permeability, so measuring it in a bi-ionic solution gives the ratio directly. A selectivity of a hundred to one leaves the reversal potential within a few millivolts of the ideal electrode.',
 plots:[plot('Reversal potential against selectivity','log₁₀ permeability of sodium relative to potassium','Reversal potential (mV)',[['Goldman',rs.map(Math.log10),es],['Potassium potential',rs.map(Math.log10),rs.map(()=>EK),'dash'],...(a?[['This channel',[Math.log10(a)],[Erev],'dots']]:[])])]};});

E('rectification','Channels that prefer one direction','','An inward rectifier passes current in but not out, because a magnesium ion or a polyamine plugs it from the inside when the cell depolarises. The block is relieved by voltage, not by chemistry.',
 'g:Conductance without block (nS):20:1:200;E:Reversal potential (mV):-89:-100:0;M:Blocker inside (µmol/L):100:0.1:5000;K:Half-blocking concentration at 0 mV (µmol/L):1:0.01:1000;d:Fraction of the field the blocker feels:0.8:0.05:1;z#:Charge on the blocker:2:1:4;T:Temperature (°C):37:0:45;m:Also show=Constant field|Ohmic',
 p=>{const T=p.T+273.15,vt=VT(T),
 Kd=V=>p.K*Math.exp(-p.z*p.d*V/vt),              /* Woodhull: block grows with depolarisation */
 frac=V=>1/(1+p.M/Kd(V)),
 vs=lin(-150,60,120),
 I=vs.map(V=>p.g*frac(V)*(V-p.E)),
 Iun=vs.map(V=>p.g*(V-p.E)),
 cOut=140*Math.exp(p.E/vt),                      /* outside concentration that gives this reversal potential */
 ghk=V=>{const u=V/vt;return Math.abs(u)<1e-6?140-cOut:u*(140-cOut*Math.exp(-u))/(1-Math.exp(-u));},
 sc=p.g*(-50)/ghk(p.E-50),
 Ighk=vs.map(V=>sc*ghk(V)),
 iIn=p.g*frac(p.E-50)*(-50),iOut=p.g*frac(p.E+50)*(50),
 half=vt/(p.z*p.d)*Math.log(p.K/p.M);
 return {metrics:[['Conductance without block (nS)',p.g],['Blocked fraction at −120 mV (%)',100*(1-frac(-120))],['Blocked fraction at 0 mV (%)',100*(1-frac(0))],['Blocked fraction at +40 mV (%)',100*(1-frac(40))],['Voltage of half block (mV)',Math.abs(half)<300?half:'outside the range a membrane can hold'],['Inward current 50 mV below the reversal (pA)',iIn],['Outward current 50 mV above it (pA)',iOut],['Outward current with constant field and no block (pA)',Ighk[vs.findIndex(V=>V>=p.E+50)]],['Rectification ratio',Math.abs(iIn/(iOut||1e-9))],['Effective valence of the block',p.z*p.d],['Reading',Math.abs(iIn/(iOut||1e-9))>5?'a strong inward rectifier':'the channel passes current both ways']],
 note:'The Woodhull model makes the blocker\u2019s dissociation constant depend on voltage through the fraction of the field it crosses, so the effective valence is the charge times that fraction. Inward rectifiers built this way hold the resting potential near the potassium potential and then step aside during an action potential.',
 plots:[plot('Current against voltage','Membrane potential (mV)','Current (pA)',[['With block',vs,I],[p.m==='Ohmic'?'Without block':'Constant field',vs,p.m==='Ohmic'?Iun:Ighk,'dash'],['Zero',vs,vs.map(()=>0),'dash']]),
  plot('Fraction unblocked','Membrane potential (mV)','Fraction open',[['Unblocked',vs,vs.map(frac)]])]};});

E('ligand-gating','Opening a channel with a transmitter','','A transmitter binds, the channel opens, and if the transmitter stays the channel shuts again into a desensitised state. Both steps matter at a synapse.',
 'K:Half-effective concentration (µmol/L):50:0.1:1000;h:Hill coefficient:2:1:5;c:Transmitter (µmol/L):50:0.01:5000;d:Desensitisation rate (1/s):20:0:200;r:Recovery rate (1/s):2:0.1:50;t:Pulse length (ms):100:1:2000;g:Maximum current (pA):500:10:5000',
 p=>{const cs=lin(-2,3.7,100).map(x=>Math.pow(10,x)),
 occ=c=>Math.pow(c,p.h)/(Math.pow(p.K,p.h)+Math.pow(c,p.h)),
 peak=occ(p.c)*p.g,
 ss=p.d?p.r/(p.r+p.d):1,
 ts=lin(0,p.t,200),
 It=ts.map(t=>peak*(ss+(1-ss)*Math.exp(-(p.d+p.r)*t*1e-3))),
 tau=p.d?1e3/(p.d+p.r):Infinity,
 charge=(peak*(ss*p.t+(1-ss)*(p.d?tau*(1-Math.exp(-p.t/tau)):0)))/1e3,  /* pA·ms gives fC, so this is pC */
 slope=p.h*occ(p.K)*(1-occ(p.K))/p.K;
 return {metrics:[['Transmitter (µmol/L)',p.c],['Occupancy',occ(p.c)],['Peak current (pA)',peak],['Steady current / peak',ss],['Time constant of desensitisation (ms)',p.d?tau:'it does not desensitise'],['Current at the end of the pulse (pA)',It[It.length-1]],['Charge carried (pC)',charge],['Half-effective concentration (µmol/L)',p.K],['Hill coefficient',p.h],['Reading',p.d>5?'the response fades while the transmitter is still there':'the response is maintained']],
 note:'Two binding sites give a Hill coefficient near two, which makes the dose-response curve steeper than a simple binding curve and lets a synapse switch sharply. Desensitisation sets the ratio of steady to peak current and limits how fast a synapse can be used twice.',
 plots:[plot('Dose-response','log₁₀ transmitter (µmol/L)','Current (pA)',[['Response',cs.map(Math.log10),cs.map(c=>occ(c)*p.g)],['This concentration',[Math.log10(p.c)],[peak],'dots']]),
  plot('During a long pulse','Time (ms)','Current (pA)',[['Current',ts,It]])]};});

E('channel-block','Blocking a channel','','A blocker can sit outside, inside the pore or in the gate. Where it sits decides whether the block depends on voltage and on how often the channel is used.',
 'K:Half-blocking concentration (µmol/L):1:0.001:1000;c:Blocker (µmol/L):1:0.0001:1000;m:Kind=Open-channel block|Simple block|Use-dependent block;d:Fraction of the field crossed:0.5:0:1;z#:Charge on the blocker:1:0:3;V:Membrane potential (mV):-40:-120:60;f:Stimulus rate (Hz):10:0.1:100;T:Temperature (°C):37:0:45',
 p=>{const T=p.T+273.15,vt=VT(T),
 Kd=p.m==='Simple block'?p.K:p.K*Math.exp(-p.z*p.d*p.V/vt),
 block=1/(1+p.c/Kd),
 vs=lin(-120,60,80),
 bs=vs.map(V=>1/(1+p.c/(p.m==='Simple block'?p.K:p.K*Math.exp(-p.z*p.d*V/vt)))),
 /* use-dependence: the block accumulates with every opening */
 n=20,us=[],acc=[],rec=Math.exp(-2/p.f);                 /* recovery between pulses at 2 per second */
 let u=1;
 for(let k=0;k<n;k++){if(p.m==='Use-dependent block'){u-=(u-block)*.4;u+=(1-u)*(1-rec);}else u=block;
  us.push(k+1);acc.push(u*100);}
 const fin=acc[acc.length-1];
 return {metrics:[['Blocker (µmol/L)',p.c],['Half-blocking concentration at this voltage (µmol/L)',Kd],['Current left (%)',100*block],['Current left at −120 mV (%)',100*bs[0]],['Current left at +60 mV (%)',100*bs[bs.length-1]],['Voltage for an e-fold change in block (mV)',p.m!=='Simple block'&&p.z*p.d?vt/(p.z*p.d):'voltage makes no difference'],['Current left after 20 pulses (%)',fin],['Kind of block',p.m],['Reading',p.m==='Use-dependent block'?'the block builds up with use, as local anaesthetics do':p.m!=='Simple block'&&p.z*p.d>.1?'the block depends on voltage, so the blocker enters the pore':'the block is the same at every voltage']],
 note:'A blocker that enters the pore feels part of the membrane field, so its affinity changes e-fold every few tens of millivolts; one that binds outside does not. Use-dependence, where the block deepens with every opening, means the blocker can only reach its site when the channel is open.',
 plots:[plot('Current left against voltage','Membrane potential (mV)','Current left (%)',[['Blocked channel',vs,bs.map(v=>v*100)],['This voltage',[p.V],[100*block],'dots']]),
  plot('Block during a train','Pulse number','Current left (%)',[['Current',us,acc]])]};});

E('patch-clamp-recording','What a patch clamp can resolve','','The limit of a recording is set by the seal, the resistance of the pipette and the bandwidth you keep. Those three numbers decide whether a single channel is visible at all.',
 'R:Seal resistance (GΩ):10:0.01:100;r:Pipette resistance (MΩ):5:1:50;C:Pipette capacitance (pF):5:0.5:30;B:Bandwidth (kHz):5:0.1:50;T:Temperature (°C):22:0:40;i:Single-channel current (pA):2:0.1:20;c:Cell capacitance (pF):30:1:500',
 p=>{const T=p.T+273.15,kT=1.380649e-23*T,
 B=p.B*1e3,
 iSeal=Math.sqrt(4*kT*B/(p.R*1e9))*1e12,          /* pA RMS */
 iDiel=Math.sqrt(4*kT*PI*p.C*1e-12*B*B*.02)*1e12,
 iTot=Math.hypot(iSeal,iDiel),
 snr=p.i/iTot,
 rise=.34/B*1e6,                                   /* µs */
 tauCell=p.r*1e6*p.c*1e-12*1e6,                    /* µs of series charging */
 err=100*p.r/(p.r+p.R*1e3),
 Bs=lin(.1,50,80),ns=Bs.map(b=>Math.hypot(Math.sqrt(4*kT*b*1e3/(p.R*1e9))*1e12,Math.sqrt(4*kT*PI*p.C*1e-12*Math.pow(b*1e3,2)*.02)*1e12));
 return {metrics:[['Thermal noise of the seal (pA RMS)',iSeal],['Noise from the pipette capacitance (pA RMS)',iDiel],['Total noise (pA RMS)',iTot],['Single-channel current (pA)',p.i],['Signal over noise',snr],['Rise time of the filter (µs)',rise],['Charging time of the cell (µs)',tauCell],['Voltage error from the series resistance (%)',err],['Seal resistance (GΩ)',p.R],['Verdict',snr>3?'single channels are resolved':'the seal or the bandwidth is not good enough']],
 note:'Johnson noise falls as the square root of the seal resistance, which is why a gigaohm seal was the step that made single-channel recording possible, and rises as the square root of the bandwidth, so every recording trades time resolution against noise. The series resistance of the pipette costs voltage whenever the current is large.',
 plots:[plot('Noise against bandwidth','Bandwidth (kHz)','Noise (pA RMS)',[['Total noise',Bs,ns],['Single-channel current',Bs,Bs.map(()=>p.i),'dash'],['This setting',[p.B],[iTot],'dots']])]};});

E('whole-cell-currents','From one channel to the whole cell','','A macroscopic current is the number of channels times the single-channel current times the open probability. Running that sum backwards is how channel densities are estimated.',
 'n:Channels per µm²:50:0.1:400;A:Area of the cell (µm²):1000:10:100000;g:Single-channel conductance (pS):15:1:200;h:Half-activation voltage (mV):-25:-80:40;z:Gating charges:4:0.5:14;E:Reversal potential (mV):60:-100:100;V:Membrane potential (mV):0:-120:60;C:Specific capacitance (µF/cm²):1:0.5:2',
 p=>{const vt=VT(298.15),N=p.n*p.A,
 Po=V=>1/(1+Math.exp(-p.z*(V-p.h)/vt)),
 Gmax=N*p.g*1e-12*1e9,                             /* nS */
 G=Gmax*Po(p.V),
 I=G*(p.V-p.E),                                    /* pA with nS·mV */
 Cm=p.C*1e-6*p.A*1e-8*1e12,                        /* pF */
 dens=Gmax*1e-9/(p.A*1e-8)*1e3,                    /* mS/cm² */
 tau=Cm*1e-12/(Gmax*1e-9)*1e3,                     /* ms if all channels were open */
 vs=lin(-120,60,120),iv=vs.map(V=>Gmax*Po(V)*(V-p.E)/1e3),
 spike=dens>10?'enough for an action potential':'too few channels to regenerate a spike';
 return {metrics:[['Channels on the cell',N],['Maximum conductance (nS)',Gmax],['Conductance at this voltage (nS)',G],['Current (pA)',I],['Current density (pA/µm²)',I/p.A],['Conductance density (mS/cm²)',dens],['Cell capacitance (pF)',Cm],['Shortest time constant with all channels open (ms)',tau],['Open probability here',Po(p.V)],['Reading',spike]],
 note:'A squid axon carries about 120 millisiemens per square centimetre of sodium conductance, which at fifteen picosiemens a channel is about eighty channels per square micrometre. The same arithmetic in reverse turns a whole-cell current into a channel count, and the capacitance gives the area it is spread over.',
 plots:[plot('Whole-cell current against voltage','Membrane potential (mV)','Current (nA)',[['Current',vs,iv],['Zero',vs,vs.map(()=>0),'dash'],['This voltage',[p.V],[I/1e3],'dots']])]};});
})();
