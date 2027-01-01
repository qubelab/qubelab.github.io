/* Animated Bloch spheres on the five radical-pair pages. The plots and the spheres now come from the
   same browser-local model (bloch-tools.js), so the spheres follow the controls at once. */
(()=>{'use strict';const L=window.QSeq,mod=document.body.dataset.radicalpy,plot=document.getElementById('results');
if(!L?.toolBloch||!mod||!plot)return;
const el=id=>document.getElementById('p_'+id)||document.getElementById(id),
 num=id=>{const e=el(id);if(!e)return NaN;const v=Number(e.value);return Number.isFinite(v)?v:RATE[e.value]??NaN;},
 RATE={'1 × 10⁵':1e5,'1 × 10⁶':1e6,'1 × 10⁷':1e7,'1 × 10⁸':1e8},
 STATE={'Singlet':'singlet','Triplet (all three)':'triplet','Triplet T₊':'triplet_plus','Triplet T₀':'triplet_zero','Triplet T₋':'triplet_minus'},
 state=()=>STATE[el('initial')?.value]||'singlet',
 /* the anisotropy page gives the tensor, the others one isotropic coupling */
 hyperfine=()=>el('a')?num('a'):(2*num('axy')+num('az'))/3,
 place=()=>{const d=plot.querySelector('.library-diagram');return d?(d.insertAdjacentHTML('afterend',L.blochHTML()),d):(plot.insertAdjacentHTML('beforeend',L.blochHTML()),null);};
const settings=()=>({hf:hyperfine(),axy:num('axy'),az:num('az'),J:num('J'),D:num('D'),B:el('B')?num('B'):num('maxB')/2,
 k:(num('rate')||1e6)/1e6,T:mod==='mary'?2:(el('duration')?num('duration'):2),state:state()});
const extras={field_max_mT:()=>el('maxB')?num('maxB'):5*Math.max(1,num('B')||1),relaxation_rate_s:()=>num('relax')||1e6};
let wait=0;const draw=()=>{clearTimeout(wait);
 try{const q=settings(),film=L.toolBloch('radicalpy',mod,{num:id=>extras[id]?extras[id]():num(id),q,
   models:['none','random_fields','singlet_triplet_dephasing']});
  L.blochStop();document.getElementById('blochLive')?.remove();
  if(film){const d=place(),live=document.getElementById('blochLive');L.blochStart(live,film,d);}}
 catch(e){console.error(e);L.blochStop();}};
document.getElementById('controls').addEventListener('change',()=>{clearTimeout(wait);wait=setTimeout(draw,120);});
document.getElementById('run').addEventListener('click',()=>{clearTimeout(wait);wait=setTimeout(draw,120);});
setTimeout(draw,200);})();
