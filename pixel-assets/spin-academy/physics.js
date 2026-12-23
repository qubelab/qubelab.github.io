/* QUBE Lab browser spin models — independent teaching implementation.
   Matrices are row-major interleaved complex numbers; H/h is in cycles/time. */
(function(root){'use strict';
const z=(n)=>new Float64Array(2*n*n), N=a=>Math.sqrt(a.length/2), eye=n=>{let a=z(n);for(let i=0;i<n;i++)a[2*(i*n+i)]=1;return a;}, scale=(a,s)=>a.map(x=>x*s), add=(a,b)=>a.map((x,i)=>x+b[i]);
function mul(a,b){let n=N(a),c=z(n);for(let i=0;i<n;i++)for(let k=0;k<n;k++){let p=2*(i*n+k),r=a[p],s=a[p+1];if(!r&&!s)continue;for(let j=0;j<n;j++){let q=2*(k*n+j),t=2*(i*n+j);c[t]+=r*b[q]-s*b[q+1];c[t+1]+=r*b[q+1]+s*b[q];}}return c;}
function adj(a){let n=N(a),b=z(n);for(let i=0;i<n;i++)for(let j=0;j<n;j++){b[2*(i*n+j)]=a[2*(j*n+i)];b[2*(i*n+j)+1]=-a[2*(j*n+i)+1];}return b;}
function kron(a,b){let n=N(a),m=N(b),c=z(n*m);for(let i=0;i<n;i++)for(let j=0;j<n;j++)for(let k=0;k<m;k++)for(let l=0;l<m;l++){let p=2*(i*n+j),q=2*(k*m+l),t=2*((i*m+k)*n*m+j*m+l);c[t]=a[p]*b[q]-a[p+1]*b[q+1];c[t+1]=a[p]*b[q+1]+a[p+1]*b[q];}return c;}
const X=Float64Array.of(0,0,1,0,1,0,0,0),Y=Float64Array.of(0,0,0,-1,0,1,0,0),Z=Float64Array.of(1,0,0,0,0,0,-1,0),P=[X,Y,Z];
function local(a,k,n){let r=eye(1);for(let i=0;i<n;i++)r=kron(r,i===k?a:eye(2));return r;}
function ops(n){return Array.from({length:n},(_,k)=>P.map(a=>scale(local(a,k,n),.5)));}
function tr(a){let n=N(a),s=0;for(let i=0;i<n;i++)s+=a[2*(i*n+i)];return s;}
const expect=(a,b)=>tr(mul(a,b)), evolve=(rho,u)=>mul(mul(u,rho),adj(u));
function rotation(axis,theta){let p=P[axis], c=scale(eye(2),Math.cos(theta/2)),s=Math.sin(theta/2);for(let i=0;i<p.length;i+=2){c[i]+=s*p[i+1];c[i+1]-=s*p[i];}return c;}
// Cyclic Jacobi eigensolver for real symmetric matrices (all free Hamiltonians below).
function eig(h){const n=N(h),a=new Float64Array(n*n),v=new Float64Array(n*n);let size=0;{let re=0,im=0;for(let k=0;k<n*n;k++){re=Math.max(re,Math.abs(h[2*k]));im=Math.max(im,Math.abs(h[2*k+1]));}if(im>1e-9*Math.max(re,im,1e-9))throw Error('eig: the matrix must be real symmetric');}
 for(let i=0;i<n;i++){v[i*n+i]=1;for(let j=0;j<n;j++){a[i*n+j]=h[2*(i*n+j)];size+=a[i*n+j]**2;}}
 const tiny=1e-15*Math.sqrt(size);
 for(let sweep=0;sweep<60;sweep++){let off=0;
  for(let p=0;p<n;p++)for(let q=p+1;q<n;q++){const apq=a[p*n+q];if(Math.abs(apq)<=tiny)continue;off=1;
   const phi=.5*Math.atan2(2*apq,a[q*n+q]-a[p*n+p]),c=Math.cos(phi),s=Math.sin(phi);
   for(let k=0;k<n;k++){const x=a[k*n+p],y=a[k*n+q];a[k*n+p]=c*x-s*y;a[k*n+q]=s*x+c*y;}
   for(let k=0;k<n;k++){const x=a[p*n+k],y=a[q*n+k];a[p*n+k]=c*x-s*y;a[q*n+k]=s*x+c*y;}
   a[p*n+q]=a[q*n+p]=0;
   for(let k=0;k<n;k++){const x=v[k*n+p],y=v[k*n+q];v[k*n+p]=c*x-s*y;v[k*n+q]=s*x+c*y;}}
  if(!off)break;}
 const order=Array.from({length:n},(_,i)=>i).sort((i,j)=>a[i*n+i]-a[j*n+j]),V=z(n);
 for(let i=0;i<n;i++)for(let j=0;j<n;j++)V[2*(i*n+j)]=v[i*n+order[j]];
 return {e:order.map(i=>a[i*n+i]),v:V};}
function propagator(ev,t){let n=ev.e.length,d=z(n);for(let i=0;i<n;i++){let p=-2*Math.PI*ev.e[i]*t;d[2*(i*n+i)]=Math.cos(p);d[2*(i*n+i)+1]=Math.sin(p);}return mul(mul(ev.v,d),adj(ev.v));}
function hamiltonian(n,offsets,terms){let o=ops(n),h=z(2**n);offsets.forEach((v,i)=>h=add(h,scale(o[i][2],v)));terms.forEach(([i,j,a,b,c])=>h=add(h,scale(mul(o[i][a],o[j][b]),c)));return h;}
function thermal(n,p=.1){let rho=eye(1);for(let i=0;i<n;i++)rho=kron(rho,scale(add(eye(2),scale(Z,p)),.5));return rho;}
function pure(n){let a=z(2**n);a[0]=1;return a;}
function relax(rho,n,t,T1,T2,p=.1){if(t<=0)return rho;let a=Math.exp(-t/T1),b=Math.exp(-t*Math.max(0,1/T2-1/(2*T1))),u=(1+p)/2;const make=(a,b,c,d)=>Float64Array.of(a,0,b,0,c,0,d,0);let k=[scale(make(1,0,0,Math.sqrt(a)),Math.sqrt(u)),scale(make(0,Math.sqrt(1-a),0,0),Math.sqrt(u)),scale(make(Math.sqrt(a),0,0,1),Math.sqrt(1-u)),scale(make(0,0,Math.sqrt(1-a),0),Math.sqrt(1-u))];for(let i=0;i<n;i++){let r=z(2**n);for(let K of k){let L=local(K,i,n);r=add(r,evolve(rho,L));}rho=add(scale(r,(1+b)/2),scale(evolve(r,local(Z,i,n)),(1-b)/2));}return rho;}
function bloch(rho,k,n){return P.map(a=>expect(rho,local(a,k,n)));}
function gate(name,target,n){let g;const q=Math.SQRT1_2;switch(name){case'X':g=X;break;case'Y':g=Y;break;case'Z':g=Z;break;case'H':g=scale(add(X,Z),q);break;case'S':g=Float64Array.of(1,0,0,0,0,0,0,1);break;case'T':g=Float64Array.of(1,0,0,0,0,0,q,q);break;case'√X':g=rotation(0,Math.PI/2);break;}if(g)return local(g,target,n);let u=eye(4);if(name==='CNOT'){u=z(4);for(let i=0;i<4;i++){let control=target===0?(i>>1):(i&1),j=control?(i^(target===0?1:2)):i;u[2*(j*4+i)]=1;}}else if(name==='CZ')u[30]=-1;else if(['SWAP','√SWAP','iSWAP'].includes(name)){u[10]=u[20]=0;if(name==='SWAP'){u[12]=u[18]=1;}if(name==='iSWAP'){u[13]=u[19]=1;}if(name==='√SWAP'){u[10]=u[20]=.5;u[11]=u[21]=.5;u[12]=u[18]=.5;u[13]=u[19]=-.5;}}return u;}
function spin(S){let n=Math.round(2*S+1),x=z(n),y=z(n),zz=z(n);for(let i=0;i<n;i++){let m=S-i;zz[2*(i*n+i)]=m;if(i<n-1){let a=.5*Math.sqrt(S*(S+1)-m*(m-1));x[2*(i*n+i+1)]=x[2*((i+1)*n+i)]=a;y[2*(i*n+i+1)+1]=-a;y[2*((i+1)*n+i)+1]=a;}}return [x,y,zz];}
function transitions(ev,operators){let n=ev.e.length,ms=operators.map(a=>mul(mul(adj(ev.v),a),ev.v)),r=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){let p=2*(i*n+j),w=ms.reduce((s,a)=>s+a[p]**2+a[p+1]**2,0);if(w>1e-10)r.push({i,j,f:ev.e[j]-ev.e[i],w});}return r;}
const lin=(a,b,n)=>Array.from({length:n},(_,i)=>a+(b-a)*i/(n-1)),lor=(x,w)=>1/(1+(2*x/w)**2), norm=a=>{let m=Math.max(...a.map(Math.abs),1e-30);return a.map(x=>x/m);};
function triplet(D,E,g,B,theta){let [x,y,zz]=spin(1),h=add(scale(add(mul(zz,zz),scale(eye(3),-2/3)),D),scale(add(mul(x,x),scale(mul(y,y),-1)),E));return eig(add(h,scale(add(scale(x,Math.sin(theta)),scale(zz,Math.cos(theta))),13996.24555*g*B))).e;}
function dipolar(B,r,g1,g2,theta){let d=52.041*(g1*g2/2.00231930436**2)/r**3,s=Math.sin(theta),c=Math.cos(theta);return {d,ev:eig(hamiltonian(2,[13996.24555*g1*B,13996.24555*g2*B],[[0,1,0,0,d*(1-3*s*s)],[0,1,1,1,d],[0,1,2,2,d*(1-3*c*c)],[0,1,0,2,-3*d*s*c],[0,1,2,0,-3*d*s*c]]))};}
function polarization(I,gamma,B,T){let x=6.62607015e-34*gamma*1e6*B/(1.380649e-23*T);let m=lin(-I,I,Math.round(2*I+1)),weights=m.map(v=>Math.exp((v-(x>=0?I:-I))*x));return m.reduce((s,v,i)=>s+v*weights[i],0)/(I*weights.reduce((s,v)=>s+v,0));}
// ---- Powder averaging -------------------------------------------------------------
// Fresnel integrals C(x), S(x), x>=0: power series, then Lentz continued fraction.
function fresnel(x){if(x<1e-8)return [x,0];const q=Math.PI*x*x/2;
 if(x<1.5){let c=0,s=0,t=x;for(let n=0;n<60;n++){const v=t/(2*n+1);if(n%2)s+=(n%4===1?1:-1)*v;else c+=(n%4===0?1:-1)*v;t*=q/(n+1);if(t<1e-17)break;}return [c,s];}
 const cm=(a,b)=>[a[0]*b[0]-a[1]*b[1],a[0]*b[1]+a[1]*b[0]],inv=a=>{const d=a[0]*a[0]+a[1]*a[1];return [a[0]/d,-a[1]/d];};
 let b=[1,-2*q],cc=[1e300,0],d=inv(b),h=d,n=-1;for(let k=2;k<200;k++){n+=2;const a=-n*(n+1);b=[b[0]+4,b[1]];d=inv([a*d[0]+b[0],a*d[1]+b[1]]);const ic=inv(cc);cc=[b[0]+a*ic[0],b[1]+a*ic[1]];const del=cm(cc,d);h=cm(h,del);if(Math.abs(del[0]-1)+Math.abs(del[1])<1e-14)break;}
 h=cm([x,-x],h);const r=cm([.5,.5],[1-(Math.cos(q)*h[0]-Math.sin(q)*h[1]),-(Math.cos(q)*h[1]+Math.sin(q)*h[0])]);return r;}
// Isotropic average of cos[2 pi d (1-3 cos^2 theta) t]: exact, so no spurious powder revivals.
function deerKernel(d,t){const a=2*Math.PI*Math.abs(d*t);if(a<1e-12)return 1;const u=Math.sqrt(6*a/Math.PI),[C,S]=fresnel(u);return (Math.cos(a)*C+Math.sin(a)*S)/u;}
const erf=x=>{const t=1/(1+.5*Math.abs(x)),y=t*Math.exp(-x*x-1.26551223+t*(1.00002368+t*(.37409196+t*(.09678418+t*(-.18628806+t*(.27886807+t*(-1.13520398+t*(1.48851587+t*(-.82215223+t*.17087277)))))))));return x>=0?1-y:y-1;};
// Fine histogram for line positions. Neighbouring orientations are joined by a uniform segment
// (optionally Gaussian-broadened), then the whole histogram is convolved with a Lorentzian.
function lineHistogram(lo,hi,step){const n=Math.min(40000,Math.max(2,Math.ceil((hi-lo)/step))),h=(hi-lo)/n,bins=new Float64Array(n);
 function add(a,b,w,sigma=0){if(!(w>0))return;if(a>b)[a,b]=[b,a];const len=b-a;let cdf,reach=0;
  if(sigma>h/4){reach=5*sigma;if(len>1e-3*sigma){const G=u=>u*.5*(1+erf(u*Math.SQRT1_2))+Math.exp(-u*u/2)/Math.sqrt(2*Math.PI);cdf=x=>sigma/len*(G((x-a)/sigma)-G((x-b)/sigma));}else cdf=x=>.5*(1+erf((x-(a+b)/2)/sigma*Math.SQRT1_2));}
  else if(len>1e-3*h)cdf=x=>Math.min(1,Math.max(0,(x-a)/len));
  else{ // point: share between the two nearest bins
   const u=((a+b)/2-lo)/h-.5,k=Math.floor(u),f=u-k;if(k>=0&&k<n)bins[k]+=w*(1-f);if(k+1>=0&&k+1<n)bins[k+1]+=w*f;return;}
  const k0=Math.max(0,Math.floor((a-reach-lo)/h)),k1=Math.min(n-1,Math.floor((b+reach-lo)/h));if(k0>k1)return;
  let prev=cdf(lo+k0*h);for(let k=k0;k<=k1;k++){const next=cdf(lo+(k+1)*h);bins[k]+=w*(next-prev);prev=next;}}
 // Area-normalized Lorentzian of FWHM w, and its analytical first derivative.
 function convolve(xs,w){const g=w/2,y=[],dy=[];for(const x of xs){let s=0,d=0;for(let k=0;k<n;k++){if(!bins[k])continue;const u=x-(lo+(k+.5)*h),q=1/(u*u+g*g);s+=bins[k]*q;d-=2*bins[k]*u*q*q;}y.push(s*g/Math.PI);dy.push(d*g/Math.PI);}return {y,dy};}
 return {add,convolve,bins};}
// Field-swept CW EPR powder pattern (fields mT, frequencies MHz). For each orientation the electron
// Hamiltonian is diagonalized on a coarse field grid; resonance fields h nu = E_j - E_i + mI A <dSu> are
// located on Hermite interpolants with Hellmann-Feynman slopes, and carry the 1/|d nu/dB| field-sweep factor.
function eprPowder({S,I,gp,gt,ap,at,D,strain,w,mw,lo,hi,points=1001}){
 const mu=13.99624555,n=Math.round(2*S+1),[sx,sy,sz]=spin(S),re=m=>Float64Array.from({length:n*n},(_,i)=>m[2*i]),X1=re(sx),Z1=re(sz),Y1=Float64Array.from({length:n*n},(_,i)=>sy[2*i+1]),
  nI=Math.round(2*I+1),half=n===2,no=half?241:strain?61:91,
  sigmaMax=strain*2*S/(mu*Math.min(gp,gt))*1.5,pad=20*w+5*sigmaMax,flo=Math.max(0,lo-pad),fhi=hi+pad;
 let nodes=half?2:Math.min(61,Math.max(9,Math.ceil((fhi-flo)*mu*2/Math.max(60,Math.abs(D)*.5))));const Bs=lin(flo,fhi,nodes),hist=lineHistogram(flo,fhi,Math.max(w/8,(fhi-flo)/12000));
 const sandwich=(V,M)=>{const r=new Float64Array(n*n);for(let i=0;i<n;i++)for(let j=i;j<n;j++){let s=0;for(let a=0;a<n;a++){const va=V[2*(a*n+i)];if(!va)continue;for(let b=Math.max(0,a-1);b<=Math.min(n-1,a+1);b++)s+=va*M[a*n+b]*V[2*(b*n+j)];}r[i*n+j]=s;}return r;};
 const roots=(ct,D,strain)=>{const st=Math.sqrt(Math.max(0,1-ct*ct)),g=Math.hypot(gt*st,gp*ct),A=Math.hypot(at*gt*st,ap*gp*ct)/g,mix=(p,q)=>X1.map((x,k)=>p*x+q*Z1[k]),
   Su=mix(gt*st/g,gp*ct/g),O1=mix(gt*ct,-gp*st),hD=z(n),out=new Map();
  for(let i=0;i<n;i++)hD[2*(i*n+i)]=(S-i)**2-S*(S+1)/3;const HD=re(hD);
  const at_=Bs.map(B=>{const H=z(n);for(let k=0;k<n*n;k++)H[2*k]=mu*g*B*Su[k]+D*HD[k];const ev=eig(H);return {e:ev.e,u:sandwich(ev.v,Su),d:sandwich(ev.v,HD),a:sandwich(ev.v,O1),b:sandwich(ev.v,Y1)};});
  for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){const q=i*n+j,ii=i*n+i,jj=j*n+j,f=at_.map(s=>s.e[j]-s.e[i]),du=at_.map(s=>s.u[jj]-s.u[ii]),W=at_.map(s=>s.a[q]**2+(gt*s.b[q])**2);
   if(Math.max(...W)<1e-9)continue;
   for(let mi=0;mi<nI;mi++){const m=-I+mi,list=[];
    for(let k=0;k+1<nodes;k++){const h=Bs[k+1]-Bs[k],f0=f[k]-mw,f1=f[k+1]-mw,s0=mu*g*du[k]*h,s1=mu*g*du[k+1]*h;
     const F=x=>{const y=1-x;return f0*(1+2*x)*y*y+s0*x*y*y+f1*x*x*(3-2*x)-s1*x*x*y+m*A*(du[k]*y+du[k+1]*x);};
     // four sub-intervals catch looping transitions inside one field step
     for(let r=0,parts=half?1:4;r<parts;r++){let x0=r/parts,x1=(r+1)/parts,y0=F(x0),y1=F(x1);if(y0===0&&(k||r)||y0*y1>0)continue;
      for(let it=0;it<60&&x1-x0>1e-12;it++){const x=(x0+x1)/2,y=F(x);if(y0*y<=0){x1=x;y1=y;}else{x0=x;y0=y;}}
      const x=(x0+x1)/2,L=a=>a[k]*(1-x)+a[k+1]*x,e=1e-4,slope=Math.max(.02*mu*g,Math.abs(F(x+e)-F(x-e))/(2*e*h)),dD=at_[k].d[jj]*(1-x)+at_[k+1].d[jj]*x-at_[k].d[ii]*(1-x)-at_[k+1].d[ii]*x;
      list.push({B:Bs[k]+x*h,w:L(W)/slope,s:strain*Math.abs(dD)/slope});}}
    if(list.length)out.set(q*nI+mi,list);}}
  return out;};
 // D strain: Gaussian = five explicit D values (Gauss-Hermite, 0.7 sigma) each carrying a 0.71 sigma first-order remainder.
 const nodesD=strain&&n>2?[[0,8/15],[1.3556262,.2220759],[-1.3556262,.2220759],[2.8569700,.0112574],[-2.8569700,.0112574]].map(([z,q])=>[D+.7*strain*z,q,strain*Math.sqrt(.51)]):[[D,1,strain]];
 for(const [Dk,q,rest] of nodesD){let prev=roots(0,Dk,rest);for(let o=1;o<no;o++){const cur=roots(o/(no-1),Dk,rest);
  for(const key of new Set([...prev.keys(),...cur.keys()])){const a=prev.get(key)||[],b=cur.get(key)||[];
   if(a.length===b.length)a.forEach((r,k)=>hist.add(r.B,b[k].B,q*(r.w+b[k].w)/2,(r.s+b[k].s)/2));else for(const r of [...a,...b])hist.add(r.B,r.B,q*r.w/2,r.s);}
  prev=cur;}}
 const x=lin(lo,hi,points),{y,dy}=hist.convolve(x,w);return {x,y,dy};}
