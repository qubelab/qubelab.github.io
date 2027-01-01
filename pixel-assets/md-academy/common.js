/* Molecular Dynamics Academy — shared simulation core.
   Reduced Lennard-Jones units (σ = ε = m = k_B = 1) for fluids; kJ/mol, nm, ps and g/mol for molecules. */
(()=>{'use strict';const {lin,rng,TAU}=QSeq;const kB=.008314462618;
// Periodic Lennard-Jones system. o: {n: fcc cells per side, rho, T, dt, rc, seed, shift: 'force'|'energy'}
function lj(o){const M=o.n||3,N=4*M**3,L=(N/o.rho)**(1/3),rc=Math.min(o.rc||2.5,L/2),r=rng(o.seed||1),x=new Float64Array(3*N),v=new Float64Array(3*N),f=new Float64Array(3*N),u=new Float64Array(3*N),S={N,L,rc,x,v,f,u,V:L**3,dt:o.dt||.004,time:0};
 const B=[[0,0,0],[.5,.5,0],[.5,0,.5],[0,.5,.5]];let k=0;for(let a=0;a<M;a++)for(let b=0;b<M;b++)for(let c=0;c<M;c++)for(const q of B){x[k++]=(a+q[0])*L/M;x[k++]=(b+q[1])*L/M;x[k++]=(c+q[2])*L/M;}u.set(x);
 for(let i=0;i<3*N;i++)v[i]=Math.sqrt(o.T)*r.normal();S.noDrift=()=>{for(let d=0;d<3;d++){let s=0;for(let i=d;i<3*N;i+=3)s+=v[i];s/=N;for(let i=d;i<3*N;i+=3)v[i]-=s;}};S.noDrift();S.rnd=r;S.dof=3*N-3;S.ke=()=>{let s=0;for(let i=0;i<3*N;i++)s+=v[i]*v[i];return s/2;};S.temp=()=>2*S.ke()/S.dof;S.scale=T=>{const s=Math.sqrt(T/S.temp());for(let i=0;i<3*N;i++)v[i]*=s;};S.scale(o.T);
 S.force=()=>{const L=S.L,rc=Math.min(o.rc||2.5,L/2),rc2=rc*rc,i6=rc**-6,ec=4*(i6*i6-i6),fc=o.shift==='energy'?0:(48*i6*i6-24*i6)/rc,H=L/2;S.rc=rc;f.fill(0);let pe=0,w=0;let i0=0;if(S.lam!==undefined){i0=3;const l=S.lam,al=.5*(1-l),yc=1/(al+rc**6),uc=yc*yc-yc;let g=0;for(let j=3;j<3*N;j+=3){const p=x[0]-x[j],q=x[1]-x[j+1],s=x[2]-x[j+2],P=p-L*Math.round(p/L),Q=q-L*Math.round(q/L),Z=s-L*Math.round(s/L),d=P*P+Q*Q+Z*Z;if(d>=rc2)continue;const y=1/(al+d*d*d),F=24*l*(2*y-1)*y*y*d*d;pe+=4*l*(y*y-y-uc);g+=4*(y*y-y-uc)+2*l*((2*y-1)*y*y-(2*yc-1)*yc*yc);w+=F*d;f[0]+=F*P;f[1]+=F*Q;f[2]+=F*Z;f[j]-=F*P;f[j+1]-=F*Q;f[j+2]-=F*Z;}S.dl=g;}/* optional: particle 0 couples through a soft core with strength S.lam (truncated and energy-shifted) */for(let i=i0;i<3*N-3;i+=3){const a=x[i],b=x[i+1],c=x[i+2];let fa=0,fb=0,fg=0;for(let j=i+3;j<3*N;j+=3){let p=a-x[j];if(p>H)p-=L;else if(p<-H)p+=L;if(p>rc||p<-rc)continue;let q=b-x[j+1];if(q>H)q-=L;else if(q<-H)q+=L;let s=c-x[j+2];if(s>H)s-=L;else if(s<-H)s+=L;const d=p*p+q*q+s*s;if(d>=rc2)continue;const y=1/d,z=y*y*y,R=fc?Math.sqrt(d):0,F=(48*z*z-24*z)*y-(fc?fc/R:0);pe+=4*(z*z-z)-ec+(fc?fc*(R-rc):0);w+=F*d;fa+=F*p;fb+=F*q;fg+=F*s;f[j]-=F*p;f[j+1]-=F*q;f[j+2]-=F*s;}f[i]+=fa;f[i+1]+=fb;f[i+2]+=fg;}S.pe=pe;S.w=w;return pe;};
 S.step=(dt=S.dt)=>{const L=S.L;for(let i=0;i<3*N;i++){v[i]+=dt/2*f[i];const d=dt*v[i];x[i]+=d;u[i]+=d;if(x[i]>=L)x[i]-=L;else if(x[i]<0)x[i]+=L;}S.force();for(let i=0;i<3*N;i++)v[i]+=dt/2*f[i];S.time+=dt;};
 S.press=()=>(2*S.ke()/3+S.w/3)/S.L**3;S.rescaleBox=s=>{for(let i=0;i<3*N;i++){x[i]*=s;u[i]*=s;}S.L*=s;S.V=S.L**3;};
 // stochastic velocity rescaling (Bussi, Donadio, Parrinello)
 S.csvr=(T,tau,dt=S.dt)=>{const K=S.ke(),Kt=S.dof*T/2,c=Math.exp(-dt/tau),g=r.normal();let s=g*g;/* sum of dof−1 squared normals */s+=gam((S.dof-1)/2,r)*2;const a2=c+Kt/(S.dof*K)*(1-c)*s+2*g*Math.sqrt(c*(1-c)*Kt/(S.dof*K)),a=Math.sqrt(Math.max(0,a2));for(let i=0;i<3*N;i++)v[i]*=a;};
 S.equil=(T,n)=>{for(let i=0;i<n;i++){S.step();if(i<n*.4){if(i%5===0)S.scale(T);}else S.csvr(T,.1);}S.noDrift();};
 // a dense liquid: melt the starting lattice first, because close to freezing it would survive as a crystal
 S.liquid=(T,n)=>{if(N/S.V>.84)S.equil(Math.max(3.5,T),400);S.equil(T,n);};
 // pair-distance histogram
 S.rdf=(h,rm)=>{const L=S.L,H=L/2,nb=h.length;for(let i=0;i<3*N-3;i+=3)for(let j=i+3;j<3*N;j+=3){let p=x[i]-x[j],q=x[i+1]-x[j+1],s=x[i+2]-x[j+2];p-=L*Math.round(p/L);q-=L*Math.round(q/L);s-=L*Math.round(s/L);const d=Math.sqrt(p*p+q*q+s*s);if(d<rm)h[Math.floor(d/rm*nb)]+=2;}};S.gr=(h,rm,m)=>{const nb=h.length,dr=rm/nb;return Array.from(h,(c,i)=>c/(m*N*(N/S.L**3)*4/3*Math.PI*(((i+1)*dr)**3-(i*dr)**3)));};
 S.force();return S;}
// Gamma variate with unit scale (Marsaglia and Tsang)
function gam(a,r){if(a<1)return gam(a+1,r)*r()**(1/a);const d=a-1/3,c=1/Math.sqrt(9*d);for(;;){let x,v;do{x=r.normal();v=1+c*x;}while(v<=0);v=v**3;const u=Math.max(1e-300,r());if(Math.log(u)<x*x/2+d-d*v+d*Math.log(v))return d*v;}}
const mean=a=>{let s=0;for(const v of a)s+=v;return s/a.length;},vari=a=>{const m=mean(a);let s=0;for(const v of a)s+=(v-m)**2;return s/a.length;};
// normalized histogram → [centres, density]
const hist=(a,lo,hi,n)=>{const h=new Float64Array(n),w=(hi-lo)/n;for(const v of a){const k=Math.floor((v-lo)/w);if(k>=0&&k<n)h[k]+=1/a.length/w;}return [Array.from(h,(_,i)=>lo+(i+.5)*w),Array.from(h)];};
// symmetric eigenproblem (Jacobi) → ascending values and row vectors
function eigs(A){const n=A.length,a=A.map(r=>[...r]),V=a.map((_,i)=>a.map((_,j)=>+(i===j)));for(let sw=0;sw<60;sw++){let off=0;for(let p=0;p<n;p++)for(let q=p+1;q<n;q++)off+=a[p][q]**2;if(off<1e-22)break;for(let p=0;p<n;p++)for(let q=p+1;q<n;q++){if(Math.abs(a[p][q])<1e-300)continue;const t0=(a[q][q]-a[p][p])/(2*a[p][q]),t=Math.sign(t0||1)/(Math.abs(t0)+Math.sqrt(t0*t0+1)),c=1/Math.sqrt(t*t+1),s=t*c;for(let k=0;k<n;k++){const u=a[k][p],v=a[k][q];a[k][p]=c*u-s*v;a[k][q]=s*u+c*v;}for(let k=0;k<n;k++){const u=a[p][k],v=a[q][k];a[p][k]=c*u-s*v;a[q][k]=s*u+c*v;}for(let k=0;k<n;k++){const u=V[p][k],v=V[q][k];V[p][k]=c*u-s*v;V[q][k]=s*u+c*v;}}}const o=a.map((r,i)=>i).sort((i,j)=>a[i][i]-a[j][j]);return {e:o.map(i=>a[i][i]),v:o.map(i=>V[i])};}
// overdamped Langevin trajectory in a potential with derivative dU: x' = −D·dU/kT + noise
const bd=(dU,x0,D,kT,dt,n,r)=>{const o=new Float64Array(n),s=Math.sqrt(2*D*dt);let x=x0;for(let i=0;i<n;i++){x+=-D*dt/kT*dU(x)+s*r.normal();o[i]=x;}return o;};
const logsum=a=>{let m=-Infinity;for(const v of a)if(v>m)m=v;if(m===-Infinity)return m;let s=0;for(const v of a)s+=Math.exp(v-m);return m+Math.log(s);};
const trap=(y,h)=>{let s=(y[0]+y[y.length-1])/2;for(let i=1;i<y.length-1;i++)s+=y[i];return s*h;};
const thin=(a,n=1200)=>{const s=Math.max(1,Math.floor(a.length/n)),o=[];for(let i=0;i<a.length;i+=s)o.push(a[i]);return o;};
const erfc=x=>{const z=Math.abs(x),t=1/(1+.5*z),r=t*Math.exp(-z*z-1.26551223+t*(1.00002368+t*(.37409196+t*(.09678418+t*(-.18628806+t*(.27886807+t*(-1.13520398+t*(1.48851587+t*(-.82215223+t*.17087277)))))))));return x>=0?r:2-r;};
QSeq.md={kB,lj,gam,mean,vari,hist,eigs,bd,logsum,trap,thin,erfc};QSeq.squareMaps=QSeq.defer=true;})();
