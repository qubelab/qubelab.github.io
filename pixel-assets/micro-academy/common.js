/* Image Processing for Microscopy Academy — shared image tools: synthetic microscope images,
   point spread functions, noise, filters, Fourier work, segmentation, measurement and tracking.
   Every picture is made with a fixed random seed, so a page always shows the same image. */
(()=>{'use strict';
if(typeof require!=='undefined'){if(!QSeq.ml)require('../ml-academy/common.js');if(!QSeq.opt)require('../optics-academy/common.js');}
const {lin,rng,map}=QSeq,{fft}=QSeq.opt,PI=Math.PI,TAU=2*PI;
QSeq.squareMaps=true;QSeq.defer=true;
const idx=n=>Array.from({length:n},(_,i)=>i),clamp=(v,a,b)=>v<a?a:v>b?b:v,sum=a=>{let s=0;for(const v of a)s+=v;return s;},mean=a=>sum(a)/(a.length||1);
const vari=a=>{const m=mean(a);let s=0;for(const v of a)s+=(v-m)**2;return s/Math.max(1,a.length-1);},sd=a=>Math.sqrt(vari(a));
const peak=a=>{let m=-Infinity;for(const v of a)if(v>m)m=v;return m;},low=a=>{let m=Infinity;for(const v of a)if(v<m)m=v;return m;};
// ---- images are Float64Array of n*n, row major, value = detected photons or grey level ------
const img=n=>new Float64Array(n*n),at=(a,n,i,j)=>a[clamp(i,0,n-1)*n+clamp(j,0,n-1)],cp=a=>Float64Array.from(a);
const apply=(a,f)=>{const o=new Float64Array(a.length);for(let i=0;i<a.length;i++)o[i]=f(a[i],i);return o;};
const add=(a,b)=>apply(a,(v,i)=>v+(b.length?b[i]:b)),mul=(a,b)=>apply(a,(v,i)=>v*(b.length?b[i]:b));
const norm=a=>{const lo=low(a),hi=peak(a);return apply(a,v=>(v-lo)/((hi-lo)||1));};
const rms=(a,b)=>{let s=0;for(let i=0;i<a.length;i++)s+=(a[i]-b[i])**2;return Math.sqrt(s/a.length);};
const corr=(a,b)=>{const ma=mean(a),mb=mean(b);let p=0,qa=0,qb=0;for(let i=0;i<a.length;i++){const x=a[i]-ma,y=b[i]-mb;p+=x*y;qa+=x*x;qb+=y*y;}return p/Math.sqrt((qa*qb)||1);};
// ---- random numbers and noise ---------------------------------------------------------------
const pois=(r,lam)=>{if(lam<=0)return 0;if(lam<30){const L=Math.exp(-lam);let k=0,p=1;do{k++;p*=r();}while(p>L);return k-1;}const v=lam+Math.sqrt(lam)*r.normal();return Math.max(0,Math.round(v));};
/* camera: photons -> counts. g electrons per count, read noise in electrons, offset in counts */
const camera=(ph,r,{g=1,read=2,off=100,full=65535,dark=0,qe=1}={})=>apply(ph,v=>{const e=pois(r,Math.max(0,v*qe+dark));return Math.min(full,Math.round(off+(e+read*r.normal())/g));});
// ---- point spread functions ------------------------------------------------------------------
/* Airy pattern of a circular lens; px = pixel size, lam and na in the same length unit */
const airy=(n,{na=1.4,lam=.52,px=.065,z=0,ni=1.518,raw=false}={})=>{const o=img(n),c=n>>1,k=TAU/lam;let s=0,I;
 if(z===0)I=v=>v<1e-9?1:(2*QSeq.opt.J1(v)/v)**2;
 else{/* defocus: I = |2∫J₀(vρ)exp(iuρ²/2)ρdρ|², tabulated against v; on the axis it is sinc²(u/4), dark first at 2nλ/NA² */const u=k*Math.abs(z)*na*na/ni,vm=k*na*px*(c+1)*Math.SQRT2,m=Math.max(60,Math.ceil((vm+u)/2)),h=.1,N=Math.ceil(vm/h)+2,T=new Float64Array(N),cs=[],sn=[];
  for(let q=0;q<m;q++){const p=(q+.5)/m;cs.push(2*p/m*Math.cos(u*p*p/2));sn.push(2*p/m*Math.sin(u*p*p/2));}
  for(let i=0;i<N;i++){let a=0,b=0;for(let q=0;q<m;q++){const J=QSeq.opt.J0(i*h*(q+.5)/m);a+=J*cs[q];b+=J*sn[q];}T[i]=a*a+b*b;}
  I=v=>{const q=Math.min(N-2,Math.floor(v/h)),f=v/h-q;return T[q]+f*(T[q+1]-T[q]);};}
 for(let i=0;i<n;i++)for(let j=0;j<n;j++){const v=I(k*na*Math.hypot(j-c,i-c)*px);o[i*n+j]=v;s+=v;}
 return raw?o:apply(o,v=>v/s);};
const gaussPSF=(n,sig)=>{const o=img(n),c=n>>1;let s=0;for(let i=0;i<n;i++)for(let j=0;j<n;j++){const v=Math.exp(-(((i-c)**2+(j-c)**2)/(2*sig*sig)));o[i*n+j]=v;s+=v;}return apply(o,v=>v/s);};
const fwhmOf=(psf,n)=>{/* width at half height of the central row, found outwards from the peak */
 const c=n>>1,row=idx(n).map(j=>psf[c*n+j]);let pk=0;for(let j=0;j<n;j++)if(row[j]>row[pk])pk=j;const m=row[pk];
 let a=0,b=n-1;for(let j=pk;j>0;j--)if(row[j]>=m/2&&row[j-1]<m/2){a=j-(row[j]-m/2)/(row[j]-row[j-1]);break;}
 for(let j=pk;j<n-1;j++)if(row[j]>=m/2&&row[j+1]<m/2){b=j+(row[j]-m/2)/(row[j]-row[j+1]);break;}
 return b-a;};
// ---- Fourier transforms on square images (n must be a power of two) ---------------------------
const fft2=(re,im,inverse)=>{const n=Math.round(Math.sqrt(re.length)),R=Float64Array.from(re),I=Float64Array.from(im||new Float64Array(re.length));
 const rr=new Float64Array(n),ii=new Float64Array(n);
 const line=(get,set)=>{for(let k=0;k<n;k++){const [a,b]=get(k);rr[k]=a;ii[k]=inverse?-b:b;}fft(rr,ii);for(let k=0;k<n;k++)set(k,rr[k],inverse?-ii[k]:ii[k]);};
 for(let i=0;i<n;i++)line(k=>[R[i*n+k],I[i*n+k]],(k,a,b)=>{R[i*n+k]=a;I[i*n+k]=b;});
 for(let j=0;j<n;j++)line(k=>[R[k*n+j],I[k*n+j]],(k,a,b)=>{R[k*n+j]=a;I[k*n+j]=b;});
 if(inverse){const s=1/(n*n);for(let i=0;i<R.length;i++){R[i]*=s;I[i]*=s;}}
 return {re:R,im:I,n};};
const fshift=(a)=>{const n=Math.round(Math.sqrt(a.length)),o=new Float64Array(a.length),h=n>>1;
 for(let i=0;i<n;i++)for(let j=0;j<n;j++)o[((i+h)%n)*n+(j+h)%n]=a[i*n+j];return o;};
const spec=F=>{const o=new Float64Array(F.re.length);for(let i=0;i<o.length;i++)o[i]=Math.hypot(F.re[i],F.im[i]);return fshift(o);};
/* circular convolution through the Fourier transform; the kernel is centred like an image */
const convF=(a,k)=>{const A=fft2(a,null,false),K=fft2(fshift(k),null,false),n=A.n,R=new Float64Array(a.length),I=new Float64Array(a.length);
 for(let i=0;i<R.length;i++){R[i]=A.re[i]*K.re[i]-A.im[i]*K.im[i];I[i]=A.re[i]*K.im[i]+A.im[i]*K.re[i];}
 return fft2(R,I,true).re;};
const freqs=n=>idx(n).map(i=>(i-(n>>1))/n); // cycles per pixel after fshift
// ---- small kernels and direct filtering --------------------------------------------------------
const conv=(a,n,k,m)=>{const o=img(n),c=(m-1)/2;for(let i=0;i<n;i++)for(let j=0;j<n;j++){let s=0;for(let u=0;u<m;u++)for(let v=0;v<m;v++)s+=k[u*m+v]*at(a,n,i+u-c,j+v-c);o[i*n+j]=s;}return o;};
const blur=(a,n,sig)=>{if(sig<=0)return cp(a);const m=2*Math.max(1,Math.ceil(3*sig))+1,c=(m-1)/2,w=idx(m).map(i=>Math.exp(-((i-c)**2)/(2*sig*sig))),s=sum(w),k=w.map(v=>v/s);
 const t=img(n),o=img(n);for(let i=0;i<n;i++)for(let j=0;j<n;j++){let v=0;for(let u=0;u<m;u++)v+=k[u]*at(a,n,i,j+u-c);t[i*n+j]=v;}
 for(let i=0;i<n;i++)for(let j=0;j<n;j++){let v=0;for(let u=0;u<m;u++)v+=k[u]*at(t,n,i+u-c,j);o[i*n+j]=v;}return o;};
const medianF=(a,n,rad)=>{const o=img(n),buf=[];for(let i=0;i<n;i++)for(let j=0;j<n;j++){buf.length=0;for(let u=-rad;u<=rad;u++)for(let v=-rad;v<=rad;v++)if(u*u+v*v<=rad*rad+1e-9)buf.push(at(a,n,i+u,j+v));buf.sort((x,y)=>x-y);o[i*n+j]=buf[buf.length>>1];}return o;};
const sobel=(a,n)=>{const gx=conv(a,n,[-1,0,1,-2,0,2,-1,0,1],3),gy=conv(a,n,[-1,-2,-1,0,0,0,1,2,1],3),o=img(n);
 for(let i=0;i<o.length;i++)o[i]=Math.hypot(gx[i],gy[i]);return {g:o,gx,gy};};
const laplace=(a,n)=>conv(a,n,[0,1,0,1,-4,1,0,1,0],3);
const log=(a,n,sig)=>{const b=blur(a,n,sig);return apply(laplace(b,n),v=>-v*sig*sig);}; // Laplacian of Gaussian, scale normalised
const unsharp=(a,n,sig,w)=>{const b=blur(a,n,sig);return apply(a,(v,i)=>v+w*(v-b[i]));};
/* bilateral filter: average only over neighbours of similar brightness */
const bilat=(a,n,sig,sigI,rad)=>{const o=img(n);for(let i=0;i<n;i++)for(let j=0;j<n;j++){let s=0,w=0;const c=a[i*n+j];
 for(let u=-rad;u<=rad;u++)for(let v=-rad;v<=rad;v++){const q=at(a,n,i+u,j+v),ws=Math.exp(-(u*u+v*v)/(2*sig*sig)-((q-c)**2)/(2*sigI*sigI));s+=ws*q;w+=ws;}o[i*n+j]=s/w;}return o;};
// ---- morphology on masks (Uint8Array) ----------------------------------------------------------
const disc=rad=>{const m=2*rad+1,k=[];for(let i=0;i<m;i++)for(let j=0;j<m;j++)k.push((i-rad)**2+(j-rad)**2<=rad*rad+1e-9?1:0);return {k,m};};
const morph=(mask,n,rad,grow)=>{const {k,m}=disc(rad),c=rad,o=new Uint8Array(n*n);
 for(let i=0;i<n;i++)for(let j=0;j<n;j++){let v=grow?0:1;
  for(let u=0;u<m&&(grow?!v:v);u++)for(let w=0;w<m;w++){if(!k[u*m+w])continue;const ii=clamp(i+u-c,0,n-1),jj=clamp(j+w-c,0,n-1),q=mask[ii*n+jj];if(grow&&q){v=1;break;}if(!grow&&!q){v=0;break;}}
  o[i*n+j]=v;}return o;};
const dilate=(m,n,r=1)=>morph(m,n,r,true),erode=(m,n,r=1)=>morph(m,n,r,false);
const open=(m,n,r=1)=>dilate(erode(m,n,r),n,r),close=(m,n,r=1)=>erode(dilate(m,n,r),n,r);
const greyOpen=(a,n,r)=>{/* grey level opening by a disc, used for the rolling ball background */
 const {k,m}=disc(r),c=r,er=img(n),o=img(n);
 for(let i=0;i<n;i++)for(let j=0;j<n;j++){let v=Infinity;for(let u=0;u<m;u++)for(let w=0;w<m;w++)if(k[u*m+w])v=Math.min(v,at(a,n,i+u-c,j+w-c));er[i*n+j]=v;}
 for(let i=0;i<n;i++)for(let j=0;j<n;j++){let v=-Infinity;for(let u=0;u<m;u++)for(let w=0;w<m;w++)if(k[u*m+w])v=Math.max(v,at(er,n,i+u-c,j+w-c));o[i*n+j]=v;}return o;};
const tophat=(a,n,r)=>{const b=greyOpen(a,n,r);return apply(a,(v,i)=>v-b[i]);};
const fillHoles=(mask,n)=>{const out=new Uint8Array(n*n),st=[];const push=(i,j)=>{if(i<0||j<0||i>=n||j>=n||out[i*n+j]||mask[i*n+j])return;out[i*n+j]=1;st.push([i,j]);};
 for(let i=0;i<n;i++){push(i,0);push(i,n-1);}for(let j=0;j<n;j++){push(0,j);push(n-1,j);}
 while(st.length){const [i,j]=st.pop();push(i+1,j);push(i-1,j);push(i,j+1);push(i,j-1);}
 const o=new Uint8Array(n*n);for(let i=0;i<o.length;i++)o[i]=mask[i]||!out[i]?1:0;return o;};
// ---- thresholds -------------------------------------------------------------------------------
const hist=(a,bins,lo,hi)=>{lo=lo??low(a);hi=hi??peak(a);const h=new Float64Array(bins),w=(hi-lo)/bins||1;
 for(const v of a)h[clamp(Math.floor((v-lo)/w),0,bins-1)]++;return {h,lo,hi,w,edges:idx(bins).map(i=>lo+(i+.5)*w)};};
const otsu=a=>{const {h,lo,w}=hist(a,256),tot=sum(h);let sa=0;for(let i=0;i<256;i++)sa+=i*h[i];
 let wb=0,sb=0,best=-1,th=0;for(let t=0;t<256;t++){wb+=h[t];if(!wb)continue;const wf=tot-wb;if(!wf)break;sb+=t*h[t];
  const mb=sb/wb,mf=(sa-sb)/wf,v=wb*wf*(mb-mf)**2;if(v>best){best=v;th=t;}}return lo+(th+.5)*w;};
const localTh=(a,n,rad,off)=>{const m=blur(a,n,rad);const o=new Uint8Array(n*n);for(let i=0;i<o.length;i++)o[i]=a[i]>m[i]+off?1:0;return o;};
const thresh=(a,t)=>{const o=new Uint8Array(a.length);for(let i=0;i<a.length;i++)o[i]=a[i]>t?1:0;return o;};
// ---- labelling, distance transform, watershed ---------------------------------------------------
const label=(mask,n,eight=true)=>{const L=new Int32Array(n*n).fill(0);let k=0;const st=[];
 const nb=eight?[[1,0],[-1,0],[0,1],[0,-1],[1,1],[1,-1],[-1,1],[-1,-1]]:[[1,0],[-1,0],[0,1],[0,-1]];
 for(let i=0;i<n;i++)for(let j=0;j<n;j++){if(!mask[i*n+j]||L[i*n+j])continue;k++;L[i*n+j]=k;st.push([i,j]);
  while(st.length){const [a,b]=st.pop();for(const [u,v] of nb){const y=a+u,x=b+v;if(y<0||x<0||y>=n||x>=n||!mask[y*n+x]||L[y*n+x])continue;L[y*n+x]=k;st.push([y,x]);}}}
 return {L,k};};
const edt=(mask,n)=>{/* exact squared distance to the nearest background pixel (Felzenszwalb) */
 const big=1e12,f=new Float64Array(n),d=new Float64Array(n*n),v=new Int32Array(n),z=new Float64Array(n+1);
 const tr=(get,set)=>{let kk=0;v[0]=0;z[0]=-big;z[1]=big;
  for(let q=1;q<n;q++){let s;for(;;){s=((get(q)+q*q)-(get(v[kk])+v[kk]*v[kk]))/(2*q-2*v[kk]);if(s<=z[kk])kk--;else break;}
   kk++;v[kk]=q;z[kk]=s;z[kk+1]=big;}
  kk=0;for(let q=0;q<n;q++){while(z[kk+1]<q)kk++;set(q,(q-v[kk])**2+get(v[kk]));}};
 for(let i=0;i<n;i++)for(let j=0;j<n;j++)d[i*n+j]=mask[i*n+j]?big:0;
 for(let i=0;i<n;i++){for(let j=0;j<n;j++)f[j]=d[i*n+j];const g=Float64Array.from(f);tr(q=>g[q],(q,val)=>{d[i*n+q]=val;});}
 for(let j=0;j<n;j++){const g=new Float64Array(n);for(let i=0;i<n;i++)g[i]=d[i*n+j];tr(q=>g[q],(q,val)=>{d[q*n+j]=val;});}
 return apply(d,q=>Math.sqrt(q));};
/* flooding watershed: seeds grow over the surface, lowest value first; mask limits the area */
const watershed=(surf,n,seeds,mask)=>{const L=Int32Array.from(seeds),Q=[];
 for(let i=0;i<n*n;i++)if(L[i])Q.push([surf[i],i]);
 Q.sort((a,b)=>a[0]-b[0]);
 while(Q.length){const [,p]=Q.shift(),i=(p/n)|0,j=p%n;
  for(const [u,v] of [[1,0],[-1,0],[0,1],[0,-1]]){const y=i+u,x=j+v;if(y<0||x<0||y>=n||x>=n)continue;const q=y*n+x;
   if(L[q]||(mask&&!mask[q]))continue;L[q]=L[p];
   let a=0,b=Q.length;const key=surf[q];while(a<b){const m=(a+b)>>1;if(Q[m][0]<key)a=m+1;else b=m;}Q.splice(a,0,[key,q]);}}
 return L;};
const localMax=(a,n,rad,minV)=>{const out=[];for(let i=0;i<n;i++)for(let j=0;j<n;j++){const v=a[i*n+j];if(v<minV)continue;let ok=true;
 for(let u=-rad;u<=rad&&ok;u++)for(let w=-rad;w<=rad;w++){if(!u&&!w)continue;const q=at(a,n,i+u,j+w);if(q>v||(q===v&&(i+u)*n+j+w<i*n+j)){ok=false;break;}}
 if(ok)out.push([i,j,v]);}return out;};
/* centre of mass of a small window around a peak: sub-pixel position */
const centroid=(a,n,i0,j0,rad)=>{let s=0,si=0,sj=0;for(let u=-rad;u<=rad;u++)for(let v=-rad;v<=rad;v++){const w=Math.max(0,at(a,n,i0+u,j0+v));s+=w;si+=w*(i0+u);sj+=w*(j0+v);}return s>0?[si/s,sj/s,s]:[i0,j0,0];};
// ---- region measurements -------------------------------------------------------------------------
const props=(L,k,n,inten)=>{const o=idx(k+1).map(()=>({area:0,si:0,sj:0,sum:0,per:0,ii:0,jj:0,ij:0,min:Infinity,max:-Infinity,edge:0}));
 for(let i=0;i<n;i++)for(let j=0;j<n;j++){const q=L[i*n+j];if(!q)continue;const p=o[q],v=inten?inten[i*n+j]:1;
  p.area++;p.si+=i;p.sj+=j;p.sum+=v;p.min=Math.min(p.min,v);p.max=Math.max(p.max,v);
  if(i===0||j===0||i===n-1||j===n-1)p.edge=1;
  for(const [u,w] of [[1,0],[-1,0],[0,1],[0,-1]]){const y=i+u,x=j+w;if(y<0||x<0||y>=n||x>=n||L[y*n+x]!==q){p.per++;break;}}}
 for(let q=1;q<=k;q++){const p=o[q];if(!p.area)continue;p.ci=p.si/p.area;p.cj=p.sj/p.area;}
 for(let i=0;i<n;i++)for(let j=0;j<n;j++){const q=L[i*n+j];if(!q)continue;const p=o[q];p.ii+=(i-p.ci)**2;p.jj+=(j-p.cj)**2;p.ij+=(i-p.ci)*(j-p.cj);}
 return o.slice(1).map((p,q)=>{const a=p.area||1,ii=p.ii/a,jj=p.jj/a,ij=p.ij/a,t=.5*(ii+jj),d=Math.sqrt(Math.max(0,.25*(ii-jj)**2+ij*ij)),l1=t+d,l2=Math.max(1e-9,t-d);
  return {id:q+1,area:p.area,x:p.cj,y:p.ci,sum:p.sum,mean:p.sum/a,min:p.min,max:p.max,per:p.per,edge:p.edge,
   major:4*Math.sqrt(l1),minor:4*Math.sqrt(l2),aspect:Math.sqrt(l1/l2),circ:Math.min(1,4*PI*p.area/(p.per*p.per||1)),angle:.5*Math.atan2(2*ij,ii-jj)*180/PI};}).filter(p=>p.area>0);};
const iou=(a,b)=>{let i=0,u=0;for(let q=0;q<a.length;q++){if(a[q]&&b[q])i++;if(a[q]||b[q])u++;}return u?i/u:0;};
const dice=(a,b)=>{let i=0,s=0;for(let q=0;q<a.length;q++){if(a[q]&&b[q])i++;s+=(a[q]?1:0)+(b[q]?1:0);}return s?2*i/s:0;};
// ---- scenes: what is under the microscope ---------------------------------------------------------
/* every scene returns the true object picture (photons before the lens) and a list of objects */
function scene(kind,n,p={},r){r=r||rng(1);const px=p.px??.065,t=img(n),obj=[];
 const ell=(cy,cx,a,b,ang,val,soft=1)=>{const ca=Math.cos(ang),sa=Math.sin(ang);
  for(let i=0;i<n;i++)for(let j=0;j<n;j++){const dy=i-cy,dx=j-cx,u=(dx*ca+dy*sa)/a,v=(-dx*sa+dy*ca)/b,q=Math.hypot(u,v);
   t[i*n+j]+=val/(1+Math.exp((q-1)/(soft/Math.max(a,b))));}};
 if(kind==='Round cells'||kind==='Nuclei'){const m=p.m??14,rad=p.rad??(n/14);let tries=0;
  while(obj.length<m&&tries++<900){const rr=p.flat?rad:rad*(.75+.5*r()),cy=rr+r()*(n-2*rr),cx=rr+r()*(n-2*rr);
   if(obj.some(o=>Math.hypot(o.y-cy,o.x-cx)<(o.r+rr)*(p.touch??1.25)))continue;
   const val=(p.bright??1)*(p.flat?1:(.6+.8*r()));ell(cy,cx,rr,p.flat?rr:rr*(.85+.3*r()),TAU*r(),val,p.soft??1.2);obj.push({y:cy,x:cx,r:rr,val});}}
 else if(kind==='Beads'){const m=p.m??20;for(let q=0;q<m;q++){const cy=4+r()*(n-8),cx=4+r()*(n-8),val=(p.bright??1)*(.5+r());
  t[Math.round(cy)*n+Math.round(cx)]+=val*100;obj.push({y:cy,x:cx,r:.5,val});}}
 else if(kind==='Filaments'){const m=p.m??8;for(let q=0;q<m;q++){let y=r()*n,x=r()*n,a=TAU*r();const val=(p.bright??1)*(.6+.6*r());
  for(let s=0;s<n*1.4;s++){a+=.12*r.normal();y+=Math.sin(a);x+=Math.cos(a);if(y<1||x<1||y>n-2||x>n-2)break;
   const i=Math.floor(y),j=Math.floor(x),fy=y-i,fx=x-j;
   t[i*n+j]+=val*(1-fy)*(1-fx);t[i*n+j+1]+=val*(1-fy)*fx;t[(i+1)*n+j]+=val*fy*(1-fx);t[(i+1)*n+j+1]+=val*fy*fx;}
  obj.push({y,x,r:1,val});}}
 else if(kind==='Cells with nuclei'){const m=p.m??8,rad=p.rad??(n/10);let tries=0;
  while(obj.length<m&&tries++<900){const rr=rad*(.8+.4*r()),cy=rr+r()*(n-2*rr),cx=rr+r()*(n-2*rr);
   if(obj.some(o=>Math.hypot(o.y-cy,o.x-cx)<(o.r+rr)*1.05))continue;
   ell(cy,cx,rr,rr*(.8+.3*r()),TAU*r(),(p.bright??1)*.45,1.6);ell(cy,cx,rr*.45,rr*.4,TAU*r(),(p.bright??1)*.9,1);
   obj.push({y:cy,x:cx,r:rr,val:1});}}
 else if(kind==='Grid of lines'){for(let i=0;i<n;i++)for(let j=0;j<n;j++)if(j%8<2||i%8<2)t[i*n+j]=p.bright??1;}
 else if(kind==='Star pattern'){const c=(n-1)/2;for(let i=0;i<n;i++)for(let j=0;j<n;j++){const a=Math.atan2(i-c,j-c),rr=Math.hypot(i-c,j-c);
  t[i*n+j]=rr<n*.47?(p.bright??1)*.5*(1+Math.cos(2*(p.spokes??16)*a)):0;}}
 return {t,obj,px};}
/* uneven illumination and a flat offset, as every real camera adds */
const shade=(a,n,amp,cy,cx)=>apply(a,(v,i)=>{const y=((i/n)|0)/n-(cy??.4),x=(i%n)/n-(cx??.6);return v*(1-amp*Math.min(1,(y*y+x*x)/.5));});
/* make the full picture: object -> blur by the point spread function -> camera */
function acquire(truth,n,{psf,photons=200,bg=5,cam={},r,shadeAmp=0}={}){
 let a=psf?convF(truth,psf):cp(truth);const m=peak(a)||1;
 a=apply(a,v=>Math.max(0,v)/m*photons+bg);
 if(shadeAmp)a=shade(a,n,shadeAmp);
 return camera(a,r||rng(1),cam);}
// ---- restoration ------------------------------------------------------------------------------------
const wiener=(a,psf,k)=>{const A=fft2(a,null,false),K=fft2(fshift(psf),null,false),R=new Float64Array(a.length),I=new Float64Array(a.length);
 for(let i=0;i<R.length;i++){const kr=K.re[i],ki=K.im[i],p=kr*kr+ki*ki,f=p/(p+k)/(p>1e-18?Math.sqrt(p):1);
  const ur=(A.re[i]*kr+A.im[i]*ki),ui=(A.im[i]*kr-A.re[i]*ki),nr=p>1e-18?ur/Math.sqrt(p):0,ni=p>1e-18?ui/Math.sqrt(p):0;
  R[i]=f*nr;I[i]=f*ni;}
 return fft2(R,I,true).re;};
const richLucy=(a,psf,iters)=>{const n=Math.round(Math.sqrt(a.length)),flip=new Float64Array(psf.length);
 for(let i=0;i<n;i++)for(let j=0;j<n;j++)flip[((n-i)%n)*n+(n-j)%n]=psf[i*n+j];
 let f=apply(a,v=>Math.max(v,1e-6));
 for(let t=0;t<iters;t++){const c=convF(f,psf),ratio=apply(a,(v,i)=>v/Math.max(c[i],1e-9)),u=convF(ratio,flip);
  f=apply(f,(v,i)=>Math.max(0,v*u[i]));}
 return f;};
// ---- Fourier ring correlation: how far out do two pictures of the same thing still agree -----------
function frc(a,b){const n=Math.round(Math.sqrt(a.length)),A=fft2(a,null,false),B=fft2(b,null,false),h=n>>1;
 const num=new Float64Array(h),d1=new Float64Array(h),d2=new Float64Array(h),cnt=new Float64Array(h);
 for(let i=0;i<n;i++)for(let j=0;j<n;j++){const fy=i>h?i-n:i,fx=j>h?j-n:j,q=Math.round(Math.hypot(fy,fx));if(q>=h)continue;const p=i*n+j;
  num[q]+=A.re[p]*B.re[p]+A.im[p]*B.im[p];d1[q]+=A.re[p]**2+A.im[p]**2;d2[q]+=B.re[p]**2+B.im[p]**2;cnt[q]++;}
 return idx(h).map(q=>({f:q/n,c:num[q]/Math.sqrt((d1[q]*d2[q])||1),n:cnt[q]}));}
// ---- tracking -----------------------------------------------------------------------------------------
/* link spots between two frames: nearest free partner within a maximum distance */
function linkFrames(A,B,maxD){const used=new Set(),out=[];
 /* B in order of its first coordinate, so that only spots within reach are compared */
 const pairs=[],o=B.map((b,j)=>j).sort((p,q)=>B[p][0]-B[q][0]);A.forEach((a,i)=>{let l=0,h=o.length;while(l<h){const m=(l+h)>>1;B[o[m]][0]<a[0]-maxD?l=m+1:h=m;}
  for(;l<o.length;l++){const j=o[l],b=B[j];if(b[0]>a[0]+maxD)break;const d=Math.sqrt((a[0]-b[0])**2+(a[1]-b[1])**2);if(d<=maxD)pairs.push([d,i,j]);}});
 pairs.sort((p,q)=>p[0]-q[0]);const ai=new Set();
 for(const [d,i,j] of pairs){if(ai.has(i)||used.has(j))continue;ai.add(i);used.add(j);out.push([i,j,d]);}
 return out;}
const msd=(tr,maxLag)=>idx(maxLag).map(l=>{const L=l+1;let s=0,c=0;for(let i=0;i+L<tr.length;i++){s+=(tr[i+L][0]-tr[i][0])**2+(tr[i+L][1]-tr[i][1])**2;c++;}return c?s/c:NaN;});
// ---- drawing helpers ------------------------------------------------------------------------------------
/* turn an image into a map with axes in micrometres */
const show=(title,a,n,px,opt={})=>{const ax=idx(n).map(i=>+(i*px).toFixed(4));return map(title,'x (µm)','y (µm)',ax,ax,a,{revy:true,...opt});};
const showPix=(title,a,n,opt={})=>map(title,'x (pixels)','y (pixels)',idx(n),idx(n),a,{revy:true,...opt});
/* outline a mask on top of a picture: the border pixels are set to the given value */
const overlay=(a,mask,n,val)=>{const o=cp(a);for(let i=0;i<n;i++)for(let j=0;j<n;j++){if(!mask[i*n+j])continue;
 let edge=false;for(const [u,v] of [[1,0],[-1,0],[0,1],[0,-1]]){const y=i+u,x=j+v;if(y<0||x<0||y>=n||x>=n||!mask[y*n+x]){edge=true;break;}}
 if(edge)o[i*n+j]=val;}return o;};
const colourLabels=(L,n,k)=>apply(Float64Array.from(L),v=>v?1+((v*2654435761)%997)/997:0);
const line=(a,n,y0,x0,y1,x1,m)=>{const d=Math.ceil(Math.hypot(y1-y0,x1-x0)*2),o=[];
 for(let q=0;q<=d;q++){const f=q/d,y=y0+f*(y1-y0),x=x0+f*(x1-x0),i=Math.floor(y),j=Math.floor(x),fy=y-i,fx=x-j;
  o.push((1-fy)*((1-fx)*at(a,n,i,j)+fx*at(a,n,i,j+1))+fy*((1-fx)*at(a,n,i+1,j)+fx*at(a,n,i+1,j+1)));}
 return o;};
/* light of a point in focus that passes a round pinhole, whose diameter is given in Airy units (1.22 λ/NA) */
const pinholeLight=q=>{const v=3.8317*q;return 1-QSeq.opt.J0(v)**2-QSeq.opt.J1(v)**2;};
QSeq.mi={pinholeLight,idx,clamp,sum,mean,vari,sd,peak,low,img,at,cp,apply,add,mul,norm,rms,corr,pois,camera,airy,gaussPSF,fwhmOf,fft2,fshift,spec,convF,freqs,
 conv,blur,medianF,sobel,laplace,log,unsharp,bilat,disc,dilate,erode,open,close,greyOpen,tophat,fillHoles,hist,otsu,localTh,thresh,label,edt,watershed,
 localMax,centroid,props,iou,dice,scene,shade,acquire,wiener,richLucy,frc,linkFrames,msd,show,showPix,overlay,colourLabels,line};
if(typeof module!=='undefined')module.exports=QSeq.mi;})();
