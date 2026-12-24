/* Cellular Biophysics Academy — shared constants and helpers. */
(()=>{'use strict';if(typeof require!=='undefined'){if(!QSeq.ph)require('../photo-academy/common.js');if(!QSeq.sg)require('../signal-academy/common.js');if(!QSeq.st)require('../stat-academy/common.js');}
const FAR=96485.33212,RGAS=8.314462618,NAv=6.02214076e23,QE=1.602176634e-19,KB=1.380649e-23;
/* thermal voltage in mV at a temperature in kelvin */
const VT=T=>RGAS*T/FAR*1e3,
/* equilibrium potential of one ion in mV */
nernst=(z,out,inn,T=310.15)=>VT(T)/z*Math.log(out/inn),
/* resting potential from the Goldman equation, concentrations in mmol/L, mV */
ghkV=(P,out,inn,T=310.15)=>VT(T)*Math.log((P.K*out.K+P.Na*out.Na+P.Cl*inn.Cl)/(P.K*inn.K+P.Na*inn.Na+P.Cl*out.Cl)),
/* current of one ion through a constant field, P in cm/s, concentrations in mol/cm³, A/cm² */
ghkI=(P,z,V,inn,out,T=310.15)=>{const u=z*V*1e-3*FAR/(RGAS*T);return Math.abs(u)<1e-6?P*z*FAR*(inn-out):P*z*z*FAR*V*1e-3*FAR/(RGAS*T)*(inn-out*Math.exp(-u))/(1-Math.exp(-u));},
/* Hodgkin and Huxley rate constants at 6.3 °C, V in mV from rest */
hhRates=V=>{const a=(x,y)=>Math.abs(x)<1e-7?y:x/(Math.exp(x/y)-1);
 return {am:.1*a(25-V,10),bm:4*Math.exp(-V/18),ah:.07*Math.exp(-V/20),bh:1/(Math.exp((30-V)/10)+1),an:.01*a(10-V,10),bn:.125*Math.exp(-V/80)};},
/* fourth-order Runge-Kutta step for y' = f(t,y) with y an array */
rk4=(f,t,y,h)=>{const add=(a,b,s)=>a.map((v,i)=>v+s*b[i]),k1=f(t,y),k2=f(t+h/2,add(y,k1,h/2)),k3=f(t+h/2,add(y,k2,h/2)),k4=f(t+h,add(y,k3,h));
 return y.map((v,i)=>v+h/6*(k1[i]+2*k2[i]+2*k3[i]+k4[i]));},
/* the squid axon, membrane potential in mV above rest against time in ms */
hh=(I,ms,dt=.01,gNa=120,gK=36,gL=.3,C=1)=>{const ENa=115,EK=-12,EL=10.613;let V=0,r=hhRates(0),m=r.am/(r.am+r.bm),h=r.ah/(r.ah+r.bh),n=r.an/(r.an+r.bn);
 const ts=[],Vs=[],ms_=[],hs=[],ns=[],gs=[];
 for(let i=0,t=0;t<ms;i++,t+=dt){const q=hhRates(V),cur=typeof I==='function'?I(t):I,
  gna=gNa*m*m*m*h,gk=gK*n*n*n*n;
  V+=dt*(cur-gna*(V-ENa)-gk*(V-EK)-gL*(V-EL))/C;
  m+=dt*(q.am*(1-m)-q.bm*m);h+=dt*(q.ah*(1-h)-q.bh*h);n+=dt*(q.an*(1-n)-q.bn*n);
  if(i%Math.round(.05/dt)===0){ts.push(t);Vs.push(V);ms_.push(m);hs.push(h);ns.push(n);gs.push([gna,gk]);}}
 return {t:ts,V:Vs,m:ms_,h:hs,n:ns,g:gs};},
/* Bell model: lifetime of a bond under a pulling force, k0 in 1/s, F in pN, x in nm */
bell=(k0,F,x,T=298.15)=>k0*Math.exp(F*1e-12*x*1e-9/(KB*T)),
/* viscous drag on a sphere of radius nm in a fluid of viscosity mPa·s, pN·s/nm */
drag=(r,eta)=>6*Math.PI*eta*1e-3*r*1e-9*1e12*1e-9,
/* diffusion coefficient in µm²/s of a sphere of radius nm */
Dsphere=(r,eta=1,T=310.15)=>KB*T/(6*Math.PI*eta*1e-3*r*1e-9)*1e12,
/* a random walk in d dimensions, positions in µm */
walk=(n,D,dt,d,rnd)=>{const s=Math.sqrt(2*D*dt),x=Array.from({length:d},()=>0),out=[];
 for(let i=0;i<n;i++){for(let k=0;k<d;k++)x[k]+=s*rnd.normal();out.push(x.slice());}return out;},
/* mean square displacement of a track against lag */
msd=tr=>{const n=tr.length,out=[];for(let L=1;L<Math.floor(n/2);L++){let s=0;for(let i=0;i+L<n;i++)s+=tr[i+L].reduce((a,v,k)=>a+(v-tr[i][k])**2,0);out.push([L,s/(n-L)]);}return out;},
/* Michaelis-like force-velocity curve of a motor, v0 in nm/s, Fs in pN */
motorV=(F,v0,Fs,w=1)=>v0*Math.max(0,1-Math.pow(Math.max(0,F)/Fs,w)),
/* bending energy of a spherical cap, kappa in kT */
helfrich=(kappa,R,A)=>2*kappa*A/(R*R),
/* Berg and Purcell: relative error of a concentration measured by a receptor of radius a (m) in time t */
bergPurcell=(c,a,D,t)=>1/Math.sqrt(4*Math.PI*D*a*c*t);
QSeq.cb={FAR,RGAS,NAv,QE,KB,VT,nernst,ghkV,ghkI,hhRates,rk4,hh,bell,drag,Dsphere,walk,msd,motorV,helfrich,bergPurcell};
})();
