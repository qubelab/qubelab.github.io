/* Image Processing for Microscopy Academy — volumes, registration and reproducibility. */
(()=>{'use strict';const {family,plot,map,lin,rng}=QSeq,{idx,sum}=QSeq.ma,
 {mean,vari,sd,peak,low,img,at,cp,apply,norm,rms,corr,camera,gaussPSF,airy,fwhmOf,convF,fft2,fshift,blur,medianF,hist,otsu,thresh,label,props,edt,watershed,localMax,centroid,iou,dice,scene,show,showPix,line,clamp,dilate,erode,open:opn,close:cls,fillHoles,wiener,richLucy}=QSeq.mi,{median,quant,lstsq}=QSeq.ml,PI=Math.PI;
const E=QSeq.ma.tidy(family('micro-volumes',{title:'Volumes, Registration And Reproducibility',tag:'VOLUMES',
 blurb:'Three dimensions and the practice around them: how finely to step in depth, why the microscope is blunter along the axis than across it, out-of-focus light and the pinhole, restoring a stack, what a projection throws away, volumes and surfaces from voxels, segmenting in three dimensions, lining up channels and time points, warping one picture onto another, stitching tiles, batches and blinding, and a pipeline that can be run again.',
 model:'Objects of known shape and brightness are built in a volume, imaged with a three dimensional point spread function and photon noise, then measured, aligned and stitched by the same methods used on real data.'}));
/* a small three dimensional toolkit, kept local to this module */
const vol=(n,nz)=>new Float64Array(n*n*nz),V=(a,n,z,i,j)=>a[(z*n+i)*n+j],
 setV=(a,n,z,i,j,v)=>{a[(z*n+i)*n+j]=v;},
 blur3=(a,n,nz,sxy,sz)=>{/* separable Gaussian along each axis */
  const K=(s)=>{const r=Math.max(1,Math.ceil(3*s)),k=[];for(let t=-r;t<=r;t++)k.push(Math.exp(-t*t/(2*s*s)));
   const S=k.reduce((x,y)=>x+y,0);return {k:k.map(v=>v/S),r};};
  const A=K(Math.max(.3,sxy)),B=K(Math.max(.3,sz));let cur=Float64Array.from(a),nxt=new Float64Array(a.length);
  for(let z=0;z<nz;z++)for(let i=0;i<n;i++)for(let j=0;j<n;j++){let s=0;for(let t=-A.r;t<=A.r;t++)s+=A.k[t+A.r]*V(cur,n,z,i,clamp(j+t,0,n-1));nxt[(z*n+i)*n+j]=s;}
  [cur,nxt]=[nxt,cur];
  for(let z=0;z<nz;z++)for(let i=0;i<n;i++)for(let j=0;j<n;j++){let s=0;for(let t=-A.r;t<=A.r;t++)s+=A.k[t+A.r]*V(cur,n,z,clamp(i+t,0,n-1),j);nxt[(z*n+i)*n+j]=s;}
  [cur,nxt]=[nxt,cur];
  for(let z=0;z<nz;z++)for(let i=0;i<n;i++)for(let j=0;j<n;j++){let s=0;for(let t=-B.r;t<=B.r;t++)s+=B.k[t+B.r]*V(cur,n,clamp(z+t,0,nz-1),i,j);nxt[(z*n+i)*n+j]=s;}
  return nxt;},
 slice=(a,n,z)=>{const o=img(n);for(let i=0;i<n*n;i++)o[i]=a[z*n*n+i];return o;},
 sideView=(a,n,nz,i0)=>{const o=new Float64Array(nz*n);for(let z=0;z<nz;z++)for(let j=0;j<n;j++)o[z*n+j]=V(a,n,z,i0,j);return o;},
 maxProj=(a,n,nz)=>{const o=img(n);for(let z=0;z<nz;z++)for(let i=0;i<n*n;i++)o[i]=Math.max(o[i],a[z*n*n+i]);return o;},
 sumProj=(a,n,nz)=>{const o=img(n);for(let z=0;z<nz;z++)for(let i=0;i<n*n;i++)o[i]+=a[z*n*n+i];return o;},
 ballsIn=(n,nz,list,soft)=>{const t=vol(n,nz);
  for(const b of list)for(let z=0;z<nz;z++)for(let i=0;i<n;i++)for(let j=0;j<n;j++){
   const d=Math.hypot((z-b.z)*(b.az||1),i-b.y,j-b.x);if(d<b.r+4)t[(z*n+i)*n+j]+=b.w*(soft?1/(1+Math.exp((d-b.r)/.7)):(d<=b.r?1:0));}
  return t;},
 shiftIm=(a,n,dy,dx)=>{const o=img(n);for(let i=0;i<n;i++)for(let j=0;j<n;j++){const y=i-dy,x=j-dx,
   i0=Math.floor(y),j0=Math.floor(x),fy=y-i0,fx=x-j0;
  o[i*n+j]=(1-fy)*(1-fx)*at(a,n,i0,j0)+(1-fy)*fx*at(a,n,i0,j0+1)+fy*(1-fx)*at(a,n,i0+1,j0)+fy*fx*at(a,n,i0+1,j0+1);}
  return o;},
 xcorrShift=(a,b)=>{const n=Math.round(Math.sqrt(a.length)),ma=mean(a),mb=mean(b),
  A=fft2(apply(a,v=>v-ma),null,false),B=fft2(apply(b,v=>v-mb),null,false),R=new Float64Array(n*n),I=new Float64Array(n*n);
  for(let i=0;i<n*n;i++){const ar=A.re[i],ai=A.im[i],br=B.re[i],bi=-B.im[i],m=Math.hypot(ar*br-ai*bi,ar*bi+ai*br)||1;
   R[i]=(ar*br-ai*bi)/m;I[i]=(ar*bi+ai*br)/m;}
  const cc=fshift(fft2(R,I,true).re);let b0=0;for(let i=0;i<n*n;i++)if(cc[i]>cc[b0])b0=i;
  return [n/2-(b0/n|0),n/2-(b0%n)];};
const fitLine=(x,y)=>{const mx=mean(x),my=mean(y);let sxy=0,sxx=0;for(let i=0;i<x.length;i++){sxy+=(x[i]-mx)*(y[i]-my);sxx+=(x[i]-mx)**2;}
 const b=sxy/(sxx||1);return {b,a:my-b*mx};};

E('z-stacks-and-sampling','Stepping through the sample','','A stack is a sampled volume, and the step in depth has its own Nyquist limit, usually between a tenth and a third of a micrometre.',
 'dz:Step in depth (nm):300:50:1500;na:Numerical aperture:1.2:0.4:1.49;ni:Refractive index:1.33:1:1.6;px:Pixel in the sample (nm):100:30:300;rad:Radius of the objects (µm):0.6:0.2:2;ph#:Photons:500:50:3000;n#:Picture size:64:48:96;S#:Random seed:1:1:999',p=>{if(p.na>p.ni)throw Error('The numerical aperture cannot be larger than the refractive index. Lower the aperture or raise the index.');
 const r=rng(p.S),n=p.n,px=p.px/1000,dz=p.dz/1000,lam=.52,
  fwXY=.51*lam/p.na,fwZ=1.77*p.ni*lam/(p.na*p.na), /* the usual widefield estimates */
  nz=Math.max(8,Math.min(48,Math.round(4/dz))),
  sxy=fwXY/2.3548/px,sz=fwZ/2.3548/dz;
 const balls=[{z:nz/2,y:n/2,x:n/2,r:p.rad/px,w:1,az:dz/px},{z:nz/2,y:n/2,x:n/2+p.rad/px*2.4,r:p.rad/px,w:1,az:dz/px}];
 const t=ballsIn(n,nz,balls,true),bl=blur3(t,n,nz,sxy,sz),mx=peak(bl)||1,
  st=Float64Array.from(bl,v=>v/mx);
 const stn=vol(n,nz);for(let i=0;i<stn.length;i++){const ph=st[i]*p.ph+15;stn[i]=100+ph+Math.sqrt(ph+4)*r.normal();}
 const nyqZ=lam/(2*p.ni*(1-Math.cos(Math.asin(Math.min(.999,p.na/p.ni)))))*1000, /* the usual axial Nyquist step */
  nyqXY=lam/(4*p.na)*1000;
 /* how well the shape is recovered along the axis at this step */
 const prof=idx(nz).map(z=>V(st,n,z,Math.round(n/2),Math.round(n/2))),
  measZ=(()=>{const pk=peak(prof),mid=prof.indexOf(pk);let a=mid,b=mid;
   while(a>0&&prof[a]>pk/2)a--;while(b<nz-1&&prof[b]>pk/2)b++;/* half height lies between two slices */const at=(i,j)=>prof[i]>pk/2||i===j?0:(pk/2-prof[i])/(prof[j]-prof[i]);return (b-at(b,b-1)-a-at(a,a+1))*dz*1000;})();
 return {metrics:[['Step in depth used (nm)',p.dz],['Largest step that samples fully (nm)',nyqZ],
  ['Pixel used (nm)',p.px],['Largest pixel that samples fully (nm)',nyqXY],
  ['Spot width across (nm)',fwXY*1000],['Spot width along the axis (nm)',fwZ*1000],
  ['Ratio, along over across',fwZ/fwXY],['Slices in the stack',nz],
  ['Points across the axial spot',fwZ*1000/p.dz],['Width of the object along the axis, measured (nm)',measZ],
  ['Voxel, is it a cube?',dz/px]],
 note:'The axial width of the spot is two to four times the lateral one, so the stack must be stepped finely in depth even though the structures look coarser there. The Nyquist step is the wavelength over twice the index times one minus the cosine of the half angle, which for a good oil lens is a little under three hundred nanometres in widefield, and half of that in a confocal microscope; a step of half a micrometre, often chosen to save time, under-samples badly and makes every object look taller and smoother than it is. Voxels are usually not cubes, and every three dimensional measurement must take account of that.',
 plots:[plot('Brightness through the middle, along the axis','Depth (µm)','Brightness',[['Measured',idx(nz).map(z=>z*dz),prof],['Half height',[0,(nz-1)*dz],[peak(prof)/2,peak(prof)/2],'dash']],{}),
  plot('Spot width against numerical aperture','Numerical aperture','Width (nm)',(()=>{const as=lin(.4,1.45,20);
   return [['Along the axis',as,as.map(q=>1770*p.ni*lam/(q*q)/1000*1000)],['Across',as,as.map(q=>510*lam/q)],['This lens',[p.na,p.na],[0,1770*p.ni*lam/(p.na*p.na)],'dash']];})(),{})],
 maps:[show('Middle slice',slice(stn,n,Math.round(nz/2)),n,px,{}),
  map('Side view through the middle','x (µm)','Depth (µm)',idx(n).map(j=>j*px),idx(nz).map(z=>z*dz),sideView(stn,n,nz,Math.round(n/2)),{})]};});

E('axial-resolution','Blunt along the axis','','The same lens separates two objects three times better side by side than one above the other. Nothing in the processing changes that.',
 'sep:Distance between the two objects (nm):600:100:3000;dir:Direction=Along the axis|Side by side;na:Numerical aperture:1.2:0.4:1.49;ni:Refractive index:1.33:1:1.6;dz:Step in depth (nm):150:50:600;px:Pixel in the sample (nm):80:30:200;ph#:Photons:800:50:5000;n#:Picture size:64:48:96;S#:Random seed:1:1:999',p=>{if(p.na>p.ni)throw Error('The numerical aperture cannot be larger than the refractive index. Lower the aperture or raise the index.');
 const r=rng(p.S),n=p.n,px=p.px/1000,dz=p.dz/1000,lam=.52,
  fwXY=.51*lam/p.na,fwZ=1.77*p.ni*lam/(p.na*p.na),nz=32,
  sxy=fwXY/2.3548/px,sz=fwZ/2.3548/dz,sep=p.sep/1000;
 const along=p.dir==='Along the axis';
 const balls=[{z:nz/2-(along?sep/2/dz:0),y:n/2-(along?0:sep/2/px),x:n/2,r:.6/px*.25,w:1,az:dz/px},
  {z:nz/2+(along?sep/2/dz:0),y:n/2+(along?0:sep/2/px),x:n/2,r:.6/px*.25,w:1,az:dz/px}];
 if(p.sep/(along?p.dz:p.px)>(along?nz:n)-6)throw Error('The objects lie outside the picture. Bring them closer or use larger steps.');
 const t=ballsIn(n,nz,balls,true),bl=blur3(t,n,nz,sxy,sz),mx=peak(bl)||1;
 const stn=vol(n,nz);for(let i=0;i<stn.length;i++){const ph=bl[i]/mx*p.ph+15;stn[i]=ph+Math.sqrt(ph+4)*r.normal();}
 /* the profile joining the two objects */
 const prof=along?idx(nz).map(z=>V(stn,n,z,Math.round(n/2),Math.round(n/2))):idx(n).map(i=>V(stn,n,Math.round(nz/2),i,Math.round(n/2)));
 const stepNm=along?p.dz:p.px;
 const mid=Math.round(prof.length/2),pk1=peak(prof.slice(0,mid)),pk2=peak(prof.slice(mid)),
  /* the lowest point between the two objects, never outside them */
  half=Math.min(prof.length/2-1,Math.max(0,Math.floor(p.sep/stepNm/2-.01))),dip=low(prof.slice(mid-half,mid+half+1)),
  contrast=Math.max(0,1-dip/(Math.min(pk1,pk2)||1));
 const limXY=.51*lam/p.na*1000,limZ=1.77*p.ni*lam/(p.na*p.na)*1000;
 return {metrics:[['Distance put in (nm)',p.sep],['Direction',p.dir],
  ['Resolution across (nm)',limXY],['Resolution along the axis (nm)',limZ],
  ['Ratio of the two',limZ/limXY],
  ['Depth of the dip between them',contrast],['Separated at a dip of 0.26?',contrast>.26?1:0],
  ['Depth of field, nλ/NA² (nm)',p.ni*lam/(p.na*p.na)*1000],
  ['Step used in this direction (nm)',stepNm],['Points between the two objects',p.sep/stepNm]],
 note:'The axial width of the point spread function goes as the index times the wavelength over the square of the numerical aperture, while the lateral width goes as the wavelength over the aperture, so the ratio of the two grows as the aperture falls: a dry lens of aperture 0.6 is five or six times worse along the axis than across it. Two objects half a micrometre apart in depth therefore merge where the same pair side by side are clearly separate, and any claim about an object being above or below another needs that distance to be compared with the axial limit, not the lateral one.',
 plots:[plot('The profile joining the two objects','Position (nm)','Counts',[['Measured',idx(prof.length).map(i=>(i-prof.length/2)*stepNm),prof],['Dip',[(0-prof.length/2)*stepNm,(prof.length/2)*stepNm],[dip,dip],'dash']],{}),
  plot('Depth of the dip against distance','Distance between the objects (nm)','Depth of the dip',(()=>{const ss=[100,200,400,600,1000,1500,2000,3000];
   const f=dirAlong=>ss.map(q=>{const st=dirAlong?p.dz:p.px,N2=dirAlong?nz:n;if(q/st>N2-6)return NaN;const se=q/1000,bb=[{z:nz/2-(dirAlong?se/2/dz:0),y:n/2-(dirAlong?0:se/2/px),x:n/2,r:.15,w:1,az:dz/px},
     {z:nz/2+(dirAlong?se/2/dz:0),y:n/2+(dirAlong?0:se/2/px),x:n/2,r:.15,w:1,az:dz/px}];
    const b2=blur3(ballsIn(n,nz,bb,true),n,nz,sxy,sz),m2=peak(b2)||1,
     pr=dirAlong?idx(nz).map(z=>V(b2,n,z,Math.round(n/2),Math.round(n/2))/m2):idx(n).map(i=>V(b2,n,Math.round(nz/2),i,Math.round(n/2))/m2);
    const md=Math.round(pr.length/2),a=peak(pr.slice(0,md)),b=peak(pr.slice(md)),h2=Math.max(0,Math.floor(q/st/2-.01)),d=low(pr.slice(md-h2,md+h2+1));
    return Math.max(0,1-d/(Math.min(a,b)||1));});
   const line=(name,a)=>{const y=f(a),k=ss.map((_,i)=>i).filter(i=>Number.isFinite(y[i]));return [name,k.map(i=>ss[i]),k.map(i=>y[i])];};/* distances that leave the picture are left out */
   return [line('Along the axis',true),line('Side by side',false),['Rayleigh dip',[100,3000],[.26,.26],'dash']];})(),{})],
 maps:[map('Side view','x (µm)','Depth (µm)',idx(n).map(j=>j*px),idx(nz).map(z=>z*dz),sideView(stn,n,nz,Math.round(n/2)),{})]};});

E('out-of-focus-light','Out-of-focus light and the pinhole','','In a widefield picture every plane of the sample adds its haze to every slice. A pinhole removes it, at the cost of photons.',
 'pin:Pinhole (Airy units):1:0.2:4;mode:Microscope=Widefield|Confocal;thick:Thickness of the sample (µm):6:1:20;na:Numerical aperture:1.2:0.4:1.49;dz:Step in depth (nm):300:100:800;px:Pixel in the sample (nm):100:40:300;ph#:Photons:600:50:4000;n#:Picture size:64:48:96;S#:Random seed:1:1:999',p=>{
 const r=rng(p.S),n=p.n,px=p.px/1000,dz=p.dz/1000,lam=.52,ni=1.33,
  fwXY=.51*lam/p.na,fwZ=1.77*ni*lam/(p.na*p.na),nz=Math.max(10,Math.min(40,Math.round(p.thick/dz))),
  sxy=fwXY/2.3548/px,sz=fwZ/2.3548/dz;
 /* one object in focus in the middle plane, and a crowd of others above and below */
 const balls=[{z:nz/2,y:n/2,x:n/2,r:.5/px,w:1,az:dz/px}];
 /* the crowd is set by density, so a thicker sample really does hold more of it */
 const nHaze=Math.max(8,Math.round(nz*2.5));
 for(let q=0;q<nHaze;q++)balls.push({z:r()*nz,y:4+r()*(n-8),x:4+r()*(n-8),r:.4/px,w:.8,az:dz/px});
 const t=ballsIn(n,nz,balls,true);
 /* confocal: the pinhole keeps a slab around the focus; widefield keeps everything */
 const conf=p.mode==='Confocal',
  pinZ=Math.max(.6,p.pin)*fwZ, /* the optical section thickness grows with the pinhole */
  szEff=conf?pinZ/2.3548/dz:sz,
  bl=blur3(t,n,nz,sxy,szEff);
 /* widefield adds the haze of every other plane to each slice */
 const mid=Math.round(nz/2),slabs=idx(nz).map(z=>slice(bl,n,z));
 const wf=(()=>{const o=img(n);for(let z=0;z<nz;z++){const w=1/(1+((z-mid)*dz/(fwZ))**2);
  for(let i=0;i<n*n;i++)o[i]+=slabs[z][i]*w;}return o;})();
 const got=conf?slabs[mid]:wf;
 /* photons: the pinhole keeps the encircled energy of the Airy pattern, 84 % at one Airy unit */
 const eff=conf?QSeq.mi.pinholeLight(p.pin):1,mx=peak(got)||1,
  im=camera(apply(got,v=>v/mx*p.ph*eff+15),r,{g:1,read:2,off:100});
 /* how much of the brightness at the object comes from the object itself */
 const objMask=(()=>{const o=new Uint8Array(n*n);for(let i=0;i<n;i++)for(let j=0;j<n;j++)
  o[i*n+j]=Math.hypot(i-n/2,j-n/2)<.5/px?1:0;return o;})();
 const alone=(()=>{const b=blur3(ballsIn(n,nz,[balls[0]],true),n,nz,sxy,szEff);
  if(conf)return slice(b,n,mid);const o=img(n);for(let z=0;z<nz;z++){const w=1/(1+((z-mid)*dz/fwZ)**2),s2=slice(b,n,z);
   for(let i=0;i<n*n;i++)o[i]+=s2[i]*w;}return o;})();
 const inObj=mean(Array.from(got).filter((v,i)=>objMask[i])),
  fromObj=mean(Array.from(alone).filter((v,i)=>objMask[i])),
  away=Array.from(got).filter((v,i)=>!objMask[i]&&Math.hypot((i/n|0)-n/2,(i%n)-n/2)>Math.min(2.5/px,n/3)),
  bgAway=away.length?median(away):median(Array.from(got).filter((v,i)=>!objMask[i]));
 const sect=conf?pinZ:p.thick;
 return {metrics:[['Microscope',p.mode],['Pinhole (Airy units)',p.pin],
  ['Optical section thickness (µm)',sect],['Thickness of the sample (µm)',p.thick],
  ['Share of the brightness that is the object itself (%)',100*fromObj/(inObj||1)],
  ['Haze far from the object (counts)',bgAway/(mx||1)*p.ph*eff],
  ['Contrast of the object over the haze',(inObj-bgAway)/(bgAway||1)],
  ['Photons kept by the pinhole (%)',100*eff],
  ['Signal to noise of the object',p.ph*eff*fromObj/(inObj||1)/Math.sqrt(p.ph*eff+19)],
  ['Spot width along the axis (µm)',fwZ]],
 note:'A widefield objective collects light from the whole thickness of the sample, so each slice of a stack carries a haze from every other plane; in a thick sample that haze can outweigh the object. A confocal pinhole rejects it, and the thickness of the section it keeps grows with the pinhole, roughly in proportion above one Airy unit. Closing the pinhole below one Airy unit removes little extra haze and throws away photons quickly, which is why one Airy unit is the usual compromise. In a thin sample widefield with deconvolution often beats confocal, because it wastes no light.',
 plots:[plot('Contrast and photons against the pinhole','Pinhole (Airy units)','Value',(()=>{const ps=[.2,.5,.8,1,1.5,2,3,4];
   return [['Share that is the object (%)',ps,ps.map(q=>{const sz2=Math.max(.6,q)*fwZ/2.3548/dz,
     b=blur3(t,n,nz,sxy,sz2),a2=blur3(ballsIn(n,nz,[balls[0]],true),n,nz,sxy,sz2),
     s1=slice(b,n,mid),s2=slice(a2,n,mid);
    return 100*mean(Array.from(s2).filter((v,i)=>objMask[i]))/(mean(Array.from(s1).filter((v,i)=>objMask[i]))||1);})],
    ['Photons kept (%)',ps,ps.map(q=>100*QSeq.mi.pinholeLight(q))],['This pinhole',[p.pin,p.pin],[0,100],'dash']];})(),{ymin:0}),
  plot('Brightness along a line through the object','x (µm)','Counts',[['This picture',idx(n).map(j=>j*px),idx(n).map(j=>im[Math.round(n/2)*n+j])],['Offset',[0,(n-1)*px],[100,100],'dash']],{})],
 maps:[show('What is recorded',im,n,px,{}),show('The object alone',alone,n,px,{})]};});

E('three-dimensional-deconvolution','Restoring a stack','','Deconvolution in three dimensions pushes the out-of-focus light back where it came from, and improves the axial view most of all.',
 'its#:Iterations:20:0:80;na:Numerical aperture:1.2:0.4:1.49;dz:Step in depth (nm):200:100:600;px:Pixel in the sample (nm):100:40:250;ph#:Photons:800:50:5000;rad:Radius of the objects (µm):0.5:0.2:1.5;n#:Picture size:48:32:72;S#:Random seed:1:1:999',p=>{
 const r=rng(p.S),n=p.n,px=p.px/1000,dz=p.dz/1000,lam=.52,ni=1.33,
  fwXY=.51*lam/p.na,fwZ=1.77*ni*lam/(p.na*p.na),nz=24,
  sxy=fwXY/2.3548/px,sz=fwZ/2.3548/dz;
 const balls=[{z:nz/2,y:n/2,x:n/2-p.rad/px*1.3,r:p.rad/px,w:1,az:dz/px},
  {z:nz/2,y:n/2,x:n/2+p.rad/px*1.3,r:p.rad/px,w:1,az:dz/px},
  {z:nz/2+p.rad/dz*1.6,y:n/2,x:n/2,r:p.rad/px,w:1,az:dz/px}];
 const truth=ballsIn(n,nz,balls,true),bl=blur3(truth,n,nz,sxy,sz),mx=peak(bl)||1;
 const meas=vol(n,nz);for(let i=0;i<meas.length;i++){const ph=bl[i]/mx*p.ph+15;meas[i]=Math.max(.1,ph+Math.sqrt(ph+4)*r.normal());}
 /* Richardson–Lucy in three dimensions, with the blur applied by the same separable filter */
 let est=Float64Array.from(meas);
 for(let it=0;it<p.its;it++){const fwd=blur3(est,n,nz,sxy,sz),ratio=new Float64Array(est.length);
  for(let i=0;i<est.length;i++)ratio[i]=meas[i]/Math.max(1e-6,fwd[i]);
  const back=blur3(ratio,n,nz,sxy,sz);for(let i=0;i<est.length;i++)est[i]*=back[i];}
 const sc=a=>{const m=peak(a)||1;return Float64Array.from(a,v=>v/m);};
 const tS=sc(truth),mS=sc(meas),eS=sc(est);
 const errOf=a=>{let s2=0;for(let i=0;i<a.length;i++)s2+=(a[i]-tS[i])**2;return Math.sqrt(s2/a.length);};
 const widthZ=a=>{const pr=idx(nz).map(z=>V(a,n,z,Math.round(n/2),Math.round(n/2-p.rad/px*1.3)));
  const pk=peak(pr),mid=pr.indexOf(pk);let x=mid,y=mid;while(x>0&&pr[x]>pk/2)x--;while(y<nz-1&&pr[y]>pk/2)y++;return (y-x)*dz*1000;};
 const totals=[sum(Array.from(meas)),sum(Array.from(est))];
 return {metrics:[['Iterations',p.its],['Error of the recorded stack',errOf(mS)],['Error after restoring',errOf(eS)],
  ['Improvement',errOf(mS)/Math.max(1e-9,errOf(eS))],
  ['Width of an object along the axis, recorded (nm)',widthZ(mS)],['after restoring (nm)',widthZ(eS)],
  ['True width along the axis (nm)',2*p.rad*1000],
  ['Total counts, recorded',totals[0]],['after restoring',totals[1]],['Change in the total (%)',100*(totals[1]/totals[0]-1)],
  ['Spot width along the axis (nm)',fwZ*1000]],
 note:'A three dimensional restoration uses the whole stack at once, so light that was spread into neighbouring planes is returned to its plane rather than merely sharpened within each slice. That is why a stack deconvolved slice by slice barely improves and a proper three dimensional restoration can halve the axial width. It needs the stack to be sampled finely enough in depth, since the algorithm cannot invent planes it was not given, and it needs the point spread function of the actual lens, immersion and depth, which changes with how deep into the sample the plane sits.',
 plots:[plot('Error against iterations','Iterations','Error',(()=>{const its=[0,2,5,10,20,40],out=[];let e=Float64Array.from(meas),last=0;
   for(const k of its){for(let it=last;it<k;it++){const fwd=blur3(e,n,nz,sxy,sz),ra=new Float64Array(e.length);
     for(let i=0;i<e.length;i++)ra[i]=meas[i]/Math.max(1e-6,fwd[i]);
     const bk=blur3(ra,n,nz,sxy,sz);for(let i=0;i<e.length;i++)e[i]*=bk[i];}
    last=k;out.push(errOf(sc(e)));}
   return [['After restoring',its,out],['Recorded',[0,40],[errOf(mS),errOf(mS)],'dash']];})(),{}),
  plot('Along the axis through one object','Depth (µm)','Brightness',(()=>{const col=Math.round(n/2-p.rad/px*1.3);
   return [['Truth',idx(nz).map(z=>z*dz),idx(nz).map(z=>V(tS,n,z,Math.round(n/2),col))],
    ['Recorded',idx(nz).map(z=>z*dz),idx(nz).map(z=>V(mS,n,z,Math.round(n/2),col))],
    ['Restored',idx(nz).map(z=>z*dz),idx(nz).map(z=>V(eS,n,z,Math.round(n/2),col))]];})(),{})],
 maps:[map('Side view, recorded','x (µm)','Depth (µm)',idx(n).map(j=>j*px),idx(nz).map(z=>z*dz),sideView(mS,n,nz,Math.round(n/2)),{}),
  map('Side view, restored','x (µm)','Depth (µm)',idx(n).map(j=>j*px),idx(nz).map(z=>z*dz),sideView(eS,n,nz,Math.round(n/2)),{})]};});

E('projections','What a projection throws away','','A maximum projection makes a beautiful picture and a poor measurement: it keeps the brightest voxel and discards how much there was.',
 'kind:Projection=Maximum|Sum|Middle slice;spread:Spread of the objects in depth (µm):3:0:10;rad:Radius of the objects (µm):0.5:0.2:1.5;m#:Objects:14:3:30;dz:Step in depth (nm):300:100:800;px:Pixel in the sample (nm):100:40:250;ph#:Photons:600:50:3000;n#:Picture size:96:48:128;S#:Random seed:1:1:999',p=>{
 const r=rng(p.S),n=p.n,px=p.px/1000,dz=p.dz/1000,nz=Math.max(12,Math.min(40,Math.round((p.spread+3)/dz))),
  lam=.52,na=1.2,ni=1.33,sxy=.51*lam/na/2.3548/px,sz=1.77*ni*lam/(na*na)/2.3548/dz;
 /* the objects hold different amounts, so a reading can be set against the amount */
 const balls=idx(p.m).map(()=>({z:nz/2+(r()-.5)*p.spread/dz,y:6+r()*(n-12),x:6+r()*(n-12),r:p.rad/px,w:.25+.75*r(),az:dz/px}));
 const truth=ballsIn(n,nz,balls,true),bl=blur3(truth,n,nz,sxy,sz),mx=peak(bl)||1;
 const st=vol(n,nz);for(let i=0;i<st.length;i++){const ph=bl[i]/mx*p.ph+15;st[i]=ph+Math.sqrt(ph+4)*r.normal();}
 const mp=maxProj(st,n,nz),sp=sumProj(st,n,nz),ms=slice(st,n,Math.round(nz/2));
 const got=p.kind==='Maximum'?mp:p.kind==='Sum'?sp:ms;
 /* the true amount in each object, and what each projection reports for it */
 /* the true amount is the light the object itself holds, before any blurring moved it about */
 const trueTot=balls.map(b=>{let s2=0;for(let z=0;z<nz;z++)for(let i=0;i<n;i++)for(let j=0;j<n;j++){
  const d=Math.hypot((z-b.z)*(dz/px),i-b.y,j-b.x);if(d<=b.r+1.5)/* with the soft edge */s2+=truth[(z*n+i)*n+j]/mx*p.ph;}return s2;});
 /* read each object with the background of that projection taken off, as any real measurement would */
 const bgOf=im=>median(Array.from(im));
 const readOf=(im,b,bg)=>{let s2=0,c=0;for(let i=0;i<n;i++)for(let j=0;j<n;j++){if(Math.hypot(i-b.y,j-b.x)<=b.r){s2+=im[i*n+j]-bg;c++;}}return {sum:s2,mean:s2/c};};
 const bgG=bgOf(got),bgS=bgOf(sp);
 /* objects that lie over a neighbour cannot be read apart in any projection, so they are left out of the fit */
 const clear=balls.map((b,i)=>balls.every((c,j)=>j===i||Math.hypot(b.y-c.y,b.x-c.x)>b.r+c.r+2*sxy));
 const kept=balls.filter((b,i)=>clear[i]),trueK=trueTot.filter((v,i)=>clear[i]);
 const got2=kept.map(b=>readOf(got,b,bgG)),sums=kept.map(b=>readOf(sp,b,bgS));
 const enough=kept.length>2;
 const fitS=enough?fitLine(trueK,sums.map(q=>q.sum)):{a:NaN,b:NaN},fitG=enough?fitLine(trueK,got2.map(q=>q.sum)):{a:NaN,b:NaN};
 const spreadOf=a=>a.length?sd(a)/mean(a):NaN;
 const overlaps=(()=>{let c=0;for(let a=0;a<balls.length;a++)for(let b=a+1;b<balls.length;b++)
  if(Math.hypot(balls[a].y-balls[b].y,balls[a].x-balls[b].x)<balls[a].r+balls[b].r)c++;return c;})();
 return {metrics:[['Projection',p.kind],['Objects',p.m],['Objects that overlap when seen from above',overlaps],
  ['Slices in the stack',nz],['Spread of the objects in depth (µm)',p.spread],
  ['Does the reading follow the true amount? (slope)',enough?fitG.b:'too few objects clear of their neighbours'],
  ['The same for a sum projection',enough?fitS.b:'too few objects clear of their neighbours'],
  ['Scatter of the reading around the line (%)',enough?100*spreadOf(got2.map((q,i)=>q.sum/Math.max(1e-9,trueK[i]))):'too few objects clear of their neighbours'],
  ['for a sum projection (%)',enough?100*spreadOf(sums.map((q,i)=>q.sum/Math.max(1e-9,trueK[i]))):'too few objects clear of their neighbours'],
  ['Objects read apart from their neighbours',kept.length],
  ['Brightest voxel in the stack',peak(st)],['Noise added by summing (times)',Math.sqrt(nz)]],
 note:'A sum projection adds every slice, so the total brightness of an object is kept and quantity can be measured from it, at the price of adding the noise and the haze of every empty slice as well. A maximum projection keeps only the brightest voxel of each column, which hides the noise and makes a clear picture, but the number it reports depends on the brightest point rather than the amount, and two objects above one another merge into one. Figures may use maximum projections; measurements should be made in the stack itself, or on a sum.',
 plots:[plot('What the projection reports against the true amount','True amount (photons)','Reported',(()=>enough?[['This projection',trueK,got2.map(q=>q.sum),'dots'],['Sum projection',trueK,sums.map(q=>q.sum),'dots'],['Straight line through the sums',[0,peak(trueK)],[fitS.a,fitS.a+fitS.b*peak(trueK)],'dash']]:[['Every object lies over a neighbour',[0,1],[0,0]]])(),{}),
  plot('Brightness along the same line in each projection','x (µm)','Counts',[['Maximum',idx(n).map(j=>j*px),idx(n).map(j=>mp[Math.round(n/2)*n+j])],['Sum divided by the slices',idx(n).map(j=>j*px),idx(n).map(j=>sp[Math.round(n/2)*n+j]/nz)],['Middle slice',idx(n).map(j=>j*px),idx(n).map(j=>ms[Math.round(n/2)*n+j])]],{})],
 maps:[show('Maximum projection',mp,n,px,{}),show('Sum projection',sp,n,px,{})]};});

E('volumes-and-surfaces','Volumes and surfaces from voxels','','A volume is a count of voxels times the voxel size, and it is reliable. A surface area counted the same way is not.',
 'rad:True radius (µm):1:0.3:3;dz:Step in depth (nm):300:100:1000;px:Pixel in the sample (nm):100:40:300;thr:Threshold (% of the peak):50:20:80;na:Numerical aperture:1.2:0.4:1.49;ph#:Photons:800:50:5000;n#:Picture size:48:32:72;S#:Random seed:1:1:999',p=>{
 const r=rng(p.S),n=p.n,px=p.px/1000,dz=p.dz/1000,lam=.52,ni=1.33,nz=Math.max(12,Math.min(40,Math.round(4*p.rad/dz))),
  sxy=.51*lam/p.na/2.3548/px,sz=1.77*ni*lam/(p.na*p.na)/2.3548/dz;
 const b={z:nz/2,y:n/2,x:n/2,r:p.rad/px,w:1,az:dz/px};
 const truth=ballsIn(n,nz,[b],false),bl=blur3(truth,n,nz,sxy,sz),mx=peak(bl)||1;
 const st=vol(n,nz);for(let i=0;i<st.length;i++){const ph=bl[i]/mx*p.ph+15;st[i]=ph+Math.sqrt(ph+4)*r.normal();}
 const th=15+p.ph*p.thr/100,mask=new Uint8Array(st.length);for(let i=0;i<st.length;i++)mask[i]=st[i]>th?1:0;
 const voxVol=px*px*dz,count=sum(Array.from(mask)),volMeas=count*voxVol,volTrue=4/3*PI*p.rad**3;
 /* the surface counted as the faces between object and background */
 let faces=0;for(let z=0;z<nz;z++)for(let i=0;i<n;i++)for(let j=0;j<n;j++){if(!mask[(z*n+i)*n+j])continue;
  const nb=[[1,0,0],[-1,0,0],[0,1,0],[0,-1,0],[0,0,1],[0,0,-1]];
  for(const [a,c,d] of nb){const zz=z+a,ii=i+c,jj=j+d;
   if(zz<0||ii<0||jj<0||zz>=nz||ii>=n||jj>=n||!mask[(zz*n+ii)*n+jj])faces+=(a?px*px:(c?px*dz:px*dz));}}
 const surfTrue=4*PI*p.rad*p.rad,surfCorr=faces*2/3; /* the usual correction for a staircase surface */
 const radFromVol=Math.cbrt(volMeas*3/(4*PI));
 return {metrics:[['True radius (µm)',p.rad],['Radius from the volume (µm)',radFromVol],
  ['True volume (µm³)',volTrue],['Volume measured (µm³)',volMeas],['Error of the volume (%)',100*(volMeas/volTrue-1)],
  ['Voxels in the object',count],['Size of one voxel (µm³)',voxVol],
  ['True surface area (µm²)',surfTrue],['Area counted from the faces (µm²)',faces],
  ['Error of that area (%)',100*(faces/surfTrue-1)],['After the two thirds correction (%)',100*(surfCorr/surfTrue-1)],
  ['Shape of the voxel, depth over width',dz/px]],
 note:'A volume is a count, so it is robust: the only large error comes from the threshold, which moves the boundary by a fraction of the blur and changes the volume by three times that fraction. A surface area counted from the faces of the voxels is about one and a half times the true area for a smooth object, because a staircase is longer than the diagonal it follows, and the error does not shrink as the voxels get smaller. Surfaces should be measured from a triangulated mesh fitted to the boundary, and the voxel shape must be given to the mesh, since voxels in a stack are rarely cubes.',
 plots:[plot('Error of the volume against the threshold','Threshold (% of the peak)','Error of the volume (%)',(()=>{const ts=lin(20,80,13);
   return [['Error',ts,ts.map(q=>{const t2=15+p.ph*q/100;let c=0;for(let i=0;i<st.length;i++)if(st[i]>t2)c++;
    return 100*(c*voxVol/volTrue-1);})],['No error',[20,80],[0,0],'dash'],['Used here',[p.thr,p.thr],[-60,60],'dash']];})(),{}),
  plot('Error against the size of the voxel','Voxels across the object','Error (%)',(()=>{const ks=[4,6,8,12,16,24],outV=[],outS=[];
   for(const k of ks){const px2=2*p.rad/k,n2=Math.max(16,Math.min(64,Math.round(4*p.rad/px2))),nz2=n2,
     b2={z:nz2/2,y:n2/2,x:n2/2,r:p.rad/px2,w:1,az:1},tt=ballsIn(n2,nz2,[b2],false);
    let c=0,f=0;for(let z=0;z<nz2;z++)for(let i=0;i<n2;i++)for(let j=0;j<n2;j++){if(!tt[(z*n2+i)*n2+j])continue;c++;
     for(const [a,d,e] of [[1,0,0],[-1,0,0],[0,1,0],[0,-1,0],[0,0,1],[0,0,-1]]){const zz=z+a,ii=i+d,jj=j+e;
      if(zz<0||ii<0||jj<0||zz>=nz2||ii>=n2||jj>=n2||!tt[(zz*n2+ii)*n2+jj])f++;}}
    outV.push(100*(c*px2**3/volTrue-1));outS.push(100*(f*px2*px2/surfTrue-1));}
   return [['Volume',ks,outV],['Surface from the faces',ks,outS],['No error',[4,24],[0,0],'dash']];})(),{})],
 maps:[map('Side view','x (µm)','Depth (µm)',idx(n).map(j=>j*px),idx(nz).map(z=>z*dz),sideView(st,n,nz,Math.round(n/2)),{}),
  map('The mask, side view','x (µm)','Depth (µm)',idx(n).map(j=>j*px),idx(nz).map(z=>z*dz),sideView(Float64Array.from(mask),n,nz,Math.round(n/2)),{})]};});

E('segmentation-in-three-dimensions','Segmenting in three dimensions','','An object cut into slices and separated slice by slice comes back as a pile of pieces. The same work done in the volume keeps it whole.',
 'way:Method=In the volume|Slice by slice;m#:Objects:8:2:20;rad:Radius (µm):0.8:0.3:2;touch:How close they sit:1.5:0.8:2;dz:Step in depth (nm):300:100:800;px:Pixel in the sample (nm):120:50:300;ph#:Photons:600:50:3000;n#:Picture size:48:32:64;S#:Random seed:1:1:999',p=>{
 const r=rng(p.S),n=p.n,px=p.px/1000,dz=p.dz/1000,nz=20,lam=.52,na=1.2,ni=1.33,
  sxy=.51*lam/na/2.3548/px,sz=1.77*ni*lam/(na*na)/2.3548/dz,R=p.rad/px;
 const balls=[];let tries=0;
 while(balls.length<p.m&&tries++<2000){const z=R*px/dz+1+r()*(nz-2*R*px/dz-2),y=R+2+r()*(n-2*R-4),x=R+2+r()*(n-2*R-4);
  if(balls.some(b=>Math.hypot((b.z-z)*dz/px,b.y-y,b.x-x)<2*R*p.touch))continue;
  balls.push({z,y,x,r:R,w:1,az:dz/px});}
 const truth=ballsIn(n,nz,balls,false),bl=blur3(ballsIn(n,nz,balls,true),n,nz,sxy,sz),mx=peak(bl)||1;
 const st=vol(n,nz);for(let i=0;i<st.length;i++){const ph=bl[i]/mx*p.ph+15;st[i]=ph+Math.sqrt(ph+4)*r.normal();}
 const mask=new Uint8Array(st.length);const th=15+p.ph*.4;for(let i=0;i<st.length;i++)mask[i]=st[i]>th?1:0;
 let pieces=0,merged=0;
 if(p.way==='Slice by slice'){/* each slice is labelled on its own, as a careless pipeline would */
  for(let z=0;z<nz;z++){const m2=new Uint8Array(n*n);for(let i=0;i<n*n;i++)m2[i]=mask[z*n*n+i];
   const {k}=label(m2,n);pieces+=k;}
 }else{/* one labelling of the whole volume, by flood fill in three dimensions */
  const L=new Int32Array(st.length);let k=0;const st2=[];
  for(let s=0;s<st.length;s++){if(!mask[s]||L[s])continue;k++;st2.length=0;st2.push(s);L[s]=k;
   while(st2.length){const q=st2.pop(),z=Math.floor(q/(n*n)),i=Math.floor((q%(n*n))/n),j=q%n;
    for(const [a,c,d] of [[1,0,0],[-1,0,0],[0,1,0],[0,-1,0],[0,0,1],[0,0,-1]]){const zz=z+a,ii=i+c,jj=j+d;
     if(zz<0||ii<0||jj<0||zz>=nz||ii>=n||jj>=n)continue;const w=(zz*n+ii)*n+jj;
     if(mask[w]&&!L[w]){L[w]=k;st2.push(w);}}}}
  pieces=k;
  /* objects that were joined to another */
  const own=new Map();balls.forEach((b,q)=>{const key=L[(Math.round(b.z)*n+Math.round(b.y))*n+Math.round(b.x)];
   own.set(q,key);});
  const byLabel=new Map();own.forEach(v=>byLabel.set(v,(byLabel.get(v)||0)+1));
  merged=Array.from(byLabel.values()).filter(v=>v>1).reduce((a,v)=>a+v,0);}
 const volTrue=4/3*PI*p.rad**3,voxVol=px*px*dz;
 const volMeas=sum(Array.from(mask))*voxVol/Math.max(1,balls.length);/* those that fitted into the picture */
 return {metrics:[['Method',p.way],['Objects drawn',balls.length],['Pieces found',pieces],
  ['Pieces per object',pieces/Math.max(1,balls.length)],
  ['Objects joined to a neighbour',merged],['Slices in the stack',nz],
  ['Volume of one object, true (µm³)',volTrue],['measured (µm³)',volMeas],
  ['Error of the volume (%)',100*(volMeas/volTrue-1)],
  ['Slices across one object',2*p.rad/dz]],
 note:'A labelling in three dimensions joins voxels that touch across the slices as well as within them, so a sphere spanning ten slices is one object. Labelling slice by slice and then matching the pieces afterwards is error prone, and reports as many objects as there are slices through them. The same applies to filters and to the watershed: a three dimensional structuring element and a three dimensional distance transform are needed, and because voxels are not cubes the distance along the axis must be scaled by the ratio of the step to the pixel.',
 plots:[plot('Pieces found against the method','Slices across one object','Pieces found',(()=>{const ds=[100,200,300,500,800];
   return [['Slice by slice',ds.map(q=>2*p.rad/(q/1000)),ds.map(q=>{let c=0;const dz2=q/1000,nz2=Math.max(8,Math.min(40,Math.round(nz*dz/dz2)));
    const bb=balls.map(b=>({...b,z:b.z*dz/dz2,az:dz2/px})),b2=blur3(ballsIn(n,nz2,bb,true),n,nz2,sxy,1.77*ni*lam/(na*na)/2.3548/dz2),m2=peak(b2)||1;
    for(let z=0;z<nz2;z++){const s2=new Uint8Array(n*n);for(let i=0;i<n*n;i++)s2[i]=b2[z*n*n+i]/m2*p.ph+15>th?1:0;
     c+=label(s2,n).k;}return c;})],
    ['Objects drawn',[2*p.rad/(.8),2*p.rad/.1],[balls.length,balls.length],'dash']];})(),{}),
  plot('Brightness along the axis through one object','Depth (µm)','Counts',[['Measured',idx(nz).map(z=>z*dz),idx(nz).map(z=>V(st,n,z,Math.round(balls[0].y),Math.round(balls[0].x)))],['Threshold',[0,(nz-1)*dz],[th,th],'dash']],{})],
 maps:[map('Side view','x (µm)','Depth (µm)',idx(n).map(j=>j*px),idx(nz).map(z=>z*dz),sideView(st,n,nz,Math.round(balls[0].y)),{}),
  show('Middle slice',slice(st,n,Math.round(nz/2)),n,px,{})]};});

E('registration-rigid','Lining two pictures up','','Two channels, two time points or two lenses never agree to the pixel. A shift found from the whole picture agrees to a small fraction of one.',
 'dy:True shift across (pixels):3.4:-10:10;dx:True shift along (pixels):-2.7:-10:10;rot:Rotation (°):0:0:10;ph#:Photons:500:50:3000;diff:How different the two channels look (%):30:0:100;m#:Objects:25:5:80;n#:Picture size:128:64:160;S#:Random seed:1:1:999',p=>{
 const r=rng(p.S),n=1<<Math.round(Math.log2(p.n)),s=scene('Beads',n,{m:p.m},rng(p.S)),psf=gaussPSF(n,1.4),
  A0=apply(convF(s.t,psf),v=>Math.max(0,v)),mx=peak(A0)||1;
 /* the second channel: the same objects, shifted, a little rotated, and partly different */
 const t2=img(n),c=(n-1)/2,co=Math.cos(p.rot*PI/180),si=Math.sin(p.rot*PI/180);
 s.obj.forEach((o,q)=>{const yy=o.y-c,xx=o.x-c,y2=c+yy*co-xx*si+p.dy,x2=c+yy*si+xx*co+p.dx;
  const w=r()<p.diff/100?r()*.6:1;if(w>0&&y2>1&&x2>1&&y2<n-2&&x2<n-2){const i=Math.floor(y2),j=Math.floor(x2),fy=y2-i,fx=x2-j;
   t2[i*n+j]+=w*(1-fy)*(1-fx);t2[i*n+j+1]+=w*(1-fy)*fx;t2[(i+1)*n+j]+=w*fy*(1-fx);t2[(i+1)*n+j+1]+=w*fy*fx;}});
 const B0=apply(convF(t2,psf),v=>Math.max(0,v)),mb=peak(B0)||1;
 const A=camera(apply(A0,v=>v/mx*p.ph+15),r,{g:1,read:2,off:100}),B=camera(apply(B0,v=>v/mb*p.ph+15),r,{g:1,read:2,off:100});
 const whole=xcorrShift(A,B);
 /* the shift found by matching the objects instead, which also gives a rotation */
 const spA=localMax(blur(apply(A,v=>v-100),n,1),n,3,peak(apply(A,v=>v-100))*.3),
  spB=localMax(blur(apply(B,v=>v-100),n,1),n,3,peak(apply(B,v=>v-100))*.3);
 const pairs=[];spA.forEach(q=>{let b=null,bd=1e9;spB.forEach(z=>{const d=Math.hypot(q[0]+p.dy-z[0],q[1]+p.dx-z[1]);if(d<bd){bd=d;b=z;}});
  if(b&&bd<4)pairs.push([q,b]);});
 const fromSpots=pairs.length?[mean(pairs.map(q=>q[1][0]-q[0][0])),mean(pairs.map(q=>q[1][1]-q[0][1]))]:[NaN,NaN];
 /* refine the whole picture answer to a fraction of a pixel, by trying small offsets */
 const refine=(()=>{let best=[-1e18,whole[0],whole[1]];
  for(let a=-10;a<=10;a++)for(let b=-10;b<=10;b++){const yy=whole[0]+a/10,xx=whole[1]+b/10,
    sh=shiftIm(B,n,-yy,-xx),v=corr(A,sh);if(v>best[0])best=[v,yy,xx];}
  return best;})();
 const before=corr(A,B),after=corr(A,shiftIm(B,n,-refine[1],-refine[2]));
 return {metrics:[['Shift put in, across (pixels)',p.dy],['along',p.dx],
  ['Found from the whole picture, across',whole[0]],['along',whole[1]],
  ['After refining, across',refine[1]],['along',refine[2]],
  ['Error of the refined shift (pixels)',Math.hypot(refine[1]-p.dy,refine[2]-p.dx)],
  ['Found by matching the objects, across',fromSpots[0]],['along',fromSpots[1]],
  ['Objects matched',pairs.length],
  ['Correlation before lining up',before],['after',after]],
 note:'Rigid registration finds a shift, and sometimes a rotation, that lines one picture up with another. The phase correlation of the two Fourier transforms gives the whole-pixel shift in one step and is insensitive to differences in brightness, after which a small search over sub-pixel offsets brings the error well below a pixel. For two colour channels the shift is a property of the optics, so it should be measured once on beads visible in both channels and applied to the data, rather than estimated from the biological structures, which may genuinely differ between channels.',
 plots:[plot('Correlation against the offset tried','Offset across (pixels)','Correlation',(()=>{const ds=lin(p.dy-6,p.dy+6,25);
   return [['Correlation',ds,ds.map(q=>corr(A,shiftIm(B,n,-q,-refine[2])))],['True shift',[p.dy,p.dy],[low(ds.map(q=>corr(A,shiftIm(B,n,-q,-refine[2])))),1],'dash']];})(),{}),
  plot('Where the matched objects moved','Shift across (pixels)','Shift along (pixels)',[['Pairs',pairs.map(q=>q[1][0]-q[0][0]),pairs.map(q=>q[1][1]-q[0][1]),'dots'],['Truth',[p.dy],[p.dx],'dots']],{})],
 maps:[show('Channel one',A,n,.065,{}),show('Channel two after lining up',shiftIm(B,n,-refine[1],-refine[2]),n,.065,{})]};});

E('registration-elastic','Warping one picture onto another','','A warp can line up anything, which is the danger: it will also line up things that do not correspond.',
 'warp:True warping (pixels):6:0:20;flex#:Control points across:6:2:10;stiff:Stiffness:0.5:0:3;ph#:Photons:500:50:3000;m#:Objects:40:10:120;n#:Picture size:128:64:160;S#:Random seed:1:1:999',p=>{
 const r=rng(p.S),n=1<<Math.round(Math.log2(p.n)),s=scene('Beads',n,{m:p.m},rng(p.S)),psf=gaussPSF(n,1.4);
 /* a smooth true warp, built from a few sine terms */
 const wy=(y,x)=>p.warp*Math.sin(2*PI*x/n)*Math.cos(PI*y/n),wx=(y,x)=>p.warp*Math.sin(PI*y/n)*.7;
 const t2=img(n);s.obj.forEach(o=>{const y2=o.y+wy(o.y,o.x),x2=o.x+wx(o.y,o.x);
  if(y2>1&&x2>1&&y2<n-2&&x2<n-2){const i=Math.floor(y2),j=Math.floor(x2),fy=y2-i,fx=x2-j;
   t2[i*n+j]+=(1-fy)*(1-fx);t2[i*n+j+1]+=(1-fy)*fx;t2[(i+1)*n+j]+=fy*(1-fx);t2[(i+1)*n+j+1]+=fy*fx;}});
 const A0=apply(convF(s.t,psf),v=>Math.max(0,v)),B0=apply(convF(t2,psf),v=>Math.max(0,v)),
  ma=peak(A0)||1,mb=peak(B0)||1,
  A=camera(apply(A0,v=>v/ma*p.ph+15),r,{g:1,read:2,off:100}),B=camera(apply(B0,v=>v/mb*p.ph+15),r,{g:1,read:2,off:100});
 /* a warp estimated on a grid of control points: each one takes the local shift by correlation */
 const K=p.flex,step=Math.floor(n/K),ctrl=[];
 /* each control point takes the shift of a patch around it, found by cross-correlation */
 const PW=32,patch=(im,y0,x0)=>{const o=img(PW);let s2=0;
  for(let i=0;i<PW;i++)for(let j=0;j<PW;j++){const v=at(im,n,y0-PW/2+i,x0-PW/2+j)-100;o[i*PW+j]=v;s2+=v;}
  const mu=s2/(PW*PW);return apply(o,v=>v-mu);};
 const corrOf=(y0,x0,dy,dx)=>{let sa=0,sb=0,sab=0,saa=0,sbb=0,c=0;
  for(let i=-10;i<=10;i++)for(let j=-10;j<=10;j++){const u=at(A,n,y0+i,x0+j)-100,v=at(B,n,y0+i+dy,x0+j+dx)-100;
   sa+=u;sb+=v;sab+=u*v;saa+=u*u;sbb+=v*v;c++;}
  return (sab-sa*sb/c)/Math.sqrt(Math.max(1e-9,(saa-sa*sa/c)*(sbb-sb*sb/c)));};
 for(let a=0;a<K;a++)for(let b=0;b<K;b++){const y0=Math.round((a+.5)*step),x0=Math.round((b+.5)*step);
  const sh=xcorrShift(patch(A,y0,x0),patch(B,y0,x0));
  let dy=sh[0],dx=sh[1];
  if(Math.hypot(dy,dx)>PW/2-2){dy=0;dx=0;}
  ctrl.push({y:y0,x:x0,dy,dx,c:corrOf(y0,x0,dy,dx)});}
 const mdy=mean(ctrl.map(q=>q.dy)),mdx=mean(ctrl.map(q=>q.dx));
 ctrl.forEach(q=>{q.dy=(q.dy+p.stiff*mdy)/(1+p.stiff);q.dx=(q.dx+p.stiff*mdx)/(1+p.stiff);});
 const warpOf=(y,x)=>{let wsum=0,sy=0,sx=0;for(const q of ctrl){const d=Math.hypot(q.y-y,q.x-x)+1e-6,w=1/(d*d);
  wsum+=w;sy+=w*q.dy;sx+=w*q.dx;}return [sy/wsum,sx/wsum];};
 const corrected=(()=>{const o=img(n);for(let i=0;i<n;i++)for(let j=0;j<n;j++){const [dy,dx]=warpOf(i,j);
  o[i*n+j]=at(B,n,Math.round(i+dy),Math.round(j+dx));}return o;})();
 /* the test: landmarks that were not used to fit the warp */
 const marks=idx(12).map(()=>[6+r()*(n-12),6+r()*(n-12)]);
 const errBefore=Math.sqrt(mean(marks.map(([y,x])=>wy(y,x)**2+wx(y,x)**2))),
  errAfter=Math.sqrt(mean(marks.map(([y,x])=>{const [dy,dx]=warpOf(y,x);return (wy(y,x)-dy)**2+(wx(y,x)-dx)**2;})));
 return {metrics:[['True warping (pixels)',p.warp],['Control points',ctrl.length],
  ['Correlation before',corr(A,B)],['after warping',corr(A,corrected)],
  ['Error at the test landmarks, before (pixels)',errBefore],['after (pixels)',errAfter],
  ['Improvement at the landmarks',errBefore/Math.max(1e-9,errAfter)],
  ['Largest shift asked of the warp (pixels)',peak(ctrl.map(q=>Math.hypot(q.dy,q.dx)))],
  ['Worst correlation of a control point',low(ctrl.map(q=>q.c))],['Stiffness',p.stiff]],
 note:'An elastic registration has as many free parameters as control points, so with enough of them the correlation between two pictures can always be made high, whether or not the structures correspond. Two safeguards are needed. The first is stiffness, which keeps neighbouring control points moving together and prevents folds. The second is a test on landmarks that were not used in the fit: the correlation itself must never be the measure of success, since it is exactly what was maximised. A warp should be plotted as a grid, where folds and wild vectors are obvious at a glance.',
 plots:[plot('The warp, as it was found','x (pixels)','y (pixels)',(()=>{const out=[];
   for(const q of ctrl)out.push(['',[q.x,q.x+q.dx*2],[q.y,q.y+q.dy*2]]);
   out.push(['Control points',ctrl.map(q=>q.x),ctrl.map(q=>q.y),'dots']);return out;})(),{}),
  plot('Error at the landmarks against stiffness','Stiffness','Error (pixels)',(()=>{const ss=[0,.25,.5,1,2,3];
   return [['After warping',ss,ss.map(q=>{const c2=ctrl.map(z=>({...z,dy:(z.dy*(1+p.stiff)-p.stiff*mdy+q*mdy)/(1+q),dx:(z.dx*(1+p.stiff)-p.stiff*mdx+q*mdx)/(1+q)}));
    const w2=(y,x)=>{let ws=0,sy=0,sx=0;for(const z of c2){const d=Math.hypot(z.y-y,z.x-x)+1e-6,w=1/(d*d);ws+=w;sy+=w*z.dy;sx+=w*z.dx;}return [sy/ws,sx/ws];};
    return Math.sqrt(mean(marks.map(([y,x])=>{const [dy,dx]=w2(y,x);return (wy(y,x)+dy)**2+(wx(y,x)+dx)**2;})));})],
    ['Before warping',[0,3],[errBefore,errBefore],'dash']];})(),{})],
 maps:[show('Picture one',A,n,.065,{}),show('Picture two after warping',corrected,n,.065,{})]};});

E('stitching-tiles','Stitching a mosaic','','Large fields are built from overlapping tiles. Too little overlap and the seams drift; too much and most of the sample is imaged twice.',
 'ov:Overlap between tiles (%):10:0:40;tiles#:Tiles across:4:2:6;jit:Error of the stage per move (pixels):2:0:10;ph#:Photons:400:50:3000;shade:Fall-off at the edge of a tile (%):25:0:60;dens:Objects per tile:15:5:150;n#:Tile size:96:64:128;S#:Random seed:1:1:999',p=>{
 const r=rng(p.S),n=1<<Math.round(Math.log2(p.n)),K=p.tiles,ov=Math.round(n*p.ov/100),stepT=n-ov,
  W=stepT*(K-1)+n;
 /* one large sample, from which the tiles are cut */
 const big=new Float64Array(W*W);const m=p.dens*K*K;
 for(let q=0;q<m;q++){const y=3+r()*(W-6),x=3+r()*(W-6);
  for(let i=-4;i<=4;i++)for(let j=-4;j<=4;j++){const yy=Math.round(y)+i,xx=Math.round(x)+j;
   if(yy<0||xx<0||yy>=W||xx>=W)continue;big[yy*W+xx]+=Math.exp(-(i*i+j*j)/(2*1.6*1.6));}}
 /* each tile is cut with a stage error, and darkens towards its edges */
 const truePos=[],tilesArr=[];
 for(let a=0;a<K;a++)for(let b=0;b<K;b++){const ey=Math.round(a*stepT+p.jit*r.normal()),ex=Math.round(b*stepT+p.jit*r.normal());
  const y0=clamp(ey,0,W-n),x0=clamp(ex,0,W-n),t=img(n);
  for(let i=0;i<n;i++)for(let j=0;j<n;j++){const sh=1-p.shade/100*((Math.hypot(i-(n-1)/2,j-(n-1)/2)/(n/2))**2);
   t[i*n+j]=big[(y0+i)*W+x0+j]*Math.max(0,sh);}
  const mx=peak(t)||1;tilesArr.push(camera(apply(t,v=>v/mx*p.ph+15),r,{g:1,read:2,off:100}));
  truePos.push([y0,x0,a,b]);}
 /* the shift between neighbours, from the overlapping strips */
 /* the shift between the two strips, by a direct normalised correlation over whole-pixel shifts.
    A Fourier phase correlation is biased towards no shift at all when the strips are narrow,
    because the empty space around them lines up perfectly; this does not have that fault. */
 const seamShift=(TA,TB,ov2,maxS)=>{let best=[-2,0,0];
  for(let dy=-maxS;dy<=maxS;dy++)for(let dx=-maxS;dx<=maxS;dx++){
   let sa=0,sb=0,sab=0,saa=0,sbb=0,c=0;
   for(let i=Math.max(0,-dy);i<Math.min(n,n-dy);i++)for(let j=Math.max(0,-dx);j<Math.min(ov2,ov2-dx);j++){
    const u=TA[(i+dy)*n+(n-ov2+j+dx)],v=TB[i*n+j];sa+=u;sb+=v;sab+=u*v;saa+=u*u;sbb+=v*v;c++;}
   if(c<40)continue;
   const cv=(sab-sa*sb/c)/Math.sqrt(Math.max(1e-9,(saa-sa*sa/c)*(sbb-sb*sb/c)));
   if(cv>best[0])best=[cv,dy,dx];}
  return [best[1],best[2]];};
 const maxSearch=Math.max(3,Math.min(12,Math.round(3*p.jit)+3));
 const errs=[];
 for(let a=0;a<K;a++)for(let b=0;b+1<K;b++){const i1=a*K+b,i2=a*K+b+1;
  if(ov<8){errs.push(NaN);continue;}
  const sh=seamShift(tilesArr[i1],tilesArr[i2],ov,maxSearch);
  /* what the stage really did: the second tile is one step along, plus its error */
  const want=[truePos[i2][0]-truePos[i1][0],truePos[i2][1]-truePos[i1][1]-stepT];
  errs.push(Math.hypot(sh[0]-want[0],sh[1]-want[1]));}
 const good=errs.filter(v=>Number.isFinite(v));
 /* the mosaic, placed from the stage positions alone, and the share imaged twice */
 const twice=1-((stepT*(K-1)+n)**2)/(K*K*n*n);
 /* the later tile is laid over the earlier one: its dark edge meets a brighter part */
 const seam=(()=>{if(ov<2)return NaN;const L=j=>1-p.shade/100*((j-(n-1)/2)/(n/2))**2,ea=L(n-ov-1),eb=L(0);
  return 100*Math.abs(ea-eb)/((ea+eb)/2);})();
 return {metrics:[['Tiles',K*K],['Overlap (%)',p.ov],['Overlap (pixels)',ov],
  ['Error of the stage per move (pixels)',p.jit],
  ['Seams measured',good.length],['Error left at a seam (pixels)',good.length?mean(good):'the overlap is too small to match'],
  ['Worst seam (pixels)',good.length?peak(good):'the overlap is too small to match'],
  ['Share of the area imaged twice (%)',100*twice],
  ['Step between a tile and the next (pixels)',stepT],
  ['Brightness jump at a seam before shading correction (%)',Number.isFinite(seam)?seam:'no overlap'],
  ['Drift if the seams are not measured (pixels)',p.jit*Math.sqrt(K-1)]],
 note:'Ten per cent overlap is the usual choice: enough structure in the strip for the shift to be found, and only a fifth of the area imaged twice in a square grid. The shifts must then be solved together rather than chained, since chaining adds the error of each seam and the mosaic drifts across the field. Uneven illumination shows up as a grid of seams in the finished mosaic, which is why a flat-field correction must be applied to the tiles before they are blended, and the blend itself should fade across the overlap rather than cut.',
 plots:[plot('Error at the seams against the overlap','Overlap (%)','Error (pixels)',(()=>{const os=[10,15,20,25,30,40].filter(q=>Math.round(n*q/100)>=8);
   return [['Error',os,os.map(q=>{const ov2=Math.round(n*q/100);const st2=n-ov2;
    const out=[];for(let a=0;a<K;a++)for(let b=0;b+1<K;b++){
     const y1=clamp(Math.round(a*st2+p.jit*r.normal()),0,W-n),x1=clamp(Math.round(b*st2+p.jit*r.normal()),0,W-n),
      y2=clamp(Math.round(a*st2+p.jit*r.normal()),0,W-n),x2=clamp(Math.round((b+1)*st2+p.jit*r.normal()),0,W-n);
     const cut=(y0,x0)=>{const t=img(n);for(let i=0;i<n;i++)for(let j=0;j<n;j++)t[i*n+j]=big[clamp(y0+i,0,W-1)*W+clamp(x0+j,0,W-1)];return t;};
     const A2=cut(y1,x1),B2=cut(y2,x2);
     const sh=seamShift(A2,B2,ov2,maxSearch);out.push(Math.hypot(sh[0]-(y2-y1),sh[1]-(x2-x1-st2)));}
    return mean(out);})],['One pixel',[os[0]||10,40],[1,1],'dash'],['Used here',[p.ov,p.ov],[0,10],'dash']];})(),{}),
  plot('Brightness across two tiles at a seam','Pixel','Counts',[['Left tile',idx(n),idx(n).map(j=>tilesArr[0][Math.round(n/2)*n+j])],['Right tile',idx(n).map(j=>j+stepT),idx(n).map(j=>tilesArr[1][Math.round(n/2)*n+j])]],{})],
 maps:[show('One tile',tilesArr[0],n,.065,{})]};});

E('batches-and-blinding','Batches, blinding and the picture that was chosen','','The largest effects in many imaging experiments are the day, the dish and the person choosing which field to photograph.',
 'eff:True difference between the two groups (%):10:0:60;batch:Difference between days (%):25:0:100;design:Design=All of one group, then the other|Mixed within each day;pick:Fields chosen=At random|By eye, for the clearest;cells#:Cells per dish:60:10:400;dish#:Dishes per group per day:2:1:8;days#:Days:3:1:10;sc:Spread between cells (%):35:5:120;S#:Random seed:1:1:999',p=>{
 const r=rng(p.S);
 const run=()=>{const rows=[];
  for(let d=0;d<p.days;d++){const dayF=Math.max(.1,1+p.batch/100*r.normal());
   for(let g=0;g<2;g++){
    /* in the confounded design each group is imaged on its own days, so the day factor
       and the group are inseparable; in the mixed design both groups share every day */
    const split=p.design==='All of one group, then the other';
    if(split&&((g===0)!==(d<p.days/2)))continue;
    const useF=dayF;
    for(let w=0;w<p.dish;w++){const dishF=useF*(1+.08*r.normal()),vals=[];
     for(let c=0;c<p.cells;c++)vals.push(100*(g?1+p.eff/100:1)*dishF*(1+p.sc/100*r.normal()));
     /* choosing fields by eye keeps the cells that look most like what is expected */
     let use=vals;if(p.pick==='By eye, for the clearest'){const sorted=vals.slice().sort((a,b)=>a-b);
      use=g?sorted.slice(Math.floor(vals.length*.4)):sorted.slice(0,Math.ceil(vals.length*.6));}
     rows.push({day:d,group:g,dish:w,mean:mean(use)});}}}
  return rows;};
 const rows=run();
 const gm=g=>mean(rows.filter(q=>q.group===g).map(q=>q.mean));
 const diffRaw=100*(gm(1)/gm(0)-1);
 /* paired by day: the difference within each day, then averaged */
 const bothDays=idx(p.days).filter(d=>rows.some(q=>q.day===d&&q.group===0)&&rows.some(q=>q.day===d&&q.group===1));
 const perDay=bothDays.map(d=>{const a=mean(rows.filter(q=>q.day===d&&q.group===0).map(q=>q.mean)),
  b=mean(rows.filter(q=>q.day===d&&q.group===1).map(q=>q.mean));return 100*(b/a-1);});
 const diffPaired=perDay.length?mean(perDay):NaN;
 const dayRange=100*(peak(idx(p.days).map(d=>mean(rows.filter(q=>q.day===d).map(q=>q.mean))))/
  low(idx(p.days).map(d=>mean(rows.filter(q=>q.day===d).map(q=>q.mean))))-1);
 return {metrics:[['True difference (%)',p.eff],['Measured, groups compared directly (%)',diffRaw],
  ['Measured, paired within each day (%)',Number.isFinite(diffPaired)?diffPaired:'no day holds both groups'],
  ['Error of the direct comparison (%)',diffRaw-p.eff],['Error of the paired comparison (%)',Number.isFinite(diffPaired)?diffPaired-p.eff:'cannot be worked out'],
  ['Spread between days (%)',dayRange],['Design',p.design],['Fields chosen',p.pick],
  ['Days holding both groups',bothDays.length],['Dishes measured',rows.length],['Cells per dish',p.cells],
  ['Day to day difference as a share of the true effect',dayRange/Math.max(1e-9,p.eff)]],
 note:'If one group is imaged on one day and the other on another, the difference between days is inseparable from the difference between groups, and no amount of statistics can undo it. Every group must appear in every batch, and the analysis must be paired within the batch. Choosing fields by eye is the other large effect: anyone who knows which dish is which will choose, without meaning to, the fields that agree with the expectation. The remedies are to code the samples so the person at the microscope and the person analysing do not know the groups, and to choose fields on a channel that does not show the effect, such as the nuclear stain.',
 plots:[plot('Each dish, by day and group','Day','Mean value',(()=>{const out=[];
   for(const g of [0,1]){const rg=rows.filter(q=>q.group===g);
    if(rg.length)out.push(['Group '+(g?'B':'A'),rg.map(q=>q.day+1+(g?.12:-.12)),rg.map(q=>q.mean),'dots']);}
   return out;})(),{}),
  plot('Error against how different the days are','Spread between days (%)','Error of the measurement (%)',(()=>{const bs=[0,10,25,50,75,100],A2=[],B2=[];
   for(const q of bs){const ob=p.batch,od=p.design;p.batch=q;
    p.design='All of one group, then the other';const r1=run();
    p.design='Mixed within each day';const r2=run();
    p.batch=ob;p.design=od;
    const eOf=rr=>100*(mean(rr.filter(z=>z.group===1).map(z=>z.mean))/mean(rr.filter(z=>z.group===0).map(z=>z.mean))-1)-p.eff;
    A2.push(eOf(r1));B2.push(eOf(r2));}
   return [['Each group on its own days',bs,A2],['Both groups every day',bs,B2],['No error',[0,100],[0,0],'dash']];})(),{})]};});

E('a-pipeline-that-can-be-run-again','A pipeline that can be run again','','An analysis is only a result if someone else, or you next year, can run it on the same data and get the same numbers.',
 'steps#:Steps in the pipeline:6:2:15;rec:What is recorded=Nothing|The settings|The settings, versions and data;drift:How much a program changes between versions (%):3:0:20;sens:How sensitive each step is to its settings (%):8:0:40;guess:Settings guessed when rebuilding (%):40:0:100;rep#:Attempts to reproduce:40:5:200;S#:Random seed:1:1:999',p=>{
 const r=rng(p.S);
 const once=()=>{let value=100;
  for(let s=0;s<p.steps;s++){
   const knowsSetting=p.rec==='Nothing'?r()>=p.guess/100?false:false:p.rec==='The settings'?true:true,
    sameVersion=p.rec==='The settings, versions and data';
   /* a setting that has to be guessed costs the sensitivity of that step */
   if(!knowsSetting)value*=1+p.sens/100*r.normal()*(r()<p.guess/100?.3:1);
   if(!sameVersion)value*=1+p.drift/100*r.normal();}
  return value;};
 const got=idx(p.rep).map(once);
 const within=(tol)=>100*got.filter(v=>Math.abs(v-100)<tol).length/got.length;
 const kinds=['Nothing','The settings','The settings, versions and data'];
 const sweep=kinds.map(k=>{const old=p.rec;p.rec=k;const g=idx(p.rep).map(once);p.rec=old;
  return [sd(g),100*g.filter(v=>Math.abs(v-100)<5).length/g.length];});
 return {metrics:[['Steps in the pipeline',p.steps],['What is recorded',p.rec],
  ['Spread of the repeated results (%)',sd(got)],
  ['Attempts landing within 1 per cent (%)',within(1)],['within 5 per cent (%)',within(5)],
  ['Worst attempt (%)',peak(got.map(v=>Math.abs(v-100)))],
  ['With nothing recorded, spread (%)',sweep[0][0]],['With the settings, spread (%)',sweep[1][0]],
  ['With settings, versions and data, spread (%)',sweep[2][0]],
  ['How sensitive each step is (%)',p.sens],['How much a program changes between versions (%)',p.drift]],
 note:'Every step of an image analysis has settings, and a pipeline of six or eight steps multiplies small differences into large ones. Three things make a result reproducible: the settings written down by the software itself rather than by hand, the version of every program recorded, and the raw data kept unchanged alongside them. Macros and scripts do all three for free, which is the strongest argument for writing the analysis as a script rather than clicking through it. The data should be stored in an open format carrying its own metadata, such as OME-TIFF or a modern array format, since a proprietary file that no current program can read is a lost experiment.',
 plots:[plot('Spread of the result against what is recorded','What is recorded','Spread (%)',[['Spread',[0,1,2],sweep.map(q=>q[0])],['Attempts within 5 per cent (%)',[0,1,2],sweep.map(q=>q[1])]],{labels:['Nothing','Settings','Settings, versions, data']}),
  plot('Where the attempts landed','Result (per cent of the original)','Attempts',(()=>{const h=hist(got,20);
   return [['Attempts',h.edges,Array.from(h.h),'bar'],['The original',[100,100],[0,peak(h.h)],'dash']];})(),{})]};});
})();