// Field axis with extra points near B=0, where low-field features are only ~k/(2 pi g muB/h) wide.
function fieldGrid(max,n=101){const s=new Set(lin(0,max,n));for(let i=1;i<24;i++)s.add(max*1e-4*200**(i/23));return [...s].sort((a,b)=>a-b);}
// Three-channel sequences; t is the scanned delay, tau the fixed (or maximum) delay, all in us.
// DEER: constant-time 3-pulse, pump at t. Stimulated echo: fixed tau, scanned T, eight-step phase cycle
// (pulse pairs +-y and +-x) that keeps only the stimulated echo, amplitude 1/2, at any offset.
function threeChannelSteps(experiment,t,tau,fixed){const p=(ch,ang,ax=0)=>({ch,ang,ax}),f=t=>({t});switch(experiment){
 case'Hahn echo':return [{sign:1,steps:[p(0,90,1),f(t),p(0,180),f(t)]}];
 case'DEER (two electron echo)':return [{sign:1,steps:[p(0,90,1),f(t),p(1,180),f(tau-t),p(0,180),f(tau)]}];
 case'Three-pulse ESEEM':return [1,0].flatMap(ax=>[[1,1],[-1,-1],[1,-1],[-1,1]].map(([a,b])=>({sign:ax?-a*b:a*b,steps:[p(0,90,1),f(fixed),p(0,90*a,ax),f(t),p(0,90*b,ax),f(fixed)]})));
 default:return [{sign:1,steps:[p(0,90,1),f(t/2),p(2,180),f(t/2),p(0,180),f(t)]}];}}
root.QPhysics={z,N,eye,scale,add,mul,adj,kron,X,Y,Z,P,local,ops,tr,expect,evolve,rotation,eig,propagator,hamiltonian,thermal,pure,relax,bloch,gate,spin,transitions,lin,lor,norm,triplet,dipolar,polarization,fresnel,deerKernel,lineHistogram,eprPowder,fieldGrid,threeChannelSteps};})(typeof window==='undefined'?globalThis:window);
