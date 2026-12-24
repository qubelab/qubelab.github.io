/* Photophysics & Photochemistry Academy — shared helpers: constants, bands, kinetics, fitting, level diagrams.
   Energies are in eV or cm⁻¹ as labelled; bands are Gaussian on a wavenumber scale. */
(()=>{'use strict';const {lin,fig,rng,rexp,mvec,solve}=QSeq;
const K={h:6.62607015e-34,hbar:1.054571817e-34,c:299792458,kB:1.380649e-23,NA:6.02214076e23,q:1.602176634e-19,me:9.1093837e-31,e0:8.8541878128e-12,F:96485.332,R:8.314462618,kT:8.617333262e-5,hc:1239.841984,cm:8065.543937,hbeV:6.582119569e-16,D:3.33564e-30,dip:5034.117};
const lg=(a,b,n)=>lin(Math.log10(a),Math.log10(b),n).map(v=>10**v),L10=v=>Math.log10(Math.max(v,1e-300));
const G=(x,x0,w)=>Math.exp(-4*Math.LN2*((x-x0)/w)**2),band=(nm,l0,w)=>G(1e7/nm,1e7/l0,w);
const trap=(x,y)=>{let s=0;for(let i=1;i<x.length;i++)s+=(x[i]-x[i-1])*(y[i]+y[i-1])/2;return s;};
const unit=y=>{let m=1e-300;for(const v of y)m=Math.max(m,Math.abs(v));return y.map(v=>v/m);};
// complementary error function and its scaled form exp(x²)erfc(x), Chebyshev fit, relative error 1.2e-7
const cheb=[-1.26551223,1.00002368,.37409196,.09678418,-.18628806,.27886807,-1.13520398,1.48851587,-.82215223,.17087277];
const erfcx=x=>{if(x<0)return 2*Math.exp(x*x)-erfcx(-x);const t=1/(1+x/2);let s=0;for(let i=9;i>=0;i--)s=s*t+cheb[i];return t*Math.exp(s);},erfc=x=>x<0?2-erfc(-x):erfcx(x)*Math.exp(-x*x);
// modified Bessel functions I_n(x)·exp(−x)
const besI=(n,x)=>{n=Math.abs(n);if(x<1e-12)return n?0:1;if(x<30){let t=Math.exp(-x),s=0;for(let k=1;k<=n;k++)t*=x/2/k;for(let k=0;k<200;k++){s+=t;t*=x*x/4/((k+1)*(k+1+n));if(t<1e-17*s)break;}return s;}const N=400;let s=0;for(let k=0;k<N;k++){const a=Math.PI*(k+.5)/N;s+=Math.exp(x*(Math.cos(a)-1))*Math.cos(n*a);}return s/N;};
const gamma=z=>{const g=[676.5203681218851,-1259.1392167224028,771.32342877765313,-176.61502916214059,12.507343278686905,-.13857109526572012,9.9843695780195716e-6,1.5056327351493116e-7];if(z<.5)return Math.PI/(Math.sin(Math.PI*z)*gamma(1-z));z--;let a=.99999999999980993;g.forEach((c,i)=>a+=c/(z+i+1));const t=z+7.5;return Math.sqrt(2*Math.PI)*t**(z+.5)*Math.exp(-t)*a;};
// real symmetric eigenproblem (Jacobi); ascending values, vectors as rows
function eigs(A){const n=A.length,a=A.map(r=>[...r]),V=a.map((_,i)=>a.map((_,j)=>+(i===j)));for(let sw=0;sw<80;sw++){let off=0,sc=0;for(let p=0;p<n;p++)for(let q=0;q<n;q++){sc+=a[p][q]**2;if(p!==q)off+=a[p][q]**2;}if(off<=1e-26*sc)break;for(let p=0;p<n;p++)for(let q=p+1;q<n;q++){if(!a[p][q])continue;const t=(a[q][q]-a[p][p])/(2*a[p][q]),u=(t<0?-1:1)/(Math.abs(t)+Math.hypot(t,1)),c=1/Math.hypot(u,1),s=u*c;for(let k=0;k<n;k++){const x=a[k][p],y=a[k][q];a[k][p]=c*x-s*y;a[k][q]=s*x+c*y;}for(let k=0;k<n;k++){const x=a[p][k],y=a[q][k];a[p][k]=c*x-s*y;a[q][k]=s*x+c*y;}for(let k=0;k<n;k++){const x=V[k][p],y=V[k][q];V[k][p]=c*x-s*y;V[k][q]=s*x+c*y;}}}
 return a.map((_,i)=>i).sort((i,j)=>a[i][i]-a[j][j]).map(i=>({e:a[i][i],v:V.map(r=>r[i])}));}
// first-order networks: list of [from, to, rate]; to = −1 leaves the system. Columns lose what rows gain.
const net=(n,l)=>{const M=Array.from({length:n},()=>Array(n).fill(0));for(const [a,b,k] of l){M[a][a]-=k;if(b>=0)M[b][a]+=k;}return M;};
const kin=(M,y0,ts)=>ts.map(t=>mvec(rexp(M,t),y0));
// time integrals of the populations after a pulse, or steady state for unit input y0
const yields=(M,y0)=>solve(M.map(r=>r.map(v=>-v)),y0);
// stiff autonomous system y' = f(y): L-stable Rosenbrock method of order 2 with step control
function stiff(f,y0,ts,tol=1e-5){const n=y0.length,g=1-Math.SQRT1_2,out=[y0.slice()],span=ts.at(-1)-ts[0];let y=y0.slice(),t=ts[0],h=Math.max(span*1e-9,(ts[1]-ts[0])*1e-4),steps=0;const scale=y0.map(v=>Math.abs(v)),big=Math.max(...scale,1e-300);
 for(let i=1;i<ts.length;i++){while(t<ts[i]*(1-1e-13)){if(++steps>60000)throw Error('The kinetics are too stiff for these values.');const H=Math.min(h,ts[i]-t),f0=f(y),J=Array.from({length:n},()=>Array(n));for(let j=0;j<n;j++){const d=1e-7*Math.max(Math.abs(y[j]),1e-6*big),z=y.slice();z[j]+=d;const f1=f(z);for(let k=0;k<n;k++)J[k][j]=(f1[k]-f0[k])/d;}
   const A=J.map((r,a)=>r.map((v,b)=>(a===b?1:0)-g*H*v)),k1=solve(A,f0),k2=solve(A,f(y.map((v,a)=>v+H*k1[a])).map((v,a)=>v-2*k1[a]));let e=0;const Y=y.map((v,a)=>{const w=v+H*(1.5*k1[a]+.5*k2[a]);e=Math.max(e,Math.abs(.5*H*(k1[a]+k2[a]))/(tol*Math.max(Math.abs(w),Math.abs(v),1e-4*big)));return w;});
   if(e<=1||H<span*1e-15){t+=H;y=Y;if(H===h||e>.1)h=H*Math.min(4,.9/Math.sqrt(Math.max(e,1e-4)));}else h=H*Math.max(.1,.9/Math.sqrt(e));}out.push(y.slice());}return out;}
// weighted least squares (Levenberg–Marquardt). model(p) returns the curve
function lm(model,y,p0,w){let p=p0.slice(),m=1e-2,r=model(p),c2=r=>r.reduce((s,v,i)=>s+(w?w[i]:1)*(y[i]-v)**2,0),c=c2(r);for(let it=0;it<80;it++){const J=p.map((v,j)=>{const d=1e-5*(Math.abs(v)||1e-3),q=p.slice();q[j]+=d;const s=model(q);return s.map((u,i)=>(u-r[i])/d);}),A=J.map(a=>J.map(b=>a.reduce((s,v,i)=>s+(w?w[i]:1)*v*b[i],0))),g=J.map(a=>a.reduce((s,v,i)=>s+(w?w[i]:1)*v*(y[i]-r[i]),0));let ok=0;for(let k=0;k<12;k++){let d;try{d=solve(A.map((r,i)=>r.map((v,j)=>i===j?v*(1+m)+1e-300:v)),g);}catch{break;}const q=p.map((v,i)=>v+d[i]),s=model(q),u=c2(s);if(u<c){ok=(c-u)/c;p=q;r=s;c=u;m/=5;break;}m*=4;}if(ok<1e-9)break;}return {p,fit:r,chi:c};}
// linear least squares for a few columns
const lsq=(cols,y)=>solve(cols.map(a=>cols.map(b=>a.reduce((s,v,i)=>s+v*b[i],0))),cols.map(a=>a.reduce((s,v,i)=>s+v*y[i],0)));
const poisson=(r,m)=>{if(m>50)return Math.max(0,Math.round(m+Math.sqrt(m)*r.normal()));let k=0,p=Math.exp(-m),s=p;const u=r();while(u>s&&k<400){k++;p*=m/k;s+=p;}return k;};
// exponential decay folded with a Gaussian response (standard deviation s)
const decayG=(t,k,s)=>{if(s<=0)return t<0?0:Math.exp(-k*t);const a=(k*s*s-t)/(Math.SQRT2*s);return a>0?.5*Math.exp(-t*t/(2*s*s))*erfcx(a):.5*Math.exp(k*k*s*s/2-k*t)*erfc(a);};
// Level diagram. levels: [x0,x1,energy,label,colour]; arrows: [x,E from,E to,label,colour,dashed]
function jab(title,levels,arrows,o={}){const E=levels.map(l=>l[2]),lo=Math.min(...E),hi=Math.max(...E),d=hi-lo||1,F=fig(title,[0,o.w||10,lo-.09*d,hi+.13*d],{h:o.h||300});for(const [a,b,e,t,c] of levels){F.path([[a,e],[b,e]],c||'text',{sw:2.4});if(t)F.text((a+b)/2,e+.025*d,t);}for(const [x,a,b,t,c,dash] of arrows){if(dash)F.path([[x,a],[x,b+(a>b?1:-1)*.03*d]],c||'grey',{dash:1});F.arrow(x,dash?b+(a>b?1:-1)*.04*d:a,x,b,c||'ray');if(t)F.text(x+.12,(a+b)/2,t,c||'ray','start');}return F;}
// Marcus rate (s⁻¹): coupling V, reorganization energy l, driving force dG in eV
const marcus=(V,l,dG,T)=>2*Math.PI/K.hbeV*V*V/Math.sqrt(4*Math.PI*l*K.kT*T)*Math.exp(-((dG+l)**2)/(4*l*K.kT*T));
// diffusion coefficient (m²/s) from the Stokes–Einstein relation; radius in nm, viscosity in mPa s
const stokes=(r,eta,T)=>K.kB*T/(6*Math.PI*eta*1e-3*r*1e-9);
// absorbed photons of a black-body sun above a gap: sky(E) in photons m⁻² s⁻¹ eV⁻¹, scaled to P W/m²
const sun=(T=5778,P=1000)=>{const s=5.670374419e-8*T**4,a=2*Math.PI*K.q**3/(K.h**3*K.c**2)*P/s;return E=>a*E*E/Math.expm1(E/(K.kT*T));};
QSeq.ph={K,lg,L10,G,band,trap,unit,erfc,erfcx,besI,gamma,eigs,net,kin,yields,stiff,lm,lsq,poisson,decayG,jab,marcus,stokes,sun};
if(typeof module!=='undefined')module.exports=QSeq.ph;})();
