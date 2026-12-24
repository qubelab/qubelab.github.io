/* Animated Bloch spheres on the five RadicalPy pages. The plots come from the RadicalPy server; the spheres repeat the
   model in the browser (bloch-tools.js), so they follow the controls at once and also work when the server is asleep. */
(()=>{'use strict';const L=window.QSeq,mod=document.body.dataset.radicalpy,at=(...ids)=>ids.map(i=>document.getElementById(i)).find(Boolean),plot=document.getElementById('plot');if(!L?.toolBloch||!mod||!plot)return;
const num=(...ids)=>{const e=at(...ids);return e?Number(e.value):NaN;},panel=plot.closest('.panel');panel.insertAdjacentHTML('beforeend',L.blochHTML());const box=document.getElementById('blochLive');
const settings=()=>({hf:num('hyperfine_mT','hf'),J:num('exchange_mT','exchange'),D:num('dipolar_mT','dipolar'),B:num('field_mT','field'),k:num('recombination_rate_s','rate')/1e6,T:mod==='mary'?2:num('duration_us','duration'),state:at('initial_state').value});
let wait=0;const draw=()=>{clearTimeout(wait);try{const film=L.toolBloch('radicalpy',mod,{num,q:settings(),models:[...document.querySelectorAll('input[name=model]:checked')].map(e=>e.value)});box.hidden=!film;if(film)L.blochStart(box,film,null);else L.blochStop();}catch(e){console.error(e);L.blochStop();box.hidden=true;}};
document.querySelectorAll('.layout input,.layout select').forEach(e=>{if(e.id!=='api'&&!box.contains(e))e.addEventListener('change',()=>{clearTimeout(wait);wait=setTimeout(draw,60);});});
document.getElementById('run').addEventListener('click',draw);draw();L.showAbout('radicalpy_'+mod);})();
