/* Checks for the Magnetoreception & Magnetic Field Effects Academy: every option, notes, references, pages
   and known results from exact formulas, tables or the literature. Run: node self-test.js [part of a module id] */
require('../spin-academy/academy-test.js')(__dirname,['earth','radical','crypto','magnetite','induction','effects','behaviour'],'mag',({run,metric,near:abs,ok,T})=>{
 /* tolerance is relative, or absolute when the expected value is 0 */
 const near=(n,v,x,t)=>abs(n,v,x,x?Math.abs(x)*t:t),M=(id,o,...k)=>{const r=run(id,o);return k.map(x=>metric(r,x));},rad=Math.PI/180,kB=1.380649e-23,m0=4e-7*Math.PI,muB=9.2740100783e-24,G=QSeq.mg;
 /* earth */
 T('magnetic-levitation',()=>{const [h]=M('magnetic-levitation',{d:5.8},'Floating height');ok('A light body floats at the upper, stable point',h>8/Math.sqrt(7));const u=h/8;near('There the force carries the weight',3*256*u/.08/(1+u*u)**4,4e-7*Math.PI*5.8*9.80665/9.05e-6,1e-3);});
 T('stoner-wohlfarth',()=>{const [r]=M('stoner-wohlfarth',{K:.19},'Remaining magnetization');near('Without a field the magnetization lies along the axis',r,Math.cos(Math.PI/6),.001);});
 T('dipole-field',()=>{const [F,I,e]=M('dipole-field',{l:45},'Total field','Inclination','Field at the equator');near('tan I = 2 tan λ',Math.tan(I*rad),2,1e-6);near('F/B₀ = √(1 + 3 sin²λ)',F/e,Math.sqrt(2.5),1e-9);});
 T('field-elements',()=>{/* IGRF-14 on the same sphere, degree 13, evaluated with ppigrf: Frankfurt about 48.6 µT, 65.4° */const [F,I]=M('field-elements',{q:'Frankfurt'},'Total field','Inclination I');near('Frankfurt F',F,48.6,.012);near('Frankfurt I',I,65.5,.012);});
 T('world-map',()=>{const [w,m]=M('world-map',{},'Weakest field','Dipole moment');near('South Atlantic minimum',w,22.1,.02);near('Dipole moment 2025, 7.7',m,7.69,.01);});
 T('inclination-compass',()=>{const f=v=>M('inclination-compass',{v},'polarity compass','inclination compass');const a=f('Vertical part reversed'),b=f('Both reversed');ok('Wiltschko test: vertical part turns only the inclination compass',a[0]==='0°'&&a[1]==='180°');ok('Both parts turn only the polarity compass',b[0]==='180°'&&b[1]==='0°');});
 T('compass-needle',()=>{const [t]=M('compass-needle',{},'Period of small');near('Period 2π√(J/mB)',t,2*Math.PI*Math.sqrt(20e-9/(5e-3*20e-6)),1e-6);});
 T('dynamo-reversals',()=>ok('The dynamo reverses',M('dynamo-reversals',{},'Reversals')[0]>10));
 T('paleomagnetism',()=>{const [l]=M('paleomagnetism',{k:1000,n:300},'Latitude from the mean');near('Latitude found',l,25,.03);});
 /* radical pairs */
 const s=G.pair([1]),hf=[[0,G.HF.N5]],k=1;
 T('compass-dynamics',()=>{const B=[.02,0,.045],a=G.yieldEq(G.ham(s,B,hf),s.rS,s.PS,k),b=G.sepYield(G.radical([1],[G.HF.N5],B),G.radical([],[],B),k,'Singlet');near('Full pair = separated radicals',b,a,1e-9);const [y1,y2]=M('compass-dynamics',{p:0,q:180},'direction 1','direction 2');near('Inversion of the field changes nothing',y1,y2,1e-9);});
 T('compass-relaxation',()=>{const [y]=M('compass-relaxation',{x:1e-4},'Yield, mean');near('Fast relaxation: a quarter of the pairs is singlet',y,.25,.02);});
 T('radical-distance',()=>{near('Dipolar coupling at 2 nm, −(3/2)(µ₀/4π)gµB/r³ (mT)',M('radical-distance',{r:2},'Dipolar coupling')[0],-1.5e-7*2.0023*muB/8e-27*1e3,1e-3);});
 T('compass-lifetime',()=>{const H=G.ham(s,[0,.01,.05],hf);near('Equal rates: doubling method = eigenvalue method',G.singletYield(s,H,s.rS,2,2),G.yieldEq(H,s.rS,s.PS,2),1e-4);const S=G.singletYield(s,H,s.rS,3,.5);ok('Yield between 0 and 1',S>0&&S<1);});
 /* cryptochrome */
 T('tunnelling-distance',()=>near('Rule at 1 nm, −ΔG = λ: 13 − 0.6·6.4',M('tunnelling-distance',{r:1,g:-.7,l:.7},'Rate')[0],9.16,1e-6));
 T('photocycle',()=>{const k=1/60,p=M('photocycle',{q:1,l:0,y:100,t:10,g:0},'Active molecules, direction 1')[0];near('k/(k + 1/τ) without side path',p/100,k/(k+.1),1e-6);});
 T('receptor-noise',()=>{/* mean error of many simulated readings against the theoretical limit */let q=0,n=200,e;for(let i=1;i<=n;i++){const [a,b]=M('receptor-noise',{s:i},'Best possible','this simulated');e=a;q+=(b-40)**2;}near('Scatter of 200 readings (°)',Math.sqrt(q/n),e,.12);});
 T('flavin-absorption',()=>{const [e,c]=M('flavin-absorption',{l:446,w:1},'Mean absorption','Cross section');near('σ = ln10 ε/N_A',c,Math.LN10*1e3*e*1e-4/6.02214076e23*1e20,1e-3);});
 /* magnetite */
 T('stoner-wohlfarth',()=>{const [a,b]=M('stoner-wohlfarth',{a:45},'Switching field at','Largest switching');near('45° needs half of the field',a/b,.5,1e-6);near('2K/M (mT)',b,62.5,1e-6);});
 T('superparamagnetism',()=>near('Blocking temperature KV/(kB ln(t/τ₀))',M('superparamagnetism',{},'Blocking')[0],15e3*Math.PI/6*15e-9**3/(kB*Math.log(1e11)),1e-6));
 T('magnetosome-chain',()=>{const u=20*4.8e5*50e-9**3*5e-5/(kB*300);near('Langevin function of the chain',M('magnetosome-chain',{},'Mean alignment')[0],1/Math.tanh(u)-1/u,1e-6);});
 T('magnetotaxis',()=>{const [a,b]=M('magnetotaxis',{t:40},'simulation','Theory');near('Simulated speed',a,b,.03);});
 T('domain-size',()=>{const [a,b]=M('domain-size',{},'Smallest stable','Largest edge');ok('Limits near 20 and 75 nm',a>12&&a<30&&b>65&&b<90);});
 /* induction and forces */
 T('shark-induction',()=>near('v B_H at 1 m/s, 25 µT (nV/cm)',M('shark-induction',{},'Vertical electric')[0],250,1e-6));
 T('magnetic-levitation',()=>near('Water: µ₀ρg/χ (T²/m)',M('magnetic-levitation',{},'Needed product')[0],m0*1000*9.80665/9.05e-6,1e-6));
 T('blood-flow',()=>near('B d v (mV)',M('blood-flow',{},'Largest voltage')[0],75,1e-6));
 T('induced-currents',()=>near('π f r B (mV/m)',M('induced-currents',{},'Electric field at')[0],Math.PI*50*.2*1e-5*1e3,1e-6));
 T('heart-field',()=>near('µ₀Q/4π · 2/(3√3 d²) (pT)',M('heart-field',{},'Largest field')[0],1e-7*2e-6*2/(3*Math.sqrt(3))/.0036*1e12,1e-6));
 /* field effects */
 T('oxygen-gradient',()=>near('Curie law, 1.0 cm³K/mol for S = 1',M('oxygen-gradient',{},'Molar susceptibility')[0],1.0005e6/310,2e-3));
 T('equilibrium-shift',()=>{{const r=run('equilibrium-shift',{n:6,B:831.8,T:.5});ok('no endless number at the extreme',/10\^/.test(r.metrics.find(m=>/equilibrium constant/.test(m[0]))[1])&&r.plots.every(q=>q.series.every(s=>s.y.every(Number.isFinite))));}const y=muB*10/(kB*298);near('Four parallel spins, −RT ln Z(B)/Z(0)',M('equilibrium-shift',{x:0},'Part of the unpaired')[0],-8.314462618*298*Math.log([-2,-1,0,1,2].reduce((s,m)=>s+Math.exp(2*m*y),0)/5),1e-4);});
 T('ion-cyclotron-claim',()=>near('Calcium at 50 µT (Hz)',M('ion-cyclotron-claim',{},'Resonance frequency')[0],2*1.602176634e-19*5e-5/(2*Math.PI*40.078*1.66053907e-27),1e-6));
 T('micelle-cage',()=>{const r=run('micelle-cage',{m:0,l:0,B:0});near('Without mixing T± and T₀ only escape',metric(r,'Escaped radicals without'),100,1e-3);});
 T('lipid-peroxidation',()=>{const o={A:0,h:1},[y]=M('lipid-peroxidation',o,'Peroxide after this time, no');near('k_p[LH]√(R_i/2k_t) t (mM)',y,62*.5*Math.sqrt(1e-9/1e5)*3600*1e3,.015);});
 T('semiclassical-spins',()=>{const [a,b]=M('semiclassical-spins',{t:.05,w:3000},'Yield, exact','Yield, semiclassical');near('Same yield for short lifetimes',b,a,.02);});
 T('reaction-centre',()=>{near('The peak lies at 2|J|',M('reaction-centre',{J:5},'Field of the largest')[0],10,.6);near('Width of an anomaly above a pole = depth',M('magnetic-anomaly',{I:90},'Width at half')[0],100,1);{const a=M('magnetic-anomaly',{I:60,r:1,M:.001,d:9900},'Width at half')[0],b=M('magnetic-anomaly',{I:60,r:50,M:2,d:9900},'Width at half')[0];near('Width does not depend on the strength, also for a tiny body',a/b,1,1e-3);const [x]=M('switch-amplifier',{d:1},'State in the field'),[y]=M('switch-amplifier',{d:100},'State in the field');near('Switch: same end state with a fast loss',y/x,1,1e-3);}const [a]=M('reaction-centre',{a:0,b:0,g:0},'Triplet yield at zero');near('No couplings, no triplet',a,0,1e-6);});
 /* behaviour */
 T('sample-size',()=>near('False alarms without orientation (%)',M('sample-size',{k:0,w:5000},'Chance to detect')[0],5,.2));
 T('field-control',()=>{const o=run('field-control',{t:0,f:0,I:0,i:0,F:10,n:1,R:1}),c=metric(o,'Currents');near('Helmholtz pair: 0.8^1.5 µ₀ n/R',10/Math.abs(parseFloat(String(c))),.8**1.5*m0*1e6,2e-3);});
 T('clock-shift',()=>{near('Sun at noon in the south',M('clock-shift',{t:12},'Direction of the sun')[0],180,1e-6);near('Height at noon, 90 − 50 + 23.4',M('clock-shift',{t:12},'Height')[0],63.44,2e-3);});
 T('radio-screening',()=>near('Skin depth of aluminium at 500 kHz (mm)',M('radio-screening',{},'Skin depth')[0],1e3/Math.sqrt(Math.PI*5e5*m0*3.5e7),1e-6));
 T('rayleigh-test',()=>{const c=G.circ([10,350]);near('Mean of 10° and 350°',Math.cos(c.m*rad),1,1e-9);const e=G.circ(Array.from({length:20},(_,i)=>18*i));near('Even spread: r = 0',e.r,0,1e-9);});
 T('choice-test',()=>ok('26 of 40 for p < 0.05',M('choice-test',{},'needed by one')[0]==='26 of 40'));
 T('replication',()=>{const [a]=M('replication',{h:1,w:20000},'False alarms');near('One analysis: 5 %',a,5,.08);});
 T('stoner-wohlfarth',()=>near('Field across the axis: no remanence',metric(run('stoner-wohlfarth',{a:90}),'Field where the measured value is zero'),0,.02));
});
