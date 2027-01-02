/* Checks for the Instrumentation & Signal Processing Academy: every option, notes, references, pages
   and known results from exact formulas or textbooks. Run: node self-test.js [part of a module id] */
require('../spin-academy/academy-test.js')(__dirname,['noise','filters','detection','fourier','coils','data'],'signal',({run,metric,near,ok,T})=>{
 const M=(id,o,...k)=>{const r=run(id,o);return k.map(x=>metric(r,x));},kB=1.380649e-23,q=1.602176634e-19,mu0=4e-7*Math.PI,S=QSeq.sg;
 /* noise */
 T('peak-overlap',()=>{const [x]=M('peak-overlap',{d:3.8},'Improvement of');near('One peak on the tall line leaves the other: 0.36 × 20 × √(π/(8 ln 2)) / noise²',x/(.36*20*Math.sqrt(Math.PI/(8*Math.LN2))/1e-4),1,.03);});
 T('thermal-noise',()=>{const [e,v,c]=M('thermal-noise',{},'Voltage noise density','Noise voltage in this','Total noise on the capacitor');near('10 kΩ, nV/√Hz',e,1e9*Math.sqrt(4*kB*295*1e4),1e-6);near('10 kΩ in 10 kHz, µV',v,e*100/1e3,1e-6);near('kT/C noise, µV',c,1e6*Math.sqrt(kB*295/1e-10),1e-3);});
 T('shot-noise',()=>near('5 µA, pA/√Hz',M('shot-noise',{},'Shot noise')[0],1e12*Math.sqrt(2*q*5e-6),1e-6));
 T('flicker-noise',()=>near('1/f part over two decades, nV',M('flicker-noise',{},'Part of the 1/f')[0],5*Math.sqrt(100*Math.log(100)),1e-9));
 T('noise-cascade',()=>{const u=d=>10**(d/10),F=u(1)*(u(1)+(u(6)-1)/u(25)+(u(12)-1)/u(45));near('Friis chain, dB',M('noise-cascade',{},'Noise figure')[0],10*Math.log10(F),1e-9);});
 T('signal-averaging',()=>near('gain without a signal',M('signal-averaging',{n:64,d:0,s:0},'Gain')[0],8,1e-9));
 T('signal-averaging',()=>near('√N without drift',M('signal-averaging',{n:64,d:0},'Gain')[0],8,1e-9));
 T('detection-limit',()=>near('Threshold, one-sided 5 %',M('detection-limit',{n:1},'Decision threshold')[0],1.6449*Math.SQRT2,1e-3));
 T('stochastic-resonance',()=>{const f=s=>M('stochastic-resonance',{s},'Signal in')[0];ok('No output without noise',f(0)<1e-9&&f(.4)>0);});
 T('allan-deviation',()=>{const o=run('allan-deviation',{w:1,b:0,k:0,d:0}),[a]=o.plots.map(p=>p.series[0]),i=a.x.findIndex(x=>x>0.95);near('White noise falls like 1/√(2τ)',10**a.y[i]*Math.sqrt(2*10**a.x[i]),1,.2);});
 /* filters */
 T('rc-filter',()=>{const [f,g,p]=M('rc-filter',{f:1591.549},'Corner','Gain at','Phase');near('Corner, Hz',f,1591.549,.01);near('Gain at the corner',g,Math.SQRT1_2,1e-4);near('Phase at the corner',p,-45,.01);});
 T('resonant-circuit',()=>near('Resonance, MHz',M('resonant-circuit',{},'Resonance')[0],15.9155,1e-3));
 T('filter-families',()=>{near('Butterworth of order 4 at 3 f_c, dB',M('filter-families',{},'Damping')[0],10*Math.log10(1+3**8),1e-3);near('Overshoot of a Butterworth filter of order 4, %',M('filter-families',{},'Overshoot')[0],10.8,.15);near('Overshoot of a Bessel filter of order 4, %',M('filter-families',{k:'Bessel'},'Overshoot')[0],.84,.1);near('Bessel: −3 dB at the corner',M('filter-families',{k:'Bessel',x:1},'Damping')[0],3.0103,.01);near('Chebyshev: −3 dB at the corner',M('filter-families',{k:'Chebyshev',x:1},'Damping')[0],3.0103,.02);});
 T('operational-amplifier',()=>near('Bandwidth at gain 100, kHz',M('operational-amplifier',{},'Bandwidth')[0],100,.1));
 T('transmission-line',()=>{const o=run('transmission-line',{l:50});near('Matched load: no reflection',metric(o,'Reflection at the load'),0,1e-12);const s=run('transmission-line',{l:0,w:1e5,a:0});near('Long pulse, short circuit: voltage goes to zero',s.plots[0].series[1].y.at(400),0,1e-9);});
 T('tuned-probe',()=>{ok('Matched probe reflects below −60 dB',M('tuned-probe',{},'Reflection at')[0]<-60);ok('Detuning by 2 % reflects',M('tuned-probe',{dt:2},'Reflection at')[0]>-3);});
 T('wheatstone-bridge',()=>{const e=M('wheatstone-bridge',{s:'Strain gauge',a:4,x:5},'Error of the linear')[0];near('Full strain bridge is linear, %',e,0,1e-3);});
 T('digital-filters',()=>near('Average of 21 points, white noise, %',M('digital-filters',{},'White noise passed')[0],100/Math.sqrt(21),1e-6));
 T('pid-control',()=>{ok('Integral part removes the offset',Math.abs(M('pid-control',{},'Offset before')[0])<.4);const [a,b]=M('pid-control',{I:0,D:0},'Offset before','Offset with prop');near('Offset with P alone, K',a,b,.02);ok('Very high gain oscillates',M('pid-control',{P:60,I:0,D:0},'State')[0]==='oscillates');});
 T('phase-locked-loop',()=>{const [a,b]=M('phase-locked-loop',{},'Phase jitter after','Phase jitter, linear');near('Jitter against linear theory',a/b,1,.2);});
 /* detection */
 T('lock-in',()=>{const o=run('lock-in',{}),x=o.plots[0].series[0],T0=x.x.at(-1),on=x.y.filter((_,i)=>x.x[i]>.45*T0&&x.x[i]<.75*T0);near('Mean output equals the signal, µV',on.reduce((a,b)=>a+b)/on.length,.1,.03);near('Two stages, noise bandwidth, Hz',metric(o,'Noise bandwidth'),1/(8*.3),1e-9);});
 T('two-phase-lock-in',()=>{const [r,f]=M('two-phase-lock-in',{},'Size R','Phase of the signal');near('Size, V',r,1,1e-9);near('Phase, °',f,40,1e-9);near('Second harmonic, V',M('two-phase-lock-in',{n:2},'Size R')[0],.3,1e-9);});
 T('field-modulation',()=>{near('Best modulation of a Lorentzian (peak to peak) / line width',M('field-modulation',{},'Modulation for the largest')[0]/.1,3.46,.25);near('Weak modulation keeps the width, mT',M('field-modulation',{m:.002},'Observed')[0],.1,2e-4);});
 T('boxcar-integrator',()=>near('Best gate / lifetime',M('boxcar-integrator',{},'Best gate width')[0]/50,1.256,.06));
 T('dead-time',()=>{for(const k of ['Not extended','Extended by each pulse']){const [a,b]=M('dead-time',{k},'Recorded','Simulated');near(k+': formula and simulation',b/a,1,.03);}});
 T('heterodyne-receiver',()=>near('Image, MHz',M('heterodyne-receiver',{},'Image frequency')[0],378.6,1e-9));
 T('quadrature-errors',()=>ok('Phase cycle removes the ghost',M('quadrature-errors',{c:'Four-step phase cycle'},'Ghost')[0]<.5));
 T('matched-filter',()=>{const [a,b]=M('matched-filter',{k:'Chirp'},'Signal to noise after','Compression');ok('Chirp has more energy than one sample',a>5);near('Time × bandwidth',b,20,1e-9);});
 T('laser-locking',()=>{const o=run('laser-locking',{});near('Error is zero at resonance',o.plots[0].series[1].y[0],0,1e-12);const n=run('laser-locking',{b:.01});near('Reflection at resonance vanishes for weak modulation',Math.min(...n.plots[1].series[0].y),0,1e-3);});
 /* fourier */
 T('sampling-aliasing',()=>near('7 kHz sampled at 10 kHz, kHz',M('sampling-aliasing',{},'Observed')[0],3,1e-9));
 T('quantization',()=>{const o=run('quantization',{n:12,a:1});near('12 bits at full range, dB',metric(o,'Signal to noise'),74,.5);});
 T('fourier-series',()=>{near('Square wave, first harmonic',M('fourier-series',{},'first harmonic')[0],4/Math.PI,1e-5);near('Gibbs overshoot, %',M('fourier-series',{n:21},'Overshoot')[0],8.95,.2);});
 T('window-functions',()=>{near('Rectangle, side lobe, dB',M('window-functions',{},'Highest side lobe')[0],-13.26,.05);near('Hann, side lobe, dB',M('window-functions',{w:'Hann'},'Highest side lobe')[0],-31.47,.1);near('Blackman, noise bandwidth',M('window-functions',{w:'Blackman'},'Noise bandwidth')[0],1.727,.005);});
 T('convolution',()=>{const [a,b,s]=M('convolution',{k:'Gaussian',w:1},'Area before','Area after','Variance added');near('Area is kept',a,b,1e-9);near('Variance of a Gaussian response',s,1/(8*Math.LN2),2e-3);});
 T('phase-correction',()=>{const o=run('phase-correction',{au:'On',d:0});near('Corrected line width, Hz',metric(o,'Observed width'),6.37,.3);});
 T('spectrogram',()=>near('Uncertainty product',M('spectrogram',{},'Product')[0],1,1e-9));
 T('envelope-detection',()=>ok('Envelope without noise',M('envelope-detection',{n:0},'Error of the envelope')[0]<.01));
 T('compressed-sensing',()=>{const [z,r]=M('compressed-sensing',{},'Error with zeros','Error after');ok('Reconstruction beats zeros',r<z/4);near('All points: exact',M('compressed-sensing',{s:100},'Error with zeros')[0],0,1e-6);});
 T('hadamard-transform',()=>{for(const n of ['7','31','63']){const [a,b]=M('hadamard-transform',{n},'Gain','Theory');near('Hadamard gain, n = '+n,a/b,1,.06);}});
 T('sigma-delta',()=>{const f=r=>M('sigma-delta',{r},'Signal to noise')[0];near('First order: 9 dB per octave',(f('256')-f('16'))/4,9,.8);near('Second order at 64, dB',M('sigma-delta',{o:2,r:'64'},'Signal to noise')[0],M('sigma-delta',{o:2,r:'64'},'Theory')[0],8);});
 /* coils */
 T('current-loop',()=>{const o=run('current-loop',{z:0});near('Centre of the ring, µT',metric(o,'along the axis'),1e6*mu0*10/2/.05,1e-3);const [b,d]=M('current-loop',{z:300,r:0},'along the axis','Dipole');near('Far field',b/d,1,1e-3);});
 T('helmholtz-coil',()=>{const [a,b]=M('helmholtz-coil',{},'Field in the centre','Helmholtz formula');near('Helmholtz pair, mT',a,b,1e-6);const f=k=>M('helmholtz-coil',{k,s:20},'Largest')[0];ok('More rings, more even',f('Three rings (Maxwell)')<f('Two rings')/20&&f('Four rings (Barker)')<f('Two rings')/20);});
 T('solenoid',()=>{const o=run('solenoid',{l:200,a:1,m:1});near('Long coil',metric(o,'Field in the centre')/metric(o,'Long-coil'),1,1e-3);const p=run('solenoid',{});const z=p.maps[0],i=z.ys.reduce((q,v,k)=>Math.abs(v)<Math.abs(z.ys[q])?k:q,0),j=z.xs.reduce((q,v,k)=>Math.abs(v)<Math.abs(z.xs[q])?k:q,0);near('Sum of rings and thick-coil formula, mT',z.z[i*z.xs.length+j],metric(p,'Field in the centre'),.05);});
 T('gradient-coil',()=>{const [a,b]=M('gradient-coil',{},'Gradient (mT/m)','Formula');near('Maxwell pair',a/b,1,1e-3);});
 T('electromagnet',()=>{ok('Saturation costs current',M('electromagnet',{I:80},'Field in the gap')[0]<.8*M('electromagnet',{I:80},'ideal iron')[0]);near('Small field, T',M('electromagnet',{I:2,m:200000},'Field in the gap')[0],mu0*4000/.05,2e-3);});
 T('skin-effect',()=>{near('Copper at 100 kHz, µm',M('skin-effect',{},'Skin depth')[0],208.7,.2);near('Low frequency: no increase',M('skin-effect',{f:.05},'Increase')[0],1,1e-3);const o=run('skin-effect',{f:1e6});near('Thin skin: a/(2δ) + 1/4',metric(o,'Increase'),metric(o,'Radius /')/2+.25,.02);});
 T('magnetic-shielding',()=>{near('One thin sphere, 2μt/(3R)',M('magnetic-shielding',{n:1,t:.1},'Shielding factor')[0]/(2/3*30000*1e-4/.1),1,.06);near('One thin cylinder, μt/(2R)',M('magnetic-shielding',{n:1,t:.1,k:'Long cylinder across the field'},'Shielding factor')[0]/(30000*1e-4/.2),1,.08);});
 T('coil-driver',()=>{const o=run('coil-driver',{T:20}),c=o.plots[0].series[0];near('Final current, A',Math.max(...c.y),10,.01);});
 T('field-compensation',()=>near('No misalignment, nothing left',M('field-compensation',{a:0},'misalignment is ignored')[0],0,1e-9));
 T('hall-sensor',()=>near('InSb, V/(A T)',M('hall-sensor',{},'per ampere')[0],1/(2e22*q*1e-6),1e-6));
 T('fluxgate',()=>{const f=B=>M('fluxgate',{B},'Second harmonic')[0];near('Sign follows the field',f(20),-f(-20),1e-6);near('Zero field',f(0),0,1e-6);const c=(d,s)=>M('fluxgate',{d,s},'Field from the linear')[0];ok('Calibration holds at a strong drive',Math.abs(c(1e4,150)-20)<.5);near('Steep core, strong drive',c(1e4,20),20,.5);});
 T('induction-coil',()=>near('Induced voltage, µV',M('induction-coil',{},'Induced')[0],2*Math.PI*1e3*1e3*Math.PI*4e-4*1e-9*1e6,1e-6));
 T('squid',()=>{const o=run('squid',{L:1,x:.25});const s=o.plots[1].series;near('Small inductance: 2I₀|cos πΦ/Φ₀|',Math.max(...s[0].y.map((v,i)=>Math.abs(v-s[1].y[i]))),0,.25);const [a]=M('squid',{x:.25},'Voltage (µV)'),[b]=M('squid',{x:1.25},'Voltage (µV)');near('Period of one flux quantum',a,b,1e-6);});
 /* data */
 T('linear-regression',()=>{const o=run('linear-regression',{s:0});near('Exact slope',metric(o,'Slope'),.5,1e-9);near('Student t, 95 %, 10 degrees',S.quant(x=>S.tCdf(x,10),.975,0,50),2.2281,1e-3);});
 T('transimpedance-amplifier',()=>{const b=R=>M('transimpedance-amplifier',{R},'Bandwidth')[0];const d=(b(100)-b(101))/b(100);if(!(d>.002&&d<.02))throw Error('the bandwidth moves in steps');near('A slow amplifier is limited by R and C, Hz',1e3*M('transimpedance-amplifier',{R:1e7},'Bandwidth')[0],1/(2*Math.PI*1e10*1e-12),.001);});
 T('nonlinear-fit',()=>{for(const [m,k,v] of [['Decay','Time constant',2],['Damped oscillation','Frequency',.8],['Lorentzian peak','Position',4]])near(m+' without noise',M('nonlinear-fit',{m,s:0,g:1.05},k)[0],v,1e-5);for(const g of [.3,1,2,3,7])for(const s of [.1,.6,.9]){const [v,o]=M('nonlinear-fit',{m:'Damped oscillation',s,g},'Frequency','Result');if(!(v>=0&&v<59/16))throw Error('frequency outside the range that the points can show: '+v);if((Math.abs(v-.8)<.2)!==(o==='correct valley found')&&s>=.6)throw Error('a wrong frequency is called correct: '+v);}});
 T('error-propagation',()=>{const [s,v]=M('error-propagation',{f:'x − y',r:.5},'Error from','Result');near('Difference with correlated errors',s,Math.sqrt(.25+.64-.4),1e-6);near('Difference',v,6,1e-9);});
 T('confidence-region',()=>{const [a,b]=M('confidence-region',{},'for one parameter','for both');near('Δχ² for one parameter',a,1,.003);near('Δχ² for two parameters',b,2.298,.003);near('Centred line: no correlation',M('confidence-region',{c:0},'Correlation')[0],0,1e-6);});
 T('model-selection',()=>near('Degree chosen by BIC',M('model-selection',{},'BIC')[0],3,0));
 T('robust-fit',()=>{const [a,b]=M('robust-fit',{m:'Tukey'},'Slope, least','Slope, robust');ok('Robust slope is closer',Math.abs(b-.6)<Math.abs(a-.6)/2);});
 T('bootstrap',()=>{const [a,b]=M('bootstrap',{n:200},'Error from the bootstrap','textbook');near('Error of the mean',a/b,1,.06);});
 T('savitzky-golay',()=>{const w=run('savitzky-golay',{w:5,o:2}).plots[1].series[0].y,r=[-3,12,17,12,-3].map(v=>v/35);near('Weights for 5 points: (−3, 12, 17, 12, −3)/35',Math.max(...w.map((v,i)=>Math.abs(v-r[i]))),0,1e-12);});
 T('peak-overlap',()=>near('Fitted distance',M('peak-overlap',{},'Fitted distance')[0],.8,.012));
 T('deconvolution',()=>{const [a,b]=M('deconvolution',{},'Error of the result','Error without');ok('Deconvolution helps',a<b/2);for(const o of [{k:'Size',p:'Yes',w:24,l:-4},{p:'Yes'},{}]){const [r,s]=M('deconvolution',o,'Error of the result','Smallest error');ok('No result beats the smallest error',s<=r+1e-12);}});
 T('kalman-filter',()=>{const [e,x,n]=M('kalman-filter',{},'Error of the filter','Error that the filter','surprise');near('Real and expected error',e/x,1,.25);near('Mean squared surprise',n,1,.25);});
 T('low-rank-denoising',()=>near('Species found',M('low-rank-denoising',{},'above the noise')[0],3,0));
 T('bayesian-sampling',()=>{const [m,l,h]=M('bayesian-sampling',{},'middle value','lower end','upper end');ok('Truth inside the range',l<2&&2<h&&m>1.5&&m<3);});
 T('hypothesis-test',()=>{near('Points for 80 % power, d = 0.8',M('hypothesis-test',{},'Points per group')[0],26,1);near('Power, d = 0.5 and n = 64, %',M('hypothesis-test',{d:.5,n:64},'Power')[0],80.1,.6);});
 T('counting-fit',()=>{const [a,b,s,c]=M('counting-fit',{},'Maximum likelihood: mean','Least squares, weight 1/counts: mean','Maximum likelihood: scatter','Smallest scatter');near('Likelihood is unbiased, ns',a,3,.08);ok('Weights from counts are biased',b<2.8);near('Scatter reaches the limit',s/c,1,.2);});
 T('field-modulation',()=>near('Best modulation of a Lorentzian: twice its full width',M('field-modulation',{},'Modulation for the largest')[0],.2*Math.sqrt(3),2e-4));
 T('squid',()=>{/* all pairs of phases on a fine grid, kept if their flux is that of the setting */const q=1.602176634e-19,h=6.62607015e-34,bL=2*100e-12*10e-6/(h/2/q);let m=0;for(let i=0;i<4000;i++)for(let j=0;j<4000;j++){const a=2*Math.PI*i/4000,b=2*Math.PI*j/4000,f=(a-b)/2/Math.PI-bL/2*(Math.sin(a)-Math.sin(b))/2-.25;if(Math.abs(f-Math.round(f))<2e-4)m=Math.max(m,Math.sin(a)+Math.sin(b));}near('Voltage at a quarter of a flux quantum, µV',M('squid',{},'Voltage (µV)')[0],2*Math.sqrt(2.2**2-m*m)*10,.03);});
});
