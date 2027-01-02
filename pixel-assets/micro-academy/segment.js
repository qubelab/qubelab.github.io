/* Image Processing for Microscopy Academy — finding the objects. */
(()=>{'use strict';const {family,plot,map,lin,rng}=QSeq,{idx,sum}=QSeq.ma,
 {mean,vari,sd,peak,low,img,at,cp,apply,norm,rms,corr,camera,airy,gaussPSF,convF,conv,blur,medianF,sobel,laplace,log,greyOpen,tophat,fillHoles,hist,otsu,localTh,thresh,label,edt,watershed,localMax,centroid,props,iou,dice,scene,shade,acquire,dilate,erode,open,close,show,showPix,overlay,colourLabels,line,clamp}=QSeq.mi,{tree,drop,ridge,median:med}=QSeq.ml,PI=Math.PI;
const E=QSeq.ma.tidy(family('micro-segment',{title:'Finding The Objects',tag:'SEGMENT',
 blurb:'Turning a picture into objects: thresholds global and local, the bias a threshold puts into every size, tidying a mask, the distance transform, watershed splitting with and without seeds, learning from painted examples, contours that move, instances from flow fields, how a segmentation is scored, and how its errors reach the final number.',
 model:'Every page makes a picture whose true objects are known exactly, so each mask can be scored against the truth with the same measures used on real data.'}));
/* top: brightness of a single object, for scenes in which overlapping objects add up */
const truthMask=(t,f=.5,top=Infinity)=>thresh(t,Math.min(peak(t),top)*f);
const scoreOf=(got,want)=>({iou:iou(got,want),dice:dice(got,want)});

E('global-threshold','One threshold for the whole picture','','If the objects are brighter than everything else, one number separates them. Otsu finds the number that splits the histogram best.',
 'ph#:Photons in the objects:250:10:1500;bg#:Background photons:20:0:200;cov:Share of the picture covered by objects (%):18:2:60;meth:Threshold=Otsu|Mean of the picture|Background plus three noises|Set by hand;hand#:Threshold by hand (counts):140:100:600;n#:Picture size:96:64:160;S#:Random seed:1:1:999',p=>{
 const r=rng(p.S),n=1<<Math.round(Math.log2(p.n)),m=Math.max(1,Math.round(p.cov/100*n*n/(PI*(n/13)**2))),
  s=scene('Round cells',n,{m,rad:n/13,soft:.8,flat:true},rng(p.S)),psf=gaussPSF(n,1.1),clean=apply(convF(s.t,psf),v=>Math.max(0,v)),mx=peak(clean)||1,
  im=camera(apply(clean,v=>v/mx*p.ph+p.bg),r,{g:1,read:2,off:100}),want=truthMask(s.t,.5);
 const near=dilate(want,n,3),bgPix=[];for(let i=0;i<n*n;i++)if(!near[i])bgPix.push(im[i]);
 const bgM=mean(bgPix),bgS=sd(bgPix),th=p.meth==='Otsu'?otsu(im):p.meth==='Mean of the picture'?mean(im):p.meth==='Background plus three noises'?bgM+3*bgS:p.hand;
 const got=thresh(im,th),sc=scoreOf(got,want);
 const ths=lin(low(im),peak(im)*.9,40),sweep=ths.map(q=>scoreOf(thresh(im,q),want).iou);
 const best=ths[sweep.reduce((a,v,i)=>sweep[i]>sweep[a]?i:a,0)];
 const areaGot=sum(Array.from(got)),areaWant=sum(Array.from(want));
 return {metrics:[['Threshold used (counts)',th],['Threshold that fits the truth best',best],['Otsu',otsu(im)],
  ['Background plus three noises',bgM+3*bgS],['Overlap with the truth (intersection over union)',sc.iou],['Dice score',sc.dice],
  ['Area found (pixels)',areaGot],['True area',areaWant],['Error of the area (%)',100*(areaGot/areaWant-1)],
  ['Objects found',label(got,n).k],['True number',s.obj.length]],
 note:'Otsu chooses the threshold that makes the two groups of pixels as different as possible, which works when both are large and well separated. It fails when the objects cover only a few per cent of the field, because then the best split of the histogram is somewhere inside the background: in that case a threshold set from the noise of the background, three or five standard deviations above its mean, is far safer. Whatever the rule, the number should be chosen on a picture, kept fixed across a comparison, and reported.',
 plots:[plot('Histogram and thresholds','Counts','Pixels',(()=>{const h=hist(im,70);return [['Pixels',h.edges,Array.from(h.h).map(v=>Math.log10(1+v)),'bar'],['Used',[th,th],[0,Math.log10(1+peak(h.h))],'dash'],['Best possible',[best,best],[0,Math.log10(1+peak(h.h))],'dash']];})(),{}),
  plot('Overlap against the threshold','Threshold (counts)','Intersection over union',[['Overlap',ths,sweep],['Used',[th,th],[0,1],'dash']],{})],
 maps:[show('The picture',im,n,.065,{}),show('Mask found',Float64Array.from(got),n,.065,{}),show('True objects',Float64Array.from(want),n,.065,{})]};});

E('local-threshold','A threshold that follows the background','','When the background slopes, no single number works. Comparing each pixel with its own neighbourhood does.',
 'grad:Slope of the background across the field (%):600:0:1200;rad#:Neighbourhood radius (pixels):8:3:40;off#:Offset above the neighbourhood (counts):20:0:60;ph#:Photons in the objects:120:10:1000;n#:Picture size:96:64:160;S#:Random seed:1:1:999',p=>{
 const r=rng(p.S),n=1<<Math.round(Math.log2(p.n)),s=scene('Round cells',n,{m:14,rad:n/16,flat:true},rng(p.S)),psf=gaussPSF(n,1.3),
  clean=apply(convF(s.t,psf),v=>Math.max(0,v)),mx=peak(clean)||1,want=truthMask(s.t,.5);
 const bgMap=img(n);for(let i=0;i<n;i++)for(let j=0;j<n;j++)bgMap[i*n+j]=20*(1+p.grad/100*(j/n));
 const im=camera(apply(clean,(v,i)=>v/mx*p.ph+bgMap[i]),r,{g:1,read:2,off:100});
 const gotG=thresh(im,otsu(im)),gotL=localTh(im,n,p.rad,p.off);
 const sg=scoreOf(gotG,want),sl=scoreOf(gotL,want);
 /* where do the two methods fail: left half against right half of the field */
 const side=(mk,lo)=>{let i2=0,u=0;for(let i=0;i<n;i++)for(let j=0;j<n;j++){const q=i*n+j;if((j<n/2)!==lo)continue;if(mk[q]&&want[q])i2++;if(mk[q]||want[q])u++;}return u?i2/u:0;};
 const rads=[3,6,12,20,30,40],sweep=rads.map(q=>scoreOf(localTh(im,n,q,p.off),want).iou);
 return {metrics:[['Background on the left (counts)',100+bgMap[0]],['on the right',100+bgMap[n-1]],
  ['Overlap of one global threshold',sg.iou],['of the local threshold',sl.iou],
  ['Global threshold, dim half',side(gotG,true)],['bright half',side(gotG,false)],
  ['Local threshold, dim half',side(gotL,true)],['bright half',side(gotL,false)],
  ['Best neighbourhood radius here (pixels)',rads[sweep.reduce((a,v,i)=>sweep[i]>sweep[a]?i:a,0)]]],
 note:'A local threshold compares each pixel with a smoothed copy of the picture, which is an estimate of its own background, and keeps it if it stands a chosen amount above. The radius must be clearly larger than the objects, or they raise their own background and are eaten away; the offset must sit above the noise, or the background breaks into specks. The same effect can be had by flattening the background first and then using a global threshold, which is easier to report.',
 plots:[plot('A line across the field','Pixel','Counts',[['Picture',idx(n),idx(n).map(j=>im[Math.floor(n/2)*n+j])],['Neighbourhood plus offset',idx(n),idx(n).map(j=>blur(im,n,p.rad)[Math.floor(n/2)*n+j]+p.off)],['One global threshold',[0,n-1],[otsu(im),otsu(im)],'dash']],{}),
  plot('Overlap against the radius','Neighbourhood radius (pixels)','Intersection over union',[['Local threshold',rads,sweep],['One global threshold',[rads[0],rads.at(-1)],[sg.iou,sg.iou],'dash']],{})],
 maps:[show('The picture',im,n,.065,{}),show('One global threshold',Float64Array.from(gotG),n,.065,{}),show('Local threshold',Float64Array.from(gotL),n,.065,{})]};});

E('threshold-bias','How a threshold changes every size','','The edge of a blurred object is a slope. Wherever the threshold cuts that slope decides the measured size, and noise makes the cut wander.',
 'th:Threshold (% of the object brightness):50:10:90;ph#:Photons:200:10:2000;bl:Blur of the microscope σ (pixels):1.6:0.5:5;rad:True radius (pixels):6:2:16;rep#:Repeats:12:2:40;n#:Picture size:96:64:128;S#:Random seed:1:1:999',p=>{
 const r=rng(p.S),n=1<<Math.round(Math.log2(p.n)),c=(n-1)/2,t=img(n);
 for(let i=0;i<n;i++)for(let j=0;j<n;j++)t[i*n+j]=Math.hypot(i-c,j-c)<=p.rad?1:0;
 const psf=gaussPSF(n,p.bl),bl=convF(t,psf),mx=peak(bl)||1,trueArea=sum(Array.from(t));
 const runs=idx(p.rep).map(()=>{const im=camera(apply(bl,v=>Math.max(0,v)/mx*p.ph+15),r,{g:1,read:2,off:100});
  const lvl=100+15+p.th/100*p.ph,m=thresh(im,lvl);return sum(Array.from(m));});
 const area=mean(runs),rad=Math.sqrt(area/PI);
 const ths=lin(10,90,25),sweep=ths.map(q=>{const im=camera(apply(bl,v=>Math.max(0,v)/mx*p.ph+15),rng(p.S+1),{g:1,read:2,off:100});
  return sum(Array.from(thresh(im,100+15+q/100*p.ph)))/trueArea;});
 const noiseless=ths.map(q=>{const m=thresh(apply(bl,v=>v/mx),q/100);return sum(Array.from(m))/trueArea;});
 return {metrics:[['True radius (pixels)',p.rad],['True area',trueArea],['Measured area',area],['Measured radius',rad],
  ['Error of the radius (pixels)',rad-p.rad],['Error of the area (%)',100*(area/trueArea-1)],
  ['Spread of the area between repeats (%)',100*sd(runs)/area],
  ['Threshold that gives the right area (%)',(()=>{let b=0;for(let i=0;i<ths.length;i++)if(Math.abs(noiseless[i]-1)<Math.abs(noiseless[b]-1))b=i;return ths[b];})()],
  ['Blur of the microscope σ (pixels)',p.bl]],
 note:'A threshold at half the brightness of a large flat object sits at the true edge, because the blur is symmetric about it. The agreement breaks down as soon as the object is comparable with the blur: small objects are measured too large at a low threshold and too small at a high one, and the error grows with the ratio of blur to size. The practical rules are to keep one threshold for every condition in a comparison, to report sizes only for objects several times wider than the spot, and never to compare sizes measured at different thresholds.',
 plots:[plot('Measured area against the threshold','Threshold (% of the object brightness)','Measured area over the true area',[['With noise',ths,sweep],['Without noise',ths,noiseless],['Correct',[10,90],[1,1],'dash'],['Half height',[50,50],[0,peak(sweep)],'dash']],{}),
  plot('Profile through the object','Pixel','Brightness (share of the object)',[['Blurred edge',idx(n),idx(n).map(j=>bl[Math.round(c)*n+j]/mx)],['Threshold',[0,n-1],[p.th/100,p.th/100],'dash']],{})],
 maps:[show('The blurred object',bl,n,.065,{}),show('Mask at this threshold',Float64Array.from(thresh(bl,mx*p.th/100)),n,.065,{})]};});

E('morphological-cleanup','Tidying a mask','','Opening removes specks, closing fills gaps, hole filling closes the inside of an object, and objects touching the border are usually thrown away.',
 'spk:Specks of noise in the mask (%):1.5:0:8;hole:Holes inside the objects (%):20:0:60;rad#:Radius of the operations:1:1:4;ord:Order=Open then close|Close then open|Open only|Close only;n#:Picture size:96:64:160;S#:Random seed:1:1:999',p=>{
 const r=rng(p.S),n=1<<Math.round(Math.log2(p.n)),s=scene('Round cells',n,{m:9,rad:n/12,flat:true},rng(p.S)),want=truthMask(s.t,.5);
 const m0=new Uint8Array(n*n);for(let i=0;i<n*n;i++){let v=want[i];
  if(v&&r()<p.hole/100)v=0; /* dropouts inside the objects */
  if(!v&&r()<p.spk/100)v=1; /* specks outside */
  m0[i]=v;}
 const step=(m,how)=>how==='Open then close'?close(open(m,n,p.rad),n,p.rad):how==='Close then open'?open(close(m,n,p.rad),n,p.rad):
  how==='Open only'?open(m,n,p.rad):close(m,n,p.rad);
 const cleaned=step(m0,p.ord),filled=fillHoles(cleaned,n);
 const noBorder=(()=>{const {L,k}=label(filled,n),pr=props(L,k,n,null),keep=new Set(pr.filter(o=>!o.edge).map(o=>o.id)),o=new Uint8Array(n*n);
  for(let i=0;i<n*n;i++)o[i]=keep.has(L[i])?1:0;return o;})();
 const sc=m=>scoreOf(m,want).iou,cnt=m=>label(m,n).k;
 return {metrics:[['Objects in the raw mask',cnt(m0)],['after tidying',cnt(cleaned)],['after filling holes',cnt(filled)],['after dropping border objects',cnt(noBorder)],
  ['True number of objects',s.obj.length],['Overlap of the raw mask',sc(m0)],['after tidying',sc(cleaned)],['after filling holes',sc(filled)],
  ['Pixels in the structuring element',sum(QSeq.mi.disc(p.rad).k)],['Objects touching the border',cnt(filled)-cnt(noBorder)]],
 note:'Opening is an erosion followed by a dilation: anything thinner than the structuring element disappears and the rest keeps its size. Closing is the reverse and fills thin gaps. Doing both, in that order, removes specks and then repairs the objects, which is the usual recipe. Hole filling works on connectivity rather than shape and will also fill a genuine ring, so it must be used knowingly. Objects cut by the border have unknown size and are left out of size measurements, although they may still be counted with a correction.',
 plots:[plot('Overlap against the radius','Radius of the operations (pixels)','Intersection over union',(()=>{const rs=[1,2,3,4];
   return [['Open then close',rs,rs.map(q=>scoreOf(close(open(m0,n,q),n,q),want).iou)],['Close then open',rs,rs.map(q=>scoreOf(open(close(m0,n,q),n,q),want).iou)]];})(),{}),
  plot('Objects counted at each step','Step','Objects',[['Count',[0,1,2,3],[cnt(m0),cnt(cleaned),cnt(filled),cnt(noBorder)],'stick'],['Truth',[0,3],[s.obj.length,s.obj.length],'dash']],{})],
 maps:[show('Raw mask',Float64Array.from(m0),n,.065,{}),show('After tidying and filling',Float64Array.from(filled),n,.065,{}),show('True objects',Float64Array.from(want),n,.065,{})]};});

E('distance-transform','The distance transform','','For every pixel inside an object, how far is the nearest background? The answer finds centres, widths and the lines where objects should be cut apart.',
 'touch:How close the objects sit (1 is touching):1.05:0.6:1.4;rad:Radius of the objects (pixels):7:3:16;m#:Objects:10:3:25;sm:Smoothing of the distance map (pixels):1:0:4;n#:Picture size:96:64:160;S#:Random seed:1:1:999',p=>{
 const n=1<<Math.round(Math.log2(p.n)),s=scene('Round cells',n,{m:p.m,rad:p.rad,touch:p.touch,flat:true},rng(p.S)),mask=truthMask(s.t,.5,1);
 const d=edt(mask,n),ds=blur(d,n,p.sm),peaks=localMax(ds,n,Math.max(2,Math.round(p.rad*.6)),p.rad*.35);
 const {L,k}=label(mask,n),pr=props(L,k,n,d);
 const widths=pr.map(o=>2*o.max),areaRad=pr.map(o=>Math.sqrt(o.area/PI));
 const skel=(()=>{/* the ridge of the distance map: pixels that are a local largest along one direction */
  const o=new Uint8Array(n*n);for(let i=1;i<n-1;i++)for(let j=1;j<n-1;j++){if(!mask[i*n+j])continue;const v=ds[i*n+j];
   if((v>=ds[i*n+j-1]&&v>=ds[i*n+j+1])||(v>=ds[(i-1)*n+j]&&v>=ds[(i+1)*n+j]))o[i*n+j]=1;}return o;})();
 return {metrics:[['Objects drawn',s.obj.length],['Blobs in the mask',k],['Peaks of the distance map',peaks.length],
  ['Largest distance in the picture (pixels)',peak(d)],['True radius',p.rad],
  ['Mean width from the distance map (pixels)',mean(widths)],['Mean width from the area',2*mean(areaRad)],
  ['Pixels on the ridge',sum(Array.from(skel))],['Smoothing used (pixels)',p.sm]],
 note:'The exact Euclidean distance transform can be computed in a single pass along each axis, which makes it cheap even on large pictures. Its largest value inside an object is the radius of the biggest disc that fits, so it measures thickness directly; its peaks mark the centres of round objects and are the natural seeds for a watershed. A little smoothing before the peaks are found is needed because a pixelated boundary makes several equal maxima next to each other, which is the commonest cause of over-splitting.',
 plots:[plot('Thickness of each object','Object','Width (pixels)',[['From the distance map',idx(k).map(i=>i+1),widths,'stick'],['From the area',idx(k).map(i=>i+1),areaRad.map(v=>2*v),'dots'],['True width',[1,k],[2*p.rad,2*p.rad],'dash']],{}),
  plot('A line through the distance map','Pixel','Distance (pixels)',[['Distance',idx(n),idx(n).map(j=>d[Math.floor(n/2)*n+j])],['Smoothed',idx(n),idx(n).map(j=>ds[Math.floor(n/2)*n+j])]],{})],
 maps:[show('The mask',Float64Array.from(mask),n,.065,{}),show('Distance to the background',d,n,.065,{}),show('The ridge between objects',Float64Array.from(skel),n,.065,{})]};});

E('watershed-splitting','Splitting objects that touch','','Flood the distance map from each centre. Where two floods meet is the line that separates two cells, whether or not they were ever apart.',
 'touch:How close the objects sit (1 is touching):0.9:0.55:1.2;rad:Radius of the objects (pixels):7:3:14;m#:Objects:12:3:25;sm:Smoothing before the peaks (pixels):1:0:4;minD:Smallest distance between peaks (pixels):5:1:15;n#:Picture size:96:64:160;S#:Random seed:1:1:999',p=>{
 const n=1<<Math.round(Math.log2(p.n)),s=scene('Round cells',n,{m:p.m,rad:p.rad,touch:p.touch,flat:true},rng(p.S)),mask=truthMask(s.t,.5,1);
 const d=edt(mask,n),ds=blur(d,n,p.sm),pk=localMax(ds,n,Math.max(1,Math.round(p.minD)),Math.max(1,p.rad*.3));
 const seeds=new Int32Array(n*n);pk.forEach((q,i)=>{seeds[q[0]*n+q[1]]=i+1;});
 const W=watershed(apply(ds,v=>-v),n,seeds,mask);
 const blobs=label(mask,n),truthN=s.obj.length,found=pk.length;
 /* match each true object to the piece of the watershed that covers its centre */
 const hit=new Map();s.obj.forEach(o=>{const q=W[Math.round(o.y)*n+Math.round(o.x)];if(q)hit.set(q,(hit.get(q)||0)+1);});
 const correct=Array.from(hit.values()).filter(v=>v===1).length,merged=Array.from(hit.values()).filter(v=>v>1).length,
  split=found-hit.size;
 const sweep=[1,2,3,4,6,8,12].map(q=>{const k2=localMax(ds,n,q,Math.max(1,p.rad*.3));return k2.length;});
 return {metrics:[['True number of objects',truthN],['Blobs before splitting',blobs.k],['Pieces after splitting',found],
  ['Objects separated correctly',correct],['Still merged with a neighbour',merged],['Extra pieces (over-splitting)',split],
  ['Smallest distance between peaks used',p.minD],['Radius of the objects',p.rad],
  ['Share of the objects recovered (%)',100*correct/truthN]],
 note:'The watershed treats the negative distance map as a landscape and floods it from the seeds; the ridges where two basins meet become the cuts. It splits round, convex objects of similar size very well and struggles with elongated or strongly different ones. Almost every failure traces back to the seeds: too many give extra cuts through single cells, too few leave neighbours joined. Smoothing the distance map and asking for a minimum distance between peaks are the two controls that matter, and both should be set from the known size of the objects.',
 plots:[plot('Pieces found against the smallest distance between peaks','Smallest distance (pixels)','Pieces',[['Pieces',[1,2,3,4,6,8,12],sweep],['Truth',[1,12],[truthN,truthN],'dash']],{}),
  plot('A line through the distance map','Pixel','Distance (pixels)',[['Distance',idx(n),idx(n).map(j=>ds[Math.floor(n/2)*n+j])]],{})],
 maps:[show('The mask',Float64Array.from(mask),n,.065,{}),show('After splitting',colourLabels(W,n,found),n,.065,{}),show('Seeds used',(()=>{const o=img(n);pk.forEach(q=>{o[q[0]*n+q[1]]=1;});return apply(dilate(thresh(o,.5),n,1),v=>v);})(),n,.065,{})]};});

E('seeded-watershed','Cells from nuclei','','One channel marks the nuclei, another the body of the cell. The nuclei become the seeds and the cell channel becomes the landscape, so every cell is claimed by exactly one nucleus.',
 'm#:Cells:8:3:16;ph#:Photons in the cell channel:150:10:1000;phn#:Photons in the nuclear channel:400:20:2000;leak:Leak of the cell channel into the background (%):25:0:80;n#:Picture size:96:64:160;S#:Random seed:1:1:999',p=>{
 const r=rng(p.S),n=1<<Math.round(Math.log2(p.n)),rad=n/9,cellT=img(n),nucT=img(n),obj=[];let tries=0;
 while(obj.length<p.m&&tries++<900){const rr=rad*(.8+.4*r()),cy=rr+r()*(n-2*rr),cx=rr+r()*(n-2*rr);
  if(obj.some(o=>Math.hypot(o.y-cy,o.x-cx)<(o.r+rr)*.95))continue;obj.push({y:cy,x:cx,r:rr});}
 obj.forEach((o,q)=>{for(let i=0;i<n;i++)for(let j=0;j<n;j++){const dd=Math.hypot(i-o.y,j-o.x);
  if(dd<o.r+4)cellT[i*n+j]+=1/(1+Math.exp((dd-o.r)/1.2));
  if(dd<o.r*.45+3)nucT[i*n+j]+=1/(1+Math.exp((dd-o.r*.45)/.9));}});
 const psf=gaussPSF(n,1.3),cellC=apply(convF(cellT,psf),v=>Math.max(0,v)),nucC=apply(convF(nucT,psf),v=>Math.max(0,v)),
  mc=peak(cellC)||1,mn2=peak(nucC)||1,
  cellIm=camera(apply(cellC,v=>v/mc*p.ph+p.ph*p.leak/100*.2+12),r,{g:1,read:2,off:100}),
  nucIm=camera(apply(nucC,v=>v/mn2*p.phn+12),r,{g:1,read:2,off:100});
 const nucMask=open(thresh(nucIm,otsu(nucIm)),n,1),{L:NL,k:nk}=label(nucMask,n);
 const cellMask=fillHoles(close(thresh(cellIm,otsu(cellIm)),n,2),n);
 const surf=apply(blur(cellIm,n,1.5),v=>-v); /* flood downhill from each nucleus over the cell channel */
 const W=watershed(surf,n,NL,cellMask);
 /* the truth: every pixel belongs to the nearest cell centre, inside the true cell mask */
 const trueL=new Int32Array(n*n);for(let i=0;i<n;i++)for(let j=0;j<n;j++){let b=-1,bd=1e9;
  obj.forEach((o,q)=>{const dd=Math.hypot(i-o.y,j-o.x);if(dd<bd){bd=dd;b=q;}});
  trueL[i*n+j]=(cellT[i*n+j]>.5)?b+1:0;}
 /* score: for each true cell, the overlap with the piece that claims most of it */
 const sc=idx(obj.length).map(q=>{const a=new Uint8Array(n*n);for(let i=0;i<n*n;i++)a[i]=trueL[i]===q+1?1:0;
  const counts=new Map();for(let i=0;i<n*n;i++)if(a[i]&&W[i])counts.set(W[i],(counts.get(W[i])||0)+1);
  let bl=0,bc=0;for(const [kk,v] of counts)if(v>bc){bc=v;bl=kk;}
  if(!bl)return 0;const b=new Uint8Array(n*n);for(let i=0;i<n*n;i++)b[i]=W[i]===bl?1:0;return iou(a,b);});
 const noSeed=(()=>{const d=edt(cellMask,n),pk=localMax(blur(d,n,1),n,4,2),sd2=new Int32Array(n*n);pk.forEach((q,i)=>{sd2[q[0]*n+q[1]]=i+1;});
  return watershed(apply(blur(d,n,1),v=>-v),n,sd2,cellMask);})();
 const piecesNoSeed=new Set(Array.from(noSeed).filter(v=>v)).size;
 return {metrics:[['Cells drawn',obj.length],['Nuclei found',nk],['Pieces after the seeded watershed',new Set(Array.from(W).filter(v=>v)).size],
  ['Mean overlap with the true cells',mean(sc)],['Worst cell',low(sc)],['Cells with an overlap above 0.7',sc.filter(v=>v>.7).length],
  ['Pieces without seeds, from the distance map alone',piecesNoSeed],
  ['Share of the field inside the cell mask (%)',100*sum(Array.from(cellMask))/(n*n)]],
 note:'Seeding from a second channel is the most reliable way to split touching cells, because the number of objects is decided by biology rather than by the shape of a mask. The nuclear mask should be eroded a little so that each seed sits well inside its cell, and the landscape should be a smoothed copy of the cell channel, or its gradient, so that the cuts follow the membranes. Cells whose nucleus is outside the field, or that are out of focus, still fail, and are usually removed by discarding pieces that touch the border.',
 plots:[plot('Overlap of each cell','Cell','Intersection over union',[['Overlap',idx(obj.length).map(i=>i+1),sc,'stick'],['0.7',[1,obj.length],[.7,.7],'dash']],{ymin:0,ymax:1})],
 maps:[show('Nuclear channel',nucIm,n,.065,{}),show('Cell channel',cellIm,n,.065,{}),show('Cells after the seeded watershed',colourLabels(W,n,nk),n,.065,{})]};});

E('pixel-classification','Learning from painted examples','','A few painted pixels of object and background train a model on simple filter answers. It then labels every pixel of the picture.',
 'tr#:Painted pixels of each kind:60:10:400;sc#:Filter scales:3:1:5;T#:Trees in the forest:25:1:80;ph#:Photons:120:10:1000;tex:Texture in the background (%):40:0:120;n#:Picture size:96:64:128;S#:Random seed:1:1:999',p=>{
 const r=rng(p.S),n=1<<Math.round(Math.log2(p.n)),s=scene('Cells with nuclei',n,{m:6},rng(p.S)),psf=gaussPSF(n,1.3),
  clean=apply(convF(s.t,psf),v=>Math.max(0,v)),mx=peak(clean)||1,want=truthMask(s.t,.35);
 /* the background carries a texture, so brightness alone cannot separate the two */
 const tex=img(n);for(let i=0;i<n;i++)for(let j=0;j<n;j++)tex[i*n+j]=p.tex/100*.5*(1+Math.sin(i/3.1)*Math.cos(j/2.7));
 const im=camera(apply(clean,(v,i)=>v/mx*p.ph*(1)+tex[i]*p.ph*.5+15),r,{g:1,read:2,off:100});
 const sigs=idx(p.sc).map(i=>1*2**i),feats=[apply(im,v=>v-100)];
 for(const q of sigs){feats.push(blur(apply(im,v=>v-100),n,q));feats.push(sobel(blur(im,n,q),n).g);feats.push(log(apply(im,v=>v-100),n,q));}
 const F=feats.length,vec=i=>feats.map(f=>f[i]/Math.max(1,p.ph));
 const X=[],y=[],r2=rng(p.S+3);
 for(const cls of [0,1]){let got=0,guard=0;while(got<p.tr&&guard++<20000){const i=Math.floor(r2()*n*n);if((want[i]?1:0)!==cls)continue;X.push(vec(i));y.push(cls);got++;}}
 const forest=idx(p.T).map(()=>{const rows=idx(X.length).map(()=>Math.floor(r2()*X.length));return tree(X,y,{rows,features:Math.max(1,Math.round(Math.sqrt(F))),r:r2});});
 const prob=img(n);for(let i=0;i<n*n;i++){const x=vec(i);let v=0;for(const t of forest)v+=drop(t,x).v;prob[i]=v/forest.length;}
 const got=thresh(prob,.5),plain=thresh(im,otsu(im));
 const sweep=[1,2,3,4,5].map(q=>{const sg=idx(q).map(i=>2**i),ff=[apply(im,v=>v-100)];
  for(const z of sg){ff.push(blur(apply(im,v=>v-100),n,z));ff.push(sobel(blur(im,n,z),n).g);ff.push(log(apply(im,v=>v-100),n,z));}
  const vv=i=>ff.map(f=>f[i]/Math.max(1,p.ph)),XX=[],yy=[];const r3=rng(p.S+3);
  for(const cls of [0,1]){let g2=0,gd=0;while(g2<p.tr&&gd++<20000){const i=Math.floor(r3()*n*n);if((want[i]?1:0)!==cls)continue;XX.push(vv(i));yy.push(cls);g2++;}}
  const fo=idx(Math.min(p.T,15)).map(()=>{const rows=idx(XX.length).map(()=>Math.floor(r3()*XX.length));return tree(XX,yy,{rows,features:Math.max(1,Math.round(Math.sqrt(ff.length))),r:r3});});
  const pr2=new Uint8Array(n*n);for(let i=0;i<n*n;i++){const x=vv(i);let v=0;for(const t of fo)v+=drop(t,x).v;pr2[i]=v/fo.length>.5?1:0;}
  return scoreOf(pr2,want).iou;});
 return {metrics:[['Pixels painted',X.length],['Filters used',F],['Overlap of the learned mask',scoreOf(got,want).iou],
  ['Overlap of a plain threshold',scoreOf(plain,want).iou],['Dice of the learned mask',dice(got,want)],
  ['Share of pixels labelled object (%)',100*sum(Array.from(got))/(n*n)],['True share (%)',100*sum(Array.from(want))/(n*n)],
  ['Best number of scales here',[1,2,3,4,5][sweep.reduce((a,v,i)=>sweep[i]>sweep[a]?i:a,0)]]],
 note:'This is what interactive tools such as ilastik and the Weka plugin do: a handful of filter answers at several scales become the features of each pixel, and a random forest learns the boundary between the classes from a few hundred painted examples. It beats a threshold whenever texture, edges or scale matter rather than brightness alone. The warnings are the usual ones for any model: the painted pixels must cover every appearance in the data, and the same trained model must be applied to every condition being compared.',
 plots:[plot('Overlap against the number of scales','Scales used','Intersection over union',[['Learned',[1,2,3,4,5],sweep],['Plain threshold',[1,5],[scoreOf(plain,want).iou,scoreOf(plain,want).iou],'dash']],{}),
  plot('How sure the model is','Chance of being object','Pixels',(()=>{const h=hist(prob,25,0,1);return [['Pixels',h.edges,Array.from(h.h).map(v=>Math.log10(1+v)),'bar']];})(),{})],
 maps:[show('The picture',im,n,.065,{}),show('Chance of being object',prob,n,.065,{min:0,max:1}),show('True objects',Float64Array.from(want),n,.065,{})]};});

E('active-contour','A contour that settles on the edge','','A closed curve is pulled towards the edges of the picture and held back by its own stiffness. It finds a smooth boundary even where the edge fades.',
 'K#:Points on the contour:60:16:160;alpha:Stiffness:0.4:0:1;beta:Pull of the picture:1:0.1:5;steps#:Steps:150:10:600;gap:Gap in the edge (°):130:0:180;ph#:Photons:150:10:1000;n#:Picture size:96:64:128;S#:Random seed:1:1:999',p=>{
 const r=rng(p.S),n=1<<Math.round(Math.log2(p.n)),c=(n-1)/2,R=n/3.2,t=img(n);
 /* one object with a bite taken out of its edge, so the pull must be bridged by stiffness */
 for(let i=0;i<n;i++)for(let j=0;j<n;j++){const dd=Math.hypot(i-c,j-c),a=Math.atan2(i-c,j-c)*180/PI;
  const inGap=Math.abs(a)<p.gap/2;t[i*n+j]=dd<=R?(inGap?.45:1):0;}
 const psf=gaussPSF(n,1.4),clean=apply(convF(t,psf),v=>Math.max(0,v)),mx=peak(clean)||1,
  im=camera(apply(clean,v=>v/mx*p.ph+15),r,{g:1,read:2,off:100});
 /* the contour is pulled by the picture itself: outwards where it stands inside the object,
    inwards where it stands in the background, with a level half way between the two */
 const sm=blur(im,n,1.5),insideLvl=mean(Array.from(sm).filter((v,i)=>t[i]>.8)),outLvl=mean(Array.from(sm).filter((v,i)=>t[i]<.05)),
  lvl=.5*(insideLvl+outLvl),scaleI=Math.max(1,insideLvl-outLvl);
 let ys=idx(p.K).map(i=>c+R*1.45*Math.sin(2*PI*i/p.K)),xs=idx(p.K).map(i=>c+R*1.45*Math.cos(2*PI*i/p.K));
 for(let s2=0;s2<p.steps;s2++){const ny=ys.slice(),nx=xs.slice(),my=mean(ys),mxx=mean(xs);
  for(let i=0;i<p.K;i++){const a=(i+p.K-1)%p.K,b=(i+1)%p.K;
   /* stiffness pulls each point towards the average of its neighbours */
   const sy=p.alpha*(.5*(ys[a]+ys[b])-ys[i]),sx=p.alpha*(.5*(xs[a]+xs[b])-xs[i]);
   const yy=Math.round(ys[i]),xx=Math.round(xs[i]),f=clamp((at(sm,n,yy,xx)-lvl)/scaleI,-1,1);
   /* the normal, taken as the direction away from the centre of the contour */
   const dy=ys[i]-my,dx=xs[i]-mxx,dl=Math.hypot(dy,dx)||1;
   ny[i]=clamp(ys[i]+sy+p.beta*.6*f*dy/dl,1,n-2);nx[i]=clamp(xs[i]+sx+p.beta*.6*f*dx/dl,1,n-2);}
  ys=ny;xs=nx;}
 /* the mask enclosed by the contour, by the crossing rule */
 const mask=new Uint8Array(n*n);for(let i=0;i<n;i++)for(let j=0;j<n;j++){let inside=false;
  for(let q=0,w=p.K-1;q<p.K;w=q++)if((ys[q]>i)!==(ys[w]>i)&&j<(xs[w]-xs[q])*(i-ys[q])/(ys[w]-ys[q])+xs[q])inside=!inside;
  mask[i*n+j]=inside?1:0;}
 const want=truthMask(t,.5),thMask=fillHoles(thresh(im,otsu(im)),n);
 const rr=idx(p.K).map(i=>Math.hypot(ys[i]-c,xs[i]-c));
 return {metrics:[['Points on the contour',p.K],['Overlap of the contour',scoreOf(mask,want).iou],['of a plain threshold',scoreOf(thMask,want).iou],
  ['Mean radius found (pixels)',mean(rr)],['True radius',R],['Error of the radius (pixels)',mean(rr)-R],
  ['Roughness of the contour (pixels, RMS)',sd(rr)],['Size of the gap in the edge (°)',p.gap]],
 note:'An active contour balances two energies: an internal one that resists stretching and bending, and an external one that falls where the picture has a strong gradient. Written as a gradient descent, each point moves a little towards the edge and a little towards the average of its neighbours. The stiffness lets a contour bridge a gap where the membrane is missing, which a threshold cannot do, but too much of it rounds off real detail and pulls the curve inwards. Level set methods do the same job without keeping track of points, which lets the boundary split and merge.',
 plots:[plot('Radius around the contour','Point','Distance from the centre (pixels)',[['Contour',idx(p.K),rr],['True radius',[0,p.K-1],[R,R],'dash']],{}),
  plot('The contour on the picture','x (pixels)','y (pixels)',[['Contour',xs.concat([xs[0]]),ys.concat([ys[0]])],['True circle',idx(81).map(i=>c+R*Math.cos(2*PI*i/80)),idx(81).map(i=>c+R*Math.sin(2*PI*i/80)),'dash']],{})],
 maps:[show('The picture',im,n,.065,{}),show('Mask from the contour',Float64Array.from(mask),n,.065,{}),show('Mask from a threshold',Float64Array.from(thMask),n,.065,{})]};});

E('flow-based-instances','Instances from flow fields','','Instead of a mask, the model predicts at every pixel the direction of its own cell centre. Following those arrows gathers each cell separately, however crowded or elongated they are.',
 'm#:Cells:14:4:30;asp:How elongated the cells are:2.5:1:5;touch:How close the cells sit (1 is touching):0.95:0.55:1.3;noise:Error of the predicted direction (°):15:0:60;steps#:Steps to follow:40:5:100;ph#:Photons:150:20:1000;n#:Picture size:96:64:128;S#:Random seed:1:1:999',p=>{
 const r=rng(p.S),n=1<<Math.round(Math.log2(p.n)),rad=n/13,aa=rad*Math.sqrt(p.asp),bb=rad/Math.sqrt(p.asp),obj=[];
 /* how deep a pixel sits inside a cell, in units of its own radius */
 const inside=(o,i,j)=>{const c2=Math.cos(o.a),s2=Math.sin(o.a),u=((j-o.x)*c2+(i-o.y)*s2)/aa,v=(-(j-o.x)*s2+(i-o.y)*c2)/bb;return Math.hypot(u,v);};
 let tries=0;while(obj.length<p.m&&tries++<2000){const cy=bb+r()*(n-2*bb),cx=bb+r()*(n-2*bb),an=PI*r(),cand={y:cy,x:cx,a:an};
  if(obj.some(o=>inside(o,cy,cx)<2*p.touch||inside(cand,o.y,o.x)<2*p.touch))continue;obj.push(cand);}
 const own=new Int32Array(n*n),t=img(n);
 for(let i=0;i<n;i++)for(let j=0;j<n;j++){let b2=0,bd=1e9;obj.forEach((o,q)=>{const d=inside(o,i,j);if(d<bd){bd=d;b2=q+1;}});
  if(bd<=1){own[i*n+j]=b2;t[i*n+j]=1;}}
 const mask=Uint8Array.from(own,v=>v?1:0),psf=gaussPSF(n,1.3),clean=apply(convF(t,psf),v=>Math.max(0,v)),mx=peak(clean)||1,
  im=camera(apply(clean,v=>v/mx*p.ph+15),r,{g:1,read:2,off:100});
 /* the flow points at the centre of the cell that owns the pixel, with an angular error */
 const fieldOf=(deg,seed)=>{const r2=rng(seed),fy=img(n),fx=img(n);
  for(let i=0;i<n;i++)for(let j=0;j<n;j++){const q=own[i*n+j];if(!q)continue;const o=obj[q-1];
   const a2=Math.atan2(o.y-i,o.x-j)+deg*PI/180*r2.normal();fy[i*n+j]=Math.sin(a2);fx[i*n+j]=Math.cos(a2);}
  return {fy,fx};};
 const follow=({fy,fx})=>{const eY=new Float64Array(n*n),eX=new Float64Array(n*n);
  for(let i=0;i<n;i++)for(let j=0;j<n;j++){if(!mask[i*n+j])continue;let y=i,x=j;
   for(let q=0;q<p.steps;q++){const yy=Math.round(y),xx=Math.round(x);if(yy<0||xx<0||yy>=n||xx>=n||!mask[yy*n+xx])break;
    y+=.8*fy[yy*n+xx];x+=.8*fx[yy*n+xx];}
   eY[i*n+j]=y;eX[i*n+j]=x;}
  return {eY,eX};};
 /* paths that land in the same place belong to the same cell */
 const group=({eY,eX})=>{const hitMap=new Uint8Array(n*n);
  for(let i=0;i<n*n;i++){if(!mask[i])continue;const y=clamp(Math.round(eY[i]),0,n-1),x=clamp(Math.round(eX[i]),0,n-1);hitMap[y*n+x]=1;}
  const clump=label(dilate(hitMap,n,1),n),out=new Int32Array(n*n);
  for(let i=0;i<n*n;i++){if(!mask[i])continue;const y=clamp(Math.round(eY[i]),0,n-1),x=clamp(Math.round(eX[i]),0,n-1);out[i]=clump.L[y*n+x];}
  const sz=new Map();for(let i=0;i<n*n;i++)if(out[i])sz.set(out[i],(sz.get(out[i])||0)+1);
  const keep=new Set(Array.from(sz.entries()).filter(q=>q[1]>=PI*aa*bb*.25).map(q=>q[0]));
  for(let i=0;i<n*n;i++)if(out[i]&&!keep.has(out[i]))out[i]=0;
  return {L:out,k:keep.size};};
 /* a cell counts as recovered when the piece covering its centre really is that cell:
    it must overlap the true cell by more than half, so a cell cut in two also fails */
 const matchOf=(L2,ow,ob)=>{let good=0;ob.forEach((o,q)=>{const z=L2[Math.round(o.y)*n+Math.round(o.x)];if(!z)return;
   let i2=0,u=0;for(let i=0;i<n*n;i++){const a=ow[i]===q+1,b=L2[i]===z;if(a&&b)i2++;if(a||b)u++;}
   if(u&&i2/u>.5)good++;});return good;};
 const score=L2=>matchOf(L2,own,obj);
 const gq=group(follow(fieldOf(p.noise,p.S+41))),L=gq.L,pieces=gq.k,correct=score(L);
 const blobs=label(mask,n).k;
 /* the same mask split by a watershed on the distance map, for comparison */
 const ws=(()=>{const d=edt(mask,n),ds=blur(d,n,1),pk=localMax(ds,n,4,2),sd2=new Int32Array(n*n);
  pk.forEach((q,i)=>{sd2[q[0]*n+q[1]]=i+1;});const W=watershed(apply(ds,v=>-v),n,sd2,mask);
  return {pieces:pk.length,correct:score(W),W};})();
 return {metrics:[['Cells drawn',obj.length],['How elongated they are',p.asp],['Blobs in the mask',blobs],
  ['Cells found by following the arrows',pieces],['Separated correctly',correct],['Share recovered (%)',100*correct/obj.length],
  ['Pieces from a watershed instead',ws.pieces],['correctly separated by the watershed',ws.correct],
  ['Share recovered by the watershed (%)',100*ws.correct/obj.length],['Error put into the directions (°)',p.noise]],
 note:'Predicting a vector field rather than a mask is what Cellpose does, and it is the reason the method deals with crowded and elongated cells. Every pixel is carried towards the centre of its own cell, and the paths that arrive at the same place form the instance, so neighbours never merge even when they share a long border. A watershed on the distance map assumes round objects of similar size: with the usual setting of a few pixels between seeds, an elongated cell carries several maxima along its long axis and is cut into pieces. It can be tuned for one shape, but not for every shape in the same picture. The network learns the field from annotated examples; here the field is given directly, with an adjustable error, to show how good those predictions must be before the grouping fails.',
 plots:[plot('Share recovered against the error of the directions','Error of the directions (°)','Share of cells recovered (%)',(()=>{const as=[0,5,10,20,30,45,60];
   return [['Following the arrows',as,as.map(q=>100*score(group(follow(fieldOf(q,p.S+41))).L)/obj.length)],
    ['Watershed on the distance map',[0,60],[100*ws.correct/obj.length,100*ws.correct/obj.length],'dash']];})(),{ymin:0}),
  plot('Pieces found against how elongated the cells are','How elongated the cells are','Pieces found',(()=>{const es=[1,1.5,2,2.5,3,4],A=[],B=[],C=[];
   for(const q of es){const a2=rad*Math.sqrt(q),b2=rad/Math.sqrt(q),ob=[];const r2=rng(p.S);
    const ins=(o,i,j)=>{const c2=Math.cos(o.a),s2=Math.sin(o.a),u=((j-o.x)*c2+(i-o.y)*s2)/a2,v=(-(j-o.x)*s2+(i-o.y)*c2)/b2;return Math.hypot(u,v);};
    let tr=0;while(ob.length<p.m&&tr++<2000){const cy=b2+r2()*(n-2*b2),cx=b2+r2()*(n-2*b2),an=PI*r2(),cd={y:cy,x:cx,a:an};
     if(ob.some(o=>ins(o,cy,cx)<2*p.touch||ins(cd,o.y,o.x)<2*p.touch))continue;ob.push(cd);}
    const ow=new Int32Array(n*n);for(let i=0;i<n;i++)for(let j=0;j<n;j++){let bq=0,bd=1e9;ob.forEach((o,z)=>{const d=ins(o,i,j);if(d<bd){bd=d;bq=z+1;}});if(bd<=1)ow[i*n+j]=bq;}
    const mk=Uint8Array.from(ow,v=>v?1:0),r3=rng(p.S+41),Fy=img(n),Fx=img(n);
    for(let i=0;i<n;i++)for(let j=0;j<n;j++){const z=ow[i*n+j];if(!z)continue;const o=ob[z-1],an=Math.atan2(o.y-i,o.x-j)+p.noise*PI/180*r3.normal();Fy[i*n+j]=Math.sin(an);Fx[i*n+j]=Math.cos(an);}
    const eY=new Float64Array(n*n),eX=new Float64Array(n*n);
    for(let i=0;i<n;i++)for(let j=0;j<n;j++){if(!mk[i*n+j])continue;let y=i,x=j;
     for(let w=0;w<p.steps;w++){const yy=Math.round(y),xx=Math.round(x);if(yy<0||xx<0||yy>=n||xx>=n||!mk[yy*n+xx])break;y+=.8*Fy[yy*n+xx];x+=.8*Fx[yy*n+xx];}
     eY[i*n+j]=y;eX[i*n+j]=x;}
    const hm=new Uint8Array(n*n);for(let i=0;i<n*n;i++){if(!mk[i])continue;hm[clamp(Math.round(eY[i]),0,n-1)*n+clamp(Math.round(eX[i]),0,n-1)]=1;}
    const cl=label(dilate(hm,n,1),n),LL=new Int32Array(n*n);
    for(let i=0;i<n*n;i++){if(!mk[i])continue;LL[i]=cl.L[clamp(Math.round(eY[i]),0,n-1)*n+clamp(Math.round(eX[i]),0,n-1)];}
    const sc2=L2=>matchOf(L2,ow,ob);
    const d2=edt(mk,n),dd=blur(d2,n,1),pk2=localMax(dd,n,4,2),s4=new Int32Array(n*n);
    pk2.forEach((z,i)=>{s4[z[0]*n+z[1]]=i+1;});
    const szA=new Map();for(let i=0;i<n*n;i++)if(LL[i])szA.set(LL[i],(szA.get(LL[i])||0)+1);
    A.push(Array.from(szA.values()).filter(v=>v>=PI*a2*b2*.25).length);B.push(pk2.length);C.push(ob.length);}
   return [['Pieces from the arrows',es,A],['Pieces from the watershed',es,B],['True number of cells',es,C,'dash'],['This field',[p.asp,p.asp],[0,peak(B.concat(C))],'dash']];})(),{ymin:0})],
 maps:[show('The picture',im,n,.065,{}),show('Cells found by following the arrows',colourLabels(L,n,pieces),n,.065,{}),show('Split by a watershed instead',colourLabels(ws.W,n,ws.pieces),n,.065,{})]};});
E('validation-measures','Scoring a segmentation','','Overlap, counts and boundary distance say different things. A score can look excellent while every object has been merged with its neighbour.',
 'miss:Objects missed (%):10:0:60;extra:False objects (%):10:0:60;mergeP:Neighbours merged (%):20:0:80;shift:Boundary moved outwards (pixels):1:-3:4;m#:True objects:16:5:30;n#:Picture size:96:64:160;S#:Random seed:1:1:999',p=>{
 const r=rng(p.S),n=1<<Math.round(Math.log2(p.n)),s=scene('Round cells',n,{m:p.m,rad:n/15,touch:.9,flat:true},rng(p.S)),want=truthMask(s.t,.5,1);
 const {L:TL,k:tk}=label(want,n);
 /* build a prediction with the chosen faults */
 let pred=new Uint8Array(n*n);const kept=[];
 for(let g=1;g<=tk;g++){if(r()<p.miss/100)continue;kept.push(g);for(let i=0;i<n*n;i++)if(TL[i]===g)pred[i]=1;}
 if(p.shift>0)pred=dilate(pred,n,Math.round(p.shift));else if(p.shift<0)pred=erode(pred,n,Math.round(-p.shift));
 /* merging: join each chosen pair with a bridge of pixels */
 const pr=props(TL,tk,n,null);let merges=0;
 for(const o of pr){if(r()>=p.mergeP/100)continue;const near=pr.filter(q=>q.id!==o.id&&Math.hypot(q.y-o.y,q.x-o.x)<n/5);
  if(!near.length)continue;const q=near[0];merges++;
  const steps=Math.ceil(Math.hypot(q.y-o.y,q.x-o.x));
  for(let t=0;t<=steps;t++){const y=Math.round(o.y+(q.y-o.y)*t/steps),x=Math.round(o.x+(q.x-o.x)*t/steps);
   for(let u=-2;u<=2;u++)for(let v=-2;v<=2;v++){const yy=clamp(y+u,0,n-1),xx=clamp(x+v,0,n-1);pred[yy*n+xx]=1;}}}
 for(let g=0;g<Math.round(p.extra/100*tk);g++){const y=5+Math.floor(r()*(n-10)),x=5+Math.floor(r()*(n-10));
  for(let u=-3;u<=3;u++)for(let v=-3;v<=3;v++)if(u*u+v*v<=9)pred[(clamp(y+u,0,n-1))*n+clamp(x+v,0,n-1)]=1;}
 const {L:PL,k:pk}=label(pred,n);
 /* match objects: a true object counts as found if an object of the prediction overlaps it by more than half */
 let tp=0,fnm=0;const used=new Set();
 for(let g=1;g<=tk;g++){const cnt=new Map();let area=0;
  for(let i=0;i<n*n;i++)if(TL[i]===g){area++;if(PL[i])cnt.set(PL[i],(cnt.get(PL[i])||0)+1);}
  let bl=0,bc=0;for(const [kk,v] of cnt)if(v>bc){bc=v;bl=kk;}
  if(bl&&bc>area/2&&!used.has(bl)){tp++;used.add(bl);}else fnm++;}
 const fp=pk-used.size,prec=tp/Math.max(1,tp+fp),rec=tp/Math.max(1,tk),f1=2*prec*rec/Math.max(1e-9,prec+rec);
 /* boundary distance: how far the predicted edge sits from the true edge */
 const edgeOf=m=>{const o=new Uint8Array(n*n);for(let i=0;i<n;i++)for(let j=0;j<n;j++){if(!m[i*n+j])continue;
  for(const [u,v] of [[1,0],[-1,0],[0,1],[0,-1]]){const y=i+u,x=j+v;if(y<0||x<0||y>=n||x>=n||!m[y*n+x]){o[i*n+j]=1;break;}}}return o;};
 const dt=edt(apply(edgeOf(want),v=>1-v),n),pe=edgeOf(pred);let bs=0,bc2=0,worst=0;
 for(let i=0;i<n*n;i++)if(pe[i]){bs+=dt[i];bc2++;worst=Math.max(worst,dt[i]);}
 return {metrics:[['True objects',tk],['Objects in the prediction',pk],['Matched',tp],['Missed',fnm],['False',fp],
  ['Pixel overlap (intersection over union)',iou(pred,want)],['Pixel Dice',dice(pred,want)],
  ['Object precision',prec],['Object recall',rec],['Object F score',f1],
  ['Mean distance of the predicted boundary (pixels)',bc2?bs/bc2:NaN],['Worst distance',worst],['Neighbours merged',merges]],
 note:'Pixel measures such as intersection over union and Dice are dominated by the large interiors of the objects and barely notice that two cells have been joined; object measures count each object once, so a merge costs two. A segmentation meant for counting should be scored by matched objects, one meant for area or brightness by pixel overlap, and one meant for shape or for contact between cells by the distance between boundaries. Reporting all three is cheap and tells the reader which errors the work can tolerate.',
 plots:[plot('Scores as neighbours are merged','Neighbours merged (%)','Score',(()=>{const ms=[0,10,20,40,60,80];
   return [['Pixel overlap',ms,ms.map(q=>{let m2=new Uint8Array(n*n);const r2=rng(p.S);
     for(let g=1;g<=tk;g++){if(r2()<p.miss/100)continue;for(let i=0;i<n*n;i++)if(TL[i]===g)m2[i]=1;}
     for(const o of pr){if(r2()>=q/100)continue;const near=pr.filter(z=>z.id!==o.id&&Math.hypot(z.y-o.y,z.x-o.x)<n/5);if(!near.length)continue;const z=near[0];
      const st=Math.ceil(Math.hypot(z.y-o.y,z.x-o.x));for(let t=0;t<=st;t++){const y=Math.round(o.y+(z.y-o.y)*t/st),x=Math.round(o.x+(z.x-o.x)*t/st);
       for(let u=-2;u<=2;u++)for(let v=-2;v<=2;v++)m2[clamp(y+u,0,n-1)*n+clamp(x+v,0,n-1)]=1;}}
     return iou(m2,want);})],
    ['Object F score',ms,ms.map(q=>{let m2=new Uint8Array(n*n);const r2=rng(p.S);
     for(let g=1;g<=tk;g++){if(r2()<p.miss/100)continue;for(let i=0;i<n*n;i++)if(TL[i]===g)m2[i]=1;}
     for(const o of pr){if(r2()>=q/100)continue;const near=pr.filter(z=>z.id!==o.id&&Math.hypot(z.y-o.y,z.x-o.x)<n/5);if(!near.length)continue;const z=near[0];
      const st=Math.ceil(Math.hypot(z.y-o.y,z.x-o.x));for(let t=0;t<=st;t++){const y=Math.round(o.y+(z.y-o.y)*t/st),x=Math.round(o.x+(z.x-o.x)*t/st);
       for(let u=-2;u<=2;u++)for(let v=-2;v<=2;v++)m2[clamp(y+u,0,n-1)*n+clamp(x+v,0,n-1)]=1;}}
     const {L:P2,k:k2}=label(m2,n);let t2=0;const us=new Set();
     for(let g=1;g<=tk;g++){const cnt=new Map();let ar=0;for(let i=0;i<n*n;i++)if(TL[i]===g){ar++;if(P2[i])cnt.set(P2[i],(cnt.get(P2[i])||0)+1);}
      let bl=0,bc=0;for(const [kk,v] of cnt)if(v>bc){bc=v;bl=kk;}if(bl&&bc>ar/2&&!us.has(bl)){t2++;us.add(bl);}}
     const pr2=t2/Math.max(1,k2),re2=t2/Math.max(1,tk);return 2*pr2*re2/Math.max(1e-9,pr2+re2);})]];})(),{ymin:0,ymax:1})],
 maps:[show('True objects',Float64Array.from(want),n,.065,{}),show('The prediction',Float64Array.from(pred),n,.065,{}),show('Distance from the true boundary',apply(dt,(v,i)=>pe[i]?v:0),n,.065,{})]};});

E('errors-reach-the-answer','From a mask to a biological number','','The final number of an experiment is a mean over objects. Every choice in the segmentation moves that number, often more than the effect being looked for.',
 'th:Threshold (% of the object brightness):50:20:80;dil#:Mask grown or shrunk (pixels):0:-3:3;minA#:Smallest object kept (pixels):20:1:400;border:Drop objects at the border=Yes|No;effect:True difference between the two groups (%):20:0:100;ph#:Photons:200:20:1500;n#:Picture size:128:64:160;S#:Random seed:1:1:999',p=>{
 const r=rng(p.S),n=1<<Math.round(Math.log2(p.n));
 const make=(fac,seed)=>{const s=scene('Round cells',n,{m:18,rad:n/18,touch:1.05,flat:true},rng(seed)),psf=gaussPSF(n,1.4),
   clean=apply(convF(s.t,psf),v=>Math.max(0,v)),mx=peak(clean)||1,
   im=camera(apply(clean,v=>v/mx*p.ph*fac+15),r,{g:1,read:2,off:100});
  return {im,clean,mx,s,fac};};
 const A=make(1,p.S),B=make(1+p.effect/100,p.S);
 const measure=q=>{const lvl=100+15+p.th/100*p.ph*q.fac;let m=thresh(q.im,lvl);
  if(p.dil>0)m=dilate(m,n,p.dil);else if(p.dil<0)m=erode(m,n,-p.dil);
  const {L,k}=label(m,n);let pr=props(L,k,n,q.im).filter(o=>o.area>=p.minA);
  if(p.border==='Yes')pr=pr.filter(o=>!o.edge);
  /* with a mask eaten away or a size filter set too high a group can be left with nothing to measure */
  return {n:pr.length,mean:pr.length?mean(pr.map(o=>o.mean-100)):NaN,area:pr.length?mean(pr.map(o=>o.area)):NaN,
   total:pr.length?mean(pr.map(o=>o.sum-100*o.area)):NaN};};
 const mA=measure(A),mB=measure(B);
 const truth=q=>{const {L,k}=label(truthMask(q.s.t,.5,1),n),pr=props(L,k,n,apply(q.clean,v=>v/q.mx*p.ph*q.fac));return mean(pr.map(o=>o.mean));};
 const tA=truth(A),tB=truth(B);
 const ratio=mB.mean/mA.mean,trueRatio=tB/tA;
 const sweep=[20,30,40,50,60,70,80].map(q=>{const old=p.th;p.th=q;const a=measure(A),b=measure(B);p.th=old;return [b.mean/a.mean,a.n,a.area];});
 const swOK=sweep.map(q=>q[0]-1).filter(Number.isFinite);
 return {metrics:[['Objects measured, group A',mA.n],['group B',mB.n],['True number in each',18],
  ['Mean brightness, group A',Number.isFinite(mA.mean)?mA.mean:'no objects kept'],['group B',Number.isFinite(mB.mean)?mB.mean:'no objects kept'],
  ['Measured difference (%)',Number.isFinite(ratio)?100*(ratio-1):'nothing left to measure'],['True difference (%)',100*(trueRatio-1)],
  ['Error of the difference (% of itself)',Number.isFinite(ratio)&&Math.abs(trueRatio-1)>1e-6?100*((ratio-1)/(trueRatio-1)-1):'there is no true difference to be wrong about'],
  ['Mean area, group A (pixels)',Number.isFinite(mA.area)?mA.area:'no objects kept'],['True area',PI*(n/18)**2],
  ['Spread of the measured difference over thresholds (%)',swOK.length>1?100*sd(swOK):'not enough thresholds leave objects']],
 note:'A mean brightness per object depends on which pixels the mask includes: a tight mask keeps only the bright centre and raises the mean, a generous one takes in background and lowers it. Counting depends on the smallest size kept and on whether border objects are dropped. None of this matters if the same pipeline is applied to every condition and the effect is larger than the spread caused by the choices, which is exactly what the sweep here measures. The honest practice is to fix the pipeline before looking at the result, and to show that the conclusion survives a reasonable change of its parameters.',
 plots:[plot('Measured difference against the threshold','Threshold (% of the object brightness)','Measured difference (%)',(()=>{const xs=[20,30,40,50,60,70,80].filter((q,i)=>Number.isFinite(sweep[i][0])),ys=sweep.map(q=>100*(q[0]-1)).filter(Number.isFinite);return [...(xs.length?[['Measured',xs,ys]]:[]),['Truth',[20,80],[100*(trueRatio-1),100*(trueRatio-1)],'dash']];})(),{}),
  plot('Objects kept and their area against the threshold','Threshold (%)','Value',(()=>{const xs=[20,30,40,50,60,70,80],ar=xs.filter((q,i)=>Number.isFinite(sweep[i][2]));return [['Objects counted',xs,sweep.map(q=>q[1])],...(ar.length?[['Mean area (pixels)',ar,sweep.map(q=>q[2]).filter(Number.isFinite)]]:[])];})(),{})],
 maps:[show('Group A',A.im,n,.065,{}),show('Group B',B.im,n,.065,{})]};});
})();
