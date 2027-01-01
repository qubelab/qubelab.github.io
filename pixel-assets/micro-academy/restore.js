/* Image Processing for Microscopy Academy — blur, the transfer function and restoration. */
(()=>{'use strict';const {family,plot,map,lin,rng}=QSeq,{idx,sum}=QSeq.ma,
 {mean,vari,sd,peak,low,img,at,cp,apply,norm,rms,corr,camera,airy,gaussPSF,fwhmOf,convF,fft2,fshift,spec,freqs,conv,blur,medianF,sobel,hist,otsu,thresh,label,props,scene,acquire,wiener,richLucy,frc,localMax,centroid,show,showPix,line,clamp}=QSeq.mi,{ridge,krr,rbf}=QSeq.ml,PI=Math.PI;
const E=QSeq.ma.tidy(family('micro-restore',{title:'Blur And Restoration',tag:'RESTORE',
 blurb:'The blur of a microscope and how much of it can be undone: the point spread function and its measurement from beads, the transfer function and its cut-off, why plain division fails, Wiener and Richardson–Lucy deconvolution, the cost of the wrong blur, out of focus haze against confocal sectioning, whether brightness survives, a learned denoiser, and the resolution that is really gained.',
 model:'Pictures are made by convolving a known object with a known point spread function and adding photon and read noise, so every restored picture can be compared with the object it came from.'}));
const cut=(na,lam)=>2*na/lam; /* highest spatial frequency a widefield microscope passes, per µm */

/* the row of a picture that passes through the most object, so a line profile shows something */
const bestRow=(a,n)=>{let bi=0,bv=-1;for(let i=0;i<n;i++){let t=0;for(let j=0;j<n;j++)t+=a[i*n+j];if(t>bv){bv=t;bi=i;}}return bi;};

E('the-point-spread-function','The spot a point becomes','','A single molecule is smaller than the wavelength, so its picture is the point spread function of the microscope: an Airy pattern in the focal plane and an hourglass along the axis.',
 'na:Numerical aperture:1.4:0.3:1.49;lam:Wavelength (nm):520:380:750;ni:Refractive index of the medium:1.518:1:1.6;px:Pixel in the sample (nm):40:10:150;z:Defocus (µm):0:0:2;n#:Picture size:128:64:192',p=>{
 const n=1<<Math.round(Math.log2(p.n)),lam=p.lam/1000,px=p.px/1000,na=Math.min(p.na,p.ni-.01);
 const psf=airy(n,{na,lam,px,raw:true}),psz=airy(n,{na,lam,px,z:p.z,ni:p.ni,raw:true});
 const fw=fwhmOf(psf,n)*px*1000,fwz=fwhmOf(psz,n)*px*1000;
 const air=.61*lam/na*1000,abbe=lam/(2*na)*1000,ax=2*p.ni*lam/(na*na)*1000;
 const pk0=peak(psf),c=n>>1,prof=idx(n).map(j=>psf[Math.round(c)*n+j]/pk0),xs=idx(n).map(j=>(j-c)*px*1000);
 const ring=(()=>{let s=0,t=0;for(let i=0;i<n;i++)for(let j=0;j<n;j++){const rr=Math.hypot(i-c,j-c)*px;if(rr<air/1000)s+=psf[i*n+j];t+=psf[i*n+j];}return s/t;})();
 /* light along the axis: the same pattern defocused step by step */
 const zs=lin(-1.5,1.5,121),axial=zs.map(q=>{const u=PI*na*na*q/(2*p.ni*lam);return Math.abs(u)<1e-9?1:(Math.sin(u)/u)**2;}),am=1;
 return {metrics:[['First dark ring of Airy, 0.61λ/NA (nm)',air],['Width of the spot at half height (nm)',fw],
  ['Resolution limit of Abbe, λ/2NA (nm)',abbe],['Centre to first dark point along the axis, 2nλ/NA² (nm)',ax],
  ['Share of the light inside the first dark ring (%)',100*ring],
  ['Width at this defocus (nm)',psz[Math.round(c)*n+Math.round(c)]<Math.max(.1,.9*peak(psz))?'no single spot any more: rings':fwz],['Peak brightness left at this defocus (%)',100*psz[Math.round(c)*n+Math.round(c)]/psf[Math.round(c)*n+Math.round(c)]],
  ['Highest spatial frequency passed (per µm)',cut(na,lam)]],
 note:'The point spread function is the squared Fourier transform of the pupil, which for a round lens is the Airy pattern: a bright disc holding about 84 per cent of the light, surrounded by faint rings. Its width at half height is close to half the wavelength divided by the numerical aperture, while along the axis the spot is two to three times longer than it is wide. Every widefield picture is the object convolved with this shape, which is why restoration needs it and why it must be measured, not assumed.',
 plots:[plot('Through the middle of the spot','Position (nm)','Brightness',[['In focus',xs,prof],['Defocused',xs,idx(n).map(j=>psz[Math.round(c)*n+j]/peak(psf))],['Half height',[xs[0],xs.at(-1)],[.5,.5],'dash']],{}),
  plot('Brightness along the axis','Defocus (µm)','Brightness at the centre',[['Axis',zs,axial.map(v=>v/am)]],{})],
 maps:[show('The spot in focus',apply(psf,v=>v/pk0),n,px,{gain:.45}),show('The spot out of focus',apply(psz,v=>v/pk0),n,px,{gain:.45})]};});

E('psf-from-beads','Measuring the blur from beads','','Small beads stand in for points. Averaging many of them, each shifted to the same centre, gives a point spread function clean enough to deconvolve with.',
 'm#:Beads in the field:12:1:40;ph#:Photons in the brightest pixel:250:30:8000;dia:Bead diameter (nm):100:20:500;na:Numerical aperture:1.4:0.3:1.49;px:Pixel in the sample (nm):65:20:150;n#:Picture size:128:64:192;S#:Random seed:1:1:999',p=>{
 const r=rng(p.S),n=1<<Math.round(Math.log2(p.n)),px=p.px/1000,lam=.52,psf=airy(n,{na:p.na,lam,px});
 /* widths of the blur alone, and of the blur with a round bead, on a fine grid without noise */
 const fine=Math.max(.006,.006*.9/p.na),fp=airy(256,{na:p.na,lam,px:fine}),fb=img(256);
 for(let i=0;i<256;i++)for(let j=0;j<256;j++)fb[i*256+j]=Math.sqrt(Math.max(0,(p.dia/2000)**2-((i-128)**2+(j-128)**2)*fine*fine));
 const t=img(n),pos=[];let tries=0;
 while(pos.length<p.m&&tries++<500){const y=10+r()*(n-20),x=10+r()*(n-20);if(pos.some(o=>Math.hypot(o[0]-y,o[1]-x)<14))continue;pos.push([y,x]);}
 const rad=p.dia/2/1000/px;
 pos.forEach(([y,x])=>{for(let i=0;i<n;i++)for(let j=0;j<n;j++){if(Math.hypot(i-y,j-x)>rad+1)continue;/* thickness of the bead along the view, averaged over the pixel */let q=0;for(let a=0;a<9;a++)for(let b=0;b<9;b++)q+=Math.sqrt(Math.max(0,rad*rad-(i+(a-4)/9-y)**2-(j+(b-4)/9-x)**2));t[i*n+j]+=q/81/rad;}});
 const clean=apply(convF(t,psf),v=>Math.max(0,v)),mx=peak(clean)||1,im=camera(apply(clean,v=>v/mx*p.ph+12),r,{g:1,read:2,off:100});
 /* cut a window round each bead, shift it to the centre of mass, average */
 const W=12,avg=img(2*W),cnt=[];
 pos.forEach(([y,x])=>{const [ci,cj]=centroid(apply(im,v=>Math.max(0,v-100)),n,Math.round(y),Math.round(x),6);
  for(let i=0;i<2*W;i++)for(let j=0;j<2*W;j++){const yy=ci+i-W,xx=cj+j-W,i0=Math.floor(yy),j0=Math.floor(xx),fy=yy-i0,fx=xx-j0;
   const v=(1-fy)*((1-fx)*at(im,n,i0,j0)+fx*at(im,n,i0,j0+1))+fy*((1-fx)*at(im,n,i0+1,j0)+fx*at(im,n,i0+1,j0+1));
   avg[i*2*W+j]+=(v-100)/pos.length;}cnt.push(1);});
 const cutOut=([y,x])=>{const o=img(2*W),[ci,cj]=centroid(apply(im,v=>Math.max(0,v-100)),n,Math.round(y),Math.round(x),6);
  for(let i=0;i<2*W;i++)for(let j=0;j<2*W;j++){const yy=ci+i-W,xx=cj+j-W,i0=Math.floor(yy),j0=Math.floor(xx),fy=yy-i0,fx=xx-j0;
   o[i*2*W+j]=(1-fy)*((1-fx)*at(im,n,i0,j0)+fx*at(im,n,i0,j0+1))+fy*((1-fx)*at(im,n,i0+1,j0)+fx*at(im,n,i0+1,j0+1))-100;}return o;};
 const one=cutOut(pos[0]);
 const fwAvg=fwhmOf(avg,2*W)*p.px,fwOne=fwhmOf(one,2*W)*p.px,fwTrue=fwhmOf(fp,256)*fine*1000,fwBead=fwhmOf(convF(fb,fp),256)*fine*1000,
  beadErr=Math.sqrt(Math.max(0,fwBead*fwBead-fwTrue*fwTrue)),restErr=Math.sqrt(Math.max(0,fwAvg*fwAvg-fwBead*fwBead));
 /* noise alone: the recorded picture minus the noise-free one, cut out and averaged in the same way */
 const res=apply(im,(v,i)=>v-clean[i]/mx*p.ph-112),tail=idx(4*W*W).filter(i=>Math.hypot(((i/(2*W))|0)-W,i%(2*W)-W)>W-2),
  cuts=pos.map(([y,x])=>{const [ci,cj]=centroid(apply(im,v=>Math.max(0,v-100)),n,Math.round(y),Math.round(x),6);return tail.map(q=>{const yy=ci+((q/(2*W))|0)-W,xx=cj+q%(2*W)-W,i0=Math.floor(yy),j0=Math.floor(xx),fy=yy-i0,fx=xx-j0;
   return (1-fy)*((1-fx)*at(res,n,i0,j0)+fx*at(res,n,i0,j0+1))+fy*((1-fx)*at(res,n,i0+1,j0)+fx*at(res,n,i0+1,j0+1));});}),
  noiseOne=Math.sqrt(mean(cuts.map(c=>sd(c)**2))),noiseAvg=sd(tail.map((_,i)=>mean(cuts.map(c=>c[i]))));
 return {metrics:[['Beads averaged',pos.length],['Width from one bead (nm)',fwOne],['Width from the average (nm)',fwAvg],
  ['True width of the point spread function (nm)',fwTrue],['Bead diameter',p.dia],
  ['Width added by the size of the bead (nm)',beadErr],['added by pixels, noise and shifting (nm)',restErr],
  ['Noise in the tail of one bead (counts)',noiseOne],['in the average',noiseAvg],['Improvement',noiseOne/Math.max(1e-9,noiseAvg)]],
 note:'A bead is only a point if it is well below the resolution, which in practice means a hundred nanometres or less; a larger bead broadens the measured spot, and the two widths add roughly in quadrature. Averaging many beads after centring each one to sub-pixel precision gives the faint rings and the tails, which carry the high frequency information that deconvolution relies on. The beads must be mounted in the same medium as the sample, since a mismatch of refractive index changes the blur more than anything else.',
 plots:[plot('Through the middle','Position (nm)','Counts',[['One bead',idx(2*W).map(j=>(j-W)*p.px),idx(2*W).map(j=>one[W*2*W+j])],['Average of all beads',idx(2*W).map(j=>(j-W)*p.px),idx(2*W).map(j=>avg[W*2*W+j])]],{}),
  plot('Measured width against the number of beads','Beads averaged','Width at half height (nm)',(()=>{const ks=idx(Math.min(pos.length,12)).map(i=>i+1);
   return [['Width',ks,ks.map(k=>{const a=img(2*W);pos.slice(0,k).forEach(([y,x])=>{const [ci,cj]=centroid(apply(im,v=>Math.max(0,v-100)),n,Math.round(y),Math.round(x),6);
    for(let i=0;i<2*W;i++)for(let j=0;j<2*W;j++){const yy=ci+i-W,xx=cj+j-W,i0=Math.floor(yy),j0=Math.floor(xx),fy=yy-i0,fx=xx-j0;
     a[i*2*W+j]+=((1-fy)*((1-fx)*at(im,n,i0,j0)+fx*at(im,n,i0,j0+1))+fy*((1-fx)*at(im,n,i0+1,j0)+fx*at(im,n,i0+1,j0+1))-100)/k;}});
    return fwhmOf(a,2*W)*p.px;})],['True width',[1,ks.at(-1)],[fwTrue,fwTrue],'dash']];})(),{})],
 maps:[show('The field of beads',im,n,px,{}),showPix('One bead',one,2*W,{}),showPix('Average of all beads',avg,2*W,{})]};});

E('optical-transfer-function','What the lens passes and what it loses','','Every picture is the object multiplied, frequency by frequency, with the transfer function of the lens. Beyond its cut-off nothing survives at all.',
 'na:Numerical aperture:1.4:0.3:1.49;lam:Wavelength (nm):520:380:750;px:Pixel in the sample (nm):65:20:150;per:Period of the test pattern (nm):300:100:2000;ph#:Photons:400:20:3000;n#:Picture size:128:64:192;S#:Random seed:1:1:999',p=>{
 const r=rng(p.S),n=1<<Math.round(Math.log2(p.n)),px=p.px/1000,lam=p.lam/1000,psf=airy(n,{na:p.na,lam,px}),fc=cut(p.na,lam);
 /* the transfer function of a round lens, from the overlap of two displaced pupils */
 const otf=q=>{const u=q/fc;return u>=1?0:(2/PI)*(Math.acos(u)-u*Math.sqrt(1-u*u));};
 const F=fft2(fshift(psf),null,false),S=fshift(apply(F.re,(v,i)=>Math.hypot(v,F.im[i]))),h=n>>1;
 const acc=new Float64Array(h),cnt=new Float64Array(h);
 for(let i=0;i<n;i++)for(let j=0;j<n;j++){const q=Math.round(Math.hypot(i-h,j-h));if(q<h){acc[q]+=S[i*n+j];cnt[q]++;}}
 const meas=idx(h).map(q=>cnt[q]?acc[q]/cnt[q]:0),fr=idx(h).map(q=>q/n/px),m0=meas[0]||1;
 /* a sine pattern of the chosen period, imaged */
 const t=img(n);for(let i=0;i<n;i++)for(let j=0;j<n;j++)t[i*n+j]=.5*(1+Math.sin(2*PI*j*px/(p.per/1000)));
 const b=convF(t,psf),im=camera(apply(b,v=>Math.max(0,v)*p.ph+20),r,{g:1,read:2,off:100});
 const prof=idx(n).map(j=>mean(idx(n).map(i=>im[i*n+j]))),mct=(peak(prof)-low(prof))/(peak(prof)+low(prof)-200);
 const fTest=1/(p.per/1000),theory=otf(fTest);
 return {metrics:[['Cut-off frequency, 2NA/λ (per µm)',fc],['Smallest period that survives (nm)',1000/fc],
  ['Frequency of the test pattern (per µm)',fTest],['Contrast expected from the transfer function (%)',100*theory],
  ['Contrast measured in the picture (%)',100*mct],['Sampling limit of the pixels (per µm)',1/(2*px)],
  ['Is the pattern inside the cut-off?',fTest<fc?'yes':'no, it cannot be seen at all'],
  ['Pixels per period',p.per/p.px]],
 note:'For incoherent light the transfer function is the autocorrelation of the pupil, which falls from one at zero frequency to zero at twice the numerical aperture over the wavelength. Contrast is lost gradually, not suddenly: a pattern at half the cut-off already comes through at about four tenths of its true contrast. Nothing beyond the cut-off is attenuated, it is simply absent, which is why no amount of processing can restore it and why structured illumination or single molecule methods are needed to go further.',
 plots:[plot('Transfer function','Spatial frequency (per µm)','Contrast passed',[['Theory',fr,fr.map(otf)],['Measured from the spot',fr,meas.map(v=>v/m0)],['Test pattern',[fTest,fTest],[0,1],'dash']],{}),
  plot('Profile of the imaged pattern','Pixel','Mean counts',[['Picture',idx(n),prof]],{})],
 maps:[show('The imaged pattern',im,n,px,{})]};});

E('inverse-filter-fails','Why dividing by the blur fails','','If blurring multiplies each frequency, dividing should undo it. It does, until the noise at the weak frequencies is divided by almost nothing.',
 'ph#:Photons:300:10:5000;na:Numerical aperture:1.4:0.5:1.49;px:Pixel in the sample (nm):65:20:150;keep:Keep frequencies up to (% of the cut-off):100:5:100;n#:Picture size:128:64:160;S#:Random seed:1:1:999',p=>{
 const r=rng(p.S),n=1<<Math.round(Math.log2(p.n)),px=p.px/1000,lam=.52,psf=airy(n,{na:p.na,lam,px}),fc=cut(p.na,lam);
 const s=scene('Round cells',n,{m:8,rad:n/14},rng(p.S)),mxT=peak(s.t)||1,truth=apply(s.t,v=>v/mxT*p.ph),
  bl=convF(truth,psf),im=camera(apply(bl,v=>Math.max(0,v)+15),r,{g:1,read:2,off:100}),e=apply(im,v=>v-100);
 const F=fft2(e,null,false),K=fft2(fshift(psf),null,false),R=new Float64Array(n*n),I=new Float64Array(n*n),h=n>>1;
 for(let i=0;i<n;i++)for(let j=0;j<n;j++){const q=i*n+j,fy=(i>h?i-n:i)/n/px,fx=(j>h?j-n:j)/n/px,ff=Math.hypot(fy,fx);
  const kr=K.re[q],ki=K.im[q],mag=kr*kr+ki*ki;
  if(ff>fc*p.keep/100||mag<1e-12){R[q]=0;I[q]=0;}
  else{R[q]=(F.re[q]*kr+F.im[q]*ki)/mag;I[q]=(F.im[q]*kr-F.re[q]*ki)/mag;}}
 const inv=fft2(R,I,true).re;
 const noiseless=(()=>{const A=fft2(apply(bl,v=>Math.max(0,v)),null,false),Rr=new Float64Array(n*n),Ii=new Float64Array(n*n);
  for(let i=0;i<n*n;i++){const kr=K.re[i],ki=K.im[i],mag=kr*kr+ki*ki;if(mag<1e-12){Rr[i]=0;Ii[i]=0;}
   else{Rr[i]=(A.re[i]*kr+A.im[i]*ki)/mag;Ii[i]=(A.im[i]*kr-A.re[i]*ki)/mag;}}
  return fft2(Rr,Ii,true).re;})();
 const ref=apply(truth,v=>v+15);
 const keeps=[5,10,20,30,40,50,60,70,80,90,100],sweep=keeps.map(k=>{const Rr=new Float64Array(n*n),Ii=new Float64Array(n*n);
  for(let i=0;i<n;i++)for(let j=0;j<n;j++){const q=i*n+j,fy=(i>h?i-n:i)/n/px,fx=(j>h?j-n:j)/n/px,ff=Math.hypot(fy,fx),kr=K.re[q],ki=K.im[q],mag=kr*kr+ki*ki;
   if(ff>fc*k/100||mag<1e-12){Rr[q]=0;Ii[q]=0;}else{Rr[q]=(F.re[q]*kr+F.im[q]*ki)/mag;Ii[q]=(F.im[q]*kr-F.re[q]*ki)/mag;}}
  return rms(fft2(Rr,Ii,true).re,ref);});
 return {metrics:[['Error of the blurred picture (RMS counts)',rms(e,ref)],['after dividing by the blur',rms(inv,ref)],
  ['after dividing a picture with no noise at all',rms(noiseless,ref)],
  ['Largest value in the restored picture',peak(inv)],['Largest in the truth',peak(ref)],
  ['Best share of the cut-off to keep (%)',keeps[sweep.reduce((a,v,i)=>sweep[i]<sweep[a]?i:a,0)]],
  ['Smallest error reached (RMS counts)',Math.min(...sweep)]],
 note:'The transfer function falls towards zero at the cut-off, so the inverse filter multiplies by a number that grows without limit exactly where the picture holds nothing but noise. The result is dominated by a wild texture at the resolution limit. Every working method tames this: cutting the division off at some frequency, as here, is the crudest; the Wiener filter weighs each frequency by how much signal it holds, and iterative methods keep the answer positive and consistent with the photon counts.',
 plots:[plot('Error against how much is divided back','Share of the cut-off kept (%)','Error against the truth (RMS counts)',[['Inverse filter',keeps,sweep],['Blurred picture, untouched',[keeps[0],100],[rms(e,ref),rms(e,ref)],'dash']],{}),
  plot('A line through the picture','Pixel','Counts',(()=>{const rw=bestRow(ref,n);return [['Blurred',idx(n),idx(n).map(j=>e[rw*n+j])],['Divided back',idx(n),idx(n).map(j=>inv[rw*n+j])],['Truth',idx(n),idx(n).map(j=>ref[rw*n+j]),'dash']];})(),{})],
 maps:[show('Blurred and noisy',e,n,px,{}),show('After dividing by the blur',inv,n,px,{div:true})]};});

E('wiener-deconvolution','The Wiener filter','','Instead of dividing by the blur, each frequency is divided only as far as its signal allows. One number sets the balance between sharpness and noise.',
 'k:Noise to signal ratio used:0.05:0.0001:1;ph#:Photons:300:10:5000;na:Numerical aperture:1.4:0.5:1.49;px:Pixel in the sample (nm):65:20:150;n#:Picture size:128:64:160;S#:Random seed:1:1:999',p=>{
 const r=rng(p.S),n=1<<Math.round(Math.log2(p.n)),px=p.px/1000,lam=.52,psf=airy(n,{na:p.na,lam,px});
 const s=scene('Cells with nuclei',n,{m:6},rng(p.S)),mxT=peak(s.t)||1,truth=apply(s.t,v=>v/mxT*p.ph),
  bl=convF(truth,psf),im=camera(apply(bl,v=>Math.max(0,v)+15),r,{g:1,read:2,off:100}),e=apply(im,v=>v-100),ref=apply(truth,v=>v+15);
 const out=wiener(e,psf,p.k),ks=[1e-4,3e-4,1e-3,3e-3,.01,.03,.05,.1,.3,1],sweep=ks.map(q=>rms(wiener(e,psf,q),ref));
 const best=ks[sweep.reduce((a,v,i)=>sweep[i]<sweep[a]?i:a,0)];
 const shrp=q=>mean(sobel(q,n).g),rings=q=>low(q);
 const frcCurve=(()=>{const half=camera(apply(bl,v=>Math.max(0,v)/2+8),rng(p.S+5),{g:1,read:2,off:100}),
  other=camera(apply(bl,v=>Math.max(0,v)/2+8),rng(p.S+9),{g:1,read:2,off:100});
  return frc(wiener(apply(half,v=>v-100),psf,p.k),wiener(apply(other,v=>v-100),psf,p.k));})();
 return {metrics:[['Balance used',p.k],['Error of the blurred picture (RMS counts)',rms(e,ref)],['after the Wiener filter',rms(out,ref)],
  ['Best balance for this picture',best],['Smallest error reached',Math.min(...sweep)],
  ['Mean gradient before',shrp(e)],['after',shrp(out)],
  ['Most negative value left behind',rings(out)],['Resolution from the ring correlation (nm)',1/(frcCurve.find(o=>o.c<1/7)||{f:1}).f*px*1000]],
 note:'The Wiener filter is the transfer function divided by its square plus the ratio of noise power to signal power. Where the lens passes the signal strongly that ratio is negligible and the filter is a plain inverse; where the signal has died away the filter goes smoothly to zero instead of blowing up. It is the best possible linear restoration in the least squares sense, which is also its limit: it knows nothing about the object being positive, so bright features are still flanked by faint negative rings.',
 plots:[plot('Error against the balance','Noise to signal ratio used','Error against the truth (RMS counts)',[['Wiener',ks,sweep],['Blurred picture',[ks[0],1],[rms(e,ref),rms(e,ref)],'dash'],['Used here',[p.k,p.k],[0,peak(sweep)],'dash']],{}),
  plot('A line through the picture','Pixel','Counts',(()=>{const rw=bestRow(ref,n);return [['Blurred',idx(n),idx(n).map(j=>e[rw*n+j])],['Restored',idx(n),idx(n).map(j=>out[rw*n+j])],['Truth',idx(n),idx(n).map(j=>ref[rw*n+j]),'dash']];})(),{}),
  plot('Agreement of two halves of the data','Spatial frequency (cycles per pixel)','Correlation',[['Ring correlation',frcCurve.map(o=>o.f),frcCurve.map(o=>o.c)],['Threshold 1/7',[0,.5],[1/7,1/7],'dash']],{})],
 maps:[show('Blurred and noisy',e,n,px,{}),show('After the Wiener filter',out,n,px,{}),show('The object',ref,n,px,{})]};});

E('richardson-lucy','Richardson–Lucy, step by step','','This method asks which positive object, after blurring, would most likely have produced the photons that were counted. It is sharper than a linear filter, and it can be pushed too far.',
 'it#:Iterations:10:1:200;ph#:Photons:1500:20:8000;na:Numerical aperture:1.4:0.5:1.49;px:Pixel in the sample (nm):65:20:150;n#:Picture size:96:64:160;S#:Random seed:1:1:999',p=>{
 const r=rng(p.S),n=1<<Math.round(Math.log2(p.n)),px=p.px/1000,lam=.52,psf=airy(n,{na:p.na,lam,px});
 const s=scene('Round cells',n,{m:7,rad:n/10,soft:.45},rng(p.S)),mxT=peak(s.t)||1,truth=apply(s.t,v=>v/mxT*p.ph),
  bl=convF(truth,psf),im=camera(apply(bl,v=>Math.max(0,v)+15),r,{g:1,read:2,off:100}),e=apply(im,v=>Math.max(.1,v-100)),ref=apply(truth,v=>v+15);
 const out=richLucy(e,psf,p.it),its=[1,2,5,10,20,40,80],fits=its.map(q=>richLucy(e,psf,q)),sweep=fits.map(f=>[rms(f,ref),peak(f)]);
 const best=its[sweep.reduce((a,v,i)=>sweep[i][0]<sweep[a][0]?i:a,0)];
 const totalBefore=sum(Array.from(e)),totalAfter=sum(Array.from(out)),totalTrue=sum(Array.from(ref));
 /* speckle: the scatter inside each flat part of an object, which ought to be smooth */
 const flatIn=QSeq.mi.erode(thresh(truth,peak(truth)*.35),n,3),{L:FL,k:fk}=label(flatIn,n),
  speck=q=>{const o=[];for(let g=1;g<=fk;g++){const v=[];for(let i=0;i<n*n;i++)if(FL[i]===g)v.push(q[i]);
   if(v.length>12)o.push(sd(v)/Math.max(1e-9,mean(v)));}return o.length?mean(o):NaN;};
 return {metrics:[['Iterations used',p.it],['Error of the blurred picture (RMS counts)',rms(e,ref)],['after this many iterations',rms(out,ref)],
  ['Iterations with the smallest error',best],['Smallest error reached',Math.min(...sweep.map(q=>q[0]))],
  ['Total counts before',totalBefore],['after',totalAfter],['in the object',totalTrue],
  ['Lowest value',low(out)],['Roughness inside a smooth object (%)',100*speck(out)],['in the blurred picture (%)',100*speck(e)],['in the object itself (%)',100*speck(truth)]],
 note:'Each step compares the current guess, blurred, with the measured picture and multiplies the guess by the blurred ratio of the two. Because every factor is positive the answer can never go negative, and the total number of counts is preserved exactly. Early iterations sharpen, late ones start to fit the noise, breaking smooth areas into bright speckles, so the number of iterations acts as the regularisation. In practice it is chosen by eye or stopped when the change between steps falls below the noise.',
 plots:[plot('Error against iterations','Iterations','Value',[['Error against the object (RMS counts)',its,sweep.map(q=>q[0])],['Roughness inside a smooth object (%)',its,fits.map(f=>100*speck(f))],['Used here',[p.it,p.it],[0,peak(sweep.map(q=>q[0]))],'dash']],{}),
  plot('A line through the picture','Pixel','Counts',(()=>{const rw=bestRow(ref,n);return [['Blurred',idx(n),idx(n).map(j=>e[rw*n+j])],['Restored',idx(n),idx(n).map(j=>out[rw*n+j])],['Object',idx(n),idx(n).map(j=>ref[rw*n+j]),'dash']];})(),{})],
 maps:[show('Blurred and noisy',e,n,px,{}),show('After Richardson–Lucy',out,n,px,{gain:.6})]};});

E('wrong-psf','Deconvolving with the wrong blur','','Restoration assumes a point spread function. If the assumed spot is too narrow, too wide or the wrong shape, the picture gains structure that was never there.',
 'ratio:Assumed width divided by the true width:1.3:0.6:2;it#:Iterations:60:5:80;ph#:Photons:3000:50:9000;na:True numerical aperture:1.4:0.5:1.49;px:Pixel in the sample (nm):65:20:150;n#:Picture size:64:64:96;S#:Random seed:1:1:999',p=>{
 const r=rng(p.S),n=1<<Math.round(Math.log2(p.n)),px=p.px/1000,lam=.52,psf=airy(n,{na:p.na,lam,px}),
  guess=airy(n,{na:Math.min(1.49,p.na/p.ratio),lam,px});
 const s=scene('Round cells',n,{m:8,rad:n/14},rng(p.S)),mxT=peak(s.t)||1,truth=apply(s.t,v=>v/mxT*p.ph),
  bl=convF(truth,psf),im=camera(apply(bl,v=>Math.max(0,v)+15),r,{g:1,read:2,off:100}),e=apply(im,v=>Math.max(.1,v-100)),ref=apply(truth,v=>v+15);
 const out=richLucy(e,guess,p.it),right=richLucy(e,psf,p.it);
 const ratios=[.6,.8,.9,1,1.1,1.25,1.6,2],sweep=ratios.map(q=>rms(richLucy(e,airy(n,{na:Math.min(1.49,p.na/q),lam,px}),p.it),ref));
 /* artefacts in the ring just outside each object: how far the restored picture departs from the object there */
 const inM=thresh(truth,peak(truth)*.2),ringM=(()=>{const w=QSeq.mi.dilate(inM,n,4),o=new Uint8Array(n*n);for(let i=0;i<n*n;i++)o[i]=w[i]&&!inM[i]?1:0;return o;})(),
  ringing=q=>{let s2=0,c=0;for(let i=0;i<n*n;i++)if(ringM[i]){s2+=(q[i]-ref[i])**2;c++;}return Math.sqrt(s2/Math.max(1,c));};
 return {metrics:[['Assumed width over the true width',p.ratio],['True width at half height (nm)',fwhmOf(psf,n)*p.px],['Assumed width',fwhmOf(guess,n)*p.px],
  ['Error with the assumed blur (RMS counts)',rms(out,ref)],['with the true blur',rms(right,ref)],['Error added by the wrong blur (%)',100*(rms(out,ref)/rms(right,ref)-1)],
  ['Error in the ring just outside the objects, assumed blur (RMS counts)',ringing(out)],['with the true blur',ringing(right)],
  ['Best assumed width over true, by error',ratios[sweep.reduce((a,v,i)=>sweep[i]<sweep[a]?i:a,0)]]],
 note:'A point spread function that is too narrow leaves part of the blur in place and the picture stays soft. One that is too wide, or has the wrong shape because the mounting medium does not match the immersion oil, over-sharpens: the method invents bright cores with dark rings in order to explain a blur that was never in the data. Such rings look like membranes, vesicles or subresolution punctae, which is why a measured spot from beads in the same mount is worth more than any theoretical one.',
 plots:[plot('Error against the assumed width','Assumed width over the true width','Error against the object (RMS counts)',[['Error',ratios,sweep],['Correct width',[1,1],[0,peak(sweep)],'dash']],{}),
  plot('A line through the picture','Pixel','Counts',[['Blurred',idx(n),idx(n).map(j=>e[Math.floor(n/2)*n+j])],['With the assumed blur',idx(n),idx(n).map(j=>out[Math.floor(n/2)*n+j])],['With the true blur',idx(n),idx(n).map(j=>right[Math.floor(n/2)*n+j])],['Object',idx(n),idx(n).map(j=>ref[Math.floor(n/2)*n+j]),'dash']],{})],
 maps:[show('With the assumed blur',out,n,px,{}),show('With the true blur',right,n,px,{})]};});

E('widefield-versus-confocal','Haze from other planes','','In a widefield picture every plane of the sample is added in. A pinhole throws most of that away; deconvolution can also push some of it back where it belongs.',
 'pin:Pinhole (Airy units):1:0.2:4;dz:Spacing of the planes (µm):0.3:0.1:1;nz#:Planes above and below:6:1:14;na:Numerical aperture:1.4:0.5:1.49;ph#:Photons in the focal plane:400:20:3000;n#:Picture size:96:64:128;S#:Random seed:1:1:999',p=>{
 const r=rng(p.S),n=1<<Math.round(Math.log2(p.n)),px=.065,lam=.52,psf0=airy(n,{na:p.na,lam,px});
 /* the focal plane holds the objects of interest; the other planes hold more of the same */
 const s0=scene('Round cells',n,{m:7,rad:n/14},rng(p.S)),mx0=peak(s0.t)||1,inFocus=apply(s0.t,v=>v/mx0);
 const planes=idx(2*p.nz+1).map(q=>{const dz=(q-p.nz)*p.dz;if(!dz)return {dz,t:inFocus};
  const sc=scene('Round cells',n,{m:7,rad:n/12},rng(p.S+q*13)),mq=peak(sc.t)||1;return {dz,t:apply(sc.t,v=>v/mq)};});
 let wide=img(n),conf=img(n);
 for(const {dz,t} of planes){const a=apply(convF(t,airy(n,{na:p.na,lam,px,z:Math.abs(dz)})),v=>Math.max(0,v));
  /* the pinhole keeps only light that comes back to a small disc: out of focus light is spread over a much larger area */
  const spread=1+(Math.abs(dz)*p.na/0.5)**2,keep=Math.min(1,(p.pin*p.pin)/(p.pin*p.pin+spread-1));
  for(let i=0;i<n*n;i++){wide[i]+=a[i];conf[i]+=a[i]*keep;}}
 const scale=p.ph/(peak(wide)||1);wide=apply(wide,v=>v*scale);conf=apply(conf,v=>v*scale*QSeq.mi.pinholeLight(p.pin));
 const imW=camera(apply(wide,v=>v+15),r,{g:1,read:2,off:100}),imC=camera(apply(conf,v=>v+15),rng(p.S+3),{g:1,read:2,off:100});
 const deW=richLucy(apply(imW,v=>Math.max(.1,v-100)),psf0,25);
 const mask=thresh(inFocus,peak(inFocus)*.4),bgm=QSeq.mi.erode(apply(thresh(inFocus,peak(inFocus)*.05),v=>1-v),n,3);
 const contrast=q=>{const a=[],b=[];for(let i=0;i<n*n;i++){if(mask[i])a.push(q[i]);else if(bgm[i])b.push(q[i]);}return (mean(a)-mean(b))/Math.max(1e-9,mean(b)-100);};
 const snr=q=>{const a=[],b=[];for(let i=0;i<n*n;i++){if(mask[i])a.push(q[i]);else if(bgm[i])b.push(q[i]);}return (mean(a)-mean(b))/Math.max(1e-9,sd(b));};
 return {metrics:[['Planes added in',planes.length],['Pinhole (Airy units)',p.pin],
  ['Haze under the objects, widefield (counts)',mean(Array.from(imW).filter((v,i)=>bgm[i]))-100],['confocal',mean(Array.from(imC).filter((v,i)=>bgm[i]))-100],
  ['Contrast of the focal plane, widefield',contrast(imW)],['confocal',contrast(imC)],['widefield after deconvolution',contrast(apply(deW,v=>v+100))],
  ['Signal to noise, widefield',snr(imW)],['confocal',snr(imC)],
  ['Light kept by the pinhole (%)',100*QSeq.mi.pinholeLight(p.pin)]],
 note:'Out of focus planes contribute a smooth haze that lowers contrast without adding information, and a widefield picture of a thick sample is mostly haze. A pinhole of about one Airy unit blocks nearly all of it at the cost of some of the in-focus light, which is the best compromise in most experiments; a smaller pinhole gains little resolution and loses a great deal of signal. Deconvolution of a widefield stack also reassigns the haze, but only if the planes above and below have been recorded as well.',
 plots:[plot('A line through the field','Pixel','Counts',[['Widefield',idx(n),idx(n).map(j=>imW[Math.floor(n/2)*n+j])],['Confocal',idx(n),idx(n).map(j=>imC[Math.floor(n/2)*n+j])]],{}),
  plot('Contrast and signal against the pinhole','Pinhole (Airy units)','Value',(()=>{const ps=[.2,.4,.6,.8,1,1.5,2,3,4];
   return [['Light kept (%)',ps,ps.map(q=>100*QSeq.mi.pinholeLight(q))],['Haze kept (%)',ps,ps.map(q=>{let h=0,t=0;for(const {dz} of planes){const spread=1+(Math.abs(dz)*p.na/.5)**2,keep=Math.min(1,(q*q)/(q*q+spread-1));if(dz)h+=keep*QSeq.mi.pinholeLight(q);t+=1;}return 100*h/(t-1);})]];})(),{})],
 maps:[show('Widefield',imW,n,px,{}),show('Confocal',imC,n,px,{}),show('Widefield after deconvolution',deW,n,px,{})]};});

E('deconvolution-and-quantity','Does deconvolution keep the brightness?','','Restoration moves light around. Whether the total of each object survives decides if a deconvolved picture may be used for measurement.',
 'meth:Method=Richardson–Lucy|Wiener|None;it#:Iterations:25:1:150;k:Wiener balance:0.01:0.0001:1;ph#:Photons:400:20:3000;ratio#:Brightest over faintest object:8:1:50;n#:Picture size:96:64:128;S#:Random seed:1:1:999',p=>{
 const r=rng(p.S),n=1<<Math.round(Math.log2(p.n)),px=.065,lam=.52,psf=airy(n,{na:1.4,lam,px});
 const s=scene('Round cells',n,{m:7,rad:n/16,touch:1.9},rng(p.S)),t=img(n);
 s.obj.forEach((o,q)=>{const f=Math.exp(-Math.log(p.ratio)*q/Math.max(1,s.obj.length-1));
  for(let i=0;i<n;i++)for(let j=0;j<n;j++){const d=Math.hypot(i-o.y,j-o.x);if(d<o.r+6)t[i*n+j]+=f/(1+Math.exp((d-o.r)/1.2));}});
 const mT=peak(t)||1,truth=apply(t,v=>v/mT*p.ph),bl=convF(truth,psf),
  im=camera(apply(bl,v=>Math.max(0,v)+15),r,{g:1,read:2,off:100}),e=apply(im,v=>Math.max(.1,v-100));
 const out=p.meth==='Richardson–Lucy'?richLucy(e,psf,p.it):p.meth==='Wiener'?wiener(e,psf,p.k):cp(e);
 const {L,k}=label(QSeq.mi.dilate(thresh(truth,peak(truth)/p.ratio*.3),n,4),n),cells=props(L,k,n,truth).filter(o=>o.area>20);
 const tot=(q,o)=>{let s2=0;for(let i=0;i<n*n;i++)if(L[i]===o.id)s2+=q[i];return s2;};
 /* the background that survives restoration is measured where there is no object and removed */
 const empty=QSeq.mi.erode(apply(thresh(truth,peak(truth)/p.ratio*.1),v=>1-v),n,3),
  bgOf=q=>{const v=[];for(let i=0;i<n*n;i++)if(empty[i])v.push(q[i]);return QSeq.ml.median(v);},bgO=bgOf(out),bgE=bgOf(e);
 const wantV=cells.map(o=>tot(truth,o)),gotV=cells.map(o=>tot(out,o)-bgO*o.area),blV=cells.map(o=>tot(e,o)-bgE*o.area);
 const fit=(x,y)=>{let sxy=0,sxx=0;for(let i=0;i<x.length;i++){sxy+=x[i]*y[i];sxx+=x[i]*x[i];}return sxy/sxx;};
 const sl=fit(wantV,gotV),slB=fit(wantV,blV),dev=gotV.map((v,i)=>100*(v/sl/wantV[i]-1));
 return {metrics:[['Objects measured',cells.length],['Total counts in the picture before',sum(Array.from(e))],['after',sum(Array.from(out))],
  ['Change in the total (%)',100*(sum(Array.from(out))/sum(Array.from(e))-1)],
  ['Slope of measured against true brightness',sl],['before restoration',slB],
  ['Worst departure from the straight line (%)',peak(dev.map(Math.abs))],
  ['Spread of the departures (%)',sd(dev)]],
 note:'Richardson–Lucy conserves the total number of counts exactly, so the sum over an object is kept as long as the whole object and its tails are inside the measured region; the brightness of individual pixels is not, since light is moved towards the centre. A Wiener filter conserves nothing in general and can leave negative rings that eat into a neighbour. The safe rule is to measure sums over generous regions, on the raw picture when possible, and to use deconvolution for seeing and for shape rather than for counting molecules.',
 plots:[plot('Measured against true brightness','True total (counts)','Measured total',[['After restoration',wantV,gotV,'dots'],['Before',wantV,blV,'dots'],['Straight line',[0,peak(wantV)],[0,sl*peak(wantV)],'dash']],{}),
  plot('Departure from the line','True total (counts)','Departure (%)',[['Objects',wantV,dev,'dots'],['Zero',[0,peak(wantV)],[0,0],'dash']],{})],
 maps:[show('Blurred',e,n,px,{}),show('Restored',out,n,px,{})]};});

E('learned-denoising','A denoiser trained on the data','','A small model can learn to predict the clean value of a pixel from its neighbourhood. Trained on pairs of noisy pictures alone, it never sees a clean example and still works.',
 'ph#:Photons:40:2:400;tr#:Training pixels:1500:200:6000;w#:Patch radius:2:1:4;pairs:Training targets=A second noisy picture|The clean picture;lam:Smoothing of the fit:0.3:0.001:10;n#:Picture size:64:48:96;S#:Random seed:1:1:999',p=>{
 const r=rng(p.S),n=1<<Math.round(Math.log2(p.n)),s=scene('Filaments',n,{m:5},rng(p.S)),psf=gaussPSF(n,1.2),
  clean=apply(convF(s.t,psf),v=>Math.max(0,v)),mx=peak(clean)||1,lam=apply(clean,v=>v/mx*p.ph+6);
 const A=camera(lam,r,{g:1,read:2,off:100}),B=camera(lam,rng(p.S+11),{g:1,read:2,off:100}),C=camera(lam,rng(p.S+23),{g:1,read:2,off:100});
 const w=p.w,feat=(im,i,j)=>{const o=[1];for(let u=-w;u<=w;u++)for(let v=-w;v<=w;v++)o.push((at(im,n,i+u,j+v)-100)/Math.max(1,p.ph));return o;};
 const X=[],y=[];const r2=rng(p.S+5);
 for(let q=0;q<p.tr;q++){const i=Math.floor(r2()*n),j=Math.floor(r2()*n);X.push(feat(A,i,j));
  y.push(((p.pairs==='A second noisy picture'?B[i*n+j]:lam[i*n+j]+100)-100)/Math.max(1,p.ph));}
 const wts=ridge(X,y,p.lam);
 const pred=img(n);for(let i=0;i<n;i++)for(let j=0;j<n;j++){const f=feat(C,i,j);let s2=0;for(let q=0;q<f.length;q++)s2+=f[q]*wts[q];pred[i*n+j]=s2*Math.max(1,p.ph)+100;}
 const ref=apply(lam,v=>v+100),gs=blur(C,n,1.2),md=medianF(C,n,1);
 /* the weights of the model, as a small picture */
 const K=img(2*w+1);for(let i=0;i<(2*w+1)**2;i++)K[i]=wts[i+1];
 return {metrics:[['Photons per pixel',p.ph],['Error of one noisy picture (RMS counts)',rms(C,ref)],
  ['after the learned filter',rms(pred,ref)],['after a plain blur',rms(gs,ref)],['after a median filter',rms(md,ref)],
  ['Weight given to the central pixel',wts[((2*w+1)**2+1)/2]],['Sum of all the weights',sum(Array.from(K))],
  ['Agreement with the truth, learned',corr(pred,ref)],['plain blur',corr(gs,ref)]],
 note:'Two pictures of the same unchanged scene differ only in their noise, so a model trained to predict one from the other can only learn the part that is common, which is the signal: this is the idea behind training without clean data. The learned weights come out close to a smoothing kernel whose width matches the noise, and the sum of the weights stays near one so that brightness is preserved. A linear model of a small patch is the simplest case; the deep networks used in practice are the same idea with far more flexibility, and the same warning applies, that anything not present in the training data may be smoothed away or invented.',
 plots:[plot('A line through the picture','Pixel','Counts',[['Noisy',idx(n),idx(n).map(j=>C[Math.floor(n/2)*n+j])],['Learned filter',idx(n),idx(n).map(j=>pred[Math.floor(n/2)*n+j])],['Truth',idx(n),idx(n).map(j=>ref[Math.floor(n/2)*n+j]),'dash']],{}),
  plot('Error against the number of training pixels','Training pixels','Error against the truth (RMS counts)',(()=>{const ts=[200,400,800,1500,3000];
   return [['Learned filter',ts,ts.map(q=>{const X2=X.slice(0,q),y2=y.slice(0,q),w2=ridge(X2,y2,p.lam),o=img(n);
    for(let i=0;i<n;i++)for(let j=0;j<n;j++){const f=feat(C,i,j);let s2=0;for(let t=0;t<f.length;t++)s2+=f[t]*w2[t];o[i*n+j]=s2*Math.max(1,p.ph)+100;}return rms(o,ref);})],
    ['Plain blur',[ts[0],ts.at(-1)],[rms(gs,ref),rms(gs,ref)],'dash']];})(),{})],
 maps:[show('Noisy picture',C,n,.065,{}),show('After the learned filter',pred,n,.065,{}),showPix('The weights the model learned',K,2*w+1,{div:true})]};});

E('resolution-after-deconvolution','How much resolution is really gained','','Deconvolution sharpens, but the information it uses must be in the data. Two close beads separate only if enough photons were collected.',
 'd:Distance of the two beads (nm):180:60:600;ph#:Photons in the brightest pixel:1000:50:20000;it#:Iterations:30:1:40;na:Numerical aperture:1.4:0.5:1.49;px:Pixel in the sample (nm):40:15:100;n#:Picture size:96:64:128;S#:Random seed:1:1:999',p=>{
 const r=rng(p.S),n=1<<Math.round(Math.log2(p.n)),px=p.px/1000,lam=.52,psf=airy(n,{na:p.na,lam,px}),fc=cut(p.na,lam);
 const c=(n-1)/2,hd=p.d/1000/px/2,t=img(n);
 const put=(y,x)=>{const i=Math.floor(y),j=Math.floor(x),fy=y-i,fx=x-j;t[i*n+j]+=(1-fy)*(1-fx);t[i*n+j+1]+=(1-fy)*fx;t[(i+1)*n+j]+=fy*(1-fx);t[(i+1)*n+j+1]+=fy*fx;};
 put(c,c-hd);put(c,c+hd);
 const bl=convF(t,psf),mxb=peak(bl)||1,im=camera(apply(bl,v=>Math.max(0,v)/mxb*p.ph+8),r,{g:1,read:2,off:100}),e=apply(im,v=>Math.max(.1,v-100));
 const out=richLucy(e,psf,p.it);
 const dipOf=q=>{const row=idx(n).map(j=>q[Math.round(c)*n+j]),mid=Math.round(c),hw=Math.max(1,Math.round(hd));
  const a=Math.max(...row.slice(Math.max(0,mid-hw-3),mid)),b=Math.max(...row.slice(mid+1,mid+hw+4));
  return 1-row[mid]/(((a+b)/2)||1);};
 const ds=lin(60,600,12),sweep=ds.map(q=>{const h2=q/1000/px/2,t2=img(n);
  const put2=(y,x)=>{const i=Math.floor(y),j=Math.floor(x),fy=y-i,fx=x-j;t2[i*n+j]+=(1-fy)*(1-fx);t2[i*n+j+1]+=(1-fy)*fx;t2[(i+1)*n+j]+=fy*(1-fx);t2[(i+1)*n+j+1]+=fy*fx;};
  put2(c,c-h2);put2(c,c+h2);const b2=convF(t2,psf),m2=peak(b2)||1,i2=camera(apply(b2,v=>Math.max(0,v)/m2*p.ph+8),rng(p.S+2),{g:1,read:2,off:100});
  const e2=apply(i2,v=>Math.max(.1,v-100));return [dipOf(e2),dipOf(richLucy(e2,psf,p.it))];});
 const firstAbove=(col,th)=>{for(let i=0;i<ds.length;i++)if(sweep[i][col]>th)return ds[i];return NaN;};
 return {metrics:[['Distance of the beads (nm)',p.d],['Resolution limit of Abbe (nm)',lam/(2*p.na)*1000],
  ['Dip in the raw picture (%)',100*dipOf(e)],['after deconvolution (%)',100*dipOf(out)],
  ['Smallest distance with a 26 % dip, raw (nm)',Number.isFinite(firstAbove(0,.26))?firstAbove(0,.26):'none of the distances tried'],
  ['after deconvolution (nm)',Number.isFinite(firstAbove(1,.26))?firstAbove(1,.26):'none of the distances tried'],
  ['Gain in resolution',Number.isFinite(firstAbove(0,.26))&&Number.isFinite(firstAbove(1,.26))?firstAbove(0,.26)/firstAbove(1,.26):'cannot be worked out here'],['Photons in the brightest pixel',p.ph]],
 note:'Deconvolution lifts the frequencies the lens passed weakly, which does improve the separation of close objects, typically by a factor between one and a half and two when the photon count is high. It can never recover anything beyond the cut-off, so the gain depends entirely on signal to noise: with few photons the high frequencies are buried in noise and no method can bring them back. Claims of resolution should therefore always be accompanied by the photon count and a measurement such as the Fourier ring correlation, not by the width of a sharpened line profile.',
 plots:[plot('Dip against distance','Distance of the beads (nm)','Dip between the peaks (%)',[['Raw',ds,sweep.map(q=>100*q[0])],['After deconvolution',ds,sweep.map(q=>100*q[1])],['26 %',[ds[0],ds.at(-1)],[26,26],'dash']],{}),
  plot('Through the two beads','Pixel','Counts',[['Raw',idx(n),idx(n).map(j=>e[Math.round(c)*n+j])],['After deconvolution',idx(n),idx(n).map(j=>out[Math.round(c)*n+j])]],{})],
 maps:[show('Raw',e,n,px,{}),show('After deconvolution',out,n,px,{})]};});
})();
