/* Solid State & Spintronics Academy — shared helpers (QSeq.so): constants, roots and minima, Debye and Fermi integrals,
   eigenvalues of tridiagonal matrices, contour lines and small complex numbers. Uses the matrix tools of the mathematics academy. */
(()=>{'use strict';if(typeof require!=='undefined'&&!QSeq.ma)require('../math-academy/common.js');const {K,lg}=QSeq.ph,{gauss,idx,sum}=QSeq.ma,PI=Math.PI;
const U={muB:9.2740100783e-24,mu0:1.25663706212e-6,phi0:2.067833848e-15,g0:7.748091729e-5,RK:25812.80745,gam:1.76085963e11,u:1.66053906660e-27,ge:2.00231930436,muBeV:5.7883818060e-5,L0:2.4430e-8};
// root of f between a and b (signs must differ)
function root(f,a,b,n=100){let x=f(a);if(x===0)return a;for(let i=0;i<n;i++){const m=(a+b)/2,v=f(m);if(v===0||Math.abs(b-a)<1e-15*Math.max(1e-300,Math.abs(m)))return m;if((v>0)===(x>0)){a=m;x=v;}else b=m;}return (a+b)/2;}
// smallest value of f between a and b (golden section)
function least(f,a,b,n=80){const g=(Math.sqrt(5)-1)/2;let c=b-g*(b-a),d=a+g*(b-a),x=f(c),y=f(d);for(let i=0;i<n;i++){if(x<y){b=d;d=c;y=x;c=b-g*(b-a);x=f(c);}else{a=c;c=d;x=y;d=a+g*(b-a);y=f(d);}}return (a+b)/2;}
const integ=(f,a,b,n=64,parts=1)=>{let s=0;for(let k=0;k<parts;k++){const [x,w]=gauss(n,a+(b-a)*k/parts,a+(b-a)*(k+1)/parts);for(let i=0;i<n;i++)s+=w[i]*f(x[i]);}return s;};
// logistic (Fermi) function of E/kT, heat capacity of the Debye model in units of 3R
const fermi=x=>x>700?0:x<-700?1:1/(1+Math.exp(x)),debyeC=(T,D)=>{if(T<=0)return 0;const y=D/T;return 3/y**3*integ(x=>x<1e-6?x*x:x>300?0:x**4*Math.exp(-x)/(1-Math.exp(-x))**2,0,Math.min(y,60),48,3);};
// Fermi integral of order j, F_j(η)=∫x^j/(1+exp(x−η))dx without prefactor
const fint=(j,e)=>{const top=Math.max(e,0)+40,g=u=>{const x=u*u;return 2*u**(2*j+1)*fermi(x-e);};return integ(g,0,Math.sqrt(top),48,8);};
// normalised F½ after Bednarczyk and Bednarczyk (error below 0.4 %)
const fhalf=e=>{const v=e**4+50+33.6*e*(1-.68*Math.exp(-.17*(e+1)**2));return 1/(Math.exp(-e)+.75*Math.sqrt(PI)*v**-.375);};
// lowest eigenvalues of a symmetric tridiagonal matrix (Sturm bisection) with eigenvectors (inverse iteration)
function tri(d,e,m,vec=true){const n=d.length;let lo=Infinity,hi=-Infinity;for(let i=0;i<n;i++){const r=Math.abs(e[i-1]||0)+Math.abs(i<n-1?e[i]:0);lo=Math.min(lo,d[i]-r);hi=Math.max(hi,d[i]+r);}const cnt=x=>{let c=0,q=1;for(let i=0;i<n;i++){q=d[i]-x-(i?e[i-1]**2/(q||1e-300):0);if(q<0)c++;}return c;},E=[],V=[];
 for(let k=0;k<m;k++){let a=k?E[k-1]:lo,b=hi;for(let i=0;i<80&&b-a>1e-14*(hi-lo);i++){const c=(a+b)/2;if(cnt(c)>k)b=c;else a=c;}E.push((a+b)/2);if(!vec)continue;const s=E[k]+1e-13*(hi-lo);let x=idx(n).map(i=>1+.1*Math.sin(3.7*i+k));for(let it=0;it<3;it++){const c=Array(n),y=Array(n);let p=d[0]-s||1e-30;c[0]=e[0]/p;y[0]=x[0]/p;for(let i=1;i<n;i++){p=d[i]-s-e[i-1]*c[i-1]||1e-30;c[i]=(e[i]||0)/p;y[i]=(x[i]-e[i-1]*y[i-1])/p;}for(let i=n-2;i>=0;i--)y[i]-=c[i]*y[i+1];const l=Math.sqrt(sum(y.map(v=>v*v)));x=y.map(v=>v/l);}V.push(x);}return {e:E,v:V};}
// contour line f = c on a grid: list of short segments
function contour(xs,ys,z,c){const o=[],nx=xs.length,Z=(i,j)=>z[i*nx+j]-c;for(let i=0;i<ys.length-1;i++)for(let j=0;j<nx-1;j++){const q=[[Z(i,j),xs[j],ys[i]],[Z(i,j+1),xs[j+1],ys[i]],[Z(i+1,j+1),xs[j+1],ys[i+1]],[Z(i+1,j),xs[j],ys[i+1]]],p=[];for(let k=0;k<4;k++){const a=q[k],b=q[(k+1)%4];if((a[0]>0)!==(b[0]>0)){const t=a[0]/(a[0]-b[0]);p.push([a[1]+t*(b[1]-a[1]),a[2]+t*(b[2]-a[2])]);}}for(let k=0;k+1<p.length;k+=2)o.push([p[k],p[k+1]]);}return o;}
const Z={add:(a,b)=>[a[0]+b[0],a[1]+b[1]],sub:(a,b)=>[a[0]-b[0],a[1]-b[1]],mul:(a,b)=>[a[0]*b[0]-a[1]*b[1],a[0]*b[1]+a[1]*b[0]],div:(a,b)=>{const d=b[0]**2+b[1]**2;return [(a[0]*b[0]+a[1]*b[1])/d,(a[1]*b[0]-a[0]*b[1])/d];},abs:a=>Math.hypot(a[0],a[1]),sqrt:a=>{const r=Math.hypot(...a),x=Math.sqrt((r+a[0])/2);return [x,(a[1]<0?-1:1)*Math.sqrt(Math.max(0,(r-a[0])/2))];},exp:a=>[Math.exp(a[0])*Math.cos(a[1]),Math.exp(a[0])*Math.sin(a[1])]};
// Brillouin function
const brill=(S,x)=>{if(Math.abs(x)<1e-4)return (S+1)*x/(3*S);const a=(2*S+1)/(2*S),b=1/(2*S);return a/Math.tanh(a*x)-b/Math.tanh(b*x);};
const cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],dot=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2];
QSeq.so={U,root,least,integ,fermi,debyeC,fint,fhalf,tri,contour,Z,brill,cross,dot,lg,K};if(typeof module!=='undefined')module.exports=QSeq.so;})();
