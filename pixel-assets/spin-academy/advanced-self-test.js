/* Run: node pixel-assets/spin-academy/advanced-self-test.js */
require('./physics.js');require('./advanced-physics.js');
const Q=globalThis.QPhysics,P=globalThis.QRPAdvanced,assert=require('node:assert/strict');
let count=0;const near=(a,b,msg,tol=1e-9)=>{assert.ok(Number.isFinite(a)&&Math.abs(a-b)<tol,`${msg}: ${a} != ${b}`);count++;};
const err=(a,b)=>Math.max(...a.map((x,i)=>Math.abs(x-b[i])));
const p={gA:2.003,gB:2.002,J:3,r:1.5,theta:40,B:1.2,ks:.7,kt:.4,kbet:.6,kesc:.2,kD:.5,kHFC:.8};
const draws=P.bathDraws(P.parseNuclei('A,N14,10\nB,H1,8'),40,3);
for(const [a,b] of draws){
 const H=P.hamiltonian(p,a,b),e=P.cEig(H),d=Q.z(4);e.e.forEach((x,i)=>d[10*i]=x);
 near(err(Q.mul(Q.mul(e.v,d),Q.adj(e.v)),H),0,'complex eigensystem');near(err(Q.mul(Q.adj(e.v),e.v),Q.eye(4)),0,'eigenvector unitarity');
 near(P.singletYield(H,.8),P.exactYield(H,.8).S,'fast singlet yield');near(P.timeSinglet(e,.37),Q.expect(P.PS,Q.evolve(P.PS,Q.propagator(e,.37))),'fast PS(t)');
 const x=P.solve(P.liouvillian(P.generator(H,p)),P.PS),k=P.kinetics(H,p);near(k.S,p.ks*Q.expect(P.PS,x),'cached rate Liouvillian');near(k.total,1,'channel sum');
}
// Equal-rate Haberkorn limit of the general kinetic solver.
{const H=P.hamiltonian(p,...draws[0]);near(P.kinetics(H,{...p,ks:1,kt:1,kbet:0,kesc:0,kD:0,kHFC:0}).S,P.exactYield(H,1).S,'equal-rate limit');
 // Time trace against the exact unitary with pure escape, at high field.
 const h=P.hamiltonian({...p,B:20},...draws[1]),ev=P.cEig(h),t=P.timeKinetics(h,{...p,ks:0,kt:0,kbet:0,kesc:.5,kD:0,kHFC:0},2,301);t.t.forEach((x,i)=>near(t.ps[i],Math.exp(-.5*x)*P.timeSinglet(ev,x),'exact time trace',1e-8));}
// Quasi-random Gaussian set has the requested moments.
for(const [k,s] of [[0,3],[1,4.5]]){const v=P.longitudinalDraws(3,4.5,128).map(d=>d[k][2]),m=v.reduce((a,b)=>a+b)/128;near(m,0,'mean field',.12);near(Math.sqrt(v.reduce((a,b)=>a+(b-m)**2,0)/128),s,'field sigma',.05);}
// Zero RF amplitude gives a frequency-independent reference.
{const L=P.longitudinalDraws(3,4.5,8);near(P.odmr({...p,r:0,theta:0},20,0,L),P.odmr({...p,r:0,theta:0},35,0,L),'RF-off reference');}
console.log(`PASS: ${count} numerical assertions`);
