/* Known results for the Laboratory Instruments Academy. Run: node self-test.js [module] */
require('../spin-academy/academy-test.js')(__dirname,['scope'],'instr',({run,metric,near,ok,T:each})=>{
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
  near('and then only the noise is left',q(id,{r:1000,N:10,m:10,n:100},'Noise after'),Math.hypot(1,1),1e-6);
  ok('drift costs amplitude',q(id,{d:100,n:1024,t:1000},'Amplitude lost to drift')>0);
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
  ok('more bits lower the floor',q(id,{b:12},'Noise floor from the converter')<q(id,{b:8},'Noise floor from the converter'));});
});
