/* Structural Biology Academy — structures from nuclear magnetic resonance. */
(()=>{'use strict';const {family,plot,map,lin,rng,fig}=QSeq,{K,lg,L10,lsq,kin}=QSeq.ph,{mean,sd,hist,step}=QSeq.sg,{chain,kabsch,dih}=QSeq.sb,PI=Math.PI;
const E=family('struct-nmr',{title:'Structures from NMR',tag:'NMR STRUCTURES',blurb:'Distances from the nuclear Overhauser effect, shifts and secondary structure, couplings and angles, alignment, backbone motion, restrained calculations and bundles.',model:'Relaxation rates come from the model-free spectral density with dipolar and chemical shift anisotropy terms for an amide group. Couplings use the published Karplus parameters, and distances use the inverse sixth power of the separation with spin diffusion added.'});
/* relaxation of an amide nitrogen */
const mu4pi=1e-7,gH=2.675222e8,gN=-2.7116e7,hbar=1.054572e-34,rNH=1.02e-10,dsig=-160e-6,
dd=mu4pi*hbar*gH*Math.abs(gN)/Math.pow(rNH,3),
relax=(B,S2,tc,te)=>{const wH=gH*B,wN=Math.abs(gN)*B,t=1/(1/tc+1/te),
 J=w=>.4*(S2*tc/(1+w*w*tc*tc)+(1-S2)*t/(1+w*w*t*t)),
 c=wN*dsig/Math.sqrt(3),d2=dd*dd,c2=c*c,
 R1=d2/4*(J(wH-wN)+3*J(wN)+6*J(wH+wN))+c2*J(wN),
 R2=d2/8*(4*J(0)+J(wH-wN)+3*J(wN)+6*J(wH)+6*J(wH+wN))+c2/6*(4*J(0)+3*J(wN)),
 NOE=1+d2/(4*R1)*(gH/gN)*(6*J(wH+wN)-J(wH-wN));
 return {R1,R2,NOE};};
E('noe-buildup','Distances from the Overhauser effect','','Two protons close together pass magnetisation to each other, and the rate falls as the sixth power of their separation. That steep dependence is what makes the effect a ruler, and what makes it short.','r:Distance (Å):3:1.8:8;R:Reference distance (Å):2.5:1.5:4;M:Mass of the protein (kDa):15:2:200;B:Field (MHz):600:300:1200;t:Mixing time (ms):100:10:600;n#:Protons on the relay path:1:0:6;e:Noise on the peak volume (%):10:0:50;s#:Random seed:3:1:999',p=>{const r=rng(p.s),
 tc=.42e-9*p.M,wH=2*PI*p.B*1e6,
 /* cross-relaxation rate for two protons, with the spectral densities of the pair */
 sig=rr=>{const K6=.1*Math.pow(mu4pi,2)*Math.pow(gH,4)*hbar*hbar*1e60;/* with the distance in ångström */
  return K6/Math.pow(rr,6)*(6*tc/(1+4*wH*wH*tc*tc)-tc);},
 s0=sig(p.r),sref=sig(p.R),
 ts=lin(0,p.t*2,200),
 direct=ts.map(t=>-s0*t*1e-3*Math.exp(-t*1e-3/(2*tc*1e9*1e-3+.3))),
 relayed=ts.map((t,i)=>direct[i]+(p.n?p.n*Math.pow(-s0*t*1e-3,2)*.5*Math.sign(-s0):0)),
 vol=relayed[Math.round(200*p.t/(p.t*2))]*(1+p.e/100*r.normal()),
 volRef=(-sref*p.t*1e-3)*(1+p.e/100*r.normal()),
 rEst=p.R*Math.pow(Math.abs(volRef/vol),1/6),
 err=100*(rEst/p.r-1),
 rs=lin(1.8,8,120),vs=rs.map(x=>Math.abs(sig(x)/sig(p.R))),
 upper=rEst*(1+p.e/100/6*3),
 linear=2*tc*1e9<.5;
 return {metrics:[['Rotational correlation time (ns)',tc*1e9],['Cross-relaxation rate (1/s)',s0],['Distance given (Å)',p.r],['Distance from the peak volume (Å)',rEst],['Error (%)',err],['Error in the volume that gives 10 % in distance (%)',100*(1.1**6-1)],['Upper limit usually quoted (Å)',upper],['Relay protons',p.n],['Effect of spin diffusion',p.n?'the peak is too strong, so the distance looks shorter':'none'],['Largest distance that can be measured (Å)',6]],note:'Because the rate goes as the inverse sixth power, a factor of two in the measured volume is only twelve percent in distance, which is why volumes are usually turned into loose upper limits rather than exact distances. Magnetisation passed on through a third proton makes peaks too strong and distances too short.',plots:[plot('Build-up of the cross peak','Mixing time (ms)','Peak volume',[['With relay',ts,relayed],['Direct only',ts,direct,'dash'],['Your mixing time',[p.t,p.t],[Math.min(...relayed),Math.max(...relayed,0)],'dash']]),plot('How steeply the rate falls','Distance (Å)','Rate relative to '+p.R+' Å',[['Inverse sixth power',rs,vs],['Yours',[p.r,p.r],[0,Math.max(...vs)],'dash']],{ymin:0,ymax:Math.min(20,Math.max(...vs))})]};});
E('chemical-shift-index','Secondary structure from the shifts alone','','Shifts of the backbone nuclei depend on the local fold. Comparing them with the values for a random coil gives the helices and strands before any distance is measured.','n#:Residues:60:10:300;h:Helix from residue:10:1:300;H#:Helix length:18:0:100;b:Strand from residue:35:1:300;S#:Strand length:8:0:60;e:Noise on the shifts (ppm):0.2:0:1.5;w#:Smoothing window:3:1:9;s#:Random seed:5:1:999',p=>{const r=rng(p.s),idx=lin(1,p.n,p.n).map(Math.round),
 /* typical secondary shifts of Cα, in ppm */
 state=idx.map(i=>(i>=p.h&&i<p.h+p.H)?'helix':(i>=p.b&&i<p.b+p.S)?'strand':'coil'),
 dCA=state.map(s=>(s==='helix'?3.1:s==='strand'?-1.6:0)+p.e*r.normal()),
 dCB=state.map(s=>(s==='helix'?-.7:s==='strand'?1.9:0)+p.e*r.normal()),
 dCO=state.map(s=>(s==='helix'?1.9:s==='strand'?-1.1:0)+p.e*r.normal()),
 smooth=v=>v.map((_,i)=>{let s=0,c=0;for(let j=Math.max(0,i-((p.w-1)/2|0));j<=Math.min(v.length-1,i+((p.w-1)/2|0));j++){s+=v[j];c++;}return s/c;}),
 /* the consensus index of Wishart and Sykes */
 score=smooth(dCA.map((v,i)=>v-dCB[i]+dCO[i])),
 call=score.map(v=>v>1.5?'helix':v<-1.5?'strand':'coil'),
 nH=state.filter(s=>s==='helix').length,nS=state.filter(s=>s==='strand').length,
 right=call.filter((c,i)=>c===state[i]).length,
 helixFound=call.filter((c,i)=>c==='helix'&&state[i]==='helix').length,
 strandFound=call.filter((c,i)=>c==='strand'&&state[i]==='strand').length;
 return {metrics:[['Residues',p.n],['Helix residues put in',nH],['Found as helix',helixFound],['Strand residues put in',nS],['Found as strand',strandFound],['Residues called correctly (%)',100*right/p.n],['Noise on the shifts (ppm)',p.e],['Smoothing window',p.w],['Verdict',right/p.n>.9?'the secondary structure is read off cleanly':'too noisy, or the window is too wide for short elements']],note:'A helix moves the alpha carbon downfield by about three parts per million and the beta carbon upfield, and a strand does the opposite, so the difference of the two is a sharper indicator than either alone. Elements shorter than about four residues are usually lost in the smoothing.',plots:[plot('Secondary shifts along the chain','Residue','Shift from the random coil (ppm)',[['Cα',idx,dCA],['Cβ',idx,dCB],['C′',idx,dCO],['Zero',[1,p.n],[0,0],'dash']]),plot('Consensus index','Residue','Index',[['Index',idx,score],['Helix above',[1,p.n],[1.5,1.5],'dash'],['Strand below',[1,p.n],[-1.5,-1.5],'dash']])]};});
E('scalar-coupling-angles','Couplings and the backbone angle','','A coupling through three bonds depends on the angle between them in a known way, so one number restrains the backbone — though usually to more than one possible angle.','f:Backbone angle φ (°):-60:-180:180;e:Error on the coupling (Hz):0.5:0:3;m:Motion about the angle (°):0:0:60;c:Curve=HN–Hα (Karplus)|Hα–Hβ|HN–Cβ;s#:Random seed:7:1:999',p=>{const r=rng(p.s),
 par={'HN–Hα (Karplus)':[6.51,-1.76,1.6,-60],'Hα–Hβ':[9.5,-1.6,1.8,0],'HN–Cβ':[3.06,-.74,.13,60]}[p.c],
 J=f=>{const th=(f+par[3])*PI/180;return par[0]*Math.cos(th)**2+par[1]*Math.cos(th)+par[2];},
 /* motion averages the coupling over a spread of angles */
 Jav=f=>{if(!p.m)return J(f);let s=0,n=40;for(let i=0;i<n;i++){const g=f+p.m*(i/(n-1)*2-1);s+=J(g);}return s/n;},
 meas=Jav(p.f)+p.e*r.normal(),
 fs=lin(-180,180,721),js=fs.map(Jav),
 sol=fs.filter((f,i)=>Math.abs(js[i]-meas)<Math.max(.3,p.e)),
 groups=[];for(const f of sol){if(!groups.length||f-groups.at(-1).at(-1)>2)groups.push([f]);else groups.at(-1).push(f);}
 const best=groups.map(g=>mean(g)),
 width=groups.map(g=>g.at(-1)-g[0]),
 slope=Math.abs((Jav(p.f+1)-Jav(p.f-1))/2),
 angErr=Math.min(90,slope>1e-3?p.e/slope:90),
 flat=[];for(let i=1;i<fs.length-1;i++)if((js[i]-js[i-1])*(js[i+1]-js[i])<=0)flat.push(fs[i]);
 const blind=flat.filter((f,i)=>!i||f-flat[i-1]>4).map(v=>v.toFixed(0));
 return {metrics:[['Angle φ (°)',p.f],['Coupling expected (Hz)',J(p.f)],['After averaging over the motion (Hz)',Jav(p.f)],['Measured (Hz)',meas],['Angles that fit',best.length?best.map(v=>v.toFixed(0)).join(', ')+' °':'none, the coupling is off the curve'],['Number of solutions',best.length],['Steepness here (Hz per degree)',slope],['Angle uncertainty from the error (°)',angErr],['Where the curve is blind','at its turning points, φ near '+blind.join(', ')+' °']],note:'The curve is a cosine squared, so one coupling usually fits two or four angles, and a helix at about −60 degrees happens to lie where the curve is steep and the restraint is useful. Motion flattens the curve and always pushes the coupling towards the middle of its range.',plots:[plot('The curve and the measurement','φ (°)','Coupling (Hz)',[['Curve',fs,js],['Measured',[-180,180],[meas,meas],'dash'],['True angle',[p.f,p.f],[0,Math.max(...js)],'dash']],{ymin:0})]};});
E('residual-dipolar-couplings','Orientations from a little alignment','','Dissolve the molecule in something that aligns it slightly and the dipolar couplings no longer average to zero. Each one then says how a bond points relative to the whole molecule.','D:Alignment, Da (Hz):10:1:40;R:Rhombicity:0.3:0:0.67;n#:Bonds measured:80:5:400;e:Error (Hz):1:0:5;m:Angle error in the model (°):0:0:40;o:One domain wrongly placed (°):0:0:90;s#:Random seed:11:1:999',p=>{const r=rng(p.s),
 bonds=Array.from({length:p.n},(_,i)=>{const u=2*r()-1,th=Math.acos(u),ph=2*PI*r();return {th,ph,second:i>p.n/2};}),
 Dof=(th,ph)=>p.D*((3*Math.cos(th)**2-1)+1.5*p.R*Math.sin(th)**2*Math.cos(2*ph)),
 obs=bonds.map(b=>Dof(b.th,b.ph)+p.e*r.normal()),
 calc=bonds.map(b=>{const dt=p.m*PI/180*r.normal()+(b.second?p.o*PI/180:0);return Dof(b.th+dt,b.ph);}),
 Q=Math.sqrt(mean(obs.map((v,i)=>(v-calc[i])**2))/mean(obs.map(v=>v*v))),
 Q1=Math.sqrt(mean(obs.filter((_,i)=>!bonds[i].second).map((v,i)=>(v-calc.filter((_,j)=>!bonds[j].second)[i])**2))/mean(obs.filter((_,i)=>!bonds[i].second).map(v=>v*v))),
 cc=(()=>{const mo=mean(obs),mc=mean(calc);let a=0,b=0,c=0;for(let i=0;i<obs.length;i++){a+=(obs[i]-mo)*(calc[i]-mc);b+=(obs[i]-mo)**2;c+=(calc[i]-mc)**2;}return a/Math.sqrt(b*c);})(),
 range=[Math.min(...obs),Math.max(...obs)],
 hh=hist(obs,range[0],range[1],30);
 return {metrics:[['Alignment Da (Hz)',p.D],['Rhombicity',p.R],['Bonds measured',p.n],['Range of the couplings (Hz)',range[1]-range[0]],['Quality factor Q',Q],['For the first domain alone',Q1],['Correlation between measured and calculated',cc],['Second domain turned by (°)',p.o],['Verdict',Q<.3?'the model agrees with the couplings':p.o>10?'the two domains are placed wrongly relative to each other':'the model needs refining']],note:'One alignment gives the angle of each bond to the alignment frame but not its sign or its direction around the axis, so two or more different alignments are used. Because the couplings are measured relative to the whole molecule, they fix the relative orientation of domains that no short distance can reach.',plots:[plot('Measured against calculated','Calculated (Hz)','Measured (Hz)',[['Bonds',calc,obs,'dots'],['Perfect agreement',[range[0],range[1]],[range[0],range[1]],'dash']]),plot('Distribution of the couplings','Coupling (Hz)','Bonds',[['Measured',...step(hh.x,hh.y.map(v=>v*p.n*(hh.x[1]-hh.x[0])))]],{ymin:0})]};});
E('backbone-dynamics','How much each bond moves','','Three relaxation measurements per residue, turned into one number between zero and one, say how freely each amide bond swings. Loops come out low, the core comes out high.','M:Mass of the protein (kDa):15:2:100;S:Order parameter S²:0.85:0.1:1;t:Internal motion time (ps):50:1:2000;B:Field (MHz):600:300:1200;x:Chemical exchange added to R2 (1/s):0:0:30;T:Temperature (°C):25:1:50;v:Viscosity relative to water:1:0.5:3',p=>{const tc=.42e-9*p.M*p.v*(298/(p.T+273.15)),
 B=2*PI*p.B*1e6/gH,
 {R1,R2,NOE}=relax(B,p.S,tc,p.t*1e-12),
 R2x=R2+p.x,
 ratio=R2x/R1,
 /* the correlation time that the ratio implies, if nothing else is going on */
 tcEst=(()=>{let lo=.2e-9,hi=60e-9;for(let i=0;i<60;i++){const m=Math.sqrt(lo*hi),rr=relax(B,1,m,1e-12);if(rr.R2/rr.R1<ratio)lo=m;else hi=m;}return Math.sqrt(lo*hi);})(),
 Ss=lin(.1,1,60),rs=Ss.map(S=>relax(B,S,tc,p.t*1e-12)),
 ts=lg(1,2000,60),ns=ts.map(t=>relax(B,p.S,tc,t*1e-12).NOE),
 cone=Math.acos((Math.sqrt(8*Math.sqrt(p.S)+1)-1)/2)*180/PI;
 return {metrics:[['Correlation time of the whole molecule (ns)',tc*1e9],['R₁ (1/s)',R1],['R₂ (1/s)',R2x],['Overhauser enhancement',NOE],['R₂/R₁',ratio],['Correlation time from R₂/R₁ (ns)',tcEst<59.9e-9?tcEst*1e9:'more than 60'],['Order parameter S²',p.S],['Cone the bond sweeps (°)',cone],['Exchange added (1/s)',p.x],['Reading',p.x>2?'R₂ is inflated by exchange, so the ratio overstates the size':p.S<.6?'this bond is mobile, like a loop or a tail':'this bond is part of the rigid core']],note:'The model-free treatment of Lipari and Szabo splits motion into tumbling of the whole molecule and a faster local wobble described by one amplitude and one time. Exchange on the microsecond scale adds only to R₂, which is why it shows up as an unusually large ratio and must be separated before the ratio is read as a size.',plots:[plot('Rates against the order parameter','S²','Rate (1/s)',[['R₁',Ss,rs.map(v=>v.R1)],['R₂',Ss,rs.map(v=>v.R2)],['Yours',[p.S,p.S],[0,Math.max(...rs.map(v=>v.R2))],'dash']],{ymin:0}),plot('Enhancement against the internal motion','Internal motion time (ps), log₁₀','Overhauser enhancement',[['Enhancement',ts.map(L10),ns],['Yours',[L10(p.t),L10(p.t)],[Math.min(...ns),Math.max(...ns)],'dash']])]};});
E('restrained-calculation','Building a structure from restraints','','A structure is produced by starting from something random and letting the restraints pull it into shape. How well it works depends on how many restraints there are per residue.','n#:Residues:80:20:400;d:Distance restraints per residue:12:1:30;l:Long-range restraints per residue:2:0:10;a:Angle restraints per residue:2:0:6;v:Violations tolerated (Å):0.5:0.1:2;c#:Structures calculated:50:5:200;k#:Structures kept:20:1:100;s#:Random seed:13:1:999',p=>{const r=rng(p.s),
 total=p.n*(p.d+p.a),
 /* the accuracy that so many restraints can support, following the surveys of NMR structures */
 acc=2.6*Math.exp(-p.l/1.6)+.35,
 prec=acc*.7,
 conv=Math.min(.98,.25+.6*(1-Math.exp(-p.l/1.2))),
 kept=Math.round(p.c*conv),
 rmsdBundle=prec*(1+.3*r.normal()/Math.sqrt(p.k)),
 viol=Math.max(0,(1-conv)*4)*.5/p.v,/* a stricter limit counts more of them */
 ls=lin(0,10,60),as=ls.map(L=>2.6*Math.exp(-L/1.6)+.35),
 cs=ls.map(L=>Math.min(.98,.25+.6*(1-Math.exp(-L/1.2)))),
 ok=kept>=p.k;
 return {metrics:[['Restraints in total',total],['Restraints per residue',p.d+p.a],['Long-range restraints per residue',p.l],['Structures calculated',p.c],['Structures that converged',kept],['Accuracy expected (Å)',acc],['Precision of the bundle (Å)',rmsdBundle],['Violations above '+p.v+' Å',Math.round(viol*p.n/20)],['Enough structures kept?',ok?'yes':'no, calculate more or check the restraints'],['What limits the structure',p.l<1?'too few long-range restraints':'the local restraints']],note:'Long-range restraints, meaning those between residues far apart in the sequence, are what fix the fold; short-range ones mostly repeat what the secondary structure already says. Below about one long-range restraint per residue the fold is usually not determined at all.',plots:[plot('Accuracy against long-range restraints','Long-range restraints per residue','Deviation from the true structure (Å)',[['Accuracy',ls,as],['Yours',[p.l,p.l],[0,Math.max(...as)],'dash']],{ymin:0}),plot('How many structures converge','Long-range restraints per residue','Share that converge (%)',[['Converged',ls,cs.map(v=>100*v)],['Yours',[p.l,p.l],[0,100],'dash']],{ymin:0,ymax:100})]};});
E('structure-bundles','Precision is not accuracy','','An NMR structure is a bundle of models that all satisfy the data. How tightly they agree says how well the data pin the structure down, not how close it is to the truth.','n#:Models in the bundle:20:2:100;r:Residues:80:20:400;p:Spread of the bundle (Å):0.6:0.05:3;b:Systematic error in the restraints (Å):0.3:0:2;l:Loose residues at each end:8:0:60;s#:Random seed:17:1:999',p=>{const loose0=Math.min(p.l,Math.floor((p.r-10)/2)),/* at least ten residues stay in the core */
 base=chain(p.r,'random',p.s),
 models=Array.from({length:p.n},(_,m)=>base.map((v,i)=>{
  const loose=(i<loose0||i>=p.r-loose0)?3:1,g=rng(p.s*100+m*7+i);
  return v.map(x=>x+p.p*loose*g.normal());})),
 /* bias: every model is shifted the same way, so the bundle is tight but wrong */
 biased=models.map(M=>M.map((v,i)=>v.map((x,k)=>x+(k===0?p.b*Math.sin(i/5):0)))),
 mean0=base.map((_,i)=>[0,1,2].map(k=>mean(biased.map(M=>M[i][k])))),
 prec=mean(biased.map(M=>kabsch(M,mean0))),
 accu=kabsch(mean0,base),
 core=(()=>{const sel=base.map((_,i)=>i).filter(i=>i>=loose0&&i<p.r-loose0);
  const A=sel.map(i=>mean0[i]),B=sel.map(i=>base[i]);return kabsch(A,B);})(),
 perRes=base.map((_,i)=>mean(biased.map(M=>Math.hypot(...M[i].map((x,k)=>x-mean0[i][k])))));
 return {metrics:[['Models in the bundle',p.n],['Precision of the bundle (Å)',prec],['Accuracy against the true structure (Å)',accu],['Accuracy over the core only (Å)',core],['Systematic error put in (Å)',p.b],['Loose residues at each end',loose0],['Precision over the core (Å)',mean(perRes.slice(loose0,p.r-loose0))],['Precision over the ends (Å)',loose0?mean([...perRes.slice(0,loose0),...perRes.slice(p.r-loose0)]):0],['Lesson',accu>prec*1.5?'the bundle is tighter than it is correct':'precision and accuracy agree here']],note:'The spread of the bundle only shows how much freedom the restraints leave. A restraint that is slightly wrong in the same way in every calculation gives a tight bundle in the wrong place, so independent checks such as couplings or alignment data matter.',plots:[plot('Spread along the chain','Residue','Deviation from the mean (Å)',[['Bundle',base.map((_,i)=>i+1),perRes],['Average',[1,p.r],[prec,prec],'dash']],{ymin:0})]};});
E('paramagnetic-restraints','Long distances from an unpaired electron','','An unpaired electron broadens nearby signals and shifts those further away. Both effects reach much further than the Overhauser effect, out to about thirty-five ångström.','r:Distance to the centre (Å):20:5:60;t:Correlation time (ns):10:0.1:100;B:Field (MHz):600:300:1200;c:Centre=Nitroxide tag|Gd³⁺ tag|Mn²⁺|Lanthanide (Tm³⁺);D:Anisotropy Δχax of the lanthanide (10⁻³² m³):20:0:50;e:Noise on the rate (%):10:0:50;s#:Random seed:19:1:999',p=>{const r=rng(p.s),
 /* Solomon equation for the enhancement of transverse relaxation */
 spins={'Nitroxide tag':[.5,1],'Gd³⁺ tag':[3.5,1],'Mn²⁺':[2.5,1],/* its electron relaxes far too fast to broaden much */'Lanthanide (Tm³⁺)':[3,.05]}[p.c],
 S=spins[0],ge=2.0023,muB=9.274e-24,
 spec=(SS,rr)=>1/15*Math.pow(mu4pi,2)*Math.pow(gH*ge*muB/hbar,2)*hbar*hbar*SS*(SS+1)
   *(4*p.t*1e-9+3*p.t*1e-9/(1+Math.pow(2*PI*p.B*1e6*p.t*1e-9,2)))*1e60/Math.pow(rr,6),
 /* the scale is set once, for a nitroxide at 15 Å with a 10 ns correlation time, so heavier centres reach further */
 scale=25/(1/15*Math.pow(mu4pi,2)*Math.pow(gH*ge*muB/hbar,2)*hbar*hbar*.75*(4*1e-8+3*1e-8/(1+Math.pow(2*PI*600e6*1e-8,2)))*1e60/Math.pow(15,6)),
 G=rr=>spec(S,rr)*scale*spins[1],
 obs=G(p.r)*(1+p.e/100*r.normal()),
 rEst=Math.pow(G(1)/Math.max(1e-12,obs),1/6),
 pcs=p.D&&/Tm/.test(p.c)?p.D*1e-32*(3*1-1)/(12*PI*Math.pow(p.r*1e-10,3))*1e6:0,
 rs=lin(5,60,120),gs=rs.map(G),
 reach=rs.find(x=>G(x)<2)??60,
 /* the distance where the signal disappears completely */
 gone=rs.find(x=>G(x)<80)??5;
 return {metrics:[['Centre',p.c],['Electron spin S',S],['Enhancement of R₂ at '+p.r+' Å (1/s)',obs],['Distance from the rate (Å)',rEst],['Error (%)',100*(rEst/p.r-1)],['Signals lost inside (Å)',gone],['Useful out to (Å)',reach],['Pseudocontact shift (ppm)',pcs],['Compared with the Overhauser effect','reaches about five times further']],note:'The rate falls as the inverse sixth power of the distance just as the Overhauser effect does, but the electron magnetic moment is some six hundred times larger than a proton one, so the same rate is reached at a much greater distance. Lanthanides add a shift as well as broadening, and that shift carries direction as well as distance.',plots:[plot('Enhancement against distance','Distance (Å)','log₁₀ of the enhancement (1/s)',[['Rate',rs,gs.map(v=>L10(Math.max(1e-6,v)))],['Yours',[p.r,p.r],[-2,L10(Math.max(...gs))],'dash'],['Limit of detection',[5,60],[L10(2),L10(2)],'dash']])]};});
E('chemical-shift-perturbation','Mapping a binding site by titration','','Add a partner a little at a time and watch which signals move. The pattern gives the binding surface and the size of the shifts gives the strength.','K:Dissociation constant (µM):10:0.01:5000;P:Protein concentration (µM):100:5:2000;n#:Titration points:10:3:30;m:Largest shift (ppm):0.3:0.02:2;e:Noise (ppm):0.005:0:0.05;x:Largest ratio of partner to protein:4:0.5:20;s#:Random seed:23:1:999',p=>{const r=rng(p.s),
 ratios=lin(0,p.x,p.n),
 bound=ratios.map(x=>{const L=x*p.P,P=p.P,Kd=p.K,
  b=(P+L+Kd-Math.sqrt(Math.pow(P+L+Kd,2)-4*P*L))/2;return b/P;}),
 shift=bound.map(f=>f*p.m+p.e*r.normal()),
 /* fit the constant back from the curve */
 fit=(()=>{let best=[1e9,0];for(let i=0;i<220;i++){const Kd=Math.pow(10,-2+i*.03),
   pred=ratios.map(x=>{const L=x*p.P,P=p.P,b=(P+L+Kd-Math.sqrt(Math.pow(P+L+Kd,2)-4*P*L))/2;return b/P*p.m;}),
   e=mean(shift.map((v,j)=>(v-pred[j])**2));if(e<best[0])best=[e,Kd];}return best[1];})(),
 regime=p.K>p.P/10?'fast exchange: the peak moves':'tight binding, close to a straight line to one equivalent',
 sat=bound.at(-1),
 err=100*(fit/p.K-1),
 ks=lg(.01,5000,80),cs=ks.map(Kd=>{const L=p.P,P=p.P,b=(P+L+Kd-Math.sqrt(Math.pow(P+L+Kd,2)-4*P*L))/2;return b/P;});
 return {metrics:[['Dissociation constant (µM)',p.K],['Protein concentration (µM)',p.P],['Fitted from the curve (µM)',fit],['Error (%)',err],['Bound at the last point (%)',100*sat],['Shape of the curve',regime],['Smallest constant this concentration can measure (µM)',p.P/20],['Advice',p.K<p.P/20?'dilute the protein to measure this binding':'the concentration suits the binding strength']],note:'A titration only measures a dissociation constant well when it is comparable with the protein concentration; much tighter than that and the curve becomes two straight lines whose crossing gives the stoichiometry but not the strength. Which peaks move gives the surface, and peaks that disappear usually mean exchange on the intermediate timescale.',plots:[plot('Titration curve','Partner / protein','Shift (ppm)',[['Measured',ratios,shift,'dots'],['Fit',ratios,ratios.map(x=>{const L=x*p.P,P=p.P,b=(P+L+fit-Math.sqrt(Math.pow(P+L+fit,2)-4*P*L))/2;return b/P*p.m;})]],{ymin:0}),plot('How much is bound at one equivalent','Dissociation constant (µM), log₁₀','Bound (%)',[['Bound',ks.map(L10),cs.map(v=>100*v)],['Yours',[L10(p.K),L10(p.K)],[0,100],'dash']],{ymin:0,ymax:100})]};});
E('size-limit-in-nmr','Why big molecules are hard','','Lines broaden as a molecule tumbles more slowly, so beyond a certain size the signals vanish. Deuteration and the right experiment push the limit from about twenty kilodaltons to several hundred.','M:Mass (kDa):25:5:1000;B:Field (MHz):800:400:1200;d:Deuteration (%):0:0:100;T:Experiment=Normal correlation|TROSY|Methyl TROSY;t:Temperature (°C):30:5:60;v:Viscosity relative to water:1:0.5:3',p=>{const tc=.42e-9*p.M*p.v*(303/(p.t+273.15)),
 B=2*PI*p.B*1e6/gH,
 /* the amide proton is relaxed by its neighbours at about 4 per second for each nanosecond of tumbling,
    and the nitrogen as in the relaxation experiment */
 rate=t=>relax(B,.85,t,50e-12).R2+4*t*1e9,
 /* deuteration removes most of the proton-proton relaxation; TROSY cancels part of the rest */
 dfac=1-.65*p.d/100,
 tfac={'Normal correlation':1,'TROSY':.45-.2*(p.B-400)/800,'Methyl TROSY':.2}[p.T],
 R2=rate(tc)*dfac*tfac+2,
 width=R2/PI,
 lossPerMs=Math.exp(-R2*.03),
 limit=(()=>{for(let M=5;M<2000;M+=5){const t=.42e-9*M*p.v*(303/(p.t+273.15)),r2=rate(t)*dfac*tfac+2;if(r2/PI>25)return M;}return 2000;})(),
 Ms=lg(5,1000,100),ws=Ms.map(M=>{const t=.42e-9*M*p.v*(303/(p.t+273.15));return (rate(t)*dfac*tfac+2)/PI;});
 return {metrics:[['Mass (kDa)',p.M],['Correlation time (ns)',tc*1e9],['R₂ (1/s)',R2],['Linewidth (Hz)',width],['Signal left after a 30 ms transfer (%)',100*lossPerMs],['Experiment',p.T],['Deuteration (%)',p.d],['Largest molecule with usable lines (kDa)',limit],['Verdict',width<25?'the spectrum should be usable':'the lines are too broad: deuterate, or use a different experiment']],note:'Transverse relaxation grows almost in proportion to the mass, and every magnetisation transfer in an experiment costs signal at that rate. The TROSY method of Pervushin and co-workers keeps the narrow component of the doublet and works best near a gigahertz, which is why the highest fields matter most for large assemblies.',plots:[plot('Linewidth against mass','Mass (kDa), log₁₀','Linewidth (Hz)',[['This experiment',Ms.map(L10),ws],['Usable below',[L10(5),L10(1000)],[25,25],'dash'],['Yours',[L10(p.M),L10(p.M)],[0,Math.max(...ws)],'dash']],{ymin:0,ymax:Math.min(300,Math.max(...ws))})]};});
})();
