/* Structural Biology Academy — cryo-electron microscopy. */
(()=>{'use strict';const {family,plot,map,lin,rng,fig}=QSeq,{L10,lsq,lg}=QSeq.ph,{mean,sd,hist,step,normCdf}=QSeq.sg,{ctf,elam,fft2,shift2,blob}=QSeq.sb,PI=Math.PI;
const E=family('struct-cryoem',{title:'Cryo-Electron Microscopy',tag:'CRYO-EM',blurb:'Contrast transfer, dose and damage, picking and averaging, resolution against particle number, Fourier shell correlation, orientations, sharpening and tomography.',model:'The contrast transfer function, Thon rings and dose weighting are computed from the usual expressions for a microscope at a chosen voltage. Resolution against particle number follows the scaling law of Rosenthal and Henderson, with a constant set so that a well behaved 500 kDa particle needs a few tens of thousands of images for 3 Å.'});
E('contrast-transfer','Defocus and the contrast transfer function','','An electron microscope does not record contrast directly. Defocus creates it, but it also flips the sign of the signal again and again, and those flips must be corrected before averaging.','V:Voltage (kV):300:80:1000;z:Defocus (µm, underfocus is positive):1.5:0.1:5;C:Spherical aberration Cs (mm):2.7:0.001:5;w:Amplitude contrast (fraction):0.07:0:0.3;B:Envelope B factor (Å²):100:0:400;a:Pixel size (Å):1:0.3:3;s:Astigmatism (nm):0:0:500;N#:Grid points for the rings (power of two):256:64:512',p=>{const lam=elam(p.V),dz=p.z*1e4,Cs=p.C*1e7,
 qmax=1/(2*p.a),qs=lin(1e-4,qmax,600),
 C=qs.map(q=>ctf(q,dz,Cs,lam,p.w,p.B)),
 zeros=[];/* a fine grid: far from focus the zeros number in the thousands */
 {const n=40000;let last=ctf(1e-4,dz,Cs,lam,p.w,0);for(let i=1;i<=n;i++){const q=1e-4+(qmax-1e-4)*i/n,v=ctf(q,dz,Cs,lam,p.w,0);if(v*last<0)zeros.push(q);last=v;}}
 const show=zeros.slice(0,80),
 first=zeros[0],
 /* Scherzer defocus and the point resolution that goes with it */
 scher=Math.sqrt(1.5*Cs*lam)/1e4,pres=.66*Math.pow(Cs*lam*lam*lam,.25),
 N=2**Math.round(Math.log2(p.N)),th=new Float64Array(N*N);
 for(let i=0;i<N;i++)for(let j=0;j<N;j++){const h=(i-N/2)/(N*p.a),k=(j-N/2)/(N*p.a),q=Math.hypot(h,k),
  ang=Math.atan2(k,h),dzl=dz+p.s*10*Math.cos(2*ang);
  th[i*N+j]=Math.abs(ctf(q,dzl,Cs,lam,p.w,p.B));}
 return {metrics:[['Electron wavelength (Å)',lam],['Defocus (Å)',dz],['First zero of the transfer function (Å)',first?1/first:'none before the Nyquist limit'],['Zeros before the Nyquist limit',zeros.length],['Nyquist limit of this pixel (Å)',2*p.a],['Scherzer defocus (µm)',scher],['Point resolution at Scherzer defocus (Å)',pres],['Contrast at 20 Å',Math.abs(ctf(1/20,dz,Cs,lam,p.w,p.B))],['Contrast at 4 Å',Math.abs(ctf(1/4,dz,Cs,lam,p.w,p.B))],['Astigmatism (nm)',p.s]],note:'Far from focus the low-resolution contrast is strong but the zeros come close together, so high resolution information is cut into thin bands. Close to focus the bands are wide but the particles are nearly invisible, which is why data are collected over a range of defocus values and the transfer function is corrected before averaging.',plots:[plot('Contrast transfer function','1/d (1/Å)','Transfer',[['Transfer',qs,C],['Zero',[0,qmax],[0,0],'dash']],{ymin:-1.1,ymax:1.1}),plot('Where the zeros fall','Zero number','Resolution (Å)',[['Zeros',show.map((_,i)=>i+1),show.map(q=>1/q),'stick']],{ymin:0})],maps:[map('Thon rings','1/d along k (1/Å)','1/d along h (1/Å)',lin(-1/(2*p.a),1/(2*p.a),N),lin(-1/(2*p.a),1/(2*p.a),N),th,{})]};});
E('electron-dose','Dose, damage and how to weight the frames','','Electrons destroy the specimen as they image it. High resolution information dies first, so the early frames of a movie carry it and the later ones only add noise unless they are weighted down.','D:Total dose (e⁻/Å²):40:1:200;n#:Frames in the movie:40:1:200;c:Critical dose at 3 Å (e⁻/Å²):8:1:60;t:Thickness of the ice (nm):50:10:200;r:Resolution of interest (Å):3:1.5:20;w:Weight the frames by dose?=Yes|No',p=>{const per=p.D/p.n,
 /* Grant and Grigorieff: the critical dose grows with resolution */
 dc=d=>p.c*Math.pow(d/3,1.665),
 dcr=dc(p.r),
 fr=Array.from({length:p.n},(_,i)=>(i+.5)*per),
 sig=fr.map(d=>Math.exp(-d/(2*dcr))),
 wts=p.w==='Yes'?sig.slice():fr.map(()=>1),
 num=sig.reduce((t,v,i)=>t+v*wts[i],0),den=Math.sqrt(wts.reduce((t,v)=>t+v*v,0)),
 snr=num/den,snrFlat=sig.reduce((t,v)=>t+v,0)/Math.sqrt(p.n),
 best=2*dcr*Math.log(2)/1*1,/* the dose that maximises the signal for a single image */
 optimal=2.51*dcr,/* where the weighted sum stops growing */
 ds=lin(1.5,20,120),dcs=ds.map(dc),
 cum=fr.map((_,i)=>sig.slice(0,i+1).reduce((t,v,j)=>t+v*wts[j],0)/Math.sqrt(wts.slice(0,i+1).reduce((t,v)=>t+v*v,0))),
 bestFrame=cum.indexOf(Math.max(...cum))+1;
 return {metrics:[['Dose per frame (e⁻/Å²)',per],['Critical dose at '+p.r+' Å (e⁻/Å²)',dcr],['Signal left in the last frame (%)',100*sig.at(-1)],['Relative signal after weighting',snr],['Without weighting',snrFlat],['Gain from weighting (%)',100*(snr/snrFlat-1)],['Best total dose for this resolution (e⁻/Å²)',optimal],['Frames worth keeping',bestFrame],['Ice thickness (nm)',p.t],['Electrons scattered more than once (%)',100*(1-Math.exp(-p.t/280))]],note:'The critical dose rises with resolution roughly as d to the power 1.67, which is why 3 Å information is gone after a few electrons per square ångström while the outline of the particle survives a hundred. Weighting each frame by how much signal it still holds recovers most of what a flat sum throws away.',plots:[plot('Signal left in each frame','Accumulated dose (e⁻/Å²)','Signal at '+p.r+' Å (%)',[['Signal',fr,sig.map(v=>100*v)],['Weight used',fr,wts.map(v=>100*v/Math.max(...wts)),'dash']],{ymin:0,ymax:105}),plot('How the sum builds up','Frames summed','Relative signal',[['Weighted sum',fr.map((_,i)=>i+1),cum]],{ymin:0}),plot('Critical dose against resolution','Resolution (Å)','Critical dose (e⁻/Å²)',[['Critical dose',ds,dcs]],{ymin:0,revx:true})]};});
E('particle-picking','Finding the particles in the noise','','A cryo-EM image is mostly noise. Picking is a search for faint objects in it, and the threshold decides the balance between missing particles and collecting junk.','M:Mass of the particle (kDa):500:50:5000;d:Dose (e⁻/Å²):40:5:150;t:Ice thickness (nm):50:10:200;n#:Particles in the picture:60:1:400;j:Junk and ice contamination (% of picks):20:0:90;T:Threshold (σ):3:0.5:8',p=>{const
 /* contrast of a particle against the ice, roughly with the square root of the number of electrons it scatters */
 area=PI*Math.pow(1.2*Math.cbrt(p.M*1e3/.81),2)/4/100,/* nm² */
 snr=Math.sqrt(p.d*area*100)*.011*Math.exp(-p.t/400)/Math.sqrt(1+p.t/50),
 /* a threshold on a matched filter: the chance of finding a particle and of a false pick */
 found=1-normCdf(p.T-snr),
 falseRate=(1-normCdf(p.T))*2e4,
 picks=p.n*found+falseRate+p.n*p.j/100,
 purity=p.n*found/Math.max(1e-9,picks),
 Ts=lin(.5,8,120),fs=Ts.map(T=>1-normCdf(T-snr)),js=Ts.map(T=>(1-normCdf(T))*2e4),
 pur=Ts.map((T,i)=>p.n*fs[i]/Math.max(1e-9,p.n*fs[i]+js[i]+p.n*p.j/100)),
 bestT=Ts[pur.map((v,i)=>v*fs[i]).indexOf(Math.max(...pur.map((v,i)=>v*fs[i])))];
 return {metrics:[['Projected area of the particle (nm²)',area],['Signal over noise of one particle',snr],['Particles found (%)',100*found],['False picks per picture',falseRate],['Total picks',picks],['Purity of the set (%)',100*purity],['Best threshold (σ)',bestT],['Particles kept after cleaning (%)',100*found*purity],['Can this particle be seen at all?',snr>3?'yes, it stands out':snr>1.5?'barely, two-dimensional averaging is needed first':'no, it is too small for this ice']],note:'The rule of thumb is that particles below about 50 kDa are hard to see at all, because the contrast of a single particle falls with its area while the noise does not. Thick ice makes it worse twice over, by scattering electrons more than once and by adding background.',plots:[plot('Picking against the threshold','Threshold (σ)','Percent',[['Particles found',Ts,fs.map(v=>100*v)],['Purity',Ts,pur.map(v=>100*v)],['Your threshold',[p.T,p.T],[0,100],'dash']],{ymin:0,ymax:100}),plot('False picks','Threshold (σ)','False picks per picture',[['False picks',Ts,js]],{ymin:0})]};});
E('particle-averaging','Why averaging works','','One particle is invisible; a hundred thousand added together give an atomic model. The signal grows with the number of images and the noise with its square root.','n:Particles, log₁₀:4.5:1:7;s:Signal of one particle:0.05:0.005:1;f:Particles that align correctly (%):70:5:100;e:Alignment error (Å):1:0:8;r:Resolution of interest (Å):3:1.5:20;c#:Symmetry of the particle:1:1:60',p=>{const N=Math.pow(10,p.n)*p.c,
 /* the alignment error acts like an extra temperature factor */
 damp=Math.exp(-2*PI*PI*p.e*p.e/(3*p.r*p.r)),
 good=N*p.f/100,
 snr=p.s*Math.sqrt(good)*damp,
 need=Math.pow(p.s*damp,-2)*9/(p.f/100)/p.c,
 ns=lg(10,1e7,120),ss=ns.map(x=>p.s*Math.sqrt(x*p.c*p.f/100)*damp),
 es=lin(0,8,120),ds=es.map(x=>Math.exp(-2*PI*PI*x*x/(3*p.r*p.r))),
 ok=snr>3;
 return {metrics:[['Images used',Math.pow(10,p.n)],['With the symmetry of the particle',N],['Correctly aligned',good],['Signal of one particle at '+p.r+' Å',p.s*damp],['Signal after averaging',snr],['Images needed for a signal of 3',need],['Loss from alignment error (%)',100*(1-damp)],['Is '+p.r+' Å reached?',ok?'yes':'no, collect more or align better'],['Images saved by the symmetry (times)',p.c]],note:'Averaging n images improves the signal by the square root of n, so every extra ångström of resolution costs a large multiple in data. Symmetry helps directly, because each particle then gives several independent views of the same asymmetric unit.',plots:[plot('Signal against the number of images','log₁₀ images','Signal over noise at '+p.r+' Å',[['After averaging',ns.map(L10),ss],['Threshold of 3',[1,7],[3,3],'dash']],{ymin:0}),plot('Cost of alignment error','Alignment error (Å)','Signal kept at '+p.r+' Å (%)',[['Damping',es,ds.map(v=>100*v)],['Yours',[p.e,p.e],[0,100],'dash']],{ymin:0,ymax:100})]};});
E('resolution-and-particles','How many particles for how many ångström','','The number of images needed grows very steeply with resolution. The scaling law of Rosenthal and Henderson turns that into a number before the microscope is booked.','B:B factor of the data (Å²):100:20:400;M:Mass of the particle (kDa):500:30:5000;c#:Symmetry:1:1:60;d:Resolution wanted (Å):3:1.5:10;f:Usable particles (%):50:5:100;h:Hours of microscope time:24:1:480;r:Pictures per hour:300:20:2000;q:Particles per picture:40:1:500',p=>{const /* the constant is set so a 500 kDa particle with B = 100 Å² needs about 30 000 images for 3 Å */
 K=30000/Math.exp(100/(2*9))/Math.pow(500,-1.5),
 need=d=>K*Math.pow(p.M,-1.5)*Math.exp(p.B/(2*d*d))/p.c/(p.f/100),
 N=need(p.d),
 have=p.h*p.r*p.q*p.f/100,
 reach=(()=>{let lo=1,hi=30;for(let i=0;i<60;i++){const m=(lo+hi)/2;if(need(m)>have*1)lo=m;else hi=m;}return (lo+hi)/2;})(),
 ds=lin(1.5,10,120),ns=ds.map(need),
 Bs=lin(20,400,120),nb=Bs.map(B=>K*Math.pow(p.M,-1.5)*Math.exp(B/(2*p.d*p.d))/p.c/(p.f/100)),
 hours=N/(p.r*p.q*p.f/100);
 return {metrics:[['Images needed for '+p.d+' Å',N],['Images available in '+p.h+' h',have],['Resolution reachable (Å)',reach],['Microscope time needed (h)',hours],['Cost of half an ångström better (times)',need(p.d-.5)/N],['B factor of the data (Å²)',p.B],['Effect of the symmetry (times fewer images)',p.c],['Verdict',have>N?'the time booked is enough':'book more time, or improve the sample']],note:'The law says the number of images rises as the exponential of the B factor over twice the square of the resolution, so halving the B factor by better sample preparation is worth far more than weeks of extra microscope time.',plots:[plot('Images needed against resolution','Resolution (Å)','log₁₀ images',[['Needed',ds,ns.map(v=>L10(Math.max(1,v)))],['Available',[1.5,10],[L10(Math.max(1,have)),L10(Math.max(1,have))],'dash']],{revx:true}),plot('Images needed against the B factor','B factor (Å²)','log₁₀ images',[['Needed at '+p.d+' Å',Bs,nb.map(v=>L10(Math.max(1,v)))],['Yours',[p.B,p.B],[0,L10(Math.max(1,Math.max(...nb)))],'dash']])]};});
E('fourier-shell-correlation','Measuring the resolution of a map','','Split the data in two, build two maps and see how far out they still agree. Where the correlation falls to 0.143 is the usual statement of resolution.','n:Particles, log₁₀:4.5:2:7;B:B factor (Å²):100:20:400;t:True resolution limit (Å):3:1.5:10;m:Masking=Soft mask|Tight mask|No mask;o:Overfitting from a tight mask (%):0:0:60;p:Phase randomisation test?=Yes|No;s#:Random seed:5:1:999',p=>{const r=rng(p.s),qs=lin(1/100,1/1.5,160),
 N=Math.pow(10,p.n),
 /* signal to noise of each shell, after Rosenthal and Henderson, and the correlation that follows */
 /* scale: 30 000 particles with B = 100 Å² reach 3 Å, where a correlation of 0.143 means a ratio of 1/6 */
 raw=qs.map(q=>N/30000/6*Math.exp(100/18-p.B*q*q/2)),snr=raw.map((v,i)=>v*Math.exp(-Math.pow(qs[i]*p.t,40)))/* nothing real beyond the limit of the sample */,
 /* without a mask the solvent dilutes the signal; a tight mask adds false agreement that ignores the limit */
 keep=p.m==='No mask'?.55:1,false_=p.m==='Tight mask'?p.o/100*9:0,
 fsc=qs.map((q,i)=>{const S=snr[i]*keep+raw[i]*false_;const c=S/(1+S);return c*(1+.02*(1-c*c)*r.normal());/* shells that agree fully have no scatter left */}),
 fscTrue=qs.map((q,i)=>{const S=snr[i];return Math.max(0,Math.min(1,S/(1+S)));}),
 at=(arr,thr)=>{for(let i=1;i<qs.length;i++)if(arr[i]<thr)return 1/qs[i];return 1/qs.at(-1);},
 r143=at(fsc,.143),r5=at(fsc,.5),rtrue=at(fscTrue,.143),
 excess=fsc.map((v,i)=>Math.max(0,v-fscTrue[i])),corr=fsc.map((v,i)=>(v-excess[i])/Math.max(1e-6,1-excess[i])),
 rand=p.p==='Yes'?at(corr,.143):null,
 bias=rtrue/r143;
 return {metrics:[['Particles',N],['Resolution at 0.143',r143],['Resolution at 0.5',r5],['True resolution limit (Å)',p.t],['Mask used',p.m],['Overestimate from the mask (times)',bias],['Phase randomisation test',p.p==='Yes'?'done, the corrected curve gives '+rand.toFixed(2)+' Å':'not done'],['Honest resolution (Å)',p.p==='Yes'?rand:r143],['Verdict',bias>1.08?'the mask is inflating the number':'the number looks honest']],note:'The threshold of 0.143 was chosen so that the map has the same information content as a crystal structure at that resolution. A tight mask correlates the noise in the two half maps and pushes the curve outwards, which is why the same calculation is repeated with randomised phases beyond a chosen point.',plots:[plot('Fourier shell correlation','1/d (1/Å)','Correlation',[['Half maps',qs,fsc],['After the randomisation test',qs,corr,'dash'],['0.143',[qs[0],qs.at(-1)],[.143,.143],'dash'],['0.5',[qs[0],qs.at(-1)],[.5,.5],'dash']],{ymin:0,ymax:1}),plot('The same against resolution','Resolution (Å)','Correlation',[['Half maps',qs.map(q=>1/q),fsc],['0.143',[1.5,100],[.143,.143],'dash']],{ymin:0,ymax:1,revx:true})]};});
E('preferred-orientation','When particles lie the same way up','','Particles that always face the same direction leave part of reciprocal space empty, and the map is sharp in one direction and smeared in another.','w:Width of the orientation distribution (°):180:5:180;n:Particles, log₁₀:5:3:7;t:Stage tilt (°):0:0:60;d:Resolution if the orientations were even (Å):3:1.5:8',p=>{const
 /* how evenly the views cover the sphere */
 th=lin(0,180,60),
 dist=th.map(a=>Math.exp(-Math.pow((a-90)/(p.w/2.355),2)/2)+ (p.t?0.5*Math.exp(-Math.pow((a-90-p.t)/(p.w/2.355),2)/2)+0.5*Math.exp(-Math.pow((a-90+p.t)/(p.w/2.355),2)/2):0)),
 even=th.map(a=>Math.sin(a*PI/180)),evenNorm=even.reduce((s,v)=>s+v,0),
 /* views on the sphere: the chosen distribution times the solid angle */
 dens=th.map((a,i)=>dist[i]*even[i]),densNorm=dens.reduce((s,v)=>s+v,0),
 norm=densNorm,
 /* efficiency: how far the coverage is from even, as a divergence */
 kl=th.reduce((s,_,i)=>{const q=dens[i]/densNorm,u=even[i]/evenNorm;return s+(q>1e-12?q*Math.log(q/u):0);},0),
 effc=Math.max(.05,Math.min(1,Math.exp(-kl))),
 dz=p.d/Math.pow(effc,.5),dxy=p.d*(1+.15*(1-effc)),
 aniso=dz/dxy,
 ws=lin(5,180,60),es=ws.map(W=>{const D=th.map((a,i)=>Math.exp(-Math.pow((a-90)/(W/2.355),2)/2)*even[i]),n2=D.reduce((s,v)=>s+v,0),
  k=th.reduce((s,_,i)=>{const q=D[i]/n2,u=even[i]/evenNorm;return s+(q>1e-12?q*Math.log(q/u):0);},0);
  return Math.max(.05,Math.min(1,Math.exp(-k)));}),
 need=Math.pow(10,p.n)/effc;
 return {metrics:[['Width of the distribution (°)',p.w],['Sampling efficiency',effc],['Resolution across the preferred view (Å)',dxy],['Resolution along it (Å)',dz],['Anisotropy (ratio)',aniso],['Stage tilt used (°)',p.t],['Particles needed to make up for it',need],['Verdict',effc>.7?'the coverage is good enough':effc>.4?'tilt the stage or change the support':'the map will be badly smeared']],note:'Efficiency near one means the views cover the sphere evenly; below about 0.5 the map is visibly stretched. Tilting the stage, changing the support film or adding a detergent at the air-water interface are the usual cures.',plots:[plot('Distribution of views','Angle from the preferred view (°)','Share of particles',[['Measured',th,dens.map(v=>v/densNorm)],['Even coverage',th,even.map(v=>v/evenNorm),'dash']],{ymin:0}),plot('Efficiency against the width','Width of the distribution (°)','Sampling efficiency',[['Efficiency',ws,es],['Yours',[p.w,p.w],[0,1],'dash']],{ymin:0,ymax:1})]};});
E('map-sharpening','Sharpening a map without inventing detail','','A reconstruction is always blurred by movement, alignment error and the microscope. Sharpening removes that blur, but it also lifts the noise, so it has to stop at the resolution the data actually reach.','B:B factor of the map (Å²):120:20:400;S:Sharpening applied (Å²):-100:-400:100;d:Resolution of the data (Å):3:1.5:8;n:Noise level (% of the signal at low resolution):2:0.1:30;f:Filter at the resolution limit?=Yes|No',p=>{const qs=lin(1/60,1/1.5,200),
 sig=qs.map(q=>Math.exp(-p.B*q*q/4)*(q>1/p.d?Math.exp(-Math.pow((q-1/p.d)*60,2)):1)),
 noise=qs.map(()=>p.n/100),
 sh=qs.map((q,i)=>sig[i]*Math.exp(-p.S*q*q/4)),
 shn=qs.map((q,i)=>noise[i]*Math.exp(-p.S*q*q/4)*(p.f==='Yes'&&q>1/p.d?.02:1)),
 shs=qs.map((q,i)=>sh[i]*(p.f==='Yes'&&q>1/p.d?.02:1)),
 snr=qs.map((q,i)=>shs[i]/Math.max(1e-12,shn[i])),
 cross=qs.find((q,i)=>snr[i]<1),
 /* Guinier plot of the map */
 x=qs.map(q=>q*q),y=sig.map(v=>Math.log(Math.max(1e-12,v))),
 keep=x.map((v,i)=>qs[i]<1/p.d).map((k,i)=>k?i:-1).filter(i=>i>=0),
 fit=lsq([keep.map(()=>1),keep.map(i=>x[i])],keep.map(i=>y[i])),Bfit=-4*fit[1],
 best=-p.B;
 return {metrics:[['B factor of the map (Å²)',p.B],['Recovered from the Guinier plot (Å²)',Bfit],['Sharpening applied (Å²)',p.S],['Best sharpening for this map (Å²)',best],['Signal and noise cross at (Å)',cross?1/cross:'beyond the data'],['Signal at '+p.d+' Å before sharpening (%)',100*Math.exp(-p.B/(4*p.d*p.d))],['After sharpening (%)',100*Math.exp(-(p.B+p.S)/(4*p.d*p.d))],['Low-pass filter',p.f],['Verdict',p.S<best*1.6?'over-sharpened: the map will look grainy':p.S>best*.5?'under-sharpened: detail is still hidden':'about right']],note:'Sharpening multiplies the whole transform by the exponential of a positive B factor, which lifts weak high-resolution terms and the noise with them. The honest practice is to measure the blurring from the Guinier plot of the map, apply that much and then filter at the resolution the correlation curve supports.',plots:[plot('Signal and noise after sharpening','1/d (1/Å)','log₁₀ amplitude',[['Signal',qs,shs.map(v=>L10(Math.max(1e-12,v)))],['Noise',qs,shn.map(v=>L10(Math.max(1e-12,v)))],['Resolution limit',[1/p.d,1/p.d],[-6,1],'dash']]),plot('Guinier plot of the map','1/d² (1/Å²)','ln(amplitude)',[['Map',x,y],['Straight line',[x[0],1/(p.d*p.d)],[fit[0]+fit[1]*x[0],fit[0]+fit[1]/(p.d*p.d)],'dash']])]};});
E('tomography-missing-wedge','Tomograms and the wedge that is missing','','A specimen can only be tilted so far, so a wedge of directions is never measured. Everything in a tomogram is stretched along the beam because of it.','t:Largest tilt (°):60:20:80;i:Tilt step (°):3:0.5:10;D:Total dose (e⁻/Å²):120:10:400;T:Thickness (nm):200:20:1000;a:Pixel size (Å):4:1:20;g:Geometry=Single axis|Dual axis;N#:Grid points (power of two):128:64:256',p=>{const dual=p.g==='Dual axis',n=Math.floor(2*p.t/p.i)+1,per=p.D/n/(dual?2:1),
 /* one axis misses a wedge, two axes at right angles only a four-sided pyramid */
 miss=dual?2/PI*Math.asin(Math.cos(p.t*PI/180)**2):(90-p.t)/90,
 /* elongation along the beam, after Radermacher */
 /* root of the mean kx² over the mean kz² in the measured directions */
 stretch=T=>{const a=T*PI/180,s=Math.sin(a)*Math.cos(a);if(!dual)return Math.sqrt((a+s)/(a-s));const c=Math.tan(a);let X=0,Z=0;for(let i=0;i<80;i++)for(let j=0;j<80;j++){const z=(i+.5)/80,r=Math.sqrt(1-z*z),f=PI/2*(j+.5)/80,x=r*Math.cos(f),y=r*Math.sin(f);if(z<=c*Math.max(x,y)){X+=x*x;Z+=z*z;}}return Math.sqrt(X/Z);},
 el=stretch(p.t),
 /* views are counted over half a turn: 180° / step */
 res=Math.max(2*p.a,PI*p.T*10/(180/p.i)),
 N=2**Math.round(Math.log2(p.N)),W=new Float64Array(N*N);
 for(let i=0;i<N;i++)for(let j=0;j<N;j++){const z=i-N/2,x=j-N/2,ang=Math.abs(Math.atan2(z,x)*180/PI);
  const inw=Math.min(Math.abs(ang-90),Math.abs(ang-270))>p.t&&Math.hypot(z,x)>1;
  W[i*N+j]=inw?0:Math.exp(-Math.hypot(z,x)/(N/6));}
 const ts=lin(20,80,60),els=ts.map(stretch),
 thick=p.T/Math.cos(p.t*PI/180);
 return {metrics:[['Images in the tilt series',n],['Dose per image (e⁻/Å²)',per],['Missing wedge (fraction of directions)',miss],['Elongation along the beam (times)',el],['Resolution from the Crowther limit (Å)',res],['Finest detail this pixel can record (Å)',2*p.a],['Thickness at the highest tilt (nm)',thick],['Electrons left after that thickness (%)',100*Math.exp(-thick/280)],['Geometry',p.g],['Verdict',thick>400?'too thick at high tilt, thin the specimen':'the series should work']],note:'The sampling theorem of Crowther says the resolution of a tomogram is the thickness times pi divided by the number of views in half a turn, which is the same as the thickness times the tilt step in radians. A thick specimen therefore needs small steps, and each of the many images gets very few electrons. Subtomogram averaging recovers the missing wedge, because the same object is seen in many orientations.',plots:[plot('Elongation against the tilt range','Largest tilt (°)','Elongation along the beam',[['Elongation',ts,els],['Yours',[p.t,p.t],[1,Math.max(...els)],'dash']],{ymin:1})],maps:[map('What is measured in reciprocal space','1/d across','1/d along the beam',lin(-1,1,N),lin(-1,1,N),W,{})]};});
E('subtomogram-averaging','Averaging inside the cell','','Picking the same object out of many tomograms and averaging it fills in the missing wedge and reaches resolutions that a single tomogram never could.','n:Subtomograms, log₁₀:4:1:6;w:Missing wedge per tomogram (fraction):0.33:0:0.6;o:Orientations covered (°):180:10:180;B:B factor (Å²):200:50:800;d:Resolution wanted (Å):8:3:40;c#:Symmetry:1:1:60;f:Correctly aligned (%):60:5:100',p=>{const N=Math.pow(10,p.n)*p.c*p.f/100,
 cover=1-p.w*Math.exp(-(p.o/60)),
 snr=Math.sqrt(N*cover)*Math.exp(-p.B/(4*p.d*p.d))*.08,
 need=Math.pow(.08*Math.exp(-p.B/(4*p.d*p.d)),-2)*9/cover/p.c/(p.f/100),
 ds=lin(3,40,120),ns=ds.map(d=>Math.pow(.08*Math.exp(-p.B/(4*d*d)),-2)*9/cover/p.c/(p.f/100)),
 /* solve 9/(.08 e^(−B/4d²))² / (cover c f) = 10^n c f for d */good=Math.pow(10,p.n)*(p.c*p.f/100)**2*cover*.0064/9,reach=good>1?Math.max(3,Math.min(40,Math.sqrt(p.B/(2*Math.log(good))))):40,
 ws=lin(0,.6,60),cs=ws.map(W=>1-W*Math.exp(-(p.o/60)));
 return {metrics:[['Subtomograms used',Math.pow(10,p.n)],['Counting symmetry and alignment',N],['Coverage of reciprocal space',cover],['Signal at '+p.d+' Å',snr],['Subtomograms needed for '+p.d+' Å',need],['Resolution reachable (Å)',reach],['Gain from the orientations (%)',100*(cover/(1-p.w)-1)],['Verdict',snr>3?'the resolution asked for should be reached':'collect more tomograms or average over symmetry']],note:'Averaging works inside a cell for the same reason it works for purified particles, and because the objects sit in many orientations the wedges of different tomograms fill each other in. Ribosomes in cells have reached better than 3 Å this way.',plots:[plot('Subtomograms needed','Resolution (Å)','log₁₀ number',[['Needed',ds,ns.map(v=>L10(Math.max(1,v)))],['Available',[3,40],[L10(Math.max(1,N)),L10(Math.max(1,N))],'dash']],{revx:true}),plot('How the orientations fill the wedge','Missing wedge per tomogram','Coverage',[['Coverage',ws,cs],['Yours',[p.w,p.w],[0,1],'dash']],{ymin:0,ymax:1})]};});
})();
