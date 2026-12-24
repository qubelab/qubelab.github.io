/* Instrumentation & Signal Processing Academy — shared helpers: complex numbers, noise, spectra, filters,
   magnetic fields of loops and statistics. Noise densities are one-sided; random data use fixed seeds. */
(()=>{'use strict';if(typeof require!=='undefined'&&!QSeq.ph)require('../photo-academy/common.js');const {lin,TAU,fft,ft,solve}=QSeq,{K,lg,gamma}=QSeq.ph,PI=Math.PI,MU0=4e-7*PI;
// complex numbers as pairs
const add=(a,b)=>[a[0]+b[0],a[1]+b[1]],mul=(a,b)=>[a[0]*b[0]-a[1]*b[1],a[0]*b[1]+a[1]*b[0]],div=(a,b)=>{const d=b[0]**2+b[1]**2;return [(a[0]*b[0]+a[1]*b[1])/d,(a[1]*b[0]-a[0]*b[1])/d];},abs=a=>Math.hypot(a[0],a[1]),arg=a=>Math.atan2(a[1],a[0]),par=(a,b)=>div(mul(a,b),add(a,b));
const db=v=>20*Math.log10(Math.max(v,1e-15)),sum=a=>{let s=0;for(const v of a)s+=v;return s;},mean=a=>sum(a)/a.length,sd=a=>{const m=mean(a);let s=0;for(const v of a)s+=(v-m)**2;return Math.sqrt(s/(a.length-1));},rms=a=>{let s=0;for(const v of a)s+=v*v;return Math.sqrt(s/a.length);};
const unwrap=a=>{let o=0;return a.map((v,i)=>{if(i){const d=v-a[i-1];if(d>PI)o-=TAU;else if(d<-PI)o+=TAU;}return v+o;});};
// n (power of two) samples of Gaussian noise with the one-sided density S(f) in unit²/Hz
const noise=(r,n,dt,S)=>{const re=new Float64Array(n),im=new Float64Array(n);for(let i=1;i<=n/2;i++){const a=Math.sqrt(S(i/(n*dt))*n/dt/4),x=a*r.normal(),y=i===n/2?0:a*r.normal();re[i]=x;im[i]=y;re[n-i]=x;im[n-i]=-y;}fft(re,im);return Array.from(re,v=>v/n);};
const white=(r,n,dt,S)=>{const s=Math.sqrt(S/(2*dt));return Array.from({length:n},()=>s*r.normal());};
// windows and Welch spectrum (one-sided density)
const WIN={'None (rectangle)':()=>1,'Hann':x=>.5-.5*Math.cos(TAU*x),'Hamming':x=>.54-.46*Math.cos(TAU*x),'Blackman':x=>.42-.5*Math.cos(TAU*x)+.08*Math.cos(2*TAU*x),'Flat top':x=>.21557895-.41663158*Math.cos(TAU*x)+.277263158*Math.cos(2*TAU*x)-.083578947*Math.cos(3*TAU*x)+.006947368*Math.cos(4*TAU*x)};
const welch=(y,dt,seg,w=WIN.Hann)=>{const W=Array.from({length:seg},(_,i)=>w(i/seg)),u=W.reduce((s,v)=>s+v*v,0),P=new Float64Array(seg/2+1);let k=0;for(let a=0;a+seg<=y.length;a+=seg/2){const re=new Float64Array(seg),im=new Float64Array(seg);let m=0;for(let i=0;i<seg;i++)m+=y[a+i]/seg;for(let i=0;i<seg;i++)re[i]=(y[a+i]-m)*W[i];fft(re,im);for(let i=0;i<=seg/2;i++)P[i]+=(re[i]**2+im[i]**2)*(i&&i<seg/2?2:1)*dt/u;k++;}return {f:Array.from(P,(_,i)=>i/(seg*dt)),S:Array.from(P,v=>v/k),k};};
// plain transform of a real or complex trace, padded; frequencies ascending
const dft=(re,im,dt,n)=>{const a=new Float64Array(n),b=new Float64Array(n);for(let i=0;i<re.length;i++){a[i]=re[i];if(im)b[i]=im[i];}fft(a,b);const o={f:[],re:[],im:[],mag:[]};for(let j=0;j<n;j++){const i=(j+n/2)%n;o.f.push((j-n/2)/(n*dt));o.re.push(a[i]);o.im.push(b[i]);o.mag.push(Math.hypot(a[i],b[i]));}return o;};
const ifft=(re,im)=>{const a=Float64Array.from(re),b=Float64Array.from(im,v=>-v);fft(a,b);const n=a.length;return [a.map(v=>v/n),b.map(v=>-v/n)];};
// analogue low-pass prototypes with a −3 dB point at 1 rad/s: poles
const POLES=(kind,n,ripple=1)=>{if(kind==='Butterworth')return Array.from({length:n},(_,k)=>{const a=PI*(2*k+n+1)/(2*n);return [Math.cos(a),Math.sin(a)];});if(kind==='Chebyshev'){const e=Math.sqrt(10**(ripple/10)-1),m=Math.asinh(1/e)/n,w3=Math.cosh(Math.acosh(Math.max(1,1/e))/n);return Array.from({length:n},(_,k)=>{const a=PI*(2*k+1)/(2*n);return [-Math.sinh(m)*Math.sin(a)/w3,Math.cosh(m)*Math.cos(a)/w3];});}
 // Bessel: roots of the reverse Bessel polynomial, scaled to −3 dB
 const c=Array.from({length:n+1},(_,k)=>gamma(2*n-k+1)/(2**(n-k)*gamma(k+1)*gamma(n-k+1)));let z=Array.from({length:n},(_,i)=>{const a=PI*(.55+.9*i/Math.max(1,n-1)*1);return [n*Math.cos(a)*.9,n*Math.sin(a)*.7+.01];});if(n===1)z=[[-1,0]];for(let it=0;it<400;it++)z=z.map((x,i)=>{let p=[c[n],0];for(let k=n-1;k>=0;k--)p=add(mul(p,x),[c[k],0]);let d=[1,0];z.forEach((y,j)=>{if(j!==i)d=mul(d,[x[0]-y[0],x[1]-y[1]]);});const q=div(p,d);return [x[0]-q[0],x[1]-q[1]];});
 const H=w=>abs(z.reduce((h,p)=>mul(h,div([-p[0],-p[1]],[-p[0],w-p[1]])),[1,0]));let a=.01,b=50;for(let i=0;i<80;i++){const m=(a+b)/2;H(m)>Math.SQRT1_2?a=m:b=m;}return z.map(p=>[p[0]/a,p[1]/a]);};
const respP=(P,w)=>P.reduce((h,p)=>mul(h,div([-p[0],-p[1]],[-p[0],w-p[1]])),[1,0]);
// complete elliptic integrals K(k²), E(k²); field of a current loop (radius a, 1 A) at cylindrical r, z in m → [Br, Bz] in T
const ell=m=>{let a=1,b=Math.sqrt(1-m),c=Math.sqrt(m),s=c*c/2,p=1;for(let i=0;i<40&&Math.abs(c)>1e-16;i++){const t=(a+b)/2;c=(a-b)/2;b=Math.sqrt(a*b);a=t;s+=p*c*c;p*=2;}return [PI/(2*a),PI/(2*a)*(1-s)];};
const loop=(a,r,z)=>{r=Math.abs(r);if(r<1e-9*a)return [0,MU0*a*a/2/(a*a+z*z)**1.5];const q=(a+r)**2+z*z,d=(a-r)**2+z*z,[k,e]=ell(Math.min(1-1e-14,4*a*r/q)),c=MU0/(2*PI*Math.sqrt(q));return [c*z/r*(-k+(a*a+r*r+z*z)/d*e),c*(k+(a*a-r*r-z*z)/d*e)];};
// statistics: incomplete gamma and beta functions, distributions, quantiles by bisection
const lgam=x=>{const c=[76.18009172947146,-86.50532032941677,24.01409824083091,-1.231739572450155,.1208650973866179e-2,-.5395239384953e-5];let y=x,s=1.000000000190015;for(const v of c)s+=v/++y;const t=x+5.5;return -t+(x+.5)*Math.log(t)+Math.log(2.5066282746310005*s/x);};
const gamP=(a,x)=>{if(x<=0)return 0;const f=Math.exp(-x+a*Math.log(x)-lgam(a));if(x<a+1){let s=1/a,t=s;for(let n=1;n<1000;n++){t*=x/(a+n);s+=t;if(t<s*1e-15)break;}return s*f;}let b=x+1-a,c=1e300,d=1/b,h=d;for(let i=1;i<1000;i++){const an=-i*(i-a);b+=2;d=1/(an*d+b||1e-300);c=b+an/c||1e-300;const e=d*c;h*=e;if(Math.abs(e-1)<1e-15)break;}return 1-f*h;};
const betaI=(a,b,x)=>{if(x<=0)return 0;if(x>=1)return 1;const f=Math.exp(lgam(a+b)-lgam(a)-lgam(b)+a*Math.log(x)+b*Math.log(1-x)),cf=(a,b,x)=>{let c=1,d=1/(1-(a+b)*x/(a+1)||1e-300),h=d;for(let m=1;m<500;m++){let q=m*(b-m)*x/((a+2*m-1)*(a+2*m));d=1/(1+q*d||1e-300);c=1+q/c||1e-300;h*=d*c;q=-(a+m)*(a+b+m)*x/((a+2*m)*(a+2*m+1));d=1/(1+q*d||1e-300);c=1+q/c||1e-300;const e=d*c;h*=e;if(Math.abs(e-1)<1e-15)break;}return h;};return x<(a+1)/(a+b+2)?f*cf(a,b,x)/a:1-f*cf(b,a,1-x)/b;};
const normCdf=z=>z<0?.5*(1-gamP(.5,z*z/2)):.5*(1+gamP(.5,z*z/2)),chi2Cdf=(x,n)=>gamP(n/2,x/2),tCdf=(t,n)=>{const p=.5*betaI(n/2,.5,n/(n+t*t));return t>0?1-p:p;},fCdf=(F,a,b)=>betaI(a/2,b/2,a*F/(a*F+b));
const quant=(cdf,p,a,b)=>{for(let i=0;i<90;i++){const m=(a+b)/2;cdf(m)<p?a=m:b=m;}return (a+b)/2;};
// inverse of a small matrix, polynomial fit, histogram, convolution on the same grid
const inv=A=>{const n=A.length,c=A.map((_,j)=>solve(A.map(r=>[...r]),A.map((_,i)=>+(i===j))));return A.map((_,i)=>c.map(v=>v[i]).slice(0,n));};
const hist=(a,lo,hi,n)=>{const h=Array(n).fill(0),w=(hi-lo)/n;for(const v of a){const k=Math.floor((v-lo)/w);if(k>=0&&k<n)h[k]++;}return {x:h.map((_,i)=>lo+(i+.5)*w),y:h.map(v=>v/(a.length*w)),n:h};};
const step=(xs,ys)=>{const X=[],Y=[],w=xs[1]-xs[0];xs.forEach((x,i)=>{X.push(x-w/2,x+w/2);Y.push(ys[i],ys[i]);});return [X,Y];};
const bell=(x,m,s)=>Math.exp(-(((x-m)/s)**2)/2)/(s*Math.sqrt(TAU));
const thin=(x,y,m=400)=>{const k=Math.max(1,Math.ceil(x.length/m)),f=(_,i)=>i%k===0;return [Array.from(x).filter(f),Array.from(y).filter(f)];};
QSeq.sg={MU0,add,mul,div,abs,arg,par,db,sum,mean,sd,rms,unwrap,noise,white,WIN,welch,dft,ifft,POLES,respP,ell,loop,lgam,gamP,betaI,normCdf,chi2Cdf,tCdf,fCdf,quant,inv,hist,step,bell,thin};
if(typeof module!=='undefined')module.exports=QSeq.sg;})();
