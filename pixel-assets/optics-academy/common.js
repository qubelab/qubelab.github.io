/* Optics Academy — shared helpers: glass data, exact ray tracing, thin films, two-dimensional Fourier propagation.
   Complex numbers are [re, im]; fields vary as exp(i(kz − ωt)), so an absorbing index is n + iκ. */
(()=>{'use strict';const {TAU,rad}=QSeq;
// radix-2 FFT with stored twiddle factors
const TW={};function fft(re,im){const n=re.length,t=TW[n]||(TW[n]=(()=>{const c=new Float64Array(n/2),s=new Float64Array(n/2),b=new Uint32Array(n),q=Math.log2(n);for(let i=0;i<n/2;i++){c[i]=Math.cos(TAU*i/n);s[i]=-Math.sin(TAU*i/n);}for(let i=0;i<n;i++){let v=0;for(let k=0;k<q;k++)if(i>>k&1)v|=1<<(q-1-k);b[i]=v;}return {c,s,b};})()),{c,s,b}=t;
 for(let i=0;i<n;i++){const j=b[i];if(i<j){const u=re[i],v=im[i];re[i]=re[j];im[i]=im[j];re[j]=u;im[j]=v;}}for(let h=1,st=n/2;h<n;h<<=1,st>>=1)for(let i=0;i<n;i+=h<<1)for(let k=0,w=0;k<h;k++,w+=st){const p=i+k,q=p+h,x=re[q]*c[w]-im[q]*s[w],y=re[q]*s[w]+im[q]*c[w];re[q]=re[p]-x;im[q]=im[p]-y;re[p]+=x;im[p]+=y;}}
const c={add:(a,b)=>[a[0]+b[0],a[1]+b[1]],sub:(a,b)=>[a[0]-b[0],a[1]-b[1]],mul:(a,b)=>[a[0]*b[0]-a[1]*b[1],a[0]*b[1]+a[1]*b[0]],div:(a,b)=>{const d=b[0]**2+b[1]**2;return [(a[0]*b[0]+a[1]*b[1])/d,(a[1]*b[0]-a[0]*b[1])/d];},abs2:a=>a[0]**2+a[1]**2,arg:a=>Math.atan2(a[1],a[0]),exp:p=>[Math.cos(p),Math.sin(p)],
 sqrt:a=>{const r=Math.hypot(...a),x=Math.sqrt(Math.max(0,(r+a[0])/2)),y=Math.sqrt(Math.max(0,(r-a[0])/2));return [x,a[1]<0?-y:y];},cos:a=>[Math.cos(a[0])*Math.cosh(a[1]),-Math.sin(a[0])*Math.sinh(a[1])],sin:a=>[Math.sin(a[0])*Math.cosh(a[1]),Math.cos(a[0])*Math.sinh(a[1])],k:v=>Array.isArray(v)?v:[v,0]};
// Sellmeier coefficients [B, C in µm²]
const SELL={'N-BK7':[[1.03961212,.00600069867],[.231792344,.0200179144],[1.01046945,103.560653]],'N-F2':[[1.39757037,.00995906143],[.159201403,.0546931752],[1.2686543,119.248346]],'N-SF11':[[1.73759695,.013188707],[.313747346,.0623068142],[1.89878101,155.23629]],'Fused silica':[[.6961663,.0684043**2],[.4079426,.1162414**2],[.8974794,9.896161**2]],'Water':[[.5684027565,.005101829712],[.1726177391,.01821153936],[.02086189578,.02620722293],[.1130748688,10.69792721]]};
const nOf=(g,nm)=>{const L=(nm/1e3)**2;return Math.sqrt(1+SELL[g].reduce((s,[b,k])=>s+b*L/(L-k),0));};
// approximate display colour of a wavelength
const rgb=nm=>{const f=(a,b,d,e)=>nm<a||nm>e?0:nm<b?(nm-a)/(b-a):nm>d?(e-nm)/(e-d):1,r=Math.min(1,f(580,645,780,900)+.45*f(380,400,410,440)),g=f(490,510,580,645),b=f(380,440,490,510);return `rgb(${[r,g,b].map(v=>Math.round(60+195*v)).join()})`;};
// Exact meridional trace. Surface: {z, R (0 = plane), n: index after it, H: half aperture, mirror}. Ray: {z,y,u: angle}
function trace(ray,n0,surf){let {z,y,u}=ray,n=n0,dir=1;const pts=[[z,y]];for(const s0 of surf){const s=Math.abs(s0.R)>1e6?{...s0,R:0}:s0;let dz=Math.cos(u)*dir,dy=Math.sin(u),t;if(!s.R)t=(s.z-z)/dz;else{const cx=s.z+s.R,b=(z-cx)*dz+y*dy,q=b*b-((z-cx)**2+y*y-s.R*s.R);if(q<0)return {pts,lost:1};const r=[-b-Math.sqrt(q),-b+Math.sqrt(q)].filter(v=>v>-1e-9);t=r.sort((a,b)=>Math.abs(z+a*dz-s.z)-Math.abs(z+b*dz-s.z))[0];if(t===undefined)return {pts,lost:1};}
  z+=t*dz;y+=t*dy;pts.push([z,y]);if(s.H&&Math.abs(y)>s.H)return {pts,lost:1};let nz=s.R?(z-s.z-s.R)/s.R:-1,ny=s.R?y/s.R:0;let ci=-(nz*dz+ny*dy);if(ci<0){nz=-nz;ny=-ny;ci=-ci;}
  if(s.mirror){dz+=2*ci*nz;dy+=2*ci*ny;}else{const m=n/s.n,k=1-m*m*(1-ci*ci);if(k<0)return {pts,lost:1,tir:1};const e=m*ci-Math.sqrt(k);dz=m*dz+e*nz;dy=m*dy+e*ny;n=s.n;}dir=dz<0?-1:1;u=Math.asin(Math.max(-1,Math.min(1,dy)));}
 return {pts,z,y,u,dir,at:Z=>y+Math.tan(u)*(Z-z)*dir,focus:Math.abs(u)<1e-12?Infinity:z-y/Math.tan(u)*dir};}
// Characteristic-matrix method for a stack. layers: [[index, thickness nm]]; pol 's' or 'p'
function film(n0,layers,ns,nm,th=0,pol='s'){const S=n0*Math.sin(th),co=n=>{const q=c.sub([1,0],c.div([S*S,0],c.mul(n,n)));let r=c.sqrt(q);if(c.mul(n,r)[1]<0)r=[-r[0],-r[1]];return r;},adm=n=>pol==='s'?c.mul(n,co(n)):c.div(n,co(n)),e0=adm([n0,0]),N=c.k(ns),es=adm(N);let B=[1,0],C=es;
 for(const [v,d] of layers.slice().reverse()){const n=c.k(v),e=adm(n),p=c.mul(c.mul(n,co(n)),[TAU*d/nm,0]),cs=c.cos(p),sn=c.mul([0,-1],c.sin(p));[B,C]=[c.add(c.mul(cs,B),c.div(c.mul(sn,C),e)),c.add(c.mul(c.mul(sn,e),B),c.mul(cs,C))];}
 const X=c.mul(e0,B),D=c.add(X,C),r=c.div(c.sub(X,C),D);return {r,R:c.abs2(r),T:4*e0[0]*es[0]/c.abs2(D)};}
// ---- two-dimensional fields: {n, re, im}, centre at index n/2 ----
const field=(n,f)=>{const re=new Float64Array(n*n),im=new Float64Array(n*n);for(let i=0;i<n;i++)for(let j=0;j<n;j++){const v=f(j-n/2,i-n/2);if(Array.isArray(v)){re[i*n+j]=v[0];im[i*n+j]=v[1];}else re[i*n+j]=v;}return {n,re,im};};
const shift=(a,n)=>{const o=new Float64Array(n*n),h=n/2;for(let i=0;i<n;i++)for(let j=0;j<n;j++)o[((i+h)%n)*n+(j+h)%n]=a[i*n+j];return o;};
// centred transform; inverse=true divides by n²
function ft2(F,inverse){const n=F.n;let re=shift(F.re,n),im=shift(F.im,n);if(inverse)im=im.map(v=>-v);const a=new Float64Array(n),b=new Float64Array(n);
 for(let i=0;i<n;i++){a.set(re.subarray(i*n,i*n+n));b.set(im.subarray(i*n,i*n+n));fft(a,b);re.set(a,i*n);im.set(b,i*n);}for(let j=0;j<n;j++){for(let i=0;i<n;i++){a[i]=re[i*n+j];b[i]=im[i*n+j];}fft(a,b);for(let i=0;i<n;i++){re[i*n+j]=a[i];im[i*n+j]=b[i];}}
 if(inverse){const s=1/n/n;re=re.map(v=>v*s);im=im.map(v=>-v*s);}return {n,re:shift(re,n),im:shift(im,n)};}
const inten=F=>{const o=new Float64Array(F.re.length);for(let i=0;i<o.length;i++)o[i]=F.re[i]**2+F.im[i]**2;return o;};
const times=(F,f)=>{const n=F.n,G={n,re:new Float64Array(n*n),im:new Float64Array(n*n)};for(let i=0;i<n;i++)for(let j=0;j<n;j++){const k=i*n+j,v=f(j-n/2,i-n/2,k),a=Array.isArray(v)?v:[v,0];G.re[k]=F.re[k]*a[0]-F.im[k]*a[1];G.im[k]=F.re[k]*a[1]+F.im[k]*a[0];}return G;};
// band-limited angular-spectrum propagation; lengths in the same unit
const propagate=(F,dx,lam,z)=>{const n=F.n,df=1/(n*dx),lim=1/(lam*Math.sqrt((2*df*z)**2+1));return ft2(times(ft2(F),(j,i)=>{const u=j*df,v=i*df,q=1/lam**2-u*u-v*v;return q<=0||Math.abs(u)>lim||Math.abs(v)>lim?0:c.exp(TAU*z*(Math.sqrt(q)-1/lam));}),true);};
// central m×m part of an n×n map
const crop=(a,n,m)=>{const o=new Float64Array(m*m),s=(n-m)/2;for(let i=0;i<m;i++)for(let j=0;j<m;j++)o[i*m+j]=a[(i+s)*n+j+s];return o;};
const peak=a=>{let m=-Infinity;for(const v of a)if(v>m)m=v;return m;};const unit=a=>{const m=peak(a)||1;return a.map(v=>v/m);};
const axis=(m,dx)=>Array.from({length:m},(_,i)=>(i-m/2)*dx);
function J1(x){const a=Math.abs(x);let r;if(a<8){const y=x*x;r=x*(72362614232+y*(-7895059235+y*(242396853.1+y*(-2972611.439+y*(15704.4826+y*-30.16036606)))))/(144725228442+y*(2300535178+y*(18583304.74+y*(99447.43394+y*(376.9991397+y)))));}else{const z=8/a,y=z*z,q=a-2.356194491;r=Math.sqrt(.636619772/a)*(Math.cos(q)*(1+y*(.183105e-2+y*(-.3516396496e-4+y*(.2457520174e-5+y*-.240337019e-6))))-z*Math.sin(q)*(.04687499995+y*(-.2002690873e-3+y*(.8449199096e-5+y*(-.88228987e-6+y*.105787412e-6)))));if(x<0)r=-r;}return r;}
function J0(x){const a=Math.abs(x);if(a<8){const y=x*x;return (57568490574+y*(-13362590354+y*(651619640.7+y*(-11214424.18+y*(77392.33017+y*-184.9052456)))))/(57568490411+y*(1029532985+y*(9494680.718+y*(59272.64853+y*(267.8532712+y)))));}const z=8/a,y=z*z,q=a-.785398164;return Math.sqrt(.636619772/a)*(Math.cos(q)*(1+y*(-.1098628627e-2+y*(.2734510407e-4+y*(-.2073370639e-5+y*.2093887211e-6))))-z*Math.sin(q)*(-.1562499995e-1+y*(.1430488765e-3+y*(-.6911147651e-5+y*(.7621095161e-6-y*.934935152e-7)))));}
const jinc=x=>Math.abs(x)<1e-6?1:2*J1(x)/x,sinc=x=>Math.abs(x)<1e-9?1:Math.sin(x)/x;
// Fresnel integrals C, S by Simpson quadrature on a cumulative grid
function fresnelCS(xs){const M=Math.max(...xs.map(Math.abs),1),n=Math.ceil(M*M*60+400),h=M/n,C=[0],S=[0],f=t=>[Math.cos(Math.PI*t*t/2),Math.sin(Math.PI*t*t/2)];for(let i=0;i<n;i++){const a=f(i*h),m=f((i+.5)*h),b=f((i+1)*h);C.push(C[i]+h/6*(a[0]+4*m[0]+b[0]));S.push(S[i]+h/6*(a[1]+4*m[1]+b[1]));}return xs.map(x=>{const q=Math.abs(x)/h,i=Math.min(n-1,Math.floor(q)),r=q-i,s=Math.sign(x);return [s*(C[i]+r*(C[i+1]-C[i])),s*(S[i]+r*(S[i+1]-S[i]))];});}
const mat=(...M)=>M.reduce((A,B)=>[[A[0][0]*B[0][0]+A[0][1]*B[1][0],A[0][0]*B[0][1]+A[0][1]*B[1][1]],[A[1][0]*B[0][0]+A[1][1]*B[1][0],A[1][0]*B[0][1]+A[1][1]*B[1][1]]]);
const free=d=>[[1,d],[0,1]],lens=f=>[[1,0],[-1/f,1]];
QSeq.opt={fft,c,SELL,nOf,rgb,trace,film,field,ft2,inten,times,propagate,crop,peak,unit,axis,J0,J1,jinc,sinc,fresnelCS,mat,free,lens,shift};QSeq.squareMaps=true;})();
