/* Laboratory Instruments Academy — spectrum and network analysers. */
(()=>{'use strict';const {family,plot,lin}=QSeq,{idx,sum,tidy}=QSeq.ma,{db,thin}=QSeq.sg,{K}=QSeq.ph,PI=Math.PI,TAU=2*PI;
const L10=v=>Math.log10(Math.max(Math.abs(v),1e-300)),dBm=w=>10*Math.log10(Math.max(w,1e-30)*1e3);
const E=tidy(family('instr-analysers',{title:'Spectrum & Network Analysers',tag:'ANLZ',blurb:'Resolution bandwidth and sweep time, the mixer level that buys the most dynamic range, filter shape and resolving close tones, measuring phase noise, swept against transformed, scattering parameters, what calibration removes, reading a reflection, the coupling of a resonator, finding a fault in time, and group delay.',model:'Swept analysers are modelled with Gaussian resolution filters and the standard sweep-time rule; network analysers with the twelve-term error model reduced to directivity, source match and tracking. Levels are in decibels relative to a milliwatt into 50 Ω.'}));

/* ---- 01 resolution bandwidth and sweep time ------------------------------------------------------- */
E('swept-analyser','Resolution bandwidth, sweep time and the noise floor','','Three settings on a spectrum analyser are really one setting. Narrow the resolution and the floor falls, the sweep slows as the square, and if you hurry it the amplitude is wrong.',
's:Span (MHz):10:0.001:50000;r:Resolution bandwidth (kHz):10:0.001:10000;v:Video bandwidth (kHz):10:0.0001:10000;t:Sweep time (ms):10:0.01:100000;n:Noise figure of the analyser (dB):20:0:50;a:Input attenuation (dB):10:0:70;S:Signal level (dBm):-30:-150:30;u:Sweep time=Set by hand|Coupled automatically',
 p=>{const span=p.s*1e6,rbw=p.r*1e3,vbw=p.v*1e3,k=2.5;
 const need=k*span/(rbw*Math.min(rbw,vbw)),T=p.u==='Set by hand'?p.t*1e-3:need;
 // a Gaussian filter swept at S resolution bandwidths squared per second: height (1+0.195 S^2)^(-1/4), width (1+0.195 S^2)^(1/2)
 const ratio=T/need,S=1/(k*Math.max(ratio,1e-9)),blur=1+(2*Math.LN2/PI)**2*S*S,loss=-5*Math.log10(blur),wide=Math.sqrt(blur);
 const danl=-174+p.n+p.a+10*Math.log10(rbw),snr=p.S-danl,pts=span/rbw;
 const x=lin(-2,4,200);
 return {metrics:[['Sweep time needed (ms)',need*1e3],['Sweep time used (ms)',T*1e3],['Amplitude error from sweeping too fast (dB)',loss],['Apparent widening of a line (×)',wide],['Displayed noise floor (dBm)',danl],['Signal to noise on the screen (dB)',snr],['Resolution cells across the span',pts],['Noise floor if the resolution were ten times narrower (dBm)',danl-10],['Sweep time it would then need (ms)',need*100*1e3]],
 note:`Sweep time goes as the span over the square of the resolution bandwidth, so every factor of ten in resolution costs a hundred in time: ${QSeq.fmt(need*1e3)} ms here. ${ratio<1?`This sweep is ${(1/ratio).toFixed(1)} times too fast, so lines read ${Math.abs(loss).toFixed(1)} dB low and appear ${wide.toFixed(1)} times wider than they are — the classic way to miss a spur and under-read a carrier.`:'This sweep is slow enough for the filters to settle, so the amplitudes can be believed.'} The noise floor follows the resolution bandwidth directly, ten decibels per decade, which is why a narrow resolution is the first thing to reach for when hunting a small signal — and why it is the last when you are in a hurry.`,
 plots:[plot('Sweep time and floor against resolution','Resolution bandwidth (log₁₀ Hz)','Value',[['Sweep time needed (log₁₀ s)',x,x.map(u=>L10(k*span/(10**u)**2))],['Noise floor (dBm/10)',x,x.map(u=>(-174+p.n+p.a+10*u)/10)],['Now',[L10(rbw)],[L10(need)],'dots']]),
  plot('A line swept at this speed','Frequency from the line (kHz)','Level (dB)',[['True line',lin(-5*p.r,5*p.r,300),lin(-5*p.r,5*p.r,300).map(u=>-3.0103*(2*u/p.r)**2)],['As displayed',lin(-5*p.r,5*p.r,300),lin(-5*p.r,5*p.r,300).map(u=>loss-3.0103*(2*u/(p.r*wide))**2)]],{ymin:-40,ymax:3})]};});

/* ---- 02 the mixer level that buys the most range ---------------------------------------------------- */
E('dynamic-range','The mixer level that buys the most range','','Turn the attenuator down and the analyser distorts; turn it up and the signal sinks into the noise. There is one setting in the middle, and the analyser will not choose it for you.',
'i:Third-order intercept of the mixer (dBm):10:-20:40;S:Signal at the input (dBm):-20:-120:30;a:Input attenuation (dB):10:0:70;r:Resolution bandwidth (kHz):10:0.001:10000;n:Noise figure (dB):20:0:50;c:Compression limit at the mixer (dBm):-10:-30:10;d:Second-order intercept (dBm):50:0:100',
 p=>{const mix=p.S-p.a,rbw=p.r*1e3,danl=-174+p.n+10*Math.log10(rbw);
 const im3=2*(p.i-mix),noise=mix-danl,dr=Math.min(im3,noise);
 const opt=(2*p.i+danl)/3,bestAtt=Math.max(0,p.S-opt),best=2/3*(p.i-danl);
 const im2=p.d-mix,safe=mix<=p.c;
 const x=lin(-80,20,200);
 return {metrics:[['Level at the mixer (dBm)',mix],['Third-order products, below the signal (dB)',im3],['Signal above the noise floor (dB)',noise],['Dynamic range as set (dB)',dr],['Best level at the mixer (dBm)',opt],['Attenuation that would give it (dB)',bestAtt],['Best dynamic range (dB)',best],['Second-order products (dBc)',im2],['Mixer within its compression limit',safe?'yes':'no: turn up the attenuator']],
 note:`Distortion rises three decibels for every decibel at the mixer while the noise floor stays put, so the two curves cross at one level: ${opt.toFixed(1)} dBm here, which this signal reaches with ${bestAtt.toFixed(0)} dB of attenuation. ${dr<best-3?`As set you have ${dr.toFixed(0)} dB of range instead of ${best.toFixed(0)} dB, because ${im3<noise?'the mixer is over-driven':'the signal is too far into the noise'}.`:'As set you are close to the best this analyser can do.'} The other way to buy range is a narrower resolution bandwidth, which lowers the noise floor without touching the distortion — at the usual price in sweep time.`,
 plots:[plot('Where the two limits cross','Level at the mixer (dBm)','Below the signal (dB)',[['Third-order products',x,x.map(u=>2*(p.i-u))],['Noise floor',x,x.map(u=>u-danl)],['Best',[opt,opt],[0,best],'dash'],['Now',[mix],[dr],'dots']],{ymin:0}),
  plot('Dynamic range against attenuation','Attenuation (dB)','Dynamic range (dB)',[['This signal',lin(0,70,200),lin(0,70,200).map(u=>Math.min(2*(p.i-(p.S-u)),(p.S-u)-danl))],['Now',[p.a],[dr],'dots']],{ymin:0})]};});

/* ---- 03 filter shape and resolving two tones --------------------------------------------------------- */
E('resolution-and-shape','Filter shape and telling two tones apart','','Two tones of equal size separate when they are a resolution bandwidth apart. A small tone beside a big one needs far more than that, and how much more is the shape factor of the filter.',
'r:Resolution bandwidth (kHz):10:0.001:10000;k:Filter=Analogue, 4 poles|Analogue, 5 poles|Digital (Gaussian)|Digital (flat-topped);s:Separation of the tones (kHz):15:0.001:100000;d:The second tone is weaker by (dB):30:0:100;f:Centre frequency (MHz):1000:0.001:200000',
 p=>{// n synchronously tuned poles: 10 n log10(1 + a (2o/B)^2) with a = 2^(1/n) - 1; the digital filters are 3 dB (2o/B)^m
 const np={'Analogue, 4 poles':4,'Analogue, 5 poles':5}[p.k],m=p.k==='Digital (Gaussian)'?2:Math.log(20)/Math.log(1.1),a=np?2**(1/np)-1:0;
 const off=A=>np?Math.sqrt((10**(A/(10*np))-1)/a)/2:Math.pow(A/3.0103,1/m)/2;
 const shape=2*off(60),rbw=p.r*1e3,s=p.s*1e3;
 const resp=o=>np?-10*np*Math.log10(1+a*(2*o/rbw)**2):-3.0103*Math.pow(Math.abs(2*o/rbw),m);
 const atten=Math.abs(resp(s)),needed=rbw*Math.max(1,off(p.d+3)),ok=s>=needed;
 const bw60=rbw*shape,x=lin(-3*Math.max(s,rbw),3*Math.max(s,rbw),500);
 const curve=o=>Math.max(resp(o),-110);
 return {metrics:[['Resolution bandwidth (kHz)',p.r],['Shape factor, 60 dB over 3 dB',shape],['Width 60 dB down (kHz)',bw60/1e3],['Skirt of the filter at the separation (dB)',-atten],['The weaker tone is visible',ok?'yes':'no: it is inside the skirt of the stronger one'],['Separation needed for this pair (kHz)',needed/1e3],['Quality factor such a filter would need at the centre frequency',p.f*1e3/p.r],['Resolution bandwidth that would do it (kHz)',p.r*s/Math.max(needed,1e-9)],['Two equal tones separate from (kHz)',p.r],['Sweep time penalty of that narrower filter (×)',(Math.max(needed,1e-9)/s)**2]],
 note:`Two equal tones separate when they are about one resolution bandwidth apart, and that is the easy case. A tone ${QSeq.fmt(p.d)} dB weaker has to clear the skirt of its neighbour, which for this filter is ${shape.toFixed(1)}:1 between the three and sixty decibel widths: ${ok?'here it clears it and can be seen':`here it does not, and only a narrower filter — about ${QSeq.fmt(p.r*s/Math.max(needed,1e-9))} kHz — will show it`}. ${p.k==='Digital (flat-topped)'?'A flat-topped digital filter has a shape factor near one, at the price of a slower sweep.':p.k==='Digital (Gaussian)'?'A digital Gaussian filter has a shape factor of about 4.5, less than half that of the analogue ones it replaced.':'An analogue filter is a chain of a few simple resonators and has gentle skirts: about 13 to 1 with four poles and 10 to 1 with five.'}`,
 plots:[plot('The two tones through this filter','Frequency from the first tone (kHz)','Level (dB)',[['Strong tone',x.map(u=>u/1e3),x.map(u=>curve(u))],['Weak tone',x.map(u=>u/1e3),x.map(u=>Math.max(curve(u-s)-p.d,-110))],['Sum',x.map(u=>u/1e3),x.map(u=>Math.max(10*Math.log10(10**(curve(u)/10)+10**((curve(u-s)-p.d)/10)),-110))]],{ymin:-100,ymax:5}),
  plot('Skirt of the filter','Offset / resolution bandwidth','Attenuation (dB)',[['This filter',lin(0,6,200),lin(0,6,200).map(u=>Math.max(resp(u*rbw),-110))],['60 dB',[0,6],[-60,-60],'dash']],{ymin:-100,ymax:5})]};});

/* ---- 04 measuring phase noise with an analyser -------------------------------------------------------- */
E('measuring-phase-noise','Measuring phase noise on a spectrum analyser','','You can read phase noise straight off a spectrum analyser, as long as you correct for the bandwidth, correct for the detector, and are sure you are not measuring the analyser.',
'c:Carrier level (dBm):0:-40:30;s:Sideband read on the screen (dBm):-80:-160:0;r:Resolution bandwidth (kHz):1:0.0001:1000;o:Offset from the carrier (kHz):10:0.001:100000;a:Phase noise of the analyser itself (dBc/Hz):-110:-180:-60;d:Detector=Sample|Average (log)|Root mean square;n:Averages:10:1:10000',
 p=>{const rbw=p.r*1e3,corr=p.d==='Average (log)'?2.5:0,neb=1.05;
 const raw=p.s-p.c,norm=raw-10*Math.log10(rbw*neb)+corr,own=p.a;
 const diff=norm-own,real=diff>0.5?10*Math.log10(Math.max(10**(norm/10)-10**(own/10),1e-30)):NaN;
 const trust=diff>10?'yes: the source is well above the analyser':diff>3?'partly: subtract the analyser’s own contribution':'no: this is the analyser, not the source';
 const unc=1/Math.sqrt(p.n)*4.34/Math.sqrt(1),x=lin(0,7,200);
 return {metrics:[['Sideband below the carrier (dBc)',raw],['Corrected to 1 Hz (dBc/Hz)',norm],['Bandwidth correction applied (dB)',-10*Math.log10(rbw*neb)],['Detector correction applied (dB)',corr],['Phase noise of the analyser here (dBc/Hz)',own],['Source above the analyser (dB)',diff],['Phase noise of the source (dBc/Hz)',Number.isFinite(real)?real:'cannot be separated from the analyser'],['Can this be believed',trust],['Scatter of the reading (dB)',unc]],
 note:`Three corrections stand between the screen and a phase-noise number: divide by the real noise bandwidth of the filter, which is about 5 % wider than its nominal resolution; add 2.5 dB if the detector averages the logarithm, as the default on most analysers does; and subtract the analyser's own phase noise. ${diff>10?'Here the source is well clear of the instrument, so the reading stands.':diff>3?'Here the two are within a few decibels, so the subtraction matters and the result is uncertain.':'Here you are reading the analyser, not the source: a dedicated phase-noise instrument, or a cross-correlation measurement, is the only way on.'} None of this works inside the resolution bandwidth of the carrier itself.`,
 plots:[plot('What is being measured','Offset (log₁₀ Hz)','Phase noise (dBc/Hz)',[['Analyser',x,x.map(()=>own)],['Reading',[L10(p.o*1e3)],[norm],'dots'],['Source, after subtraction',[L10(p.o*1e3)],[Number.isFinite(real)?real:norm],'dots']],{ymin:-180,ymax:-40}),
  plot('Corrections','Step','Level (dBc/Hz)',[['Level',[0,1,2],[raw,raw-10*Math.log10(rbw*neb),norm]]])]};});

/* ---- 05 swept against transformed ---------------------------------------------------------------------- */
E('swept-or-fft','Swept filter or Fourier transform','','The two kinds of analyser answer the same question by opposite means: one filter moved across the band, or the whole band taken at once and transformed. Which is faster depends entirely on the resolution you need.',
's:Span (MHz):10:0.000001:50000;r:Resolution bandwidth (kHz):1:0.0001:10000;S:Sample rate of the digitizer (MSa/s):100:0.1:50000;b:Bits of the digitizer:14:8:16;o:Overlap of the transforms (%):50:0:90;w:Window=Hann|Flat top|Blackman',
 p=>{const span=p.s*1e6,rbw=p.r*1e3,sw=2.5*span/(rbw*rbw);
 const nb={'Hann':1.5,'Flat top':3.77,'Blackman':1.73}[p.w],M=Math.pow(2,Math.ceil(Math.log2(nb*p.S*1e6/rbw)));
 const T=M/(p.S*1e6),fft=T*Math.max(1,Math.ceil(span/(p.S*1e6/2)-1e-9)),faster=fft<sw;
 const dr=6.02*p.b+1.76+10*Math.log10(M/2),rt=p.S*1e6/2;
 return {metrics:[['Sweep time of a swept analyser (ms)',sw*1e3],['Record length for a transform (points)',M],['Time one record covers (ms)',T*1e3],['Time for the transform measurement (ms)',fft*1e3],['After that a new spectrum every (ms)',fft*(1-p.o/100)*1e3],['Faster here',faster?'the transform':'the swept filter'],['Speed advantage (×)',faster?sw/fft:fft/sw],['Dynamic range of the transform (dB)',dr],['Widest span taken at once (MHz)',rt/1e6],['Noise bandwidth of this window (× the bin)',nb]],
 note:`A swept analyser pays the square of the resolution in time; a transform pays only one over the resolution, because every bin is computed at once. ${faster?`Here the transform wins by ${(sw/fft).toFixed(0)} times, which is the usual answer at narrow resolution.`:'Here the sweep wins, because the span is far wider than the digitizer can take in one go and the transform has to step through it anyway.'} The swept instrument keeps two advantages: its span is limited only by its first mixer, and its dynamic range is set by that mixer rather than by a converter — ${dr.toFixed(0)} dB here for the transform, against a hundred or more for a good swept analyser.`,
 plots:[plot('Time against resolution','Resolution bandwidth (log₁₀ Hz)','Time (log₁₀ s)',[['Swept',lin(0,6,200),lin(0,6,200).map(u=>L10(2.5*span/(10**u)**2))],['Transform',lin(0,6,200),lin(0,6,200).map(u=>L10(Math.max(1,Math.ceil(span/rt-1e-9))*nb/(10**u)))],['Now',[L10(rbw)],[L10(faster?fft:sw)],'dots']]),
  plot('Dynamic range of the transform','Record length (log₂ points)','Range (dB)',[['At this converter',lin(8,20,200),lin(8,20,200).map(u=>6.02*p.b+1.76+10*Math.log10(2**u/2))],['Now',[Math.log2(M)],[dr],'dots']])]};});

/* ---- 06 scattering parameters ----------------------------------------------------------------------------- */
E('s-parameters','What the network analyser measures','','Scattering parameters are what is left when you stop trying to measure voltages and currents at a gigahertz and measure waves instead. Two numbers at each port, and everything follows.',
'k:Component=Series resistor|Series inductor|Series capacitor|Shunt resistor|Shunt capacitor|Series resonance to ground;R:Resistance (Ω):50:0.001:100000;L:Inductance (nH):10:0.001:1000000;C:Capacitance (pF):1:0.0001:1000000;f:Frequency (MHz):1000:0.001:200000;Z:Reference impedance (Ω):50:1:1000',
 p=>{const w=TAU*p.f*1e6,Z0=p.Z;
 const Zel=p.k==='Series resistor'?[p.R,0]:p.k==='Series inductor'?[0,w*p.L*1e-9]:p.k==='Series capacitor'?[0,-1/(w*p.C*1e-12)]:p.k==='Series resonance to ground'?[p.R,w*p.L*1e-9-1/(w*p.C*1e-12)]:p.k==='Shunt resistor'?[p.R,0]:[0,-1/(w*p.C*1e-12)];
 const series=p.k.indexOf('Series')===0&&p.k.indexOf('resonance')<0;
 let s11r,s11i,s21r,s21i;
 if(series){const dr=Zel[0]+2*Z0,di=Zel[1],m=dr*dr+di*di;s11r=(Zel[0]*dr+Zel[1]*di)/m;s11i=(Zel[1]*dr-Zel[0]*di)/m;s21r=2*Z0*dr/m;s21i=-2*Z0*di/m;}
 else{const y=[Zel[0]/(Zel[0]**2+Zel[1]**2||1e-30),-Zel[1]/(Zel[0]**2+Zel[1]**2||1e-30)];
  const dr=2+Z0*y[0],di=Z0*y[1],m=dr*dr+di*di;s11r=(-Z0*y[0]*dr-Z0*y[1]*di)/m;s11i=(-Z0*y[1]*dr+Z0*y[0]*di)/m;s21r=2*dr/m;s21i=-2*di/m;}
 const s11=Math.hypot(s11r,s11i),s21=Math.hypot(s21r,s21i),rl=-20*Math.log10(Math.max(s11,1e-9)),il=-20*Math.log10(Math.max(s21,1e-12));
 const vswr=(1+s11)/Math.max(1-s11,1e-9),Zin=[Z0*((1-s11r*s11r-s11i*s11i)/((1-s11r)**2+s11i*s11i)),Z0*(2*s11i/((1-s11r)**2+s11i*s11i))];
 const fs=lin(Math.max(-3,L10(p.f)-3),L10(p.f)+2,200);
 const at=f=>{const ww=TAU*f*1e6,Ze=p.k==='Series resistor'?[p.R,0]:p.k==='Series inductor'?[0,ww*p.L*1e-9]:p.k==='Series capacitor'?[0,-1/(ww*p.C*1e-12)]:p.k==='Series resonance to ground'?[p.R,ww*p.L*1e-9-1/(ww*p.C*1e-12)]:p.k==='Shunt resistor'?[p.R,0]:[0,-1/(ww*p.C*1e-12)];
  if(series){const dr=Ze[0]+2*Z0,di=Ze[1],m=dr*dr+di*di;return [Math.hypot((Ze[0]*dr+Ze[1]*di)/m,(Ze[1]*dr-Ze[0]*di)/m),Math.hypot(2*Z0*dr/m,-2*Z0*di/m)];}
  const y=[Ze[0]/(Ze[0]**2+Ze[1]**2||1e-30),-Ze[1]/(Ze[0]**2+Ze[1]**2||1e-30)],dr=2+Z0*y[0],di=Z0*y[1],m=dr*dr+di*di;
  return [Math.hypot((-Z0*y[0]*dr-Z0*y[1]*di)/m,(-Z0*y[1]*dr+Z0*y[0]*di)/m),Math.hypot(2*dr/m,-2*di/m)];};
 return {metrics:[['Impedance of the element (Ω)',`${QSeq.fmt(Zel[0])} ${Zel[1]>=0?'+':'−'} j${QSeq.fmt(Math.abs(Zel[1]))}`],['Reflection S₁₁',s11],['Return loss (dB)',rl],['Transmission S₂₁ (dB)',-il],['Insertion loss (dB)',il],['Standing wave ratio',vswr],['Impedance looking in (Ω)',`${QSeq.fmt(Zin[0])} ${Zin[1]>=0?'+':'−'} j${QSeq.fmt(Math.abs(Zin[1]))}`],['Power reflected (%)',100*s11*s11],['Power transmitted (%)',100*s21*s21],['Power lost in the element (%)',Math.max(0,100*(1-s11*s11-s21*s21))]],
 note:`S₁₁ is the wave that comes back and S₂₁ the wave that gets through, both as ratios of amplitude, which is why they are quoted in decibels and why the squares add up to one for a lossless part. Here ${(100*s11*s11).toFixed(1)} % is reflected, ${(100*s21*s21).toFixed(1)} % gets through and ${Math.max(0,100*(1-s11*s11-s21*s21)).toFixed(1)} % is absorbed. ${p.k.indexOf('resonance')>0?'At resonance the reactances cancel and only the resistance is left, which is the dip a resonator shows.':'A reactive element reflects rather than absorbs: the power is not lost, it simply never gets in.'}`,
 plots:[plot('Against frequency','Frequency (log₁₀ MHz)','Level (dB)',[['S₁₁',fs,fs.map(u=>20*Math.log10(Math.max(at(10**u)[0],1e-6)))],['S₂₁',fs,fs.map(u=>20*Math.log10(Math.max(at(10**u)[1],1e-6)))],['Now',[L10(p.f)],[20*Math.log10(Math.max(s11,1e-6))],'dots']],{ymin:-60,ymax:5}),
  plot('Reflection on the complex plane','Real part','Imaginary part',[['Unit circle',lin(0,1,200).map(u=>Math.cos(TAU*u)),lin(0,1,200).map(u=>Math.sin(TAU*u)),'dash'],['S₁₁',[s11r],[s11i],'dots']],{ymin:-1.1,ymax:1.1})]};});

/* ---- 07 calibration ------------------------------------------------------------------------------------- */
E('calibration-and-error','What calibration removes, and what it leaves','','A network analyser measures its own cables as eagerly as your device. Calibration subtracts the parts that are repeatable; what is left is the uncertainty, and it is worst where the reflection is smallest.',
'd:Directivity after calibration (dB):40:10:60;s:Source match after calibration (dB):35:10:60;t:Tracking error (dB):0.05:0.001:2;m:Measured return loss of the device (dB):20:0:60;c:Calibration=Full two-port (SOLT)|One-port only|Response only (through);n:Cable flexing between calibration and measurement (°):2:0:30;f:Frequency (MHz):1000:0.001:200000',
 p=>{const q={'Full two-port (SOLT)':1,'One-port only':1.6,'Response only (through)':6}[p.c];
 const D=10**(-p.d/20)*q,S=10**(-p.s/20)*q,G=10**(-p.m/20),flex=Math.abs(Math.sin(p.n*PI/180))*0.5;
 const err=D+G*G*S+G*(10**(p.t/20)-1)+flex*G,hi=-20*Math.log10(Math.max(G-err,1e-9)),lo=-20*Math.log10(Math.min(1,G+err));
 const unc=(hi-lo)/2,floor=-20*Math.log10(Math.max(D,1e-12));
 const x=lin(0,60,200);
 return {metrics:[['Residual directivity',D],['Residual source match',S],['Uncertainty in the reflection',err],['Return loss, upper estimate (dB)',G>err?hi:'no limit: the error is as large as the reflection'],['Return loss, lower estimate (dB)',lo],['Uncertainty on the return loss (dB)',G>err?unc:'not measurable'],['Largest return loss this calibration can measure (dB)',floor],['Contribution of the cable flexing',flex*G],['Change of cable length with that phase (mm)',p.n/360*.66*299792458/(p.f*1e6)*1e3],['Worth re-calibrating',G<=err?'yes: the reflection cannot be measured':unc>1?'yes: the uncertainty is more than a decibel':'no']],
 note:`Three residual errors survive a calibration: directivity, which is a fixed reflection added to everything; source match, which re-reflects what your device returns; and tracking, a scale error. Directivity dominates when the device is well matched, so a 40 dB residual directivity means a 40 dB return loss cannot be measured at all — the instrument is reading itself. ${G<=err?'Here the reflection is lost in the error.':unc>1?`Here the uncertainty is ±${unc.toFixed(1)} dB, which is too much to quote a number from.`:`Here it is ±${unc.toFixed(2)} dB, which is usable.`} ${p.c==='Response only (through)'?'A response calibration removes only the tracking, which is why it is quick and why nobody quotes numbers from it.':''} Flexing the cable after calibration undoes part of it, which is the most common laboratory sin.`,
 plots:[plot('Uncertainty against the device','Return loss of the device (dB)','Uncertainty (dB)',[['This calibration',x,x.map(u=>{const g=10**(-u/20),e=D+g*g*S+g*(10**(p.t/20)-1)+flex*g;return (-20*Math.log10(Math.max(g-e,1e-9))+20*Math.log10(Math.min(1,g+e)))/2;})],['One decibel',[0,60],[1,1],'dash'],...(G>err?[['Now',[p.m],[unc],'dots']]:[])],{ymin:0,ymax:Math.min(20,Math.max(3,3*Math.min(unc,20)))}),
  plot('Where the error comes from','Term','Contribution to the reflection',[['Contribution',[0,1,2,3],[D,G*G*S,G*(10**(p.t/20)-1),flex*G]]],{ymin:0})]};});

/* ---- 08 reading a reflection ------------------------------------------------------------------------------ */
E('reading-a-reflection','Reading an impedance off a reflection','','The reflection coefficient is the impedance in disguise. Reading it back, and seeing what one series or shunt element would do, is the whole of matching on a bench.',
'r:Resistance of the load (Ω):25:0.01:10000;x:Reactance of the load (Ω):-30:-5000:5000;Z:Reference impedance (Ω):50:1:1000;f:Frequency (MHz):1000:0.001:200000;k:Add=Nothing|Series inductor|Series capacitor|Shunt inductor|Shunt capacitor;v:Value of that element (nH or pF):8:0.001:100000',
 p=>{const Z0=p.Z,w=TAU*p.f*1e6;
 let R=p.r,X=p.x;
 if(p.k==='Series inductor')X+=w*p.v*1e-9;else if(p.k==='Series capacitor')X-=1/(w*p.v*1e-12);
 else if(p.k!=='Nothing'){const B=p.k==='Shunt capacitor'?w*p.v*1e-12:-1/(w*p.v*1e-9),g=R/(R*R+X*X),b=-X/(R*R+X*X)+B,m=g*g+b*b;R=g/m;X=-b/m;}
 const dr=R+Z0,di=X,m=dr*dr+di*di,gr=(R*R-Z0*Z0+X*X)/m,gi=2*X*Z0/m,G=Math.hypot(gr,gi);
 const vswr=(1+G)/Math.max(1-G,1e-9),rl=-20*Math.log10(Math.max(G,1e-12)),ml=-10*Math.log10(Math.max(1-G*G,1e-12));
 const q=Math.abs(X)/Math.max(R,1e-9),need=Math.sqrt(Math.max(0,Z0/Math.max(p.r,1e-9)-1));
 const circle=lin(0,1,200);
 return {metrics:[['Impedance now (Ω)',`${QSeq.fmt(R)} ${X>=0?'+':'−'} j${QSeq.fmt(Math.abs(X))}`],['Reflection coefficient',G],['Phase of the reflection (°)',Math.atan2(gi,gr)*180/PI],['Return loss (dB)',rl],['Standing wave ratio',vswr],['Mismatch loss (dB)',ml],['Power reflected (%)',100*G*G],['Reactance to tune out (Ω)',-X],['Transformation ratio still needed',Z0/Math.max(R,1e-9)]],
 note:`A reflection of ${G.toFixed(3)} at ${(Math.atan2(gi,gr)*180/PI).toFixed(0)}° is ${QSeq.fmt(R)} ${X>=0?'+':'−'} j${QSeq.fmt(Math.abs(X))} Ω and nothing else: the two descriptions carry exactly the same information, which is why a Smith chart is a map between them. ${Math.abs(X)>Math.abs(R)/10?`There is ${Math.abs(X).toFixed(1)} Ω of reactance left, and tuning it out with the opposite element is the first step of any match.`:'The reactance is nearly gone; what remains is a resistance transformation.'} ${Math.abs(R-Z0)/Z0>.1?`The resistance is ${(R/Z0).toFixed(2)} times the reference, so a transformer, a quarter-wave section or an L network is still needed.`:'The resistance is already close to the reference, so the match is nearly done.'}`,
 plots:[plot('On the reflection plane','Real part','Imaginary part',[['Unit circle',circle.map(u=>Math.cos(TAU*u)),circle.map(u=>Math.sin(TAU*u)),'dash'],['Constant standing wave ratio',circle.map(u=>G*Math.cos(TAU*u)),circle.map(u=>G*Math.sin(TAU*u))],['This load',[gr],[gi],'dots']],{ymin:-1.1,ymax:1.1}),
  plot('Return loss against the resistance','Resistance (log₁₀ Ω)','Return loss (dB)',[['With this reactance',lin(-1,4,200),lin(-1,4,200).map(u=>{const rr=10**u,mm=(rr+Z0)**2+X*X;return -20*Math.log10(Math.max(Math.hypot((rr*rr-Z0*Z0+X*X)/mm,2*X*Z0/mm),1e-9));})],['Now',[L10(R)],[rl],'dots']])]};});

/* ---- 09 the coupling of a resonator ------------------------------------------------------------------------- */
E('resonator-coupling','Reading a resonator off its dip','','The dip a resonator makes in a reflection measurement carries three numbers: where it resonates, how sharp it is, and how hard it is coupled. All three come off the screen in a minute.',
'f:Resonance (GHz):9.5:0.001:300;Q:Unloaded quality factor:3000:1:1000000;b:Coupling coefficient:1.2:0.001:1000;s:Span of the sweep (MHz):100:0.001:10000;n:Noise on the trace (dB):0.02:0:3;c:What you are after=Pulsed work (short dead time)|Continuous wave (best sensitivity)',
 p=>{const f0=p.f*1e9,Qu=p.Q,b=p.b,Ql=Qu/(1+b),dip=Math.abs((b-1)/(b+1));
 const back=D=>{const r=10**(-Math.max(D,0)/20);return b>=1?(1+r)/(1-r):(1-r)/(1+r);};
 const S=f=>{const x=2*Ql*(f-f0)/f0;return Math.hypot(b-1,x)/Math.hypot(b+1,x);};
 const depth=-20*Math.log10(Math.max(dip,1e-3)),bw=f0/Ql,ring=Ql/(PI*f0);
 const state=Math.abs(b-1)<.05?'critically coupled: everything goes in':b>1?'overcoupled: some comes straight back, and the resonator empties fast':'undercoupled: most of it comes back';
 const want=p.c.indexOf('Pulsed')===0?'overcouple to about 3 to 10, trading signal for dead time':'couple critically, which puts the most power in the sample';
 const fs=lin(f0-p.s*1e6/2,f0+p.s*1e6/2,400);
 return {metrics:[['Loaded quality factor',Ql],['Unloaded quality factor',Qu],['Coupling coefficient',b],['Depth of the dip (dB)',depth],['Width of the dip (MHz)',bw/1e6],['State',state],['Ring-down (ns)',ring*1e9],['Power absorbed at resonance (%)',100*(1-dip*dip)],['Half width from the dip, at 3 dB (MHz)',bw/1e6/2],['Coupling read from the dip, with the noise on it',depth>p.n?`${QSeq.fmt(Math.min(back(depth-p.n),back(depth+p.n)))} to ${QSeq.fmt(Math.max(back(depth-p.n),back(depth+p.n)))}`:'the noise hides the dip']],
 note:`A reflection dip of ${depth.toFixed(1)} dB and a width of ${QSeq.fmt(bw/1e6)} MHz say the loaded quality factor is ${QSeq.fmt(Ql)} and the coupling is ${QSeq.fmt(b)}: ${state}. The unloaded value, ${QSeq.fmt(Qu)}, is the loaded one times one plus the coupling. For your purpose you should ${want}. Note that the dip alone cannot tell overcoupling from undercoupling — both give the same depth — and the usual way to settle it is to watch which way the phase turns, or to push the coupler and see which way the dip moves.`,
 plots:[plot('The dip','Frequency (GHz)','Reflection (dB)',[['|S₁₁|',fs.map(v=>v/1e9),fs.map(v=>20*Math.log10(Math.max(S(v),1e-6)))],['Resonance',[f0/1e9,f0/1e9],[-Math.max(depth+5,10),0],'dash']],{ymax:1}),
  plot('Depth and dead time against coupling','Coupling coefficient (log₁₀)','Value',[['Depth of the dip (dB)',lin(-2,2,200),lin(-2,2,200).map(u=>-20*Math.log10(Math.max(Math.abs((10**u-1)/(10**u+1)),1e-3)))],['Ring-down (ns)',lin(-2,2,200),lin(-2,2,200).map(u=>1e9*(Qu/(1+10**u))/(PI*f0))],['Now',[L10(b)],[depth],'dots']])]};});

/* ---- 10 finding a fault in time --------------------------------------------------------------------------- */
E('time-domain-gating','Finding the fault, and gating it out','','Transform a swept reflection into time and the cable lays itself out along the axis: every connector, bend and break at its own distance. Resolution comes from the span, and range from the step.',
'F:Frequency span of the sweep (GHz):10:0.001:100;n#:Points in the sweep:401:51:32001;v:Velocity factor of the cable (%):66:30:99;d:Distance to the fault (m):3:0.001:1000;r:Size of the fault (reflection):0.1:0.0001:1;l:Loss of the cable (dB/m):0.2:0:10;g:Gate=Off|Around the fault|Everything but the fault',
 p=>{const span=p.F*1e9,v=p.v/100*299792458,res=v/(2*span),rng=(p.n-1)*v/(2*span),t=2*p.d/v;
 const att=10**(-p.l*p.d/10),seen=p.r*att,ok=p.d<rng;
 const n=800,ts=lin(0,Math.min(2*rng/v*1,Math.max(4*t,1e-9)),n);
 const pulse=(x,c,a)=>a*Math.exp(-(((x-c)/(res/v/1.6))**2));
 const tr=ts.map(x=>pulse(x,0,.02)+pulse(x,t,seen)+pulse(x,2*t,seen*seen*.5));
 const gated=ts.map((x,i)=>p.g==='Off'?tr[i]:p.g==='Around the fault'?(Math.abs(x-t)<res/v*1.5?tr[i]:0):(Math.abs(x-t)<res/v*1.5?0:tr[i]));
 return {metrics:[['Resolution in distance (mm)',res*1e3],['Unambiguous range (m)',rng],['Fault within range',ok?'yes':'no: it will appear folded back'],['Time to the fault and back (ns)',t*1e9],['Reflection at the fault',p.r],['What you measure after the cable loss',seen],['Error if the loss is ignored (dB)',-20*Math.log10(Math.max(att,1e-9))],['Step between points (MHz)',span/(p.n-1)/1e6],['Span needed for 10 mm resolution (GHz)',v/(2*.01)/1e9]],
 note:`The width of a feature in time is one over the frequency span, so ${QSeq.fmt(p.F)} GHz of sweep resolves ${QSeq.fmt(res*1e3)} mm, and the unambiguous range is set by the step between points: ${QSeq.fmt(rng)} m here. ${ok?'The fault is inside that range and appears at its true distance.':'The fault is beyond the range and will appear folded back to a wrong, shorter distance — the usual cause of a phantom fault.'} The cable loss attenuates the echo twice, so a distant fault always reads smaller than it is, by ${(-20*Math.log10(Math.max(att,1e-9))).toFixed(1)} dB here. ${p.g!=='Off'?'Gating keeps only the part of the time record you want and transforms it back, which is how a connector is removed from a measurement — honest as long as nothing you keep overlaps what you threw away.':''}`,
 plots:[plot('The cable in time','Time (ns)','Reflection',[['Measured',ts.map(x=>x*1e9),tr],['After gating',ts.map(x=>x*1e9),gated]],{ymin:0}),
  plot('Resolution against span','Span (log₁₀ GHz)','Resolution (log₁₀ mm)',[['This cable',lin(-3,2,200),lin(-3,2,200).map(u=>L10(1e3*v/(2*10**u*1e9)))],['Now',[L10(p.F)],[L10(res*1e3)],'dots']])]};});

/* ---- 11 group delay --------------------------------------------------------------------------------------- */
E('group-delay','Group delay and what it does to a pulse','','Phase shift matters little; its slope matters a great deal. Group delay is that slope, and a filter or a resonator that holds different frequencies for different times will reshape every pulse that passes.',
'Q:Quality factor of the resonator:1000:1:1000000;f:Resonance (GHz):9.5:0.001:300;o:Offset from resonance (MHz):0:-10000:10000;a:Aperture of the measurement (MHz):1:0.0001:1000;w:Length of the pulse (ns):50:0.1:100000;k:Device=Resonator|Cable, 10 m|Filter, 5 poles',
 p=>{const f0=p.f*1e9,Q=p.Q,w=TAU*(f0+p.o*1e6);
 const tauRes=f=>{const d=2*Q*(f-f0)/f0;return (2*Q/(TAU*f0))/(1+d*d);};
 const cab=p.k.startsWith('Cable'),res=p.k==='Resonator';
  /* Butterworth band-pass of five poles with the same 3 dB width f0/Q; one pole would give the resonator */
  const tauFil=f=>{const x=Math.abs(2*Q*(f-f0)/f0);let s=0;for(let m=0;m<5;m++)s+=(x>1?x**(2*m-10):x**(2*m))/Math.sin((2*m+1)*PI/10);return s/(x>1?1+x**-10:1+x**10)*Q/(PI*f0);};
  const tauAt=f=>cab?10/(.66*299792458):res?tauRes(f):tauFil(f),tau=tauAt(f0+p.o*1e6);
 const bw=f0/Q,pulseBw=1/(p.w*1e-9),over=!cab&&pulseBw>bw,mem=cab?0:res?tau:1/bw,stretch=Math.sqrt(1+(mem*pulseBw)**2);
 const ap=p.a*1e6,fine=cab||ap<bw/5;
 const fs=lin(f0-5*bw,f0+5*bw,300);
 return {metrics:[['Group delay here (ns)',tau*1e9],['At resonance (ns)',tauAt(f0)*1e9],['Bandwidth of the device (MHz)',cab?'far wider than the pulse':bw/1e6],['Bandwidth of the pulse (MHz)',pulseBw/1e6],['The pulse is wider than the device',over?'yes: it will be filtered and stretched':'no'],['Pulse length after the device (ns)',p.w*stretch],['Stretching (×)',stretch],['Aperture fine enough to see the shape',fine?'yes':'no: the aperture smooths away the structure'],...(res?[['Ring-down, which is the same number (ns)',Q/(PI*f0)*1e9]]:[])],
 note:`Group delay is minus the slope of the phase, and for a resonator at its centre it is twice the quality factor over the angular frequency — the same ring-down time that costs you dead time, seen from the frequency side. ${over?`The pulse here is ${(pulseBw/bw).toFixed(1)} times wider than the ${res?'resonator':'filter'}, so its edges are cut and it leaves ${stretch.toFixed(2)} times longer than it arrived.`:'The pulse is narrower than the device, so it passes with its shape intact and simply arrives late.'} A measurement of group delay has an aperture, and an aperture wider than the feature smooths it away: ${fine?'this one is fine enough.':'this one is too wide to see the shape of this resonance.'}`,
 plots:[plot('Group delay against frequency','Frequency (GHz)','Group delay (ns)',[['This device',fs.map(v=>v/1e9),fs.map(v=>tauAt(v)*1e9)],['Now',[(f0+p.o*1e6)/1e9],[tau*1e9],'dots']]),
  plot('Pulse stretching against length','Pulse length (log₁₀ ns)','Stretching (×)',[['Through this device',lin(-1,4,200),lin(-1,4,200).map(u=>Math.sqrt(1+(mem/(10**u*1e-9))**2))],['Now',[L10(p.w)],[stretch],'dots']],{ymin:1,ymax:Math.min(20,Math.max(2,2*stretch))})]};});
})();
