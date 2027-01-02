/* Structural Biology Academy — reading a structure once it is built. */
(()=>{'use strict';const {family,plot,map,lin,rng,fig}=QSeq,{K,lg,L10,lsq}=QSeq.ph,{mean,sd,hist,step,normCdf}=QSeq.sg,{chain,kabsch,dih,blob,cen}=QSeq.sb,PI=Math.PI;
const E=family('struct-analysis',{title:'Reading a Structure',tag:'ANALYSIS',blurb:'Secondary structure and hydrogen bonds, packing and cavities, pockets, interfaces and assemblies, surface charge, docking scores, movement between two structures and structural alignment.',model:'Geometry is computed from model backbones and from spheres packed into a globule. Surface areas, cavity volumes and electrostatics use the standard radii, the Debye screening length and the usual dielectric constants.'});
E('secondary-structure','Finding helices and strands in the coordinates','','Secondary structure is not written in a file; it is worked out from where the backbone hydrogen bonds are. The same two patterns appear in every protein.','n#:Residues:60:12:400;f:Chain=Alpha helix|Beta strand|Random coil;t:Hydrogen bond energy cut-off (kcal/mol):-0.5:-3:-0.1;e:Noise on the coordinates (Å):0.1:0:1.5;s#:Random seed:3:1:999',p=>{const r=rng(p.s),n=p.n,
 ca=chain(n,p.f==='Alpha helix'?'helix':p.f==='Beta strand'?'strand':'random',p.s).map(v=>v.map(x=>x+p.e*r.normal())),
 /* the rise and the turn per residue tell the two apart */
 rise=[],turn=[];
 for(let i=0;i+1<n;i++)rise.push(Math.hypot(...ca[i].map((x,k)=>x-ca[i+1][k])));
 for(let i=0;i+3<n;i++){const d13=Math.hypot(...ca[i].map((x,k)=>x-ca[i+2][k])),d14=Math.hypot(...ca[i].map((x,k)=>x-ca[i+3][k]));turn.push([d13,d14]);}
 const d13=mean(turn.map(v=>v[0])),d14=mean(turn.map(v=>v[1])),
 even=sd(turn.map(v=>v[1])),/* a strand repeats itself; a coil has the same average distances but scatters about them */
 call=d13<6.5&&d14<7?'alpha helix':d13>6.3&&d14>9&&even<1.3?'beta strand':'coil or turn',
 /* the energy of the backbone hydrogen bond, as defined by Kabsch and Sander */
 q1=.42,q2=.2,f=332,
 ener=(dON,dCH,dOH,dCN)=>q1*q2*f*(1/dON+1/dCH-1/dOH-1/dCN),
 Ehb=p.f==='Alpha helix'?ener(2.9,3.6,2.0,4.4):p.f==='Beta strand'?ener(2.9,3.7,1.95,4.5):0,
 bonds=p.f==='Alpha helix'?Math.max(0,n-4):p.f==='Beta strand'?0:0,
 pitch=p.f==='Alpha helix'?Math.hypot(...ca[n-1].map((x,k)=>x-ca[0][k]))/(n-1)*3.6:0,
 ds=rise.map((_,i)=>i+1);
 return {metrics:[['Residues',n],['Distance between neighbours (Å)',mean(rise)],['To the next but one (Å)',d13],['To the third along (Å)',d14],['Pattern found',call],['Hydrogen bond energy (kcal/mol)',Ehb],['Bonds below the cut-off',p.f==='Beta strand'?'none within one strand: its partners lie in the next strand':Ehb<p.t?bonds:0],['Rise per turn of a helix (Å)',pitch],['Known values','a helix: 5.4 Å per turn, 3.6 residues; a strand: 3.3 Å per residue'],['Agrees with the chain given?',(call.includes('helix')&&p.f==='Alpha helix')||(call.includes('strand')&&p.f==='Beta strand')||(call.includes('coil')&&p.f==='Random coil')?'yes':'no, the noise has confused it']],note:'The definition of Kabsch and Sander looks only at the energy of the backbone hydrogen bonds, which is why it gives the same answer whatever the side chains are. Distances to the second and third residue along are enough to separate the two main patterns by hand.',plots:[plot('Distances along the chain','Residue','Distance (Å)',[['To the next',ds,rise],['To the next but one',turn.map((_,i)=>i+1),turn.map(v=>v[0])],['To the third along',turn.map((_,i)=>i+1),turn.map(v=>v[1])]],{ymin:0})]};});
E('hydrogen-bonds-geometry','What makes a hydrogen bond','','A hydrogen bond is a distance and an angle together. Both have to be reasonable, and where the limits are drawn changes how many bonds a structure appears to have.','d:Donor to acceptor distance (Å):2.9:2.4:4;a:Angle at the hydrogen (°):160:90:180;t:Distance cut-off (Å):3.5:2.8:4;A:Angle cut-off (°):120:90:170;n#:Candidate pairs in the structure:400:20:3000;e:Coordinate error (Å):0.2:0:1;s#:Random seed:5:1:999',p=>{const r=rng(p.s),
 /* energy of a hydrogen bond, roughly: a Morse-like distance term times a cosine angle term */
 en=(d,a)=>-5.5*Math.exp(-Math.pow((d-2.85)/.35,2))*Math.pow(Math.max(0,Math.cos((180-a)*PI/180)),2),
 E0=en(p.d,p.a),
 pairs=Array.from({length:p.n},()=>{const dd=2.6+1.3*Math.pow(r(),.6),aa=90+90*Math.pow(r(),.4);const a=aa+p.e*30*r.normal();return [dd+p.e*r.normal(),a>180?360-a:a];}),
 counted=pairs.filter(([dd,aa])=>dd<p.t&&aa>p.A).length,
 strong=pairs.filter(([dd,aa])=>en(dd,aa)<-3).length,
 looser=pairs.filter(([dd,aa])=>dd<p.t+.3&&aa>p.A-15).length,
 ds=lin(2.4,4,120),es=ds.map(x=>en(x,p.a)),
 as=lin(90,180,120),ea=as.map(x=>en(p.d,x)),
 flip=100*(looser-counted)/Math.max(1,counted);
 return {metrics:[['Distance (Å)',p.d],['Angle at the hydrogen (°)',p.a],['Energy of this bond (kcal/mol)',E0],['Strength',E0<-4?'strong':E0<-2?'normal':E0<-.5?'weak':'not a hydrogen bond'],['Candidate pairs',p.n],['Counted as bonds with your cut-offs',counted],['Clearly strong bonds',strong],['With cut-offs loosened a little',looser],['Change from loosening the cut-offs (%)',flip],['Lesson','the number of hydrogen bonds in a structure depends on the definition used']],note:'Energy falls off steeply with distance and as the square of the cosine of the angle, so a bond bent by fifty degrees is worth less than half a straight one. Published counts of hydrogen bonds differ mostly because the cut-offs differ.',plots:[plot('Energy against distance','Distance (Å)','Energy (kcal/mol)',[['At '+p.a+'°',ds,es],['Yours',[p.d,p.d],[Math.min(...es),0],'dash']]),plot('Energy against the angle','Angle at the hydrogen (°)','Energy (kcal/mol)',[['At '+p.d+' Å',as,ea],['Cut-off',[p.A,p.A],[Math.min(...ea),0],'dash']]),plot('Where the candidate pairs fall','Distance (Å)','Angle (°)',[['Pairs',pairs.map(v=>v[0]),pairs.map(v=>v[1]),'dots'],['Distance cut-off',[p.t,p.t],[90,180],'dash'],['Angle cut-off',[2.4,4],[p.A,p.A],'dash']],{ymin:90,ymax:180})]};});
E('packing-and-voids','How tightly a protein is packed','','The inside of a protein is packed about as tightly as an organic crystal, but not perfectly: small holes are left, and they matter for stability and for movement.','n#:Atoms:1500:100:20000;R:Radius of the molecule (Å):21:5:60;pr:Probe radius (Å):1.4:0:3;c:Cavities put in:2:0:12;v:Volume of each cavity (Å³):40:5:300;m:Mutation=None|Large to small|Small to large',p=>{const
 vol=4/3*PI*Math.pow(p.R,3),
 vdw=p.n*18.6,/* mean van der Waals volume per protein atom */
 packing=vdw/vol,
 cav=p.c*p.v+(p.m==='Large to small'?150:0),
 free=cav/vol,
 /* surface area of a sphere grown by the probe */
 area=4*PI*Math.pow(p.R+p.pr,2),
 areaPerAtom=area/p.n,
 prs=lin(0,3,60),cavs=prs.map(x=>Math.max(0,cav*(1-Math.pow(x/2.2,3)))),
 dG=p.m==='Large to small'?-(1.9+.024*150):p.m==='Small to large'?-.8:0,
 target=.74;
 return {metrics:[['Volume of the molecule (Å³)',vol],['Volume filled by atoms (Å³)',vdw],['Packing density',packing],['Compared with a close-packed crystal (0.74)',packing/target],['Cavity volume (Å³)',cav],['Share of the volume that is empty (%)',free<=1?100*free:'the holes are larger than the molecule'],['Surface with a '+p.pr+' Å probe (Å²)',area],['Surface per atom (Å²)',areaPerAtom],['Effect of the mutation on stability (kcal/mol)',dG],['Reading',packing>.85?'impossible, there are more atoms than room':packing>.7?'packed like a crystal':packing>.6?'normally packed':'loosely packed, check the model']],note:'Protein interiors reach a packing density of about 0.72 to 0.75, close to the best possible for spheres, and that is why they behave as solids. Replacing a large buried side chain with a small one leaves a cavity and costs about two kilocalories per mole plus another for every forty cubic ångström.',plots:[plot('Cavities seen with different probes','Probe radius (Å)','Cavity volume found (Å³)',[['Found',prs,cavs],['Water-sized probe',[1.4,1.4],[0,Math.max(...cavs,1)],'dash']],{ymin:0})]};});
E('binding-pockets','Finding the pocket','','Most drugs bind in the largest pocket on a protein. Finding pockets is a matter of rolling probes over the surface and keeping the places where they sit in a hollow.','d:Depth of the pocket (Å):9:1:20;w:Width of the pocket (Å):10:3:30;pr:Probe radius (Å):3:1:6;b:Buriedness needed (%):60:20:95;h:Hydrophobic surface in the pocket (%):60:0:100;n#:Other pockets on the surface:4:0:20;s#:Random seed:11:1:999',p=>{const r=rng(p.s),
 vol=PI*Math.pow(p.w/2,2)*p.d*.6,
 mouth=PI*Math.pow(p.w/2,2),
 buried=Math.min(98,100*(1-mouth/(mouth+2*PI*p.w/2*p.d))),
 found=buried>=p.b&&p.pr<=p.w/2,
 decoys=Array.from({length:p.n},()=>{const v=600*Math.pow(r(),1.5);return v;}).sort((a,b)=>b-a),
 rank=1+decoys.filter(v=>v>vol).length,
 /* the rule of thumb for a druggable pocket */
 drug=vol>250&&vol<1200&&p.h>50&&buried>55,
 ws=lin(3,30,60),vs=ws.map(W=>PI*Math.pow(W/2,2)*p.d*.6),
 ds=lin(1,20,60),bs=ds.map(D=>{const m=PI*Math.pow(p.w/2,2);return Math.min(98,100*(1-m/(m+2*PI*p.w/2*D)));});
 return {metrics:[['Volume of the pocket (Å³)',vol],['Area of its mouth (Å²)',mouth],['Buriedness (%)',buried],['Probe radius (Å)',p.pr],['Is it found with this probe?',found?'yes':'no, the probe is too large or the pocket too open'],['Rank among the pockets on the surface',rank],['Hydrophobic surface (%)',p.h],['Likely to bind a drug-like molecule?',drug?'yes':'no, it is too small, too open or too polar'],['Volume that usually suits a drug','about 300 to 1000 Å³']],note:'A pocket that binds a drug-like molecule is typically a few hundred cubic ångström, mostly enclosed and mostly greasy. Very large or very shallow pockets, such as those at protein interfaces, are much harder to block with a small molecule.',plots:[plot('Volume against the width','Width (Å)','Volume (Å³)',[['Volume',ws,vs],['Drug-sized range',[3,30],[300,300],'dash'],['Upper end',[3,30],[1000,1000],'dash'],['Yours',[p.w,p.w],[0,Math.max(...vs)],'dash']],{ymin:0}),plot('Buriedness against depth','Depth (Å)','Buriedness (%)',[['Buriedness',ds,bs],['Needed',[1,20],[p.b,p.b],'dash']],{ymin:0,ymax:100})]};});
E('interfaces-and-assemblies','Real interfaces and accidents of crystallisation','','Crystals are full of contacts between molecules, but most of them mean nothing. Size, chemistry and how well the interface is packed tell the real ones apart.','a:Area buried on each side (Å²):800:100:4000;h:Hydrophobic share of the interface (%):55:10:95;b:Hydrogen bonds across it:8:0:60;s:Same sequence on both sides?=Yes|No;c:Conservation of the interface residues (0–1):0.6:0:1',p=>{const
 /* free energy of association, roughly 25 cal per Å² of buried hydrophobic surface */
 dG=-(p.a*p.h/100*.03+p.b*.5)+9,
 Kd=Math.exp(dG*1000/(1.987*298)),
 /* how unusual an interface of this size is among crystal contacts */
 crystalLike=Math.exp(-Math.pow(p.a/450,1.6)),
 score=(1-crystalLike)*(.4+.6*p.c)*(p.h>45?1:.7),
 real=score>.5&&p.a>600,
 as=lin(100,4000,120),gs=as.map(A=>-(A*p.h/100*.03+p.b*.5)+9),
 cs=as.map(A=>Math.exp(-Math.pow(A/450,1.6))),
 typical=p.s==='Yes'?'a homodimer interface is usually larger than 700 Å² and symmetric':'a transient complex buries 500 to 1000 Å² on each side';
 return {metrics:[['Area buried on each side (Å²)',p.a],['Hydrophobic share (%)',p.h],['Hydrogen bonds across the interface',p.b],['Free energy of association (kcal/mol)',dG],['Dissociation constant (M)',Kd>1?'above 1: they do not bind':Kd<1e-16?'below 10⁻¹⁶: practically permanent':Kd],['Looks like a crystal contact (probability)',crystalLike],['Interface score',score],['Verdict',real?'likely to be a real interface':crystalLike<.05?'undecided: large enough to be real, but little else supports it':'probably an accident of crystallisation'],['What is typical',typical]],note:'Half of all contacts in a crystal bury less than four hundred square ångström, and almost none of those are real. A real interface is larger, greasier in the middle with polar rings around it, and made of residues that are conserved across the family.',plots:[plot('Energy of association against the area','Area buried (Å²)','Free energy (kcal/mol)',[['Energy',as,gs],['Zero',[100,4000],[0,0],'dash'],['Yours',[p.a,p.a],[Math.min(...gs),Math.max(...gs)],'dash']]),plot('How often crystals make contacts this large','Area buried (Å²)','Share of crystal contacts',[['Crystal contacts',as,cs],['Yours',[p.a,p.a],[0,1],'dash']],{ymin:0,ymax:1})]};});
E('surface-electrostatics','Charge, salt and what reaches the surface','','Charges on a protein are screened by the salt around it. How far the field reaches decides how a substrate is steered in and how much a buried charge costs.','q:Net charge (elementary charges):-10:-60:60;R:Radius (Å):18:5:60;I:Ionic strength (mM):150:1:2000;T:Temperature (°C):25:1:60;e:Dielectric constant inside the protein:4:2:20;d:Depth of a buried charge (Å):5:0:20',p=>{const T=p.T+273.15,
 /* Debye screening length in water */
 kappa=Math.sqrt(2*6.022e23*1e3*p.I*1e-3*Math.pow(1.602e-19,2)/(78.4*8.854e-12*1.381e-23*T)),
 ld=1/kappa*1e10,/* Å */
 /* potential at the surface of a charged sphere, screened */
 phi=p.q*1.602e-19/(4*PI*8.854e-12*78.4*(p.R*1e-10)*(1+kappa*p.R*1e-10))*1e3,/* mV */
 kT=1.381e-23*T/1.602e-19*1e3,/* mV */
 rs=lin(p.R,p.R+60,200),
 pot=rs.map(x=>phi*(p.R/x)*Math.exp(-(x-p.R)/ld)),
 reach=rs.find((x,i)=>Math.abs(pot[i])<kT/4)??rs.at(-1),
 /* Born energy of burying a charge, and the shift in a pKa it causes */
 born=332*.5*(1/p.e-1/78.4)/Math.max(1,p.R-p.d)*1,
 pKa=born/1.364,
 Is=lg(1,2000,120),lds=Is.map(x=>1/Math.sqrt(2*6.022e23*1e3*x*1e-3*Math.pow(1.602e-19,2)/(78.4*8.854e-12*1.381e-23*T))*1e10);
 return {metrics:[['Net charge',p.q],['Debye screening length (Å)',ld],['Potential at the surface (mV)',phi],['Thermal energy in millivolts',kT],['Potential reaches out to (Å from the centre)',reach],['Cost of burying a charge (kcal/mol)',born],['Shift in a pKa from that',pKa],['Dielectric constant inside',p.e],['Reading',ld>15?'the field reaches far and can steer a substrate in':'the field is screened close to the surface']],note:'At the salt concentration of a cell the screening length is about eight ångström, so electrostatic steering works only over a short distance, yet enzymes such as superoxide dismutase use exactly that to speed up binding. Burying a charge without a partner costs several kilocalories, which is why buried ionisable groups have shifted pKa values.',plots:[plot('Potential away from the surface','Distance from the centre (Å)','Potential (mV)',[['Screened',rs,pot],['Thermal energy',[p.R,p.R+60],[kT/4,kT/4],'dash'],['Minus the same',[p.R,p.R+60],[-kT/4,-kT/4],'dash']]),plot('Screening length against salt','Ionic strength (log₁₀ mM)','Debye length (Å)',[['Debye length',Is.map(L10),lds],['Yours',[L10(p.I),L10(p.I)],[0,Math.max(...lds)],'dash']],{ymin:0})]};});
E('docking-scoring','Scoring poses, and why it is hard','','Docking produces many poses and the hard part is choosing. A good score falls as the pose approaches the truth, and most scores only do that roughly.','n#:Poses generated:500:20:5000;f:Funnel strength:1:0:3;e:Noise in the score (kcal/mol):1:0:5;r:Best pose produced (Å):1:0.2:6;a:Actives in the library (%):1:0.1:20;N#:Library size:5000:100:100000;s#:Random seed:13:1:999',p=>{const r=rng(p.s),
 poses=Array.from({length:p.n},()=>{const rms=p.r+Math.pow(r(),.6)*(12-p.r);
  return {rms,score:-10+p.f*(rms-p.r)*.7+p.e*r.normal()};}),
 best=poses.reduce((a,b)=>a.score<b.score?a:b),
 near=poses.filter(v=>v.rms<2),
 top10=[...poses].sort((a,b)=>a.score-b.score).slice(0,10),
 hit=top10.some(v=>v.rms<2),
 bestNear=near.length?near.reduce((a,b)=>a.score<b.score?a:b):null,
 cc=(()=>{const mx=mean(poses.map(v=>v.rms)),my=mean(poses.map(v=>v.score));let a=0,b=0,c=0;
  for(const v of poses){a+=(v.rms-mx)*(v.score-my);b+=(v.rms-mx)**2;c+=(v.score-my)**2;}return b*c>0?a/Math.sqrt(b*c):0;})(),
 /* screening a library: enrichment in the top one percent */
 sep=p.f*2/Math.max(.3,p.e),
 enrich=Math.min(100/p.a,1+Math.max(0,(normCdf(sep-2.33)/0.01-1))*.5),/* no better than a top one percent full of actives */
 picked=p.N*.01,
 rmsOf=lin(0,12,60),sc=rmsOf.map(x=>-10+p.f*(x-p.r)*.7);
 return {metrics:[['Poses generated',p.n],['Deviation of the best-scoring pose (Å)',best.rms],['Poses within 2 Å',near.length],['Is a good pose in the top ten?',hit?'yes':'no'],['Score of the best pose',best.score],['Score of the best near-native pose',bestNear?bestNear.score:'none produced'],['Correlation between score and deviation',cc],['Enrichment in the top one percent (times)',enrich],['Compounds to test in that one percent',Math.max(1,Math.round(picked))],['Actives expected among them',picked*p.a/100*enrich],['Advice',!near.length?'the search never came close: generate more poses':hit?'the scoring is working for this target':'the search finds good poses but the score cannot pick them out']],note:'Sampling and scoring fail in different ways: a search may never produce a good pose, or it may produce one and bury it among better scoring wrong ones. Enrichment in a screen is usually a factor of a few to a few tens, not the thousandfold that would be needed to replace an experiment.',plots:[plot('Score against deviation from the true pose','Deviation (Å)','Score (kcal/mol)',[['Poses',poses.map(v=>v.rms),poses.map(v=>v.score),'dots'],['Ideal funnel',rmsOf,sc,'dash'],['Within 2 Å',[2,2],[Math.min(...poses.map(v=>v.score)),Math.max(...poses.map(v=>v.score))],'dash']])]};});
E('conformational-change','What moved between two structures','','Comparing two states of the same molecule is not a superposition problem: the answer depends on what you superpose. A matrix of distance differences needs no superposition at all.','n#:Residues:120:30:600;h#:Hinge at residue:60:5:595;a:Rotation of the second domain (°):25:0:90;e:Noise (Å):0.3:0:2;b:Breathing of the whole molecule (%):0:0:20;s#:Random seed:17:1:999',p=>{p={...p,h:Math.round(p.h),n:Math.round(p.n)};const r=rng(p.s),n=p.n,h=Math.min(p.h,n-5),
 A=chain(n,'random',p.s),
 th=p.a*PI/180,
 B=A.map((v,i)=>{let [x,y,z]=v;
  if(i>=h){const px=x-A[h][0],py=y-A[h][1];x=A[h][0]+px*Math.cos(th)-py*Math.sin(th);y=A[h][1]+px*Math.sin(th)+py*Math.cos(th);}
  const s=1+p.b/100;return [x*s+p.e*r.normal(),y*s+p.e*r.normal(),z*s+p.e*r.normal()];}),
 all=kabsch(A,B),
 d1=kabsch(A.slice(0,h),B.slice(0,h)),d2=kabsch(A.slice(h),B.slice(h)),
 /* the matrix of distance differences, which needs no superposition */
 D=new Float64Array(n*n);let mx=0;
 for(let i=0;i<n;i++)for(let j=0;j<n;j++){const a=Math.hypot(...A[i].map((x,k)=>x-A[j][k])),b=Math.hypot(...B[i].map((x,k)=>x-B[j][k]));
  D[i*n+j]=b-a;mx=Math.max(mx,Math.abs(b-a));}
 const cross=(()=>{let s=0,c=0;for(let i=0;i<h;i++)for(let j=h;j<n;j++){s+=Math.abs(D[i*n+j]);c++;}return c?s/c:0;})(),
 within=(()=>{let s=0,c=0;for(let i=0;i<h;i++)for(let j=0;j<h;j++){s+=Math.abs(D[i*n+j]);c++;}return c?s/c:0;})(),
 hinge=cross>3*within&&p.a>5;
 return {metrics:[['Residues',n],['Hinge put in at residue',h],['Rotation of the second domain (°)',p.a],['Deviation over the whole molecule (Å)',all],['Over the first domain alone (Å)',d1],['Over the second domain alone (Å)',d2],['Mean distance change within a domain (Å)',within],['Between the two domains (Å)',cross],['Is there a hinge?',hinge?'yes, the change is between domains, not inside them':p.a<=5&&p.b<1?'no, hardly anything moved':'no, the molecule changed as a whole'],['Largest distance change (Å)',mx]],note:'Superposing on the whole molecule spreads a domain rotation over every residue and hides where the movement is. The difference distance matrix shows it at once: blocks on the diagonal stay near zero and the blocks off the diagonal do not.',plots:[plot('Deviation after superposing on each domain','Superposition','Deviation (Å)',[['Deviation',[0,1,2],[all,d1,d2],'bar']],{ymin:0,labels:['Whole molecule','First domain','Second domain']})],maps:[map('Difference distance matrix (Å)','Residue','Residue',lin(1,n,n),lin(1,n,n),D,{})]};});
E('structural-alignment','Matching two folds that share no sequence','','Structures stay the same long after sequences stop resembling each other, so comparing shapes finds relatives that sequence searches miss.','n#:Residues in the first structure:150:30:600;m#:In the second:140:30:600;c#:Residues that truly correspond:120:10:600;e:Difference over those residues (Å):1.8:0.3:6;g#:Gaps in the alignment:4:0:30;i:Sequence identity of the pair (%):12:0:60',p=>{const
 core=Math.min(p.c,Math.min(p.n,p.m)),
 /* the length-normalised score of Zhang and Skolnick */
 d0=1.24*Math.cbrt(Math.max(16,p.n)-15)-1.8,
 tm=core/p.n*1/(1+Math.pow(p.e/Math.max(.5,d0),2))*1,
 /* a score that grows with the matched length and falls with the deviation */
 z=(core/Math.sqrt(p.n*p.m))*8/(1+p.e/2)-p.g*.06,
 same=tm>.5||z>4,
 d2=1.24*Math.cbrt(Math.max(16,p.m)-15)-1.8,tm2=core/p.m/(1+Math.pow(p.e/Math.max(.5,d2),2)),
 twilight=p.i<25,
 alignedFrac=100*core/Math.min(p.n,p.m),
 es=lin(.3,6,120),ts=es.map(x=>core/p.n/(1+Math.pow(x/Math.max(.5,d0),2))),
 cs=lin(10,Math.min(p.n,p.m),60),zs=cs.map(C=>(C/Math.sqrt(p.n*p.m))*8/(1+p.e/2)-p.g*.06);
 return {metrics:[['Residues matched',core],['Share of the smaller structure matched (%)',alignedFrac],['Deviation over the matched residues (Å)',p.e],['d₀ for this length (Å)',d0],['TM score',tm],['TM score by the length of the second',tm2],['Alignment score, Z',z],['Sequence identity (%)',p.i],['In the twilight zone of sequence comparison?',twilight?'yes, sequence alone would miss this':'no, sequence search would find it too'],['Same fold?',same?'yes':tm2>.5?'yes, but the second is only a part of the first':'no, the match is not convincing']],note:'Two structures with the same fold typically match over most of their length within about three ångström, whatever their sequences do. Below twenty-five percent identity sequence comparison becomes unreliable, and that is exactly where structural comparison earns its keep.',plots:[plot('Score against the deviation','Deviation (Å)','TM score',[['TM score',es,ts],['Same fold above',[.3,6],[.5,.5],'dash'],['Yours',[p.e,p.e],[0,1],'dash']],{ymin:0,ymax:1}),plot('Score against how much is matched','Residues matched','Alignment score Z',[['Z',cs,zs],['Convincing above',[10,Math.min(p.n,p.m)],[4,4],'dash']],{ymin:0})]};});
E('point-group-assemblies','Symmetry in assemblies','','Most complexes are symmetric, because identical subunits that bind each other the same way must be. Which symmetries are possible is a short list.','g:Symmetry=C2|C3|C4|C6|D2|D3|D5|Tetrahedral (T)|Octahedral (O)|Icosahedral (I);m:Mass of one subunit (kDa):30:5:200;i:Area buried per contact (Å²):900:200:4000;c:Cooperativity of assembly:2:0:6;x:Subunit concentration (µM):10:0.01:1000',p=>{const /* subunits, kinds of interface, and all interfaces: a contact around an axis of order three or more
    occurs once per subunit, one across a twofold axis once per pair */
 T={C2:[2,1,1],C3:[3,1,3],C4:[4,1,4],C6:[6,1,6],D2:[4,2,4],D3:[6,2,9],D5:[10,2,15],'Tetrahedral (T)':[12,2,18],'Octahedral (O)':[24,3,60],'Icosahedral (I)':[60,3,150]}[p.g],
 n=T[0],kinds=T[1],
 mass=n*p.m,
 contacts=T[2],
 buried=contacts*p.i*2,
 /* each interface contributes, so assembly is steep in concentration */
 dG1=-(p.i*.55*.03+4)+9,
 dGtot=contacts*dG1,
 Kd=Math.exp(dG1*1000/(1.987*298))*1e6,/* µM per interface */
 frac=1/(1+Math.pow(Kd/p.x,Math.max(.5,p.c))),
 Rg=.395*Math.cbrt(mass*1e3)*Math.pow(n,.08),
 xs=lg(.01,1000,120),fs=xs.map(x=>1/(1+Math.pow(Kd/x,Math.max(.5,p.c))));
 return {metrics:[['Symmetry',p.g],['Subunits',n],['Kinds of interface',kinds],['Mass of the assembly (kDa)',mass],['Interfaces in the assembly',contacts],['Total area buried (Å²)',buried],['Energy of one interface (kcal/mol)',dG1],['Of the whole assembly (kcal/mol)',dGtot],['Concentration for half assembly (µM)',Kd<1e-6?'below a millionth: always assembled':Kd],['Assembled at '+p.x+' µM (%)',100*frac],['Radius of gyration expected (Å)',Rg]],note:'Closed assemblies of identical subunits can only have the cyclic, dihedral and cubic symmetries, which is why nearly every complex in the databases falls into that short list. Because several interfaces form together, assembly switches on steeply with concentration.',plots:[plot('How much is assembled','Subunit concentration (log₁₀ µM)','Assembled (%)',[['Assembled',xs.map(L10),fs.map(v=>100*v)],['Yours',[L10(p.x),L10(p.x)],[0,100],'dash'],['Half',[-2,3],[50,50],'dash']],{ymin:0,ymax:100})]};});
})();
