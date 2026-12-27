/* Cellular Biophysics Academy — passive cables, action potentials and synapses. */
(()=>{'use strict';const {family,plot,lin,rng}=QSeq,{mean,sd,hist}=QSeq.sg,{VT,nernst,hh,hhRates,rk4}=QSeq.cb,PI=Math.PI;
const E=family('cell-excitability',{title:'Excitability & Signalling',tag:'EXCITABILITY',blurb:'The membrane time and length constants, the Hodgkin and Huxley action potential, threshold and refractoriness, the currents inside a spike, conduction velocity, repetitive firing, synaptic transmission and calcium signals.',model:'The squid axon equations are integrated with a fourth-order method at 6.3 °C, cables are solved in the steady state, release is drawn from a binomial distribution with fixed seeds, and calcium is treated as a buffered single compartment.'});

E('membrane-time-constant','How fast a membrane charges','','A cell is a resistor and a capacitor in parallel, so a step of current gives an exponential change in voltage. That time constant limits how fast anything electrical can happen.',
 'R:Specific membrane resistance (kΩ·cm²):10:0.1:100;C:Specific capacitance (µF/cm²):1:0.5:2;A:Area of the cell (µm²):10000:100:200000;I:Injected current (pA):50:1:1000;t:Time shown (ms):60:5:300;l:Leak added (times):1:1:20',
 p=>{const Rm=p.R*1e3/p.l,                           /* Ω·cm² */
 area=p.A*1e-8,                                      /* cm² */
 Rin=Rm/area,                                        /* Ω */
 Cm=p.C*1e-6*area,                                   /* F */
 tau=Rm*p.C*1e-6*1e3/p.l,                            /* ms */
 dV=p.I*1e-12*Rin*1e3,                               /* mV */
 ts=lin(0,p.t,240),
 Vt=ts.map(t=>dV*(1-Math.exp(-t/tau))),
 Vo=ts.map(t=>dV*Math.exp(-t/tau)),
 f3=1/(2*PI*tau*1e-3),
 Rs=lin(.1,100,80),taus=Rs.map(R=>R*1e3*p.C*1e-6*1e3);
 return {metrics:[['Input resistance (MΩ)',Rin/1e6],['Capacitance of the cell (pF)',Cm*1e12],['Time constant (ms)',tau],['Steady change in voltage (mV)',dV],['Voltage after one time constant (mV)',dV*(1-Math.exp(-1))],['Time to reach 95 % (ms)',3*tau],['Cut-off frequency (Hz)',f3],['Charge needed (pC)',Cm*dV*1e-3*1e12],['Reading',tau>10?'a slow membrane: inputs blur together':'a fast membrane: inputs stay separate']],
 note:'The time constant is the specific resistance times the specific capacitance and does not depend on the size of the cell, while the input resistance does. Opening leak channels shortens the time constant and shrinks the response to the same current, which is how inhibition can work without changing the potential.',
 plots:[plot('Charging and discharging','Time (ms)','Change in potential (mV)',[['Current on',ts,Vt],['Current off',ts,Vo,'dash']]),
  plot('Time constant against membrane resistance','Specific resistance (kΩ·cm²)','Time constant (ms)',[['Time constant',Rs,taus],['This cell',[p.R/p.l],[tau],'dots']])]};});

E('cable-and-length-constant','How far a signal spreads','','A dendrite leaks current through its own membrane as it carries it along, so a potential decays with distance. The length constant says how far, and it grows with the square root of the diameter.',
 'd:Diameter (µm):1:0.1:20;R:Specific membrane resistance (kΩ·cm²):10:0.5:100;i:Internal resistivity (Ω·cm):100:30:400;L:Length of the cable (µm):2000:100:10000;x:Distance from the input (µm):500:0:5000;I:Injected current (pA):100:1:2000',
 p=>{const Rm=p.R*1e3,d=p.d*1e-4,                     /* cm */
 lam=Math.sqrt(d*Rm/(4*p.i))*1e4,                     /* µm */
 rm=Rm/(PI*d),                                        /* Ω·cm along the cable */
 ri=4*p.i/(PI*d*d),                                   /* Ω/cm */
 Rinf=Math.sqrt(rm*ri)/2,                             /* Ω, semi-infinite cable from a point */
 V0=p.I*1e-12*Rinf*1e3,
 V=V0*Math.exp(-p.x/lam),
 xs=lin(0,p.L,200),Vs=xs.map(x=>V0*Math.exp(-x/lam)),
 ds=lin(.1,20,80),ls=ds.map(d=>Math.sqrt(d*1e-4*Rm/(4*p.i))*1e4),
 reach=lam*Math.log(V0/(.05*V0));
 return {metrics:[['Length constant (µm)',lam],['Input resistance of the cable (MΩ)',Rinf/1e6],['Potential at the input (mV)',V0],['Potential at '+p.x+' µm (mV)',V],['Attenuation (times)',V0/V],['Distance where 5 % is left (µm)',reach],['Length of the cable in length constants',p.L/lam],['Doubling the diameter gives (µm)',Math.sqrt(2*d*Rm/(4*p.i))*1e4],['Reading',p.L/lam>3?'the far end hears almost nothing':'the cable is electrically short, so the whole cell follows']],
 note:'The length constant is the square root of the membrane resistance over the internal resistance per unit length, so thick, well insulated processes carry signals furthest. Most dendrites are one to two length constants long, which is why a synapse at the tip is heard at the soma, but weakly.',
 plots:[plot('Decay along the cable','Distance (µm)','Potential (mV)',[['Potential',xs,Vs],['At this point',[p.x],[V],'dots']]),
  plot('Length constant against diameter','Diameter (µm)','Length constant (µm)',[['Length constant',ds,ls],['This cable',[p.d],[lam],'dots']])]};});

E('action-potential','The Hodgkin and Huxley spike','','Four differential equations, fitted to the squid axon in 1952, still reproduce the shape of a nerve impulse and explain every part of it.',
 'I:Stimulus current (µA/cm²):10:0:60;t:Time shown (ms):25:5:60;N:Sodium conductance (mS/cm²):120:0:300;K:Potassium conductance (mS/cm²):36:0:120;L:Leak conductance (mS/cm²):0.3:0.05:3;C:Capacitance (µF/cm²):1:0.5:2;d:Stimulus length (ms):1:0.1:20',
 p=>{const r=hh(t=>t<p.d?p.I:0,p.t,.005,p.N,p.K,p.L,p.C),
 Vrest=-60,
 peak=Math.max(...r.V),ipk=r.V.indexOf(peak),
 after=Math.min(...r.V.slice(ipk)),
 fired=peak>50,
 half=(()=>{let a=-1,b=-1;for(let i=0;i<r.V.length;i++){if(a<0&&r.V[i]>peak/2)a=r.t[i];if(a>=0&&i>ipk&&r.V[i]<peak/2&&b<0)b=r.t[i];}return b>a?b-a:0;})(),
 gNa=r.g.map(v=>v[0]),gK=r.g.map(v=>v[1]),
 rise=(()=>{let m=0;for(let i=1;i<r.V.length;i++)m=Math.max(m,(r.V[i]-r.V[i-1])/(r.t[i]-r.t[i-1]));return m;})();
 return {metrics:[['Did it fire?',fired?'yes':'no'],['Peak above rest (mV)',peak],['Peak in absolute terms (mV)',Vrest+peak],['Time of the peak (ms)',r.t[ipk]],['Width at half height (ms)',half],['Afterhyperpolarisation (mV)',after],['Fastest rate of rise (V/s)',rise],['Largest sodium conductance (mS/cm²)',Math.max(...gNa)],['Largest potassium conductance (mS/cm²)',Math.max(...gK)],['Sodium peak before potassium peak (ms)',r.t[gK.indexOf(Math.max(...gK))]-r.t[gNa.indexOf(Math.max(...gNa))]]],
 note:'Sodium conductance rises first and inactivates, potassium follows and repolarises, and the delay between the two is what makes a spike instead of a steady depolarisation. The overshoot stops short of the sodium equilibrium potential because potassium is already on its way up.',
 plots:[plot('Membrane potential','Time (ms)','Potential above rest (mV)',[['Potential',r.t,r.V]]),
  plot('Conductances','Time (ms)','Conductance (mS/cm²)',[['Sodium',r.t,gNa],['Potassium',r.t,gK]]),
  plot('Gating variables','Time (ms)','Value',[['m',r.t,r.m],['h',r.t,r.h],['n',r.t,r.n]])]};});

E('threshold-and-refractory','Threshold, rheobase and the dead time','','A nerve fires all or nothing, but what counts as enough depends on how long the current lasts. After a spike it needs more, and for a while nothing will do.',
 'd:Stimulus length (ms):1:0.05:20;I:Stimulus current (µA/cm²):10:0:80;g:Gap between two stimuli (ms):10:1:40;S:Second stimulus (µA/cm²):10:0:120;t:Time shown (ms):40:20:80',
 p=>{const fire=(I,dur,t0=1,ms=20,extra=null)=>{const f=t=>(t>t0&&t<t0+dur?I:0)+(extra?extra(t):0);
  const r=hh(f,ms,.005);return {peak:Math.max(...r.V),r};},
 /* threshold by bisection for this duration */
 thr=(dur)=>{let lo=0,hi=200;for(let k=0;k<22;k++){const m=(lo+hi)/2;if(fire(m,dur).peak>50)hi=m;else lo=m;}return hi;},
 th=thr(p.d),
 rheo=thr(15),
 chron=(()=>{let lo=.01,hi=20;for(let k=0;k<18;k++){const m=Math.sqrt(lo*hi);if(thr(m)>2*rheo)lo=m;else hi=m;}return hi;})(),
 ds=[.05,.1,.2,.5,1,2,5,10],ths=ds.map(thr),
 /* two stimuli */
 two=fire(p.I,p.d,1,p.t,t=>(t>1+p.g&&t<1+p.g+p.d?p.S:0)),
 spikes=(()=>{let n=0,up=false;for(const v of two.r.V){if(!up&&v>50){n++;up=true;}if(up&&v<10)up=false;}return n;})(),
 single=fire(p.I,p.d,1,p.t).peak>50;
 return {metrics:[['Threshold for this stimulus (µA/cm²)',th],['Rheobase, the threshold for a long stimulus (µA/cm²)',rheo],['Chronaxie, the duration needing twice the rheobase (ms)',chron],['Does the first stimulus fire?',single?'yes':'no'],['Charge at threshold (nC/cm²)',th*p.d],['Spikes from the pair',spikes],['Gap between the stimuli (ms)',p.g],['Second stimulus (µA/cm²)',p.S],['Reading',spikes>1?'both stimuli fired: the gap is longer than the refractory period':spikes===1?'only one spike: the second fell in the refractory period':'nothing fired']],
 note:'Threshold is where the inward sodium current just beats the outward potassium and leak currents, so it falls as the stimulus gets longer and flattens at the rheobase. The chronaxie, the duration that needs twice the rheobase, is the usual single number for excitability. After a spike sodium inactivation has to be removed before another can start.',
 plots:[plot('Strength and duration','log₁₀ stimulus length (ms)','Threshold current (µA/cm²)',[['Threshold',ds.map(Math.log10),ths],['Rheobase',ds.map(Math.log10),ds.map(()=>rheo),'dash'],['This stimulus',[Math.log10(p.d)],[th],'dots']]),
  plot('Two stimuli','Time (ms)','Potential above rest (mV)',[['Potential',two.r.t,two.r.V]])]};});

E('ionic-currents-in-the-spike','Taking the spike apart under clamp','','Holding the voltage still and watching the current is how the sodium and potassium currents were separated in the first place. Blocking one at a time does the same thing in a modern experiment.',
 'V:Step to (mV above rest):40:-20:120;t:Step length (ms):12:2:40;n:Sodium blocked (%):0:0:100;k:Potassium blocked (%):0:0:100;h:Holding potential (mV above rest):0:-30:20',
 p=>{const ENa=115,EK=-12,dt=.005,N=Math.round(p.t/dt),
 q0=hhRates(p.h),m0=q0.am/(q0.am+q0.bm),h0=q0.ah/(q0.ah+q0.bh),n0=q0.an/(q0.an+q0.bn),
 q=hhRates(p.V),
 ts=[],iNa=[],iK=[],iTot=[];
 let m=m0,h=h0,n=n0;
 for(let i=0;i<N;i++){const t=i*dt;
  m+=dt*(q.am*(1-m)-q.bm*m);h+=dt*(q.ah*(1-h)-q.bh*h);n+=dt*(q.an*(1-n)-q.bn*n);
  const a=120*(1-p.n/100)*m*m*m*h*(p.V-ENa),b=36*(1-p.k/100)*n*n*n*n*(p.V-EK);
  if(i%4===0){ts.push(t);iNa.push(a);iK.push(b);iTot.push(a+b);}}
 const peakNa=Math.min(...iNa),ipk=iNa.indexOf(peakNa),
 ssK=iK[iK.length-1],
 tauInact=1/(q.ah+q.bh),tauAct=1/(q.am+q.bm),tauK=1/(q.an+q.bn),
 vs=lin(-20,120,60),ivNa=vs.map(V=>{const r=hhRates(V);let mm=m0,hh2=h0,best=0;
  for(let i=0;i<Math.round(8/dt);i++){mm+=dt*(r.am*(1-mm)-r.bm*mm);hh2+=dt*(r.ah*(1-hh2)-r.bh*hh2);best=Math.min(best,120*mm*mm*mm*hh2*(V-ENa));}return best;});
 return {metrics:[['Peak sodium current (µA/cm²)',peakNa],['Time of the peak (ms)',ts[ipk]],['Steady potassium current (µA/cm²)',ssK],['Activation time constant of m (ms)',tauAct],['Inactivation time constant of h (ms)',tauInact],['Potassium time constant (ms)',tauK],['Sodium driving force (mV)',p.V-ENa],['Potassium driving force (mV)',p.V-EK],['Current at the end of the step (µA/cm²)',iTot[iTot.length-1]],['Reading',p.n>80?'only the potassium current is left':p.k>80?'only the sodium current is left':'the early inward current is sodium, the late outward one potassium']],
 note:'Under clamp the sodium current appears within a fraction of a millisecond and dies away even though the voltage is held, which is inactivation; the potassium current comes up later and stays. The peak sodium current against voltage crosses zero at the sodium equilibrium potential, which is how that potential is measured.',
 plots:[plot('Currents during the step','Time (ms)','Current (µA/cm²)',[['Sodium',ts,iNa],['Potassium',ts,iK],['Total',ts,iTot,'dash']]),
  plot('Peak sodium current against voltage','Potential above rest (mV)','Peak current (µA/cm²)',[['Peak sodium',vs,ivNa],['Zero',vs,vs.map(()=>0),'dash']])]};});

E('propagation-speed','How fast an impulse travels','','An impulse travels as fast as the cable ahead of it can be charged. Making the fibre thicker helps as a square root; wrapping it in myelin helps far more.',
 'd:Diameter of the axon (µm):500:0.2:1000;R:Specific membrane resistance (kΩ·cm²):1:0.1:100;i:Internal resistivity (Ω·cm):35:20:200;C:Capacitance (µF/cm²):1:0.1:2;m:Fibre=Unmyelinated|Myelinated;n:Internodes per millimetre:10:1:50;T:Temperature (°C):18.5:5:40',
 p=>{const d=p.d*1e-4,Rm=p.R*1e3,
 lam=Math.sqrt(d*Rm/(4*p.i)),
 tau=Rm*p.C*1e-6,
 vUn=3.5*lam/tau*1e-2,                                /* m/s; 3.5 is the numerical factor for the squid equations */
 my=p.d<=25,                                          /* myelin is only found on fibres up to about 25 µm */
 vMy=my?p.d*6:vUn,                                    /* m/s, the six-times rule for myelinated fibres */
 Q10=Math.pow(1.8,(p.T-18.5)/10),
 v=(p.m==='Myelinated'?vMy:vUn)*Q10,
 nodeTime=p.m==='Myelinated'&&my?1/(p.n*1e3)/v*1e3:0,
 ds=lin(.2,1000,120),vs=ds.map(x=>3.5*Math.sqrt(x*1e-4*Rm/(4*p.i))/tau*1e-2*Q10),
 vms=ds.map(x=>x<=25?x*6*Q10:NaN).filter(v=>v===v),
 timeTo=1/v*1e3;
 return {metrics:[['Conduction velocity (m/s)',v],['Length constant (mm)',lam*10],['Membrane time constant (ms)',tau*1e3],['Velocity if unmyelinated (m/s)',vUn*Q10],['Velocity if myelinated (m/s)',my?vMy*Q10:'myelin is not found on fibres this large'],['Gain from myelin at 10 µm (times)',60/(3.5*Math.sqrt(10e-4*Rm/(4*p.i))/tau*1e-2)],['Time to travel one metre (ms)',timeTo],['Time from node to node (µs)',nodeTime?nodeTime*1e3:'no nodes on this fibre'],['Temperature factor',Q10],['Reading',p.m==='Myelinated'&&!my?'too thick to be myelinated: this is the unmyelinated speed':v>20?'fast enough for a reflex over a metre':'slow conduction, as in a thin unmyelinated fibre']],
 note:'For an unmyelinated axon the velocity goes as the square root of the diameter, so the squid needs half a millimetre of axon for twenty metres per second. Myelin makes the velocity proportional to diameter instead, and a twenty micrometre fibre beats the squid axon several times over on about a six-hundredth of the cross-section.',
 plots:[plot('Velocity against diameter','Diameter (µm)','Velocity (m/s)',[['Unmyelinated',ds,vs],['Myelinated (1–25 µm fibres)',ds.filter(x=>x<=25),vms,'dash'],['This fibre',[p.d],[v],'dots']])]};});

E('repetitive-firing','Firing rate against current','','Push harder and a neuron fires faster, but not without limit, and a slow potassium current makes the train slow down as it goes.',
 'I:Injected current (µA/cm²):15:0:60;t:Time shown (ms):120:40:400;a:Slow potassium conductance (mS/cm²):0.8:0:4;r:Its recovery time (ms):60:5:400;s:Step of the current scan (µA/cm²):3:1:10',
 p=>{const dt=.01,ENa=115,EK=-12,EL=10.613,
 run=(I,ms)=>{let V=0,q=hhRates(0),m=q.am/(q.am+q.bm),h=q.ah/(q.ah+q.bh),n=q.an/(q.an+q.bn),w=0;
  const ts=[],Vs=[],ws=[],sp=[];let up=false;
  for(let i=0,t=0;t<ms;i++,t+=dt){const g=hhRates(V);
   V+=dt*(I-120*m*m*m*h*(V-ENa)-36*n*n*n*n*(V-EK)-.3*(V-EL)-p.a*w*(V-EK));
   m+=dt*(g.am*(1-m)-g.bm*m);h+=dt*(g.ah*(1-h)-g.bh*h);n+=dt*(g.an*(1-n)-g.bn*n);
   w+=dt*((V>50?5:0)-w)/p.r;
   if(!up&&V>50){sp.push(t);up=true;}if(up&&V<10)up=false;
   if(i%10===0){ts.push(t);Vs.push(V);ws.push(w);}}
  return {ts,Vs,ws,sp};},
 r=run(p.I,p.t),
 n=r.sp.length,
 rate=n>1?1e3*(n-1)/(r.sp[n-1]-r.sp[0]):0,
 first=n>1?1e3/(r.sp[1]-r.sp[0]):0,
 last=n>2?1e3/(r.sp[n-1]-r.sp[n-2]):0,
 adapt=first?100*(1-last/first):0,
 Is=lin(0,45,16),fs=Is.map(I=>{const q=run(I,80);return q.sp.length>1?1e3*(q.sp.length-1)/(q.sp[q.sp.length-1]-q.sp[0]):0;}),
 thr=Is.find((I,k)=>fs[k]>0);
 return {metrics:[['Spikes in '+p.t+' ms',n],['Mean firing rate (Hz)',rate],['Rate at the start (Hz)',first],['Rate at the end (Hz)',last],['Adaptation (%)',adapt],['Current needed to fire at all (µA/cm²)',thr===undefined?NaN:thr],['Slow potassium conductance (mS/cm²)',p.a],['Its recovery time (ms)',p.r],['Reading',adapt>20?'the train slows down: adaptation':n>1?'a steady train':'no repetitive firing at this current']],
 note:'Above a threshold current the axon fires a train whose rate grows with current and then saturates, because the refractory period sets a ceiling. A slow potassium conductance that builds up with every spike makes the rate fall during a maintained stimulus, which is the commonest form of adaptation.',
 plots:[plot('Membrane potential','Time (ms)','Potential above rest (mV)',[['Potential',r.ts,r.Vs]]),
  plot('Rate against current','Injected current (µA/cm²)','Firing rate (Hz)',[['Firing rate',Is,fs],['This current',[p.I],[rate],'dots']])]};});

E('synaptic-transmission','Quanta, failures and summation','','A synapse releases whole vesicles, so the postsynaptic response jumps between multiples of one quantum. Counting those steps gives the number of release sites and the chance each one fires.',
 'n#:Release sites:5:1:50;p:Release probability:0.4:0.01:1;q:One quantum (pA):20:1:200;t:Trials:200:20:2000;c:Noise (pA RMS):3:0:20;r:Rate of the train (Hz):20:1:200;d:Depression per release:0.2:0:0.9;s#:Random seed:5:1:999',
 p=>{const r=rng(p.s),amps=[];let fails=0;
 for(let k=0;k<p.t;k++){let m=0;for(let i=0;i<p.n;i++)if(r()<p.p)m++;if(!m)fails++;amps.push(m*p.q+p.c*r.normal());}
 const mAmp=mean(amps),v=Math.pow(sd(amps),2)-p.c*p.c,
 qFromCV=v/Math.max(mAmp,1e-9)/(1-p.p),
 nFromCV=mAmp/Math.max(qFromCV*p.p,1e-9),
 failRate=100*fails/p.t,
 failPred=100*Math.pow(1-p.p,p.n),
 h=hist(amps,0,Math.max(...amps)*1.05+1e-9,40),
 /* a short train with depression and recovery */
 N=12,xs=[],ys=[],gap=1e3/p.r,trec=200;let avail=1;
 for(let k=0;k<N;k++){const amp=p.n*p.p*p.q*avail;xs.push(k+1);ys.push(amp);
  avail*=(1-p.d*p.p);avail+=(1-avail)*(1-Math.exp(-gap/trec));}
 return {metrics:[['Mean response (pA)',mAmp],['Expected mean (pA)',p.n*p.p*p.q],['Quantum from the variance (pA)',qFromCV],['Quantum put in (pA)',p.q],['Release sites from the statistics',nFromCV],['Release sites put in',p.n],['Failures measured (%)',failRate],['Failures expected (%)',failPred],['Last response in the train / first',ys[N-1]/ys[0]],['Reading',failPred>10?'failures are common, so quanta can be counted':'release is reliable, so the steps are hard to separate']],
 note:'With independent sites the response is binomial: its mean is n p q and its variance n p (1 − p) q², so the quantum follows from the ratio of the two. Failures are the clearest evidence of quantal release, and depression during a train shows that the pool of ready vesicles is finite.',
 plots:[plot('Amplitude histogram','Response (pA)','Counts',[['Trials',h.x,h.n,'bar']]),
  plot('During a train','Stimulus number','Response (pA)',[['Response',xs,ys]])]};});

E('calcium-signalling','A calcium spike in a small space','','Calcium is a signal because the resting concentration is kept absurdly low. Buffers soak up almost all of what comes in, and that is what makes the signal both local and brief.',
 'i:Calcium current (pA):2:0.05:50;t:How long the channel is open (ms):2:0.1:50;V:Volume of the compartment (µm³):1:0.001:500;b:Buffer (µmol/L):200:1:2000;K:Buffer affinity (µmol/L):1:0.05:50;e:Pump rate on total calcium (1/s):2000:100:20000;r:Resting calcium (nmol/L):100:10:1000;d:Distance from the channel (nm):50:5:1000',
 p=>{const F=96485.33212,
 mol=p.i*1e-12*p.t*1e-3/(2*F),                       /* mol of calcium */
 totalRise=mol/(p.V*1e-15)*1e6,                      /* µmol/L of total calcium */
 kappa=p.b/p.K,                                      /* buffering capacity at low calcium */
 freeRise=totalRise/(1+kappa)*1e3,                   /* nmol/L of free calcium */
 peak=p.r+freeRise,
 tau=1e3/(p.e/(1+kappa)),                            /* ms, slowed by the buffer */
 D=220,                                              /* µm²/s for free calcium */
 Dstar=D/(1+kappa),
 lamB=Math.sqrt(Dstar*1e-12/(p.e+ (p.b*1e-6*1e3)) )*1e9,
 micro=p.i*1e-12/(2*F*4*PI*D*1e-12*p.d*1e-9)*1e3,      /* µmol/L near an open channel */
 ts=lin(0,Math.max(20,5*tau),200),
 Ct=ts.map(x=>p.r+freeRise*(x<p.t?x/p.t:Math.exp(-(x-p.t)/tau))),
 bs=lin(1,2000,80),ps=bs.map(b=>p.r+totalRise/(1+b/p.K)*1e3);
 return {metrics:[['Calcium entering (amol)',mol*1e18],['Rise in total calcium (µmol/L)',totalRise],['Buffering capacity',kappa],['Rise in free calcium (nmol/L)',freeRise],['Peak free calcium (nmol/L)',peak],['Decay time constant (ms)',tau],['Effective diffusion coefficient (µm²/s)',Dstar],['Concentration '+p.d+' nm from the channel (µmol/L)',micro],['Ions entering',mol*6.02214076e23],['Reading',micro>10?'a microdomain next to the channel reaches tens of micromolar':'the local rise stays modest']],
 note:'For every hundred calcium ions that enter, one or two stay free, so the buffering capacity sets both the size of the signal and how long it lasts. Within a few tens of nanometres of an open channel the standing gradient reaches tens of micromolar, which is why release machinery sits right beside the channel.',
 plots:[plot('Free calcium against time','Time (ms)','Free calcium (nmol/L)',[['Calcium',ts,Ct]]),
  plot('Peak against buffer','Buffer (µmol/L)','Peak free calcium (nmol/L)',[['Peak',bs,ps],['This buffer',[p.b],[peak],'dots']])]};});

E('pacemaker-rhythm','A cell that will not sit still','','A pacemaker has no resting potential. A slow inward current pulls it back up after every spike, and the rate of that drift sets the heartbeat.',
 'f:Funny current (µA/cm²):12:0:30;K:Potassium conductance (mS/cm²):36:5:80;a:Slow potassium after a spike (mS/cm²):12:0:30;r:Its recovery time (ms):1000:100:3000;t:Time shown (ms):4000:500:8000;v:Vagal slowing (%):0:0:80',
 p=>{const dt=.01,ENa=115,EK=-12,EL=10.613,
 drive=p.f*(1-p.v/100),
 run=(I,ms)=>{let V=0,q=hhRates(0),m=q.am/(q.am+q.bm),h=q.ah/(q.ah+q.bh),n=q.an/(q.an+q.bn),w=0;
  const ts=[],Vs=[],sp=[];let up=false;
  for(let i=0,t=0;t<ms;i++,t+=dt){const g=hhRates(V);
   V+=dt*(I-120*m*m*m*h*(V-ENa)-p.K*n*n*n*n*(V-EK)-.3*(V-EL)-p.a*w*(V-EK));
   m+=dt*(g.am*(1-m)-g.bm*m);h+=dt*(g.ah*(1-h)-g.bh*h);n+=dt*(g.an*(1-n)-g.bn*n);
   w+=dt*((V>50?5:0)-w)/p.r;
   if(!up&&V>50){sp.push(t);up=true;}if(up&&V<10)up=false;
   if(i%10===0){ts.push(t);Vs.push(V);}}
  return {ts,Vs,sp};},
 r=run(drive,p.t),
 n=r.sp.length,
 period=n>1?(r.sp[n-1]-r.sp[0])/(n-1):NaN,
 rate=n>1?6e4/period:0,
 fs=lin(0,30,16),rates=fs.map(f=>{const q=run(f*(1-p.v/100),3000);return q.sp.length>1?6e4/((q.sp[q.sp.length-1]-q.sp[0])/(q.sp.length-1)):0;}),
 slope=(rates[10]-rates[7])/(fs[10]-fs[7]);
 return {metrics:[['Spikes in '+p.t+' ms',n],['Interval between beats (ms)',period],['Rate (beats per minute)',rate],['Drive after vagal slowing (µA/cm²)',drive],['Change in rate per unit drive (per minute)',slope],['Slow potassium conductance (mS/cm²)',p.a],['Vagal slowing (%)',p.v],['Rate without slowing (beats per minute)',p.v?6e4/((run(p.f,p.t).sp.length>1?(run(p.f,p.t).sp[run(p.f,p.t).sp.length-1]-run(p.f,p.t).sp[0])/(run(p.f,p.t).sp.length-1):NaN)):rate],['Reading',n>1?'the cell beats on its own':'the drive is too small: the cell is quiet']],
 note:'A standing inward current with no resting point produces a slow drift up to threshold, so the rate is set by how steep that drift is. Transmitters that reduce the drive, as the vagus does, flatten it and slow the rhythm without changing the shape of the spike.',
 plots:[plot('Pacemaker potential','Time (ms)','Potential above rest (mV)',[['Potential',r.ts,r.Vs]]),
  plot('Rate against drive','Funny current (µA/cm²)','Rate (beats per minute)',[['Rate',fs,rates],['This drive',[drive],[rate],'dots']])]};});
})();
