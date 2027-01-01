/* Laboratory Instruments Academy — radio-frequency amplifiers, power and what they do to a signal. */
(()=>{'use strict';const {family,plot,lin}=QSeq,{idx,sum,tidy}=QSeq.ma,{db,thin}=QSeq.sg,{K}=QSeq.ph,{edge,stepf,rise,over}=QSeq.ins,PI=Math.PI,TAU=2*PI;
const L10=v=>Math.log10(Math.max(Math.abs(v),1e-300)),dBm=w=>10*Math.log10(Math.max(w,1e-30)*1e3),W=d=>10**(d/10)/1e3;
const E=tidy(family('instr-amplifiers',{title:'RF Amplifiers & Power',tag:'AMP',blurb:'Gain and compression, intermodulation and third-order intercept, noise figure down a chain, average power and heat, mismatch and reflected power, conduction angle and efficiency, gain ripple and its ghost pulses, harmonics and filtering, combining two amplifiers, recovery from saturation, and turning watts into a nutation frequency.',model:'Amplifiers are described by their small-signal gain, a saturating transfer curve, a third-order intercept and a noise figure. Powers are in decibels relative to a milliwatt into 50 Ω unless a page says otherwise.'}));

/* ---- 01 gain and compression ----------------------------------------------------------------------- */
E('gain-and-compression','Gain, compression and saturation','','An amplifier is linear until it is not. The last decibel of output costs far more than the first, and a pulse driven into compression changes shape as well as size.',
'G:Small-signal gain (dB):50:0:90;S:Saturated output power (W):100:0.001:100000;i:Input power (dBm):-10:-80:40;s:Sharpness of the saturation:2:0.5:10;b:Back-off wanted (dB):1:0.1:20;Z:Load (Ω):50:1:1000',
 p=>{const g=10**(p.G/10),Ps=p.S,f=pin=>{const lin=g*pin;return lin/Math.pow(1+Math.pow(lin/Ps,2*p.s),1/(2*p.s));};
 const pin=W(p.i),po=f(pin),gain=10*Math.log10(po/pin),comp=p.G-gain;
 const find=t=>{let lo=1e-12,hi=1e4;for(let k=0;k<80;k++){const m=Math.sqrt(lo*hi);if(p.G-10*Math.log10(f(m)/m)<t)lo=m;else hi=m;}return Math.sqrt(lo*hi);};
 const p1=find(1),pb=find(p.b),x=lin(-80,40,240);
 return {metrics:[['Output power (W)',po],['Output power (dBm)',dBm(po)],['Gain now (dB)',gain],['Compression (dB)',comp],['Input at 1 dB compression (dBm)',dBm(p1)],['Output at 1 dB compression (dBm)',dBm(f(p1))],['Input for the back-off you asked for (dBm)',dBm(pb)],['Head-room left before 1 dB (dB)',dBm(p1)-p.i],['Peak voltage on the load (V)',Math.sqrt(2*po*p.Z)]],
 note:`Small-signal gain only applies while the amplifier is small-signal. Here the output is ${comp.toFixed(2)} dB below where a straight line would put it, ${comp>1?'so the amplifier is already past its 1 dB point: the top of a pulse flattens, a two-tone signal grows intermodulation, and the gain depends on the drive level':'which is still in the linear region'}. The 1 dB compression point, ${dBm(f(p1)).toFixed(1)} dBm out here, is the honest rating of an amplifier; the saturated power is what it can do when linearity no longer matters, as in a hard pulse.`,
 plots:[plot('Transfer curve','Input (dBm)','Output (dBm)',[['This amplifier',x,x.map(u=>dBm(f(W(u))))],['Straight line',x,x.map(u=>u+p.G)],['1 dB point',[dBm(p1)],[dBm(f(p1))],'dots'],['Now',[p.i],[dBm(po)],'dots']]),
  plot('Gain against drive','Input (dBm)','Gain (dB)',[['Gain',x,x.map(u=>10*Math.log10(f(W(u))/W(u)))],['−1 dB',[-80,40],[p.G-1,p.G-1],'dash'],['Now',[p.i],[gain],'dots']])]};});

/* ---- 02 intermodulation ------------------------------------------------------------------------------ */
E('intermodulation','Two tones and the products they make','','Two signals in one amplifier make four. The third-order products land beside the tones, where no filter can reach them, and they grow three times as fast as the signal.',
'o:Output third-order intercept (dBm):40:-10:80;P:Output power per tone (dBm):10:-60:50;s:Tone spacing (kHz):100:0.001:1000000;f:Centre frequency (MHz):500:0.1:100000;n:Noise floor (dBm/Hz):-174:-200:-100;B:Bandwidth of the measurement (kHz):10:0.001:100000;G:Gain (dB):30:0:80',
 p=>{const im3=2*(p.o-p.P),lev=p.P-im3,fl=p.n+10*Math.log10(p.B*1e3),sfdr=2/3*(p.o-fl);
 const im5=4*(p.o-5-p.P),tot=2*W(p.P),pk=dBm(4*W(p.P));
 const x=lin(-60,p.o,200),fr=lin(-3,3,400);
 const line=(c,a)=>[c,a];
 const tones=[[-p.s/2,p.P],[p.s/2,p.P],[-1.5*p.s,lev],[1.5*p.s,lev],[-2.5*p.s,p.P-im5],[2.5*p.s,p.P-im5]];
 return {metrics:[['Third-order products, below each tone (dBc)',im3],['Their absolute level (dBm)',lev],['Where they land (kHz from centre)',1.5*p.s],['Quality factor a filter would need to remove them',p.f*1e3/p.s],['Fifth-order products (dBc)',im5],['Noise floor in this bandwidth (dBm)',fl],['Spurious-free dynamic range (dB)',sfdr],['Peak envelope power of two tones (dBm)',pk],['Back-off for products 60 dB down (dB)',p.P-(p.o-30)],['Input intercept (dBm)',p.o-p.G]],
 note:`Third-order products grow three decibels for every decibel of signal, so their level below the tones improves twice as fast as the drive falls: ${im3.toFixed(1)} dB down here, and ${p.P>p.o-30?`${(p.P-(p.o-30)).toFixed(1)} dB of back-off would put them 60 dB down`:`60 dB down leaves ${(p.o-30-p.P).toFixed(1)} dB of drive to spare`}. They sit at twice one tone minus the other, which is only one spacing outside the pair — far too close to filter. ${lev>fl?'They are above the noise floor of this measurement, so they will be seen.':'They are below the noise floor here, so the noise, not the linearity, is the limit.'} Two tones also have four times the peak power of one, which is what actually drives the amplifier into compression.`,
 plots:[plot('What comes out','Offset from the centre (kHz)','Level (dBm)',[...tones.map(([c,a],i)=>[i<2?'Tones':i<4?'Third order':'Fifth order',[c,c],[fl-20,a],i<2?'line':'line']),['Noise floor',[-3*p.s,3*p.s],[fl,fl],'dash']],{ymin:Math.min(fl-25,lev-20),ymax:p.P+10}),
  plot('Products against drive','Output per tone (dBm)','Level (dBm)',[['Tone',x,x],['Third order',x,x.map(u=>u-2*(p.o-u))],['Noise floor',[-60,p.o],[fl,fl],'dash'],['Intercept',[p.o],[p.o],'dots'],['Now',[p.P],[lev],'dots']],{ymin:fl-20})]};});

/* ---- 03 noise figure down a chain ---------------------------------------------------------------------- */
E('noise-figure-cascade','Noise figure down a chain','','The first stage decides the noise of the whole receiver, and anything lossy in front of it adds its loss to the noise figure, decibel for decibel.',
'l:Loss before the first amplifier (dB):1:0:30;n:Noise figure of the preamplifier (dB):1:0:20;g:Gain of the preamplifier (dB):30:0:60;m:Noise figure of the second stage (dB):6:0:30;h:Gain of the second stage (dB):20:0:60;r:Noise figure of the receiver (dB):15:0:40;T:Temperature of the loss (K):290:4:400;B:Bandwidth (MHz):1:0.001:10000',
 p=>{const F=d=>10**(d/10),G=d=>10**(d/10);
 const Fl=F(p.l),f1=F(p.n),f2=F(p.m),f3=F(p.r),g1=G(p.g),g2=G(p.h);
 const Fl_eff=1+(Fl-1)*p.T/290,sys=Fl_eff+(f1-1)*Fl+(f2-1)*Fl/g1+(f3-1)*Fl/(g1*g2);
 const nf=10*Math.log10(sys),Tsys=290*(sys-1),floor=dBm(K.kB*290*sys*p.B*1e6);
 const noLoss=10*Math.log10(f1+(f2-1)/g1+(f3-1)/(g1*g2)),cost=nf-noLoss;
 const x=lin(0,10,200),cont=[(Fl_eff-1),(f1-1)*Fl,(f2-1)*Fl/g1,(f3-1)*Fl/(g1*g2)];
 return {metrics:[['Noise figure of the system (dB)',nf],['Noise temperature of the system (K)',Tsys],['Noise floor in this bandwidth (dBm)',floor],['What the loss alone costs (dB)',cost],['Noise figure without that loss (dB)',noLoss],['Share from the loss (%)',100*cont[0]/sum(cont)],['Share from the preamplifier (%)',100*cont[1]/sum(cont)],['Share from everything after it (%)',100*(cont[2]+cont[3])/sum(cont)],['Gain needed before the second stage for a 0.1 dB penalty (dB)',f2>1?Math.max(0,10*Math.log10((f2-1)/(10**0.01-1)/f1)):'none: that stage adds no noise']],
 note:`Friis puts each stage's noise under the gain in front of it, so the first stage dominates and a loss before it is pure penalty: ${QSeq.fmt(p.l)} dB of cable or switch adds ${cost.toFixed(2)} dB to the system figure, which no amount of gain afterwards can recover. ${cont[1]/sum(cont)>.5?'The preamplifier is the largest contributor here, so a quieter one is the thing to buy.':'The preamplifier is not the largest contributor: fix what is in front of it first.'} Noise figure and noise temperature are the same statement twice; at low figures the temperature is the more honest number, since 0.5 dB and 1.0 dB differ by 40 K.`,
 plots:[plot('Where the noise comes from','Stage','Share of the excess noise (%)',[['Share',[0,1,2,3],cont.map(v=>100*v/sum(cont))]],{labels:['Loss in front','Preamplifier','Second stage','Receiver'],ymin:0}),
  plot('Cost of the loss in front','Loss before the preamplifier (dB)','System noise figure (dB)',[['At this preamplifier',x,x.map(u=>{const L=F(u),Le=1+(L-1)*p.T/290;return 10*Math.log10(Le+(f1-1)*L+(f2-1)*L/g1+(f3-1)*L/(g1*g2));})],['Now',[p.l],[nf],'dots']])]};});

/* ---- 04 average power and heat --------------------------------------------------------------------------- */
E('power-and-heat','Average power, duty cycle and heat','','Peak power rarely destroys an output stage; average power does. The duty cycle, the efficiency and the thermal resistance between the junction and the air decide what the amplifier can be asked for.',
'P:Peak output power (W):1000:0.1:100000;w:Pulse length (µs):1:0.001:100000;R:Repetition rate (Hz):1000:0.1:1000000;e:Efficiency at this drive (%):35:1:90;t:Thermal resistance, junction to case (K/W):0.5:0.01:50;s:Thermal resistance, case to air (K/W):1:0.01:100;a:Air temperature (°C):25:-40:85;j:Maximum junction temperature (°C):150:50:250',
 p=>{const duty=p.w*1e-6*p.R;if(duty>=1)throw Error('The pulses would overlap: shorten the pulse or lower the repetition rate.');
 const avg=p.P*duty,dc=avg/(p.e/100),diss=dc-avg;
 const rise=diss*(p.t+p.s),Tj=p.a+rise,head=p.j-Tj,maxd=(p.j-p.a)/(p.t+p.s)/(1/(p.e/100)-1)/p.P;
 const x=lin(-4,0,200);
 return {metrics:[['Duty cycle (%)',100*duty],['Average output power (W)',avg],['Power drawn from the supply (W)',dc],['Power turned into heat (W)',diss],['Temperature rise above the air (K)',rise],['Junction temperature (°C)',Tj],['Margin left (K)',head],['Safe',Tj<=p.j?'yes':'no: it will exceed the maximum junction temperature'],['Largest duty cycle at this peak power (%)',maxd>0?100*Math.min(1,maxd):'none: the air is already hotter than the limit']],
 note:`At ${(100*duty).toFixed(2)} % duty the ${QSeq.fmt(p.P)} W peak becomes ${QSeq.fmt(avg)} W average, and at ${QSeq.fmt(p.e)} % efficiency the device has to get rid of ${QSeq.fmt(diss)} W. ${Tj>p.j?'That puts the junction above its limit: lower the duty cycle, improve the heat sink, or accept a shorter burst.':'That is within the rating, with '+head.toFixed(0)+' K to spare.'} Thermal resistances add like electrical ones in series, and the case-to-air term is usually the one you can change. Note that the heat is what the amplifier fails to deliver: a more efficient stage runs cooler for the same output.`,
 plots:[plot('Junction temperature against duty cycle','Duty cycle (log₁₀)','Junction temperature (°C)',[['At this peak power',x,x.map(u=>p.a+p.P*10**u*(1/(p.e/100)-1)*(p.t+p.s))],['Maximum',[-4,0],[p.j,p.j],'dash'],['Now',[L10(Math.max(duty,1e-4))],[Tj],'dots']]),
  plot('Where the heat goes','Stage','Temperature rise (K)',[['Rise',[0,1],[diss*p.t,diss*p.s]]],{labels:['Junction to case','Case to air'],ymin:0})]};});

/* ---- 05 mismatch and reflected power ---------------------------------------------------------------------- */
E('mismatch-and-reflections','Mismatch, reflected power and what it costs','','An amplifier delivers its rating into 50 Ω. Into anything else some of the power comes back, the gain ripples, and the output stage sees a load it was not designed for.',
'v:Standing wave ratio at the load:2:1:20;P:Forward power (W):100:0.001:100000;m:Standing wave ratio at the amplifier output:1.2:1:20;l:Loss of the cable between them (dB):0.5:0:20;i:Isolator in the line=No|Yes, 20 dB|Yes, 30 dB;r:Reverse power the amplifier can take (W):10:0.001:10000',
 p=>{const G=(p.v-1)/(p.v+1),Ga=(p.m-1)/(p.m+1),L=10**(-p.l/10),iso=p.i==='No'?1:p.i.indexOf('20')>0?.01:.001;
 const refl=p.P*L*G*G*L*iso,del=p.P*L*(1-G*G),ml=-10*Math.log10(1-G*G),rip=20*Math.log10((1+G*Ga*L*Math.sqrt(iso))/(1-G*Ga*L*Math.sqrt(iso)));
 const Gi=G*L*Math.sqrt(iso),Zhi=50*(1+Gi)/(1-Gi),Zlo=2500/Zhi,safe=refl<=p.r;
 const x=lin(1,20,200);
 return {metrics:[['Reflection at the load',G],['Return loss (dB)',-20*Math.log10(Math.max(G,1e-9))],['Power delivered to the load (W)',del],['Power coming back to the amplifier (W)',refl],['Mismatch loss (dB)',ml],['Gain ripple from the double reflection (dB)',rip],['Load the amplifier may see (Ω)',`${QSeq.fmt(Zlo)} to ${QSeq.fmt(Zhi)}`],['Reverse power within the rating',safe?'yes':'no: it needs an isolator or a better match'],['Standing wave ratio the rating allows',(1+Math.sqrt(Math.min(1,p.r/(p.P*L*L*iso))))/(1-Math.sqrt(Math.min(.999,p.r/(p.P*L*L*iso))))]],
 note:`A standing wave ratio of ${QSeq.fmt(p.v)} reflects ${(100*G*G).toFixed(1)} % of the power, which is only ${ml.toFixed(2)} dB of loss — mismatch is rarely about lost power. It is about what comes back: ${QSeq.fmt(refl)} W at the amplifier here, ${safe?'within its rating':'above its rating, which is how output stages die'}. ${p.i==='No'?'An isolator turns the reflected wave into heat in a resistor and is the standard cure.':'The isolator absorbs the reflection, which is what it is for.'} The second effect is the ripple: two mismatches at the ends of a cable make a weak resonator, and the gain of the pair varies by ${Math.abs(rip).toFixed(2)} dB across the band.`,
 plots:[plot('What a mismatch costs','Standing wave ratio','Power (%)',[['Reflected',x,x.map(u=>100*((u-1)/(u+1))**2)],['Delivered',x,x.map(u=>100*(1-((u-1)/(u+1))**2))],['Now',[p.v],[100*G*G],'dots']],{ymin:0,ymax:100}),
  plot('Reverse power against mismatch','Standing wave ratio','Power back at the amplifier (W)',[['Through this line',x,x.map(u=>p.P*L*L*iso*((u-1)/(u+1))**2)],['Rating',[1,20],[p.r,p.r],'dash'],['Now',[p.v],[refl],'dots']],{ymin:0})]};});

/* ---- 06 conduction angle and efficiency --------------------------------------------------------------------- */
const CL={'Class A (always on)':360,'Class AB':220,'Class B (half the cycle)':180,'Class C (a short pulse)':90};
E('class-and-efficiency','Conduction angle, efficiency and linearity','','How much of the cycle the device conducts for decides everything: efficiency, linearity and how much of the output is harmonics.',
`k:Class=${Object.keys(CL).join('|')};a:Conduction angle (°):360:20:360;P:Output power wanted (W):100:0.01:100000;V:Supply voltage (V):28:1:1000;f:Frequency (MHz):500:0.1:100000`,
 p=>{const A=p.a*PI/180,x=A/2,num=A-Math.sin(A),den=4*(Math.sin(x)-x*Math.cos(x)),eff=den>1e-9?num/den:.95;
 const sn=(k,u)=>Math.abs(k)<1e-9?u:Math.sin(k*u)/k;
 const cf=n=>Math.abs(sn(n-1,x)+sn(n+1,x)-2*Math.cos(x)*sn(n,x))/(PI*Math.max(1-Math.cos(x),1e-12));
 const c0=Math.abs(2*(Math.sin(x)-x*Math.cos(x)))/(TAU*Math.max(1-Math.cos(x),1e-12));
 const h1=Math.max(cf(1),1e-9),h2=cf(2),h3=cf(3);
 const dc=p.P/eff,heat=dc-p.P,Imax=2*p.P/p.V/h1,Idc=c0*Imax;
 const linty=p.a>=350?'excellent':p.a>=200?'good with feedback or predistortion':p.a>=170?'needs a push-pull pair':'poor: only for constant-amplitude signals';
 const xs=lin(20,360,200);
 const effOf=u=>{const r=u*PI/180,d=4*(Math.sin(r/2)-(r/2)*Math.cos(r/2));return d>1e-9?(r-Math.sin(r))/d:.95;};
 const h2Of=u=>{const y=u*PI/360,f1=Math.abs(sn(0,y)+sn(2,y)-2*Math.cos(y)*sn(1,y)),f2=Math.abs(sn(1,y)+sn(3,y)-2*Math.cos(y)*sn(2,y));return db(Math.max(f2/Math.max(f1,1e-12),1e-7));};
 return {metrics:[['Efficiency (%)',100*eff],['Power from the supply (W)',dc],['Heat to get rid of (W)',heat],['Second harmonic, below the fundamental (dB)',db(Math.max(h2/h1,1e-7))],['Third harmonic (dB)',db(Math.max(h3/h1,1e-7))],['The second harmonic lands at (MHz)',2*p.f],['Linearity',linty],['Peak current in the device (A)',Imax],['Current drawn from the supply (A)',Idc],['Efficiency of class B for comparison (%)',100*effOf(180)]],
 note:`Conducting for ${QSeq.fmt(p.a)}\u00b0 gives ${(100*eff).toFixed(1)} % efficiency at full drive, against 50 % for class A and 78.5 % for class B. The price is harmonics and peak current: the shorter the conduction, the taller the current pulse the device has to pass, ${Imax.toFixed(1)} A here for ${QSeq.fmt(p.P)} W, and the more of the output sits at multiples of the carrier. ${p.a<190?'A pulse amplifier can live with that, because a constant-amplitude pulse carries no amplitude information to distort; a shaped pulse cannot.':'This class keeps the amplitude information, which is what a shaped pulse needs.'}`,
 plots:[plot('Efficiency against conduction angle','Conduction angle (\u00b0)','Efficiency (%)',[['Ideal',xs,xs.map(u=>100*effOf(u))],['Now',[p.a],[100*eff],'dots']],{ymin:0,ymax:100}),
  plot('Second harmonic against conduction angle','Conduction angle (\u00b0)','Level below the fundamental (dB)',[['Second harmonic',xs,xs.map(u=>Math.max(-60,h2Of(u)))],['Now',[p.a],[Math.max(-60,db(Math.max(h2/h1,1e-7)))],'dots']],{ymin:-60,ymax:5})]};},
 {key:'k',values:Object.fromEntries(Object.entries(CL).map(([k,v])=>[k,{a:v}]))});

/* ---- 07 gain ripple ------------------------------------------------------------------------------------------- */
E('gain-ripple-and-ghosts','Gain ripple and the ghost it puts on a pulse','','A ripple in the gain across the band is a weak echo in time. It shows up as a small copy of the pulse, before it or after it, at a delay set by the period of the ripple.',
'r:Gain ripple, peak to peak (dB):0.5:0:10;s:Period of the ripple (MHz):20:0.01:10000;w:Pulse length (ns):20:0.1:100000;B:Bandwidth of the amplifier (MHz):500:1:40000;g:Group delay ripple (ns):0.5:0:1000;A:Amplitude (V):1:0.001:100',
 p=>{const amp=(10**(p.r/20)-1)/2,del=1/(p.s*1e6),ghost=db(amp/2),T=p.w*1e-9; // 1 + m cos(w d) is a pair of echoes of m/2 each
 const n=2048,dt=Math.min(T/40,del/30),span=n*dt;
 const env=x=>Math.abs(x)<T/2?1:0,t=idx(n).map(i=>(i-n/2)*dt);
 const y=t.map(x=>env(x)+amp/2*env(x-del)+amp/2*env(x+del));
 const over=100*amp,phase=180/PI*p.g*1e-9*p.s*1e6;
 const sel=idx(n).filter(i=>i%Math.max(1,Math.floor(n/420))===0),fs=lin(-p.B,p.B,400);
 return {metrics:[['Ripple as an amplitude',amp],['Ghost pulse, below the main one (dB)',ghost],['Delay of the ghost (ns)',del*1e9],['Ghost falls inside the pulse',del<T?'yes: it distorts the shape':'no: it appears as a separate echo'],['Cable length that would cause this ripple (m)',.66*299792458/(2*p.s*1e6)],['Phase error from the group delay ripple (°)',phase],['Amplitude error across the pulse spectrum (%)',100*(10**(p.r/20)-1)],['Flip-angle error from the ripple (%)',100*amp]],
 note:`A sinusoidal ripple of ${QSeq.fmt(p.r)} dB across the band is exactly a pair of echoes ${(amp*50).toFixed(1)} % tall at ±${(del*1e9).toFixed(1)} ns, which is ${ghost.toFixed(0)} dB down. ${del<T?'Here the echo lands inside the pulse, so the pulse simply changes shape and amplitude, and the flip angle is wrong by a few per cent.':'Here the echo lands outside the pulse, so a small ghost pulse arrives before and after the real one — in a spin experiment that is a second, unwanted excitation.'} The usual cause is a double reflection in a cable: a ripple period of ${QSeq.fmt(p.s)} MHz corresponds to ${QSeq.fmt(.66*299792458/(2*p.s*1e6))} m of line between two mismatches, and it then sends the whole echo after the pulse, twice as tall.`,
 plots:[plot('The pulse and its ghosts','Time (ns)','Amplitude',[['What comes out',sel.map(i=>t[i]*1e9),sel.map(i=>p.A*y[i])],['The pulse alone',sel.map(i=>t[i]*1e9),sel.map(i=>p.A*env(t[i]))]]),
  plot('The ripple across the band','Frequency from the centre (MHz)','Gain (dB)',[['Response',fs,fs.map(u=>p.r/2*Math.cos(TAU*u/p.s))],['Flat',[-p.B,p.B],[0,0],'dash']])]};});

/* ---- 08 harmonics and filtering ----------------------------------------------------------------------------- */
E('harmonics-and-filtering','Harmonics and the filter that removes them','','A saturated amplifier puts out a square-ish wave, and a square wave is mostly harmonics. What leaves the rack is decided by the filter after it, not by the amplifier.',
'c:Compression (dB):3:0:20;y:Asymmetry of the output stage (%):5:0:50;f:Carrier frequency (MHz):500:0.1:100000;P:Output power (W):100:0.001:100000;n#:Order of the low-pass filter:5:1:11;F:Cut-off of the filter (MHz):700:1:200000;l:Loss of the filter in the pass band (dB):0.3:0:5;m:Limit for spurious output (dBc):-50:-120:0',
 p=>{const N=512,sat=x=>x/Math.pow(1+Math.pow(Math.abs(x),6),1/6);
 const drive=(()=>{let lo=.01,hi=1e3;for(let k=0;k<60;k++){const d=Math.sqrt(lo*hi),out=sat(d),small=d*sat(.001)/.001;if(20*Math.log10(small/out)<p.c)lo=d;else hi=d;}return Math.sqrt(lo*hi);})();
 const y=idx(N).map(i=>{const t=TAU*i/N,x=drive*Math.cos(t),g=Math.cos(t)>0?1+p.y/100:1;return sat(x*g);});
 const har=k=>{let re=0,im=0;for(let i=0;i<N;i++){const t=TAU*i/N;re+=y[i]*Math.cos(k*t);im+=y[i]*Math.sin(k*t);}return 2*Math.hypot(re,im)/N;};
 const a1=Math.max(har(1),1e-12),raw=k=>20*Math.log10(Math.max(har(k)/a1,1e-8));
 const att=k=>-10*Math.log10(1+Math.pow(k*p.f/p.F,2*p.n));
 const ns=[2,3,4,5,7],res=ns.map(k=>({k,raw:raw(k),att:att(k),out:raw(k)+att(k)})),worst=Math.max(...res.map(r=>r.out));
 const need=(()=>{for(let o=1;o<=20;o++)if(ns.every(k=>raw(k)-10*Math.log10(1+Math.pow(k*p.f/p.F,2*o))<=p.m))return o;return 0;})(),below=ns.some(k=>raw(k)>p.m&&k*p.f<=p.F),needs=need||(below?'none will do: lower the cut-off':'more than 20');
 const x=lin(L10(p.f/2),L10(p.f*12),220);
 return {metrics:[['Second harmonic before the filter (dBc)',res[0].raw],['Third harmonic before the filter (dBc)',res[1].raw],['Attenuation of the filter at the second (dB)',res[0].att],['Attenuation at the third (dB)',res[1].att],['Worst harmonic after the filter (dBc)',worst],['Within the limit you set',worst<=p.m?'yes':'no'],['Order of filter needed',needs],['Power lost in the filter (W)',p.P*(1-10**(-p.l/10))],['Harmonic power leaving the rack (mW)',1e3*p.P*10**(worst/10)]],
 note:`Driving ${QSeq.fmt(p.c)} dB into compression flattens the wave, and a flat-topped wave carries odd harmonics: the third sits ${res[1].raw.toFixed(1)} dBc before any filtering. Even harmonics come from asymmetry rather than from clipping, which is why a push-pull pair suppresses them and a single-ended stage does not \u2014 ${p.y>1?`the ${QSeq.fmt(p.y)} % asymmetry here puts the second at ${res[0].raw.toFixed(1)} dBc`:'with no asymmetry there are almost none'}. A ${p.n}${p.n>3&&p.n<21?'th':['th','st','nd','rd'][p.n%10]||'th'}-order low-pass at ${QSeq.fmt(p.F)} MHz gives ${(-res[1].att).toFixed(0)} dB at the third, ${worst<=p.m?'which meets the limit you set':`but some harmonic stays above the limit you set: ${need?`order ${need} would do`:below?'the cut-off lies above it, so no order will do':'it takes an order above 20'}`}.`,
 plots:[plot('Harmonics before and after the filter','Frequency (log\u2081\u2080 MHz)','Level (dBc)',[['Carrier',[L10(p.f),L10(p.f)],[-140,0]],...res.map(r=>[`Harmonic ${r.k}`,[L10(r.k*p.f),L10(r.k*p.f)],[-140,r.out]]),['Limit',[L10(p.f/2),L10(p.f*12)],[p.m,p.m],'dash']],{ymin:-140,ymax:5}),
  plot('Response of the filter','Frequency (log\u2081\u2080 MHz)','Attenuation (dB)',[['This filter',x,x.map(u=>-10*Math.log10(1+Math.pow(10**u/p.F,2*p.n)))],['Cut-off',[L10(p.F),L10(p.F)],[-140,0],'dash']],{ymin:-140,ymax:5})]};});

/* ---- 09 combining two amplifiers ---------------------------------------------------------------------------- */
E('power-combining','Putting two amplifiers together','','Two amplifiers into one combiner give twice the power only if they agree. Amplitude and phase imbalance go into the isolation resistor instead, and so does everything if one of them dies.',
'P:Power of each amplifier (W):100:0.001:100000;a:Amplitude imbalance (dB):0.5:0:10;f:Phase imbalance (°):10:0:180;l:Loss of the combiner (dB):0.2:0:3;i:Isolation of the combiner (dB):20:0:40;n#:Amplifiers combined:2:2:16;b:One amplifier has failed=No|Yes',
 p=>{const A=Math.sqrt(p.P),Bm=A*10**(-p.a/20),ph=p.f*PI/180,fail=p.b==='Yes';
 const re=A+(fail?0:Bm*Math.cos(ph)),im=fail?0:Bm*Math.sin(ph),sum2=(re*re+im*im)/2;
 const dre=A-(fail?0:Bm*Math.cos(ph)),dim=fail?0:-Bm*Math.sin(ph),dump=(dre*dre+dim*dim)/2;
 const L=10**(-p.l/10),out=sum2*L,ideal=p.n*p.P*L,eff=100*out/(fail?p.P:2*p.P);
 const nSum=(()=>{let r=0,m=0;for(let k=0;k<p.n;k++){const ak=A*10**(-p.a/20*(p.n>1?k/(p.n-1):0)),pk=ph*(p.n>1?k/(p.n-1)-.5:0);r+=ak*Math.cos(pk);m+=ak*Math.sin(pk);}return (r*r+m*m)/p.n;})();
 const nOut=fail?((p.n-1)/p.n)**2*p.n*p.P*L:nSum*L;
 const x=lin(0,180,200);
 return {metrics:[['Power out of the pair (W)',out],['If they agreed exactly (W)',2*p.P*L],['Lost to the isolation resistor (W)',dump],['Combining efficiency (%)',eff],['Loss against the ideal (dB)',10*Math.log10(out/(2*p.P*L))],['With n amplifiers and this imbalance (W)',nOut],['With n amplifiers, ideally (W)',p.n*p.P*L],['Power in the resistor if one fails (W)',p.P/2],['Power that leaks from one amplifier into the other (W)',p.P*10**(-p.i/10)],['Output drop if one fails (dB)',10*Math.log10(.25)],['Phase imbalance for a 0.5 dB loss (°)',180/PI*Math.acos(Math.max(-1,2*10**(-.05)-1))]],
 note:`A combiner adds the two inputs at one port and subtracts them at another; what does not match goes into the resistor. ${fail?'With one amplifier dead the output falls by 6 dB, not 3, because the surviving half is split between the output and the resistor — and the resistor has to absorb half the surviving power without burning.':`${QSeq.fmt(p.a)} dB and ${QSeq.fmt(p.f)}° of imbalance cost ${Math.abs(10*Math.log10(out/(2*p.P*L))).toFixed(2)} dB, which is modest: combining is forgiving of amplitude and much less forgiving of phase.`} Isolation is what stops one amplifier driving the other, and it is the reason a hybrid combiner is used rather than a plain tee.`,
 plots:[plot('Loss against phase imbalance','Phase imbalance (°)','Loss (dB)',[['At this amplitude imbalance',x,x.map(u=>{const c=Math.cos(u*PI/180);const b=fail?0:Bm;return 10*Math.log10(((A+b*c)**2+(b*Math.sin(u*PI/180))**2)/2/(2*p.P));})],['Now',[p.f],[10*Math.log10(out/(2*p.P*L))],'dots']]),
  plot('Where the power goes','Port','Power (W)',[['Power',[0,1,2],[out,dump,2*p.P*(1-L)]]],{labels:['To the load','Into the resistor','Lost in the combiner'],ymin:0})]};});

/* ---- 10 recovery from saturation ------------------------------------------------------------------------------ */
E('amplifier-recovery','Recovery after a big pulse','','After a kilowatt the amplifier and everything after it has to forget what just happened. Until it has, the receiver is measuring the transmitter.',
'P:Pulse power (dBm):60:-20:90;s:Level at which the stage saturates (dBm):10:-40:60;t:Recovery time constant (µs):0.5:0.001:1000;g:Gain error you can tolerate (%):1:0.001:50;d:Dead time available (µs):2:0.001:10000;b:Blanking applied (dB):40:0:120',
 p=>{const over=p.P-p.b-p.s,tau=p.t*1e-6,need=over>0?tau*Math.log(Math.max(over,1e-9)/(p.g/100*8.686)):0;
 const ok=need<=p.d*1e-6,left=p.d*1e-6-need;
 const n=600,ts=lin(0,Math.max(need*3,p.d*1e-6*1.5,tau*6),n);
 const err=ts.map(x=>Math.max(1e-6,over>0?over*Math.exp(-x/tau):1e-6));
 return {metrics:[['Level reaching the stage (dBm)',p.P-p.b],['Overload above saturation (dB)',over],['Recovery time constant (µs)',p.t],['Time to settle inside your tolerance (µs)',need*1e6],['Fits in the dead time',ok?'yes':'no: lengthen the dead time or blank harder'],['Time left over (µs)',left*1e6],['Blanking needed to recover in half the dead time (dB)',Math.max(0,p.P-p.s-p.g/100*8.686*Math.exp(p.d*1e-6/2/tau))],['Gain error at the start of the window (%)',over>0?over*Math.exp(-p.d*1e-6/tau)/8.686*100:0]],
 note:`The stage is ${over>0?`${over.toFixed(1)} dB into overload even after ${QSeq.fmt(p.b)} dB of blanking`:'kept below saturation by the blanking, which is the goal'}, and it leaves that state exponentially with a time constant of ${QSeq.fmt(p.t)} µs. ${ok?'It is inside tolerance before the measurement window opens.':'It is still recovering when the window opens, so the first part of every trace has the wrong gain — a baseline artefact that averages beautifully and is entirely spurious.'} Blanking is cheaper than waiting: isolation that keeps the stage below saturation removes the wait altogether.`,
 plots:[plot('Recovery after the pulse','Time after the pulse (µs)','Gain error (dB)',[['Settling',ts.map(x=>x*1e6),err],['Your tolerance',[0,ts[n-1]*1e6],[p.g/100*8.686,p.g/100*8.686],'dash'],['Window opens',[p.d,p.d],[1e-6,Math.max(...err)],'dash']],{ymin:0}),
  plot('Recovery time against blanking','Blanking (dB)','Time to settle (µs)',[['This stage',lin(0,120,200),lin(0,120,200).map(u=>{const o=p.P-u-p.s;return o>0?tau*Math.log(o/(p.g/100*8.686))*1e6:0;})],['Dead time',[0,120],[p.d,p.d],'dash'],['Now',[p.b],[need*1e6],'dots']],{ymin:0})]};});

/* ---- 11 watts into a nutation frequency ------------------------------------------------------------------------- */
E('power-to-nutation','From watts to a 90° pulse','','The question every pulsed resonance laboratory asks of an amplifier: how short a pulse will this much power buy, in this resonator, at this frequency?',
'P:Power at the resonator (W):1000:0.001:100000;Q:Loaded quality factor:100:1:100000;V:Effective mode volume (cm³):3:0.001:10000;f:Frequency (GHz):9.5:0.001:300;l:Loss between amplifier and resonator (dB):1.5:0:20;s:Spin=Electron|Proton|Deuteron|Carbon-13;c:Coupling=Critically coupled|Overcoupled, half the Q|Undercoupled, twice the Q',
 p=>{const GAM={'Electron':28.0245e9,'Proton':42.577e6,'Deuteron':6.536e6,'Carbon-13':10.705e6};
 const Qe=p.Q*(p.c.indexOf('Over')===0?.5:p.c.indexOf('Under')===0?2:1),w=TAU*p.f*1e9,V=p.V*1e-6;
 const P=p.P*10**(-p.l/10),mu=4e-7*PI,B1=.5*Math.sqrt(2*mu*Qe*P/(w*V)),g=GAM[p.s];
 const nu=g*B1,t90=1/(4*nu),bw=1/(2*t90),Lam=B1/Math.sqrt(Math.max(P,1e-12))*1e4;
 const ring=Qe/(PI*p.f*1e9),x=lin(-2,5,200);
 return {metrics:[['Power reaching the resonator (W)',P],['Conversion efficiency (G/√W)',Lam],['Field B₁ (mT)',B1*1e3],['Nutation frequency (MHz)',nu/1e6],['90° pulse (ns)',t90*1e9],['180° pulse (ns)',2*t90*1e9],['Excitation bandwidth (MHz)',bw/1e6],['Ring-down of this resonator (ns)',ring*1e9],['Power for a 16 ns 90° pulse (W)',P*(t90/16e-9)**2]],
 note:`Field goes as the square root of power, so halving the pulse length costs four times the power: ${QSeq.fmt(p.P)} W here gives a ${(t90*1e9).toFixed(1)} ns 90° pulse, and ${QSeq.fmt(P*(t90/16e-9)**2)} W would be needed for 16 ns. Quality factor helps the field as its square root and hurts the dead time in proportion, which is why pulsed resonators are overcoupled and continuous-wave ones are not. ${p.s==='Electron'?'For electrons the bandwidth of a short pulse, '+(bw/1e6).toFixed(0)+' MHz, is still narrow against most spectra: a hard pulse in electron resonance is rarely hard enough.':'For nuclei the gyromagnetic ratio is a thousand times smaller, so the same field needs the same power but gives a far longer pulse.'} The ${QSeq.fmt(p.l)} dB of cable between the amplifier and the resonator throws away ${(100*(1-10**(-p.l/10))).toFixed(0)} % of the power before it ever arrives.`,
 plots:[plot('Pulse length against power','Power (log₁₀ W)','90° pulse (log₁₀ ns)',[['This resonator',x,x.map(u=>L10(1e9/(4*g*.5*Math.sqrt(2*mu*Qe*10**u*10**(-p.l/10)/(w*V)))))],['Now',[L10(p.P)],[L10(t90*1e9)],'dots']]),
  plot('Field and dead time against quality factor','Quality factor (log₁₀)','Value',[['B₁ (mT)',lin(0,5,200),lin(0,5,200).map(u=>1e3*.5*Math.sqrt(2*mu*10**u*P/(w*V)))],['Ring-down (µs)',lin(0,5,200),lin(0,5,200).map(u=>1e6*10**u/(PI*p.f*1e9))],['Now',[L10(Qe)],[B1*1e3],'dots']])]};});
})();
