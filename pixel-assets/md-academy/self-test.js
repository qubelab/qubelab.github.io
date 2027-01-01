/* Run with: node pixel-assets/md-academy/self-test.js [part of a module id]
   Random seeds are fixed; tolerances of simulated averages include the statistical error. */
'use strict';require('../spin-academy/academy-test.js')(__dirname,['integrators','forcefields','ensembles','liquids','freeenergy','analysis','quantum'],'md',({run,metric,near,ok,T})=>{
 T('energy-conservation',()=>near('Verlet energy error ∝ Δt²',metric(run('energy-conservation'),'Order'),2,.05));
 T('higher-order',()=>{const o=run('higher-order');near('Order of velocity Verlet',metric(o,'Velocity Verlet'),2,.05);near('Order of Yoshida 4',metric(o,'Yoshida'),4,.1);});
 T('reversibility',()=>ok('Verlet returns to the start',metric(run('reversibility'),'RMS distance')<1e-5));
 T('ewald',()=>near('NaCl Madelung constant',metric(run('ewald'),'Madelung'),1.7475646,1e-5));
 T('particle-mesh',()=>ok('Particle mesh error',Math.abs(metric(run('particle-mesh'),'Relative'))<5e-3));
 T('many-body',()=>near('Silicon cohesive energy (Stillinger–Weber)',metric(run('many-body'),'Diamond'),-4.336,.003));
 T('water-models',()=>near('SPC/E dipole moment',metric(run('water-models'),'Dipole'),2.351,.002));
 T('langevin-dynamics',()=>{for(const [g,t] of [[10,.2],[10,5],[1,5]])near('Langevin spread against the exact formula',metric(run('langevin-dynamics',{g,t,N:2000}),'MSD'),1,.12);});
 T('langevin-splitting',()=>{const r=run('langevin-splitting').tables[0].rows;near('BAOAB position variance',r[0][1],1,.03);near('OBABO velocity variance',r[1][2],1,.03);});
 T('hard-spheres',()=>{const o=run('hard-spheres');near('Hard-sphere pressure',metric(o,'Pressure factor')/metric(o,'Carnahan'),1,.06);});
 T('hard-spheres',()=>{const o=run('hard-spheres',{ph:.5});near('Dense spheres are a fluid, not the starting crystal',metric(o,'Pressure factor')/metric(o,'Carnahan'),1,.08);});
 T('radial-distribution',()=>near('Main peak of S(q) of a dense liquid, about 2.4',metric(run('radial-distribution'),'Highest value'),2.4,.3));
 T('viscosity',()=>ok('A denser liquid is thicker',metric(run('viscosity',{rho:.9}),'Shear viscosity')>metric(run('viscosity'),'Shear viscosity')));
 T('diffusion',()=>ok('Atoms still move at density 0.9',metric(run('diffusion',{rho:.9}),'D from the displacement')>.01));
 T('barostats',()=>ok('A box that is still changing is reported',/still far/.test(run('barostats',{ty:'Berendsen (weak coupling)',tau:5,P:10,n:1000}).note)&&!/still far/.test(run('barostats').note)));
 T('radial-distribution',()=>near('Neighbours in the first shell',metric(run('radial-distribution'),'Neighbours'),12.8,.5));
 T('barostats',()=>near('Pressure reached',metric(run('barostats'),'Mean pressure'),1,.12));
 T('thermodynamic-integration',()=>{const o=run('thermodynamic-integration');near('Integration against insertion',metric(o,'Difference'),0,4*metric(o,'Statistical'));});
 T('umbrella-sampling',()=>near('Umbrella sampling profile',metric(run('umbrella-sampling'),'RMS'),0,.5));
 T('adaptive-biasing-force',()=>near('Adaptive biasing force profile',metric(run('adaptive-biasing-force'),'RMS'),0,.2));
 T('minimum-energy-path',()=>near('Müller–Brown barrier',metric(run('minimum-energy-path'),'Barrier'),106,.6));
 T('bar',()=>{const o=run('bar');ok('Acceptance ratio beats one-sided estimates',metric(o,'RMS error, Bennett')<metric(o,'RMS error, Forward'));});
 T('order-parameters',()=>{const o=run('order-parameters');near('Cone order parameter',metric(o,'S² from'),metric(o,'Theory'),.02);});
 T('worm-like-chain',()=>near('DNA characteristic force',metric(run('worm-like-chain'),'Characteristic'),.0823,.001));
 T('path-integral',()=>{for(const P of [2,3,4,6]){const o=run('path-integral',{P,nu:1500,n:40000});near(`Path integral energy, ${P} beads`,metric(o,'simulation')/metric(o,'number of beads'),1,.04);}});
 T('path-integral',()=>{const o=run('path-integral');near('Path integral energy',metric(o,'simulation')/metric(o,'number of beads'),1,.05);});
 T('nuclear-quantum',()=>{const o=run('nuclear-quantum');near('Proton in a double well',metric(o,'Energy, simulation'),metric(o,'exact quantum'),.7);for(const a of [20,-20]){const q=run('nuclear-quantum',{a});near('the proton is followed in the deeper well, '+a,metric(q,'Energy, simulation'),metric(q,'exact quantum'),.7);}});
 T('torsion',()=>{for(const T of [10,100,300]){const o=run('torsion',{T}),a=metric(o,'(trans)'),b=metric(o,'gauche/cis');near('Conformer shares add up at '+T+' K',a+b,100,1e-6);ok('Conformer shares between 0 and 100 % at '+T+' K',a>=0&&a<=100&&b>=0&&b<=100);}near('Free rotation: a third of the angles is trans',metric(run('torsion',{V1:0,V2:0,V3:0,gc:0}),'(trans)'),100/3,.01);});
 T('bond-stretching',()=>ok('A bond without a second level says so',typeof metric(run('bond-stretching',{D:10}),'Fundamental')==='string'));
 T('minimization',()=>{for(const ty of ['Müller–Brown','Narrow quadratic valley','Rosenbrock']){const o=run('minimization',{ty});ok('Conjugate gradient needs fewer evaluations than steepest descent: '+ty,metric(o,'evaluations, Conjugate')<metric(o,'evaluations, Steepest'));}near('Rosenbrock minimum by conjugate gradient',metric(run('minimization',{ty:'Rosenbrock'}),'Final energy, Conjugate'),0,1e-9);});
 T('time-step',()=>{let e='';try{run('time-step',{mH:2.9,mX:1.3});}catch(x){e=x.message;}ok('Mass repartitioning cannot use up the heavy atom',/no mass left/.test(e));});
 T('statistical-error',()=>{const o=run('statistical-error',{tau:2000,n:500});ok('Error of a short run stays below the spread',metric(o,'Exact error')<1);ok('A short run still holds one sample',metric(o,'Independent')===1);near('Exact error of a long run',metric(run('statistical-error'),'Exact error'),Math.sqrt(100/20000),.001);});
 T('surface-area',()=>ok('Buried area is never negative',metric(run('surface-area',{s:20}),'Buried')>=0));
 T('tunnelling',()=>{for(const V of [20,150])ok('Tunnelling never slows the reaction, V = '+V,metric(run('tunnelling',{V,nu:100}),'Tunnelling factor, H')>=1);near('Small tunnelling correction agrees with Wigner',metric(run('tunnelling',{V:100,nu:300}),'Tunnelling factor, H')/metric(run('tunnelling',{V:100,nu:300}),'Wigner'),1,.03);near('Isotope effect without tunnelling is recovered',metric(run('tunnelling',{V:150,nu:100}),'k_H/k_D')/metric(run('tunnelling',{V:150,nu:100}),'without tunnelling'),1,.02);});
 T('surface-hopping',()=>{const o=run('surface-hopping');near('Surface hopping against the exact result (%)',metric(o,'Upper state after'),metric(o,'Upper state, exact'),6);});
});
