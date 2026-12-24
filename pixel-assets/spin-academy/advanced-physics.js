/* QUBE Lab — advanced radical-pair teaching engine.
   H/h: MHz (cycles/µs), B:mT, t:µs, distances:nm. Independent, local JS.
   Four-dimensional electron Hilbert space. Quasistatic Overhauser fields model nuclear bath.
   Equal-rate yields: exact eigensystem (singlet precursor). General Haberkorn + Lindblad: inverse Liouvillian.
   No named protein-specific parameter sets are bundled. */
(function(root){'use strict';const Q=root.QPhysics;if(!Q)throw Error('Load physics.js first.');
const N=4, E=Q.ops(2), ID=Q.eye(4), zero=()=>Q.z(4), add=Q.add,sc=Q.scale,mul=Q.mul,tr=Q.tr;
const K=13.99624555;let dot=zero();for(let a=0;a<3;a++)dot=add(dot,mul(E[0][a],E[1][a]));
const PS=add(sc(ID,.25),sc(dot,-1)),PT=add(ID,sc(PS,-1));
let dCache=null;function dTensor(theta=0){if(dCache?.theta===theta)return dCache.m;const a=theta*Math.PI/180,v=[Math.sin(a),0,Math.cos(a)];let m=dot;for(let i=0;i<3;i++)for(let j=0;j<3;j++)m=add(m,sc(mul(E[0][i],E[1][j]),-3*v[i]*v[j]));dCache={theta,m};return m;}
const RHO0=PS;
function cEig(H){ // Cyclic Jacobi diagonalization of a complex Hermitian matrix of any size.
 const n=Q.N(H),A=Float64Array.from(H),V=Q.eye(n);let size=0;for(const x of A)size+=x*x;const tiny=1e-15*Math.sqrt(size);
 for(let sweep=0;sweep<60;sweep++){let off=0;for(let p=0;p<n;p++)for(let q=p+1;q<n;q++){
  const pq=2*(p*n+q),r=Math.hypot(A[pq],A[pq+1]);if(r<=tiny)continue;off=1;
  const er=A[pq]/r,ei=-A[pq+1]/r,phi=.5*Math.atan2(2*r,A[2*(q*n+q)]-A[2*(p*n+p)]),c=Math.cos(phi),s=Math.sin(phi);
  // columns: p' = c p - s e^{-i arg} q ; q' = s p + c e^{-i arg} q
  for(const M of [A,V])for(let k=0;k<n;k++){const P=2*(k*n+p),K=2*(k*n+q),x=M[P],y=M[P+1],u=er*M[K]-ei*M[K+1],v=er*M[K+1]+ei*M[K];M[P]=c*x-s*u;M[P+1]=c*y-s*v;M[K]=s*x+c*u;M[K+1]=s*y+c*v;}
  for(let k=0;k<n;k++){const P=2*(p*n+k),K=2*(q*n+k),x=A[P],y=A[P+1],u=er*A[K]+ei*A[K+1],v=er*A[K+1]-ei*A[K];A[P]=c*x-s*u;A[P+1]=c*y-s*v;A[K]=s*x+c*u;A[K+1]=s*y+c*v;}
  A[pq]=A[pq+1]=A[2*(q*n+p)]=A[2*(q*n+p)+1]=0;}
  if(!off)break;}
 const order=Array.from({length:n},(_,i)=>i).sort((a,b)=>A[2*(a*n+a)]-A[2*(b*n+b)]),W=Q.z(n);for(let i=0;i<n;i++)for(let j=0;j<n;j++){W[2*(i*n+j)]=V[2*(i*n+order[j])];W[2*(i*n+j)+1]=V[2*(i*n+order[j])+1];}
 return {e:order.map(i=>A[2*(i*n+i)]),v:W};}
const axpy=(h,m,c)=>{if(c)for(let i=0;i<h.length;i++)h[i]+=c*m[i];};
function hamiltonian(p,fieldA=[0,0,0],fieldB=[0,0,0],rf=null){let h=zero();const gA=p.gA??2.003,gB=p.gB??2.002,B=p.B??1;
 const fA=K*gA*B-(rf?.freq??0),fB=K*gB*B-(rf?.freq??0);
 const A=[fieldA[0],fieldA[1],fieldA[2]+fA], bb=[fieldB[0],fieldB[1],fieldB[2]+fB];
 for(let a=0;a<3;a++){axpy(h,E[0][a],A[a]);axpy(h,E[1][a],bb[a]);}
 axpy(h,dot,p.J??0);if((p.r??0)>0){const d=52.041*(gA*gB/(2.00231930436**2))/p.r**3;h=add(h,sc(dTensor(p.theta??0),d));}
 if(rf){const B1=rf.B1??0;axpy(h,E[0][0],K*gA*B1/2);axpy(h,E[1][0],K*gB*B1/2);}return h;}
function exactYield(H,k,rho=RHO0){if(!(k>0))throw Error('Uniform loss rate must be > 0');const ev=cEig(H),V=ev.v,Va=Q.adj(V),r=mul(mul(Va,rho),V),prod=Q.z(N);
 for(let i=0;i<N;i++)for(let j=0;j<N;j++){const w=2*Math.PI*(ev.e[i]-ev.e[j]),den=k*k+w*w,ar=k*k/den,ai=-k*w/den,q=2*(i*N+j),x=r[q],y=r[q+1];prod[q]=ar*x-ai*y;prod[q+1]=ar*y+ai*x;}
 const integrated=mul(mul(V,prod),Va),S=Q.expect(PS,integrated);return {S,T:Q.expect(PT,integrated),integrated,ev};}
// Singlet-born pair: |<n|S>|^2 weights are sufficient for PhiS and PS(t).
function singletWeights(ev){const w=[];for(let i=0;i<N;i++)w.push(.5*((ev.v[2*(N+i)]-ev.v[2*(2*N+i)])**2+(ev.v[2*(N+i)+1]-ev.v[2*(2*N+i)+1])**2));return w;}
function singletYield(H,k){if(!(k>0))throw Error('Uniform loss rate must be > 0');const ev=cEig(H),w=singletWeights(ev);let y=0;for(let i=0;i<N;i++)for(let j=0;j<N;j++){const o=2*Math.PI*(ev.e[i]-ev.e[j]);y+=w[i]*w[j]*k*k/(k*k+o*o);}return y;}
function timeSinglet(ev,t){const w=singletWeights(ev);let c=0,s=0;for(let i=0;i<N;i++){const a=2*Math.PI*ev.e[i]*t;c+=w[i]*Math.cos(a);s+=w[i]*Math.sin(a);}return c*c+s*s;}
function rng(seed=1){let s=(seed>>>0)||12345;return ()=>{s^=s<<13;s^=s>>>17;s^=s<<5;return (s>>>0)/4294967296;};}
function normal(random){let u=Math.max(1e-12,random()),v=random();return Math.sqrt(-2*Math.log(u))*Math.cos(2*Math.PI*v);}
const isotopes={H1:{I:.5},H2:{I:1},N14:{I:1},N15:{I:.5},C13:{I:.5},C12:{I:0}};
function parseNuclei(input){const rows=input.trim().split(/[\n;]+/).map(x=>x.trim()).filter(Boolean);if(!rows.length)throw Error('Enter at least one nuclear coupling.');if(rows.length>12)throw Error('Maximum 12 nuclei in this teaching model.');return rows.map((line,i)=>{let x=line.split(/[,\s]+/),site=x[0].toUpperCase(),iso=x[1]?.toUpperCase(),A=Number(x[2]);if(x.length!==3||!['A','B'].includes(site)||!isotopes[iso]||!Number.isFinite(A)||Math.abs(A)>100)throw Error('Nucleus '+(i+1)+': use A,H1,12 or B,N14,8; |A| ≤ 100 MHz.');return {site:site==='A'?0:1,iso,A,I:isotopes[iso].I};});}
function bathDraws(nuclei,count,seed=2106,planar=false){if(!Number.isInteger(count)||count<1||count>1024)throw Error('Use 1–1024 nuclear-field samples.');const random=rng(seed);return Array.from({length:count},()=>{let v=[[0,0,0],[0,0,0]];for(const c of nuclei){let sd=c.A*Math.sqrt(c.I*(c.I+1)/3);for(let a=0;a<3;a++)if(!planar||a!==1)v[c.site][a]+=sd*normal(random);}return v;});}
// Inverse normal CDF (Acklam) and a deterministic low-discrepancy set of longitudinal Gaussian fields.
function inverseNormal(p){const a=[-39.69683028665376,220.9460984245205,-275.9285104469687,138.357751867269,-30.66479806614716,2.506628277459239],b=[-54.47609879822406,161.5858368580409,-155.6989798598866,66.80131188771972,-13.28068155288572],c=[-.007784894002430293,-.3223964580411365,-2.400758277161838,-2.549732539343734,4.374664141464968,2.938163982698783],d=[.007784695709041462,.3224671290700398,2.445134137142996,3.754408661907416],h=(k,x)=>k.reduce((s,v)=>s*x+v,0);
 if(p>.5)return -inverseNormal(1-p);if(p<.02425){const q=Math.sqrt(-2*Math.log(p));return h(c,q)/(h(d,q)*q+1);}const q=p-.5,r=q*q;return h(a,r)*q/(h(b,r)*r+1);}
function longitudinalDraws(sigmaA,sigmaB,count){return Array.from({length:count},(_,i)=>[[0,0,sigmaA*inverseNormal((i+.5)/count)],[0,0,sigmaB*inverseNormal((.5+(i+1)*.6180339887498949)%1)]]);}
function ensemble(p,draws,k=p.k??1){let v=0,v2=0;for(const [a,b] of draws){let y=singletYield(hamiltonian(p,a,b),k);v+=y;v2+=y*y;}let mean=v/draws.length,sd=Math.sqrt(Math.max(0,v2/draws.length-mean*mean));return {mean,se:draws.length>1?sd/Math.sqrt(draws.length-1):0};}
const halfAnti=(A,r)=>sc(add(mul(A,r),mul(r,A)),-.5);
const HFC_L=E.flat();
function diss(L,r){return add(mul(mul(L,r),L),halfAnti(mul(L,L),r));}
function generator(H,p){const ks=p.ks??1, kt=p.kt??1, kbet=p.kbet??0,kesc=p.kesc??0,kD=p.kD??0,kHFC=p.kHFC??0;const sp=ks+kbet;
 const opsHF=HFC_L.map(x=>x),D=sc(dTensor(p.theta??0),1); // fixed orientation operator, dimensionless
 return rho=>{
  let C=add(mul(H,rho),sc(mul(rho,H),-1)),out=new Float64Array(C.length);for(let j=0;j<C.length;j+=2){out[j]=2*Math.PI*C[j+1];out[j+1]=-2*Math.PI*C[j];}
  out=add(out,sc(halfAnti(PS,rho),sp));out=add(out,sc(halfAnti(PT,rho),kt));out=add(out,sc(rho,-kesc));
  if(kD)out=add(out,sc(diss(D,rho),kD));if(kHFC)for(const L of opsHF)out=add(out,sc(diss(L,rho),kHFC/3));
  return out;};}
function liouvillian(gen){const dim=16,L=new Float64Array(2*dim*dim);for(let col=0;col<dim;col++){let basis=zero();basis[2*col]=1;let out=gen(basis);for(let row=0;row<dim;row++){let q=2*(row*dim+col);L[q]=-out[2*row];L[q+1]=-out[2*row+1];}}return L;}
function solve(M,bb){const n=bb.length/2,A=Float64Array.from(M),b=Float64Array.from(bb);const magnitude=(u,v)=>u*u+v*v;
 for(let k=0;k<n;k++){let pivot=k,best=0;for(let r=k;r<n;r++){let q=2*(r*n+k),v=magnitude(A[q],A[q+1]);if(v>best){best=v;pivot=r;}}
  if(best<1e-22)throw Error('Kinetic Liouvillian is singular. Add a nonzero escape or triplet-loss rate.');
  if(pivot!==k){for(let j=0;j<n;j++){let a=2*(k*n+j),c=2*(pivot*n+j);[A[a],A[c]]=[A[c],A[a]];[A[a+1],A[c+1]]=[A[c+1],A[a+1]];}let a=2*k,c=2*pivot;[b[a],b[c]]=[b[c],b[a]];[b[a+1],b[c+1]]=[b[c+1],b[a+1]];}
  const idx=2*(k*n+k),pr=A[idx],pi=A[idx+1],den=pr*pr+pi*pi;
  for(let r=k+1;r<n;r++){let q=2*(r*n+k),re=(A[q]*pr+A[q+1]*pi)/den,im=(A[q+1]*pr-A[q]*pi)/den;A[q]=0;A[q+1]=0;
   for(let c=k+1;c<n;c++){let row=2*(r*n+c),lead=2*(k*n+c),ar=A[lead],ai=A[lead+1];A[row]-=re*ar-im*ai;A[row+1]-=re*ai+im*ar;}
   let o=2*r,k2=2*k,ar=b[k2],ai=b[k2+1];b[o]-=re*ar-im*ai;b[o+1]-=re*ai+im*ar;}}
 const x=new Float64Array(2*n);for(let i=n-1;i>=0;i--){let re=b[2*i],im=b[2*i+1];for(let j=i+1;j<n;j++){let q=2*(i*n+j),a=A[q],bb=A[q+1],v=x[2*j],w=x[2*j+1];re-=a*v-bb*w;im-=a*w+bb*v;}let q=2*(i*n+i),a=A[q],bb=A[q+1],den=a*a+bb*bb;x[2*i]=(re*a+im*bb)/den;x[2*i+1]=(im*a-re*bb)/den;}return x;}
// Returns H -> channel yields. The rate part of the Liouvillian is H-independent, so it is built once.
function kineticSolver(p){if(!(p.ks+p.kt+p.kbet+p.kesc>0))throw Error('At least one product or escape channel must be enabled.');
 const rateL=liouvillian(generator(zero(),p)),dim=N*N;
 return H=>{const L=Float64Array.from(rateL),w=2*Math.PI; // L = -generator, commutator part is +i 2 pi [H, .]
  for(let i=0;i<N;i++)for(let j=0;j<N;j++)for(let k=0;k<N;k++){const row=i*N+j,q=2*(row*dim+k*N+j),h=2*(i*N+k);L[q]-=w*H[h+1];L[q+1]+=w*H[h];const s=2*(row*dim+i*N+k),g=2*(k*N+j);L[s]+=w*H[g+1];L[s+1]-=w*H[g];}
  const x=solve(L,RHO0),out={S:p.ks*Q.expect(PS,x),BET:p.kbet*Q.expect(PS,x),T:p.kt*Q.expect(PT,x),escape:p.kesc*tr(x)};out.total=out.S+out.BET+out.T+out.escape;return out;};}
function kinetics(H,p){return kineticSolver(p)(H);}
// Exact propagation: rho(t+dt) = exp(-L dt) rho(t), matrix exponential by scaling and squaring.
function expm(M){const n=Math.sqrt(M.length/2);let norm=0;for(let i=0;i<n;i++){let r=0;for(let j=0;j<n;j++)r+=Math.hypot(M[2*(i*n+j)],M[2*(i*n+j)+1]);norm=Math.max(norm,r);}
 const k=Math.max(0,Math.ceil(Math.log2(norm/.5||1))),A=sc(M,2**-k);let out=Q.eye(n),term=Q.eye(n);for(let q=1;q<=14;q++){term=sc(mul(term,A),1/q);out=add(out,term);}for(let q=0;q<k;q++)out=mul(out,out);return out;}
function timeKinetics(H,p,duration=2,points=101){const dt=duration/(points-1),t=[],ps=[],pt=[],surv=[],product=[];
 states(H,p,duration,points).forEach((r,i)=>{const total=tr(r);t.push(i*dt);ps.push(Q.expect(PS,r));pt.push(Q.expect(PT,r));surv.push(total);product.push(1-total);});
 return {t,ps,pt,surv,product};}
// Unnormalized density matrices of the surviving pairs at equidistant times.
function states(H,p,duration,points){const U=expm(sc(liouvillian(generator(H,p)),-duration/(points-1))),dim=N*N,out=[];let r=Float64Array.from(RHO0);
 for(let i=0;i<points;i++){out.push(r);
  const next=zero();for(let a=0;a<dim;a++)for(let b=0;b<dim;b++){const q=2*(a*dim+b);next[2*a]+=U[q]*r[2*b]-U[q+1]*r[2*b+1];next[2*a+1]+=U[q]*r[2*b+1]+U[q+1]*r[2*b];}r=next;}
 return out;}
// Singlet-product yield (kS+kBET channels) averaged over the bath; B1=0 gives the RF-off reference.
function odmr(p,freq,B1,samples,solver=kineticSolver(p)){let y=0;for(const [a,b] of samples){const r=solver(hamiltonian(p,[0,0,a[2]],[0,0,b[2]],{freq,B1}));y+=r.S+r.BET;}return y/samples.length;}
root.QRPAdvanced={K,PS,PT,E,dTensor,hamiltonian,cEig,exactYield,singletYield,timeSinglet,longitudinalDraws,kineticSolver,parseNuclei,bathDraws,ensemble,generator,liouvillian,solve,kinetics,timeKinetics,states,odmr,isotopes};
})(typeof window==='undefined'?globalThis:window);
