/* Run with: node pixel-assets/optics-academy/self-test.js [part of a module id] */
'use strict';require('../spin-academy/academy-test.js')(__dirname,['rays','components','instruments','interference','fourier','beams'],'optics',({run,metric,near,ok,T})=>{
 const R=Math.PI/180;
 T('optical-fibre',()=>{/* roots of the Bessel functions below V = 11.03: 17 */near('LP modes',metric(run('optical-fibre',{nm:300}),'Guided LP modes'),17,.1);near('LP modes, strong guide',metric(run('optical-fibre',{n2:1}),'Guided LP modes'),42,.1);});
 T('snell',()=>near('Snell',metric(run('snell'),'Refraction angle'),Math.asin(Math.sin(40*R)/1.5168)/R,.01));
 T('rainbow',()=>near('Primary bow',metric(run('rainbow'),'Bow radius'),42.0,.2));
 T('thin-lens',()=>{const o=run('thin-lens');near('Lens equation and magnification',metric(o,'Image distance')/250,-metric(o,'Magnification'),1e-3);});
 T('spherical-aberration',()=>{/* thin-lens theory: q = 2(n² − 1)/(n + 2) */for(const [gl,n] of [['Water',1.333],['N-BK7',1.5168]])for(const f of [100,155,300])near('Best shape of a '+gl+' lens',metric(run('spherical-aberration',{gl,f,D:10}),'Best shape'),2*(n*n-1)/(n+2),.03);for(const f of [100,155])near('Water lens with a wide beam',metric(run('spherical-aberration',{gl:'Water',f}),'Best shape'),.46,.03);});
 T('prism',()=>{const o=run('prism'),n=metric(o,'Index');near('Minimum deviation',metric(o,'Minimum deviation'),2*Math.asin(n*Math.sin(30*R))/R-60,.01);});
 T('fibre-coupling',()=>{const e=fr=>metric(run('fibre-coupling',{fr}),'Coupling efficiency');near('Fresnel loss can be left out',e('Include')/e('Ignore'),.9663,1e-6);});
 T('fresnel-rhomb',()=>near('Fresnel rhomb is a quarter-wave plate',metric(run('fresnel-rhomb'),'Total'),90,.5));
 T('bragg-mirror',()=>{const o=run('bragg-mirror');near('Bragg mirror',metric(o,'Peak'),metric(o,'Analytic'),.01);});
 T('fabry-perot',()=>near('Finesse',metric(run('fabry-perot'),'Finesse'),Math.PI*Math.sqrt(.95)/.05,.01));
 T('newton-rings',()=>{const o=run('newton-rings');near('Dark rings: r² ∝ m',(metric(o,'dark ring 10')/metric(o,'dark ring 1 '))**2,10,.01);});
 T('spatial-coherence',()=>near('Betelgeuse baseline (Michelson, 1920)',metric(run('spatial-coherence'),'First zero'),3.07,.05));
 T('aperture-diffraction',()=>near('Power inside the first Airy ring',metric(run('aperture-diffraction'),'Power inside'),83.8,2.5));
 T('arago-spot',()=>near('Arago spot',metric(run('arago-spot'),'centre'),1,1e-3));
 T('zone-plate',()=>near('Zone plate efficiency 1/π²',metric(run('zone-plate'),'Efficiency'),100/Math.PI**2,.01));
 T('fourier-theorems',()=>{const o=run('fourier-theorems');near('Parseval',metric(o,'∫|f|²'),metric(o,'∫|F|²'),1e-3);});
 T('fourier-theorems',()=>{for(const w of [.05,.1,.5])near('A narrow slit keeps its area',metric(run('fourier-theorems',{w}),'Area')/w,1,.003);});
 T('transfer-function',()=>{/* without defocus 2/π (acos s − s√(1−s²)) = 1/2 at s = 0.40397 */const o=run('transfer-function',{W:0});near('Half contrast of a perfect lens',metric(o,'Frequency at 50')/metric(o,'Cut-off'),.404,.003);});
 T('zernike-psf',()=>near('Strehl ratio',metric(run('zernike-psf'),'Strehl'),metric(run('zernike-psf'),'Maréchal'),.02));
 T('speckle',()=>near('Speckle contrast',metric(run('speckle'),'Contrast'),1,.08));
 T('gaussian-beam',()=>{const o=run('gaussian-beam');near('Beam parameter product λ/π',metric(o,'product'),.633/Math.PI,.001);});
 T('laguerre-gauss',()=>near('Ring radius',metric(run('laguerre-gauss'),'brightest'),1,.01));
 T('q-switching',()=>{const o=run('q-switching');near('Giant pulse',metric(o,'simulated'),metric(o,'analytic'),.005);});
 T('second-harmonic',()=>near('Second harmonic, tanh²',metric(run('second-harmonic'),'Conversion'),metric(run('second-harmonic'),'tanh²'),.05));
 T('autocorrelation',()=>{const o=run('autocorrelation');near('Gaussian deconvolution',metric(o,'Autocorrelation width')/metric(o,'recovered'),Math.SQRT2,.002);near('8 to 1 ratio',metric(o,'Peak to background'),8,.05);});
});
