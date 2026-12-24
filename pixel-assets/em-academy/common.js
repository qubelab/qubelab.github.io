/* Electromagnetism Academy — shared helpers (QSeq.em): constants, field lines, step-by-step motion, Bessel functions,
   complex numbers, two-ports and spectra of layers. Uses the tools of the solid state and signal processing academies. */
(()=>{'use strict';if(typeof require!=='undefined'){if(!QSeq.ma)require('../math-academy/common.js');if(!QSeq.so)require('../solid-academy/common.js');}const {K}=QSeq.ph,{idx,plane}=QSeq.ma,{Z}=QSeq.so,PI=Math.PI;
const e0=8.8541878128e-12,mu0=1.25663706212e-6,c=299792458,Z0=376.730313668,ke=1/(4*PI*e0),U=1.66053906660e-27;
// Runge–Kutta steps of y' = f(t, y); keeps every m-th state as [t, ...y]; stop(y) ends the motion
function ode(f,y,t0,t1,n,m=1,stop){const h=(t1-t0)/n,o=[[t0,...y]],ax=(a,b,s)=>a.map((v,i)=>v+s*b[i]);let t=t0;for(let k=1;k<=n;k++){const a=f(t,y),b=f(t+h/2,ax(y,a,h/2)),d=f(t+h/2,ax(y,b,h/2)),e=f(t+h,ax(y,d,h));y=y.map((v,i)=>v+h/6*(a[i]+2*b[i]+2*d[i]+e[i]));t=t0+k*h;const s=stop&&stop(y,t);if(k%m===0||s)o.push([t,...y]);if(s)break;}return o;}
const col=(a,i)=>a.map(r=>r[i]);
// line along the direction field F(x, y) → [Fx, Fy]; box [x0, x1, y0, y1]; stop(x, y) ends it
function stream(F,p,o={}){const h=o.h||.02,n=o.n||1500,b=o.box,s=o.back?-1:1,L=[p.slice()],u=q=>{const v=F(q[0],q[1]),l=Math.hypot(v[0],v[1]);return l>0?[s*v[0]/l,s*v[1]/l]:null;};let q=p.slice();for(let i=0;i<n;i++){const a=u(q);if(!a)break;const m=u([q[0]+h/2*a[0],q[1]+h/2*a[1]]);if(!m)break;q=[q[0]+h*m[0],q[1]+h*m[1]];if(b&&(q[0]<b[0]||q[0]>b[1]||q[1]<b[2]||q[1]>b[3])){L.push(q);break;}if(o.stop&&o.stop(q[0],q[1])){L.push(q);break;}if(o.loop&&i>10&&Math.hypot(q[0]-p[0],q[1]-p[1])<h*.8){L.push(p);break;}L.push(q);}return L;}
// drawing item of a line with an arrowhead in its middle
const lineArrow=(L,c,rev,w=1.4)=>{const P=rev?L.slice().reverse():L,m=Math.max(2,Math.floor(P.length/2));return [{p:P,c,w},{p:P.slice(Math.max(0,m-3),m),c,w,arrow:9}];};
// Bessel function of integer order (trapezoid rule converges very fast for periodic functions)
const besJ=(n,x)=>{const N=Math.ceil(Math.abs(x)+Math.abs(n)+24);let s=0;for(let k=0;k<N;k++){const a=PI*(k+.5)/N;s+=Math.cos(n*a-x*Math.sin(a));}return s/N;};
// modified Bessel functions I0, I1, K0, K1 and K of any order from ∫exp(−x cosh t)cosh(νt)dt
const besK=(v,x)=>{const T=Math.asinh(Math.max(1,(45+3*v)/x))+1,N=160,h=T/N;let s=Math.exp(-x)/2;for(let k=1;k<=N;k++){const t=k*h;s+=Math.exp(-x*Math.cosh(t))*Math.cosh(v*t);}return s*h;};
const C={...Z,re:x=>[x,0],inv:a=>Z.div([1,0],a),sc:(a,s)=>[a[0]*s,a[1]*s],arg:a=>Math.atan2(a[1],a[0]),abs2:a=>a[0]*a[0]+a[1]*a[1],cos:a=>[Math.cos(a[0])*Math.cosh(a[1]),-Math.sin(a[0])*Math.sinh(a[1])],sin:a=>[Math.sin(a[0])*Math.cosh(a[1]),Math.cos(a[0])*Math.sinh(a[1])],tanh:a=>{const p=Z.exp(a),q=Z.exp([-a[0],-a[1]]);return Z.div(Z.sub(p,q),Z.add(p,q));}};
// product of 2×2 matrices of complex numbers [a, b, c, d]
const m2=(A,B)=>[C.add(C.mul(A[0],B[0]),C.mul(A[1],B[2])),C.add(C.mul(A[0],B[1]),C.mul(A[1],B[3])),C.add(C.mul(A[2],B[0]),C.mul(A[3],B[2])),C.add(C.mul(A[2],B[1]),C.mul(A[3],B[3]))];
// layers between two half spaces: n list of complex indices, d thicknesses, s = n0·sin θ, k = 2π/λ. pol 'p' or 's' → r, t (field H for p, E for s), R, T
function layers(n,d,s,k,pol){const N=n.map(v=>Array.isArray(v)?v:[v,0]),q=N.map(v=>{const w=C.sqrt(C.sub(C.mul(v,v),[s*s,0]));return w[1]<0?[-w[0],-w[1]]:w;}),e=N.map((v,i)=>pol==='p'?C.div(q[i],C.mul(v,v)):q[i]);let M=[[1,0],[0,0],[0,0],[1,0]];for(let j=1;j<N.length-1;j++){const a=C.sc(q[j],k*d[j-1]),co=C.cos(a),si=C.sin(a),mi=[si[1],-si[0]];M=m2(M,[co,C.div(mi,e[j]),C.mul(mi,e[j]),co]);}const a=e[0],b=e.at(-1),x=C.add(M[0],C.mul(M[1],b)),y=C.add(M[2],C.mul(M[3],b)),den=C.add(C.mul(a,x),y),r=C.div(C.sub(C.mul(a,x),y),den),t=C.div(C.sc(a,2),den);return {r,t,R:C.abs2(r),T:C.abs2(t)*b[0]/a[0]};}
// number with a unit prefix
const unit=(v,u)=>{if(!Number.isFinite(v))return 'too large';if(v===0)return '0 '+u;const a=Math.abs(v),P=[[1e12,'T'],[1e9,'G'],[1e6,'M'],[1e3,'k'],[1,''],[1e-3,'m'],[1e-6,'µ'],[1e-9,'n'],[1e-12,'p'],[1e-15,'f']],q=P.find(([s])=>a>=s*.99995);return a>=1e15||!q?QSeq.ma.sci(v)+' '+u:`${QSeq.fmt(v/q[0])} ${q[1]}${u}`;};
QSeq.em={e0,mu0,c,Z0,ke,U,q:K.q,me:K.me,ode,col,stream,lineArrow,besJ,besK,C,m2,layers,unit};if(typeof module!=='undefined')module.exports=QSeq.em;})();
