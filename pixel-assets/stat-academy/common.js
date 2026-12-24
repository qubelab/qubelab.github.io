/* Statistical Mechanics & Kinetics Academy — shared helpers: partition functions, heat capacities, lattice spins,
   tridiagonal diffusion steps and the exact stochastic simulation of reactions. */
(()=>{'use strict';if(typeof require!=='undefined'&&!QSeq.sg)require('../signal-academy/common.js');const {K}=QSeq.ph,PI=Math.PI,C2=1.438776877,R=K.R;
// one vibration of temperature a (K): partition function from the lowest level, energy above it and heat capacity in units of R
const vib=(a,T)=>{const x=a/T;if(x>600)return {q:1,u:0,c:0};const e=Math.expm1(x);return {q:1/(1-Math.exp(-x)),u:a/e,c:x*x*(e+1)/(e*e)};};
// Debye solid in units of R per mole of atoms
const debye=(th,T)=>{const x=th/T,n=400,m=Math.min(x,60),h=m/n;let s=0,u=0;for(let i=0;i<n;i++){const y=(i+.5)*h,e=Math.expm1(y);s+=y**4*(e+1)/(e*e);u+=y**3/e;}return {c:9*s*h/x**3,u:9*T*u*h/x**3};};
const einstein=(th,T)=>3*vib(th,T).c;
// levels [energy, weight] in kelvin
const levels=(L,T)=>{const m=Math.min(...L.map(l=>T>0?l[0]:-l[0])),w=L.map(l=>l[1]*Math.exp(-((T>0?l[0]:-l[0])-m)/Math.abs(T))),q=w.reduce((a,b)=>a+b),p=w.map(v=>v/q),u=L.reduce((s,l,i)=>s+p[i]*l[0],0),u2=L.reduce((s,l,i)=>s+p[i]*l[0]**2,0),s=-p.reduce((s,v,i)=>s+(v>1e-300?v*Math.log(v/L[i][1]):0),0);return {p,q:q*Math.exp(-m/Math.abs(T)),u,c:(u2-u*u)/(T*T),s};};
// molecules: mass (u), rotational constants (cm⁻¹), symmetry number, vibrations [cm⁻¹, count], electronic levels [cm⁻¹, weight],
// tabulated entropy and heat capacity at 298.15 K and 1 bar (J/(mol K)) and energy of formation at 0 K (kJ/mol)
const MOL={He:{m:4.0026,S:126.15,Cp:20.79},Ar:{m:39.948,S:154.85,Cp:20.79},'H₂':{m:2.01588,B:[59.33],s:2,v:[[4161,1]],S:130.68,Cp:28.84,H:0},'HD':{m:3.02204,B:[44.66],s:1,v:[[3632,1]],S:143.80,Cp:29.20,H:0},'D₂':{m:4.0282,B:[29.9],s:2,v:[[2994,1]],S:144.96,Cp:29.19,H:0},
 'N₂':{m:28.0134,B:[1.9896],s:2,v:[[2330,1]],S:191.61,Cp:29.12,H:0},'O₂':{m:31.9988,B:[1.4377],s:2,v:[[1556,1]],g:[[0,3]],S:205.15,Cp:29.38,H:0},'CO':{m:28.0101,B:[1.9225],s:1,v:[[2143,1]],S:197.66,Cp:29.14,H:-113.8},'HCl':{m:36.461,B:[10.44],s:1,v:[[2886,1]],S:186.9,Cp:29.14},
 'NO':{m:30.0061,B:[1.6961],s:1,v:[[1876,1]],g:[[0,2],[121,2]],S:210.76,Cp:29.86},'Cl₂':{m:70.906,B:[.244],s:2,v:[[554,1]],S:223.08,Cp:33.95},'I₂':{m:253.809,B:[.03731],s:2,v:[[213.3,1]],S:260.69,Cp:36.9},'Na₂':{m:45.9795,B:[.1543],s:2,v:[[157.7,1]],S:230.2,Cp:37.6},
 'CO₂':{m:44.0095,B:[.39022],s:2,v:[[667.4,2],[1333,1],[2349,1]],S:213.79,Cp:37.13,H:-393.15},'H₂O':{m:18.0153,B:[27.88,14.51,9.285],s:2,v:[[1595,1],[3657,1],[3756,1]],S:188.84,Cp:33.59,H:-238.92},'NH₃':{m:17.0305,B:[9.944,9.944,6.196],s:3,v:[[950,1],[1627,2],[3337,1],[3444,2]],S:192.77,Cp:35.06,H:-38.91},'CH₄':{m:16.0425,B:[5.241,5.241,5.241],s:12,v:[[1306,3],[1534,2],[2917,1],[3019,3]],S:186.25,Cp:35.69,H:-66.63},
 Na:{m:22.98977,g:[[0,2]],S:153.72,Cp:20.79},I:{m:126.90447,g:[[0,4],[7603,2]],S:180.79,Cp:20.79}};
// partition function parts per molecule at T (K) and p (bar); energies per mole in units of R (K)
const qmol=(name,T,p=1)=>{const M=MOL[name],m=M.m*1.66053907e-27,tr=(2*PI*m*K.kB*T/K.h**2)**1.5*K.kB*T/(p*1e5);let rot=1,ur=0,cr=0;if(M.B){if(M.B.length===1){const t=M.B[0]*C2;let q=0,u=0,w=0;for(let J=0;J<2000;J++){const e=J*(J+1)*t,b=(2*J+1)*Math.exp(-e/T);q+=b;u+=b*e;w+=b*e*e;if(b<1e-16*q&&J>3)break;}rot=q/M.s;ur=u/q;cr=(w/q-ur*ur)/T/T;}else{rot=Math.sqrt(PI*T**3/(M.B[0]*M.B[1]*M.B[2]*C2**3))/M.s;ur=1.5*T;cr=1.5;}}let vi=1,uv=0,cv=0;for(const [w,n] of M.v||[]){const a=vib(w*C2,T);vi*=a.q**n;uv+=n*a.u;cv+=n*a.c;}const el=levels((M.g||[[0,1]]).map(([e,g])=>[e*C2,g]),T);
 return {tr,rot,vi,el:el.q,q:tr*rot*vi*el.q,S:R*(Math.log(tr)+2.5+Math.log(rot)+ur/T+Math.log(vi)+uv/T+Math.log(el.q)+el.u/T),Cp:R*(2.5+cr+cv+el.c),parts:[R*(Math.log(tr)+2.5),R*(Math.log(rot)+ur/T),R*(Math.log(vi)+uv/T),R*(Math.log(el.q)+el.u/T)],H:2.5*T+ur+uv+el.u};};
// square lattice of ±1 spins: heat-bath sweeps, J = kB = 1
const spins=(L,r,cold)=>Int8Array.from({length:L*L},()=>cold||r()<.5?1:-1);
const wolff=(s,L,T,r)=>{const p=1-Math.exp(-2/T),N=L*L,st=[r()*N|0],o=s[st[0]];s[st[0]]=-o;let n=0;while(st.length){const i=st.pop(),x=i%L,y=i-x;n++;for(const j of [y+(x+1)%L,y+(x+L-1)%L,(i+L)%N,(i+N-L)%N])if(s[j]===o&&r()<p){s[j]=-o;st.push(j);}}return n;};
const metro=(s,L,T,h,r)=>{const N=L*L;for(let k=0;k<N;k++){const i=r()*N|0,x=i%L,y=i-x,d=2*s[i]*(s[y+(x+1)%L]+s[y+(x+L-1)%L]+s[(i+L)%N]+s[(i+N-L)%N]+h);if(d<=0||r()<Math.exp(-d/T))s[i]=-s[i];}};
const isingE=(s,L)=>{let e=0;const N=L*L;for(let i=0;i<N;i++){const x=i%L;e-=s[i]*(s[i-x+(x+1)%L]+s[(i+L)%N]);}return e/N;},TC=2/Math.log(1+Math.SQRT2);
// Onsager energy per spin and Yang magnetization
const onsager=T=>{const k=2*Math.sinh(2/T)/Math.cosh(2/T)**2,kk=2*Math.tanh(2/T)**2-1,[a]=QSeq.sg.ell(Math.min(1-1e-15,k*k));return {e:-1/Math.tanh(2/T)*(1+2/PI*kk*a),m:T<TC?(1-Math.sinh(2/T)**-4)**.125:0};};
// tridiagonal system: lower a, diagonal b, upper c
const tri=(a,b,c,d)=>{const n=b.length,x=Array(n),g=Array(n);let q=b[0];x[0]=d[0]/q;for(let i=1;i<n;i++){g[i]=c[i-1]/q;q=b[i]-a[i]*g[i];x[i]=(d[i]-a[i]*x[i-1])/q;}for(let i=n-2;i>=0;i--)x[i]-=g[i+1]*x[i+1];return x;};
// exact stochastic simulation: rates(x) gives the propensities, S the changes; values at the times ts
const ssa=(x0,rates,S,ts,r,cap=2e6)=>{let x=x0.slice(),t=ts[0],k=0;const out=[];while(out.length<ts.length){const a=rates(x);let s=0;for(const v of a)s+=v;const n=s>0?t-Math.log(1-r())/s:Infinity;while(out.length<ts.length&&ts[out.length]<n)out.push(x.slice());if(out.length>=ts.length)break;if(++k>cap)throw Error('Too many events. Choose smaller numbers or a shorter time.');t=n;let u=r()*s,i=0;while(u>=a[i]&&i<a.length-1)u-=a[i++];x=x.map((v,j)=>v+S[i][j]);}return out;};
QSeq.st={C2,vib,debye,einstein,levels,MOL,qmol,spins,wolff,metro,isingE,TC,onsager,tri,ssa};
if(typeof module!=='undefined')module.exports=QSeq.st;})();
