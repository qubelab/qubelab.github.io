/* The five RadicalPy pages, computed in the browser: energy levels, time evolution, MARY curves,
   the anisotropic response of a compass, and relaxation. One proton, two electrons, exact 8 × 8 states. */
(()=>{'use strict';const {plot,map,lin,fmt,heig}=QSeq,Q=QSeq.Q,{scale,add,mul,adj,eye,z,tr,ops}=Q,eig=heig;
const GAM=28.025,/* MHz per mT for g = 2.0023 */TAU=2*Math.PI,O=ops(3),SA=O[0],SB=O[1],I=O[2],D8=8;
const dot=(a,b)=>add(add(mul(a[0],b[0]),mul(a[1],b[1])),mul(a[2],b[2]));
const STATE='Singlet|Triplet (all three)|Triplet T₊|Triplet T₀|Triplet T₋';
/* projectors onto the electronic spin states, with the nucleus free */
const proj=(()=>{const SS=dot(SA,SB),id=eye(8),PS=add(scale(id,.25),scale(SS,-1)),PT=add(scale(id,.75),SS),
 za=SA[2],zb=SB[2],zz=mul(za,zb),Pp=add(add(scale(id,.25),scale(add(za,zb),.5)),zz),Pm=add(add(scale(id,.25),scale(add(za,zb),-.5)),zz),
 P0=add(PT,scale(add(Pp,Pm),-1));return {'Singlet':PS,'Triplet (all three)':PT,'Triplet T₊':Pp,'Triplet T₀':P0,'Triplet T₋':Pm};})();
/* H in MHz: Zeeman of both electrons along the field direction, one axial hyperfine tensor on radical A,
   isotropic exchange and an axial dipolar term along z */
const build=(p,theta=0,phi=0)=>{const w=GAM*p.B,st=Math.sin(theta),ct=Math.cos(theta),
 n=[st*Math.cos(phi),st*Math.sin(phi),ct],
 zee=scale(add(add(scale(SA[0],n[0]),scale(SA[1],n[1])),scale(SA[2],n[2])),w),
 zeeB=scale(add(add(scale(SB[0],n[0]),scale(SB[1],n[1])),scale(SB[2],n[2])),w),
 A=[p.axy??p.a,p.axy??p.a,p.az??p.a].map(v=>GAM*v),
 hf=add(add(scale(mul(SA[0],I[0]),A[0]),scale(mul(SA[1],I[1]),A[1])),scale(mul(SA[2],I[2]),A[2])),
 J=GAM*p.J,dd=GAM*p.D*2/3/* D is the splitting of T₀ from T₊ and T₋ */,SS=dot(SA,SB),
 ex=scale(add(scale(SS,2),scale(eye(8),.5)),-J),
 dip=scale(add(scale(mul(SA[2],SB[2]),3),scale(SS,-1)),dd);
 return add(add(add(add(zee,zeeB),hf),ex),dip);};
const rho0=name=>{const P=proj[name];return scale(P,1/tr(P));};
/* exact yield of a Haberkorn pair with one common rate: Σ Re[P_mn ρ_nm] k²/(k² + ω²) */
const yieldOf=(H,start,obs,k)=>{const ev=eig(H),V=ev.v,W=adj(V),r=mul(mul(W,rho0(start)),V),P=mul(mul(W,proj[obs]),V);let s=0;
 for(let i=0;i<D8;i++)for(let j=0;j<D8;j++){const a=2*(i*D8+j),b=2*(j*D8+i),w=TAU*(ev.e[i]-ev.e[j]),f=k*k/(k*k+w*w);
  s+=f*(P[a]*r[b]-P[a+1]*r[b+1]);}
 return s;};
const trace=(H,start,obs,k,x,survive)=>{const ev=eig(H),V=ev.v,W=adj(V),r=mul(mul(W,rho0(start)),V),P=mul(mul(W,proj[obs]),V),terms=[];
 for(let i=0;i<D8;i++)for(let j=0;j<D8;j++){const a=2*(i*D8+j),b=2*(j*D8+i),re=P[a]*r[b]-P[a+1]*r[b+1],im=P[a]*r[b+1]+P[a+1]*r[b];
  if(Math.abs(re)>1e-12||Math.abs(im)>1e-12)terms.push([TAU*(ev.e[i]-ev.e[j]),re,im]);}
 return x.map(t=>{let s=0;for(const [w,re,im] of terms)s+=re*Math.cos(w*t)+im*Math.sin(w*t);return survive?s*Math.exp(-k*t):s;});};
/* rates as the pages offered them, in s⁻¹; the first is the default of the original page */
const RATEOF={'1 × 10⁶':1,'1 × 10⁵':.1,'1 × 10⁷':10,'1 × 10⁸':100},RATES=Object.keys(RATEOF).join('|'),rateOf=s=>RATEOF[s];

/* ---- 1. Energy levels ------------------------------------------------------------------------- */
const E1=QSeq.family('energy-levels',{title:'Radical Pair Energy Levels',tag:'SPIN CHEMISTRY',blurb:'The eight levels of two electrons and one proton, and how the field pulls them apart.',
 model:'Exact diagonalization of H/h = γ B·(S_A + S_B) + S_A·A·I − J(2 S_A·S_B + ½) + ⅔D(3 S_Az S_Bz − S_A·S_B), with γ = 28.025 MHz/mT, couplings given in mT and one spin-½ nucleus on radical A.'});
E1('radicalpy_levels','Radical Pair Energy Levels','light:=excitation+B₀:/swept+levels:!E(B₀)','Sweep the field and watch the eight levels of a one-proton radical pair separate into the Zeeman pattern.',
 'a:Hyperfine coupling (mT):1.5:0:5; J:Exchange (mT):0:-5:5; D:Dipolar (mT):0:-5:5; maxB:Maximum field (mT):5:0.1:50; field:Marked field (mT):1:0:50',
 p=>{if(p.field>p.maxB)throw Error('The marked field must lie inside the sweep.');
  const x=lin(0,p.maxB,121),evs=x.map(B=>eig(build({...p,B}))),
   levels=Array.from({length:D8},(_,k)=>['E'+(k+1),x,evs.map(e=>e.e[k])]),
   singlet=Array.from({length:D8},(_,k)=>['E'+(k+1),x,evs.map(e=>{const W=adj(e.v),m=mul(mul(W,proj.Singlet),e.v);return m[2*(k*D8+k)];})]),
   at=eig(build({...p,B:p.field})),spread=Math.max(...evs[0].e)-Math.min(...evs[0].e);
  return {metrics:[['Levels',D8],['Zero-field spread (MHz)',spread],['Hyperfine coupling (MHz)',GAM*p.a],['Zeeman splitting at the mark (MHz)',GAM*p.field],
    ['Lowest level at the mark (MHz)',Math.min(...at.e)],['Highest level at the mark (MHz)',Math.max(...at.e)]],
   note:'At zero field the eight levels lie within one hyperfine coupling of each other; once the Zeeman splitting passes that coupling, T₊ and T₋ leave the singlet behind and can no longer mix with it.',
   plots:[plot('Eigenenergies of the radical pair','Field (mT)','Energy / h (MHz)',levels,{marker:p.field}),
    plot('Singlet character of each level','Field (mT)','Singlet weight',singlet,{ymin:0,ymax:1,marker:p.field})]};});

/* ---- 2. Time evolution -------------------------------------------------------------------------- */
const E2=QSeq.family('time-evolution',{title:'Radical Pair Time Evolution',tag:'SPIN CHEMISTRY',blurb:'Singlet and triplet populations beating against each other while the pair reacts away.',
 model:'Exact propagation of the same Hamiltonian from the chosen precursor. Populations are conditional on the pair still existing; the surviving view multiplies them by the exponential survival exp(−kt).'});
E2('radicalpy_time','Radical Pair Time Evolution','light:pair_formed |t| populations:!P(t)','Watch singlet turn into triplet and back, at the rate the hyperfine coupling sets.',
 'a:Hyperfine coupling (mT):1.5:0:5; B:Magnetic field (mT):0:0:50; J:Exchange (mT):0:-5:5; D:Dipolar (mT):0:-5:5; rate:Recombination rate (s⁻¹)='+RATES+'; initial:Initial state='+STATE+'; mode:Populations=Conditional on survival|Multiplied by survival; duration:Time window (µs):0.3:0.1:5',
 p=>{const k=rateOf(p.rate),H=build(p),/* about 20 points for each turn, also in a long window */n=Math.min(8001,Math.max(601,Math.ceil(20*p.duration*GAM*(p.a+p.B+Math.abs(p.J)+Math.abs(p.D)))+1)),x=lin(0,p.duration,n),surv=p.mode!=='Conditional on survival',
  names=Object.keys(proj),ys=names.map(nm=>[nm,x,trace(H,p.initial,nm,k,x,surv)]),
  S=ys[0][2],low=Math.min(...S);
  /* equal minima repeat, so take the bottom of the first dip that reaches the lowest value */
  let first=S.findIndex(v=>v<=low+.005);while(first+1<S.length&&S[first+1]<S[first])first++;
  /* a parabola through three points gives the time between two steps of the grid */
  const bend=first&&first<S.length-1?S[first-1]-2*S[first]+S[first+1]:0,tMin=x[first]+(bend>0?(x[1]-x[0])*(S[first-1]-S[first+1])/(2*bend):0);
  return {metrics:[['Recombination rate (µs⁻¹)',k],['Lifetime (µs)',1/k],['Singlet at t = 0',S[0]],['Lowest singlet population',Math.min(...S)],
    ['Time of that minimum (µs)',tMin],['Hyperfine coupling (MHz)',GAM*p.a]],
   note:'The pair oscillates between singlet and triplet at the frequency of the coupling that mixes them, and the reaction removes pairs all the while, so the oscillation is read out against a falling survival.',
   plots:[plot('Populations of the four electronic states','Time (µs)',surv?'Population of all pairs':'Population of the surviving pairs',ys,{ymin:0,ymax:1})]};});

/* ---- 3. MARY curve ---------------------------------------------------------------------------- */
const E3=QSeq.family('mary',{title:'Magnetically Affected Reaction Yield',tag:'SPIN CHEMISTRY',blurb:'The curve a laboratory measures: product yield against the strength of an applied field.',
 model:'Exact Haberkorn yield Φ = Σ Re[P_mn ρ_nm] k²/(k² + ω_mn²) at each field, with one common recombination rate and no relaxation.'});
E3('radicalpy_mary','Magnetically Affected Reaction Yield','light:=excitation+B₀:/swept+yield:!Φ(B₀)','Sweep the field and plot the change of product yield, the measurement that started spin chemistry.',
 'a:Hyperfine coupling (mT):1.5:0:5; J:Exchange (mT):0:-5:5; D:Dipolar (mT):0:-5:5; rate:Recombination rate (s⁻¹)='+RATES+'; initial:Initial state='+STATE+'; observable:Product measured='+STATE+'; maxB:Maximum field (mT):5:0.5:50',
 p=>{const k=rateOf(p.rate),x=lin(0,p.maxB,61),y=x.map(B=>yieldOf(build({...p,B}),p.initial,p.observable,k)),
  zero=y[0],sat=y.at(-1),change=y.map(v=>100*(v-zero)),
  /* the low-field effect: a first swing against the high-field change, or a swing beyond it */
  sg=Math.sign(sat-zero)||1,dev=y.map(v=>sg*(v-zero)),lo=dev.indexOf(Math.min(...dev)),hi=dev.indexOf(Math.max(...dev)),
  e=dev[lo]<-1e-6?lo:hi<y.length-1&&dev[hi]>1.02*dev.at(-1)?hi:0,yB=B=>yieldOf(build({...p,B}),p.initial,p.observable,k),top=(f,a,b)=>{for(let i=0;i<50;i++){const c=a+.382*(b-a),d=a+.618*(b-a);if(f(c)>f(d))b=d;else a=c;}return (a+b)/2;},
  se=e?Math.sign(y[e]-zero):1,Be=e?top(B=>se*yB(B),x[e-1],x[Math.min(x.length-1,e+1)]):0,ye=e?yB(Be):zero,lfe=ye-zero,
  half=(()=>{const target=(ye+sat)/2;if(Math.abs(ye-sat)<1e-9)return NaN;
   for(let i=Math.max(1,e);i<x.length;i++)if(x[i]>Be&&(y[i]-target)*((x[i-1]<=Be?ye:y[i-1])-target)<=0){let a=Math.max(Be,x[i-1]),b=x[i];const up=y[i]>target;for(let q=0;q<25;q++){const m=(a+b)/2;if((yB(m)>target)===up)b=m;else a=m;}return (a+b)/2;}return NaN;})();
  return {metrics:[['Yield at zero field',zero],['Yield at the highest field',sat],['Field effect (percentage points)',100*(sat-zero)],
    ['Half-saturation field (mT)',Number.isFinite(half)?half:'the curve does not reach half'],['Low-field effect (percentage points)',100*lfe],['Hyperfine coupling (mT)',p.a]],
   note:'The width of the curve is set mainly by the hyperfine coupling: the field has to beat the field the nucleus already applies before it can stop the mixing. Only a very fast reaction, faster than the mixing itself, makes the curve wider.',
   plots:[plot('Magnetically affected reaction yield','Magnetic field B (mT)','Yield change (percentage points)',[['MARY',x,change]]),
    plot('Absolute product yield','Magnetic field B (mT)','Yield',[[p.observable,x,y]],{ymin:0,ymax:1})]};});

/* ---- 4. Anisotropy ----------------------------------------------------------------------------- */
const E4=QSeq.family('anisotropy',{title:'Anisotropic Response of a Radical Pair',tag:'SPIN CHEMISTRY',blurb:'Turn the field around the molecule and the yield changes: the principle of a chemical compass.',
 model:'The hyperfine tensor of the nucleus is axial, A∥ and A⊥ about the molecular z axis, and the field direction is swept over a hemisphere. Each direction is an exact Haberkorn yield; the anisotropy is the spread over all directions.'});
E4('radicalpy_anisotropy','Anisotropic Response of a Radical Pair','light:=excitation+B₀:/every_direction+yield:!Φ(θ,φ)','Rotate the field around the molecule and read the yield in every direction, as a bird would.',
 'az:A∥ (mT):2:0:5; axy:A⊥ (mT):0.5:0:5; B:Magnetic field (mT):0.05:0:50; J:Exchange (mT):0:-5:5; D:Dipolar (mT):0:-5:5; rate:Recombination rate (s⁻¹)='+RATES+'; initial:Initial state='+STATE+'; observable:Product measured='+STATE+'; nth#:Directions in θ:13:5:21; nph#:Directions in φ:18:4:42',
 p=>{const k=rateOf(p.rate),th=lin(0,180,p.nth),ph=lin(0,360,p.nph),
  grid=th.flatMap(t=>ph.map(f=>yieldOf(build(p,t*Math.PI/180,f*Math.PI/180),p.initial,p.observable,k))),
  /* the map is read row by row: one row per θ */
  data=[],lo=Math.min(...grid),hi=Math.max(...grid);
  for(let i=0;i<th.length;i++)for(let j=0;j<ph.length;j++)data.push(grid[i*ph.length+j]);
  const along=yieldOf(build(p,0,0),p.initial,p.observable,k),across=yieldOf(build(p,Math.PI/2,0),p.initial,p.observable,k),
   profile=th.map((t,i)=>grid.slice(i*ph.length,(i+1)*ph.length).reduce((s,v)=>s+v,0)/ph.length);
  return {metrics:[['Yield with the field along z',along],['Yield with the field across z',across],['Anisotropy (percentage points)',100*(hi-lo)],
    ['Largest yield',hi],['Smallest yield',lo],['Directions sampled',p.nth*p.nph]],
   note:'A molecule can only sense direction if its hyperfine coupling is anisotropic; the spread between the best and worst directions is the whole signal a chemical compass has to work with.',
   plots:[plot('Yield against the angle from the molecular axis','θ (°)','Yield averaged over φ',[['Mean over φ',th,profile]])],
   maps:[map('Yield over the sphere of directions','φ (°)','θ (°)',ph,th,data)]};});

/* ---- 5. Relaxation ------------------------------------------------------------------------------ */
const E5=QSeq.family('relaxation-models',{title:'Relaxation in a Radical Pair',tag:'SPIN CHEMISTRY',blurb:'What random motion does to the spin states, compared model by model on the same pair.',
 model:'The density matrix is propagated in small steps under the exact Hamiltonian, with a relaxation term added for each model: random local fields on both electrons, singlet–triplet dephasing, or no relaxation at all. Rates are phenomenological.'});
E5('radicalpy_relaxation','Relaxation in a Radical Pair','light:pair_formed |t| populations:!P(t)','Add random fields or singlet–triplet dephasing and watch how differently each one erases the oscillation.',
 'a:Hyperfine coupling (mT):1.5:0:5; B:Magnetic field (mT):1:0:50; J:Exchange (mT):0:-5:5; D:Dipolar (mT):0:-5:5; rate:Recombination rate (s⁻¹)='+RATES+'; relax:Relaxation rate (s⁻¹)='+RATES+'; initial:Initial state='+STATE+'; observable:Population shown='+STATE+'; duration:Time window (µs):2:0.1:5',
 p=>{const k=rateOf(p.rate),g=rateOf(p.relax),H=build(p),ev=eig(H),nt=401,x=lin(0,p.duration,nt),dt=p.duration/(nt-1),
  U=Q.propagator(ev,dt),Ud=adj(U),PS=proj.Singlet,PT=proj['Triplet (all three)'],P=proj[p.observable],
  /* random fields: each electron forgets its direction at the relaxation rate (T₁ = T₂ = 1/rate); exact over one step */
  fields=[...SA,...SB],
  lost=(q,S,f)=>add(scale(q,1-.75*f),scale(add(add(mul(mul(S[0],q),S[0]),mul(mul(S[1],q),S[1])),mul(mul(S[2],q),S[2])),f)),
  fg=1-Math.exp(-g*dt),stepNone=r=>mul(mul(U,r),Ud),
  stepFields=r=>lost(lost(mul(mul(U,r),Ud),SA,fg),SB,fg),
  stepST=r=>{let q=mul(mul(U,r),Ud);const c=add(mul(mul(PS,q),PT),mul(mul(PT,q),PS));return add(q,scale(c,-fg));},
  runModel=step=>{let r=scale(proj[p.initial],1/tr(proj[p.initial])),out=[];for(let i=0;i<nt;i++){out.push(tr(mul(P,r)));r=step(r);}return out;},
  none=runModel(stepNone),rf=runModel(stepFields),st=runModel(stepST),
  /* yields to the very end: solve k·X − L(X) = k·ρ₀, so neither the window nor the step matters */
  final=D=>{const A=Array.from({length:128},()=>new Float64Array(128)),r0=rho0(p.initial);
   for(let c=0;c<128;c++){const E=z(8);E[c]=1;const HE=mul(H,E),EH=mul(E,H),d=D(E);
    for(let q=0;q<64;q++){const re=HE[2*q]-EH[2*q],im=HE[2*q+1]-EH[2*q+1];/* −i·2π[H,E] */A[2*q][c]=-TAU*im-d[2*q];A[2*q+1][c]=TAU*re-d[2*q+1];}
    A[c][c]+=k;}
   const X=QSeq.solve(A,Array.from(r0,v=>v*k));return tr(mul(P,Float64Array.from(X)));},
  dFields=q=>{let d=scale(q,-1.5*g);for(const L of fields)d=add(d,scale(mul(mul(L,q),L),g));return d;},
  dST=q=>scale(add(mul(mul(PS,q),PT),mul(mul(PT,q),PS)),-g);
  return {metrics:[['Relaxation rate (µs⁻¹)',g],['Recombination rate (µs⁻¹)',k],['Yield without relaxation',yieldOf(H,p.initial,p.observable,k)],
    ['Yield with random fields',final(dFields)],['Yield with singlet–triplet dephasing',final(dST)],['Population left at the end, random fields',rf.at(-1)]],
   note:'Relaxation and recombination compete: whichever is faster decides how much of the spin motion survives to be read out, and random fields and pure dephasing leave quite different traces behind. The yields count every pair until the last one has reacted, whatever the time window.',
   plots:[plot('The same pair under three relaxation models','Time (µs)','Population of the surviving pairs',
    [['No relaxation',x,none],['Random local fields',x,rf],['Singlet–triplet dephasing',x,st]],{ymin:0,ymax:1})]};});
})();
