/* Known results for the Laboratory Instruments Academy. Run: node self-test.js [module] */
require('../spin-academy/academy-test.js')(__dirname,['scope','pulses','amplifiers','sources','analysers','shielding','spectrometer'],'instr',({run,metric,near,ok,T:each})=>{
 const T=(id,f)=>each(id,()=>f(id)),SUP={'⁻':'-','⁰':0,'¹':1,'²':2,'³':3,'⁴':4,'⁵':5,'⁶':6,'⁷':7,'⁸':8,'⁹':9};
 const num=v=>{if(typeof v==='number')return v;const m=/^\s*([−-]?[\d.]+)(?: × 10([⁻⁰¹²³⁴⁵⁶⁷⁸⁹]+))?/.exec(v);if(!m)throw Error('no number: '+v);return +m[1].replace('−','-')*(m[2]?10**+[...m[2]].map(c=>SUP[c]).join(''):1);};
 const q=(id,o,k)=>num(metric(run(id,o),k)),s=(id,o,k)=>metric(run(id,o),k);
 const rel=(n,a,b,t=.02)=>near(n,a/b,1,t),PI=Math.PI,TAU=2*PI,kB=1.380649e-23,c=299792458;

 T('bandwidth-risetime',id=>{
  rel('Gaussian scope rise 0.34/B',q(id,{B:100},'Rise time of the scope alone'),.3397/100e6*1e9,1e-3);
  rel('rise times add in quadrature',q(id,{B:100,t:2},'Rise time you measure'),Math.hypot(2,3.397),.02);
  rel('−3 dB exactly at the bandwidth',q(id,{B:100,f:100},'Amplitude of the sine on the screen'),100/Math.SQRT2,1e-3);
  near('and that is −3.01 dB',q(id,{B:100,f:100},'Error of the sine amplitude'),-3.0103,.01);
  rel('single pole: 0.35 / B',q(id,{B:100,r:'Single pole (analogue scope)'},'Rise time of the scope alone'),3.497,.01);
  rel('single pole is −3 dB at B too',q(id,{B:100,f:100,r:'Single pole (analogue scope)'},'Amplitude of the sine'),100/Math.SQRT2,1e-3);
  ok('a sharp cut-off overshoots by about 9 %',Math.abs(q(id,{B:100,t:.02,r:'Flat to the cut-off (sharp filter)'},'Overshoot on the screen')-9)<2);
  ok('a Gaussian response does not overshoot',q(id,{B:100,t:.02},'Overshoot on the screen')<.1);
  rel('a tenfold bandwidth is a tenfold shorter rise',q(id,{B:1000},'Rise time of the scope alone'),q(id,{B:100},'Rise time of the scope alone')/10,1e-6);});

 T('probe-loading',id=>{
  rel('tip reactance 1 / 2πfC',q(id,{C:10,f:10,R:10},'Of that, from the capacitance'),1/(TAU*10e6*10e-12),1e-3);
  rel('bandwidth 1 / 2πRC',q(id,{C:10,S:1000},'Bandwidth of the measurement'),1/(TAU*1000*10e-12)/1e6,1e-3);
  rel('amplitude of the divider',q(id,{C:10,S:1000,f:10,R:10},'Amplitude you measure'),100/Math.hypot(1+1000/1e7,TAU*10e6*10e-12*1000),1e-3);
  rel('direct current V/R at 1 V',q(id,{R:10},'Direct current drawn'),1e6/1e7,1e-6);
  rel('resonance pulled by √(C₀/(C₀+C))',1+q(id,{C:10,f:10,L:1},'Shift of the resonance')/100,Math.sqrt(1/(1+10e-12*TAU*TAU*1e14*1e-6)),.05);
  ok('a smaller tip pulls it less',Math.abs(q(id,{C:1},'Shift of the resonance'))<Math.abs(q(id,{C:10},'Shift of the resonance')));
  ok('a smaller tip keeps more of the amplitude',q(id,{R:1,C:1},'Amplitude you measure')>q(id,{R:1,C:50},'Amplitude you measure'));});

 T('probe-compensation',id=>{
  near('matched when R₁C₁ = R₂C₂',q(id,{c:15,R:9,r:1,i:135},'Error of the step height'),0,1e-6);
  rel('the compensation capacitor it asks for',q(id,{R:9,r:1,i:135},'Compensation capacitor'),135/9,1e-6);
  rel('ten to one at direct current',q(id,{R:9,r:1},'Attenuation at direct current'),10,1e-9);
  rel('capacitive division at the first instant',q(id,{c:30,i:135},'Division at the first instant'),(30+135)/30,1e-6);
  rel('droop time constant (R₁∥R₂)(C₁+C₂)',q(id,{c:15,R:9,r:1,i:135},'Time constant of the droop'),9e6*1e6/1e7*150e-12*1e6,1e-6);
  ok('over-compensation overshoots',s(id,{c:30},'State').indexOf('over-')===0);
  ok('under-compensation droops',s(id,{c:5},'State').indexOf('under-')===0);
  ok('and only the match is flat at 1 MHz',Math.abs(q(id,{c:15},'Amplitude error at 1 MHz'))<1e-6&&q(id,{c:30},'Amplitude error at 1 MHz')>1);});

 T('termination-reflection',id=>{
  rel('open end reflects everything',q(id,{l:'Open end'},'Reflection at the load'),1,1e-6);
  near('a short reflects everything, inverted',q(id,{l:'Short circuit'},'Reflection at the load'),-1,1e-4);
  near('a matched load reflects nothing',q(id,{l:'Scope at 50 Ω'},'Reflection at the load'),0,1e-9);
  rel('round trip 2l / v',q(id,{L:1,v:66},'There and back again'),2/(.66*c)*1e9,1e-6);
  rel('a matched source and an open end double the step',q(id,{s:50,l:'Open end'},'Height of the first step'),100,1e-3);
  near('with a matched source nothing comes back',q(id,{s:50,l:'Open end'},'Height of the first echo'),0,1e-6);
  ok('a mismatched source rings for many bounces',q(id,{s:1000,l:'Open end'},'Visible bounces')>10);
  ok('a terminated line shows the pulse once',q(id,{l:'Scope at 50 Ω'},'Visible bounces')===0);});

 T('sampling-aliasing',id=>{
  rel('90 MHz at 100 MSa/s comes back as 10',q(id,{f:90,S:100},'What appears on the screen'),10,1e-6);
  rel('samples per period',q(id,{f:10,S:100},'Samples per period'),10,1e-9);
  rel('Nyquist is half the sample rate',q(id,{S:100},'Nyquist frequency'),50,1e-9);
  ok('below Nyquist nothing is folded',s(id,{f:10,S:100},'Aliased').indexOf('no')===0);
  ok('above it the frequency is wrong',s(id,{f:90,S:100},'Aliased').indexOf('yes')===0);
  rel('straight lines lose the peak',q(id,{f:25,S:100},'Worst peak error with straight lines'),100*(1-Math.cos(PI/4)),1e-6);
  ok('sine interpolation finds the peak',q(id,{f:10,S:100,i:'Sine (sin x / x)'},'Tallest point of the reconstruction')>97);
  ok('straight lines do not',q(id,{f:20,S:100,i:'Straight lines'},'Tallest point of the reconstruction')<q(id,{f:20,S:100,i:'Sine (sin x / x)'},'Tallest point of the reconstruction'));});

 T('vertical-resolution',id=>{
  rel('eight divisions of screen',q(id,{d:.5},'Full screen'),4,1e-9);
  rel('one step is the screen over 2ᴺ',q(id,{d:.5,b:8},'One step of the converter'),4/256*1e3,1e-9);
  rel('6.02 N + 1.76 dB',q(id,{b:8},'Signal to noise of a full-screen sine'),6.02*8+1.76,1e-9);
  rel('quantization noise is one step over √12',q(id,{d:.5,b:8},'Noise of one step alone'),4/256/Math.sqrt(12)*1e3,1e-6);
  rel('half the screen costs 6 dB',q(id,{d:.5,A:1,b:8},'Signal to noise of this signal'),6.02*8+1.76+20*Math.log10(.5),1e-6);
  ok('a quiet signal cannot be averaged into more bits',s(id,{N:0},'Averaging helps').indexOf('no')===0);
  ok('with a step of noise it can',s(id,{N:20,d:.5,n:256},'Averaging helps').indexOf('yes')===0);
  ok('and that is four more bits for 256 sweeps',Math.abs(q(id,{N:20,d:.5,b:8,n:256},'Bits after averaging')-12)<1e-6);
  ok('a signal taller than the screen clips',s(id,{A:10,d:.5},'Clipped').indexOf('yes')===0);});

 T('trigger-jitter',id=>{
  rel('jitter is noise over slew rate',q(id,{N:5,A:1,t:2,s:'The fast edge'},'Jitter from the noise'),5e-3/(.8/2e-9)*1e12,1e-6);
  rel('a sine slews at 2πfA',q(id,{A:1,f:10,s:'A slow sine'},'Slew rate at the trigger point'),TAU*10e6*1/1e9,1e-9);
  rel('noise and the scope add in quadrature',q(id,{N:5,j:50,A:1,t:2},'Total jitter'),Math.hypot(12.5,50),1e-6);
  rel('the averaged edge is longer by 2.56 σ',q(id,{N:5,j:0,A:1,t:2},'Rise time of the averaged edge'),Math.hypot(2,2.5631*12.5e-3),1e-6);
  ok('a shallow crossing jitters more',q(id,{s:'A slow sine'},'Jitter from the noise')>q(id,{s:'The fast edge'},'Jitter from the noise'));
  rel('averaging cuts amplitude noise as √N',q(id,{N:16,n:64},'Noise after averaging'),2,1e-9);
  ok('but not the jitter',q(id,{N:5,n:1},'Total jitter')===q(id,{N:5,n:4096},'Total jitter'));});

 T('averaging-and-drift',id=>{
  rel('random noise falls as √N',q(id,{N:10,m:0,n:100},'Random noise left'),1,1e-9);
  rel('which is 10 log N decibels',q(id,{N:10,m:0,n:100},'Improvement'),20,1e-6);
  rel('time is N over the repetition rate',q(id,{n:1000,r:1000},'Time it takes'),1,1e-9);
  ok('interference locked to the trigger survives',s(id,{r:50,m:5,n:1024},'The 50 Hz interference').indexOf('stays')>0);
  ok('interference that is not locked averages away',s(id,{r:1000,m:5,n:1024},'The 50 Hz interference').indexOf('away')>0);
  near('and falls as the sum of a turning phasor',q(id,{r:1000,N:10,m:10,n:100},'Noise after'),Math.hypot(1,10/(100*Math.sin(Math.PI*.05))),1e-6);
  ok('sweeps that come too fast keep the hum',s(id,{r:1000000,m:5,n:16,t:.5},'The 50 Hz interference').indexOf('stays')===0);
  ok('drift costs amplitude',q(id,{d:100,n:1024,t:1000},'Amplitude lost to drift')>0);
  near('a mean lags by half the drift',q(id,{d:100,n:1025},'Amplitude lost to drift'),100*100e-6*512,1e-9);
  near('a stable signal loses none',q(id,{d:0},'Amplitude lost to drift'),0,1e-12);});

 T('scope-noise-floor',id=>{
  rel('noise bandwidth is 1.57 B for one pole',q(id,{B:200,L:'Off'},'Noise bandwidth'),314,1e-6);
  rel('amplifier noise is density times √bandwidth',q(id,{e:25,B:200,L:'Off'},'Noise of the amplifier'),25e-9*Math.sqrt(1.57*200e6)*1e6,1e-6);
  rel('Johnson noise of the source',q(id,{R:1e6,T:293,B:200,L:'Off'},'Johnson noise of the source'),Math.sqrt(4*kB*293*1e6*1.57*200e6)*1e6,1e-6);
  rel('the trace is about 6.6 σ thick',q(id,{},'Thickness of the trace'),6.6*q(id,{},'Total noise on the screen'),1e-6);
  rel('the 20 MHz limit cuts it by √10',q(id,{B:200,L:'20 MHz',R:1},'Total noise on the screen'),q(id,{B:200,L:'Off',R:1},'Total noise on the screen')/Math.sqrt(10),.02);
  rel('averaging cuts it as √N',q(id,{n:100,R:1},'Total noise on the screen'),q(id,{n:1,R:1},'Total noise on the screen')/10,1e-6);});

 T('ground-lead-ringing',id=>{
  rel('a nanohenry per millimetre',q(id,{l:150},'Inductance of the ground connection'),150,1e-9);
  rel('rings at 1 / 2π√(LC)',q(id,{l:150,C:10},'Ring frequency'),1/(TAU*Math.sqrt(150e-9*10e-12))/1e6,1e-6);
  rel('quality factor √(L/C) / R',q(id,{l:150,C:10,R:25},'Quality factor of the ring'),Math.sqrt(150e-9/10e-12)/25,1e-6);
  rel('a shorter lead moves it up as √L',q(id,{l:6,C:10},'Ring frequency'),q(id,{l:150,C:10},'Ring frequency')*5,1e-6);
  ok('and rings much less',q(id,{l:6},'Overshoot')<q(id,{l:150},'Overshoot')/10);
  ok('a damped probe hardly rings at all',q(id,{R:500},'Overshoot')<1);
  ok('a slow edge does not excite it',s(id,{t:100},'Edge is fast enough to ring it').indexOf('no')===0);});

 T('differential-measurement',id=>{
  rel('one per cent of mismatch is 40 dB',q(id,{m:1},'Common-mode rejection'),40,1e-6);
  rel('what leaks is the common mode over the rejection',q(id,{m:1,M:10},'Common mode that leaks through'),100,1e-6);
  rel('and the error is that over the signal',q(id,{m:1,M:10,D:50},'Error of the differential reading'),200,1e-6);
  ok('a differential probe rejects far better',q(id,{k:'Differential probe'},'Common-mode rejection')>q(id,{k:'Two channels, A − B',m:1},'Common-mode rejection'));
  ok('and less well as the frequency rises',q(id,{k:'Differential probe',f:1e7},'Common-mode rejection')<q(id,{k:'Differential probe',f:1},'Common-mode rejection'));
  rel('a ground clip drives V / R round the loop',q(id,{k:'One probe, ground clip on the node',M:10,L:.5},'Current driven round the ground loop'),20,1e-9);
  ok('which is never safe',s(id,{k:'One probe, ground clip on the node'},'Safe').indexOf('no')===0);
  near('subtracting two channels drives nothing',q(id,{k:'Two channels, A − B'},'Current driven round the ground loop'),0,1e-12);});

 T('scope-fft',id=>{
  rel('resolution is the sample rate over the points',q(id,{S:100,M:4096},'Resolution bandwidth'),100e6/4096/1e3,1e-9);
  rel('the record covers M / fs',q(id,{S:100,M:4096},'Time the record covers'),4096/100e6*1e6,1e-9);
  rel('the span is half the sample rate',q(id,{S:100},'Frequency span'),50,1e-9);
  rel('two tones apart by Δf / resolution',q(id,{S:100,M:4096,s:200},'The two tones are apart by'),200e3/(100e6/4096),1e-6);
  ok('a rectangular window leaks 13 dB down',Math.abs(q(id,{w:'None (rectangle)'},'Highest side lobe')+13.3)<.1);
  ok('a Blackman window leaks far less',q(id,{w:'Blackman'},'Highest side lobe')<-50);
  ok('a flat top window reads amplitude correctly',Math.abs(q(id,{w:'Flat top'},'Worst amplitude error'))<.1);
  ok('a longer record separates closer tones',q(id,{M:65536},'Resolution bandwidth')<q(id,{M:4096},'Resolution bandwidth'));
  near('the floor is the signal to noise plus the processing gain',q(id,{b:8,M:4096,w:'None (rectangle)'},'Noise floor from the converter'),-(49.93+10*Math.log10(2048)),.1);
  ok('more bits lower the floor',q(id,{b:12},'Noise floor from the converter')<q(id,{b:8},'Noise floor from the converter'));});

 /* ---- pulse generation ------------------------------------------------------------------------ */
 T('generator-rise-time',id=>{
  rel('the rule of thumb is 0.35 over the bandwidth',q(id,{B:250},'Rule of thumb, 0.35 / bandwidth (ns)'),.35/250e6*1e9,1e-6);
  ok('a generator with overshoot is faster than the rule',q(id,{B:250,o:3},'Rise time of the generator (ns)')<q(id,{B:250,o:3},'Rule of thumb, 0.35 / bandwidth (ns)')*1.2);
  rel('amplitude into a matched load is as set',q(id,{A:5,Z:50,L:50},'Amplitude into this load (V)'),5,1e-9);
  rel('into an open circuit it doubles',q(id,{A:5,Z:50,L:50},'Amplitude into an open circuit (V)'),10,1e-9);
  rel('a high load gives nearly twice',q(id,{A:5,Z:50,L:1e6},'Amplitude into this load (V)'),10*1e6/(1e6+50),1e-6);
  ok('more overshoot means more ringing to settle',q(id,{o:10},'Settles to 1 % after (ns)')>q(id,{o:1},'Settles to 1 % after (ns)'));
  ok('a wider generator makes shorter flat-topped pulses',q(id,{B:1000},'Shortest pulse with a flat top (ns)')<q(id,{B:100},'Shortest pulse with a flat top (ns)'));});

 T('pulse-shaping',id=>{
  rel('a rectangle has area A times width',q(id,{k:'Rectangular',w:100,A:1},'Area of the pulse (V ns)'),100,.02);
  rel('twice the amplitude doubles it',q(id,{k:'Rectangular',w:100,A:2},'Area of the pulse (V ns)'),200,.02);
  ok('the null of the truncated sinc lies outside its band',q(id,{k:'Sinc-shaped (truncated)'},'First null of the spectrum (MHz)')>q(id,{k:'Sinc-shaped (truncated)'},'Bandwidth at −3 dB (MHz)')/2);
  rel('a rectangle is the reference energy',q(id,{k:'Rectangular'},'Energy, relative to a rectangle of the same height'),1,.02);
  near('a rectangle has bandwidth times length of 0.886',q(id,{k:'Rectangular',w:100},'Bandwidth × length'),.8859,.002);
  near('a carrier does not change the bandwidth',q(id,{k:'Rectangular',w:100,f:100},'Bandwidth × length'),.8859,.002);
  ok('a Gaussian has no side lobes worth the name',q(id,{k:'Gaussian'},'Highest side lobe (dB)')<-30);
  ok('a rectangle leaks at 13 dB',Math.abs(q(id,{k:'Rectangular'},'Highest side lobe (dB)')+13.3)<1.5);
  rel('a rectangle nulls at 1 / T',q(id,{k:'Rectangular',w:100},'First null of the spectrum (MHz)'),1e3/100,.05);
  ok('a shaped pulse needs more amplitude for the same area',q(id,{k:'Gaussian'},'Amplitude needed for the same area as a rectangle (×)')>1);
  ok('a longer pulse is narrower in frequency',q(id,{w:1000},'Bandwidth at −3 dB (MHz)')<q(id,{w:100},'Bandwidth at −3 dB (MHz)'));});

 T('timing-jitter-sources',id=>{
  rel('jitter along a delay adds in quadrature',q(id,{r:2,a:50,D:100},'Random jitter, rms (ps)'),Math.hypot(2,50e-15*Math.sqrt(100)*1e12),.02);
  ok('a longer delay accumulates more',q(id,{D:1000},'Of that, accumulated along the delay (ps)')>q(id,{D:100},'Of that, accumulated along the delay (ps)'));
  rel('deterministic jitter is peak to peak as set',q(id,{d:40},'Deterministic jitter, peak to peak (ps)'),40,1e-9);
  ok('a tighter error rate needs a wider eye',q(id,{b:'1e-15'},'Total jitter at this error rate (ps)')>q(id,{b:'1e-6'},'Total jitter at this error rate (ps)'));
  ok('more edges show a wider spread',q(id,{n:1e6},'Widest spread in this many edges (ps)')>q(id,{n:100},'Widest spread in this many edges (ps)'));
  ok('random and deterministic both enter the total',q(id,{r:20,d:0},'Total jitter at this error rate (ps)')>q(id,{r:2,d:0},'Total jitter at this error rate (ps)'));});

 T('delay-and-skew',id=>{
  ok('the channel that arrives early gets the cable',/^lengthen B/.test(s(id,{l:3},'What to do'))&&/^lengthen A/.test(s(id,{},'What to do')));
  rel('delay per metre is one over the velocity',q(id,{v:66},'Delay per metre of cable (ns)'),1/(.66*c)*1e9,1e-6);
  rel('a tenth of a metre of difference is 0.5 ns',q(id,{l:2,m:2.1,v:66,g:2,G:2},'Skew between them (ps)'),.1/(.66*c)*1e12,.01);
  near('equal paths have no skew',q(id,{l:2,m:2,g:2,G:2},'Skew between them (ps)'),0,1e-9);
  ok('a gate delay shows up as skew',Math.abs(q(id,{l:2,m:2,g:2,G:3},'Skew between them (ps)'))>900);
  ok('a large skew fails the tolerance',s(id,{l:2,m:4,t:.1},'Within tolerance').indexOf('no')===0);
  ok('and the cure is cable on the early channel',q(id,{l:2,m:4},'Cable to add to the early channel (mm)')>0);});

 T('duty-cycle-and-droop',id=>{
  rel('duty cycle is width times rate',q(id,{w:10,R:1000},'Duty cycle (%)'),100*10e-6*1000,1e-6);
  rel('droop over a pulse is one less exp of t over the time constant',q(id,{w:10,f:10},'Droop over the pulse (%)'),100*(1-Math.exp(-10e-6*TAU*10)),.02);
  rel('the time constant is one over two pi times the corner',q(id,{f:10},'Time constant of the coupling (µs)'),1e6/(TAU*10),1e-6);
  ok('a lower corner droops less',q(id,{f:.1},'Droop over the pulse (%)')<q(id,{f:100},'Droop over the pulse (%)'));
  rel('average power is peak times duty',q(id,{P:100,w:10,R:1000},'Average power (W)'),100*10e-6*1000,1e-6);
  near('a slow coupling puts the baseline at minus amplitude times duty',q(id,{w:100,R:2500,f:.001,A:1},'Baseline between pulses (mV)'),-250,.5);
  ok('the baseline sits below zero between pulses',q(id,{w:10,R:1000},'Baseline between pulses (mV)')<=0);});

 T('levels-and-termination',id=>{
  rel('swing is the amplitude set',q(id,{k:'TTL / 5 V CMOS',A:5},'Swing (V)'),5,.3);
  ok('a smaller swing has smaller margins',q(id,{A:2.5},'Smaller of the two (V)')<q(id,{A:5},'Smaller of the two (V)'));
  near('a matched receiver does not reflect',q(id,{R:50,Z:50},'Reflection at the receiver'),0,1e-9);
  rel('an unterminated receiver reflects everything',q(id,{R:1e6,Z:50},'Reflection at the receiver'),(1e6-50)/(1e6+50),1e-6);
  rel('there and back is twice the cable delay',q(id,{L:1},'There and back on this cable (ns)'),2/(.66*c)*1e9,.05);
  ok('a reflecting receiver risks double triggering',s(id,{R:1e6,L:5},'Double triggering likely').indexOf('yes')===0);
  ok('more noise lowers the margin in units of noise',q(id,{n:500},'Margin in units of the noise')<q(id,{n:50},'Margin in units of the noise'));});

 T('arbitrary-waveform',id=>{
  rel('points per period is the clock over the frequency',q(id,{S:1000,f:100},'Points per period'),10,1e-9);
  rel('the first image is the clock minus the tone',q(id,{S:1000,f:100},'First image at (MHz)'),900,1e-9);
  near('sinc roll-off at a tenth of the clock',q(id,{S:1000,f:100},'Sinc roll-off at this frequency (dB)'),20*Math.log10(Math.sin(PI*.1)/(PI*.1)),.01);
  rel('time resolution is one clock',q(id,{S:1000},'Time resolution (ns)'),1,1e-9);
  rel('the longest waveform is the memory over the clock',q(id,{S:1000,M:65536},'Longest waveform (µs)'),65536/1000,1e-9);
  rel('signal to quantisation noise is about six decibels a bit',q(id,{b:14},'Signal to quantisation noise of the converter (dB)'),6.02*14+1.76,.02);
  ok('the filter buys a quieter image',q(id,{F:200},'After the reconstruction filter (dB)')<q(id,{F:450},'After the reconstruction filter (dB)'));});

 T('trigger-distribution',id=>{
  ok('a tree of splitters delays the trigger',q(id,{s:2,n:8},'Delay through the tree (ns)')>0);
  ok('more outputs need more stages and add more jitter',q(id,{n:32},'Jitter added by the tree, rms (ps)')>=q(id,{n:2},'Jitter added by the tree, rms (ps)'));
  ok('jitter from noise is the noise divided by the slew rate',q(id,{v:50,N:20},'Jitter from noise at the receiver (ps)')>0);
  ok('a larger trigger amplitude is less troubled by noise',q(id,{A:10,N:20},'Jitter from noise at the receiver (ps)')<q(id,{A:1,N:20},'Jitter from noise at the receiver (ps)'));
  ok('the total is at least the tree alone',q(id,{},'Total added jitter (ps)')>=q(id,{},'Jitter added by the tree, rms (ps)'));
  ok('worse crosstalk couples more onto a neighbour',q(id,{c:-20},'Crosstalk onto a neighbour (mV)')>q(id,{c:-60},'Crosstalk onto a neighbour (mV)'));});

 T('pulse-sequence-timing',id=>{
  rel('a 16 ns pulse on a 10 ns clock is 20 ns long',q(id,{c:100,p:16},'Pulse length actually produced (ns)'),20,1e-9);
  rel('and turns a quarter too far',q(id,{c:100,p:16},'Error of the turning angle from that (%)'),25,1e-9);
  rel('resolution is one over the clock',q(id,{c:100},'Resolution of the sequencer (ns)'),10,1e-9);
  near('a delay on the grid is produced exactly',q(id,{c:100,d:1},'Error of that delay (ns)'),0,1e-6);
  rel('the worst rounding is half a tick',q(id,{c:100},'Worst rounding error (ns)'),5,1e-9);
  near('a carrier that is a multiple of the clock comes back to the same phase',q(id,{c:100,f:9500},'Phase advance of the carrier in one tick (°)'),0,1);
  ok('a coherent carrier needs the clock to divide it',s(id,{c:100,f:9500},'Carrier phase is coherent with the clock').indexOf('yes')===0);
  ok('a faster clock gives finer delays',q(id,{c:1000},'Resolution of the sequencer (ns)')<q(id,{c:100},'Resolution of the sequencer (ns)'));
  ok('more points take longer',q(id,{n:1024},'Time for the whole experiment (s)')>q(id,{n:256},'Time for the whole experiment (s)'));});

 T('edge-rate-and-emission',id=>{
  rel('below the knee a harmonic is 2A over πn',q(id,{A:3.3,R:10,f:100,t:1},'Amplitude of that harmonic on the line (mV)'),2e3*3.3/(PI*10),1e-6);
  rel('far away the electric field is c times the magnetic field',q(id,{d:100},'Electric field at the victim (µV/m)')*1e-6/(q(id,{d:100},'Magnetic field at the victim (nT)')*1e-9),299792458,.02);
  rel('the knee is one over π times the rise',q(id,{t:1},'Knee frequency, 1 / π t_r (MHz)'),1/(PI*1e-9)/1e6,1e-6);
  ok('a slower edge lowers the knee',q(id,{t:10},'Knee frequency, 1 / π t_r (MHz)')<q(id,{t:1},'Knee frequency, 1 / π t_r (MHz)'));
  rel('the loop area is a quarter of the length squared',q(id,{l:50},'Area of the loop (cm²)'),50*50/400,1e-6);
  ok('a bigger loop radiates more',q(id,{l:200},'Magnetic field at the victim (nT)')>q(id,{l:50},'Magnetic field at the victim (nT)'));
  ok('a slower edge radiates less',q(id,{t:10},'Magnetic field at the victim (nT)')<q(id,{t:.1},'Magnetic field at the victim (nT)'));
  ok('and the advice follows the numbers',s(id,{t:.1},'Worth slowing the edge').length>3);});

 T('gating-and-blanking',id=>{
  rel('leakage is the power less the isolation',q(id,{P:100,i:60},'Power that leaks through the switch (W)'),100*1e-6,1e-9);
  rel('and in decibels that is the level',q(id,{P:100,i:60},'That is (dBm)'),10*Math.log10(100*1e-6*1e3),1e-9);
  ok('too little isolation destroys the preamplifier',s(id,{i:20},'Preamplifier survives it').indexOf('no')===0);
  ok('and enough isolation saves it',s(id,{i:100},'Preamplifier survives it').indexOf('yes')===0);
  rel('ring-down follows Q over π f',q(id,{Q:1000,f:9500,P:100},'Ring-down of the resonator (µs)'),1e6*(1000/(PI*9.5e9))*Math.log(100*1e3/1e-12)/2,.02);
  ok('a lower quality factor shortens the ring-down',q(id,{Q:100},'Ring-down of the resonator (µs)')<q(id,{Q:1000},'Ring-down of the resonator (µs)'));});

 /* ---- amplifiers ------------------------------------------------------------------------------- */
 T('gain-and-compression',id=>{
  ok('small signals see the full gain',Math.abs(q(id,{G:50,i:-40},'Gain now (dB)')-50)<.2);
  ok('large signals are compressed',q(id,{G:50,i:0},'Gain now (dB)')<50);
  ok('compression is the gain lost',Math.abs(q(id,{i:0},'Compression (dB)')-(50-q(id,{i:0},'Gain now (dB)')))<.01);
  near('at the 1 dB point the gain is 1 dB down',q(id,{i:num(metric(run(id,{}),'Input at 1 dB compression (dBm)'))},'Compression (dB)'),1,.05);
  rel('the output 1 dB point is the input plus gain less one',q(id,{G:50},'Output at 1 dB compression (dBm)'),q(id,{G:50},'Input at 1 dB compression (dBm)')+50-1,.01);
  rel('peak voltage is root of twice the power times fifty',q(id,{Z:50,i:-40},'Peak voltage on the load (V)'),Math.sqrt(2*50*10**((-40+50)/10)/1e3),.02);
  ok('more saturated power gives more head-room',q(id,{S:1000},'Head-room left before 1 dB (dB)')>q(id,{S:100},'Head-room left before 1 dB (dB)'));});

 T('intermodulation',id=>{
  rel('third-order products are twice the back-off',q(id,{o:40,P:10},'Third-order products, below each tone (dBc)'),2*(40-10),.02);
  rel('their level is the tone less that',q(id,{o:40,P:10},'Their absolute level (dBm)'),10-2*(40-10),.05);
  rel('they land one spacing out',q(id,{s:100},'Where they land (kHz from centre)'),150,.5);
  ok('fifth-order products fall faster',q(id,{o:40,P:10},'Fifth-order products (dBc)')>q(id,{o:40,P:10},'Third-order products, below each tone (dBc)'));
  rel('the dynamic range is two thirds of the range to the floor',q(id,{o:40,n:-174,B:10},'Spurious-free dynamic range (dB)'),2/3*(40-(-174+10*Math.log10(10e3))),.02);
  rel('two tones peak six decibels above one',q(id,{P:10},'Peak envelope power of two tones (dBm)'),16,.02);
  ok('a higher intercept is more linear',q(id,{o:50},'Third-order products, below each tone (dBc)')>q(id,{o:40},'Third-order products, below each tone (dBc)'));});

 T('noise-figure-cascade',id=>{
  rel('a lossy input adds its loss to the noise figure',q(id,{l:1,n:1,g:30},'What the loss alone costs (dB)'),1,.02);
  ok('without the loss the receiver is quieter',q(id,{l:3},'Noise figure without that loss (dB)')<q(id,{l:3},'Noise figure of the system (dB)'));
  rel('noise temperature follows the factor',q(id,{l:0,n:3},'Noise temperature of the system (K)'),(10**(q(id,{l:0,n:3},'Noise figure of the system (dB)')/10)-1)*290,.02);
  rel('the floor is −174 plus the figure and the bandwidth',q(id,{B:1},'Noise floor in this bandwidth (dBm)'),-174+q(id,{B:1},'Noise figure of the system (dB)')+10*Math.log10(1e6),.02);
  ok('more gain in the first stage hides the second',q(id,{g:50},'Share from everything after it (%)')<q(id,{g:10},'Share from everything after it (%)'));
  ok('the shares add up to a hundred',Math.abs(q(id,{},'Share from the loss (%)')+q(id,{},'Share from the preamplifier (%)')+q(id,{},'Share from everything after it (%)')-100)<.5);});

 T('power-and-heat',id=>{
  rel('duty cycle is width times rate',q(id,{w:1,R:1000},'Duty cycle (%)'),100*1e-6*1000,1e-6);
  rel('average power is peak times duty',q(id,{P:1000,w:1,R:1000},'Average output power (W)'),1000*1e-3,1e-6);
  rel('the supply gives output over efficiency',q(id,{P:1000,w:1,R:1000,e:35},'Power drawn from the supply (W)'),1/.35,.02);
  rel('heat is what is left',q(id,{e:35},'Power turned into heat (W)'),q(id,{e:35},'Power drawn from the supply (W)')-q(id,{e:35},'Average output power (W)'),.02);
  rel('temperature rise is heat times resistance',q(id,{t:.5,s:1},'Temperature rise above the air (K)'),q(id,{},'Power turned into heat (W)')*1.5,.02);
  ok('a better heatsink runs cooler',q(id,{t:.1},'Junction temperature (°C)')<q(id,{t:2},'Junction temperature (°C)'));
  ok('too much duty cycle is unsafe',s(id,{R:100000,w:10},'Safe').indexOf('no')===0);});

 T('mismatch-and-reflections',id=>{
  rel('reflection from a standing wave ratio',q(id,{v:2},'Reflection at the load'),1/3,.01);
  rel('return loss is minus twenty log of it',q(id,{v:2},'Return loss (dB)'),-20*Math.log10(1/3),.02);
  rel('power delivered is one less the square',q(id,{v:2,P:100,l:0},'Power delivered to the load (W)'),100*(1-1/9),.02);
  rel('and the rest comes back',q(id,{v:2,P:100,l:0},'Power coming back to the amplifier (W)'),100/9,.05);
  near('a matched load reflects nothing',q(id,{v:1},'Reflection at the load'),0,1e-9);
  ok('an isolator protects the amplifier',q(id,{i:'Yes, 30 dB'},'Power coming back to the amplifier (W)')<q(id,{i:'No'},'Power coming back to the amplifier (W)'));
  ok('a worse match ripples more',q(id,{v:3},'Gain ripple from the double reflection (dB)')>q(id,{v:1.2},'Gain ripple from the double reflection (dB)'));});

 T('class-and-efficiency',id=>{
  near('class A reaches half at best',q(id,{k:'Class A (always on)',a:360},'Efficiency (%)'),50,.5);
  near('class B reaches π over four',q(id,{k:'Class B (half the cycle)',a:180},'Efficiency (%)'),78.54,.5);
  ok('class C does better still',q(id,{k:'Class C (a short pulse)',a:90},'Efficiency (%)')>80);
  ok('class A is the linear one',s(id,{k:'Class A (always on)'},'Linearity').length>3);
  ok('class A makes no harmonics in this model',q(id,{k:'Class A (always on)',a:360},'Second harmonic, below the fundamental (dB)')<-60);
  ok('class B makes a second harmonic',q(id,{k:'Class B (half the cycle)',a:180},'Second harmonic, below the fundamental (dB)')>-15);
  rel('supply power is output over efficiency',q(id,{a:180,P:100},'Power from the supply (W)'),100/(q(id,{a:180,P:100},'Efficiency (%)')/100),.02);
  ok('heat is the difference',Math.abs(q(id,{P:100,a:180},'Heat to get rid of (W)')-(q(id,{P:100,a:180},'Power from the supply (W)')-100))<.5);});

 T('gain-ripple-and-ghosts',id=>{
  ok('ripple makes a ghost below the pulse',q(id,{r:.5},'Ghost pulse, below the main one (dB)')<0);
  ok('more ripple is a louder ghost',q(id,{r:2},'Ghost pulse, below the main one (dB)')>q(id,{r:.1},'Ghost pulse, below the main one (dB)'));
  rel('the ghost delay is one over the ripple spacing',q(id,{s:20},'Delay of the ghost (ns)'),1/(20e6)*1e9,.05);
  ok('a finer ripple puts the ghost further out',q(id,{s:5},'Delay of the ghost (ns)')>q(id,{s:50},'Delay of the ghost (ns)'));
  ok('a ghost inside the pulse is reported as such',s(id,{s:100,w:50},'Ghost falls inside the pulse').length>1);
  rel('a ripple of m is a pair of echoes of m / 2',q(id,{r:.5},'Ghost pulse, below the main one (dB)'),20*Math.log10((10**.025-1)/4),1e-6);
  rel('group delay ripple times its period is a phase in radians',q(id,{g:.5,s:20},'Phase error from the group delay ripple (°)'),.01*180/PI,1e-6);
  ok('ripple costs flip-angle accuracy',q(id,{r:2},'Flip-angle error from the ripple (%)')>q(id,{r:.1},'Flip-angle error from the ripple (%)'));});

 T('harmonics-and-filtering',id=>{
  rel('carrier through a Butterworth of order 5',q(id,{f:750,F:490,n:5},'Carrier weakened'),-10*Math.log10(1+(750/490)**10),1e-6);
  ok('a filter below the carrier is pointed out',/stops the signal itself/.test(run(id,{f:750,F:490}).note)&&!/stops the signal itself/.test(run(id,{}).note));
  ok('compression makes a third harmonic',q(id,{c:3,y:0},'Third harmonic before the filter (dBc)')>-30);
  ok('more compression makes more of it',q(id,{c:10,y:0},'Third harmonic before the filter (dBc)')>q(id,{c:1,y:0},'Third harmonic before the filter (dBc)'));
  ok('asymmetry makes an even harmonic',q(id,{c:3,y:5},'Second harmonic before the filter (dBc)')>q(id,{c:3,y:0},'Second harmonic before the filter (dBc)'));
  ok('a filter attenuates the third more than the second',q(id,{f:500,F:700,n:5},'Attenuation at the third (dB)')<q(id,{f:500,F:700,n:5},'Attenuation of the filter at the second (dB)'));
  ok('a higher order filter attenuates more',q(id,{n:9},'Attenuation at the third (dB)')<q(id,{n:3},'Attenuation at the third (dB)'));
  ok('no order helps above the harmonics',s(id,{F:2100},'Order of filter needed').indexOf('none')===0);
  ok('and the verdict follows the limit set',s(id,{m:-90,n:3},'Within the limit you set').indexOf('no')===0);});

 T('power-combining',id=>{
  rel('two equal amplifiers give twice the power',q(id,{P:100,a:0,f:0,l:0,n:2},'If they agreed exactly (W)'),200,.02);
  ok('imbalance loses power to the resistor',q(id,{a:2,f:20},'Lost to the isolation resistor (W)')>0);
  near('perfect agreement loses nothing',q(id,{a:0,f:0,l:0},'Lost to the isolation resistor (W)'),0,1e-6);
  ok('combining efficiency falls with imbalance',q(id,{f:30},'Combining efficiency (%)')<q(id,{f:0},'Combining efficiency (%)'));
  rel('n amplifiers ideally give n times',q(id,{P:100,n:4,l:0},'With n amplifiers, ideally (W)'),400,.02);
  ok('losing one costs about six decibels in a pair',Math.abs(q(id,{n:2},'Output drop if one fails (dB)'))>2);
  ok('a balanced pair needs only degrees of phase match',q(id,{},'Phase imbalance for a 0.5 dB loss (°)')<60);});

 T('amplifier-recovery',id=>{
  rel('the level reaching the stage is the pulse less the blanking',q(id,{P:60,b:40},'Level reaching the stage (dBm)'),20,1e-9);
  rel('overload is that above saturation',q(id,{P:60,s:10,b:40},'Overload above saturation (dB)'),10,1e-9);
  {const b=q(id,{},'Blanking needed to recover in half the dead time (dB)');rel('that blanking does what it says',q(id,{b},'Time to settle inside your tolerance (µs)'),1,.02);}
  ok('more blanking recovers sooner',q(id,{b:60},'Time to settle inside your tolerance (µs)')<q(id,{b:20},'Time to settle inside your tolerance (µs)'));
  ok('a longer dead time fits the recovery',s(id,{d:100},'Fits in the dead time').indexOf('yes')===0);
  ok('and a short one does not',s(id,{d:.01,b:0},'Fits in the dead time').indexOf('no')===0);
  ok('the gain error at the start is positive',q(id,{b:0},'Gain error at the start of the window (%)')>=0);});

 T('power-to-nutation',id=>{
  rel('power reaching the resonator is less the cable',q(id,{P:1000,l:1.5},'Power reaching the resonator (W)'),1000*10**(-1.5/10),.02);
  ok('four times the power doubles the field',Math.abs(q(id,{P:4000},'Field B₁ (mT)')/q(id,{P:1000},'Field B₁ (mT)')-2)<.02);
  rel('the 180° pulse is twice the 90°',q(id,{P:1000},'180° pulse (ns)'),2*q(id,{P:1000},'90° pulse (ns)'),1e-9);
  rel('nutation frequency is a quarter over the 90° pulse',q(id,{P:1000},'Nutation frequency (MHz)'),1e3/(4*q(id,{P:1000},'90° pulse (ns)')),.02);
  ok('a proton nutates far more slowly than an electron',q(id,{s:'Proton'},'90° pulse (ns)')>100*q(id,{s:'Electron'},'90° pulse (ns)'));
  ok('overcoupling shortens the ring-down',q(id,{c:'Overcoupled, half the Q'},'Ring-down of this resonator (ns)')<q(id,{c:'Critically coupled'},'Ring-down of this resonator (ns)'));
  ok('a smaller resonator needs less power',q(id,{V:.5},'Power for a 16 ns 90° pulse (W)')<q(id,{V:30},'Power for a 16 ns 90° pulse (W)'));});


 /* ---- sources and synthesis ------------------------------------------------------------------- */
 T('oscillator-phase-noise',id=>{
  rel('the corner is the carrier over twice the quality factor',q(id,{F:10000,Q:200},'Corner of the resonator, f₀/2Q (kHz)'),10e9/400/1e3,1e-9);
  rel('the floor is the noise figure over twice the power',q(id,{P:10,N:6},'Far-out floor (dBc/Hz)'),10*Math.log10(10**.6*kB*290/(2*10**(10/10)/1e3)),.01);
  ok('doubling the quality factor gains about six decibels',Math.abs(q(id,{Q:200,o:100},'Phase noise at this offset (dBc/Hz)')-q(id,{Q:200,o:100},'Doubling the quality factor would give (dBc/Hz)')-6)<.5);
  ok('inside the resonator corner it falls as the square',Math.abs(q(id,{o:100,c:.001},'Slope at this offset (dB/decade)')+20)<1);
  ok('close in the flicker makes it steeper',q(id,{o:.1,c:1000},'Slope at this offset (dB/decade)')<-25);
  ok('more power is less noise',q(id,{P:30},'Phase noise at this offset (dBc/Hz)')<q(id,{P:0},'Phase noise at this offset (dBc/Hz)'));
  ok('and a higher frequency is more noise for the same quality factor',q(id,{F:100000},'Phase noise at this offset (dBc/Hz)')>q(id,{F:1000},'Phase noise at this offset (dBc/Hz)'));});

 T('phase-noise-to-jitter',id=>{
  rel('jitter is the phase over two pi times the carrier',q(id,{F:100},'Jitter (ps, rms)'),q(id,{F:100},'Integrated phase error (rad, rms)')/(TAU*100e6)*1e12,.01);
  rel('degrees from radians',q(id,{},'In degrees (rms)'),q(id,{},'Integrated phase error (rad, rms)')*180/PI,.01);
  rel('the level at the lower limit follows the slope',q(id,{a:-40,s:-30,l:10},'Level at the lower limit (dBc/Hz)'),-40-30,.01);
  ok('a wider integration gives more jitter',q(id,{u:100},'Jitter (ps, rms)')>q(id,{u:1},'Jitter (ps, rms)'));
  ok('a higher carrier turns the same phase into less time',q(id,{F:1000},'Jitter (ps, rms)')<q(id,{F:10},'Jitter (ps, rms)'));
  rel('the decades integrated are the span of the limits',q(id,{l:10,u:10},'Decades integrated'),Math.log10(10e6/10),1e-6);
  ok('a lower floor leaves less far-out jitter',q(id,{f:-180},'Jitter from the floor alone (ps)')<q(id,{f:-140},'Jitter from the floor alone (ps)'));});

 T('crystal-and-ovens',id=>{
  rel('white noise falls as the square root of the averaging time',q(id,{w:1e-9,F:1e-20,a:1e-13,m:100},'Fractional stability at this averaging time'),1e-9/10,.02);
  rel('a fractional stability becomes a frequency error',q(id,{f:100},'As a frequency error (Hz)'),q(id,{f:100},'Fractional stability at this averaging time')*100e6,.02);
  ok('a quieter reference is better at one second',q(id,{w:1e-12},'Fractional stability at this averaging time')<q(id,{w:1e-9},'Fractional stability at this averaging time'));
  ok('ageing eventually dominates',q(id,{m:100000,a:1e-6},'Fractional stability at this averaging time')>q(id,{m:1,a:1e-6},'Fractional stability at this averaging time'));
  ok('there is a best averaging time',q(id,{},'Best averaging time (s)')>0);
  ok('a smaller temperature coefficient drifts less with the room',q(id,{t:.01},'Frequency error from the temperature change (fractional)')<q(id,{t:5},'Frequency error from the temperature change (fractional)'));});

 T('dead-time',id=>{rel('the time to fall is ring-down times ln of the amplitude ratio, also far down',q(id,{r:100},'Time to fall'),q(id,{},'Ring-down time')*5*Math.LN10,1e-9);});
 T('pll-loop',id=>{for(const B of [1,100,5000])rel('the best bandwidth does not depend on the one chosen, B='+B,q(id,{B,v:-100},'Best loop bandwidth'),10**1.5,1e-9);});
 T('levels-and-termination',id=>{const o={k:'NIM (fast negative)',A:.8,o:-.8,l:-.6,h:-.2};near('NIM low margin',q(id,o,'margin, low'),.2,1e-9);near('NIM high margin',q(id,o,'margin, high'),.2,1e-9);});
 T('pll-loop',id=>{
  rel('the noise ratio is the output over the reference',q(id,{r:100,o:10000},'Output / reference frequency'),100,1e-9);
  rel('the divider is the output over the comparison frequency',q(id,{c:10,o:10000},'Divider in the loop (output / comparison frequency)'),1000,1e-9);
  rel('and the noise rises twenty log of it',q(id,{r:100,o:10000},'Noise multiplication (dB)'),40,1e-9);
  ok('inside the loop you get the multiplied reference',Math.abs(q(id,{f:1,n:-150,o:10000,r:100},'Reference contributes (dBc/Hz)')-(-150+40))<1);
  ok('outside the loop you get the oscillator',q(id,{f:10000},'Oscillator contributes (dBc/Hz)')>q(id,{f:10000},'Reference contributes (dBc/Hz)'));
  rel('lock time is about four over the loop bandwidth',q(id,{B:100},'Lock time, roughly (µs)'),4/(TAU*100e3)*1e6,.02);
  ok('a wider loop locks faster',q(id,{B:1000},'Lock time, roughly (µs)')<q(id,{B:10},'Lock time, roughly (µs)'));
  ok('a quieter reference lowers the close-in noise',q(id,{n:-170,f:1},'Phase noise at this offset (dBc/Hz)')<q(id,{n:-130,f:1},'Phase noise at this offset (dBc/Hz)'));});

 T('dds-spurs',id=>{
  rel('resolution is the clock over two to the accumulator width',q(id,{S:1000,w:32},'Frequency resolution (Hz)'),1e9/2**32,1e-9);
  rel('the tuning word is the frequency over the resolution',q(id,{S:1000,w:32,f:100},'Tuning word'),Math.round(100e6/(1e9/2**32)),1e-9);
  ok('the frequency produced is within one step',Math.abs(q(id,{S:1000,w:32,f:100},'Error from the wanted frequency (Hz)'))<=1e9/2**32);
  rel('truncation spurs are six decibels a bit',q(id,{t:14},'Worst spur from phase truncation (dBc)'),-6.02*14,1e-6);
  rel('the converter floor is six decibels a bit and a bit',q(id,{d:12},'Noise floor of the converter (dBc)'),-(6.02*12+1.76),1e-6);
  rel('the first image is the clock less the tone',q(id,{S:1000,f:100},'First image at (MHz)'),900,.01);
  rel('switching takes one clock',q(id,{S:1000},'Switching time, one clock (ns)'),1,1e-9);
  ok('more bits kept means quieter spurs',q(id,{t:18},'Worst spur from phase truncation (dBc)')<q(id,{t:10},'Worst spur from phase truncation (dBc)'));});

 T('frequency-multiplication',id=>{
  rel('the output is the input times the multiplication',q(id,{r:100,N:95},'Output frequency (MHz)'),9500,1e-9);
  rel('noise rises twenty log N',q(id,{N:100},'Noise multiplication (dB)'),40,1e-9);
  rel('an ideal chain adds only that',q(id,{n:-165,N:100},'If the stages added nothing (dBc/Hz)'),-125,1e-6);
  ok('real stages add a penalty',q(id,{a:-150},'Penalty from the stages (dB)')>0);
  rel('one stage multiplies its own noise once',q(id,{n:-190,a:-150,s:1,N:10},'Phase noise at the output'),-130,1e-4);
  ok('quieter stages add less',q(id,{a:-190},'Penalty from the stages (dB)')<q(id,{a:-150},'Penalty from the stages (dB)'));
  rel('power falls by the loss of each stage',q(id,{P:10,l:10,s:3},'Output power (dBm)'),10-30,1e-9);
  ok('a bigger multiplication costs more phase noise',q(id,{N:1000},'Phase noise at the output (dBc/Hz)')>q(id,{N:10},'Phase noise at the output (dBc/Hz)'));});

 T('mixers-and-sidebands',id=>{
  rel('the intermediate frequency is the difference',q(id,{r:9500,l:9000},'Intermediate frequency (MHz)'),500,1e-9);
  rel('the image is on the other side of the oscillator',q(id,{r:9500,l:9000},'Image frequency (MHz)'),8500,1e-9);
  rel('the output is the signal less the conversion loss',q(id,{P:-30,c:7},'Output level (dBm)'),-37,1e-9);
  rel('the oscillator leaks through at minus the isolation',q(id,{i:35},'Local oscillator leaking to the output (dBm)'),-35,1e-9);
  ok('high-side mixing puts the image above',q(id,{r:9500,l:9000,s:'High side (LO above the signal)'},'Image frequency (MHz)')>9500);
  ok('a wider intermediate filter lets more products in',q(id,{b:5000},'Products inside the intermediate filter')>=q(id,{b:1},'Products inside the intermediate filter'));});

 T('iq-modulation',id=>{
  ok('two per cent and two degrees give about forty decibels',Math.abs(q(id,{a:2,f:2,d:0},'Image suppression from amplitude and phase (dB)')-36)<6);
  ok('perfect balance suppresses the image completely',q(id,{a:0,f:0,d:0},'Image suppression from amplitude and phase (dB)')>100);
  rel('carrier leakage is twenty log of the offset',q(id,{o:1},'Carrier leakage (dBc)'),-40,.01);
  ok('more imbalance is a louder image',q(id,{a:10,f:2},'Image suppression from amplitude and phase (dB)')<q(id,{a:1,f:2},'Image suppression from amplitude and phase (dB)'));
  ok('a delay mismatch acts like a phase error',q(id,{d:200,a:0,f:0},'Image suppression from the delay mismatch (dB)')<q(id,{d:1,a:0,f:0},'Image suppression from the delay mismatch (dB)'));
  rel('the image sits at the level below the wanted sideband',q(id,{A:0},'Image level (dBm)'),-q(id,{A:0},'Image suppression in all (dB)'),.01);});

 T('reference-distribution',id=>{
  rel('delay is length over the velocity',q(id,{l:10,},'Delay through the cable (ns)'),10/(.66*c)*1e9,.01);
  rel('the phase change scales with the frequency',q(id,{f:10,F:9500},'Phase change at the working frequency (°)'),q(id,{f:10,F:9500},'Phase change at the reference frequency (°)')*950,.02);
  ok('a longer cable drifts more',q(id,{l:100},'Change of delay over the swing (ps)')>q(id,{l:1},'Change of delay over the swing (ps)'));
  ok('a phase-stable cable drifts less',q(id,{c:1},'Phase change at the working frequency (°)')<q(id,{c:100},'Phase change at the working frequency (°)'));
  rel('crosstalk is minus the isolation',q(id,{i:40},'Crosstalk between outputs'),10**(-2),1e-9);
  rel('the distribution floor is multiplied up too',q(id,{n:-155,f:10,F:9500},'Noise floor of the distribution, multiplied up (dBc/Hz)'),-155+20*Math.log10(950),.01);});

 T('synthesizer-settling',id=>{
  rel('the time constant is one over the damping times the natural frequency',q(id,{B:100,z:.707},'Time constant of the loop (µs)'),1e6/(.707*TAU*100e3),1e-6);
  ok('a wider loop settles sooner',q(id,{B:1000},'Settling to the frequency tolerance (µs)')<q(id,{B:10},'Settling to the frequency tolerance (µs)'));
  ok('a tighter frequency tolerance takes longer',q(id,{d:'No',t:1},'Settling to the frequency tolerance (µs)')>q(id,{d:'No',t:10000},'Settling to the frequency tolerance (µs)'));
  rel('a digital synthesizer takes a few clocks',q(id,{c:1000},'A digital synthesizer would take (µs)'),3/1e9*1e6,1e-6);
  ok('and it keeps its phase',s(id,{d:'Yes'},'Phase after the hop').indexOf('continuous')===0);
  ok('a bigger hop takes longer to settle',q(id,{h:1000,d:'No'},'Settling to the frequency tolerance (µs)')>q(id,{h:1,d:'No'},'Settling to the frequency tolerance (µs)'));
  near('critical damping does not overshoot much',q(id,{z:5},'Overshoot of the loop (%)'),0,1);});

 T('phase-noise-and-echoes',id=>{
  ok('the echo is most sensitive near the inverse of the interval',Math.abs(q(id,{t:1,n:1},'Where the echo is most sensitive (kHz)')-1e3)<1);
  ok('a longer echo time samples lower offsets',q(id,{t:100},'Where the echo is most sensitive (kHz)')<q(id,{t:1},'Where the echo is most sensitive (kHz)'));
  ok('a worse oscillator loses more echo',q(id,{Q:10},'Loss of signal (%)')>q(id,{Q:10000},'Loss of signal (%)'));
  rel('degrees follow radians',q(id,{},'In degrees'),q(id,{},'Phase error over the echo (rad, rms)')*180/PI,.05);
  rel('the echo left is the Gaussian of the phase error',q(id,{Q:20,t:100},'Echo amplitude left'),Math.exp(-(q(id,{Q:20,t:100},'Phase error over the echo (rad, rms)')**2)/2),.01);
  ok('averaging reduces the scatter but not the loss',q(id,{s:10000},'Phase scatter after averaging (°)')<q(id,{s:1},'Phase scatter after averaging (°)'));
  ok('ten times the quality factor leaves a tenth of the phase',Math.abs(q(id,{},'Improving the quality factor tenfold would leave (rad)')*10/q(id,{},'Phase error over the echo (rad, rms)')-1)<.02);});

 /* ---- analysers ------------------------------------------------------------------------------- */
 T('swept-analyser',id=>{
  rel('sweep time goes as the span over the square of the resolution',q(id,{s:10,r:10,v:10},'Sweep time needed (ms)'),2.5*10e6/(1e4*1e4)*1e3,1e-6);
  ok('ten times the resolution costs a hundred times the time',Math.abs(q(id,{r:1},'Sweep time needed (ms)')/q(id,{r:10},'Sweep time needed (ms)')-100)<1);
  rel('the floor follows the resolution bandwidth',q(id,{r:10,n:20,a:10},'Displayed noise floor (dBm)'),-174+20+10+10*Math.log10(1e4),.01);
  rel('a tenth of the bandwidth is ten decibels lower',q(id,{r:10},'Noise floor if the resolution were ten times narrower (dBm)'),q(id,{r:10},'Displayed noise floor (dBm)')-10,.01);
  ok('a hurried sweep reads low',q(id,{u:'Set by hand',t:1,s:100,r:10},'Amplitude error from sweeping too fast (dB)')<-3);
  near('a coupled sweep reads correctly',q(id,{u:'Coupled automatically'},'Amplitude error from sweeping too fast (dB)'),-.067,.005);
  near('a sweep of one resolution bandwidth squared per second reads 0.39 dB low',q(id,{u:'Set by hand',t:100,s:10,r:10,v:10},'Amplitude error from sweeping too fast (dB)'),-.387,.005);
  rel('the cells across the span are the span over the resolution',q(id,{s:10,r:10},'Resolution cells across the span'),1000,1e-6);});

 T('dynamic-range',id=>{
  rel('the mixer level is the signal less the attenuation',q(id,{S:-20,a:10},'Level at the mixer (dBm)'),-30,1e-9);
  rel('products are twice the distance to the intercept',q(id,{i:10,S:-20,a:10},'Third-order products, below the signal (dB)'),2*(10-(-30)),1e-9);
  rel('the best level is two thirds of the way to the intercept',q(id,{i:10,r:10,n:20},'Best level at the mixer (dBm)'),(2*10+(-174+20+10*Math.log10(1e4)))/3,.01);
  rel('and the best range is two thirds of the span',q(id,{i:10,r:10,n:20},'Best dynamic range (dB)'),2/3*(10-(-174+20+10*Math.log10(1e4))),.01);
  ok('the range as set never beats the best',q(id,{},'Dynamic range as set (dB)')<=q(id,{},'Best dynamic range (dB)')+.01);
  ok('too little attenuation over-drives the mixer',s(id,{a:0,S:10,c:-10},'Mixer within its compression limit').indexOf('no')===0);
  ok('a narrower resolution buys range',q(id,{r:.1},'Best dynamic range (dB)')>q(id,{r:100},'Best dynamic range (dB)'));});

 T('resolution-and-shape',id=>{
  rel('four poles have a shape factor of 12.7',q(id,{r:10,k:'Analogue, 4 poles'},'Width 60 dB down (kHz)'),127.2,.002);
  rel('five poles have a shape factor of 10',q(id,{r:10,k:'Analogue, 5 poles'},'Shape factor, 60 dB over 3 dB'),9.99,.002);
  rel('a Gaussian has a shape factor of 4.46',q(id,{r:10,k:'Digital (Gaussian)'},'Shape factor, 60 dB over 3 dB'),4.465,.002);
  near('the skirt meets 60 dB at half that width',q(id,{r:10,k:'Digital (Gaussian)',s:22.32},'Skirt of the filter at the separation (dB)'),-60,.1);
  ok('a digital filter has a shape factor near one',q(id,{k:'Digital (flat-topped)'},'Shape factor, 60 dB over 3 dB')<1.5);
  ok('and it resolves a weak neighbour that an analogue one hides',q(id,{k:'Digital (flat-topped)',s:15,d:40},'Skirt of the filter at the separation (dB)')<q(id,{k:'Analogue, 4 poles',s:15,d:40},'Skirt of the filter at the separation (dB)'));
  rel('two equal tones separate at the resolution bandwidth',q(id,{r:10},'Two equal tones separate from (kHz)'),10,1e-9);
  ok('a weaker tone needs more separation',q(id,{d:60},'Separation needed for this pair (kHz)')>q(id,{d:3},'Separation needed for this pair (kHz)'));
  ok('a closer pair is harder',s(id,{s:1,d:60},'The weaker tone is visible').indexOf('no')===0);});

 T('measuring-phase-noise',id=>{
  rel('the sideband below the carrier is the difference',q(id,{c:0,s:-80},'Sideband below the carrier (dBc)'),-80,1e-9);
  rel('and normalizing divides by the noise bandwidth',q(id,{r:1},'Bandwidth correction applied (dB)'),-10*Math.log10(1e3*1.05),.01);
  rel('a logarithmic detector reads 2.5 dB low',q(id,{d:'Average (log)'},'Detector correction applied (dB)'),2.5,1e-9);
  near('other detectors need no correction',q(id,{d:'Root mean square'},'Detector correction applied (dB)'),0,1e-9);
  ok('a quiet analyser can be trusted',s(id,{a:-180},'Can this be believed').indexOf('yes')===0);
  ok('and a noisy one cannot',s(id,{a:-60},'Can this be believed').indexOf('no')===0);
  ok('more averages scatter less',q(id,{n:10000},'Scatter of the reading (dB)')<q(id,{n:2},'Scatter of the reading (dB)'));});

 T('swept-or-fft',id=>{
  ok('one spectrum takes at least one record',q(id,{o:90},'Time for the transform measurement (ms)')>=q(id,{o:90},'Time one record covers (ms)'));
  rel('the swept time is the span over the square of the resolution',q(id,{s:10,r:1},'Sweep time of a swept analyser (ms)'),2.5*10e6/1e6*1e3,1e-6);
  ok('the record length is a power of two',Math.abs(Math.log2(q(id,{},'Record length for a transform (points)'))%1)<1e-9);
  ok('a transform wins at narrow resolution',s(id,{r:.01,s:1},'Faster here').indexOf('transform')>=0);
  ok('and the advantage it reports matches the two times',Math.abs(q(id,{r:.01,s:1},'Speed advantage (×)')-q(id,{r:.01,s:1},'Sweep time of a swept analyser (ms)')/q(id,{r:.01,s:1},'Time for the transform measurement (ms)'))<1);
  rel('the widest span taken at once is half the sample rate',q(id,{S:100},'Widest span taken at once (MHz)'),50,1e-9);
  ok('a flat-topped window has the widest noise bandwidth',q(id,{w:'Flat top'},'Noise bandwidth of this window (× the bin)')>q(id,{w:'Hann'},'Noise bandwidth of this window (× the bin)'));
  ok('more bits give the transform more range',q(id,{b:16},'Dynamic range of the transform (dB)')>q(id,{b:8},'Dynamic range of the transform (dB)'));});

 T('s-parameters',id=>{
  near('a matched series resistance of zero reflects nothing',q(id,{k:'Series resistor',R:.001},'Reflection S₁₁'),0,1e-4);
  rel('a series resistor divides as Z over Z plus two Z nought',q(id,{k:'Series resistor',R:50,Z:50},'Reflection S₁₁'),50/150,1e-6);
  rel('and lets through two Z nought over the same',q(id,{k:'Series resistor',R:50,Z:50},'Insertion loss (dB)'),-20*Math.log10(100/150),1e-6);
  rel('the standing wave ratio follows the reflection',q(id,{k:'Series resistor',R:50},'Standing wave ratio'),(1+1/3)/(1-1/3),1e-6);
  ok('a reactive element absorbs nothing',q(id,{k:'Series inductor',L:100,f:1000},'Power lost in the element (%)')<.01);
  ok('a resistor does absorb',q(id,{k:'Shunt resistor',R:50},'Power lost in the element (%)')>1);
  ok('the powers add up',Math.abs(q(id,{k:'Series resistor',R:50},'Power reflected (%)')+q(id,{k:'Series resistor',R:50},'Power transmitted (%)')+q(id,{k:'Series resistor',R:50},'Power lost in the element (%)')-100)<.5);
  ok('a series capacitor passes more as the frequency rises',q(id,{k:'Series capacitor',C:1,f:10000},'Transmission S₂₁ (dB)')>q(id,{k:'Series capacitor',C:1,f:10},'Transmission S₂₁ (dB)'));});

 T('calibration-and-error',id=>{
  rel('residual directivity is a reflection',q(id,{d:40,c:'Full two-port (SOLT)'},'Residual directivity'),10**(-2),1e-6);
  rel('and it bounds the return loss you can measure',q(id,{d:40,c:'Full two-port (SOLT)'},'Largest return loss this calibration can measure (dB)'),40,.01);
  ok('a well-matched device is the hard case',q(id,{m:30},'Uncertainty on the return loss (dB)')>q(id,{m:6},'Uncertainty on the return loss (dB)'));
  ok('a response calibration is much worse',q(id,{c:'Response only (through)'},'Uncertainty on the return loss (dB)')>q(id,{c:'Full two-port (SOLT)'},'Uncertainty on the return loss (dB)'));
  ok('flexing the cable adds to the error',q(id,{n:20},'Contribution of the cable flexing')>q(id,{n:0},'Contribution of the cable flexing'));
  ok('a large uncertainty says re-calibrate',s(id,{d:10,m:40},'Worth re-calibrating').indexOf('yes')===0);});

 T('reading-a-reflection',id=>{
  rel('twenty-five ohms against fifty reflects a third',q(id,{r:25,x:0,Z:50,k:'Nothing'},'Reflection coefficient'),1/3,1e-6);
  rel('and the standing wave ratio is two',q(id,{r:25,x:0,k:'Nothing'},'Standing wave ratio'),2,1e-6);
  near('a matched load reflects nothing',q(id,{r:50,x:0,k:'Nothing'},'Reflection coefficient'),0,1e-9);
  rel('the reactance to tune out is the opposite of what is there',q(id,{r:25,x:-30,k:'Nothing'},'Reactance to tune out (Ω)'),30,1e-6);
  rel('mismatch loss is what never gets in',q(id,{r:25,x:0,k:'Nothing'},'Mismatch loss (dB)'),-10*Math.log10(1-1/9),1e-6);
  ok('a series inductor cancels a capacitive load',Math.abs(q(id,{r:25,x:-30,k:'Series inductor',v:4.77,f:1000},'Reactance to tune out (Ω)'))<Math.abs(q(id,{r:25,x:-30,k:'Nothing'},'Reactance to tune out (Ω)')));
  rel('the transformation left is the reference over the resistance',q(id,{r:25,x:0,k:'Nothing',Z:50},'Transformation ratio still needed'),2,1e-6);});

 T('resonator-coupling',id=>{
  rel('the loaded quality factor is the unloaded over one plus the coupling',q(id,{Q:3000,b:1},'Loaded quality factor'),1500,1e-9);
  rel('the dip depth follows the coupling',q(id,{Q:3000,b:3},'Depth of the dip (dB)'),-20*Math.log10(2/4),1e-6);
  ok('critical coupling absorbs everything',q(id,{b:1},'Power absorbed at resonance (%)')>99.9);
  ok('and far from it most comes back',q(id,{b:.01},'Power absorbed at resonance (%)')<10);
  rel('the width is the resonance over the loaded quality factor',q(id,{f:9.5,Q:3000,b:1},'Width of the dip (MHz)'),9.5e9/1500/1e6,1e-6);
  ok('overcoupling shortens the ring-down',q(id,{b:10},'Ring-down (ns)')<q(id,{b:.1},'Ring-down (ns)'));
  ok('the state is named',s(id,{b:1},'State').indexOf('critically')===0);});

 T('time-domain-gating',id=>{
  rel('resolution is the velocity over twice the span',q(id,{F:10,v:66},'Resolution in distance (mm)'),.66*c/(2*10e9)*1e3,1e-6);
  rel('the range is set by the step between points',q(id,{F:10,n:401,v:66},'Unambiguous range (m)'),400*.66*c/(2*10e9),1e-6);
  rel('the time to the fault is twice the distance over the velocity',q(id,{d:3,v:66},'Time to the fault and back (ns)'),2*3/(.66*c)*1e9,1e-6);
  ok('a wider span resolves finer features',q(id,{F:40},'Resolution in distance (mm)')<q(id,{F:1},'Resolution in distance (mm)'));
  ok('loss makes a distant fault read smaller',q(id,{l:1,d:10,r:.5},'What you measure after the cable loss')<.5);
  ok('a fault beyond the range is reported as such',s(id,{d:900,F:40,n:51},'Fault within range').indexOf('no')===0);});

 T('group-delay',id=>{
  rel('group delay at resonance is twice the quality factor over omega',q(id,{Q:1000,f:9.5,o:0,k:'Resonator'},'Group delay here (ns)'),2*1000/(TAU*9.5e9)*1e9,1e-6);
  rel('which is the ring-down by another name',q(id,{Q:1000,f:9.5},'Ring-down, which is the same number (ns)'),1000/(PI*9.5e9)*1e9,1e-6);
  rel('the bandwidth is the resonance over the quality factor',q(id,{Q:1000,f:9.5},'Bandwidth of the device (MHz)'),9.5e9/1000/1e6,1e-6);
  rel('the pulse bandwidth is one over its length',q(id,{w:50},'Bandwidth of the pulse (MHz)'),1/50e-9/1e6,1e-6);
  ok('a short pulse is wider than a sharp resonator',s(id,{w:1,Q:10000},'The pulse is wider than the device').indexOf('yes')===0);
  ok('and it is stretched',q(id,{w:1,Q:10000},'Stretching (×)')>1);
  rel('a five-pole Butterworth filter delays 3.236 times longer than one pole of the same width',q(id,{k:'Filter, 5 poles'},'Group delay here (ns)')/q(id,{},'Group delay here (ns)'),3.23607,1e-4);
  rel('and the aperture of the measurement does not change it',q(id,{k:'Filter, 5 poles',a:9},'Group delay here (ns)')/q(id,{k:'Filter, 5 poles',a:1},'Group delay here (ns)'),1,1e-9);
  rel('a cable delays without stretching',q(id,{k:'Cable, 10 m'},'Stretching (×)'),1,1e-9);
  ok('a higher quality factor delays more',q(id,{Q:10000},'Group delay here (ns)')>q(id,{Q:100},'Group delay here (ns)'));});


 /* ---- grounding, shielding and interference ---------------------------------------------------- */
 T('ground-loops',id=>{
  rel('the area is width times height',q(id,{w:1,h:.5},'Area of the loop (m²)'),.5,1e-9);
  rel('pickup is two pi f B A',q(id,{w:1,h:.5,B:.1,f:50,k:'Nothing'},'Induced voltage before any cure (V)'),TAU*50*.1e-6*.5,.05);
  ok('twisting the pair reduces it',q(id,{k:'Twist the pair'},'After the cure (V)')<q(id,{k:'Nothing'},'After the cure (V)'));
  ok('isolation reduces it much further',q(id,{k:'Optical isolation'},'After the cure (V)')<q(id,{k:'Twist the pair'},'After the cure (V)'));
  ok('a bigger loop picks up more',q(id,{w:10,h:5},'Induced voltage before any cure (V)')>q(id,{w:.1,h:.1},'Induced voltage before any cure (V)'));
  rel('the current is the voltage over the ground resistance',q(id,{r:50},'Current circulating in the ground (A)'),q(id,{r:50},'Induced voltage before any cure (V)')/.05,.05);
  ok('a large loop is not clean enough',s(id,{w:10,h:5,k:'Nothing'},'Clean enough').indexOf('no')===0);});

 T('shielding-effectiveness',id=>{
  rel('skin depth in copper at 50 kHz',q(id,{k:'Copper',f:50},'Skin depth (mm)'),Math.sqrt(2/(TAU*50e3*4e-7*PI*5.8e7))*1e3,.01);
  rel('absorption is 8.686 thicknesses per skin depth',q(id,{k:'Copper',f:50,t:1},'Absorption (dB)'),8.686*1e-3/(Math.sqrt(2/(TAU*50e3*4e-7*PI*5.8e7))),.01);
  ok('a thicker sheet absorbs more',q(id,{t:10},'Absorption (dB)')>q(id,{t:.1},'Absorption (dB)'));
  ok('a magnetic source reflects far less than a plane wave',q(id,{s:'Magnetic (a loop)',f:1},'Reflection (dB)')<q(id,{s:'Plane wave',f:1},'Reflection (dB)'));
  ok('a slot limits the whole shield',q(id,{h:'A slot 100 mm long',f:1000},'Shielding effectiveness (dB)')<q(id,{h:'None',f:1000},'Shielding effectiveness (dB)'));
  ok('and a cable through a hole limits it most',q(id,{h:'A cable passing through'},'Shielding effectiveness (dB)')<=20.001);
  ok('mu-metal has a far smaller skin depth than copper',q(id,{k:'Mu-metal',f:50},'Skin depth (mm)')<q(id,{k:'Copper',f:50},'Skin depth (mm)'));});

 T('magnetic-shielding',id=>{
  rel('one shell gives one plus mu t over D',q(id,{d:100,t:1,m:20000,n:1},'Shielding factor of one shell'),1+20000*1e-3/.1,1e-6);
  near('at a tenth of a hertz eddy currents add nothing',q(id,{f:.1},'Extra from eddy currents at this frequency (dB)'),0,.01);
  ok('at a kilohertz they do',q(id,{f:1000},'Extra from eddy currents at this frequency (dB)')>20);
  ok('nesting multiplies',q(id,{n:3},'Shielding factor in all')>q(id,{n:1},'Shielding factor in all'));
  ok('and beats thickening one shell',q(id,{n:2,t:1},'Shielding factor in all')>q(id,{n:1,t:2},'Shielding factor in all'));
  rel('the field inside is the field outside over the factor',q(id,{B:50},'Field inside (nT)'),50e-6/q(id,{B:50},'Shielding factor in all')*1e9,.02);
  ok('a thin wall in a big field saturates',s(id,{t:.01,B:5000},'Material saturating').indexOf('yes')===0);
  near('beyond saturation the excess goes through',q(id,{d:100,t:1,n:1,s:.75,B:10000},'Field inside (nT)'),(10000e-6-.75*.01)*1e9,1);
  rel('ten times the shielding needs ten times the thickness',q(id,{t:1},'Thickness for ten times more shielding (mm)'),10,1e-9);
  ok('a lower permeability shields less',q(id,{m:100},'Shielding factor in all')<q(id,{m:50000},'Shielding factor in all'));});

 T('mains-hum',id=>{
  ok('the fundamental is the largest when pickup dominates',q(id,{m:100,c:5,h:0},'Strongest harmonic')===1);
  ok('magnetic pickup is named as the route',s(id,{m:100,c:1,h:0},'Where it is coming from').indexOf('magnetic')===0);
  ok('capacitive pickup is named too',s(id,{m:1,c:100,h:0},'Where it is coming from').indexOf('capacitive')===0);
  near('no harmonics in the supply, none in the hum',q(id,{h:0},'Third harmonic (µV)'),0,1e-12);
  ok('hum averages away when the sweeps are not locked to the mains',q(id,{r:33.7,a:1000},'After averaging, hum left (µV)')<.02*q(id,{},'Total hum (µV)'));
  ok('averaging does not help a coherent interferer',s(id,{a:100000},'Averaging helps').indexOf('no')===0);
  ok('and the hum left is unchanged by it',Math.abs(q(id,{a:1},'After averaging, hum left (µV)')-q(id,{a:100000},'After averaging, hum left (µV)'))<1e-9);
  ok('a notch at the fundamental lowers the total',q(id,{n:'At the fundamental'},'Total hum (µV)')<q(id,{n:'None'},'Total hum (µV)'));
  ok('and notching the harmonics too lowers it further',q(id,{n:'At the fundamental and harmonics'},'Total hum (µV)')<=q(id,{n:'At the fundamental'},'Total hum (µV)'));});

 T('common-mode-rejection',id=>{
  rel('rejection holds below the corner',q(id,{r:100,f:1,b:1},'Rejection at this frequency (dB)'),100,1e-6);
  ok('and falls above it',q(id,{r:100,f:1e6,b:1},'Rejection at this frequency (dB)')<100);
  rel('what leaks is the common mode less the rejection',q(id,{c:1,r:100,f:1,b:1},'Common mode leaking through the amplifier (V)'),10**(-5),1e-6);
  ok('imbalance converts common mode into difference',q(id,{m:10},'Converted by the imbalance (V)')>q(id,{m:0.01},'Converted by the imbalance (V)'));
  ok('and with enough imbalance it dominates',s(id,{m:40,R:1e6},'What dominates').indexOf('the imbalance')===0);
  rel('the rejection needed follows the signal',q(id,{c:1,s:10},'Rejection needed for a tenth of the signal (dB)'),20*Math.log10(1/(1e-6)),.01);});

 T('screen-and-pigtail',id=>{
  rel('the voltage inside is the transfer impedance times length and current',q(id,{k:'Single braid',l:2,I:10,f:.001,g:0},'Voltage from the screen itself (µV)'),10e-3*2*10e-3*1e6*(1+1e3/1e7),.02);
  ok('a double braid is far better than a single one',q(id,{k:'Double braid',g:0},'Voltage from the screen itself (µV)')<q(id,{k:'Single braid',g:0},'Voltage from the screen itself (µV)'));
  ok('semi-rigid is better still',q(id,{k:'Solid copper (semi-rigid)',g:0},'Voltage from the screen itself (µV)')<q(id,{k:'Double braid',g:0},'Voltage from the screen itself (µV)'));
  rel('a pigtail is about a nanohenry a millimetre',q(id,{g:20},'Inductance of the pigtail (nH)'),20,1e-9);
  ok('and at ten megahertz it can beat the cable',s(id,{k:'Double braid',g:50,f:10},'The pigtail is the problem').indexOf('yes')===0);
  ok('no pigtail leaves only the cable',q(id,{g:0},'Voltage from the pigtail (µV)')<1e-9);
  ok('earthing one end only is reported as such',s(id,{n:1},'Screen earthed at').indexOf('one end')===0);});

 T('cable-crosstalk',id=>{
  ok('closer cables couple more',q(id,{s:1},'Near-end crosstalk (V)')>q(id,{s:100},'Near-end crosstalk (V)'));
  ok('a lower victim impedance makes the capacitive part smaller',q(id,{Z:1},'Capacitive coupling (V)')<q(id,{Z:10000},'Capacitive coupling (V)'));
  ok('and then the inductive part dominates',s(id,{Z:1},'Which dominates').indexOf('inductive')===0);
  ok('crosstalk never exceeds the aggressor',q(id,{s:.5,f:1000,V:5},'Near-end crosstalk (V)')<=5.0001);
  ok('the near end is louder than the far end',q(id,{},'Near-end crosstalk (V)')>=q(id,{},'Far-end crosstalk (V)'));
  ok('a higher frequency couples more',q(id,{f:100},'Near-end crosstalk (V)')>q(id,{f:.1},'Near-end crosstalk (V)'));
  ok('a closer ground plane halves the shared field',q(id,{h:1},'Mutual capacitance (pF)')<q(id,{h:20},'Mutual capacitance (pF)'));});

 T('power-line-filtering',id=>{
  rel('the choke impedance is two pi f L',q(id,{c:1,f:100},'Impedance of the choke (Ω)'),TAU*100e3*1e-3,1e-6);
  rel('its parasitic capacitance is a reactance',q(id,{p:10,f:100},'Its parasitic capacitance at this frequency (Ω)'),1/(TAU*100e3*10e-12),1e-6);
  rel('self-resonance is one over root LC',q(id,{c:1,p:10},'Self-resonance of the choke (MHz)'),1/(TAU*Math.sqrt(1e-3*10e-12))/1e6,1e-6);
  ok('above resonance the filter stops working',q(id,{f:1e6},'Common-mode attenuation (dB)')<q(id,{f:1e3},'Common-mode attenuation (dB)')-20);
  near('insertion loss between 25 Ω and 25 Ω',q(id,{},'Common-mode attenuation (dB)'),22,.5);
  rel('leakage current is two pi f C V',q(id,{y:4.7},'Leakage current to earth (mA)'),TAU*50*2*4.7e-9*230*1e3,1e-6);
  ok('too much capacitance to earth fails the limit',s(id,{y:500},'Within the leakage limit').indexOf('no')===0);
  ok('a bigger choke attenuates more',q(id,{c:10,f:10},'Common-mode attenuation (dB)')>q(id,{c:.1,f:10},'Common-mode attenuation (dB)'));});

 T('finding-the-source',id=>{
  rel('a near source falls as the cube of the distance',q(id,{k:'A computer or its display',d:2,t:100},'Field at the probe (µA/m)'),100/8,1e-6);
  rel('and a transmitter as the first power',q(id,{k:'A nearby transmitter',d:2,t:100},'Field at the probe (µA/m)'),50,1e-6);
  rel('the loop responds to two pi f mu H A',q(id,{f:1,a:4,d:1,t:100,k:'A computer or its display'},'Voltage induced in the loop (µV)'),TAU*1e6*4e-7*PI*100e-6*4e-4*1e6,.02);
  ok('a bigger loop reads more',q(id,{a:100},'Voltage induced in the loop (µV)')>q(id,{a:1},'Voltage induced in the loop (µV)'));
  ok('a higher frequency reads more',q(id,{f:100},'Voltage induced in the loop (µV)')>q(id,{f:.1},'Voltage induced in the loop (µV)'));
  ok('a weak source is not visible',s(id,{t:.001,g:0},'Visible').indexOf('no')===0);
  ok('each suspect has a signature',s(id,{k:'Switching power supply'},'Characteristic signature').length>10);});

 T('cage-and-apertures',id=>{
  rel('the wavelength is c over f',q(id,{f:100},'Wavelength (mm)'),c/100e6*1e3,1e-6);
  rel('a slot shields by twenty log of lambda over twice its length',q(id,{L:50,f:100,n:1},'Shielding set by the slots (dB)'),20*Math.log10(c/100e6/(2*.05)),.01);
  ok('a longer slot leaks more',q(id,{L:500},'Shielding set by the slots (dB)')<q(id,{L:5},'Shielding set by the slots (dB)'));
  ok('many slots leak more than one',q(id,{n:100},'Shielding set by the slots (dB)')<q(id,{n:1},'Shielding set by the slots (dB)'));
  rel('a hole is a waveguide at 32 decibels a diameter',q(id,{d:5,t:2,w:0},'Attenuation of a vent hole as a waveguide (dB)'),32*2/5,1e-6);
  ok('a honeycomb adds depth and therefore attenuation',q(id,{w:20},'With a honeycomb (dB)')>q(id,{w:0},'With a honeycomb (dB)'));
  ok('an unfiltered cable undoes everything',q(id,{c:'A cable through a hole'},'Shielding of the enclosure (dB)')<1e-6);
  ok('the limit is named',s(id,{c:'A cable through a hole'},'What limits it').indexOf('cable')>=0);});

 T('instrument-noise-budget',id=>{
  rel('random terms add in quadrature',q(id,{j:1,a:.8,r:.3,d:2,B:100},'Random noise in one shot (nV)'),Math.hypot(1,.8,.3,2)*Math.sqrt(100e3),.01);
  rel('averaging divides by the square root of the shots',q(id,{n:10000},'After averaging (nV)'),q(id,{n:1},'Random noise in one shot (nV)')/100,.01);
  ok('hum does not average down',Math.abs(q(id,{n:1},'Coherent hum, unchanged by averaging (nV)')-q(id,{n:1000000},'Coherent hum, unchanged by averaging (nV)'))<1e-9);
  ok('with enough averaging the hum is the limit',s(id,{n:1000000,h:50},'What limits the measurement').indexOf('the hum')===0);
  ok('and with none the largest random term is',s(id,{n:1,h:0},'What limits the measurement').length>3);
  ok('a narrower bandwidth is quieter',q(id,{B:1},'Random noise in one shot (nV)')<q(id,{B:1000},'Random noise in one shot (nV)'));
  rel('the signal to noise follows the total',q(id,{s:500},'Signal to noise (dB)'),20*Math.log10(500/q(id,{s:500},'Total noise (nV)')),.01);});

 /* ---- putting a spectrometer together ----------------------------------------------------------- */
 T('receiver-budget',id=>{
  rel('loss in front costs its own decibels',q(id,{l:1.5},'What that loss costs (dB)'),1.5,.02);
  ok('without it the receiver is quieter',q(id,{l:3},'Without the loss in front (dB)')<q(id,{l:3},'Noise figure of the receiver (dB)'));
  rel('the noise temperature follows the factor',q(id,{},'Noise temperature (K)'),(10**(q(id,{},'Noise figure of the receiver (dB)')/10)-1)*290,.02);
  rel('the gain is the sum of the stages',q(id,{l:1.5,g:30,c:7,G:40},'Total gain (dB)'),-1.5+30-7+40,1e-6);
  rel('the floor is −174 plus the figure and the bandwidth',q(id,{B:10},'Noise floor at the input (dBm)'),-174+q(id,{B:10},'Noise figure of the receiver (dB)')+10*Math.log10(10e6),.02);
  ok('more gain in the first amplifier hides the mixer',q(id,{g:50},'Noise figure of the receiver (dB)')<q(id,{g:10},'Noise figure of the receiver (dB)'));
  rel('the signal lost to the first stage follows the loss',q(id,{l:3},'Signal lost to the first stage (%)'),100*(1-10**(-.3)),.02);});

 T('dead-time',id=>{
  rel('the ring-down constant is Q over π f',q(id,{Q:1000,f:9.5},'Ring-down time constant (ns)'),1000/(PI*9.5e9)*1e9,1e-6);
  rel('falling forty decibels takes ln of a hundred constants',q(id,{Q:1000,f:9.5,r:40},'Time to fall far enough (ns)'),1000/(PI*9.5e9)*Math.log(100)*1e9,.01);
  rel('the dead time is the sum of the four',q(id,{l:50,a:100,d:20},'Total dead time (ns)'),q(id,{l:50,a:100,d:20},'Time to fall far enough (ns)')+170,.01);
  ok('a lower quality factor shortens it',q(id,{Q:100},'Total dead time (ns)')<q(id,{Q:10000},'Total dead time (ns)'));
  ok('a fast decay cannot be seen',s(id,{T:50},'Can this decay be seen').indexOf('no')===0);
  ok('and a slow one can',s(id,{T:100000},'Can this decay be seen').indexOf('yes')===0);
  ok('demanding more decades of ring-down costs time',q(id,{r:80},'Total dead time (ns)')>q(id,{r:20},'Total dead time (ns)'));});

 T('duty-and-heat',id=>{
  rel('duty cycle is pulses times length times rate',q(id,{P:1000,w:12,n:2,r:1000},'Duty cycle (%)'),100*2*12e-9*1000,1e-6);
  rel('average power is the peak times the duty',q(id,{P:1000,w:12,n:2,r:1000},'Average power (mW)'),1000*2*12e-9*1000*1e3,1e-6);
  ok('four times the power doubles the field',Math.abs(q(id,{P:4000},'Field in the resonator, B₁ (mT)')/q(id,{P:1000},'Field in the resonator, B₁ (mT)')-2)<.01);
  rel('the nutation frequency follows the field',q(id,{},'Nutation frequency (MHz)'),2.0023*9.274e-24/(6.62607015e-34/TAU)*q(id,{},'Field in the resonator, B₁ (mT)')*1e-3/TAU/1e6,.02);
  rel('a π/2 is a quarter of a nutation period',q(id,{},'Length of a π/2 pulse (ns)'),1e3/(4*q(id,{},'Nutation frequency (MHz)')),1e-6);
  ok('a smaller resonator gives more field',q(id,{V:5},'Field in the resonator, B₁ (mT)')>q(id,{V:500},'Field in the resonator, B₁ (mT)'));
  ok('a higher quality factor gives more field',q(id,{Q:1000},'Field in the resonator, B₁ (mT)')>q(id,{Q:10},'Field in the resonator, B₁ (mT)'));});

 T('detection-and-cycling',id=>{
  ok('imbalance leaves an image',q(id,{a:5,f:5,n:1},'Image suppression in all (dB)')<40);
  near('two steps leave the image',q(id,{n:2,r:'Yes'},'Extra from the phase cycle (dB)'),0,1e-9);
  ok('a cycle improves it when the receiver follows',q(id,{n:4,r:'Yes'},'Image suppression in all (dB)')>q(id,{n:1,r:'Yes'},'Image suppression in all (dB)'));
  ok('and does nothing when it does not',Math.abs(q(id,{n:4,r:'No'},'Extra from the phase cycle (dB)'))<1e-9);
  rel('the image level is the suppression below the signal',q(id,{},'Image level relative to the signal (dB)'),-q(id,{},'Image suppression in all (dB)'),1e-6);
  ok('a cycle removes the detector offset',q(id,{n:2},'Offset after cycling (dB relative to the signal)')<q(id,{n:1},'Offset after cycling (dB relative to the signal)'));
  ok('a signal outside the band folds',s(id,{s:100,B:20},'Signal inside the detection bandwidth').indexOf('no')===0);
  rel('the cycle costs its own number of steps',q(id,{n:8},'Time cost of the cycle (×)'),8,1e-9);});

 T('digitiser-settings',id=>{
  rel('the step is full scale over two to the bits',q(id,{b:12,r:1},'Least significant bit (µV)'),1/4096*1e6,1e-6);
  rel('quantization noise is the step over root twelve',q(id,{b:12,r:1},'Quantization noise (mV rms)'),1/4096/Math.sqrt(12)*1e3,1e-6);
  rel('receiver noise in steps',q(id,{n:5,b:12,r:1},'Receiver noise in least significant bits'),5e-3*4096,1e-6);
  ok('a well dithered converter is reported as such',s(id,{n:5,b:12},'Dithered properly').indexOf('yes')===0);
  ok('and an undithered one is not',s(id,{n:1e-3,b:8},'Dithered properly').indexOf('no')===0);
  rel('averaging adds ten log of the shots',q(id,{a:1000,m:'No'},'After averaging (dB)'),q(id,{a:1,m:'No'},'Signal to noise in one shot (dB)')+30,.02);
  ok('matched filtering adds more',q(id,{m:'Yes'},'After averaging (dB)')>q(id,{m:'No'},'After averaging (dB)'));
  ok('a filter above Nyquist aliases',s(id,{F:900,S:1000},'Aliasing').indexOf('yes')===0);
  ok('more bits quantize less',q(id,{b:16},'Quantization noise (mV rms)')<q(id,{b:8},'Quantization noise (mV rms)'));});

 T('field-and-frequency',id=>{
  rel('the resonance follows g and the field',q(id,{g:2.0023,B:.34},'Resonance frequency (GHz)'),2.0023*9.274e-24*.34/6.62607015e-34/1e9,.01);
  rel('a part per million of field is a part per million of frequency',q(id,{d:10,f:10,B:.34,g:2.0023},'Field drift as a frequency (kHz)'),q(id,{d:10,f:10,B:.34,g:2.0023},'Frequency drift as a frequency (kHz)'),.01);
  rel('stabilizing the field leaves the frequency drift',q(id,{k:'Field only',f:100,d:10},'What is left after stabilizing (kHz)'),q(id,{k:'Field only',f:100,d:10},'Frequency drift as a frequency (kHz)'),.001);
  {const g=(k,x={})=>q(id,{k,...x},'What is left after stabilizing (kHz)');for(const x of [{},{f:10},{f:1000}])ok('locking both never leaves more than locking one',g('Both, locked together',x)<=Math.min(g('Field only',x),g('Frequency only',x))+1e-12);}
  ok('locking both leaves far less',q(id,{k:'Both, locked together'},'What is left after stabilizing (kHz)')<q(id,{k:'Frequency only'},'What is left after stabilizing (kHz)'));
  ok('a narrow line is harder to hold',q(id,{w:.01},'As a fraction of the linewidth')>q(id,{w:100},'As a fraction of the linewidth'));
  ok('and a large drift fails',s(id,{d:10000,k:'Frequency only',w:.01},'Good enough').indexOf('no')===0);
  rel('a fractional drift in gauss',q(id,{d:10,B:.34},'Field drift in gauss'),10e-6*.34*1e4,1e-6);});

 T('timing-budget',id=>{
  rel('the cable delays by its length over the velocity',q(id,{c:3,v:66,s:0,a:0},'Delay to the resonator (ns)'),3/(.66*c)*1e9,1e-6);
  rel('the skew is the difference of the paths',q(id,{},'Skew between them (ns)'),q(id,{},'Delay to the resonator (ns)')-q(id,{},'Delay in the trigger path (ns)'),1e-6);
  rel('jitter in degrees is 360 f t',q(id,{j:50,f:9.5},'Jitter as a phase at the carrier (°)'),360*9.5e9*50e-12,1e-6);
  rel('and the jitter allowed follows the precision',q(id,{p:2,f:9.5},'Jitter allowed for this phase precision (ps)'),2/(360*9.5e9)*1e12,1e-6);
  ok('a picosecond is more than a degree at X band',q(id,{j:1,f:9.5},'Jitter as a phase at the carrier (°)')>1);
  ok('too much jitter fails the precision',s(id,{j:1000},'Within it').indexOf('no')===0);
  ok('a longer cable delays more',q(id,{c:30},'Delay to the resonator (ns)')>q(id,{c:1},'Delay to the resonator (ns)'));});

 T('spin-sensitivity',id=>{
  rel('the polarization is the Boltzmann ratio',q(id,{f:9.5,T:298},'Polarization'),Math.tanh(6.62607015e-34*9.5e9/(2*kB*298)),.02);
  ok('cooling raises it',q(id,{T:4.2},'Polarization')>q(id,{T:298},'Polarization'));
  rel('the signal to noise is the two voltages',q(id,{},'Signal to noise in one shot'),q(id,{},'Signal voltage (nV)')/q(id,{},'Noise voltage (nV)'),.02);
  rel('averaging raises it as the square root',q(id,{a:10000},'After averaging'),q(id,{a:1},'Signal to noise in one shot')*100,.02);
  ok('ten times the spins is ten times the signal',Math.abs(q(id,{N:13},'Signal voltage (nV)')/q(id,{N:12},'Signal voltage (nV)')-10)<.1);
  ok('a narrower bandwidth is quieter',q(id,{B:.1},'Noise voltage (nV)')<q(id,{B:100},'Noise voltage (nV)'));
  ok('a better receiver needs fewer spins',q(id,{F:.5},'Spins needed for a signal to noise of one')<q(id,{F:10},'Spins needed for a signal to noise of one'));});

 T('receiver-protection',id=>{
  rel('a kilowatt is sixty dBm',q(id,{P:1000},'Pulse at the switch (dBm)'),60,1e-9);
  near('the switch subtracts its isolation',q(id,{P:1000,s:60},'After the switch (dBm)'),0,1e-9);
  rel('and the resonator leaks its own path',q(id,{P:1000,L:20},'Leaking round through the resonator (dBm)'),40,1e-9);
  ok('the worst of the two is what matters',q(id,{},'Worst of the two (dBm)')>=q(id,{},'After the switch (dBm)'));
  ok('too little isolation destroys the amplifier',s(id,{s:10,L:5,l:30},'Amplifier survives').indexOf('no')===0);
  ok('a limiter keeps it alive',s(id,{l:0,L:60,s:60},'Amplifier survives').indexOf('yes')===0);
  ok('but compressed',s(id,{l:0,c:-20},'Amplifier stays linear').indexOf('no')===0);
  rel('the receiver is blind for the switch and the limiter',q(id,{r:20,t:50},'Receiver blind for (ns)'),70,1e-9);});

 T('commissioning',id=>{
  rel('the resonance offset is in parts per million',q(id,{r:9.52,e:9.5},'Resonance offset (ppm)'),(9.52-9.5)/9.5*1e6,.01);
  rel('a long pulse implies missing power',q(id,{p:44,t:40},'Power error implied by the pulse length (dB)'),20*Math.log10(44/40),1e-6);
  ok('everything in order passes',s(id,{r:9.5,d:20,Q:1000,n:1.5,p:40,o:95,m:1,s:500},'First test to fix').indexOf('none')===0);
  ok('a mistuned resonator is caught first',s(id,{r:12,e:9.5},'First test to fix').indexOf('Resonance')===0);
  ok('and the cause is named',s(id,{r:12,e:9.5},'Likely cause').length>10);
  ok('hum above a tenth of the signal is caught',s(id,{m:400,s:500,r:9.5,d:20,n:1.5,p:40,o:95},'First test to fix').indexOf('Hum')===0);
  ok('the count of passes is reported',s(id,{},'Tests passed').indexOf(' of ')>0);});

 T('time-to-result',id=>{
  rel('the shots needed are the square of the ratio',q(id,{S:.05,t:20},'Shots needed per point'),(20/.05)**2,1e-6);
  rel('and the points and the cycle multiply',q(id,{S:.05,t:20,n:256,p:4},'Points and phase cycle give in all'),(20/.05)**2*256*4,1e-6);
  rel('the repetition delay is a multiple of the relaxation time',q(id,{T:1,r:5},'Repetition delay (ms)'),5,1e-6);
  rel('and the time is their product',q(id,{},'Time in all (hours)'),q(id,{},'Points and phase cycle give in all')*q(id,{},'Repetition delay (ms)')/1e3/3600,.01);
  ok('a better shot makes the experiment far shorter',q(id,{S:.5},'Time in all (hours)')<q(id,{S:.05},'Time in all (hours)')/50);
  ok('a shorter delay helps, less the signal it costs',Math.abs(q(id,{r:5},'Shortening the delay to three times the relaxation time would give (hours)')*5/3/q(id,{r:5},'Time in all (hours)')/((1-Math.exp(-5))/(1-Math.exp(-3)))**2-1)<1e-6);
  ok('a very long experiment is declared infeasible',s(id,{S:.001},'Feasible').indexOf('no')===0);});

});
