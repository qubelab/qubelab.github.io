/* Image Processing for Microscopy Academy — filtering and enhancement. */
(()=>{'use strict';const {family,plot,map,lin,rng}=QSeq,{idx,sum}=QSeq.ma,
 {mean,vari,sd,peak,low,img,at,cp,apply,norm,rms,corr,camera,airy,gaussPSF,fwhmOf,convF,fft2,fshift,spec,freqs,conv,blur,medianF,sobel,laplace,log,unsharp,bilat,greyOpen,tophat,hist,otsu,thresh,label,props,scene,acquire,localMax,centroid,show,showPix,line,clamp,iou}=QSeq.mi,PI=Math.PI;
const E=QSeq.ma.tidy(family('micro-filters',{title:'Filtering And Enhancement',tag:'FILTERS',
 blurb:'What a filter does to a picture: kernels and convolution, smoothing against resolution, the median against spikes, edges, spot finding at the right scale, sharpening and its halos, filtering in Fourier space, removing an uneven background, smoothing that keeps edges, averaging, making Poisson noise even, and display settings that change nothing but the look.',
 model:'Each page makes a picture with a known object and known noise, filters it, and compares the result with the truth, so the gain and the damage of a filter can both be measured.'}));
const snrOf=(im,mask,bg)=>{const s=[],b=[];for(let i=0;i<im.length;i++){if(mask[i])s.push(im[i]);else if(!bg||bg[i])b.push(im[i]);}
 return (mean(s)-mean(b))/Math.max(1e-9,sd(b));};
/* pixels that hold no object at all, away from every halo */
const emptyOf=(clean,n,f=.02,r=3)=>QSeq.mi.erode(apply(thresh(clean,peak(clean)*f),v=>1-v),n,r);

E('convolution-and-kernels','Convolution: a picture times a small matrix','','Each pixel is replaced by a weighted sum of its neighbours. The weights are the kernel, and they decide whether the filter smooths, sharpens or finds edges.',
 'kind:Kernel=Mean 3×3|Gaussian 5×5|Sharpen|Edge (Laplacian)|Emboss|Motion blur;ph#:Photons:300:20:2000;n#:Picture size:96:64:160;S#:Random seed:1:1:999',p=>{
 const r=rng(p.S),n=1<<Math.round(Math.log2(p.n)),s=scene('Cells with nuclei',n,{m:6},rng(p.S)),psf=gaussPSF(n,1.3),
  clean=apply(convF(s.t,psf),v=>Math.max(0,v)),mx=peak(clean)||1,im=camera(apply(clean,v=>v/mx*p.ph+12),r,{g:1,read:2,off:100});
 const K={'Mean 3×3':{k:idx(9).map(()=>1/9),m:3},
  'Gaussian 5×5':{k:(()=>{const w=[1,4,6,4,1],o=[];for(const a of w)for(const b of w)o.push(a*b/256);return o;})(),m:5},
  'Sharpen':{k:[0,-1,0,-1,5,-1,0,-1,0],m:3},
  'Edge (Laplacian)':{k:[0,1,0,1,-4,1,0,1,0],m:3},
  'Emboss':{k:[-2,-1,0,-1,1,1,0,1,2],m:3},
  'Motion blur':{k:[0,0,0,0,0,.2,.2,.2,.2,.2,0,0,0,0,0].concat(idx(10).map(()=>0)),m:5}}[p.kind];
 const kk=p.kind==='Motion blur'?(()=>{const o=idx(25).map(()=>0);for(let j=0;j<5;j++)o[2*5+j]=.2;return o;})():K.k;
 const out=conv(im,n,kk,K.m),w=sum(kk);
 const fm=emptyOf(clean,n,.02,3),flatBefore=sd(Array.from(im).filter((v,i)=>fm[i])),flatAfter=sd(Array.from(out).filter((v,i)=>fm[i]));
 const g=sobel(im,n).g,gOut=sobel(out,n).g;
 return {metrics:[['Sum of the kernel',w],['Mean of the picture before',mean(im)],['after',mean(out)],
  ['Noise in an empty area before (counts)',flatBefore],['after',flatAfter],['Noise changed by a factor of',flatAfter/flatBefore],
  ['Square root of the sum of the squared weights',Math.sqrt(sum(kk.map(v=>v*v)))],
  ['Mean size of the gradient before',mean(g)],['after',mean(gOut)]],
 note:'Convolution slides the kernel over the picture. If the weights add to one, the mean brightness is kept and the filter smooths; the noise is multiplied by the square root of the sum of the squared weights, which is less than one for any spread out kernel. Kernels that add to zero, such as the Laplacian, remove the flat parts and leave only change, so they find edges but also raise noise. Sharpening adds a copy of that difference back to the picture.',
 plots:[plot('A line through the picture','Pixel','Counts',[['Before',idx(n),idx(n).map(j=>im[Math.floor(n/2)*n+j])],['After',idx(n),idx(n).map(j=>out[Math.floor(n/2)*n+j])]],{})],
 maps:[show('Before',im,n,.065,{}),show('After',out,n,.065,{div:w===0}),map('The kernel','Column','Row',idx(K.m),idx(K.m),Float64Array.from(kk),{div:true,revy:true})]};});

E('gaussian-smoothing','Smoothing: less noise, less detail','','Blurring with a Gaussian lowers the noise by spreading it over many pixels. Everything smaller than the blur is lost with it.',
 'sig:Blur width σ (pixels):1.5:0:6;ph#:Photons in the object:120:5:2000;r0:Radius of the objects (pixels):4:1.5:12;n#:Picture size:96:64:160;S#:Random seed:1:1:999',p=>{
 const r=rng(p.S),n=1<<Math.round(Math.log2(p.n)),s=scene('Round cells',n,{m:10,rad:p.r0},rng(p.S)),psf=gaussPSF(n,1.2),
  clean=apply(convF(s.t,psf),v=>Math.max(0,v)),mx=peak(clean)||1,truth=apply(clean,v=>v/mx*p.ph),
  im=camera(apply(truth,v=>v+10),r,{g:1,read:2,off:100}),mask=thresh(clean,peak(clean)*.4),bgm=emptyOf(clean,n,.02,3);
 const out=blur(im,n,p.sig),ref=apply(truth,v=>v+110);
 const sigs=lin(0,6,25),curve=sigs.map(q=>{const b=blur(im,n,q);return [snrOf(b,mask,bgm),rms(b,ref)];});
 const best=sigs[curve.reduce((a,q,i)=>curve[i][1]<curve[a][1]?i:a,0)];
 const prof=idx(n).map(j=>im[Math.floor(n/2)*n+j]),profO=idx(n).map(j=>out[Math.floor(n/2)*n+j]);
 return {metrics:[['Blur used, σ (pixels)',p.sig],['Pixels averaged, about 4πσ²',4*PI*p.sig*p.sig],
  ['Signal to noise before',snrOf(im,mask,bgm)],['after',snrOf(out,mask,bgm)],['Gain',snrOf(out,mask,bgm)/snrOf(im,mask,bgm)],
  ['Error against the truth before (RMS counts)',rms(im,ref)],['after',rms(out,ref)],
  ['Blur with the smallest error (pixels)',best],['Blur with the best signal to noise (pixels)',sigs[curve.reduce((a,q,i)=>curve[i][0]>curve[a][0]?i:a,0)]],['Radius of the objects (pixels)',p.r0]],
 note:'A Gaussian of width sigma averages about four pi sigma squared pixels, so the noise falls roughly as one over sigma while the signal of a large object is kept. The two jobs of a filter pull in different directions. For simply seeing whether something is there, the signal to noise keeps improving until the blur reaches the size of the object, which is the matched filter idea in two dimensions. For reproducing the brightness of each pixel, the squared error is smallest at a much gentler blur, because smoothing moves every edge outwards and flattens the top. Smooth for detection, and measure on the unsmoothed picture.',
 plots:[plot('Signal to noise and error against the blur','Blur σ (pixels)','Value',[['Signal to noise',sigs,curve.map(q=>q[0])],['Error against the truth (counts)',sigs,curve.map(q=>q[1])],['Blur used',[p.sig,p.sig],[0,Math.max(...curve.map(q=>Math.max(q[0],q[1])))],'dash']],{}),
  plot('A line through the picture','Pixel','Counts',[['Raw',idx(n),prof],['Smoothed',idx(n),profO],['Truth',idx(n),idx(n).map(j=>ref[Math.floor(n/2)*n+j]),'dash']],{})],
 maps:[show('Raw',im,n,.065,{}),show('Smoothed',out,n,.065,{})]};});

E('median-filter','The median against spikes','','A median takes the middle value of the neighbourhood. One wild pixel cannot move it, and an edge stays where it is.',
 'salt:Share of spike pixels (%):2:0:15;ph#:Photons:200:20:2000;rad#:Filter radius (pixels):1:1:5;cmp:Compare with=Gaussian of equal area|No filter;n#:Picture size:96:64:160;S#:Random seed:1:1:999',p=>{
 const r=rng(p.S),n=1<<Math.round(Math.log2(p.n)),s=scene('Cells with nuclei',n,{m:6},rng(p.S)),psf=gaussPSF(n,1.3),
  clean=apply(convF(s.t,psf),v=>Math.max(0,v)),mx=peak(clean)||1,ref=apply(clean,v=>v/mx*p.ph+110),
  base=camera(apply(clean,v=>v/mx*p.ph+10),r,{g:1,read:2,off:100});
 const im=cp(base);for(let i=0;i<n*n;i++){const u=r();if(u<p.salt/200)im[i]=peak(base)*1.6;else if(u<p.salt/100)im[i]=100;}
 const med=medianF(im,n,p.rad),sig=p.rad*0.85,gau=p.cmp==='Gaussian of equal area'?blur(im,n,sig):cp(im);
 /* how sharp is the edge after each filter: width of the rise at a cell border */
 const sharp=q=>{const g=sobel(q,n).g;return peak(g);};
 return {metrics:[['Spike pixels put in (%)',p.salt],['Error of the raw picture (RMS counts)',rms(im,ref)],
  ['after the median filter',rms(med,ref)],['after the comparison filter',rms(gau,ref)],
  ['Pixels more than 50 counts from the truth, raw',sum(Array.from(im,(v,i)=>Math.abs(v-ref[i])>50?1:0))],['after the median filter',sum(Array.from(med,(v,i)=>Math.abs(v-ref[i])>50?1:0))],['after the comparison filter',sum(Array.from(gau,(v,i)=>Math.abs(v-ref[i])>50?1:0))],
  ['Sharpest edge in the picture, raw',sharp(im)],['after the median filter',sharp(med)],['after the comparison filter',sharp(gau)],
  ['Pixels in the median window',sum(QSeq.mi.disc(p.rad).k)]],
 note:'The median of a window is unmoved by up to half the window being wrong, so single hot pixels, cosmic rays and dust vanish completely while a step edge stays a step. The cost is that it is not linear: fine texture, thin filaments and single molecules narrower than the window are removed as if they were noise, and the brightness of a small spot is lowered. A median of radius one is safe on most pictures; wider ones should be used only on the background.',
 plots:[plot('A line through the picture','Pixel','Counts',[['Raw with spikes',idx(n),idx(n).map(j=>im[Math.floor(n/2)*n+j])],['Median',idx(n),idx(n).map(j=>med[Math.floor(n/2)*n+j])],['Comparison',idx(n),idx(n).map(j=>gau[Math.floor(n/2)*n+j])]],{}),
  plot('Error against filter radius','Radius (pixels)','Error against the truth (RMS counts)',(()=>{const rs=[1,2,3,4,5];return [['Median',rs,rs.map(q=>rms(medianF(im,n,q),ref))],['Gaussian of equal area',rs,rs.map(q=>rms(blur(im,n,q*.85),ref))]];})(),{})],
 maps:[show('Raw with spikes',im,n,.065,{}),show('After the median filter',med,n,.065,{})]};});

E('edge-detection','Finding edges','','The gradient of a picture is large where brightness changes quickly. Noise also changes quickly, so the picture must be smoothed first.',
 'sig:Smoothing before the gradient (pixels):1.2:0:5;ph#:Photons:150:10:2000;th:Threshold on the gradient (% of the largest):25:1:90;n#:Picture size:96:64:160;S#:Random seed:1:1:999',p=>{
 const r=rng(p.S),n=1<<Math.round(Math.log2(p.n)),s=scene('Round cells',n,{m:8,rad:n/12},rng(p.S)),psf=gaussPSF(n,1.3),
  clean=apply(convF(s.t,psf),v=>Math.max(0,v)),mx=peak(clean)||1,im=camera(apply(clean,v=>v/mx*p.ph+10),r,{g:1,read:2,off:100});
 const trueMask=thresh(clean,peak(clean)*.35),trueEdge=new Uint8Array(n*n);
 for(let i=0;i<n;i++)for(let j=0;j<n;j++){if(!trueMask[i*n+j])continue;for(const [u,v] of [[1,0],[-1,0],[0,1],[0,-1]]){const y=i+u,x=j+v;if(y<0||x<0||y>=n||x>=n||!trueMask[y*n+x]){trueEdge[i*n+j]=1;break;}}}
  const G=sobel(blur(im,n,p.sig),n),g=G.g;
 /* keep only ridge tops: a pixel stays if it is the largest along the direction of the gradient */
 const thinG=img(n);for(let i=1;i<n-1;i++)for(let j=1;j<n-1;j++){const v=g[i*n+j],a=Math.atan2(G.gy[i*n+j],G.gx[i*n+j]),
  dy=Math.round(Math.sin(a)),dx=Math.round(Math.cos(a));
  thinG[i*n+j]=(v>=at(g,n,i+dy,j+dx)&&v>=at(g,n,i-dy,j-dx))?v:0;}
 const edge=thresh(thinG,peak(g)*p.th/100),trueN=sum(Array.from(trueEdge)),near=QSeq.mi.dilate(trueEdge,n,1);
 const score=e=>{let h=0,a=0;for(let i=0;i<n*n;i++)if(e[i]){a++;if(near[i])h++;}
  const d=QSeq.mi.dilate(e,n,1);let m=0;for(let i=0;i<n*n;i++)if(trueEdge[i]&&!d[i])m++;return [a?h/a:0,1-m/trueN];};
 const [prec,rec]=score(edge),allE=sum(Array.from(edge)),hitE=Math.round(prec*allE),missT=Math.round((1-rec)*trueN);
 const sweep=lin(2,80,20),roc=sweep.map(q=>score(thresh(thinG,peak(g)*q/100)));
 return {metrics:[['Edge pixels found',allE],['True edge pixels',trueN],
  ['Share of found pixels that are really edges (%)',100*hitE/Math.max(1,allE)],['Share of the true edge that was found (%)',100*(1-missT/trueN)],
  ['Largest gradient in the picture',peak(g)],['Gradient of the noise alone',sd(Array.from(sobel(blur(camera(apply(clean,()=>10),r,{g:1,read:2,off:100}),n,p.sig),n).g))],
  ['Best threshold by both measures (%)',sweep[roc.reduce((a,q,i)=>(2*roc[i][0]*roc[i][1]/Math.max(1e-9,roc[i][0]+roc[i][1]))>(2*roc[a][0]*roc[a][1]/Math.max(1e-9,roc[a][0]+roc[a][1]))?i:a,0)]]],
 note:'The Sobel pair of kernels measures the change in each direction; their lengths added in quadrature give the size of the gradient. Noise has a large gradient at every pixel, so the picture is blurred first, which is exactly what the Canny method does before thinning the ridges and following them with two thresholds. More smoothing finds the strong edges reliably but moves them on a curved object: a little inwards at first, and outwards once the blur is as wide as the object, so a cell measured from a heavily smoothed edge has the wrong size.',
 plots:[plot('Correct against complete, over thresholds','Share of the true edge found','Share of the found pixels that are correct',[['Thresholds',roc.map(q=>q[1]),roc.map(q=>q[0])],['This threshold',[1-missT/trueN],[hitE/Math.max(1,allE)],'dots']],{}),
  plot('Gradient along a line','Pixel','Size of the gradient',[['Gradient',idx(n),idx(n).map(j=>g[Math.floor(n/2)*n+j])],['After thinning',idx(n),idx(n).map(j=>thinG[Math.floor(n/2)*n+j])],['Threshold',[0,n-1],[peak(g)*p.th/100,peak(g)*p.th/100],'dash']],{})],
 maps:[show('The picture',im,n,.065,{}),show('Size of the gradient',g,n,.065,{}),show('Edges found',Float64Array.from(edge),n,.065,{})]};});

E('laplacian-of-gaussian','Finding spots at the right scale','','A filter shaped like a spot with a negative ring answers most strongly to spots of its own size. Sweeping the size finds how large the spots are.',
 'r0:True radius of the spots (pixels):2.5:1:8;sig:Filter scale σ (pixels):1.8:0.5:8;ph#:Photons in the brightest pixel:200:20:2000;m#:Spots:25:5:60;n#:Picture size:96:64:160;S#:Random seed:1:1:999',p=>{
 const r=rng(p.S),n=1<<Math.round(Math.log2(p.n)),t=img(n),pos=[];
 for(let q=0;q<p.m;q++){const y=6+r()*(n-12),x=6+r()*(n-12);if(pos.some(o=>Math.hypot(o[0]-y,o[1]-x)<3*p.r0))continue;pos.push([y,x]);
  for(let i=0;i<n;i++)for(let j=0;j<n;j++){const d=Math.hypot(i-y,j-x);if(d<p.r0+5)t[i*n+j]+=Math.exp(-d*d/(2*p.r0*p.r0));}}
 const im=camera(apply(t,v=>v*p.ph+15),r,{g:1,read:2,off:100}),base=apply(im,v=>v-100);
 const resp=log(base,n,p.sig),found=localMax(resp,n,Math.max(2,Math.round(p.sig*1.5)),peak(resp)*.3);
 const match=found.filter(q=>pos.some(o=>Math.hypot(o[0]-q[0],o[1]-q[1])<=p.r0+1.5)).length;
 const sigs=lin(.5,8,24),peakR=sigs.map(q=>{const R=log(base,n,q);return mean(pos.map(o=>R[Math.round(o[0])*n+Math.round(o[1])]));});
 const bestSig=sigs[peakR.reduce((a,v,i)=>peakR[i]>peakR[a]?i:a,0)];
 return {metrics:[['Spots drawn',pos.length],['Spots found',found.length],['Correctly placed',match],
  ['False ones',found.length-match],['Filter scale used, σ (pixels)',p.sig],
  ['Scale with the strongest answer (pixels)',bestSig],['True radius of the spots',p.r0],
  ['Ratio of the two',bestSig/p.r0]],
 note:'The Laplacian of a Gaussian is a blurred spot minus a wider blurred spot, which answers to a bright patch sitting on a darker surround and ignores any smooth background. Its answer to a Gaussian spot of width sigma is largest when the filter has the same width, which is why sweeping the scale measures the size of the objects. Multiplying by the squared scale makes answers at different scales comparable, which is the basis of blob detection and of the difference of Gaussians used in most spot finders.',
 plots:[plot('Answer against the scale of the filter','Filter scale σ (pixels)','Mean answer at the spots',[['Answer',sigs,peakR],['True radius',[p.r0,p.r0],[low(peakR),peak(peakR)],'dash']],{}),
  plot('A line through the spots','Pixel','Value',[['Picture',idx(n),idx(n).map(j=>base[Math.floor(n/2)*n+j])],['Answer of the filter',idx(n),idx(n).map(j=>resp[Math.floor(n/2)*n+j])]],{})],
 maps:[show('The spots',im,n,.065,{}),show('Answer of the filter',resp,n,.065,{div:true})]};});

E('unsharp-mask','Sharpening, and the halo it leaves','','Subtracting a blurred copy leaves the fine detail; adding it back makes the picture look crisper, at the price of rings and noise.',
 'sig:Blur of the copy (pixels):2:0.5:8;w:Strength:1:0:4;ph#:Photons:400:20:3000;n#:Picture size:96:64:160;S#:Random seed:1:1:999',p=>{
 const r=rng(p.S),n=1<<Math.round(Math.log2(p.n)),s=scene('Round cells',n,{m:7,rad:n/12},rng(p.S)),psf=gaussPSF(n,2),
  clean=apply(convF(s.t,psf),v=>Math.max(0,v)),mx=peak(clean)||1,mxS=peak(s.t)||1,truth=apply(s.t,v=>v/mxS*p.ph),
  im=camera(apply(clean,v=>v/mx*p.ph+15),r,{g:1,read:2,off:100});
 const out=unsharp(im,n,p.sig,p.w),bg=emptyOf(clean,n,.02,3),flat=(q,m)=>sd(Array.from(q).filter((v,i)=>m[i])),
  lvl=q=>mean(Array.from(q).filter((v,i)=>bg[i]));
 const prof=idx(n).map(j=>im[Math.floor(n/2)*n+j]),profO=idx(n).map(j=>out[Math.floor(n/2)*n+j]);
 /* the halo: the deepest dip in the ring of pixels just outside an object */
 const ring=(()=>{const inside=thresh(clean,peak(clean)*.2),w=QSeq.mi.dilate(inside,n,4),o=new Uint8Array(n*n);
  for(let i=0;i<n*n;i++)o[i]=w[i]&&!inside[i]?1:0;return o;})();
 const dip=q=>{const base=lvl(q);let d=0;for(let i=0;i<n*n;i++)if(ring[i])d=Math.min(d,q[i]-base);return -d;};
 const g=sobel(im,n).g,gO=sobel(out,n).g;
 return {metrics:[['Strength',p.w],['Noise in an empty area before (counts)',flat(im,bg)],['after',flat(out,bg)],
  ['Noise multiplied by',flat(out,bg)/flat(im,bg)],['Mean gradient before',mean(g)],['after',mean(gO)],
  ['Deepest dip beside an object, raw (counts)',dip(im)],['after sharpening',dip(out)],['Error against the sharp truth before (RMS counts)',rms(im,apply(truth,v=>v+115))],['after',rms(out,apply(truth,v=>v+115))]],
 note:'Unsharp masking is one plus the strength times the picture, minus the strength times a blurred copy, which in Fourier terms lifts the high frequencies. It cannot put back what the lens never passed: beyond the cut-off there is nothing to lift, so strong sharpening amplifies noise and leaves a dark rim beside every bright feature. The rim is often mistaken for a real structure, and brightness measured after sharpening is no longer proportional to the amount of dye.',
 plots:[plot('A line through the picture','Pixel','Counts',[['Raw',idx(n),prof],['Sharpened',idx(n),profO],['Sharp truth',idx(n),idx(n).map(j=>truth[Math.floor(n/2)*n+j]+115),'dash']],{}),
  plot('Noise and error against the strength','Strength','Value',(()=>{const ws=lin(0,4,17);return [['Noise in an empty area (counts)',ws,ws.map(q=>flat(unsharp(im,n,p.sig,q),bg))],['Error against the sharp truth',ws,ws.map(q=>rms(unsharp(im,n,p.sig,q),apply(truth,v=>v+115)))]];})(),{})],
 maps:[show('Raw',im,n,.065,{}),show('Sharpened',out,n,.065,{})]};});

E('fourier-filtering','Filtering in Fourier space','','A picture can be split into waves. Removing a band of wavelengths cleans up a stripe pattern or an uneven background without touching the rest.',
 'kind:Filter=Band stop on the stripes|Low pass|High pass|Nothing;cut:Cut at (cycles per pixel):0.12:0.01:0.49;strip:Stripe depth (% of the signal):40:0:150;sf:Stripe period (pixels):8:3:40;ph#:Photons:300:20:2000;n#:Picture size:128:64:160;S#:Random seed:1:1:999',p=>{
 const r=rng(p.S),n=1<<Math.round(Math.log2(p.n)),s=scene('Cells with nuclei',n,{m:7},rng(p.S)),psf=gaussPSF(n,1.4),
  clean=apply(convF(s.t,psf),v=>Math.max(0,v)),mx=peak(clean)||1,sig=apply(clean,v=>v/mx*p.ph+20);
 const str=apply(sig,(v,i)=>v+p.ph*p.strip/100*.5*(1+Math.sin(2*PI*((i/n)|0)/p.sf))),im=camera(str,r,{g:1,read:2,off:100});
 const mI=mean(im),F=fft2(apply(im,v=>v-mI),null,false),S=spec(F),h=n>>1,fs=freqs(n);
 const H=img(n);for(let i=0;i<n;i++)for(let j=0;j<n;j++){const fy=i>h?(i-n)/n:i/n,fx=j>h?(j-n)/n:j/n,q=Math.hypot(fy,fx);
  H[i*n+j]=p.kind==='Low pass'?(q<=p.cut?1:0):p.kind==='High pass'?(q>=p.cut?1:0):
   p.kind==='Band stop on the stripes'?(Math.abs(Math.abs(fy)-1/p.sf)<.02&&Math.abs(fx)<.02?0:1):1;}
 const R=new Float64Array(n*n),I=new Float64Array(n*n);for(let i=0;i<n*n;i++){R[i]=F.re[i]*H[i];I[i]=F.im[i]*H[i];}
 const out=apply(fft2(R,I,true).re,v=>v+mean(im));
 /* the stripes also add an even glow of half their depth, which is not a stripe */
 const ref=apply(sig,v=>v+100+p.ph*p.strip/200),stripeLeft=q=>{const col=idx(n).map(i=>mean(idx(n).map(j=>q[i*n+j])));
  let a=0;for(let i=0;i<n;i++)a+=col[i]*Math.sin(2*PI*i/p.sf);return 4*Math.abs(a)/n;};
 return {metrics:[['Stripe depth put in (counts)',p.ph*p.strip/100],['Stripe left in the raw picture',stripeLeft(im)],
  ['after filtering',stripeLeft(out)],['Error against the clean picture before (RMS counts)',rms(im,ref)],['after',rms(out,ref)],
  ['Cut at (cycles per pixel)',p.cut],['Smallest detail kept (pixels)',p.kind==='Low pass'?1/p.cut:1],
  ['Share of the Fourier plane kept (%)',100*mean(Array.from(H))]],
 note:'Multiplying the Fourier transform by a mask and transforming back is the same as a convolution with the shape of that mask. A hard edged mask has a ringing shape, so a sharp cut produces ripples beside every feature; a soft edged mask is gentler. Stripes from a scanner, from interference or from mains pick-up sit at a single point of the Fourier plane and can be removed cleanly, which no filter in the picture itself can do.',
 plots:[plot('Mean of each row','Row','Mean counts',[['Raw',idx(n),idx(n).map(i=>mean(idx(n).map(j=>im[i*n+j])))],['Filtered',idx(n),idx(n).map(i=>mean(idx(n).map(j=>out[i*n+j])))]],{}),
  plot('Strength against spatial frequency','Cycles per pixel','Strength',(()=>{const acc=new Float64Array(h),cnt=new Float64Array(h);
   for(let i=0;i<n;i++)for(let j=0;j<n;j++){const q=Math.round(Math.hypot(i-h,j-h));if(q<h){acc[q]+=S[i*n+j];cnt[q]++;}}
   return [['Raw picture',idx(h).map(q=>q/n),idx(h).map(q=>cnt[q]?Math.log10(1+acc[q]/cnt[q]):0)],['Cut',[p.cut,p.cut],[0,Math.log10(1+peak(acc))],'dash']];})(),{})],
 maps:[show('Raw, with stripes',im,n,.065,{}),show('After filtering',out,n,.065,{}),map('Fourier transform of the raw picture','Cycles per pixel x','Cycles per pixel y',fs,fs,apply(S,v=>Math.log10(1+v)),{revy:true})]};});

E('rolling-ball-background','Removing an uneven background','','A smooth glow under the objects can be found by sliding a ball under the picture, and subtracted. The ball must be larger than anything being measured.',
 'rad#:Ball radius (pixels):12:2:24;bgamp#:Background glow (counts):250:0:1500;bgw:Width of the glow (fraction of the picture):0.35:0.1:1;ph#:Photons in the objects:200:20:2000;n#:Picture size:96:64:160;S#:Random seed:1:1:999',p=>{
 const r=rng(p.S),n=1<<Math.round(Math.log2(p.n)),s=scene('Round cells',n,{m:10,rad:4},rng(p.S)),psf=gaussPSF(n,1.3),
  clean=apply(convF(s.t,psf),v=>Math.max(0,v)),mx=peak(clean)||1,obj=apply(clean,v=>v/mx*p.ph);
 const bg=img(n),c=(n-1)/2;for(let i=0;i<n;i++)for(let j=0;j<n;j++)bg[i*n+j]=p.bgamp*Math.exp(-(((i-c*.6)**2+(j-c*1.3)**2)/(2*(p.bgw*n)**2)));
 const im=camera(apply(obj,(v,i)=>v+bg[i]+10),r,{g:1,read:2,off:100});
 const back=greyOpen(blur(im,n,1),n,p.rad),out=apply(im,(v,i)=>v-back[i]);
 const {L,k}=label(thresh(clean,peak(clean)*.4),n),cells=props(L,k,n,clean).filter(o=>o.area>8);
 const measure=q=>cells.map(o=>{let s2=0,c2=0;for(let i=0;i<n*n;i++)if(L[i]===o.id){s2+=q[i];c2++;}return s2/c2;});
 const want=cells.map(o=>{let s2=0,c2=0;for(let i=0;i<n*n;i++)if(L[i]===o.id){s2+=obj[i];c2++;}return s2/c2;});
 const raw=measure(apply(im,v=>v-100)),fixed=measure(out),spread=a=>100*sd(a.map((v,i)=>v/want[i]))/mean(a.map((v,i)=>v/want[i]));
 const rads=[2,4,6,9,12,18,24],err=rads.map(q=>{const b=greyOpen(blur(im,n,1),n,q),o=apply(im,(v,i)=>v-b[i]);
  const m=measure(o);return Math.sqrt(mean(m.map((v,i)=>(v-want[i])**2)));});
 return {metrics:[['Cells measured',cells.length],['Glow under the objects (counts)',peak(bg)],
  ['Mean brightness error without correction (counts)',mean(raw.map((v,i)=>v-want[i]))],['with the rolling ball',mean(fixed.map((v,i)=>v-want[i]))],
  ['Spread of the measured brightness, raw (%)',spread(raw)],['after correction (%)',spread(fixed)],
  ['Ball radius used',p.rad],['Radius of the objects',4],['Best ball radius here',rads[err.reduce((a,v,i)=>err[i]<err[a]?i:a,0)]]],
 note:'Grey level opening erodes the picture with a disc and then dilates it, which leaves only what is wider than the disc: a smooth estimate of the background. Subtracting it flattens the field without touching the objects, as long as the ball is clearly larger than they are. Too small a ball eats into the objects and lowers their measured brightness; too large a ball leaves part of the glow behind. A light smoothing first stops single noisy pixels from dragging the ball down.',
 plots:[plot('A line through the picture','Pixel','Counts',[['Raw',idx(n),idx(n).map(j=>im[Math.floor(n/2)*n+j])],['Background found',idx(n),idx(n).map(j=>back[Math.floor(n/2)*n+j])],['After subtraction',idx(n),idx(n).map(j=>out[Math.floor(n/2)*n+j])]],{}),
  plot('Error against ball radius','Ball radius (pixels)','Error of the cell brightness (RMS counts)',[['Error',rads,err],['Radius of the objects',[4,4],[0,peak(err)],'dash']],{})],
 maps:[show('Raw',im,n,.065,{}),show('Background found',back,n,.065,{}),show('After subtraction',out,n,.065,{})]};});

E('edge-preserving-smoothing','Smoothing that keeps the edges','','A bilateral filter averages only over neighbours of similar brightness, so it flattens noise inside an object and leaves its border sharp.',
 'sig:Space width (pixels):2:0.5:6;si#:Brightness width (counts):40:5:400;ph#:Photons:120:10:1000;rad#:Window radius:3:1:6;n#:Picture size:96:64:128;S#:Random seed:1:1:999',p=>{
 const r=rng(p.S),n=1<<Math.round(Math.log2(p.n)),s=scene('Round cells',n,{m:8,rad:n/12},rng(p.S)),psf=gaussPSF(n,1.2),
  clean=apply(convF(s.t,psf),v=>Math.max(0,v)),mx=peak(clean)||1,ref=apply(clean,v=>v/mx*p.ph+110),
  im=camera(apply(clean,v=>v/mx*p.ph+10),r,{g:1,read:2,off:100});
 const bl=bilat(im,n,p.sig,p.si,p.rad),gs=blur(im,n,p.sig),mask=QSeq.mi.erode(thresh(clean,peak(clean)*.6),n,2);
 const edgeW=q=>{/* width of the rise at the border of the first cell, in pixels */
  const g=sobel(q,n).g,mg=peak(g);let w=0;for(let i=0;i<n*n;i++)if(g[i]>mg*.35)w++;return w;};
 return {metrics:[['Error against the truth, raw (RMS counts)',rms(im,ref)],['after the bilateral filter',rms(bl,ref)],['after a plain Gaussian',rms(gs,ref)],
  ['Noise well inside the objects, raw',sd(Array.from(im).filter((v,i)=>mask[i]))],['after the bilateral filter',sd(Array.from(bl).filter((v,i)=>mask[i]))],['after a plain Gaussian',sd(Array.from(gs).filter((v,i)=>mask[i]))],
  ['Pixels on a steep edge, raw',edgeW(im)],['after the bilateral filter',edgeW(bl)],['after a plain Gaussian',edgeW(gs)]],
 note:'The bilateral weight is the product of two Gaussians, one in distance and one in brightness. Neighbours across an edge differ by more than the brightness width and are given almost no weight, so the edge survives. The brightness width must be set above the noise and below the real steps: too large and it becomes an ordinary blur, too small and it keeps the noise. Anisotropic diffusion does the same thing by repeated small steps that do not cross strong gradients.',
 plots:[plot('A line through the picture','Pixel','Counts',[['Raw',idx(n),idx(n).map(j=>im[Math.floor(n/2)*n+j])],['Bilateral',idx(n),idx(n).map(j=>bl[Math.floor(n/2)*n+j])],['Gaussian',idx(n),idx(n).map(j=>gs[Math.floor(n/2)*n+j])],['Truth',idx(n),idx(n).map(j=>ref[Math.floor(n/2)*n+j]),'dash']],{}),
  plot('Error against the brightness width','Brightness width (counts)','Error against the truth (RMS counts)',(()=>{const ss=[5,10,20,40,80,160,320];return [['Bilateral',ss,ss.map(q=>rms(bilat(im,n,p.sig,q,p.rad),ref))],['Gaussian of the same width',[ss[0],ss.at(-1)],[rms(gs,ref),rms(gs,ref)],'dash']];})(),{})],
 maps:[show('Raw',im,n,.065,{}),show('Bilateral',bl,n,.065,{}),show('Gaussian',gs,n,.065,{})]};});

E('averaging-and-denoising','Averaging, in time and in space','','Adding pictures of the same scene removes noise and nothing else. Averaging similar patches inside one picture does almost as well when the scene repeats.',
 'fr#:Frames averaged:4:1:40;ph#:Photons per frame:40:2:400;patch#:Patch radius for the patch filter:2:1:4;sear#:Search radius:5:2:9;n#:Picture size:64:48:96;S#:Random seed:1:1:999',p=>{
 const r=rng(p.S),n=1<<Math.round(Math.log2(p.n)),s=scene('Filaments',n,{m:5},rng(p.S)),psf=gaussPSF(n,1.2),
  clean=apply(convF(s.t,psf),v=>Math.max(0,v)),mx=peak(clean)||1,ref=apply(clean,v=>v/mx*p.ph+110);
 const frames=idx(p.fr).map(()=>camera(apply(clean,v=>v/mx*p.ph+10),r,{g:1,read:2,off:100}));
 const avg=img(n);frames.forEach(f=>{for(let i=0;i<n*n;i++)avg[i]+=f[i]/p.fr;});
 /* patch filter: average pixels whose neighbourhoods look alike */
 const one=frames[0],h=p.patch,sr=p.sear,N2=(2*h+1)**2,sig2=2*(p.ph*.35+10+4)*N2;
 const nlm=img(n);for(let i=0;i<n;i++)for(let j=0;j<n;j++){let s2=0,w=0;
  for(let u=-sr;u<=sr;u++)for(let v=-sr;v<=sr;v++){let d=0;
   for(let a=-h;a<=h;a++)for(let b=-h;b<=h;b++)d+=(at(one,n,i+a,j+b)-at(one,n,i+u+a,j+v+b))**2;
   const ww=Math.exp(-Math.max(0,d-sig2)/Math.max(1e-9,.5*sig2));s2+=ww*at(one,n,i+u,j+v);w+=ww;}
  nlm[i*n+j]=s2/w;}
 const gs=blur(one,n,1.2);
 return {metrics:[['Frames averaged',p.fr],['Error of one frame (RMS counts)',rms(one,ref)],
  ['after averaging the frames',rms(avg,ref)],['expected from the square root law',rms(one,ref)/Math.sqrt(p.fr)],
  ['Error after the patch filter, one frame only',rms(nlm,ref)],['after a plain blur, one frame only',rms(gs,ref)],
  ['Frames the patch filter is worth',(rms(one,ref)/rms(nlm,ref))**2],
  ['Agreement of the patch filter with the truth',corr(nlm,ref)],['of a plain blur',corr(gs,ref)]],
 note:'Averaging repeats is the only denoising that invents nothing: the signal adds in step and the noise adds as a square root, so the error falls as one over the square root of the number of frames, and the picture stays an honest measurement. Every filter applied within a single picture trades detail for smoothness instead. The patch filter sits between the two, because it finds many genuine copies of the same structure inside the picture and averages those, which works well for repeating textures and poorly for anything unique.',
 plots:[plot('Error against the number of frames','Frames','Error against the truth (RMS counts)',(()=>{const fs=idx(p.fr).map(i=>i+1);
   return [['Averaged',fs,fs.map(q=>{const a=img(n);for(let i2=0;i2<q;i2++)for(let i=0;i<n*n;i++)a[i]+=frames[i2][i]/q;return rms(a,ref);})],['Square root law',fs,fs.map(q=>rms(one,ref)/Math.sqrt(q))],['Patch filter, one frame',[1,p.fr],[rms(nlm,ref),rms(nlm,ref)],'dash']];})(),{}),
  plot('A line through the picture','Pixel','Counts',[['One frame',idx(n),idx(n).map(j=>one[Math.floor(n/2)*n+j])],['Averaged',idx(n),idx(n).map(j=>avg[Math.floor(n/2)*n+j])],['Patch filter',idx(n),idx(n).map(j=>nlm[Math.floor(n/2)*n+j])],['Truth',idx(n),idx(n).map(j=>ref[Math.floor(n/2)*n+j]),'dash']],{})],
 maps:[show('One frame',one,n,.065,{}),show('Frames averaged',avg,n,.065,{}),show('Patch filter on one frame',nlm,n,.065,{})]};});

E('variance-stabilisation','Making photon noise even','','In a photon picture the bright parts are noisier than the dark ones. A square root transform makes the noise the same everywhere, which is what most filters assume.',
 'ph#:Photons in the brightest part:200:5:2000;sig:Blur used for denoising (pixels):1.5:0.3:5;read:Read noise (electrons):2:0:20;n#:Picture size:96:64:160;S#:Random seed:1:1:999',p=>{
 const r=rng(p.S),n=1<<Math.round(Math.log2(p.n)),s=scene('Round cells',n,{m:9,rad:n/14},rng(p.S)),psf=gaussPSF(n,1.3),
  clean=apply(convF(s.t,psf),v=>Math.max(0,v)),mx=peak(clean)||1,lam=apply(clean,v=>v/mx*p.ph+4),
  im=camera(lam,r,{g:1,read:p.read,off:100}),e=apply(im,v=>v-100);
 /* Anscombe: twice the square root of the count plus three eighths has a spread of about one */
 const rr=p.read*p.read,an=apply(e,v=>2*Math.sqrt(Math.max(0,v+.375+rr))),den=blur(an,n,p.sig),
  back=apply(den,v=>{const q=v/2;return Math.max(0,q*q-.375-rr);}),
  plain=blur(e,n,p.sig);
 const bins=[0,.2,.4,.6,.8,1].map((q,i,a)=>i?[a[i-1]*p.ph,q*p.ph]:null).filter(Boolean);
 /* the spread of the noise alone: the scatter around the value each pixel should have */
 const spread=(q,tr)=>bins.map(([a,b])=>{const v=[];for(let i=0;i<n*n;i++)if(lam[i]-4>=a&&lam[i]-4<b)v.push(q[i]-tr[i]);return v.length>8?sd(v):NaN;});
 const anT=apply(lam,v=>2*Math.sqrt(Math.max(0,v+.375+rr))),raws=spread(e,lam),ans=spread(an,anT);
 return {metrics:[['Photon noise in the dark parts (counts)',Math.sqrt(4+p.read**2)],['in the brightest parts',Math.sqrt(p.ph+4+p.read**2)],
  ['Ratio of the two',Math.sqrt((p.ph+4+p.read**2)/(4+p.read**2))],
  ['Spread of the raw noise, dark parts (counts)',raws[0]],['brightest parts',raws.at(-1)],['Spread after the transform, dark parts',ans[0]],['brightest parts',ans.at(-1)],['Ratio after the transform',ans.at(-1)/ans[0]],
  ['Error of plain smoothing (RMS counts)',rms(plain,apply(lam,v=>v-4))],['of smoothing after the transform',rms(back,apply(lam,v=>v-4))]],
 note:'Twice the square root of the count plus three eighths, the Anscombe transform, turns Poisson noise into noise of width about one, whatever the brightness. Filters designed for even noise then work properly, and the result is transformed back at the end with the exact inverse, not the naive one, since taking the square of a mean is not the mean of the squares. For counts above about twenty the difference is small; below that it matters, which is the usual case in live imaging and single molecule work.',
 plots:[plot('Noise against brightness','Mean photons in the bin','Spread in the bin',[['Raw counts',bins.map(b=>(b[0]+b[1])/2),raws],['After the transform',bins.map(b=>(b[0]+b[1])/2),ans]],{ymin:0}),
  plot('A line through the picture','Pixel','Counts',[['Raw',idx(n),idx(n).map(j=>e[Math.floor(n/2)*n+j])],['Smoothed after the transform',idx(n),idx(n).map(j=>back[Math.floor(n/2)*n+j])],['Smoothed directly',idx(n),idx(n).map(j=>plain[Math.floor(n/2)*n+j])]],{})],
 maps:[show('Raw',e,n,.065,{}),show('After the transform',an,n,.065,{})]};});

E('contrast-and-display','What the screen shows is not the data','','Brightness and contrast settings, gamma and false colour change only how a picture looks. The same numbers can look empty or full of structure.',
 'lo:Black point (% of the range):5:0:60;hi:White point (% of the range):60:40:100;gam:Gamma:0.6:0.2:3;eq:Equalise the histogram=No|Yes;ph#:Photons:150:10:1000;n#:Picture size:96:64:160;S#:Random seed:1:1:999',p=>{
 const r=rng(p.S),n=1<<Math.round(Math.log2(p.n)),s=scene('Round cells',n,{m:8,rad:n/12},rng(p.S)),psf=gaussPSF(n,1.4),t=img(n);
 /* the cells span a range of ten in brightness, as a real field does */
 s.obj.forEach((o,q)=>{const f=Math.exp(-Math.log(10)*q/Math.max(1,s.obj.length-1));
  for(let i=0;i<n;i++)for(let j=0;j<n;j++){const d=Math.hypot(i-o.y,j-o.x);if(d<o.r+6)t[i*n+j]+=f/(1+Math.exp((d-o.r)/1.2));}});
 const clean=apply(convF(t,psf),v=>Math.max(0,v)),mx=peak(clean)||1,im=camera(apply(clean,v=>v/mx*p.ph+20),r,{g:1,read:2,off:100});
 const mn=low(im),mxv=peak(im),a=mn+(mxv-mn)*p.lo/100,b=mn+(mxv-mn)*Math.max(p.hi,p.lo+1)/100;
 let disp=apply(im,v=>Math.min(1,Math.max(0,(v-a)/(b-a)))**(1/p.gam));
 if(p.eq==='Yes'){const srt=Array.from(im).slice().sort((x,y)=>x-y),rank=new Map();srt.forEach((v,i)=>{if(!rank.has(v))rank.set(v,i/(srt.length-1));});
  disp=apply(im,v=>rank.get(v));}
 const clipLow=100*sum(Array.from(im,v=>v<=a?1:0))/(n*n),clipHigh=100*sum(Array.from(im,v=>v>=b?1:0))/(n*n);
 const {L,k}=label(thresh(clean,peak(clean)*.04),n),cells=props(L,k,n,im).filter(o=>o.area>10),
  cellsD=props(L,k,n,apply(disp,v=>v*255));
 const ord=cells.map((o,i)=>i).sort((x,y)=>cells[y].mean-cells[x].mean),hiC=ord[0],loC=ord.at(-1),
  ratioData=cells.length>1?(cells[hiC].mean-100)/(cells[loC].mean-100):NaN,ratioDisp=cells.length>1?cellsD[hiC].mean/Math.max(1e-9,cellsD[loC].mean):NaN;
 return {metrics:[['Smallest number in the picture',mn],['Largest',mxv],['Black point (counts)',a],['White point (counts)',b],
  ['Pixels shown as pure black (%)',clipLow],['Pixels shown as pure white (%)',clipHigh],
  ['Brightest cell over dimmest, from the numbers',ratioData],['from what the screen shows',ratioDisp],
  ['Mean of the data, unchanged by any of this',mean(im)]],
 note:'A look-up table maps numbers to grey or colour for the eye alone; the file is untouched. That is both the freedom and the danger of display settings: clipping the black point hides a real background, a gamma below one lifts faint structure into view, and histogram equalisation makes every picture look busy while destroying any proportionality between brightness and amount. Figures should state the display range, use the same range for pictures being compared, and take every measurement from the numbers, never from the rendered image.',
 plots:[plot('The display curve','Counts','Shown brightness',(()=>{const xs=lin(mn,mxv,80);
   return [['Mapping',xs,xs.map(v=>p.eq==='Yes'?(Array.from(im).filter(q=>q<=v).length/(n*n)):Math.min(1,Math.max(0,(v-a)/(b-a)))**(1/p.gam))],['Black point',[a,a],[0,1],'dash'],['White point',[b,b],[0,1],'dash']];})(),{}),
  plot('Histogram of the data','Counts','Pixels',(()=>{const h=hist(im,60);return [['Pixels',h.edges,Array.from(h.h),'bar']];})(),{})],
 maps:[show('As displayed',disp,n,.065,{min:0,max:1}),show('The numbers, full range',im,n,.065,{})]};});
})();
