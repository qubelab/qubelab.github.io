/* Image Processing for Microscopy Academy — movies: tracking and dynamics. */
(()=>{'use strict';const {family,plot,map,lin,rng}=QSeq,{idx,sum}=QSeq.ma,
 {mean,vari,sd,peak,low,img,at,cp,apply,norm,rms,corr,camera,gaussPSF,airy,fwhmOf,convF,fft2,fshift,blur,medianF,sobel,log,hist,otsu,thresh,label,props,scene,localMax,centroid,linkFrames,msd,show,showPix,line,clamp,dilate,erode}=QSeq.mi,{median,quant,lstsq}=QSeq.ml,PI=Math.PI;
const E=QSeq.ma.tidy(family('micro-movies',{title:'Movies: Tracking And Dynamics',tag:'MOVIES',
 blurb:'Pictures in time: finding spots, how precisely a single molecule can be placed, joining spots into tracks, closing gaps, mean squared displacement and the diffusion coefficient, the errors that localisation and exposure add to it, confined and directed motion, following dividing cells, telling drift from movement, counting molecules from bleaching steps, and recovery after bleaching.',
 model:'Molecules and cells are moved by known rules, imaged frame by frame with photon noise, and then found and tracked by the same programs used on real movies, so every measured rate can be compared with the one put in.'}));
const fitLine=(x,y)=>{const mx=mean(x),my=mean(y);let sxy=0,sxx=0;for(let i=0;i<x.length;i++){sxy+=(x[i]-mx)*(y[i]-my);sxx+=(x[i]-mx)**2;}
 const b=sxy/(sxx||1);return {b,a:my-b*mx};};
const putSpot=(t,n,y,x,w)=>{const i=Math.floor(y),j=Math.floor(x);if(i<0||j<0||i>=n-1||j>=n-1)return;
 const fy=y-i,fx=x-j;t[i*n+j]+=w*(1-fy)*(1-fx);t[i*n+j+1]+=w*(1-fy)*fx;t[(i+1)*n+j]+=w*fy*(1-fx);t[(i+1)*n+j+1]+=w*fy*fx;};

E('spot-detection','Finding the spots','','A spot finder smooths at the size of the spot, keeps the local maxima and throws away everything below a threshold. Both ends of that rule cost something.',
 'ph#:Photons in the brightest pixel:200:20:3000;bg#:Background photons:20:0:200;m#:Spots:40:5:150;th:Threshold (% of the largest answer):25:2:80;sig:Scale of the filter (pixels):1.3:0.3:5;na:Numerical aperture:1.4:0.5:1.49;px:Pixel in the sample (nm):100:30:300;n#:Picture size:128:96:192;S#:Random seed:1:1:999',p=>{
 const r=rng(p.S),n=1<<Math.round(Math.log2(p.n)),px=p.px/1000,psf=airy(n,{na:p.na,lam:.52,px}),t=img(n),pos=[];
 for(let q=0;q<p.m;q++){const y=3+r()*(n-6),x=3+r()*(n-6);pos.push([y,x]);putSpot(t,n,y,x,1);}
 const clean=apply(convF(t,psf),v=>Math.max(0,v)),mx=peak(clean)||1,
  im=camera(apply(clean,v=>v/mx*p.ph+p.bg),r,{g:1,read:2,off:100}),e=apply(im,v=>v-100);
 const resp=log(e,n,p.sig),found=localMax(resp,n,Math.max(2,Math.round(2*p.sig)),peak(resp)*p.th/100);
 const tol=1.5,hits=found.filter(q=>pos.some(o=>Math.hypot(o[0]-q[0],o[1]-q[1])<tol)),
  seen=pos.filter(o=>found.some(q=>Math.hypot(o[0]-q[0],o[1]-q[1])<tol));
 const ths=lin(2,80,25),sweep=ths.map(q=>{const f=localMax(resp,n,Math.max(2,Math.round(2*p.sig)),peak(resp)*q/100);
  const h=f.filter(z=>pos.some(o=>Math.hypot(o[0]-z[0],o[1]-z[1])<tol)).length;
  const got=pos.filter(o=>f.some(z=>Math.hypot(o[0]-z[0],o[1]-z[1])<tol)).length;
  return [h/Math.max(1,f.length),got/pos.length];});
 const best=ths[sweep.reduce((a,v,i)=>{const f=q=>2*q[0]*q[1]/Math.max(1e-9,q[0]+q[1]);return f(sweep[i])>f(sweep[a])?i:a;},0)];
 return {metrics:[['Spots drawn',pos.length],['Spots found',found.length],['Correct',hits.length],['False',found.length-hits.length],
  ['Found share of the real spots (%)',100*seen.length/pos.length],['Correct share of what was found (%)',100*hits.length/Math.max(1,found.length)],
  ['Signal to noise of one spot',p.ph/Math.sqrt(p.ph+p.bg+4)],
  ['Threshold used (% of the largest answer)',p.th],['Best threshold by both measures (%)',best]],
 note:'The usual recipe is a Laplacian of Gaussian, or a difference of Gaussians, at the scale of the point spread function, followed by local maxima above a threshold. Too high a threshold loses the faint spots, which are often the interesting ones; too low a threshold fills the list with noise that later looks like short tracks. The threshold should be set once, from a control sample or from the noise of an empty region, and the number found should be reported with it.',
 plots:[plot('Correct against complete, over thresholds','Found share of the real spots','Correct share of what was found',[['Thresholds',sweep.map(q=>q[1]),sweep.map(q=>q[0])],['Used here',[seen.length/pos.length],[hits.length/Math.max(1,found.length)],'dots']],{}),
  plot('Answer of the filter along a line','Pixel','Value',[['Picture',idx(n),idx(n).map(j=>e[Math.floor(n/2)*n+j])],['Answer of the filter',idx(n),idx(n).map(j=>resp[Math.floor(n/2)*n+j])],['Threshold',[0,n-1],[peak(resp)*p.th/100,peak(resp)*p.th/100],'dash']],{})],
 maps:[show('The picture',im,n,px,{}),show('Answer of the filter',resp,n,px,{div:true})]};});

E('localisation-precision','How precisely can one molecule be placed?','','The centre of a spot can be found far better than the spot is wide. The limit falls as one over the square root of the photons collected.',
 'ph#:Photons per molecule:500:20:20000;bg#:Background photons per pixel:5:0:100;na:Numerical aperture:1.4:0.5:1.49;px:Pixel in the sample (nm):100:30:300;rep#:Repeats:60:10:300;meth:Method=Gaussian fit|Centre of mass;S#:Random seed:1:1:999',p=>{
 const r=rng(p.S),n=32,px=p.px/1000,lam=.52,fw=fwhmOf(airy(256,{na:p.na,lam,px:.01}),256)*10,s0=fw/2.3548;/* width of the optical spot, before the pixels */
 const sf=Math.sqrt(s0*s0+p.px**2/12),trials=idx(p.rep).map(()=>{const y=n/2+r()-.5,x=n/2+r()-.5;
  /* the Airy pattern at its true place, averaged over each pixel */const c=img(n);for(let i=0;i<n;i++)for(let j=0;j<n;j++){let q=0;for(const a of [-1,0,1])for(const b of [-1,0,1]){const v=2*PI*p.na/lam*px*Math.hypot(i+a/3-y,j+b/3-x);q+=v<1e-6?1:(2*QSeq.opt.J1(v)/v)**2;}c[i*n+j]=q/9;}
  const tot=sum(c)||1,im=camera(apply(c,v=>v/tot*p.ph+p.bg),r,{g:1,read:2,off:100}),
   e=apply(im,v=>v-100-p.bg);
  if(p.meth==='Centre of mass'){/* over a window of about two standard widths */const w=clamp(Math.round(2*s0/p.px),1,8),i0=Math.round(y),j0=Math.round(x);let s=0,si=0,sj=0;for(let u=-w;u<=w;u++)for(let v=-w;v<=w;v++){const q=at(e,n,i0+u,j0+v);s+=q;si+=q*u;sj+=q*v;}
   const lim=v=>s>0?clamp(v/s,-w,w):0;return [i0+lim(si)-y,j0+lim(sj)-x];}
  /* a least squares fit of a Gaussian of known width, solved on a small grid of offsets */
  const cost=(yy,xx)=>{let num=0,den=0;for(let i=-4;i<=4;i++)for(let j=-4;j<=4;j++){const g=Math.exp(-(((Math.round(y)+i-yy)**2+(Math.round(x)+j-xx)**2)*px*px*1e6)/(2*sf*sf));
    num+=g*at(e,n,Math.round(y)+i,Math.round(x)+j);den+=g*g;}
   const A=num/(den||1);let err=0;for(let i=-4;i<=4;i++)for(let j=-4;j<=4;j++){const g=Math.exp(-(((Math.round(y)+i-yy)**2+(Math.round(x)+j-xx)**2)*px*px*1e6)/(2*sf*sf));
    err+=(at(e,n,Math.round(y)+i,Math.round(x)+j)-A*g)**2;}
   return err;};
  /* a coarse search over offsets, then a finer one around the best, so the grid itself does not set the limit */
  let best=[1e18,Math.round(y),Math.round(x)];
  for(let dy=-12;dy<=12;dy++)for(let dx=-12;dx<=12;dx++){const yy=Math.round(y)+dy/6,xx=Math.round(x)+dx/6,err=cost(yy,xx);if(err<best[0])best=[err,yy,xx];}
  const by=best[1],bx=best[2];
  for(let dy=-10;dy<=10;dy++)for(let dx=-10;dx<=10;dx++){const yy=by+dy/120,xx=bx+dx/120,err=cost(yy,xx);if(err<best[0])best=[err,yy,xx];}
  return [best[1]-y,best[2]-x];});
 const errPx=Math.sqrt(mean(trials.map(q=>(q[0]**2+q[1]**2)/2))),errNm=errPx*p.px;
 /* the formula of Thompson, Larson and Webb */
 const a=p.px,sa2=s0*s0+a*a/12,thom=Math.sqrt(sa2/p.ph+8*PI*sa2*sa2*(p.bg+4)/(a*a*p.ph*p.ph));
 return {metrics:[['Width of the spot (FWHM, nm)',fw],['Standard width of the spot (nm)',s0],
  ['Photons collected',p.ph],['Precision measured (nm)',errNm],
  ['Precision expected from the photons alone (nm)',Math.sqrt(sa2/p.ph)],
  ['Precision expected including background (nm)',thom],
  ['Improvement over the spot width',fw/errNm],['Pixel in the sample (nm)',p.px],
  ['Repeats',p.rep]],
 note:'The centre of a spot made of N photons can be found to about the width of the spot divided by the square root of N, with two corrections: the pixel adds its own size squared over twelve to the effective width, and background light adds a variance that falls as the square of the photon count, so it dominates at low signal. This is the Thompson formula, and it is the whole basis of single molecule localisation microscopy: a hundred photons give a precision of about ten nanometres and a few thousand about two, from a spot two hundred and fifty nanometres wide. A simple least squares fit, as here, comes out a little worse than the formula, because the spot is not a true Gaussian and bright pixels are noisier.',
 plots:[plot('Precision against photons','Photons collected','Precision (nm)',(()=>{const ns=[50,100,200,500,1000,2000,5000,10000];
   return [['Expected including background',ns,ns.map(q=>{const t2=Math.sqrt(sa2/q+8*PI*sa2*sa2*(p.bg+4)/(a*a*q*q));return t2;})],
    ['Photon noise alone',ns,ns.map(q=>Math.sqrt(sa2/q))],['Measured here',[p.ph],[errNm],'dots'],['Width of the spot',[ns[0],ns.at(-1)],[fw,fw],'dash']];})(),{}),
  plot('Where the fits landed','Error across (nm)','Error along (nm)',[['Repeats',trials.map(q=>q[1]*p.px),trials.map(q=>q[0]*p.px),'dots'],['True position',[0],[0],'dots']],{})]};});

E('linking-frame-to-frame','Joining spots into tracks','','Each spot in one frame must be matched with the same molecule in the next. The matching fails when molecules move further than they are apart.',
 'D:Diffusion coefficient (µm²/s):0.2:0.005:3;dt:Time between frames (s):0.05:0.005:1;dens:Molecules per square micrometre:0.5:0.05:2.5;maxD:Largest step allowed (µm):0.5:0.05:3;fr#:Frames:30:5:100;ph#:Photons per molecule:400:50:3000;px:Pixel in the sample (nm):100:40:200;n#:Picture size:128:64:160;S#:Random seed:1:1:999',p=>{
 const r=rng(p.S),n=1<<Math.round(Math.log2(p.n)),px=p.px/1000,side=n*px,m=Math.max(2,Math.round(p.dens*side*side)),
  step=Math.sqrt(2*p.D*p.dt)/px;
 /* true paths */
 const tracks=idx(m).map(()=>({y:3+r()*(n-6),x:3+r()*(n-6)})),truth=idx(p.fr).map(()=>[]);
 for(let f=0;f<p.fr;f++)tracks.forEach((t,i)=>{truth[f].push([t.y,t.x,i]);t.y=clamp(t.y+step*r.normal(),2,n-3);t.x=clamp(t.x+step*r.normal(),2,n-3);});
 /* detections, with the localisation error of this photon count */
 const psf=airy(n,{na:1.4,lam:.52,px}),s0=fwhmOf(psf,n)/2.3548,loc=s0/Math.sqrt(p.ph);
 const det=truth.map(fr=>fr.map(([y,x,i])=>[y+loc*r.normal(),x+loc*r.normal(),i]));
 /* link with the usual nearest free partner rule */
 let right=0,wrong=0,lost=0;
 for(let f=0;f+1<p.fr;f++){const A=det[f],B=det[f+1],links=linkFrames(A.map(q=>[q[0],q[1]]),B.map(q=>[q[0],q[1]]),p.maxD/px);
  const got=new Set();for(const [i,j] of links){got.add(i);if(A[i][2]===B[j][2])right++;else wrong++;}
  lost+=A.length-got.size;}
 const total=right+wrong+lost;
 const meanSep=side/Math.sqrt(m),ratio=Math.sqrt(2*p.D*p.dt)/meanSep;
 const sweep=lin(.05,3,20),/* links are made from the shortest up, so one linking with the longest step holds all shorter ones; a crowded field needs fewer frames */
  nf=Math.min(p.fr-1,Math.max(4,Math.ceil(1.5e6/(m*p.dens*28)))),all=idx(nf).flatMap(f=>linkFrames(det[f],det[f+1],3/px).map(([i,j,d])=>[d*px,det[f][i][2]===det[f+1][j][2]])),
  both=sweep.map(q=>{let rr=0,ww=0;for(const [d,good] of all)if(d<=q*(1+1e-12)){if(good)rr++;else ww++;}
  return [100*rr/Math.max(1,rr+ww),100*rr/Math.max(1,m*nf)];}),curve=both.map(v=>v[0]),
  /* a small step makes few wrong links but loses many right ones, so the best step finds the most right links */
  found=both.map(v=>v[1]);
 return {metrics:[['Molecules in the field',m],['Typical step between frames (µm)',Math.sqrt(2*p.D*p.dt)],
  ['Typical distance between molecules (µm)',meanSep],['Step divided by that distance',ratio],
  ['Links made correctly',right],['Links made wrongly',wrong],['Spots left unlinked',lost],
  ['Share of links that are right (%)',100*right/Math.max(1,right+wrong)],
  ['Largest step allowed (µm)',p.maxD],['Best largest step here (µm)',sweep[found.reduce((a,v,i)=>found[i]>found[a]?i:a,0)]],
  ['Localisation error (nm)',loc*p.px]],
 note:'Linking is an assignment problem: the usual solution matches every spot to its nearest free partner within a maximum step, which the linear assignment method solves globally rather than greedily. Both work while the typical step is much smaller than the distance between molecules; when that ratio approaches one, tracks swap partners and no algorithm can tell which is which. The answer is to dilute the sample, to image faster, or to accept shorter tracks, and never to raise the maximum step in the hope of longer ones.',
 plots:[plot('Correct links against the largest step allowed','Largest step allowed (µm)','Share (%)',[['Links made that are right',sweep,curve],['True steps that are found',sweep,found],['Typical step',[Math.sqrt(2*p.D*p.dt),Math.sqrt(2*p.D*p.dt)],[0,100],'dash'],['Used here',[p.maxD,p.maxD],[0,100],'dash']],{ymin:0}),
  plot('The true paths','x (µm)','y (µm)',(()=>idx(Math.min(m,8)).map(i=>['Molecule '+(i+1),truth.map(fr=>fr[i][1]*px),truth.map(fr=>fr[i][0]*px)]))(),{})]};});

E('gap-closing','Blinking, missed frames and gaps','','A molecule that is missed in one frame breaks its track in two. Allowing a gap repairs it, at the risk of joining two different molecules.',
 'miss:Chance of missing a spot (%):20:0:60;gap#:Frames a gap may span:1:0:5;D:Diffusion coefficient (µm²/s):0.1:0.005:2;dt:Time between frames (s):0.05:0.005:1;dens:Molecules per square micrometre:0.4:0.05:4;fr#:Frames:40:10:120;px:Pixel in the sample (nm):100:40:300;n#:Picture size:128:64:160;S#:Random seed:1:1:999',p=>{
 const r=rng(p.S),px=p.px/1000,n0=1<<Math.round(Math.log2(p.n)),n=Math.min(n0,Math.max(12,Math.floor(Math.sqrt(400/p.dens)/px)))/* a corner with 400 molecules is enough for a crowded field */,side=n*px,m=Math.max(2,Math.round(p.dens*side*side)),
  step=Math.sqrt(2*p.D*p.dt)/px;
 const st=idx(m).map(()=>({y:3+r()*(n-6),x:3+r()*(n-6)})),frames=[];
 for(let f=0;f<p.fr;f++){const here=[];st.forEach((t,i)=>{if(r()>=p.miss/100)here.push([t.y,t.x,i]);
   t.y=clamp(t.y+step*r.normal(),2,n-3);t.x=clamp(t.x+step*r.normal(),2,n-3);});frames.push(here);}
 /* link, allowing a spot to be matched across up to the chosen number of missing frames */
 /* spots of each frame in order of y, so that only those within reach are compared */
 const order=frames.map(fr=>idx(fr.length).sort((a,b)=>fr[a][0]-fr[b][0])),build=g=>{const mD=3*step*Math.sqrt(1+g),ts=[];let op=[];
  frames.forEach((fr,f)=>{const used=new Set(),o=order[f];op=op.filter(tr=>f-tr.last<=g+1);
   op.forEach(tr=>{let b=-1,bd=1e9;const w=Math.sqrt(f-tr.last),R=mD*w;let l=0,h=o.length;while(l<h){const c=(l+h)>>1;fr[o[c]][0]<tr.y-R?l=c+1:h=c;}
    for(;l<o.length;l++){const j=o[l],q=fr[j];if(q[0]>tr.y+R)break;if(used.has(j))continue;const d=Math.hypot(q[0]-tr.y,q[1]-tr.x)/w;if(d<=mD&&(d<bd||d===bd&&j<b)){bd=d;b=j;}}
    if(b>=0){used.add(b);tr.y=fr[b][0];tr.x=fr[b][1];tr.last=f;tr.pts.push(fr[b]);}});
   fr.forEach((q,j)=>{if(used.has(j))return;const tr={y:q[0],x:q[1],last:f,pts:[q]};op.push(tr);ts.push(tr);});});return ts;};
 const runs=[0,1,2,3,4,5].map(build),tracks=runs[p.gap];
 const lens=tracks.map(t=>t.pts.length),pure=tracks.filter(t=>new Set(t.pts.map(q=>q[2])).size===1);
 const bestPer=Array(m).fill(0);tracks.forEach(t=>{const c=new Map();t.pts.forEach(q=>c.set(q[2],(c.get(q[2])||0)+1));c.forEach((v,i)=>bestPer[i]=Math.max(bestPer[i],v));});
 const sweep=runs.map(ts=>{const pu=ts.filter(t=>new Set(t.pts.map(q=>q[2])).size===1).length;
  return [mean(ts.map(t=>t.pts.length)),100*pu/Math.max(1,ts.length),ts.length];});
 return {metrics:[['Molecules',m],['Frames',p.fr],['Chance of missing a spot (%)',p.miss],
  ['Tracks built',tracks.length],['Mean length of a track (frames)',mean(lens)],['Longest track',peak(lens)],
  ['Tracks holding only one molecule (%)',100*pure.length/Math.max(1,tracks.length)],
  ['Longest piece of each molecule, on average (frames)',mean(bestPer)],
  ['Frames a gap may span',p.gap],['Longest possible track',p.fr]],
 note:'Blinking of a fluorophore, a molecule going briefly out of focus and a detector that misses a faint frame all look the same to a tracker. Allowing a gap of one or two frames recovers most of the length, and the search radius must grow as the square root of the gap because the molecule has had longer to move. Beyond that the chance of joining the wrong molecule rises quickly, which shows up as unusually long tracks with a sudden jump in them. A track length distribution with a hard cut at the gap setting is the tell-tale sign of the setting being too small.'+(n<n0?' The field is crowded, so only a part of it with about 400 molecules is followed.':''),
 plots:[plot('Track length and purity against the gap allowed','Frames a gap may span','Value',[['Mean track length (frames)',[0,1,2,3,4,5],sweep.map(q=>q[0])],['Tracks holding one molecule (%)',[0,1,2,3,4,5],sweep.map(q=>q[1])],['Used here',[p.gap,p.gap],[0,peak(sweep.map(q=>Math.max(q[0],q[1])))],'dash']],{}),
  plot('Distribution of track lengths','Length (frames)','Tracks',(()=>{const h=hist(lens,Math.min(20,Math.max(5,peak(lens))));return [['Tracks',h.edges,Array.from(h.h),'bar']];})(),{})]};});

E('mean-squared-displacement','Mean squared displacement','','How far a molecule wanders in a given time measures how fast it diffuses. The straight line through the first few lags is where the answer lives.',
 'D:Diffusion coefficient (µm²/s):0.2:0.005:3;dt:Time between frames (s):0.05:0.005:1;len#:Frames per track:40:10:200;m#:Tracks:20:1:100;fitN#:Lags used in the fit:4:2:40;S#:Random seed:1:1:999',p=>{
 const r=rng(p.S),step=Math.sqrt(2*p.D*p.dt);
 const tracks=idx(p.m).map(()=>{const t=[[0,0]];for(let f=1;f<p.len;f++)t.push([t[f-1][0]+step*r.normal(),t[f-1][1]+step*r.normal()]);return t;});
 const maxLag=Math.min(p.len-1,Math.max(p.fitN,Math.round(p.len/2)));
 const per=tracks.map(t=>msd(t,maxLag));
 const avg=idx(maxLag).map(l=>mean(per.map(q=>q[l])));
 const lags=idx(maxLag).map(l=>(l+1)*p.dt);
 const fit=fitLine(lags.slice(0,p.fitN),avg.slice(0,p.fitN)),Dfit=fit.b/4;
 const perD=per.map(q=>{const f=fitLine(lags.slice(0,p.fitN),q.slice(0,p.fitN));return f.b/4;});
 /* the expected scatter of a single track estimate */
 const expErr=p.D*Math.sqrt(2*p.fitN/(3*(p.len-p.fitN)));
 return {metrics:[['Diffusion coefficient put in (µm²/s)',p.D],['From the averaged curve',Dfit],
  ['Error (%)',100*(Dfit/p.D-1)],['Mean of the single track values',mean(perD)],
  ['Spread between single tracks (µm²/s)',sd(perD)],['Relative spread (%)',100*sd(perD)/mean(perD)],
  ['Intercept of the fit (µm²)',fit.a],['Should be zero without localisation error',0],
  ['Typical step between frames (µm)',step],['Lags used in the fit',p.fitN],['Points behind the longest lag',p.len-maxLag]],
 note:'For free diffusion in a plane the mean squared displacement is four times the diffusion coefficient times the lag, so the slope divided by four is the answer. Only the first few lags should be fitted: long lags are averages over few independent intervals, so they scatter wildly and, worse, their errors are strongly correlated, which fools the eye into seeing curvature. Two to five lags is the usual advice. A single track of fifty frames gives the coefficient to only some tens of per cent, so many tracks are needed, and the distribution of their values is itself informative.',
 plots:[plot('Mean squared displacement','Lag (s)','Mean squared displacement (µm²)',[['Averaged over tracks',lags,avg],['Straight line through the first lags',lags,lags.map(t=>fit.a+fit.b*t),'dash'],['Truth',lags,lags.map(t=>4*p.D*t),'dash'],
   ...idx(Math.min(p.m,6)).map(i=>['One track',lags,per[i]])],{}),
  plot('Values from single tracks','Diffusion coefficient (µm²/s)','Tracks',(()=>{const h=hist(perD,Math.max(5,Math.min(20,Math.round(p.m/2))));
   return [['Tracks',h.edges,Array.from(h.h),'bar'],['Truth',[p.D,p.D],[0,peak(h.h)],'dash']];})(),{}),
  plot('A few of the paths','x (µm)','y (µm)',idx(Math.min(p.m,6)).map(i=>['Track '+(i+1),tracks[i].map(q=>q[1]),tracks[i].map(q=>q[0])]),{})]};});

E('localisation-error-in-msd','The errors inside the diffusion coefficient','','Two opposite errors sit in every measured displacement: noise adds a fixed offset, while the exposure averages the motion and takes some away.',
 'D:Diffusion coefficient (µm²/s):0.2:0.005:3;dt:Time between frames (s):0.05:0.005:1;expo:Share of the frame spent exposing (%):80:1:100;ph#:Photons per molecule:400:20:5000;len#:Frames per track:60:20:200;m#:Tracks:30:1:100;na:Numerical aperture:1.4:0.5:1.49;px:Pixel in the sample (nm):100:40:300;S#:Random seed:1:1:999',p=>{
 const r=rng(p.S),px=p.px/1000,n=32,psf=airy(n,{na:p.na,lam:.52,px}),s0=fwhmOf(psf,n)*px,
  sLoc=Math.sqrt((s0*s0+px*px/12)/p.ph),tE=p.dt*p.expo/100,sub=12;
 /* each frame is the average of the true path during the exposure, plus localisation noise */
 const tracks=idx(p.m).map(()=>{let y=0,x=0;const out=[];
  for(let f=0;f<p.len;f++){let sy=0,sx=0;const dsub=Math.sqrt(2*p.D*(tE/sub));
   for(let q=0;q<sub;q++){y+=dsub*r.normal();x+=dsub*r.normal();sy+=y;sx+=x;}
   const dark=Math.sqrt(2*p.D*(p.dt-tE));y+=dark*r.normal();x+=dark*r.normal();
   out.push([sy/sub+sLoc*r.normal(),sx/sub+sLoc*r.normal()]);}
  return out;});
 const maxLag=8,per=tracks.map(t=>msd(t,maxLag)),avg=idx(maxLag).map(l=>mean(per.map(q=>q[l]))),lags=idx(maxLag).map(l=>(l+1)*p.dt);
 const fit=fitLine(lags.slice(0,4),avg.slice(0,4)),Dfit=fit.b/4,offset=fit.a;
 const expected=4*sLoc*sLoc-4*p.D*tE/3;
 const naive=avg[0]/(4*p.dt);
 return {metrics:[['Diffusion coefficient put in (µm²/s)',p.D],['Slope of the fit over four (µm²/s)',Dfit],
  ['From the first lag alone, no correction',naive],
  ['Intercept measured (µm²)',offset],['Intercept expected, noise minus blur (µm²)',expected],
  ['Localisation error (nm)',sLoc*1000],['Four times its square (µm²)',4*sLoc*sLoc],
  ['Taken off by the exposure, 4DΔt/3 (µm²)',4*p.D*tE/3],
  ['Error of the uncorrected answer (%)',100*(naive/p.D-1)],['Error of the fitted slope (%)',100*(Dfit/p.D-1)]],
 note:'A position measured with an error of sigma adds two sigma squared per axis to every displacement, so the whole curve is lifted by four sigma squared, which makes a single lag over-estimate the diffusion. Against that, a camera averages the motion over its exposure, which pulls the measured displacement in by four thirds of D times the exposure. The two appear together in the intercept of the fit, and only the slope is clean, which is the reason the slope and not a single lag should be used. When the localisation error is unknown it can be read off from that intercept.',
 plots:[plot('Mean squared displacement with its intercept','Lag (s)','Mean squared displacement (µm²)',[['Measured',lags,avg],['Straight line',[0,lags.at(-1)],[fit.a,fit.a+fit.b*lags.at(-1)],'dash'],['Free diffusion with no errors',[0,lags.at(-1)],[0,4*p.D*lags.at(-1)],'dash']],{}),
  plot('Error of the uncorrected answer against photons','Photons per molecule','Error of the first lag (%)',(()=>{const ns=[20,50,100,200,500,1000,2000,5000];
   return [['Error',ns,ns.map(q=>{const sl=Math.sqrt((s0*s0+px*px/12)/q);return 100*((4*p.D*p.dt+4*sl*sl-4*p.D*tE/3)/(4*p.D*p.dt)-1);})],['No error',[ns[0],ns.at(-1)],[0,0],'dash']];})(),{})]};});

E('confined-and-directed','Confined, free or carried along','','The shape of the curve says which kind of motion it is: a straight line for free diffusion, a plateau for confinement, an upward bend for flow.',
 'kind:Motion=Free|Confined in a corral|Carried by a flow|Crowded, anomalous;D:Diffusion coefficient (µm²/s):0.2:0.005:3;L:Size of the corral (µm):0.5:0.1:3;v:Speed of the flow (µm/s):1:0:10;alpha:Exponent of the crowded motion:0.6:0.2:1;dt:Time between frames (s):0.05:0.005:1;len#:Frames per track:80:20:300;m#:Tracks:25:1:100;S#:Random seed:1:1:999',p=>{
 const r=rng(p.S),step=Math.sqrt(2*p.D*p.dt);
 const tracks=idx(p.m).map(()=>{let y=0,x=0;const out=[[0,0]];
  for(let f=1;f<p.len;f++){
   if(p.kind==='Confined in a corral'){y=clamp(y+step*r.normal(),-p.L/2,p.L/2);x=clamp(x+step*r.normal(),-p.L/2,p.L/2);}
   else if(p.kind==='Carried by a flow'){y+=step*r.normal();x+=step*r.normal()+p.v*p.dt;}
   else if(p.kind==='Crowded, anomalous'){/* steps whose squared size grows as a power of time */
    const sc=Math.sqrt(2*p.D*p.dt)*Math.pow(Math.max(1,f),(p.alpha-1)/2);y+=sc*r.normal();x+=sc*r.normal();}
   else {y+=step*r.normal();x+=step*r.normal();}
   out.push([y,x]);}
  return out;});
 const maxLag=Math.min(p.len-1,Math.round(p.len/3)),per=tracks.map(t=>msd(t,maxLag)),
  avg=idx(maxLag).map(l=>mean(per.map(q=>q[l]))),lags=idx(maxLag).map(l=>(l+1)*p.dt);
 /* the exponent from a straight line through the logarithms */
 const lx=lags.map(Math.log),ly=avg.map(Math.log),f2=fitLine(lx,ly),alpha=f2.b;
 const fitShort=fitLine(lags.slice(0,4),avg.slice(0,4)),Dshort=fitShort.b/4;
 const plateau=avg.at(-1),corralFromPlateau=Math.sqrt(plateau*3/1); /* for a square corral the plateau is L²/3 per axis */
 return {metrics:[['Kind of motion',p.kind],['Diffusion coefficient put in (µm²/s)',p.D],
  ['From the first four lags (µm²/s)',Dshort],
  ['Exponent of the curve',alpha],['Free diffusion would give',1],
  ['Plateau of the curve (µm²)',plateau],['Corral size that plateau would imply (µm)',corralFromPlateau],['Corral size put in',p.L],
  ['Speed the longest lags would imply (µm/s)',Math.sqrt(Math.max(0,avg.at(-1)-4*p.D*lags.at(-1)))/lags.at(-1)],
  ['Speed put in',p.kind==='Carried by a flow'?p.v:0]],
 note:'Over a long enough time, free diffusion gives a straight line, a corral gives a plateau at about the squared size of the corral, and a steady flow gives a parabola, since the distance travelled grows in proportion to time and its square therefore as time squared. Crowded motion in a cell often gives a power law with an exponent below one, which looks like weak confinement over a short range of lags. Telling these apart needs tracks much longer than the time scale of interest, and the exponent should be quoted with the range of lags it was measured over.',
 plots:[plot('Mean squared displacement','Lag (s)','Mean squared displacement (µm²)',[['Measured',lags,avg],['Free diffusion',lags,lags.map(t=>4*p.D*t),'dash'],['Corral plateau',[lags[0],lags.at(-1)],[p.L*p.L/3*2,p.L*p.L/3*2],'dash']],{}),
  plot('The same on logarithmic axes','log of the lag','log of the displacement squared',[['Measured',lx,ly],['Slope of the fit',lx,lx.map(v=>f2.a+f2.b*v),'dash'],['Slope one',lx,lx.map(v=>ly[0]+(v-lx[0])),'dash']],{}),
  plot('A few of the paths','x (µm)','y (µm)',idx(Math.min(p.m,6)).map(i=>['Track '+(i+1),tracks[i].map(q=>q[1]),tracks[i].map(q=>q[0])]),{})]};});

E('cell-tracking-divisions','Following cells that divide','','Cells move slowly but divide, so a track must sometimes become two. A tracker that cannot split either loses the daughters or swaps them.',
 'm#:Cells at the start:8:2:40;rate:Chance of dividing per frame (%):4:0:12;speed:Speed of a cell (µm per frame):0.3:0:4;fr#:Frames:40:10:120;maxD:Largest step allowed (µm):2:0.3:8;split:Allow a track to split=Yes|No;S#:Random seed:1:1:999',p=>{
 const r=rng(p.S),W=60;
 let cells=idx(p.m).map((_,i)=>({y:r()*W,x:r()*W,id:i,born:0}));let nextId=p.m;
 const frames=[],lineage=[];
 for(let f=0;f<p.fr;f++){frames.push(cells.map(c=>({y:c.y,x:c.x,id:c.id})));
  const next=[];for(const c of cells){c.y=clamp(c.y+p.speed*r.normal(),0,W);c.x=clamp(c.x+p.speed*r.normal(),0,W);
   if(r()<p.rate/100){const a={y:c.y+1.2,x:c.x,id:nextId++,born:f+1},b={y:c.y-1.2,x:c.x,id:nextId++,born:f+1};
    lineage.push([c.id,a.id,b.id,f+1]);next.push(a,b);}else next.push(c);}
  cells=next;if(cells.length>800)break;/* the field is full */}
 const nf=frames.length;
 /* link: nearest partner, and if splitting is allowed a cell may take two partners */
 let correct=0,missed=0,swapped=0,divisionsFound=0;
 for(let f=0;f+1<nf;f++){const A=frames[f],B=frames[f+1],used=new Set();
  const pairs=[];A.forEach((a,i)=>B.forEach((b,j)=>{const d=Math.hypot(a.y-b.y,a.x-b.x);if(d<=p.maxD)pairs.push([d,i,j]);}));
  pairs.sort((q,z)=>q[0]-z[0]);const taken=new Map();
  for(const [d,i,j] of pairs){if(used.has(j))continue;const have=taken.get(i)||0;
   if(have>=(p.split==='Yes'?2:1))continue;used.add(j);taken.set(i,have+1);
   const a=A[i],b=B[j],div=lineage.find(L=>L[3]===f+1&&L[0]===a.id&&(L[1]===b.id||L[2]===b.id));
   if(a.id===b.id||div)correct++;else swapped++;}
  missed+=B.length-used.size;
  /* divisions in this frame that were found as two links from one parent */
  for(const L of lineage.filter(z=>z[3]===f+1)){const i=A.findIndex(a=>a.id===L[0]);if(i>=0&&(taken.get(i)||0)>=2)divisionsFound++;}}
 const divisions=lineage.length;
 return {metrics:[['Cells at the start',p.m],['Cells at the end',frames.at(-1).length],['Divisions that happened',divisions],
  ['Divisions found',divisionsFound],['Share of divisions found (%)',100*divisionsFound/Math.max(1,divisions)],
  ['Links made correctly',correct],['Links to the wrong cell',swapped],['Cells with no link into them',missed],
  ['Growth rate per frame (%)',100*(Math.pow(frames.at(-1).length/p.m,1/(nf-1))-1)],
  ['Doubling time (frames)',Math.log(2)/Math.log(Math.max(1.0001,frames.at(-1).length/p.m))*(nf-1)]],
 note:'Division is the one event that makes cell tracking harder than particle tracking: a track must end and two must begin, and the two daughters start a fraction of a cell apart, well inside any sensible search radius. A tracker without splitting will link the parent to one daughter and start a new track for the other, which loses the relationship and biases every measurement made per lineage. Division also has a visible signature in the pictures, a rounding up and a sharp rise in brightness of the chromatin, and detecting it first makes the linking much easier.'+(nf<p.fr?` The film stops after ${nf} frames, because more than 800 cells fill the field.`:''),
 plots:[plot('Number of cells over time','Frame','Cells',[['Cells',idx(nf),frames.map(f=>f.length)],['Smooth growth',idx(nf),idx(nf).map(f=>p.m*Math.pow(1+p.rate/100,f)),'dash']],{}),
  plot('The paths of the cells','x (µm)','y (µm)',(()=>{const ids=Array.from(new Set(frames.flatMap(f=>f.map(c=>c.id)))).slice(0,10);
   return ids.map(id=>{const xs=[],ys=[];frames.forEach(f=>{const c=f.find(z=>z.id===id);if(c){xs.push(c.x);ys.push(c.y);}});return ['Cell '+id,xs,ys];});})(),{})]};});

E('drift-correction','Drift or movement?','','The stage creeps, the sample settles and the room warms. Everything in the field moves together, which is exactly how it can be told from real motion and removed.',
 'drift:Drift over the movie (µm):1.5:0:6;D:Diffusion coefficient (µm²/s):0.05:0:2;dt:Time between frames (s):0.1:0.01:2;fr#:Frames:40:10:120;fid#:Fixed markers in the field:3:0:20;meth:Correction=Markers|Whole picture|None;ph#:Photons:400:50:3000;px:Pixel in the sample (nm):100:40:300;n#:Picture size:128:64:160;S#:Random seed:1:1:999',p=>{
 const r=rng(p.S),n=1<<Math.round(Math.log2(p.n)),px=p.px/1000,step=Math.sqrt(2*p.D*p.dt)/px,
  dr=p.drift/px/Math.max(1,p.fr-1),psf=airy(n,{na:1.4,lam:.52,px});
 const movers=idx(10).map(()=>({y:10+r()*(n-20),x:10+r()*(n-20)})),fixed=idx(p.fid).map(()=>({y:10+r()*(n-20),x:10+r()*(n-20)}));
 const trueM=[],frames=[];
 for(let f=0;f<p.fr;f++){const t=img(n),dy=dr*f*.6,dx=dr*f*.8,here=[];
  movers.forEach(o=>{putSpot(t,n,o.y+dy,o.x+dx,1);here.push([o.y,o.x]);
   o.y=clamp(o.y+step*r.normal(),3,n-4);o.x=clamp(o.x+step*r.normal(),3,n-4);});
  fixed.forEach(o=>putSpot(t,n,o.y+dy,o.x+dx,1.4));
  trueM.push(here);
  const c=apply(convF(t,psf),v=>Math.max(0,v)),mxx=peak(c)||1;
  frames.push(camera(apply(c,v=>v/mxx*p.ph+15),r,{g:1,read:2,off:100}));}
 /* drift from the markers: their mean position in each frame */
 const fromMarkers=frames.map((im,f)=>{if(!p.fid)return [0,0];const e=apply(im,v=>Math.max(0,v-100));
  const got=fixed.map(o=>centroid(e,n,Math.round(clamp(o.y+dr*f*.6,2,n-3)),Math.round(clamp(o.x+dr*f*.8,2,n-3)),4));
  return [mean(got.map(q=>q[0]))-mean(fixed.map(o=>o.y)),mean(got.map(q=>q[1]))-mean(fixed.map(o=>o.x))];});
 /* drift from the whole picture: the shift that lines each frame up with the first, by correlation */
 const fromImage=(()=>{const m0=mean(frames[0]),F0=fft2(apply(frames[0],v=>v-m0),null,false);
  return frames.map(im=>{const mi=mean(im),F=fft2(apply(im,v=>v-mi),null,false),R=new Float64Array(n*n),I=new Float64Array(n*n);
   for(let i=0;i<n*n;i++){const ar=F.re[i],ai=F.im[i],br=F0.re[i],bi=-F0.im[i],m2=Math.hypot(ar*br-ai*bi,ar*bi+ai*br)||1;
    R[i]=(ar*br-ai*bi)/m2;I[i]=(ar*bi+ai*br)/m2;}
   const cc=fshift(fft2(R,I,true).re);let b=0;for(let i=0;i<n*n;i++)if(cc[i]>cc[b])b=i;
   return [(b/n|0)-n/2,(b%n)-n/2];});})();
 const corr2=p.meth==='Markers'?fromMarkers:p.meth==='Whole picture'?fromImage:frames.map(()=>[0,0]);
 /* the measured paths, corrected */
 const paths=movers.map((_,i)=>trueM.map((fr,f)=>[fr[i][0]+dr*f*.6-corr2[f][0],fr[i][1]+dr*f*.8-corr2[f][1]]));
 const truePaths=movers.map((_,i)=>trueM.map(fr=>[fr[i][0],fr[i][1]]));
 const Dof=ps=>{const L=Math.min(8,p.fr-1),a=idx(L).map(l=>mean(ps.map(t=>msd(t,L)[l]))*px*px),lg=idx(L).map(l=>(l+1)*p.dt);
  const f=fitLine(lg.slice(0,4),a.slice(0,4));return f.b/4;};
 const vDrift=p.drift/((p.fr-1)*p.dt);
 return {metrics:[['Drift over the movie (µm)',p.drift],['Drift per frame (nm)',p.drift/Math.max(1,p.fr-1)*1000],
  ['Drift speed (µm/s)',vDrift],['Diffusion coefficient put in (µm²/s)',p.D],
  ['Measured with this correction (µm²/s)',Dof(paths)],['Measured with no drift at all (µm²/s)',Dof(truePaths)],
  ['Error of the coefficient (%)',100*(Dof(paths)/Math.max(1e-9,Dof(truePaths))-1)],
  ['Drift found in the last frame (pixels)',Math.hypot(corr2.at(-1)[0],corr2.at(-1)[1])],
  ['True drift in the last frame (pixels)',Math.hypot(dr*(p.fr-1)*.6,dr*(p.fr-1)*.8)],
  ['Markers used',p.fid]],
 note:'Drift adds the same vector to every object, so it appears in a mean squared displacement as a term growing with the square of time, which looks exactly like directed motion and inflates any diffusion coefficient measured over long lags. Fixed markers such as gold beads give the shift directly; without them the shift can be found from the correlation of each frame with the first, which works whenever the field has enough fixed structure. Either way the correction should be plotted, since a correction that itself wanders means the markers were not fixed.',
 plots:[plot('The drift found','Frame','Shift (pixels)',[['Across, found',idx(p.fr),corr2.map(q=>q[0])],['Along, found',idx(p.fr),corr2.map(q=>q[1])],['Across, true',idx(p.fr),idx(p.fr).map(f=>dr*f*.6),'dash'],['Along, true',idx(p.fr),idx(p.fr).map(f=>dr*f*.8),'dash']],{}),
  plot('Mean squared displacement with and without the drift','Lag (s)','Mean squared displacement (µm²)',(()=>{const L=Math.min(8,p.fr-1),lg=idx(L).map(l=>(l+1)*p.dt);
   const a=idx(L).map(l=>mean(paths.map(t=>msd(t,L)[l]))*px*px),b=idx(L).map(l=>mean(truePaths.map(t=>msd(t,L)[l]))*px*px);
   return [['With this correction',lg,a],['Without any drift',lg,b],['Free diffusion',lg,lg.map(t=>4*p.D*t),'dash']];})(),{})],
 maps:[show('First frame',frames[0],n,px,{}),show('Last frame',frames.at(-1),n,px,{})]};});

E('intensity-steps','Counting molecules from bleaching steps','','A spot holding three fluorophores goes dark in three steps. Finding the steps counts the molecules, as long as the steps stand above the noise.',
 'N#:Fluorophores in the spot:4:1:12;ph#:Photons from one fluorophore per frame:60:5:500;k:Chance of bleaching per frame (%):4:0.5:30;fr#:Frames:120:30:400;thr:Step size counted (% of one fluorophore):60:20:150;S#:Random seed:1:1:999',p=>{
 const r=rng(p.S);
 let alive=p.N;const trace=[],trueSteps=[];
 for(let f=0;f<p.fr;f++){trace.push(alive*p.ph+15+Math.sqrt(alive*p.ph+15+4)*r.normal());
  let died=0;for(let q=0;q<alive;q++)if(r()<p.k/100)died++;
  if(died){trueSteps.push(f+1);alive-=died;}}
 /* a running median removes the noise without rounding off the steps */
 const sm=idx(p.fr).map(i=>{const w=[];for(let q=-3;q<=3;q++)w.push(trace[clamp(i+q,0,p.fr-1)]);w.sort((a,b)=>a-b);return w[3];});
 const steps=[];for(let i=1;i<p.fr;i++){const d=sm[i-1]-sm[i];if(d>p.ph*p.thr/100)steps.push([i,d]);}
 /* steps closer together than three frames are counted once */
 const merged=[];for(const s of steps){if(merged.length&&s[0]-merged.at(-1)[0]<3)merged[merged.length-1]=[s[0],merged.at(-1)[1]+s[1]];else merged.push(s.slice());}
 const countFound=merged.reduce((a,s)=>a+Math.max(1,Math.round(s[1]/p.ph)),0);
 const firstLevel=mean(trace.slice(0,3)),fromBrightness=Math.round((firstLevel-15)/p.ph);
 const noise=Math.sqrt(p.N*p.ph+19),stepToNoise=p.ph/noise;
 return {metrics:[['Fluorophores put in',p.N],['Steps that really happened',trueSteps.length],
  ['Steps found',merged.length],['Molecules counted from the steps',countFound],
  ['Molecules from the brightness of the first frames',fromBrightness],
  ['Size of one step (counts)',p.ph],['Noise at the start (counts)',noise],['Step divided by noise',stepToNoise],
  ['Frames until all are dark',trueSteps.length?trueSteps.at(-1):p.fr],
  ['Expected half life (frames)',Math.log(2)/(-Math.log(1-p.k/100))]],
 note:'Step counting works while a single step stands clearly above the noise, which needs the photon count per fluorophore per frame to be a few times the square root of the total brightness: in practice up to four or five molecules, rarely more. Two molecules bleaching in the same frame look like one large step, which biases the count downwards, and the bias grows with the number of molecules. The alternative, dividing the total brightness by that of a single molecule, needs no step finding but assumes every molecule is equally bright and none has bleached before the first frame.',
 plots:[plot('Brightness of the spot over time','Frame','Counts',[['Measured',idx(p.fr),trace],['After a running median',idx(p.fr),sm],...(merged.length?[['Steps found',merged.map(s=>s[0]),merged.map(()=>firstLevel),'dots']]:[])],{}),
  plot('Counted against true number, over repeats','True number of fluorophores','Counted',(()=>{const ns=[1,2,3,4,6,8,12],out=ns.map(N=>{let tot=0;const R=8;
    for(let q=0;q<R;q++){const r2=rng(p.S+q*7);let al=N;const tr=[];
     for(let f=0;f<p.fr;f++){tr.push(al*p.ph+15+Math.sqrt(al*p.ph+19)*r2.normal());let d=0;for(let z=0;z<al;z++)if(r2()<p.k/100)d++;al-=d;}
     const s2=idx(p.fr).map(i=>{const w=[];for(let z=-3;z<=3;z++)w.push(tr[clamp(i+z,0,p.fr-1)]);w.sort((a,b)=>a-b);return w[3];});
     const st=[];for(let i=1;i<p.fr;i++){const d=s2[i-1]-s2[i];if(d>p.ph*p.thr/100)st.push([i,d]);}
     const mg=[];for(const s of st){if(mg.length&&s[0]-mg.at(-1)[0]<3)mg[mg.length-1]=[s[0],mg.at(-1)[1]+s[1]];else mg.push(s.slice());}
     tot+=mg.reduce((a,s)=>a+Math.max(1,Math.round(s[1]/p.ph)),0);}
    return tot/R;});
   return [['Counted',ns,out],['Correct',[1,12],[1,12],'dash']];})(),{})]};});

E('recovery-after-bleaching','Recovery after bleaching','','Bleach a patch and watch it fill again. How fast it recovers gives the diffusion coefficient, and how far it recovers gives the share that can move at all.',
 'D:Diffusion coefficient (µm²/s):1:0.01:20;rad:Radius of the bleached spot (µm):1.5:0.3:6;mob:Share that can move (%):80:0:100;depth:Share bleached (%):70:20:100;dt:Time between frames (s):0.1:0.02:5;fr#:Frames after bleaching:60:10:200;ph#:Photons:600:50:4000;S#:Random seed:1:1:999',p=>{
 const r=rng(p.S);
 /* the classic solution for a circular spot: recovery through modified Bessel functions,
    approximated here by the half time relation of Axelrod */
 const tHalf=.224*p.rad*p.rad/p.D,ts=idx(p.fr).map(f=>(f+1)*p.dt);
 const F0=1-p.depth/100,Finf=1-(p.depth/100)*(1-p.mob/100)*1-0*p.mob;
 const ideal=ts.map(t=>{const f=1-Math.exp(-Math.log(2)*t/tHalf);return F0+(p.mob/100)*(1-F0)*f;});
 const meas=ideal.map(v=>{const c=v*p.ph+15;return (c+Math.sqrt(c+4)*r.normal()-15)/p.ph;/* the background beside the cell is taken off */});
 /* fit the recovery: a single exponential towards a plateau */
 const fit=(()=>{let best=[1e18,0,0,0];for(let q=1;q<=120;q++){const th=tHalf*Math.pow(10,(q-60)/40),E2=ts.map(t=>1-Math.exp(-Math.log(2)*t/th)),
   mE=mean(E2),my=mean(meas);let sxy=0,sxx=0;for(let i=0;i<ts.length;i++){sxy+=(E2[i]-mE)*(meas[i]-my);sxx+=(E2[i]-mE)**2;}
   const A=sxy/(sxx||1),B=my-A*mE,e=sum(idx(ts.length).map(i=>(meas[i]-(A*E2[i]+B))**2));
   if(e<best[0])best=[e,th,A,B];}return best;})();
 const thFit=fit[1],Dfit=.224*p.rad*p.rad/thFit,plateau=fit[2]+fit[3],mobFit=(plateau-F0)/Math.max(1e-9,1-F0);
 return {metrics:[['Diffusion coefficient put in (µm²/s)',p.D],['From the half time (µm²/s)',Dfit],['Error (%)',100*(Dfit/p.D-1)],
  ['Half time expected (s)',tHalf],['Half time fitted (s)',thFit],
  ['Share that can move, put in (%)',p.mob],['from the plateau (%)',100*mobFit],
  ['Brightness just after bleaching (share)',F0],['Plateau reached (share)',plateau],
  ['Frames before the half time',tHalf/p.dt],['Whole movie (s)',p.fr*p.dt]],
 note:'For a circular bleached spot the half time of recovery is about 0.22 times the squared radius over the diffusion coefficient, so the coefficient follows from the radius and the half time alone. Two practical requirements decide whether the number means anything: the frame rate must be fast enough to catch several points before the half time, and the bleach must be brief compared with it, or the molecules move during the bleach and the spot is larger and softer than assumed. The plateau gives the mobile share, but only after correcting for the bleaching caused by the observation itself, which is measured on a region outside the spot.',
 plots:[plot('Recovery curve','Time after bleaching (s)','Brightness of the spot (share of before)',[['Measured',ts,meas],['Fitted',ts,ts.map(t=>fit[2]*(1-Math.exp(-Math.log(2)*t/thFit))+fit[3]),'dash'],['Plateau',[0,ts.at(-1)],[plateau,plateau],'dash'],['Half time',[thFit,thFit],[F0,plateau],'dash']],{}),
  plot('Half time against the size of the spot','Radius of the bleached spot (µm)','Half time (s)',(()=>{const rs=lin(.3,6,20);
   return [['Expected',rs,rs.map(q=>.224*q*q/p.D)],['This spot',[p.rad],[tHalf],'dots']];})(),{})]};});
})();
