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
 T('langevin-splitting',()=>{const r=run('langevin-splitting').tables[0].rows;near('BAOAB position variance',r[0][1],1,.03);near('OBABO velocity variance',r[1][2],1,.03);});
 T('hard-spheres',()=>{const o=run('hard-spheres');near('Hard-sphere pressure',metric(o,'Pressure factor')/metric(o,'Carnahan'),1,.06);});
 T('radial-distribution',()=>near('Neighbours in the first shell',metric(run('radial-distribution'),'Neighbours'),12.8,.5));
 T('barostats',()=>near('Pressure reached',metric(run('barostats'),'Mean pressure'),1,.12));
 T('thermodynamic-integration',()=>{const o=run('thermodynamic-integration');near('Integration against insertion',metric(o,'Difference'),0,4*metric(o,'Statistical'));});
 T('umbrella-sampling',()=>near('Umbrella sampling profile',metric(run('umbrella-sampling'),'RMS'),0,.5));
 T('adaptive-biasing-force',()=>near('Adaptive biasing force profile',metric(run('adaptive-biasing-force'),'RMS'),0,.2));
 T('minimum-energy-path',()=>near('Müller–Brown barrier',metric(run('minimum-energy-path'),'Barrier'),106,.6));
 T('bar',()=>{const o=run('bar');ok('Acceptance ratio beats one-sided estimates',metric(o,'RMS error, Bennett')<metric(o,'RMS error, Forward'));});
 T('order-parameters',()=>{const o=run('order-parameters');near('Cone order parameter',metric(o,'S² from'),metric(o,'Theory'),.02);});
 T('worm-like-chain',()=>near('DNA characteristic force',metric(run('worm-like-chain'),'Characteristic'),.0823,.001));
 T('path-integral',()=>{const o=run('path-integral');near('Path integral energy',metric(o,'simulation')/metric(o,'number of beads'),1,.05);});
 T('nuclear-quantum',()=>{const o=run('nuclear-quantum');near('Proton in a double well',metric(o,'Energy, simulation'),metric(o,'exact quantum'),.7);});
 T('surface-hopping',()=>{const o=run('surface-hopping');near('Surface hopping against the exact result (%)',metric(o,'Upper state after'),metric(o,'Upper state, exact'),6);});
});
