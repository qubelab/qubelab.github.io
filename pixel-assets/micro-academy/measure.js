/* Image Processing for Microscopy Academy — measuring what is in the picture. */
(()=>{'use strict';const {family,plot,map,lin,rng}=QSeq,{idx,sum}=QSeq.ma,
 {mean,vari,sd,peak,low,img,at,cp,apply,norm,rms,corr,camera,gaussPSF,airy,fwhmOf,convF,blur,medianF,sobel,hist,otsu,thresh,label,edt,watershed,localMax,centroid,props,iou,dice,scene,dilate,erode,open,close,fillHoles,show,showPix,line,clamp}=QSeq.mi,{median,quant,ppf,cdf,lstsq}=QSeq.ml,PI=Math.PI;
const E=QSeq.ma.tidy(family('micro-measure',{title:'Measuring What You See',tag:'MEASURE',
 blurb:'Numbers taken from pictures: counting, size and shape, units and calibration, brightness against background, saturation, ratios between channels, colocalisation and its traps, widths from line profiles, counting fairly in a section, and what counts as a repeat.',
 model:'Objects of known size, brightness and arrangement are drawn, imaged and measured, so every measured number can be set against the true one.'}));
const fitLine=(x,y)=>{const mx=mean(x),my=mean(y);let sxy=0,sxx=0;for(let i=0;i<x.length;i++){sxy+=(x[i]-mx)*(y[i]-my);sxx+=(x[i]-mx)**2;}
 const b=sxy/(sxx||1);return {b,a:my-b*mx};};

E('counting-objects','Counting','','The count depends on the smallest object kept, on whether objects at the border are included, and on whether touching objects were separated.',
 'm#:True number of objects:40:5:120;minA#:Smallest object kept (pixels):15:1:200;border:Objects at the border=Count them|Drop them|Count the halves as halves;touch:How close they sit (1 is touching):1:0.6:1.6;rad:Radius (pixels):5:2:12;ph#:Photons:200:20:1500;n#:Picture size:128:96:192;S#:Random seed:1:1:999',p=>{
 const r=rng(p.S),n=1<<Math.round(Math.log2(p.n)),s=scene('Round cells',n,{m:p.m,rad:p.rad,touch:p.touch,flat:true},rng(p.S)),
  psf=gaussPSF(n,1.3),clean=apply(convF(s.t,psf),v=>Math.max(0,v)),mx=peak(clean)||1,
  im=camera(apply(clean,v=>v/mx*p.ph+15),r,{g:1,read:2,off:100});
 const mask=open(thresh(im,otsu(im)),n,1),{L,k}=label(mask,n),pr=props(L,k,n,im);
 const kept=pr.filter(o=>o.area>=p.minA),edgeOnes=kept.filter(o=>o.edge);
 const count=p.border==='Count them'?kept.length:p.border==='Drop them'?kept.length-edgeOnes.length:kept.length-edgeOnes.length/2;
 /* splitting touching objects first, for comparison */
 const d=edt(mask,n),pk=localMax(blur(d,n,1),n,Math.max(2,Math.round(p.rad*.7)),p.rad*.4),
  seeds=new Int32Array(n*n);pk.forEach((q,i)=>{seeds[q[0]*n+q[1]]=i+1;});
 const W=watershed(apply(blur(d,n,1),v=>-v),n,seeds,mask),wProps=props(W,pk.length,n,im).filter(o=>o.area>=p.minA),
  wCount=p.border==='Count them'?wProps.length:p.border==='Drop them'?wProps.filter(o=>!o.edge).length:wProps.length-wProps.filter(o=>o.edge).length/2;
 const drawn=s.obj.length,inside=s.obj.filter(o=>o.y>p.rad&&o.x>p.rad&&o.y<n-p.rad&&o.x<n-p.rad).length;
 const sweep=[1,5,15,40,100,200].map(q=>pr.filter(o=>o.area>=q).length);
 return {metrics:[['Objects drawn',drawn],['Blobs found',k],['Kept after the size filter',kept.length],['At the border',edgeOnes.length],
  ['Count reported',count],['Count after splitting the blobs',wCount],
  ['Error of the count (%)',100*(count/drawn-1)],['Error after splitting (%)',100*(wCount/drawn-1)],
  ['Area of a true object (pixels)',PI*p.rad*p.rad],['Objects per 1000 pixels',1000*count/(n*n)]],
 note:'Three rules settle a count and all three must be stated: the smallest object kept, which removes debris but also real small objects; the treatment of objects cut by the border, where counting every one over-counts and dropping every one under-counts, so half of them is the simple fix; and whether touching objects were separated, which for a dense field is the largest effect of all. A density per unit area is safer to compare between experiments than a bare count, since fields of view differ.',
 plots:[plot('Count against the size filter','Smallest object kept (pixels)','Objects counted',[['Counted',[1,5,15,40,100,200],sweep],['Truth',[1,200],[drawn,drawn],'dash']],{}),
  plot('Sizes of the objects found','Area (pixels)','Objects',(()=>{const h=hist(pr.map(o=>o.area),20);return [['Objects',h.edges,Array.from(h.h),'bar'],['Size filter',[p.minA,p.minA],[0,peak(h.h)],'dash']];})(),{})],
 maps:[show('The picture',im,n,.065,{}),show('Objects kept',(()=>{const o=img(n);const keep=new Set(kept.map(q=>q.id));for(let i=0;i<n*n;i++)o[i]=keep.has(L[i])?1:0;return o;})(),n,.065,{})]};});

E('size-distributions','Sizes and their distribution','','A measured size distribution is the true one blurred by the microscope, cut off at the resolution limit and biased by every filter applied.',
 'mu:Middle of the true diameters (µm):0.8:0.2:4;sig:Spread of the logarithm:0.4:0.05:1.2;m#:Objects:120:20:400;px:Pixel in the sample (nm):65:20:200;na:Numerical aperture:1.4:0.5:1.49;minA#:Smallest object kept (pixels):10:1:200;ph#:Photons:400:20:3000;n#:Picture size:128:96:192;S#:Random seed:1:1:999',p=>{
 const r=rng(p.S),n=1<<Math.round(Math.log2(p.n)),px=p.px/1000,lam=.52,psf=airy(n,{na:p.na,lam,px}),fw=fwhmOf(psf,n)*px;
 const dTrue=[],t=img(n);let tries=0;
 while(dTrue.length<p.m&&tries++<4000){const d=p.mu*Math.exp(p.sig*r.normal()),rad=d/2/px;
  const cy=rad+2+r()*(n-2*rad-4),cx=rad+2+r()*(n-2*rad-4);
  if(dTrue.some((q,i)=>Math.hypot(q.y-cy,q.x-cx)<(q.rad+rad)*1.6))continue;
  dTrue.push({d,rad,y:cy,x:cx});
  for(let i=0;i<n;i++)for(let j=0;j<n;j++){const dd=Math.hypot(i-cy,j-cx);if(dd<rad+3)t[i*n+j]+=1/(1+Math.exp((dd-rad)/.5));}}
 const clean=apply(convF(t,psf),v=>Math.max(0,v)),mx=peak(clean)||1,
  im=camera(apply(clean,v=>v/mx*p.ph+15),r,{g:1,read:2,off:100});
 const mask=open(thresh(im,otsu(im)),n,1),{L,k}=label(mask,n),pr=props(L,k,n,im).filter(o=>o.area>=p.minA&&!o.edge);
 const dMeas=pr.map(o=>2*Math.sqrt(o.area/PI)*px),dT=dTrue.map(o=>o.d);
 const deconv=dMeas.map(d=>Math.sqrt(Math.max(0,d*d-fw*fw)));
 const below=dT.filter(d=>d<fw).length;
 return {metrics:[['Objects drawn',dTrue.length],['Objects measured',pr.length],
  ['Mean diameter, true (µm)',mean(dT)],['measured',mean(dMeas)],['after taking off the blur in quadrature',mean(deconv)],
  ['Median diameter, true (µm)',median(dT)],['measured',median(dMeas)],
  ['Spread of the logarithm, true',sd(dT.map(Math.log))],['measured',sd(dMeas.map(Math.log))],
  ['Width of the microscope spot (µm)',fw],['True objects below that width',below],
  ['Smallest diameter that can be measured (µm)',2*Math.sqrt(p.minA/PI)*px]],
 note:'Blur adds a fixed width to every object, roughly in quadrature, so small objects are the ones most affected: anything below the spot is measured as the spot and its true size is simply unknown. That alone turns a wide distribution into a narrow one with a floor. The size filter cuts the small tail further, and objects at the border are usually dropped, which removes large ones preferentially because they touch the border more often. A measured distribution should therefore always be shown with the resolution limit marked on it.',
 plots:[plot('Distribution of diameters','Diameter (µm)','Objects',(()=>{const lo=0,hi=Math.max(peak(dT),peak(dMeas))*1.05,
   a=hist(dT,18,lo,hi),b=hist(dMeas,18,lo,hi);
   return [['True',a.edges,Array.from(a.h)],['Measured',b.edges,Array.from(b.h)],['Spot width',[fw,fw],[0,peak(a.h)],'dash']];})(),{}),
  plot('Measured against true diameter','True diameter (µm)','Measured diameter (µm)',(()=>{
   /* each measured object is matched to the nearest drawn one */
   const xs=[],ys=[];pr.forEach(o=>{let b=null,bd=1e9;dTrue.forEach(q=>{const dd=Math.hypot(q.y-o.y,q.x-o.x);if(dd<bd){bd=dd;b=q;}});
    if(b&&bd<4+b.rad){xs.push(b.d);ys.push(2*Math.sqrt(o.area/PI)*px);}});
   return [['Objects',xs,ys,'dots'],['Equal',[0,peak(xs)],[0,peak(xs)],'dash'],['Blur added in quadrature',lin(0,peak(xs)||1,30),lin(0,peak(xs)||1,30).map(d=>Math.sqrt(d*d+fw*fw))]];})(),{})],
 maps:[show('The picture',im,n,px,{})]};});

E('shape-descriptors','Shape in numbers','','Circularity, elongation and solidity turn an outline into numbers. On small objects the pixel grid itself decides much of the answer.',
 'asp:True elongation:2:1:6;rad:Size (area radius, pixels):8:2:20;bumps#:Bumps on the outline:0:0:8;ph#:Photons:400:20:3000;n#:Picture size:96:64:128;S#:Random seed:1:1:999',p=>{
 const r=rng(p.S),n=1<<Math.round(Math.log2(p.n)),c=(n-1)/2,aa=p.rad*Math.sqrt(p.asp),bb=p.rad/Math.sqrt(p.asp),t=img(n);
 for(let i=0;i<n;i++)for(let j=0;j<n;j++){const u=(j-c)/aa,v=(i-c)/bb,th=Math.atan2(v,u),
  rr=Math.hypot(u,v)*(1+(p.bumps?.18*Math.cos(p.bumps*th):0));t[i*n+j]=rr<=1?1:0;}
 const psf=gaussPSF(n,1.2),clean=apply(convF(t,psf),v=>Math.max(0,v)),mx=peak(clean)||1,
  im=camera(apply(clean,v=>v/mx*p.ph+15),r,{g:1,read:2,off:100});
 const mask=fillHoles(thresh(im,100+15+p.ph*.5),n),{L,k}=label(mask,n),o=props(L,k,n,im).sort((x,y)=>y.area-x.area)[0];
 /* the convex hull of the outline, for solidity */
 const pts=[];for(let i=0;i<n;i++)for(let j=0;j<n;j++)if(mask[i*n+j]){let edge=false;
  for(const [u,v] of [[1,0],[-1,0],[0,1],[0,-1]]){const y=i+u,x=j+v;if(y<0||x<0||y>=n||x>=n||!mask[y*n+x]){edge=true;break;}}
  if(edge)pts.push([j,i]);}
 const hull=(()=>{const P=pts.slice().sort((a,b)=>a[0]-b[0]||a[1]-b[1]),cross=(o2,a,b)=>(a[0]-o2[0])*(b[1]-o2[1])-(a[1]-o2[1])*(b[0]-o2[0]);
  const lo=[];for(const q of P){while(lo.length>=2&&cross(lo[lo.length-2],lo[lo.length-1],q)<=0)lo.pop();lo.push(q);}
  const up=[];for(let i=P.length-1;i>=0;i--){const q=P[i];while(up.length>=2&&cross(up[up.length-2],up[up.length-1],q)<=0)up.pop();up.push(q);}
  return lo.slice(0,-1).concat(up.slice(0,-1));})();
 /* the hull is filled in the same way as the object, by counting the pixels inside it,
    so that a convex object gives exactly one */
 const hullArea=(()=>{let c=0;for(let i=0;i<n;i++)for(let j=0;j<n;j++){let inside=false;
   for(let q=0,w=hull.length-1;q<hull.length;w=q++){const [x1,y1]=hull[q],[x2,y2]=hull[w];
    if((y1>i)!==(y2>i)&&j<(x2-x1)*(i-y1)/(y2-y1)+x1)inside=!inside;}
   if(inside||mask[i*n+j])c++;}return c;})();
 /* the perimeter counted as unit steps along the pixel edges, and the same corrected by π/4,
    which is exact for a smooth boundary and the usual choice in image analysis */
 const crackOf=m=>{let c=0;for(let i=0;i<n;i++)for(let j=0;j<n;j++){if(!m[i*n+j])continue;
  for(const [u,v] of [[1,0],[-1,0],[0,1],[0,-1]]){const y=i+u,x=j+v;if(y<0||x<0||y>=n||x>=n||!m[y*n+x])c++;}}return c;};
 const crack=crackOf(mask),perim=PI/4*crack,circ=4*PI*o.area/(perim*perim||1);
 const trueArea=PI*aa*bb,truePer=PI*(3*(aa+bb)-Math.sqrt((3*aa+bb)*(aa+3*bb))),trueCirc=4*PI*trueArea/(truePer*truePer);
 const sweep=[2,3,4,6,8,12,16,20].map(q=>{const a2=q*Math.sqrt(p.asp),b2=q/Math.sqrt(p.asp),t2=img(n);
  for(let i=0;i<n;i++)for(let j=0;j<n;j++){const u=(j-c)/a2,v=(i-c)/b2;t2[i*n+j]=Math.hypot(u,v)<=1?1:0;}
  const m2=thresh(t2,.5),{L:L2,k:k2}=label(m2,n),o2=props(L2,k2,n,null).sort((x,y)=>y.area-x.area)[0];
  const pp=PI/4*crackOf(m2);return o2?[4*PI*o2.area/(pp*pp||1),o2.aspect]:[NaN,NaN];});
 return {metrics:[['Area measured (pixels)',o.area],['True area',trueArea],['Error of the area (%)',100*(o.area/trueArea-1)],
  ['Elongation measured',o.aspect],['True elongation',p.asp],
  ['Perimeter counted along pixel edges',crack],['Perimeter after the correction',perim],['True perimeter',truePer],
  ['Circularity measured',circ],['Circularity of the true shape',trueCirc],['Circularity from counting boundary pixels',o.circ],
  ['Solidity (area over its convex hull)',o.area/hullArea],
  ['Long axis measured (pixels)',o.major],['True long axis',2*aa],
  ['Angle measured (°)',o.angle]],
 note:'Circularity is four pi times the area over the squared perimeter, and it is the least reliable of the common descriptors because a perimeter measured on a pixel grid is always too long for a smooth curve and too short for a rough one. It falls quickly with size: the same ellipse gives a different number at eight pixels than at twenty. Elongation from the second moments and solidity against the convex hull are far steadier, and any shape comparison should be made between objects of similar size and pixel sampling.',
 plots:[plot('Shape numbers against size','Size (area radius, pixels)','Value',[['Circularity',[2,3,4,6,8,12,16,20],sweep.map(q=>q[0])],['Elongation',[2,3,4,6,8,12,16,20],sweep.map(q=>q[1])],['True elongation',[2,20],[p.asp,p.asp],'dash'],['Circularity of the true shape',[2,20],[trueCirc,trueCirc],'dash']],{}),
  plot('The outline and its convex hull','x (pixels)','y (pixels)',[['Convex hull',hull.map(q=>q[0]).concat([hull[0][0]]),hull.map(q=>q[1]).concat([hull[0][1]])],['Outline',pts.map(q=>q[0]),pts.map(q=>q[1]),'dots']],{})],
 maps:[show('The object',im,n,.065,{})]};});

E('calibration-and-units','From pixels to micrometres','','Every length, area and volume carries the calibration with it, and the error grows with the power: one per cent in length is three per cent in volume.',
 'cal:Calibration (nm per pixel):65:20:400;err:Error of the calibration (%):2:0:15;rad:True radius of the objects (µm):0.5:0.1:3;m#:Objects:30:5:100;shape:Report=Area|Diameter|Volume of a sphere|Concentration;n#:Picture size:128:96:192;ph#:Photons:400:20:2000;S#:Random seed:1:1:999',p=>{
 const r=rng(p.S),n=1<<Math.round(Math.log2(p.n)),px=p.cal/1000,radPx=p.rad/px,t=img(n),pos=[];let tries=0;
 while(pos.length<p.m&&tries++<3000){const cy=radPx+2+r()*(n-2*radPx-4),cx=radPx+2+r()*(n-2*radPx-4);
  if(pos.some(q=>Math.hypot(q[0]-cy,q[1]-cx)<radPx*2.6))continue;pos.push([cy,cx]);
  for(let i=0;i<n;i++)for(let j=0;j<n;j++){const dd=Math.hypot(i-cy,j-cx);if(dd<radPx+3)t[i*n+j]+=1/(1+Math.exp((dd-radPx)/.5));}}
 const psf=gaussPSF(n,1.3),clean=apply(convF(t,psf),v=>Math.max(0,v)),mx=peak(clean)||1,
  im=camera(apply(clean,v=>v/mx*p.ph+15),r,{g:1,read:2,off:100});
 const mask=open(thresh(im,otsu(im)),n,1),{L,k}=label(mask,n),pr=props(L,k,n,im).filter(o=>o.area>8&&!o.edge);
 const used=px*(1+p.err/100),areaPx=mean(pr.map(o=>o.area));
 const value=(scale)=>{const a=areaPx*scale*scale,d=2*Math.sqrt(areaPx/PI)*scale;
  return p.shape==='Area'?a:p.shape==='Diameter'?d:p.shape==='Volume of a sphere'?4/3*PI*(d/2)**3:pr.length/(n*n*scale*scale);};
 const got=value(used),right=value(px),power=p.shape==='Area'?2:p.shape==='Diameter'?1:p.shape==='Volume of a sphere'?3:-2;
 return {metrics:[['True size of a pixel (nm)',p.cal],['Calibration used (nm)',used*1000],['Error put in (%)',p.err],
  ['Objects measured',pr.length],['Mean area (pixels)',areaPx],
  ['Value reported',got],['Value with the right calibration',right],
  ['Error of the reported value (%)',100*(got/right-1)],['Power of length in this quantity',power],
  ['Error expected, error times the power (%)',power*p.err],
  ['True radius (µm)',p.rad],['Radius measured with the right calibration (µm)',Math.sqrt(areaPx/PI)*px]],
 note:'A calibration is a multiplication, so its error passes straight into the result raised to the power of the length in the quantity: once for a diameter, twice for an area, three times for a volume, and minus twice for a density per area. Nothing in the analysis can detect it, because every object is wrong by the same factor. The only protection is to measure the calibration for each objective and camera pairing with a stage micrometer or beads of known size, to write it into the file, and to check that software has not silently inherited the calibration of a different objective.',
 plots:[plot('Error of the result against error of the calibration','Error of the calibration (%)','Error of the result (%)',(()=>{const es=lin(-15,15,31);
   return [['This quantity',es,es.map(q=>100*(value(px*(1+q/100))/right-1))],['Equal error',es,es,'dash']];})(),{}),
  plot('Measured radius of each object','Object','Radius (µm)',[['With the calibration used',idx(pr.length).map(i=>i+1),pr.map(o=>Math.sqrt(o.area/PI)*used),'dots'],['True radius',[1,pr.length],[p.rad,p.rad],'dash']],{})],
 maps:[show('The picture',im,n,px,{})]};});

E('intensity-and-background','Mean brightness or total brightness?','','The mean over an object and the sum over an object answer different questions, and both need the background taken off first.',
 'grow#:Mask grown by (pixels):0:-3:5;bg#:Background (photons):40:0:300;ph#:Photons in the objects:150:10:1000;spread:Spread of object size (%):40:0:100;m#:Objects:14:4:40;n#:Picture size:128:64:160;S#:Random seed:1:1:999',p=>{
 const r=rng(p.S),n=1<<Math.round(Math.log2(p.n)),t=img(n),pos=[];let tries=0;
 const base=n/14;
 while(pos.length<p.m&&tries++<3000){const rad=base*(1+p.spread/100*(r()-.5)*2),cy=rad+2+r()*(n-2*rad-4),cx=rad+2+r()*(n-2*rad-4);
  if(pos.some(q=>Math.hypot(q.y-cy,q.x-cx)<(q.rad+rad)*1.5))continue;pos.push({y:cy,x:cx,rad});
  for(let i=0;i<n;i++)for(let j=0;j<n;j++){const dd=Math.hypot(i-cy,j-cx);if(dd<rad+3)t[i*n+j]+=1/(1+Math.exp((dd-rad)/.6));}}
 const psf=gaussPSF(n,1.4),clean=apply(convF(t,psf),v=>Math.max(0,v)),mx=peak(clean)||1,
  im=camera(apply(clean,v=>v/mx*p.ph+p.bg),r,{g:1,read:2,off:100});
 let mask=thresh(im,otsu(im));if(p.grow>0)mask=dilate(mask,n,p.grow);else if(p.grow<0)mask=erode(mask,n,-p.grow);
 const {L,k}=label(mask,n),pr=props(L,k,n,im).filter(o=>o.area>8&&!o.edge);
 const ring=(()=>{const w=dilate(mask,n,5),o=new Uint8Array(n*n);for(let i=0;i<n*n;i++)o[i]=w[i]&&!mask[i]?1:0;return o;})();
 const bgLocal=median(Array.from(im).filter((v,i)=>ring[i]));
 const meanRaw=pr.map(o=>o.mean),meanSub=pr.map(o=>o.mean-bgLocal),totSub=pr.map(o=>o.sum-bgLocal*o.area);
 /* the truth: the photons the object itself gave */
 const trueTot=pos.map(q=>{let s2=0;for(let i=0;i<n;i++)for(let j=0;j<n;j++){const dd=Math.hypot(i-q.y,j-q.x);if(dd<q.rad+3)s2+=t[i*n+j]/mx*p.ph;}return s2;});
 const areaTrue=pos.map(q=>PI*q.rad*q.rad);
 const cs=fitLine(pr.map(o=>o.area),totSub),csM=fitLine(pr.map(o=>o.area),meanSub);
 return {metrics:[['Objects measured',pr.length],['Background put in (photons)',p.bg],['Background measured in a ring (counts)',bgLocal-100],
  ['Mean brightness, nothing removed',mean(meanRaw)-100],['with the background removed',mean(meanSub)],
  ['Does the mean depend on size? (counts per pixel of area)',csM.b],['Does the total? (counts per pixel of area)',cs.b],
  ['Total brightness of an object (counts)',mean(totSub)],['True total (photons)',mean(trueTot)],
  ['Error of the total (%)',100*(mean(totSub)/mean(trueTot)-1)],
  ['Mask grown by (pixels)',p.grow]],
 note:'The sum over an object counts molecules, so it is what a comparison of amount should use, and it grows with the size of the object. The mean is a concentration and should not depend on size; if it does, either the background has not been removed or the mask is wrong. A tight mask misses the blurred edge and loses part of the total. Growing it by a few pixels collects that light; beyond this only background is added, which lowers the mean but hardly changes the sum until neighbours merge, so the sum is the more forgiving measure. The background must be taken from a ring around each object, since it is rarely the same across a field.',
 plots:[plot('Brightness against the size of the object','Area (pixels)','Brightness',[['Total, background removed',pr.map(o=>o.area),totSub,'dots'],['Mean, background removed',pr.map(o=>o.area),meanSub,'dots'],['Straight line through the totals',[0,peak(pr.map(o=>o.area))],[cs.a,cs.a+cs.b*peak(pr.map(o=>o.area))],'dash']],{}),
  plot('Error of the total against how the mask is grown','Mask grown by (pixels)','Error of the total (%)',(()=>{const gs=[-3,-2,-1,0,1,2,3,4,5];
   return [['Error',gs,gs.map(q=>{let m2=thresh(im,otsu(im));if(q>0)m2=dilate(m2,n,q);else if(q<0)m2=erode(m2,n,-q);
    const {L:L2,k:k2}=label(m2,n),p2=props(L2,k2,n,im).filter(o=>o.area>8&&!o.edge);
    const w=dilate(m2,n,5),rg=new Uint8Array(n*n);for(let i=0;i<n*n;i++)rg[i]=w[i]&&!m2[i]?1:0;
    const b2=median(Array.from(im).filter((v,i)=>rg[i]));
    return 100*(mean(p2.map(o=>o.sum-b2*o.area))/mean(trueTot)-1);})],['No error',[-3,5],[0,0],'dash']];})(),{})],
 maps:[show('The picture',im,n,.065,{}),show('The masks used',Float64Array.from(mask),n,.065,{})]};});

E('saturation-and-linearity','Saturation and the limits of proportionality','','Brightness is proportional to the amount of dye only between the noise floor and the top of the well. Outside that range the numbers mislead quietly.',
 'full#:Full well (counts):4095:255:65535;ph#:Photons in the brightest object:6000:100:40000;ratio#:Brightest over faintest:60:2:500;m#:Objects:12:4:30;bg#:Background (photons):20:0:200;n#:Picture size:96:64:128;S#:Random seed:1:1:999',p=>{
 const r=rng(p.S),n=1<<Math.round(Math.log2(p.n)),s=scene('Round cells',n,{m:p.m,rad:n/14,touch:1.5,flat:true},rng(p.S)),t=img(n);
 const fac=s.obj.map((o,q)=>Math.exp(-Math.log(p.ratio)*q/Math.max(1,s.obj.length-1)));
 s.obj.forEach((o,q)=>{for(let i=0;i<n;i++)for(let j=0;j<n;j++){const dd=Math.hypot(i-o.y,j-o.x);if(dd<o.r+5)t[i*n+j]+=fac[q]/(1+Math.exp((dd-o.r)/1.2));}});
 const psf=gaussPSF(n,1.4),clean=apply(convF(t,psf),v=>Math.max(0,v)),mx=peak(clean)||1,
  want=apply(clean,v=>v/mx*p.ph+p.bg),im=camera(want,r,{g:1,read:2,off:100,full:p.full});
 const {L,k}=label(thresh(clean,peak(clean)/p.ratio*.3),n),pr=props(L,k,n,im).filter(o=>o.area>12);
 const trueMean=pr.map(o=>{let s2=0,c=0;for(let i=0;i<n*n;i++)if(L[i]===o.id){s2+=want[i];c++;}return s2/c;});
 const got=pr.map(o=>o.mean-100),satShare=pr.map(o=>{let c=0,tot=0;for(let i=0;i<n*n;i++)if(L[i]===o.id){tot++;if(im[i]>=p.full)c++;}return c/tot;});
 const good=idx(pr.length).filter(i=>satShare[i]===0&&trueMean[i]>p.bg+20);
 const fitAll=fitLine(trueMean,got),fitGood=good.length>2?fitLine(good.map(i=>trueMean[i]),good.map(i=>got[i])):{a:NaN,b:NaN};
 return {metrics:[['Objects measured',pr.length],['Objects with saturated pixels',satShare.filter(v=>v>0).length],
  ['Pixels at the ceiling in the whole picture (%)',100*sum(Array.from(im,v=>v>=p.full?1:0))/(n*n)],
  ['Slope of measured against true, all objects',fitAll.b],['using unsaturated objects only',Number.isFinite(fitGood.b)?fitGood.b:'too few unsaturated objects'],
  ['Brightest object, measured',peak(got)],['its true brightness',peak(trueMean)-0],
  ['Error of the brightest object (%)',100*(peak(got)/(trueMean[got.indexOf(peak(got))]||1)-1)],
  ['Useful range of the camera (brightest over noise)',p.full/3],['Range needed by the sample',p.ratio]],
 note:'A pixel at the ceiling reports a lower limit, not a value, and a mean over an object containing such pixels is biased downwards by an unknown amount. Saturated pixels must therefore be found, and the objects holding them excluded or re-imaged at a shorter exposure. At the other end, an object whose brightness is near the read noise is biased upwards, because any threshold or mask finds its brighter pixels preferentially. Proportionality should be demonstrated on each system with a dilution series, not assumed.',
 plots:[plot('Measured against true brightness','True brightness (counts above the offset)','Measured',[['Objects',trueMean,got,'dots'],['Straight line through the unsaturated ones',[0,peak(trueMean)],Number.isFinite(fitGood.b)?[fitGood.a,fitGood.a+fitGood.b*peak(trueMean)]:[0,0],'dash'],['Ceiling',[0,peak(trueMean)],[p.full-100,p.full-100],'dash']],{}),
  plot('Share of saturated pixels in each object','True brightness','Share saturated (%)',[['Objects',trueMean,satShare.map(v=>100*v),'dots']],{})],
 maps:[show('The picture',im,n,.065,{}),show('Saturated pixels',Float64Array.from(im,v=>v>=p.full?1:0),n,.065,{})]};});

E('ratio-imaging','Ratios between two channels','','A ratio cancels the thickness of a cell and the strength of the lamp. It also multiplies every error in both channels, above all the background.',
 'R:True ratio of the two channels:1.6:0.2:5;bleed:Bleed-through of channel one into two (%):8:0:40;bgA#:Background in channel one (photons):30:0:200;bgB#:Background in channel two (photons):30:0:200;sub:Background removed=Yes|No;ph#:Photons:200:20:1500;m#:Objects:12:4:30;n#:Picture size:96:64:128;S#:Random seed:1:1:999',p=>{
 const r=rng(p.S),n=1<<Math.round(Math.log2(p.n)),s=scene('Round cells',n,{m:p.m,rad:n/13,touch:1.4,flat:true},rng(p.S)),
  psf=gaussPSF(n,1.4),t=img(n);
 /* the cells have different thicknesses, which both channels see alike */
 const thick=s.obj.map((o,q)=>.4+1.2*((q*37)%11)/10);
 s.obj.forEach((o,q)=>{for(let i=0;i<n;i++)for(let j=0;j<n;j++){const dd=Math.hypot(i-o.y,j-o.x);if(dd<o.r+5)t[i*n+j]+=thick[q]/(1+Math.exp((dd-o.r)/1.2));}});
 const clean=apply(convF(t,psf),v=>Math.max(0,v)),mx=peak(clean)||1,
  A=camera(apply(clean,v=>v/mx*p.ph+p.bgA),r,{g:1,read:2,off:100}),
  B=camera(apply(clean,v=>v/mx*p.ph*p.R+p.bgB),rng(p.S+5),{g:1,read:2,off:100});
 /* bleed-through adds a share of channel one to channel two */
 const B2=apply(B,(v,i)=>v+(A[i]-100-p.bgA)*p.bleed/100);
 const {L,k}=label(thresh(clean,peak(clean)*.3),n),pr=props(L,k,n,A).filter(o=>o.area>12);
 const ringM=(()=>{const m=thresh(clean,peak(clean)*.3),w=dilate(m,n,5),o=new Uint8Array(n*n);for(let i=0;i<n*n;i++)o[i]=w[i]&&!m[i]?1:0;return o;})();
 const bgA=median(Array.from(A).filter((v,i)=>ringM[i])),bgB=median(Array.from(B2).filter((v,i)=>ringM[i]));
 const perCell=pr.map(o=>{let a=0,b=0,c=0;for(let i=0;i<n*n;i++)if(L[i]===o.id){a+=A[i];b+=B2[i];c++;}
  const am=a/c-(p.sub==='Yes'?bgA:0),bm=b/c-(p.sub==='Yes'?bgB:0);return bm/am;});
 const corrected=pr.map(o=>{let a=0,b=0,c=0;for(let i=0;i<n*n;i++)if(L[i]===o.id){a+=A[i];b+=B2[i];c++;}
  const am=a/c-bgA,bm=b/c-bgB-(a/c-bgA)*p.bleed/100;return bm/am;});
 const thickOf=pr.map(o=>{let b=null,bd=1e9;s.obj.forEach((q,z)=>{const dd=Math.hypot(q.y-o.y,q.x-o.x);if(dd<bd){bd=dd;b=z;}});return thick[b];});
 const sl=fitLine(thickOf,perCell);
 return {metrics:[['True ratio',p.R],['Mean ratio measured',mean(perCell)],['after also removing the bleed-through',mean(corrected)],
  ['Error of the measured ratio (%)',100*(mean(perCell)/p.R-1)],['after correction (%)',100*(mean(corrected)/p.R-1)],
  ['Spread of the measured ratio between cells (%)',100*sd(perCell)/mean(perCell)],
  ['Does the ratio depend on thickness? (per unit)',sl.b],
  ['Bleed-through put in (%)',p.bleed],['Background removed?',p.sub]],
 note:'A ratio divides out everything the two channels share: thickness, illumination, exposure, even bleaching if both are measured at once. What it does not divide out is anything they do not share. A background left in both channels pulls the ratio towards one in dim cells and leaves bright cells almost untouched, which creates a false dependence on brightness. Bleed-through adds a fixed share of the donor and must be measured on a sample stained with one dye alone, then subtracted, before any ratio is formed.',
 plots:[plot('Ratio against thickness of the cell','Thickness (arb. units)','Measured ratio',[['Measured',thickOf,perCell,'dots'],['After correction',thickOf,corrected,'dots'],['True ratio',[low(thickOf),peak(thickOf)],[p.R,p.R],'dash']],{}),
  plot('Error of the ratio against the background left in','Background left in channel two (photons)','Error of the ratio (%)',(()=>{const bs=lin(0,150,16);
   return [['Error',bs,bs.map(q=>{const vals=pr.map(o=>{let a=0,b=0,c=0;for(let i=0;i<n*n;i++)if(L[i]===o.id){a+=A[i]-bgA;b+=B2[i]-bgB+q;c++;}return (b/c)/(a/c);});
    return 100*(mean(vals)/p.R-1);})],['No error',[0,150],[0,0],'dash']];})(),{})],
 maps:[show('Channel one',A,n,.065,{}),show('Channel two',B2,n,.065,{})]};});

E('colocalisation','Measuring colocalisation','','Two stains may sit in the same places or merely in the same cell. Correlation and overlap measure different things, and both need a control for chance.',
 'frac:Share of channel one that truly shares a place (%):60:0:100;m#:Spots per channel:60:10:200;ph#:Photons in the brightest pixel:300:20:2000;na:Numerical aperture:1.4:0.5:1.49;px:Pixel in the sample (nm):65:20:200;n#:Picture size:128:64:160;S#:Random seed:1:1:999',p=>{
 const r=rng(p.S),n=1<<Math.round(Math.log2(p.n)),px=p.px/1000,psf=airy(n,{na:p.na,lam:.52,px}),tA=img(n),tB=img(n);
 const posA=[],posB=[];
 for(let q=0;q<p.m;q++){const y=4+r()*(n-8),x=4+r()*(n-8);posA.push([y,x]);
  if(r()<p.frac/100)posB.push([y+r.normal()*.6,x+r.normal()*.6]);}
 while(posB.length<p.m){posB.push([4+r()*(n-8),4+r()*(n-8)]);}
 const put=(t,[y,x])=>{const i=Math.floor(y),j=Math.floor(x),fy=y-i,fx=x-j;
  t[i*n+j]+=(1-fy)*(1-fx);t[i*n+j+1]+=(1-fy)*fx;t[(i+1)*n+j]+=fy*(1-fx);t[(i+1)*n+j+1]+=fy*fx;};
 posA.forEach(q=>put(tA,q));posB.forEach(q=>put(tB,q));
 const mk=t=>{const c=apply(convF(t,psf),v=>Math.max(0,v)),m=peak(c)||1;return camera(apply(c,v=>v/m*p.ph+15),r,{g:1,read:2,off:100});};
 const A=mk(tA),B=mk(tB),a=apply(A,v=>v-100),b=apply(B,v=>v-100);
 const pear=corr(a,b);
 const tA2=otsu(a),tB2=otsu(b);
 let m1n=0,m1d=0,m2n=0,m2d=0;for(let i=0;i<n*n;i++){const inA=a[i]>tA2,inB=b[i]>tB2;
  if(inA){m1d+=a[i];if(inB)m1n+=a[i];}if(inB){m2d+=b[i];if(inA)m2n+=b[i];}}
 /* the control: one channel broken into blocks and shuffled, keeping its texture */
 const shuffled=(()=>{const bs=8,nb=Math.floor(n/bs),ord=idx(nb*nb).map(i=>i);
  for(let i=ord.length-1;i>0;i--){const j=Math.floor(r()*(i+1));[ord[i],ord[j]]=[ord[j],ord[i]];}
  const o=img(n);for(let q=0;q<nb*nb;q++){const sy=Math.floor(q/nb)*bs,sx=(q%nb)*bs,dy=Math.floor(ord[q]/nb)*bs,dx=(ord[q]%nb)*bs;
   for(let i=0;i<bs;i++)for(let j=0;j<bs;j++)o[(dy+i)*n+dx+j]=b[(sy+i)*n+sx+j];}
  return o;})();
 const pearRand=corr(a,shuffled);
 /* object based: how many spots of one channel have a spot of the other within one spot width */
 const spA=localMax(blur(a,n,1),n,3,peak(a)*.25),spB=localMax(blur(b,n,1),n,3,peak(b)*.25);
 const fw=fwhmOf(psf,n),near=spA.filter(q=>spB.some(z=>Math.hypot(q[0]-z[0],q[1]-z[1])<fw)).length;
 const expectRand=spA.length*spB.length*PI*fw*fw/(n*n);
 return {metrics:[['Spots drawn in each channel',p.m],['Share truly sharing a place (%)',p.frac],
  ['Pearson correlation',pear],['of the shuffled control',pearRand],
  ['Manders, share of channel one over channel two',m1n/(m1d||1)],['share of channel two over channel one',m2n/(m2d||1)],
  ['Spots found, channel one',spA.length],['channel two',spB.length],
  ['Spots of one with a partner nearby',near],['expected by chance alone',expectRand],
  ['Share with a partner (%)',100*near/Math.max(1,spA.length)]],
 note:'The Pearson coefficient measures whether the two brightnesses rise and fall together, and it is pulled towards zero by background and by any region where one channel is dark. The Manders coefficients ask instead what share of each channel sits where the other is present, which answers the biological question more directly but depends on two thresholds. Neither means anything without a control: shuffling one channel in blocks, as Costes proposed, gives the correlation that the same textures would produce by chance, and the measured value must be compared with that.',
 plots:[plot('Brightness of one channel against the other','Channel one (counts)','Channel two (counts)',(()=>{const xs=[],ys=[];for(let i=0;i<n*n;i+=3){xs.push(a[i]);ys.push(b[i]);}
   return [['Pixels',xs,ys,'dots'],['Threshold of channel one',[tA2,tA2],[low(ys),peak(ys)],'dash'],['Threshold of channel two',[low(xs),peak(xs)],[tB2,tB2],'dash']];})(),{}),
  plot('Correlation against the true share that shares a place','True share (%)','Pearson correlation',(()=>{const fs=[0,20,40,60,80,100];
   return [['Measured',fs,fs.map(q=>{const r2=rng(p.S),t1=img(n),t2=img(n),pa=[],pb=[];
    for(let z=0;z<p.m;z++){const y=4+r2()*(n-8),x=4+r2()*(n-8);pa.push([y,x]);if(r2()<q/100)pb.push([y+r2.normal()*.6,x+r2.normal()*.6]);}
    while(pb.length<p.m)pb.push([4+r2()*(n-8),4+r2()*(n-8)]);
    pa.forEach(z=>put(t1,z));pb.forEach(z=>put(t2,z));
    const c1=apply(convF(t1,psf),v=>Math.max(0,v)),c2=apply(convF(t2,psf),v=>Math.max(0,v)),mm1=peak(c1)||1,mm2=peak(c2)||1;
    return corr(camera(apply(c1,v=>v/mm1*p.ph+15),r2,{g:1,read:2,off:100}),camera(apply(c2,v=>v/mm2*p.ph+15),r2,{g:1,read:2,off:100}));})],
    ['Shuffled control',[0,100],[pearRand,pearRand],'dash']];})(),{})],
 maps:[show('Channel one',A,n,px,{}),show('Channel two',B,n,px,{})]};});

E('colocalisation-pitfalls','What colocalisation cannot tell you','','At the resolution of a light microscope, two molecules in the same spot may be two hundred nanometres apart. Crowding alone produces overlap.',
 'dens:Spots per square micrometre:4:0.2:30;dist:True distance between the partners (nm):0:0:600;na:Numerical aperture:1.4:0.5:1.49;px:Pixel in the sample (nm):65:20:200;ph#:Photons in the brightest pixel:300:20:2000;n#:Picture size:128:64:160;S#:Random seed:1:1:999',p=>{
 const r=rng(p.S),n=1<<Math.round(Math.log2(p.n)),px=p.px/1000,psf=airy(n,{na:p.na,lam:.52,px}),fw=fwhmOf(psf,n)*px,
  area=(n*px)**2,m=Math.max(2,Math.round(p.dens*area));
 const put=(t,[y,x])=>{const i=Math.floor(clamp(y,0,n-2)),j=Math.floor(clamp(x,0,n-2)),fy=y-i,fx=x-j;
  t[i*n+j]+=(1-fy)*(1-fx);t[i*n+j+1]+=(1-fy)*fx;t[(i+1)*n+j]+=fy*(1-fx);t[(i+1)*n+j+1]+=fy*fx;};
 const tA=img(n),tB=img(n),dpx=p.dist/1000/px;
 for(let q=0;q<m;q++){const y=3+r()*(n-6),x=3+r()*(n-6),an=2*PI*r();put(tA,[y,x]);put(tB,[y+dpx*Math.sin(an),x+dpx*Math.cos(an)]);}
 const mk=t=>{const c=apply(convF(t,psf),v=>Math.max(0,v)),mm=peak(c)||1;return camera(apply(c,v=>v/mm*p.ph+15),r,{g:1,read:2,off:100});};
 const A=mk(tA),B=mk(tB),a=apply(A,v=>v-100),b=apply(B,v=>v-100);
 /* the same density, but with no true partnership at all */
 const tC=img(n);for(let q=0;q<m;q++)put(tC,[3+r()*(n-6),3+r()*(n-6)]);
 const C=mk(tC),c2=apply(C,v=>v-100);
 const pear=corr(a,b),pearNone=corr(a,c2);
 const spA=localMax(blur(a,n,1),n,3,peak(a)*.25),spB=localMax(blur(b,n,1),n,3,peak(b)*.25),spC=localMax(blur(c2,n,1),n,3,peak(c2)*.25);
 const fwPx=fwhmOf(psf,n),nearB=spA.filter(q=>spB.some(z=>Math.hypot(q[0]-z[0],q[1]-z[1])<fwPx)).length,
  nearC=spA.filter(q=>spC.some(z=>Math.hypot(q[0]-z[0],q[1]-z[1])<fwPx)).length;
 const perSpot=area/Math.max(1,m);
 return {metrics:[['Spots per square micrometre',p.dens],['Spots in the field',m],
  ['Area of one resolution spot (µm²)',PI*(fw/2)**2],['Spots inside one resolution spot',p.dens*PI*(fw/2)**2],
  ['True distance between the partners (nm)',p.dist],['Resolution limit (nm)',1000*fw],
  ['Pearson, true partners',pear],['Pearson, two independent stains of the same density',pearNone],
  ['Share of spots with a partner nearby (%)',100*nearB/Math.max(1,spA.length)],
  ['the same for the independent stain (%)',100*nearC/Math.max(1,spA.length)]],
 note:'Two signals are called colocalised when their spots overlap, and spots are two or three hundred nanometres wide, so the statement means only that the molecules are within that distance. It is a statement about the microscope as much as about the sample. Worse, the chance of an accidental overlap rises with density: at a few spots per square micrometre a large share of an unrelated stain appears colocalised. The remedies are to report the density, to compare against an independent stain or a shuffled control, and for real proximity to use energy transfer, super-resolution or electron microscopy.',
 plots:[plot('Accidental overlap against density','Spots per square micrometre','Share with a partner nearby (%)',(()=>{const ds=[.5,1,2,4,8,16,30];
   return [['Independent stains',ds,ds.map(q=>{const mq=Math.max(2,Math.round(q*area)),r2=rng(p.S+9),t1=img(n),t2=img(n);
    for(let z=0;z<mq;z++){put(t1,[3+r2()*(n-6),3+r2()*(n-6)]);put(t2,[3+r2()*(n-6),3+r2()*(n-6)]);}
    const i1=mk(t1),i2=mk(t2),a1=apply(i1,v=>v-100),a2=apply(i2,v=>v-100);
    const s1=localMax(blur(a1,n,1),n,3,peak(a1)*.25),s2=localMax(blur(a2,n,1),n,3,peak(a2)*.25);
    return 100*s1.filter(z=>s2.some(w=>Math.hypot(z[0]-w[0],z[1]-w[1])<fwPx)).length/Math.max(1,s1.length);})],
    ['This density',[p.dens,p.dens],[0,100],'dash']];})(),{ymin:0}),
  plot('Correlation against the true distance','True distance between partners (nm)','Pearson correlation',(()=>{const xs=[0,100,200,300,400,600];
   return [['Measured',xs,xs.map(q=>{const r2=rng(p.S),t1=img(n),t2=img(n),dq=q/1000/px;
    for(let z=0;z<m;z++){const y=3+r2()*(n-6),x=3+r2()*(n-6),an=2*PI*r2();put(t1,[y,x]);put(t2,[y+dq*Math.sin(an),x+dq*Math.cos(an)]);}
    return corr(apply(mk(t1),v=>v-100),apply(mk(t2),v=>v-100));})],
    ['Two independent stains',[0,600],[pearNone,pearNone],'dash'],['Resolution limit',[1000*fw,1000*fw],[0,1],'dash']];})(),{})],
 maps:[show('Channel one',A,n,px,{}),show('Channel two',B,n,px,{})]};});

E('line-profiles','Widths from a line profile','','Drawing a line across an object and fitting its profile is the commonest measurement in microscopy, and the easiest to do badly.',
 'w:True width of the structure (nm):120:20:800;na:Numerical aperture:1.4:0.5:1.49;px:Pixel in the sample (nm):65:20:200;ph#:Photons:400:20:3000;ang:Angle of the line to the structure (°):90:30:90;avg#:Lines averaged:1:1:20;n#:Picture size:128:64:160;S#:Random seed:1:1:999',p=>{
 const r=rng(p.S),n=1<<Math.round(Math.log2(p.n)),px=p.px/1000,psf=airy(n,{na:p.na,lam:.52,px}),
  fw=fwhmOf(psf,n)*px*1000,wpx=p.w/1000/px,c=(n-1)/2,t=img(n);
 for(let i=0;i<n;i++)for(let j=0;j<n;j++)t[i*n+j]=Math.max(0,Math.min(1,wpx/2-Math.abs(i-c)+.5));/* rows that the edge cuts are partly filled */ /* a horizontal band */
 const clean=apply(convF(t,psf),v=>Math.max(0,v)),mx=peak(clean)||1,
  im=camera(apply(clean,v=>v/mx*p.ph+15),r,{g:1,read:2,off:100});
 /* a line at the chosen angle, averaged over a few parallel lines */
 const a=p.ang*PI/180,prof=(()=>{const len=Math.min(n-2,60),out=new Float64Array(2*len+1);
  for(let q=0;q<p.avg;q++){const off=(q-(p.avg-1)/2)*2;
   for(let s2=-len;s2<=len;s2++){const y=c+s2*Math.sin(a)+off*Math.cos(a),x=c+s2*Math.cos(a)-off*Math.sin(a);
    out[s2+len]+=(at(im,n,Math.round(y),Math.round(x))-100)/p.avg;}}
  return out;})();
 const step=px*1000/Math.sin(a),xs=idx(prof.length).map(i=>(i-(prof.length-1)/2)*step);
 /* width at half height, and a Gaussian fit */
 const sm2=idx(prof.length).map(i=>(prof[Math.max(0,i-1)]+prof[i]+prof[Math.min(prof.length-1,i+1)])/3),
  base=median(sm2.slice(0,8).concat(sm2.slice(-8))),pk=peak(sm2)-base,mid=sm2.indexOf(peak(sm2));
 /* the crossings of half height, found by interpolating between neighbouring points */
 const cross=(dir)=>{for(let i=mid;dir>0?i<sm2.length-1:i>0;i+=dir){const a=sm2[i]-base,b=sm2[i+dir]-base;
  if(a>=pk/2&&b<pk/2)return i+dir*(a-pk/2)/(a-b);}return NaN;};
 const fwMeas=(cross(1)-cross(-1))*step;
 const fit=(()=>{let best=[1e18,0,0,0];for(let s2=1;s2<=60;s2+=.1){const sg=s2*step/6;
   const g=xs.map(x=>Math.exp(-x*x/(2*sg*sg))),mg=mean(g),my=mean(Array.from(prof));
   let sxy=0,sxx=0;for(let i=0;i<g.length;i++){sxy+=(g[i]-mg)*(prof[i]-my);sxx+=(g[i]-mg)**2;}
   const A2=sxy/(sxx||1),B2=my-A2*mg,e=sum(idx(g.length).map(i=>(prof[i]-(A2*g[i]+B2))**2));
   if(e<best[0])best=[e,sg,A2,B2];}
  return best;})();
 const sigFit=fit[1],fwFit=2.3548*sigFit,unblurred=Math.sqrt(Math.max(0,fwFit*fwFit-fw*fw));
 return {metrics:[['True width (nm)',p.w],['Width of the microscope spot (nm)',fw],
  ['Width expected, both added in quadrature (nm)',Math.sqrt(p.w*p.w+fw*fw)],
  ['Width at half height, read off (nm)',fwMeas],['Width from a Gaussian fit (nm)',fwFit],
  ['After taking off the spot in quadrature (nm)',unblurred],['Error against the truth (nm)',unblurred-p.w],
  ['Angle of the line (°)',p.ang],['Step along the line (nm)',step],['Points on the profile',prof.length]],
 note:'A line profile across a thin structure gives the width of the structure and the spot together, roughly added in quadrature, so the spot must be known and taken off before any number is quoted. A line that does not cross at a right angle stretches the profile by one over the sine of the angle. Reading the width at half height from a few noisy pixels is far less precise than fitting a curve to the whole profile, and averaging several parallel lines helps further. Below about half the spot width the result says nothing about the true width at all.',
 plots:[plot('The profile','Position along the line (nm)','Counts above the offset',[['Measured',xs,Array.from(prof)],['Gaussian fit',xs,xs.map(x=>fit[2]*Math.exp(-x*x/(2*sigFit*sigFit))+fit[3]),'dash'],['Half height',[xs[0],xs.at(-1)],[pk/2,pk/2],'dash']],{}),
  plot('Measured width against true width','True width (nm)','Width from the fit (nm)',(()=>{const ws=[20,50,100,200,400,800];
   return [['Measured',ws,ws.map(q=>{const t2=img(n),w2=q/1000/px;
    for(let i=0;i<n;i++)for(let j=0;j<n;j++)t2[i*n+j]=Math.abs(i-c)<=w2/2?1:0;
    const c2=apply(convF(t2,psf),v=>Math.max(0,v)),m2=peak(c2)||1,i2=camera(apply(c2,v=>v/m2*p.ph+15),rng(p.S+2),{g:1,read:2,off:100});
    const pr2=idx(61).map(s2=>at(i2,n,Math.round(c+(s2-30)),Math.round(c))-100),pk2=peak(pr2),
     hh=idx(61).filter(i=>pr2[i]>=pk2/2);return hh.length?(hh.at(-1)-hh[0])*px*1000:NaN;})],
    ['Quadrature',ws,ws.map(q=>Math.sqrt(q*q+fw*fw)),'dash'],['Spot width',[20,800],[fw,fw],'dash']];})(),{})],
 maps:[show('The structure',im,n,px,{})]};});

E('counting-in-a-section','Counting fairly in a section','','A thin slice through a tissue cuts large objects more often than small ones, so what is seen is not what is there. Counting frames and paired sections repair it.',
 'th:Thickness of the section (µm):1:0.2:5;d1:Diameter of the small objects (µm):2:0.5:6;d2:Diameter of the large objects (µm):5:1:12;n1#:Small objects per 1000 µm³:60:5:200;n2#:Large objects per 1000 µm³:60:5:200;frame:Counting rule=Count every profile|Unbiased counting frame|Paired sections;S#:Random seed:1:1:999',p=>{
 const r=rng(p.S),W=40,H=40,D=20,V=W*H*D/1000; /* a block of tissue, volumes in 1000 µm³ */
 const N1=Math.max(1,Math.round(p.n1*V)),N2=Math.max(1,Math.round(p.n2*V));
 const balls=[];for(let q=0;q<N1;q++)balls.push({d:p.d1,z:r()*D,x:r()*W,y:r()*H,kind:0});
 for(let q=0;q<N2;q++)balls.push({d:p.d2,z:r()*D,x:r()*W,y:r()*H,kind:1});
 /* a section from z0 to z0+t: an object appears if its centre is within half a diameter of the slab */
 const z0=D/2-p.th/2,seen=balls.filter(b=>b.z+b.d/2>z0&&b.z-b.d/2<z0+p.th);
 const inFrame=b=>b.x>5&&b.x<W-5&&b.y>5&&b.y<H-5; /* a frame with exclusion edges */
 const topOnly=b=>b.z>=z0&&b.z<z0+p.th; /* counted once, where its centre lies: the disector rule */
 const counted=p.frame==='Count every profile'?seen:p.frame==='Unbiased counting frame'?seen.filter(inFrame):seen.filter(b=>topOnly(b)&&inFrame(b));
 const areaFac=p.frame==='Count every profile'?W*H:(W-10)*(H-10);
 const volFac=p.frame==='Paired sections'?areaFac*p.th/1000:areaFac*p.th/1000;
 const dens=k=>counted.filter(b=>b.kind===k).length/volFac,
  trueDens=k=>(k?N2:N1)/V;
 const share=counted.length?counted.filter(b=>b.kind===1).length/counted.length:NaN,
  trueShare=N2/(N1+N2);
 const abercrombie=k=>{const d=k?p.d2:p.d1;/* the disector counts objects, not profiles, so there is nothing to correct */if(p.frame==='Paired sections')return dens(k);return counted.filter(b=>b.kind===k).length*p.th/(p.th+d)/volFac;};
 return {metrics:[['Small objects in the block',N1],['Large objects',N2],['True share that are large (%)',100*trueShare],
  ['Profiles seen in the section',seen.length],['Counted under this rule',counted.length],
  ['Share counted that are large (%)',100*share],
  ['Density of the small objects, counted (per 1000 µm³)',dens(0)],['true',trueDens(0)],
  ['Density of the large objects, counted',dens(1)],['true',trueDens(1)],
  ['Small density after the Abercrombie correction',abercrombie(0)],['Large density after the correction',abercrombie(1)],
  ['Chance of a large object appearing, over a small one',(p.th+p.d2)/(p.th+p.d1)]],
 note:'A section of thickness t catches an object of diameter d whenever their ranges overlap, which happens in proportion to t plus d, so large objects are over-represented by exactly that ratio. The Abercrombie correction divides by it, but needs the sizes to be known and assumes spheres. The modern answer counts objects rather than profiles, and then no correction is applied: a pair of neighbouring sections is used so that each object is counted only in the section where it first appears, and an unbiased counting frame with two exclusion edges removes the bias at the sides. Both rules together make the count a true number per volume.',
 plots:[plot('Measured density against section thickness','Thickness of the section (µm)','Density counted (per 1000 µm³)',(()=>{const ts=[.2,.5,1,2,3,5];
   const f=(k,rule)=>ts.map(t=>{const zz=D/2-t/2,sn=balls.filter(b=>b.z+b.d/2>zz&&b.z-b.d/2<zz+t);
    const cc=rule==='all'?sn:sn.filter(b=>b.z>=zz&&b.z<zz+t);return cc.filter(b=>b.kind===k).length/(W*H*t/1000);});
   return [['Small objects, every profile',ts,f(0,'all')],['Large objects, every profile',ts,f(1,'all')],
    ['Large objects, counted once',ts,f(1,'top')],['True density',[ts[0],ts.at(-1)],[trueDens(1),trueDens(1)],'dash']];})(),{}),
  plot('Share counted that are large, against thickness','Thickness of the section (µm)','Share large (%)',(()=>{const ts=[.2,.5,1,2,3,5];
   return [['Every profile',ts,ts.map(t=>{const zz=D/2-t/2,sn=balls.filter(b=>b.z+b.d/2>zz&&b.z-b.d/2<zz+t);
    return 100*sn.filter(b=>b.kind===1).length/Math.max(1,sn.length);})],['Truth',[ts[0],ts.at(-1)],[100*trueShare,100*trueShare],'dash']];})(),{})]};});

E('replicates-and-statistics','What counts as a repeat','','A thousand cells from one dish are one measurement of one dish. Treating them as a thousand repeats makes any difference look certain.',
 'cells#:Cells per dish:200:5:2000;dish#:Dishes per day:3:1:12;days#:Days:3:1:12;sc:Spread between cells (%):40:0:150;sd2:Spread between dishes (%):15:0:80;sday:Spread between days (%):20:0:100;eff:True difference between the two groups (%):10:0:100;S#:Random seed:1:1:999',p=>{
 const r=rng(p.S);
 const run=(groupEffect)=>{const dayVals=[],all=[];
  for(let d=0;d<p.days;d++){const dayF=1+p.sday/100*r.normal(),dishes=[];
   for(let w=0;w<p.dish;w++){const dishF=dayF*(1+p.sd2/100*r.normal()),cells=[];
    for(let c=0;c<p.cells;c++){const v=100*groupEffect*dishF*(1+p.sc/100*r.normal());cells.push(v);all.push(v);}
    dishes.push(mean(cells));}
   dayVals.push(mean(dishes));}
  return {all,dayVals};};
 const A=run(1),B=run(1+p.eff/100);
 const tOf=(x,y)=>{const m1=mean(x),m2=mean(y),v1=vari(x)/x.length,v2=vari(y)/y.length;return (m2-m1)/Math.sqrt(v1+v2||1e-12);};
 const tCells=tOf(A.all,B.all),tDays=tOf(A.dayVals,B.dayVals);
 const seCells=Math.sqrt(vari(A.all)/A.all.length+vari(B.all)/B.all.length),
  seDays=Math.sqrt(vari(A.dayVals)/A.dayVals.length+vari(B.dayVals)/B.dayVals.length);
 const diff=100*(mean(B.all)/mean(A.all)-1);
 /* how often a difference is declared when there is none, at the five per cent level */
 const T5=[4.303,2.776,2.447,2.306,2.228,2.179,2.145,2.12,2.101,2.086,2.074]/* limits of the t test for two groups of 2 to 12 days */;
 const falseRate=(level)=>{if(level==='days'&&p.days<2)return 'needs two days or more';let bad=0;const R=60;for(let q=0;q<R;q++){const X=run(1),Y=run(1);
  const t=level==='cells'?tOf(X.all,Y.all):tOf(X.dayVals,Y.dayVals);if(Math.abs(t)>(level==='cells'?1.96:T5[p.days-2]))bad++;}return 100*bad/R;};
 return {metrics:[['Cells measured in each group',A.all.length],['Days',p.days],['True difference (%)',p.eff],
  ['Measured difference (%)',diff],
  ['Error bar from the cells (%)',100*seCells/mean(A.all)],['Error bar from the days (%)',p.days>1?100*seDays/mean(A.dayVals):'needs two days or more'],
  ['Ratio of the two error bars',seCells&&p.days>1?seDays/seCells:'–'],
  ['t value counting cells as repeats',tCells],['t value counting days as repeats',p.days>1?tDays:'needs two days or more'],
  ['False differences found when there is none, counting cells (%)',falseRate('cells')],
  ['counting days (%)',falseRate('days')]],
 note:'Cells in the same dish share their medium, their passage and their day, so they are not independent; the dish, or better the day, is the unit that was really repeated. Counting cells shrinks the error bar by the square root of their number and reports differences that will not appear again, which is the commonest statistical fault in imaging papers. The remedy is simple: average within each dish, then work with those averages, show them as points over the bar, and say in the legend how many independent experiments they come from.',
 plots:[plot('Each day and each dish','Day','Mean value',(()=>{const xs=[],ys=[],xs2=[],ys2=[];
   A.dayVals.forEach((v,i)=>{xs.push(i+1);ys.push(v);});B.dayVals.forEach((v,i)=>{xs2.push(i+1);ys2.push(v);});
   return [['Group A, day means',xs,ys,'dots'],['Group B, day means',xs2,ys2,'dots'],
    ['Group A, all cells',A.all.map((v,i)=>1+(i%p.days)),A.all,'dots']];})(),{}),
  plot('Error bar against what is treated as a repeat','Number of cells per dish','Error bar (%)',(()=>{const cs=[5,20,50,100,200,500,1000];
   return [['From the cells',cs,cs.map(q=>{const old=p.cells;p.cells=q;const X=run(1);p.cells=old;return 100*Math.sqrt(vari(X.all)/X.all.length)/mean(X.all);})],
    ['From the days',cs,cs.map(q=>{const old=p.cells;p.cells=q;const X=run(1);p.cells=old;return 100*Math.sqrt(vari(X.dayVals)/X.dayVals.length)/mean(X.dayVals);})]];})(),{})]};});
})();
