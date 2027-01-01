/* Image Processing for Microscopy Academy — from light to pixels: sampling, noise and the camera. */
(()=>{'use strict';const {family,plot,map,lin,rng}=QSeq,{idx,sum}=QSeq.ma,
 {mean,vari,sd,peak,low,img,apply,norm,rms,corr,pois,camera,airy,gaussPSF,fwhmOf,convF,blur,medianF,hist,otsu,thresh,label,props,scene,shade,acquire,show,showPix,line,clamp}=QSeq.mi,PI=Math.PI;
const E=QSeq.ma.tidy(family('micro-pixels',{title:'From Light To Pixels',tag:'PIXELS',
 blurb:'How a picture is made: sampling and the Nyquist rule, the scale bar, bit depth and clipping, photon noise, camera gain and read noise, dark current, uneven illumination, the offset, dead and hot pixels, binning, exposure and dynamic range, and fading over a time series.',
 model:'Pictures are made from a known object: the light is blurred by the lens, counted as photons and turned into numbers by a camera model with gain, read noise and an offset. Because the truth is known, every error can be measured.'}));

E('sampling-and-nyquist','How small must a pixel be?','','A lens blurs a point into a spot. If pixels are larger than half the spot, the picture loses detail that the lens had already delivered.',
 'na:Numerical aperture:1.4:0.3:1.49;lam:Wavelength (nm):520:380:750;px:Pixel size in the sample (nm):65:20:400;d:Distance of two beads (nm):250:100:1200;ph#:Photons in the brightest pixel:800:50:5000;S#:Random seed:1:1:999',p=>{
 const r=rng(p.S),lam=p.lam/1000,px=p.px/1000,fine=.01,N=256,psf=airy(N,{na:p.na,lam,px:fine});
 const fwhm=fwhmOf(psf,N)*fine*1000,abbe=lam/(2*p.na)*1000,ny=fwhm/2;
 /* two beads on a fine grid, blurred, then collected into camera pixels */
 const t=img(N),c=(N-1)/2,hd=p.d/1000/fine/2;
 t[Math.round(c)*N+Math.round(c-hd)]=1;t[Math.round(c)*N+Math.round(c+hd)]=1;
 const b=convF(t,psf),bin=Math.max(1,Math.round(px/fine)),M=Math.floor(N/bin),out=img(M);
 for(let i=0;i<M;i++)for(let j=0;j<M;j++){let s=0;for(let u=0;u<bin;u++)for(let v=0;v<bin;v++)s+=b[(i*bin+u)*N+j*bin+v];out[i*M+j]=s;}
 const mx=peak(out)||1,counts=apply(out,v=>v/mx*p.ph),meas=camera(counts,r,{g:1,read:2,off:100});
 const row=idx(M).map(j=>meas[Math.floor(M/2)*M+j]-100),cm=idx(M).map(j=>(j-(M-1)/2)*px*1000);
 /* dip between the two beads, as a share of the peaks */
 const mid=Math.round((M-1)/2),half=Math.max(1,Math.round(hd*fine/px)),pa=Math.max(...row.slice(Math.max(0,mid-half-2),mid)),pb=Math.max(...row.slice(mid+1,mid+half+3)),dip=1-row[mid]/((pa+pb)/2||1);
 const fineRow=idx(N).map(j=>b[Math.round(c)*N+j]/peak(b)),fx=idx(N).map(j=>(j-c)*fine*1000);
 return {metrics:[['Width of the spot (FWHM, nm)',fwhm],['Largest useful pixel, half the width (nm)',ny],['Pixel used (nm)',p.px],['Pixels across the spot',fwhm/p.px],
  ['Resolution limit of Abbe, λ/2NA (nm)',abbe],['Dip between the two beads (%)',100*dip],['Two beads seen apart?',dip>.26?'yes, the dip is deeper than 26 %':'no, they merge into one spot']],
 note:'Nyquist asks for at least two pixels across the smallest feature, so the pixel in the sample should be about half the spot width or less; two to three pixels is the usual choice. Larger pixels collect more light per pixel but throw away resolution the lens has already paid for. Smaller pixels spread the same photons over more pixels and make each one noisier without adding information.',
 plots:[plot('Across the two beads, before the camera','Position (nm)','Brightness',[['Light at the detector',fx,fineRow]],{}),
  plot('What the camera reads','Position (nm)','Counts above the offset',[['Pixels',cm,row,'stick'],['Pixels',cm,row,'dots']],{}),
  plot('Dip against pixel size','Pixel size (nm)','Dip between the beads (%)',(()=>{const ps=lin(20,400,25);return [['Dip',ps,ps.map(q=>{const bn=Math.max(1,Math.round(q/1000/fine)),Mq=Math.floor(N/bn);let best=0;const rw=idx(Mq).map(j=>{let s=0;for(let u=0;u<bn;u++)for(let v=0;v<bn;v++)s+=b[(Math.floor(Mq/2)*bn+u)*N+j*bn+v];return s;}),md=Math.round((Mq-1)/2),hf=Math.max(1,Math.round(hd*fine/(q/1000))),a=Math.max(...rw.slice(Math.max(0,md-hf-2),md)),bq=Math.max(...rw.slice(md+1,md+hf+3));best=100*(1-rw[md]/(((a+bq)/2)||1));return Math.max(0,best);})],['Nyquist pixel',[ny,ny],[0,100],'dash']];})(),{})],
 maps:[show('The two beads as the camera sees them',meas,M,px,{gain:.6})]};});

E('pixel-size-calibration','What is a pixel worth?','','Every length in a picture is a number of pixels until a ruler is imaged. A graticule with known spacing turns pixels into micrometres.',
 'sp:True spacing of the grid (µm):10:2:50;mag:Magnification:20:4:150;cam:Camera pixel (µm):6.5:3:16;n#:Picture size (pixels):256:64:256;ph#:Photons:400:50:3000;tilt:Tilt of the grid (°):3:0:20;S#:Random seed:1:1:999',p=>{
 const r=rng(p.S),px=p.cam/p.mag,n=1<<Math.round(Math.log2(p.n)),per=p.sp/px,a=p.tilt*PI/180;
 const t=img(n);for(let i=0;i<n;i++)for(let j=0;j<n;j++){const u=j*Math.cos(a)+i*Math.sin(a),v=-j*Math.sin(a)+i*Math.cos(a);
  t[i*n+j]=(Math.abs((u/per)-Math.round(u/per))<.08||Math.abs((v/per)-Math.round(v/per))<.08)?1:0;}
 const psf=gaussPSF(n,1.2),im=acquire(t,n,{psf,photons:p.ph,bg:8,r}),prof=idx(n).map(j=>mean(idx(n).map(i=>im[i*n+j])));
 /* spacing from the Fourier transform of a line through the picture */
 const mi0=mean(im),hw=i=>.5-.5*Math.cos(2*PI*(i+.5)/n),F=QSeq.mi.fft2(apply(im,(v,i)=>(v-mi0)*hw(i%n)*hw(Math.floor(i/n))),null,false),S=QSeq.mi.spec(F),half=n>>1;
 const acc=new Float64Array(half),cnt=new Float64Array(half);
 for(let i=0;i<n;i++)for(let j=0;j<n;j++){const q=Math.round(Math.hypot(i-half,j-half));if(q<half){acc[q]+=S[i*n+j];cnt[q]++;}}
 const rad=idx(half).map(q=>cnt[q]?acc[q]/cnt[q]:0);
 /* the strongest point of the two-dimensional transform, placed between the points with its neighbours; the soft window keeps the peak clean */
 let top=-1;for(let i=1;i<n-1;i++)for(let j=half;j<n-1;j++)if(Math.hypot(i-half,j-half)>1.9&&(top<0||S[i*n+j]>S[top]))top=i*n+j;
 const sub=s=>{const [a0,b0,c0]=[top-s,top,top+s].map(q=>Math.log(S[q]+1e-300)),d=a0-2*b0+c0;return d?.5*(a0-c0)/d:0;},
  fit=Math.hypot(Math.floor(top/n)+sub(n)-half,top%n+sub(1)-half);
 const perFound=n/fit,calib=p.sp/perFound,err=100*(calib-px)/px;
 return {metrics:[['True size of a pixel in the sample (nm)',px*1000],['Period found in the picture (pixels)',perFound],['Calibration from the grid (nm per pixel)',calib*1000],
  ['Error of the calibration (%)',err],['A 20 pixel object would be called (µm)',20*calib],['and really is (µm)',20*px],['Periods across the picture',n/per]],
 note:'The scale comes from the camera pixel divided by the magnification, but the true magnification of an objective is rarely the number written on it. A graticule or a bead of known size settles it. Because every area is the square of a length, a one per cent error in calibration is two per cent in area. The Fourier peak is used here because it averages over the whole grid and does not care about tilt.',
 plots:[plot('Mean profile across the grid','Pixel','Mean counts',[['Picture',idx(n),prof]],{}),
  plot('Fourier transform of the picture','Cycles per pixel','Strength',[['Power',idx(half).map(q=>q/n),rad],['Peak used',[fit/n,fit/n],[0,peak(rad)],'dash']],{})],
 maps:[show('The graticule',im,n,px,{})]};});

E('bit-depth-and-clipping','Bit depth, clipping and rounding','','A camera turns electrons into whole numbers in a fixed range. Too few bits make steps; too much light runs into the ceiling and flattens the bright parts.',
 'bits#:Bits:12:4:16;ph#:Photons in the brightest spot:3000:100:30000;g:Gain (electrons per count):2:0.1:20;off#:Offset (counts):100:0:500;n#:Picture size:96:64:160;S#:Random seed:1:1:999',p=>{
 const r=rng(p.S),n=1<<Math.round(Math.log2(p.n)),s=scene('Round cells',n,{m:9,bright:1},rng(p.S)),psf=gaussPSF(n,1.5);
 const clean=apply(convF(s.t,psf),v=>Math.max(0,v)),mx=peak(clean)||1,phot=apply(clean,v=>v/mx*p.ph+5);
 const full=(1<<p.bits)-1,cam=camera(phot,r,{g:p.g,read:2,off:Math.min(p.off,full),full}),
  ideal=camera(phot,rng(p.S),{g:1,read:2,off:100,full:65535});
 const satN=sum(Array.from(cam,v=>v>=full?1:0)),step=p.g,dyn=20*Math.log10(full*p.g/2);
 const trueB=apply(phot,v=>v),fit=(()=>{const x=[],y=[];for(let i=0;i<cam.length;i++){x.push(trueB[i]);y.push((cam[i]-Math.min(p.off,full))*p.g);}
  const mx2=mean(x),my=mean(y);let sxy=0,sxx=0;for(let i=0;i<x.length;i++){sxy+=(x[i]-mx2)*(y[i]-my);sxx+=(x[i]-mx2)**2;}return sxy/sxx;})();
 const bright=Array.from(cam).map((v,i)=>[trueB[i],(v-Math.min(p.off,full))*p.g]).filter((q,i)=>i%7===0);
 return {metrics:[['Largest number the camera can write',full],['Counts per photon',1/p.g],['Smallest step in photons',step],
  ['Pixels at the ceiling (%)',100*satN/cam.length],['Slope of read against true (1 is perfect)',fit],
  ['Noise added by rounding (photons, RMS)',p.g/Math.sqrt(12)],['Shot noise of the brightest pixel (photons)',Math.sqrt(p.ph)],
  ['Dynamic range (dB)',dyn]],
 note:'Rounding to whole counts adds a noise of one step divided by the square root of twelve. As long as that is well below the photon noise, nothing is lost, which is the rule for choosing the gain. Clipping is different: once a pixel reaches the ceiling its value is a lower limit, and any mean, ratio or fit that uses it is wrong. Saturated pixels should be found and left out, not trusted.',
 plots:[plot('What the camera writes against the true light','True photons','Photons read back',[['Pixels',bright.map(q=>q[0]),bright.map(q=>q[1]),'dots'],['Perfect',[0,peak(trueB)],[0,peak(trueB)],'dash']],{}),
  plot('Histogram of the picture','Counts','Pixels',(()=>{const h=hist(cam,60);return [['Pixels',h.edges,Array.from(h.h),'bar']];})(),{})],
 maps:[show('With this bit depth',cam,n,.065,{}),show('With 16 bits and low gain',ideal,n,.065,{})]};});

E('photon-shot-noise','Counting photons','','Light arrives in whole photons at random times. The spread of the count is its own square root, which sets the quality of every picture.',
 'ph#:Mean photons per bright pixel:50:1:2000;bg#:Background photons:5:0:200;n#:Picture size:96:64:160;rep#:Repeated pictures:20:2:60;S#:Random seed:1:1:999',p=>{
 const r=rng(p.S),n=1<<Math.round(Math.log2(p.n)),s=scene('Round cells',n,{m:8},rng(p.S)),psf=gaussPSF(n,1.5),
  clean=apply(convF(s.t,psf),v=>Math.max(0,v)),mx=peak(clean)||1,lam=apply(clean,v=>v/mx*p.ph+p.bg);
 const shots=idx(p.rep).map(()=>apply(lam,v=>pois(r,v)));
 const bright=[],dark=[];for(let i=0;i<lam.length;i++){if(lam[i]>.8*p.ph)bright.push(i);if(lam[i]<p.bg*1.05)dark.push(i);}
 const pick=bright[0]??0,trace=shots.map(q=>q[pick]);
 const mB=mean(shots.map(q=>mean(bright.map(i=>q[i])))),sB=mean(bright.map(i=>sd(shots.map(q=>q[i]))));
 const snr=(p.ph)/Math.sqrt(p.ph+p.bg),avgN=apply(lam,()=>0);shots.forEach(q=>{for(let i=0;i<q.length;i++)avgN[i]+=q[i]/p.rep;});
 const h=hist(bright.map(i=>shots[0][i]),Math.max(6,Math.min(40,Math.round(4*Math.sqrt(p.ph)))));
 return {metrics:[['Mean count in a bright pixel',mB],['Spread between repeats',sB],['Square root of the mean',Math.sqrt(mB)],
  ['Signal to noise of one pixel',snr],['After averaging all repeats',snr*Math.sqrt(p.rep)],
  ['Photons needed for 5 % precision',400],['Relative error of one pixel (%)',100/Math.sqrt(Math.max(1,p.ph))]],
 note:'The number of photons counted in a fixed time follows the Poisson law, for which the variance equals the mean. The relative error is therefore one over the square root of the count: a hundred photons give ten per cent, ten thousand give one per cent. No camera and no filter can beat this; only more light or more time can. Averaging repeats improves the ratio as the square root of their number.',
 plots:[plot('One bright pixel over repeated pictures','Picture','Photons',[['Counts',idx(p.rep),trace,'stick'],['Mean',[0,p.rep-1],[mB,mB],'dash']],{}),
  plot('Spread of the bright pixels','Photons','Pixels',[['One picture',h.edges,Array.from(h.h),'bar'],['Poisson',h.edges,h.edges.map(v=>{const k=Math.round(v);let lg=-mB+k*Math.log(Math.max(mB,1e-9));for(let q=2;q<=k;q++)lg-=Math.log(q);return bright.length*h.w*Math.exp(lg);}),'dash']],{}),
  plot('Error against photons','Photons collected','Relative error (%)',(()=>{const q=lin(0,3.5,30).map(v=>10**v);return [['Shot noise',q,q.map(v=>100/Math.sqrt(v))],['This picture',[p.ph,p.ph],[0,100/Math.sqrt(Math.max(1,p.ph))],'dash']];})(),{ymin:0})],
 maps:[show('One picture',shots[0],n,.065,{}),show('Mean of all repeats',avgN,n,.065,{})]};});

E('camera-gain','Gain and the photon transfer curve','','Point the camera at an even light, change the brightness and plot the variance against the mean. The slope gives the gain, the intercept the read noise.',
 'g:True gain (electrons per count):1.8:0.2:10;read:True read noise (electrons):2.5:0.2:20;off#:Offset (counts):100:0:500;lev#:Brightness levels:12:4:30;pix#:Pixels per level:2000:200:8000;S#:Random seed:1:1:999',p=>{
 const r=rng(p.S),levels=lin(0,Math.log10(20000),p.lev).map(v=>10**v),M=[],V=[];
 for(const L of levels){const a=new Float64Array(p.pix).fill(L),c=camera(a,r,{g:p.g,read:p.read,off:p.off,full:65535});
  M.push(mean(c)-p.off);V.push(vari(c));}
 /* each variance has the same relative error, so weight by one over its square */
 /* levels near the largest count are cut off and left out */
 const use=levels.map(L=>L/p.g+5*Math.sqrt(L+p.read**2)/p.g+p.off<65535),w=V.map((v,i)=>use[i]?1/Math.max(v*v,1e-9):0),sw=sum(w),mx=sum(M.map((v,i)=>w[i]*v))/sw,my=sum(V.map((v,i)=>w[i]*v))/sw;
 let sxy=0,sxx=0;for(let i=0;i<M.length;i++){sxy+=w[i]*(M[i]-mx)*(V[i]-my);sxx+=w[i]*(M[i]-mx)**2;}
 const slope=sxy/sxx,inter=my-slope*mx,gFound=1/slope,readFound=Math.sqrt(Math.max(0,inter))*gFound;
 return {metrics:[['Gain found (electrons per count)',gFound],['True gain',p.g],['Read noise found (electrons)',readFound],['True read noise',p.read],
  ['Intercept of the line (counts²)',inter],['Photons for which shot noise equals read noise',p.read**2],
  ['Counts at which the two noises are equal',p.read**2/p.g]],
 note:'For a camera the variance of a pixel is the mean signal in counts divided by the gain (in electrons per count), plus a constant from the read noise. A straight line through variance against mean therefore measures both at once, with no knowledge of the light source. Below the crossing point the picture is read-noise limited and longer exposure helps a lot; above it the picture is photon limited and only more photons help.'+(use.every(Boolean)?'':' The brightest levels here exceed the largest count the camera can store (65 535). Their variance collapses, so they are left out of the line.'),
 plots:[plot('Photon transfer curve','Mean above the offset (counts)','Variance (counts²)',[['Levels',M,V,'dots'],['Straight line',M,M.map(v=>inter+slope*v),'dash']],{}),
  plot('Noise against signal','Mean above the offset (counts)','Noise (counts, RMS)',[['Measured',M,V.map(v=>Math.sqrt(v)),'dots'],['Read noise alone',[M[0],M.at(-1)],[Math.sqrt(Math.max(0,inter)),Math.sqrt(Math.max(0,inter))],'dash'],['Shot noise alone',M,M.map(v=>Math.sqrt(Math.max(v,0)/Math.max(1e-6,gFound)))]],{})]};});

E('read-noise-and-dark','Read noise, dark current and the faint limit','','In dim light the camera itself decides what can be seen. Read noise is added once per picture, dark current grows with time.',
 'ph:Photons per pixel per second:40:0.2:400;t:Exposure (s):0.5:0.01:10;read:Read noise (electrons):2:0.2:20;dark:Dark current (electrons per second):0.1:0:10;em:Camera=Scientific CMOS|Cooled CCD|Electron multiplying;n#:Picture size:96:64:160;S#:Random seed:1:1:999',p=>{
 const r=rng(p.S),n=1<<Math.round(Math.log2(p.n)),s=scene('Beads',n,{m:14},rng(p.S)),psf=gaussPSF(n,1.4),
  clean=apply(convF(s.t,psf),v=>Math.max(0,v)),mx=peak(clean)||1;
 const read=p.em==='Cooled CCD'?Math.max(p.read,6):p.em==='Electron multiplying'?Math.max(.02,p.read/30):p.read,
  excess=p.em==='Electron multiplying'?Math.SQRT2:1; /* multiplication noise of an EMCCD */
 const sig=p.ph*p.t,dk=p.dark*p.t,lam=apply(clean,v=>v/mx*sig+dk);
 /* multiplication noise is added as extra spread, not as extra signal */
 const im=apply(lam,v=>{const e=pois(r,Math.max(0,v));return e+Math.sqrt(Math.max(0,(excess*excess-1)*Math.max(v,0)))*r.normal()+read*r.normal()+100;});
 const snr=sig/Math.sqrt(excess*excess*(sig+dk)+read*read),snrIdeal=sig/Math.sqrt(sig);
 const ts=lin(.01,2,40),curve=ts.map(t=>p.ph*t/Math.sqrt(excess*excess*(p.ph*t+p.dark*t)+read*read));
 const detect=(()=>{let t=.001;for(let q=0;q<4000;q++){const S=p.ph*t;if(S/Math.sqrt(excess*excess*(S+p.dark*t)+read*read)>=5)return t;t*=1.01;}return NaN;})();
 return {metrics:[['Signal in the exposure (electrons)',sig],['Dark charge (electrons)',dk],['Read noise used (electrons)',read],
  ['Signal to noise',snr],['Best possible, photon noise alone',snrIdeal],['Share of the best (%)',100*snr/snrIdeal],
  ['Exposure needed for a ratio of 5 (s)',detect],['Read noise matters below (electrons of signal)',read*read]],
 note:'Three noises add in quadrature: the shot noise of the signal, the shot noise of the dark charge and the read noise. A scientific CMOS camera reads with one or two electrons and wins at short exposures. A cooled CCD has more read noise but almost no dark current, which suits long exposures. An electron multiplying camera makes the read noise negligible but multiplies with its own randomness, which costs a factor of the square root of two in signal to noise, as if half the photons were lost.',
 plots:[plot('Signal to noise against exposure','Exposure (s)','Signal to noise',[['This camera',ts,curve],['Photon noise only',ts,ts.map(t=>Math.sqrt(p.ph*t)),'dash']],{}),
  plot('Line through the beads','Pixel','Counts',[['Picture',idx(n),idx(n).map(j=>im[Math.floor(n/2)*n+j])]],{})],
 maps:[show('The faint beads',im,n,.065,{})]};});

E('flat-field','Uneven illumination and the flat field','','Light is brighter in the middle of the field than at the edge. A picture of an even sample measures the pattern so it can be divided out.',
 'amp:Fall of the light at the corner (%):45:0:90;vig:Extra dimming by the lens (%):15:0:60;n#:Picture size:128:64:192;ph#:Photons:600:50:4000;fl#:Flat field pictures to average:8:1:40;S#:Random seed:1:1:999',p=>{
 const r=rng(p.S),n=1<<Math.round(Math.log2(p.n)),px=.13;
 const gainMap=(()=>{const g=img(n),c=(n-1)/2;for(let i=0;i<n;i++)for(let j=0;j<n;j++){const q=Math.hypot(i-c,j-c)/(c*Math.SQRT2);
  g[i*n+j]=(1-p.amp/100*q*q)*(1-p.vig/100*q**4);}return g;})();
 const s=scene('Round cells',n,{m:16,rad:n/16},rng(p.S)),psf=gaussPSF(n,1.4),clean=apply(convF(s.t,psf),v=>Math.max(0,v)),mx=peak(clean)||1;
 const raw=camera(apply(clean,(v,i)=>(v/mx*p.ph+10)*gainMap[i]),r,{g:1,read:2,off:100});
 const flat=(()=>{const a=img(n);for(let q=0;q<p.fl;q++){const one=camera(apply(gainMap,v=>v*p.ph*.8),r,{g:1,read:2,off:100});for(let i=0;i<a.length;i++)a[i]+=(one[i]-100)/p.fl;}return a;})();
 const fm=mean(flat),corr2=apply(raw,(v,i)=>(v-100)*fm/Math.max(flat[i],1e-6)+100);
 /* the same masks, taken from the known object, are used for both pictures */
 const {L:TL,k:tk}=label(thresh(clean,peak(clean)*.25),n),base=props(TL,tk,n,clean).filter(o=>o.area>12&&!o.edge),c0=(n-1)/2;
 const cellStat=im=>{const q=props(TL,tk,n,im);return base.map(o=>{const m=q.find(z=>z.id===o.id);return [Math.hypot(o.y-c0,o.x-c0)/c0,m.mean-100];});};
 const trueIm=apply(clean,v=>v/mx*p.ph+10),A=cellStat(raw),B=cellStat(corr2),C=cellStat(apply(trueIm,v=>v+100)),slope=a=>{if(a.length<3)return NaN;const x=a.map(q=>q[0]),y=a.map(q=>q[1]),mx2=mean(x),my=mean(y);
  let sxy=0,sxx=0;for(let i=0;i<x.length;i++){sxy+=(x[i]-mx2)*(y[i]-my);sxx+=(x[i]-mx2)**2;}return sxy/sxx/(my||1)*100;};
 return {metrics:[['Light at the corner, as written (%)',100*gainMap[0]],['Spread of the raw picture background (%)',100*sd(Array.from(flat))/fm],
  ['Cells measured',A.length],['Brightness against distance, raw (% per field radius)',slope(A)],['after flat fielding (% per field radius)',slope(B)],['in the object itself (% per field radius)',slope(C)],
  ['Noise added by the flat field (%)',100/Math.sqrt(Math.max(1,p.fl)*p.ph*.8)],['Flat pictures averaged',p.fl]],
 note:'Correction divides the picture by the measured gain map after subtracting the offset. The flat field must be taken with the same light path and must itself be nearly noise free, which is why many are averaged: a noisy flat field adds its noise to every picture it corrects. Without correction, cell brightness depends on where the cell sat in the field, which quietly biases every comparison.',
 plots:[plot('Brightness of cells against distance from the centre','Distance from the centre (fraction of the radius)','Mean counts above the offset',
   [['Raw',A.map(q=>q[0]),A.map(q=>q[1]),'dots'],['Corrected',B.map(q=>q[0]),B.map(q=>q[1]),'dots'],['True object',C.map(q=>q[0]),C.map(q=>q[1]),'dots']],{}),
  plot('Profile across the middle','Pixel','Counts',[['Raw',idx(n),idx(n).map(j=>raw[Math.floor(n/2)*n+j])],['Corrected',idx(n),idx(n).map(j=>corr2[Math.floor(n/2)*n+j])]],{})],
 maps:[show('Raw picture',raw,n,px,{}),show('Measured flat field',flat,n,px,{}),show('After flat fielding',corr2,n,px,{})]};});

E('background-and-offset','The offset, the background and the zero','','A camera adds a constant so that noise never goes below zero, and the sample adds a glow of its own. Both must go before any ratio is taken.',
 'off#:Camera offset (counts):100:0:600;bg#:Background light (photons):40:0:300;sig#:Signal above background (photons):60:5:600;grad:Slope of the background across the field (%):30:0:100;n#:Picture size:96:64:160;S#:Random seed:1:1:999',p=>{
 const r=rng(p.S),n=1<<Math.round(Math.log2(p.n)),s=scene('Round cells',n,{m:10},rng(p.S)),psf=gaussPSF(n,1.4),
  clean=apply(convF(s.t,psf),v=>Math.max(0,v)),mx=peak(clean)||1;
 const bgMap=img(n);for(let i=0;i<n;i++)for(let j=0;j<n;j++)bgMap[i*n+j]=p.bg*(1+p.grad/100*(j/n-.5));
 const im=camera(apply(clean,(v,i)=>v/mx*p.sig+bgMap[i]),r,{g:1,read:2,off:p.off});
 const m=thresh(im,otsu(im)),{L,k}=label(m,n),ob=props(L,k,n,im).filter(o=>o.area>15);
 const corner=[];for(let i=0;i<n;i++)for(let j=0;j<n;j++)if(!m[i*n+j])corner.push(im[i*n+j]);
 const bgLevel=QSeq.ml.median(corner);
 const trueRatio=(o,q)=>o/q,raw=ob.length>1?ob[0].mean/ob[1].mean:NaN,
  sub=ob.length>1?(ob[0].mean-bgLevel)/(ob[1].mean-bgLevel):NaN,
  onlyOff=ob.length>1?(ob[0].mean-p.off)/(ob[1].mean-p.off):NaN;
 const want=(()=>{if(ob.length<2)return NaN;const f=o=>{let s2=0,c=0;for(let i=0;i<n;i++)for(let j=0;j<n;j++)if(L[i*n+j]===o.id){s2+=clean[i*n+j]/mx*p.sig;c++;}return s2/c;};return f(ob[0])/f(ob[1]);})();
 return {metrics:[['Offset written by the camera',p.off],['Background measured beside the cells',bgLevel-p.off],['Background put in',p.bg],
  ['Ratio of two cells, nothing removed',raw],['with the offset removed only',onlyOff],['with offset and background removed',sub],['true ratio of the two cells',want],
  ['Error of the untreated ratio (%)',100*(raw-want)/want]],
 note:'The offset is a property of the camera and is the same in every picture; it is measured from a dark frame. The background is light that does not come from the object, from out of focus planes, from the medium and from the glass. A ratio taken before both are removed is pulled towards one, which hides real differences. The background is best measured close to the object, since it is rarely flat.',
 plots:[plot('Histogram of the picture','Counts','Pixels',(()=>{const h=hist(im,60);return [['Pixels',h.edges,Array.from(h.h),'bar'],['Offset',[p.off,p.off],[0,peak(h.h)],'dash'],['Background level',[bgLevel,bgLevel],[0,peak(h.h)],'dash']];})(),{}),
  plot('Profile across the field','Pixel','Counts',[['Picture',idx(n),idx(n).map(j=>im[Math.floor(n/2)*n+j])],['Background put in',idx(n),idx(n).map(j=>p.off+bgMap[Math.floor(n/2)*n+j])],'dash'].slice(0,2),{})],
 maps:[show('The picture',im,n,.065,{})]};});

E('hot-pixels','Dead, hot and flickering pixels','','A few pixels of every camera read far too high or too low. They are fixed in place, so they can be found once and repaired.',
 'hot:Share of hot pixels (%):0.4:0:5;dead:Share of dead pixels (%):0.2:0:5;amp#:How high a hot pixel reads (counts):900:100:5000;ph#:Photons:200:20:2000;rad#:Median filter radius:1:1:4;n#:Picture size:96:64:160;S#:Random seed:1:1:999',p=>{
 const r=rng(p.S),n=1<<Math.round(Math.log2(p.n)),s=scene('Filaments',n,{m:6},rng(p.S)),psf=gaussPSF(n,1.3),
  clean=apply(convF(s.t,psf),v=>Math.max(0,v)),mx=peak(clean)||1,good=camera(apply(clean,v=>v/mx*p.ph+15),r,{g:1,read:2,off:100});
 const bad=Float64Array.from(good),mask=new Uint8Array(n*n);
 for(let i=0;i<n*n;i++){const u=r();if(u<p.hot/100){bad[i]=100+p.amp;mask[i]=1;}else if(u<(p.hot+p.dead)/100){bad[i]=100;mask[i]=2;}}
 const med=medianF(bad,n,p.rad);
 /* repair only the known bad pixels: average of the good neighbours */
 const fixed=Float64Array.from(bad);for(let i=0;i<n;i++)for(let j=0;j<n;j++){if(!mask[i*n+j])continue;let s2=0,c=0;
  for(const [u,v] of [[1,0],[-1,0],[0,1],[0,-1],[1,1],[1,-1],[-1,1],[-1,-1]]){const y=i+u,x=j+v;if(y<0||x<0||y>=n||x>=n||mask[y*n+x])continue;s2+=bad[y*n+x];c++;}
  fixed[i*n+j]=c?s2/c:QSeq.ml.median(Array.from(bad));}
 const nBad=sum(Array.from(mask,v=>v?1:0));
 return {metrics:[['Bad pixels',nBad],['Share of the picture (%)',100*nBad/(n*n)],
  ['Error left by the median filter (RMS counts)',rms(med,good)],['Error left by repairing the known pixels',rms(fixed,good)],
  ['Error of the raw picture',rms(bad,good)],['Brightest false spot in the raw picture',peak(bad)-peak(good)],
  ['Detail lost by the median filter (correlation with the true picture)',corr(med,good)]],
 note:'A camera map of hot and dead pixels is measured once, from a dark frame and a bright flat field, and stored. Repairing only those pixels leaves the rest of the picture untouched. A median filter over the whole picture also removes them but softens every real detail, which matters most for single molecules and thin filaments, exactly the features that look like hot pixels.',
 plots:[plot('Line through the picture','Pixel','Counts',[['With bad pixels',idx(n),idx(n).map(j=>bad[Math.floor(n/2)*n+j])],['Repaired',idx(n),idx(n).map(j=>fixed[Math.floor(n/2)*n+j])],['True',idx(n),idx(n).map(j=>good[Math.floor(n/2)*n+j])]],{}),
  plot('Histogram of the bright tail','Counts','Pixels',(()=>{const h=hist(bad,80);return [['Pixels',h.edges,Array.from(h.h).map(v=>Math.log10(1+v)),'bar']];})(),{})],
 maps:[show('Raw, with bad pixels',bad,n,.065,{}),show('After repair',fixed,n,.065,{}),show('After a median filter',med,n,.065,{})]};});

E('binning','Binning: brighter but coarser','','Joining neighbouring pixels on the chip adds their light before the noise of reading. The picture gets brighter and noisier per area, and loses detail.',
 'b#:Binning (pixels on a side):2:1:8;ph#:Photons in a bright pixel:25:1:400;read:Read noise (electrons):3:0.2:20;px:Pixel in the sample (nm):65:20:300;na:Numerical aperture:1.4:0.3:1.49;n#:Picture size:128:64:192;S#:Random seed:1:1:999',p=>{
 const r=rng(p.S),n=1<<Math.round(Math.log2(p.n)),s=scene('Beads',n,{m:12},rng(p.S)),psf=airy(n,{na:p.na,px:p.px/1000}),
  clean=apply(convF(s.t,psf),v=>Math.max(0,v)),mx=peak(clean)||1,lam=apply(clean,v=>v/mx*p.ph+2);
 const one=camera(lam,r,{g:1,read:p.read,off:100});
 const b=Math.max(1,Math.min(p.b,n/8)),M=Math.floor(n/b),binned=img(M);
 {const a=img(M);for(let i=0;i<M;i++)for(let j=0;j<M;j++){let s2=0;for(let u=0;u<b;u++)for(let v=0;v<b;v++)s2+=lam[(i*b+u)*n+j*b+v];a[i*M+j]=s2;}
  const c=camera(a,rng(p.S+7),{g:1,read:p.read,off:100});for(let i=0;i<c.length;i++)binned[i]=c[i];}
 const snr1=p.ph/Math.sqrt(p.ph+2+p.read**2),snrB=(b*b*p.ph)/Math.sqrt(b*b*(p.ph+2)+p.read**2);
 const fwhm=fwhmOf(psf,n)*p.px,sampled=fwhm/(p.px*b);
 return {metrics:[['Pixels joined',b*b],['Signal to noise of one pixel',snr1],['after binning',snrB],['Gain in signal to noise',snrB/snr1],
  ['Best possible gain, if read noise were zero',b],['Pixel in the sample after binning (nm)',p.px*b],
  ['Pixels across the spot after binning',sampled],['Still sampled well enough?',sampled>=2?'yes':'no, detail is lost']],
 note:'Binning adds charge before the amplifier, so the read noise is paid once for the group instead of once for each pixel. When read noise dominates, the signal to noise grows almost with the number of pixels joined; when photon noise dominates, it grows only as the square root, exactly as it would if the pixels were added afterwards. The price is resolution: beyond two pixels across the spot, binning throws away what the lens delivered.',
 plots:[plot('Gain against binning','Pixels on a side','Signal to noise',(()=>{const bs=idx(8).map(i=>i+1);return [['Binned',bs,bs.map(q=>(q*q*p.ph)/Math.sqrt(q*q*(p.ph+2)+p.read**2))],['Photon limit',bs,bs.map(q=>q*q*p.ph/Math.sqrt(q*q*(p.ph+2)))],['Two pixels across the spot',[fwhm/p.px/2,fwhm/p.px/2],[0,(64*p.ph)/Math.sqrt(64*(p.ph+2)+p.read**2)],'dash']];})(),{})],
 maps:[show('Without binning',one,n,p.px/1000,{}),show('After binning',binned,M,p.px*b/1000,{})]};});

E('exposure-and-dynamic-range','Choosing the exposure','','A short exposure is noisy, a long one saturates the bright parts. Two exposures combined keep both ends of the range.',
 'tl:Short exposure (ms):20:1:500;th:Long exposure (ms):300:5:2000;rate#:Photons per second in the brightest spot:60000:1000:300000;ratio#:Brightest divided by faintest:200:5:2000;full#:Full well (counts):4095:255:65535;n#:Picture size:96:64:160;S#:Random seed:1:1:999',p=>{
 const r=rng(p.S),n=1<<Math.round(Math.log2(p.n)),s=scene('Round cells',n,{m:9,rad:n/12},rng(p.S)),psf=gaussPSF(n,1.4);
 /* every cell is given its own brightness, spread over the whole range asked for */
 const t=img(n),fac=s.obj.map((o,q)=>Math.exp(-Math.log(p.ratio)*q/Math.max(1,s.obj.length-1)));
 s.obj.forEach((o,q)=>{for(let i=0;i<n;i++)for(let j=0;j<n;j++){const d=Math.hypot(i-o.y,j-o.x);if(d<o.r+6)t[i*n+j]+=fac[q]/(1+Math.exp((d-o.r)/1.2));}});
 const clean=apply(convF(t,psf),v=>Math.max(0,v)),mx=peak(clean)||1,rate=apply(clean,v=>v/mx*p.rate+300);
 const shot=tt=>camera(apply(rate,v=>v*tt),r,{g:1,read:2,off:100,full:p.full});
 const a=shot(p.tl/1000),b=shot(p.th/1000),k=p.th/p.tl;
 const satN=im=>100*sum(Array.from(im,v=>v>=p.full?1:0))/(n*n);
 const hdr=apply(b,(v,i)=>v>=p.full*.95?(a[i]-100)*k+100:v);
 /* masks from the known object, so the same cells are measured in every picture */
 const {L,k:nk}=label(thresh(clean,peak(clean)/p.ratio*.5),n),cells=props(L,nk,n,clean).filter(o=>o.area>20),
  order=cells.map(o=>({o,f:o.max})).sort((x,y)=>y.f-x.f),bright=order[0]&&order[0].o,faint=order.at(-1)&&order.at(-1).o;
 const meas=(im,o,tt)=>{let s2=0,c=0,q=[];for(let i=0;i<n*n;i++)if(L[i]===o.id){s2+=im[i]-100;q.push(im[i]-100);c++;}
  return {m:s2/c/tt*1000,snr:mean(q)/Math.max(1e-9,sd(q))};};
 const want=o=>{let s2=0,c=0;for(let i=0;i<n*n;i++)if(L[i]===o.id){s2+=rate[i];c++;}return s2/c;};
 const fa=faint?meas(a,faint,p.tl):{m:NaN,snr:NaN},fb=faint?meas(b,faint,p.th):{m:NaN,snr:NaN},fh=faint?meas(hdr,faint,p.th):{m:NaN,snr:NaN},
  ba=bright?meas(a,bright,p.tl):{m:NaN},bb=bright?meas(b,bright,p.th):{m:NaN},bh=bright?meas(hdr,bright,p.th):{m:NaN};
 return {metrics:[['Cells found',cells.length],['Saturated pixels, short exposure (%)',satN(a)],['long exposure (%)',satN(b)],
  ['Faintest cell, signal to noise, short exposure',fa.snr],['long exposure',fb.snr],
  ['Brightest cell, error of the brightness, short (%)',100*(ba.m/want(bright)-1)],['long (%)',100*(bb.m/want(bright)-1)],['two exposures joined (%)',100*(bh.m/want(bright)-1)],
  ['Faintest cell, error of the brightness, long (%)',100*(fb.m/want(faint)-1)],['two exposures joined (%)',100*(fh.m/want(faint)-1)],
  ['Range needed (brightest over faintest)',p.ratio],['Range the camera offers at best',p.full/2]],
 note:'The best single exposure fills the well of the brightest pixel of interest to about three quarters and no more. When the range of the sample is wider than the camera can hold, no single exposure works: a short and a long picture are joined, and saturated pixels are replaced by the scaled values of the short one. The joint must be made on counts above the offset, otherwise the scaling is wrong, and the two exposures must be taken close together so that nothing has bleached or moved.',
 plots:[plot('Brightness of each cell against the truth','True rate (counts per second)','Rate read back',(()=>{const x=cells.map(o=>want(o));
   return [['Short exposure',x,cells.map(o=>meas(a,o,p.tl).m),'dots'],['Long exposure',x,cells.map(o=>meas(b,o,p.th).m),'dots'],['Joined',x,cells.map(o=>meas(hdr,o,p.th).m),'dots'],['Perfect',[low(x),peak(x)],[low(x),peak(x)],'dash']];})(),{}),
  plot('Histogram of the long exposure','Counts','Pixels',(()=>{const h=hist(b,60);return [['Pixels',h.edges,Array.from(h.h).map(v=>Math.log10(1+v)),'bar'],['Full well',[p.full,p.full],[0,Math.log10(1+peak(h.h))],'dash']];})(),{})],
 maps:[show('Short exposure',a,n,.065,{}),show('Long exposure',b,n,.065,{}),show('Both joined',hdr,n,.065,{})]};});
E('photobleaching','Fading over a time series','','Fluorophores are destroyed by the light that makes them shine. The whole picture dims, and a measurement that ignores it drifts.',
 'k:Bleaching rate (per frame):0.03:0:0.3;fr#:Frames:60:5:200;ph#:Photons in the first frame:300:20:2000;frac:Share that never bleaches (%):15:0:60;rise:True change of the signal over the series (%):0:-80:200;n#:Picture size:96:64:160;S#:Random seed:1:1:999',p=>{
 const r=rng(p.S),n=1<<Math.round(Math.log2(p.n)),s=scene('Round cells',n,{m:8},rng(p.S)),psf=gaussPSF(n,1.4),
  clean=apply(convF(s.t,psf),v=>Math.max(0,v)),mx=peak(clean)||1,m0=thresh(clean,peak(clean)*.2);
 const frames=[],mv=[],bg=[];
 for(let t=0;t<p.fr;t++){const bleach=p.frac/100+(1-p.frac/100)*Math.exp(-p.k*t),real=1+p.rise/100*t/Math.max(1,p.fr-1);
  const im=camera(apply(clean,v=>v/mx*p.ph*bleach*real+8),r,{g:1,read:2,off:100});
  frames.push(im);let s2=0,c=0,b2=0,cb=0;for(let i=0;i<n*n;i++){if(m0[i]){s2+=im[i]-100;c++;}else{b2+=im[i]-100;cb++;}}
  mv.push(s2/c);bg.push(b2/cb);}
 const ts=idx(p.fr),y=mv.map((v,i)=>v-bg[i]);
 /* the rate comes from a reference that does not change: here the same objects without the true change */
 const n1=y[0]*m0.reduce((a,v)=>a+(v?1:0),0),ref=ts.map(t=>{const b=p.frac/100+(1-p.frac/100)*Math.exp(-p.k*t);return y[0]*(b+Math.sqrt(b/Math.max(1,n1))*r.normal());});
 /* fit a decay plus a constant to the reference curve */
 const fr0=p.frac/100,fitK=(()=>{let best=[1e18,0,0,0];for(let q=0;q<=140;q++){const k=q/400,E2=ts.map(t=>fr0+(1-fr0)*Math.exp(-k*t));
  const A=sum(E2.map((v,i)=>v*ref[i]))/sum(E2.map(v=>v*v)),e=sum(E2.map((v,i)=>(ref[i]-A*v)**2));if(e<best[0])best=[e,k,A*(1-fr0),A*fr0];}return best;})();
 const kFit=fitK[1],corrY=y.map((v,i)=>v/Math.max(1e-9,(p.frac/100+(1-p.frac/100)*Math.exp(-kFit*i))));
 const change=100*(y.at(-1)/y[0]-1),changeCorr=100*(corrY.at(-1)/corrY[0]-1),half=kFit>0?Math.log(2)/kFit:'no bleaching';
 return {metrics:[['Bleaching rate put in (per frame)',p.k],['Rate found from the reference region',kFit],['Half life (frames)',half],
  ['Signal change measured, raw (%)',change],['after correcting for bleaching (%)',changeCorr],['True change (%)',p.rise],
  ['Photons left in the last frame (%)',100*(p.frac/100+(1-p.frac/100)*Math.exp(-p.k*(p.fr-1)))]],
 note:'Bleaching follows a decay towards a floor, because some molecules sit in a protected place or in a dark state that returns. The rate must come from something that does not change by itself: a reference region, as here, or a sample fixed on purpose. Correction divides by the fitted curve; it cannot create photons, so the later frames stay noisier. Less light, shorter exposures and oxygen scavengers reduce the problem at the source.',
 plots:[plot('Mean brightness over the series','Frame','Counts above the background',[['Measured',ts,y],['Reference region',ts,ref,'dots'],['Fitted decay',ts,ts.map(t=>fitK[2]*Math.exp(-kFit*t)+fitK[3]),'dash'],['After correction',ts,corrY]],{ymin:0}),
  plot('Background over the series','Frame','Counts',[['Background',ts,bg]],{})],
 maps:[show('First frame',frames[0],n,.065,{}),show('Last frame',frames.at(-1),n,.065,{})]};});
})();
