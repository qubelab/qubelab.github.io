/* Quantum Mechanics Academy — shared helpers: bound states, wavepackets, special functions, two-level systems.
   Units: eV, nm, fs. HB = ħ in eV fs, K2 = ħ²/2mₑ in eV nm². Numerics shared with the photophysics academy (QSeq.ph). */
(()=>{'use strict';if(!QSeq.ph&&typeof require!=='undefined')require('../photo-academy/common.js');const {lin,fft,TAU}=QSeq;QSeq.squareMaps=true;
const HB=.6582119569,K2=.0380998212,RY=13.605693123,A0=.0529177211,MUB=5.7883818e-5;
// lowest n states of −k ψ'' + V ψ = E ψ on a uniform grid with ψ = 0 beyond both ends: Sturm bisection and inverse iteration
function bound(V,h,k,n){const N=V.length,e=-k/h/h,d=V.map(v=>v-2*e),count=E=>{let c=0,q=1;for(let i=0;i<N;i++){q=d[i]-E-(i?e*e/q:0);if(q===0)q=1e-300;if(q<0)c++;}return c;};let lo=Math.min(...V)-1e-9,hi0=Math.max(...d)-2*e,out=[];
 for(let s=0;s<Math.min(n,N);s++){let a=lo,b=hi0;for(let i=0;i<90&&b-a>1e-14*Math.max(1,Math.abs(a)+Math.abs(b))*4;i++){const m=(a+b)/2;count(m)>s?b=m:a=m;}const E=(a+b)/2;lo=a;let x=Float64Array.from({length:N},(_,i)=>1+.37*Math.sin(i*1.7+s));
  for(let it=0;it<4;it++){for(const o of out)if(Math.abs(o.e-E)<1e-7*(1+Math.abs(E))){let p=0;for(let i=0;i<N;i++)p+=o.v[i]*x[i];for(let i=0;i<N;i++)x[i]-=p*h*o.v[i];}x=tri(d,e,E+1e-12*(1+Math.abs(E)),x);let m=0;for(const v of x)m+=v*v;m=Math.sqrt(m*h);for(let i=0;i<N;i++)x[i]/=m;}
  let mx=0;for(const v of x)mx=Math.max(mx,Math.abs(v));const f=x.find(v=>Math.abs(v)>.02*mx)||1;out.push({e:E,v:Array.from(x,v=>f<0?-v:v)});}return out;}
// (T − E) x = b for a symmetric tridiagonal T with constant off-diagonal e; partial pivoting
function tri(d,e,E,b){const N=d.length,u=new Float64Array(N),v=new Float64Array(N),w=new Float64Array(N),y=Float64Array.from(b);let p=d[0]-E,q=N>1?e:0;for(let i=0;i<N-1;i++){const a=e,c=d[i+1]-E,g=i<N-2?e:0;if(Math.abs(p)>=Math.abs(a)){if(!p)p=1e-300;const m=a/p;u[i]=p;v[i]=q;w[i]=0;p=c-m*q;q=g;y[i+1]-=m*y[i];}else{const m=p/a;u[i]=a;v[i]=c;w[i]=g;const t=y[i];y[i]=y[i+1];y[i+1]=t-m*y[i];p=q-m*c;q=-m*g;}}u[N-1]=p||1e-300;const x=new Float64Array(N);for(let i=N-1;i>=0;i--)x[i]=(y[i]-(i<N-1?v[i]*x[i+1]:0)-(i<N-2?w[i]*x[i+2]:0))/u[i];return x;}
// split-operator propagation of ψ = {re, im} on N = 2^m points; V in eV, dx in nm, dt in fs, mass in mₑ; absorb: optional mask
function propagate(psi,V,dx,dt,steps,mass=1,mask=null){const N=V.length,{re,im}=psi,vc=V.map(v=>Math.cos(v*dt/2/HB)),vs=V.map(v=>-Math.sin(v*dt/2/HB)),kc=new Float64Array(N),ks=new Float64Array(N);for(let i=0;i<N;i++){const k=TAU*(i<N/2?i:i-N)/(N*dx),a=K2/mass*k*k*dt/HB;kc[i]=Math.cos(a)/N;ks[i]=-Math.sin(a)/N;}
 const turn=(c,s)=>{for(let i=0;i<N;i++){const a=re[i],b=im[i];re[i]=a*c[i]-b*s[i];im[i]=a*s[i]+b*c[i];}};for(let q=0;q<steps;q++){turn(vc,vs);fft(re,im);turn(kc,ks);fft(im,re);turn(vc,vs);if(mask)for(let i=0;i<N;i++){re[i]*=mask[i];im[i]*=mask[i];}}return psi;}
// Gaussian packet: |ψ|² has standard deviation s; k0 in nm⁻¹
const packet=(x,x0,s,k0)=>{const a=(TAU*s*s)**-.25,g=x.map(v=>a*Math.exp(-((v-x0)**2)/(4*s*s)));return {re:Float64Array.from(g,(v,i)=>v*Math.cos(k0*(x[i]-x0))),im:Float64Array.from(g,(v,i)=>v*Math.sin(k0*(x[i]-x0)))};};
const dens=p=>Array.from(p.re,(v,i)=>v*v+p.im[i]**2);
const mean=(x,p,f=v=>v)=>{let a=0,b=0;for(let i=0;i<x.length;i++){a+=p[i]*f(x[i]);b+=p[i];}return a/b;};
// thin a map to at most m columns
const every=(a,m)=>{const s=Math.ceil(a.length/m);return Array.from(a).filter((_,i)=>i%s===0);};
const lf=n=>{let s=0;for(let i=2;i<=n;i++)s+=Math.log(i);return s;};
// oscillator functions φ_n(q), q = x/√(ħ/mω)
const osc=(n,q)=>{let a=Math.PI**-.25*Math.exp(-q*q/2),b=0;for(let k=0;k<n;k++){const c=q*Math.sqrt(2/(k+1))*a-Math.sqrt(k/(k+1))*b;b=a;a=c;}return a;};
const lag=(n,a,x)=>{let p=1,q=0;for(let k=0;k<n;k++){const r=((2*k+1+a-x)*p-(k+a)*q)/(k+1);q=p;p=r;}return p;};
// normalized hydrogenic radial function, r in Bohr radii
const radial=(n,l,r,Z=1)=>{const p=2*Z*r/n;return Math.sqrt((2*Z/n)**3/(2*n)*Math.exp(lf(n-l-1)-lf(n+l)))*Math.exp(-p/2)*p**l*lag(n-l-1,2*l+1,p);};
// θ part of the spherical harmonic, normalized with exp(imφ)
const ylm=(l,m,c)=>{const M=Math.abs(m),s=Math.sqrt(Math.max(0,1-c*c));let p=1;for(let i=1;i<=M;i++)p*=-(2*i-1)*s;let q=0;for(let k=M;k<l;k++){const r=((2*k+1)*c*p-(k+M)*q)/(k-M+1);q=p;p=r;}return (m<0&&M%2?-1:1)*Math.sqrt((2*l+1)/(4*Math.PI)*Math.exp(lf(l-M)-lf(l+M)))*p;};
// Clebsch–Gordan coefficient ⟨a α b β | c γ⟩ (Racah)
const cg=(a,al,b,be,c,ga)=>{if(Math.abs(al+be-ga)>1e-9||c<Math.abs(a-b)-1e-9||c>a+b+1e-9||Math.abs(al)>a||Math.abs(be)>b||Math.abs(ga)>c)return 0;const f=v=>lf(Math.round(v)),P=.5*(Math.log(2*c+1)+f(a+b-c)+f(a-b+c)+f(-a+b+c)-f(a+b+c+1)+f(a+al)+f(a-al)+f(b+be)+f(b-be)+f(c+ga)+f(c-ga));let s=0;for(let k=0;k<200;k++){const u=[k,a+b-c-k,a-al-k,b+be-k,c-b+al+k,c-a-be+k].map(Math.round);if(u[1]<0||u[2]<0||u[3]<0)break;if(u.some(v=>v<0))continue;s+=(k%2?-1:1)*Math.exp(P-u.reduce((t,v)=>t+f(v),0));}return s;};
// spherical Bessel functions j_l, n_l
const sph=(l,x)=>{const s=Math.sin(x),c=Math.cos(x);let n0=-c/x,n1=-c/x/x-s/x;const n=l===0?n0:(()=>{for(let k=1;k<l;k++)[n0,n1]=[n1,(2*k+1)/x*n1-n0];return n1;})();let j;if(x>l+1){let j0=s/x,j1=s/x/x-c/x;if(l===0)j=j0;else{for(let k=1;k<l;k++)[j0,j1]=[j1,(2*k+1)/x*j1-j0];j=j1;}}else{let a=0,b=1e-250,L=l+20+Math.ceil(x),r=0;for(let k=L;k>0;k--){const t=(2*k+1)/x*b-a;a=b;b=t;if(k-1===l)r=b;if(Math.abs(b)>1e200){a/=1e200;b/=1e200;r/=1e200;}}j=(l===0?b:r)/b*s/x;if(Math.abs(s)<1e-8)j=0;}return [j,n];};
// cylindrical Bessel functions of integer order from the integral
const besJ=(n,x)=>{const M=Math.max(60,Math.ceil(2*(Math.abs(x)+Math.abs(n))+30));let s=0;for(let k=0;k<M;k++){const t=Math.PI*(k+.5)/M;s+=Math.cos(n*t-x*Math.sin(t));}return s/M;};
// two-level evolution: Bloch vector v turned about w (rad per unit) for time t
const turn=(v,w,t)=>{const n=Math.hypot(...w);if(!n)return v.slice();const u=w.map(a=>a/n),c=Math.cos(n*t),s=Math.sin(n*t),d=(1-c)*(u[0]*v[0]+u[1]*v[1]+u[2]*v[2]);return [v[0]*c+(u[1]*v[2]-u[2]*v[1])*s+u[0]*d,v[1]*c+(u[2]*v[0]-u[0]*v[2])*s+u[1]*d,v[2]*c+(u[0]*v[1]-u[1]*v[0])*s+u[2]*d];};
// transmission through piecewise constant barriers [[V, width], …] with V = 0 on the left and Vr on the right
const transmit=(E,L,mass=1,Vr=0)=>{const K=V=>{const q=(E-V)*mass/K2;return q>=0?[Math.sqrt(q),0]:[0,Math.sqrt(-q)];},M=(a,b)=>[a[0]*b[0]-a[1]*b[1],a[0]*b[1]+a[1]*b[0]],D=(a,b)=>{const n=b[0]*b[0]+b[1]*b[1]||1e-300;return [(a[0]*b[0]+a[1]*b[1])/n,(a[1]*b[0]-a[0]*b[1])/n];};if(E<=0||E<=Vr)return 0;const k0=K(0),kr=K(Vr);let f=[1,0],g=[-kr[1],kr[0]];/* ψ and ψ' from the right end */let ls=0;
 for(let i=L.length-1;i>=0;i--){const [V,w]=L[i],q=(E-V)*mass/K2,r=Math.sqrt(Math.abs(q)),z=r*w;let c,s,t;if(r<1e-9){c=1;s=w;t=0;}else if(q>0){c=Math.cos(z);s=Math.sin(z)/r;t=r*Math.sin(z);}else{const ez=Math.min(z,300);c=Math.cosh(ez);s=Math.sinh(ez)/r;t=-r*Math.sinh(ez);if(z>300)ls+=z-300;}const F=[f[0]*c-g[0]*s,f[1]*c-g[1]*s],H=[f[0]*t+g[0]*c,f[1]*t+g[1]*c],m=Math.hypot(...F,...H);f=F.map(v=>v/m);g=H.map(v=>v/m);ls+=Math.log(m);}
 const a=D(g,[0,k0[0]]),A=[(f[0]+a[0])/2,(f[1]+a[1])/2];return kr[0]/k0[0]*Math.exp(-2*ls)/(A[0]*A[0]+A[1]*A[1]);};
// all eigenvalues of a real symmetric matrix by Householder reduction and bisection; v(k): eigenvector by inverse iteration
function symEig(A){const n=A.length;if(n===1)return {e:[A[0][0]],v:()=>[1]};const a=A.map(r=>Float64Array.from(r)),d=new Float64Array(n),o=new Float64Array(n),Q=[];for(let k=0;k<n-2;k++){let s=0;for(let i=k+1;i<n;i++)s+=a[i][k]**2;s=Math.sqrt(s);if(s<1e-14){Q.push(null);continue;}const u=new Float64Array(n),al=a[k+1][k]>0?-s:s;for(let i=k+1;i<n;i++)u[i]=a[i][k];u[k+1]-=al;let h=0;for(const v of u)h+=v*v;if(h<1e-28){Q.push(null);continue;}const p=new Float64Array(n);let K=0;for(let i=k;i<n;i++){let t=0;const r=a[i];for(let j=k+1;j<n;j++)t+=r[j]*u[j];p[i]=2*t/h;}for(let i=k+1;i<n;i++)K+=u[i]*p[i];K/=h;for(let i=k;i<n;i++)p[i]-=K*u[i];for(let i=k;i<n;i++){const r=a[i],x=u[i],y=p[i];for(let j=k;j<n;j++)r[j]-=x*p[j]+y*u[j];}Q.push([u,h]);}for(let i=0;i<n;i++){d[i]=a[i][i];if(i)o[i]=a[i][i-1];}
 let R=0;for(let i=0;i<n;i++)R=Math.max(R,Math.abs(d[i])+Math.abs(o[i])+Math.abs(o[i+1]||0));const cnt=E=>{let c=0,q=1;for(let i=0;i<n;i++){q=d[i]-E-(i?o[i]*o[i]/q:0);if(Math.abs(q)<1e-300)q=-1e-300;if(q<0)c++;}return c;},e=[];for(let s=0;s<n;s++){let x=s?e[s-1]-1e-12*R:-R-1e-9,y=R+1e-9;for(let i=0;i<52;i++){const m=(x+y)/2;cnt(m)>s?y=m:x=m;}e.push((x+y)/2);}
 return {e,v:k=>{const E0=e[k]+1e-11*R,m=A.map((r,i)=>{const q=Array.from(r);q[i]-=E0;return q;});let x=Array.from({length:n},(_,i)=>1+.3*Math.sin(3*i+1));for(let it=0;it<3;it++){x=QSeq.solve(m,x);const w=Math.hypot(...x);x=x.map(v=>v/w);}return x;}};}
QSeq.qm={symEig,HB,K2,RY,A0,MUB,bound,tri,propagate,packet,dens,mean,every,lf,osc,lag,radial,ylm,cg,sph,besJ,turn,transmit};
if(typeof module!=='undefined')module.exports=QSeq.qm;})();
