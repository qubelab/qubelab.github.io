/* Structural Biology Academy — prediction and validation. */
(()=>{'use strict';const {family,plot,map,lin,rng,fig}=QSeq,{K,lg,L10,lsq}=QSeq.ph,{mean,sd,hist,step,normCdf}=QSeq.sg,{chain,kabsch,dih,blob}=QSeq.sb,PI=Math.PI;
const E=family('struct-prediction',{title:'Prediction & Validation',tag:'PREDICTION',blurb:'Contact maps, coevolution, homology models, confidence scores, Ramachandran and clash checks, fitting models into maps and comparing one structure with another.',model:'Contact maps and superpositions are computed from model backbones. Confidence scores, coevolution depth, the geometry checks and the comparison measures follow the published definitions and the calibrations reported for them.'});
E('contact-map','The fold written as a square','','Which residues touch which is enough to fold a chain. The map of those contacts shows helices as a thick diagonal and sheets as lines beside it.','n#:Residues:80:20:300;f:Fold=Helix bundle|Beta sheet|Mixed|Random coil;c:Contact at or below (Å):8:4:15;e:Contacts predicted wrongly (%):0:0:60;t:Predictions kept (per residue):0.5:0.2:5;s#:Random seed:3:1:999',p=>{const r=rng(p.s),n=p.n,
 /* a crude backbone for each fold */
 xyz=(()=>{const o=[];if(p.f==='Helix bundle'){const per=Math.ceil(n/4);
   for(let i=0;i<n;i++){const h=Math.floor(i/per),j=i%per,t=j*100*PI/180,dir=h%2?-1:1;
    o.push([2.3*Math.cos(t)+9*(h%2),2.3*Math.sin(t)+9*Math.floor(h/2),dir*1.5*j+(dir<0?1.5*per:0)]);}}
  else if(p.f==='Beta sheet'){const per=Math.ceil(n/5);
   for(let i=0;i<n;i++){const st=Math.floor(i/per),j=i%per,dir=st%2?-1:1;
    o.push([(j%2?1:-1)*.95+4.8*st,0,dir*3.3*j+(dir<0?3.3*per:0)]);}}
  else if(p.f==='Mixed'){for(let i=0;i<n;i++){if(i<n/2){const t=i*100*PI/180;o.push([2.3*Math.cos(t),2.3*Math.sin(t),1.5*i]);}
    else {const j=i-n/2;o.push([(j%2?1:-1)*.95+9,2,3.3*(n/2-j)-1.5*0]);}}}
  else {let q=[0,0,0],d=[1,0,0];for(let i=0;i<n;i++){o.push(q.slice());const e=[d[0]+.8*r.normal(),d[1]+.8*r.normal(),d[2]+.8*r.normal()],m=Math.hypot(...e);d=e.map(v=>v/m);q=q.map((v,k)=>v+3.8*d[k]);}}
  return o;})(),
 D=new Float64Array(n*n),C=new Float64Array(n*n);
 let nc=0,nl=0;
 for(let i=0;i<n;i++)for(let j=0;j<n;j++){const d=Math.hypot(...xyz[i].map((v,k)=>v-xyz[j][k]));D[i*n+j]=d;
  const c=d<=p.c&&Math.abs(i-j)>=6?1:0;C[i*n+j]=c;if(c&&j>i){nc++;if(j-i>=24)nl++;}}
 /* a predicted map: the strongest predictions, some of them wrong */
 const keep=Math.round(p.t*n),list=[];
 for(let i=0;i<n;i++)for(let j=i+6;j<n;j++)list.push([i,j,C[i*n+j]?1+r()*.5:r()*.5]);
 list.sort((a,b)=>b[2]-a[2]);
 const sel=list.slice(0,keep),Pm=new Float64Array(n*n);
 let right=0;for(const [i,j] of sel){const wrong=r()<p.e/100;
  const ii=wrong?Math.floor(r()*n):i,jj=wrong?Math.floor(r()*n):j;Pm[ii*n+jj]=Pm[jj*n+ii]=1;if(!wrong&&C[i*n+j])right++;}
 const prec=100*right/Math.max(1,sel.length);
 return {metrics:[['Residues',n],['Contacts in the structure',nc],['Of them long-range',nl],['Long-range contacts per residue',nl/n],['Predictions kept',sel.length],['Of them correct (%)',prec],['Correct contacts per residue',right/n],['Enough to fold the chain?',prec>60&&right/n>=.4?'yes, this is usually enough':'no, more or better predictions are needed'],['What the map shows',p.f==='Helix bundle'?'a thick diagonal with patches between the helices':p.f==='Beta sheet'?'lines parallel and across the diagonal':p.f==='Mixed'?'both kinds of feature':'only the diagonal']],note:'Contacts between residues far apart in the sequence are the ones that carry the fold; contacts within a turn of a helix say nothing new. About one correct long-range contact per residue is enough to fold most small proteins.',maps:[map('Contacts in the structure','Residue','Residue',lin(1,n,n),lin(1,n,n),C,{}),map('Predicted contacts','Residue','Residue',lin(1,n,n),lin(1,n,n),Pm,{}),map('Distances (Å)','Residue','Residue',lin(1,n,n),lin(1,n,n),D,{})]};});
E('coevolution-signal','Reading contacts from a family of sequences','','If two residues touch, a change in one is usually matched by a change in the other. With enough related sequences those pairs can be found in the alignment alone.','L#:Length of the protein:200:40:1000;N:Sequences in the alignment, log₁₀:3.5:1:6;i:Average identity in the alignment (%):30:10:90;g:Gaps (%):10:0:60;m:Method=Direct coupling|Plain correlation',p=>{const
 /* the effective depth counts only sequences that differ enough from one another */
 Neff=Math.pow(10,p.N)*Math.max(.05,(1-p.i/100)*1.4)*(1-p.g/100),
 Nf=Neff/Math.sqrt(p.L),
 /* precision of the top L predictions, after the surveys of coevolution methods */
 prec=m=>{const base=1-Math.exp(-Nf/18);return m==='Direct coupling'?Math.min(.95,.1+.85*base):Math.min(.6,.05+.45*base*base);},
 pr=prec(p.m),
 topL=p.L,right=pr*topL,
 perRes=right*1/p.L,
 fold=pr>.5&&Nf>16,
 Ns=lg(10,1e6,120),nf=Ns.map(x=>x*Math.max(.05,(1-p.i/100)*1.4)*(1-p.g/100)/Math.sqrt(p.L)),
 ps=nf.map(f=>Math.min(.95,.1+.85*(1-Math.exp(-f/18)))),
 /* 0.1 + 0.85 (1 − exp(−Nf/18)) = 0.6, solved for the number of sequences */
 exact=18*Math.log(.85/.35)*Math.sqrt(p.L)/(Math.max(.05,(1-p.i/100)*1.4)*(1-p.g/100)),
 need=p.m==='Direct coupling'?exact>1e6?'more than a million':exact:'plain correlation never gets there',
 Ls=lin(40,1000,120),nn=Ls.map(x=>Math.pow(10,p.N)*Math.max(.05,(1-p.i/100)*1.4)*(1-p.g/100)/Math.sqrt(x));
 return {metrics:[['Sequences in the alignment',Math.pow(10,p.N)],['Effective depth',Neff],['Depth per residue, Nf',Nf],['Method',p.m],['Precision of the top L predictions (%)',100*pr],['Correct contacts among them',right],['Per residue',perRes],['Sequences needed for 60 % precision',need],['Can the fold be predicted from this alone?',fold?'yes':Nf>16?'no, plain correlation mixes direct and indirect pairs':'no, the family is too small or too similar']],note:'Plain correlation also picks up chains of indirect effects: if A touches B and B touches C, A and C appear correlated. Methods that separate direct from indirect coupling were the step that made contact prediction useful, and both need an effective depth of a few tens of sequences per square root of the length.',plots:[plot('Precision against the depth of the alignment','log₁₀ sequences','Precision of the top L (%)',[['Direct coupling',Ns.map(L10),ps.map(v=>100*v)],['Yours',[p.N,p.N],[0,100],'dash'],['Useful above',[1,6],[60,60],'dash']],{ymin:0,ymax:100}),plot('Depth needed for longer proteins','Length','Depth per residue, Nf',[['Your alignment',Ls,nn],['Useful above',[40,1000],[16,16],'dash']],{ymin:0})]};});
E('homology-model','Building on a relative','','A known structure of a relative can be used as a template. How good the model is depends almost entirely on how similar the two sequences are.','i:Sequence identity (%):40:10:100;c:Coverage of the target (%):85:30:100;g:Insertions and deletions (% of residues):6:0:30;s:Side chains rebuilt?=Yes|No',p=>{const
 /* Chothia and Lesk, with the usual scatter */
 core=.4*Math.exp(1.87*(1-p.i/100)),
 loops=core*(1+p.g/5),
 all=Math.sqrt(core*core*(1-p.g/100)+loops*loops*p.g/100)+ (1-p.c/100)*2,
 side=p.s==='Yes'?(p.i>50?.6:1.1):1.6,
 rotamer=Math.max(20,Math.min(95,30+.75*p.i)),
 tmOf=x=>Math.min(p.c/100,.95/(1+Math.exp(-(x-18)/8))),tm=tmOf(p.i),/* residues without a template score nothing */
 is=lin(10,100,120),cs=is.map(x=>.4*Math.exp(1.87*(1-x/100))),
 ts=is.map(tmOf),
 verdict=p.i>50?'good enough for active-site work':p.i>30?'good for the fold and for molecular replacement':'the fold may be right but little else';
 return {metrics:[['Sequence identity (%)',p.i],['Deviation over the core (Å)',core],['Over the loops (Å)',loops],['Over the whole model (Å)',all],['Side-chain deviation (Å)',side],['Side chains in the right rotamer (%)',rotamer],['Score against the true structure, TM',tm],['Same fold as the target?',tm>.5?'yes':'uncertain'],['What it can be used for',verdict]],note:'Below about thirty percent identity the alignment itself starts to go wrong, and an error in the alignment moves a whole stretch of the chain by a residue or more. Loops and insertions are always the worst part of such a model, because no template exists for them.',plots:[plot('Deviation against identity','Sequence identity (%)','Deviation over the core (Å)',[['Chothia and Lesk',is,cs],['Yours',[p.i,p.i],[0,Math.max(...cs)],'dash']],{ymin:0}),plot('Fold similarity against identity','Sequence identity (%)','TM score',[['TM score',is,ts],['Same fold above',[10,100],[.5,.5],'dash'],['Yours',[p.i,p.i],[0,1],'dash']],{ymin:0,ymax:1})]};});
E('prediction-confidence','How much to trust a predicted model','','Modern predictors give a confidence for every residue and for every pair of residues. Those numbers map onto real errors well enough to be used as a guide.','c:Confidence of the residue (0–100):90:20:100;n#:Residues:300:30:2000;d:Residues with low confidence (%):15:0:90;a:Confidence between the two domains (Å of expected error):5:0.5:30;t:Task=Molecular replacement|Active-site work|Docking a small molecule|Fold recognition',p=>{const
 /* calibration of confidence against the error in the position of the main chain */
 err=c=>Math.min(25,.5*Math.exp((100-c)/18)),
 e=err(p.c),
 cs=lin(20,100,120),es=cs.map(err),
 band=p.c>90?'very high: the main chain and most side chains are reliable':p.c>70?'confident: the backbone is usually right':p.c>50?'low: the fold may be right, the details are not':'very low: usually a disordered region',
 mr=e<1.5?'likely to work':e<2.5?'may work after trimming':'unlikely to work',
 needs={'Molecular replacement':1.5,'Active-site work':1,'Docking a small molecule':.8,'Fold recognition':4}[p.t],
 ok=e<needs,
 ordered=p.n*(1-p.d/100),
 pae=p.a,
 rigid=pae<5;
 return {metrics:[['Confidence of the residue',p.c],['Expected error of the main chain (Å)',e],['What the band means',band],['Residues with low confidence',Math.round(p.n*p.d/100)],['Well ordered residues',Math.round(ordered)],['Expected error between the domains (Å)',pae],['Are the domains placed relative to each other?',rigid?'yes, the pair confidence supports it':'no, treat them as separate rigid bodies'],['Error this task needs (Å)',needs],['Fit for '+p.t,ok?'yes':'no, this confidence is not enough'],['Chance of success in molecular replacement',mr]],note:'A low confidence is usually a statement about disorder rather than a mistake: regions that are genuinely flexible get low scores and often have no single structure to be right about. The pair confidence is a separate matter, and two well predicted domains can still be placed wrongly with respect to each other.',plots:[plot('Error against confidence','Confidence','Expected error of the main chain (Å)',[['Calibration',cs,es],['Yours',[p.c,p.c],[0,Math.max(...es)],'dash'],['Needed for '+p.t,[20,100],[needs,needs],'dash']],{ymin:0,ymax:Math.min(25,Math.max(...es))})]};});
E('ramachandran-validation','Angles a protein is allowed','','Only part of the plane of backbone angles is physically reasonable. Where a model puts its residues is the oldest and still the sharpest check of whether it makes sense.','n#:Residues:300:30:3000;q:Quality=Well refined|Average|Poor|Predicted model;g:Glycines (%):7:0:25;s#:Random seed:5:1:999',p=>{const r=rng(p.s),
 /* share of residues in each region */
 Q={'Well refined':[.98,.0195,.0005],'Average':[.95,.045,.005],'Poor':[.88,.1,.02],'Predicted model':[.965,.033,.002]}[p.q],
 fav=Q[0],allowed=Q[1],out=Q[2],
 pts=Array.from({length:p.n},()=>{const u=r();
  if(u<fav){/* helix or sheet */const h=r()<.45;
   return h?[-63+8*r.normal(),-43+8*r.normal()]:[-120+18*r.normal(),130+18*r.normal()];}
  if(u<fav+allowed)return [-100+40*r.normal(),20+60*r.normal()];
  return [60+40*r.normal(),-40+80*r.normal()];}).map(v=>v.map(a=>a-360*Math.round(a/360))),/* angles are periodic */
 /* left-handed helix region, which only glycine should populate freely */
 left=pts.filter(([f,y])=>f>0&&y>-60&&y<100).length,
 glyAllowed=Math.round(p.n*p.g/100*.3),
 outliers=Math.max(0,left-glyAllowed),
 N=72,grid=new Float64Array(N*N);
 for(const [f,y] of pts){const i=Math.round((f+180)/360*(N-1)),j=Math.round((y+180)/360*(N-1));grid[i*N+j]+=1;}
 const expected={'Well refined':'98 % favoured, no outliers','Average':'95 % favoured, a few outliers','Poor':'below 90 % favoured','Predicted model':'high favoured, but check the loops'}[p.q];
 return {metrics:[['Residues',p.n],['In favoured regions (%)',100*fav],['In additionally allowed regions (%)',100*allowed],['Outliers (%)',100*out],['Outliers counted',Math.round(p.n*out)],['Residues in the left-handed region',left],['Glycines that may sit there',glyAllowed],['Unexplained outliers',outliers],['What is expected',expected],['Verdict',out<.002?'the geometry is as good as a well refined structure':out<.01?'normal':'the model needs rebuilding']],note:'The plot of Ramachandran came from hard-sphere models of the backbone and still catches errors that fitting to data does not. A target of about ninety-eight percent in the favoured regions with no outliers is now standard, and a model whose outliers are all glycine is usually fine.',plots:[plot('Where the residues fall','φ (°)','ψ (°)',[['Residues',pts.map(v=>v[0]),pts.map(v=>v[1]),'dots'],['Zero',[-180,180],[0,0],'dash']],{min:-180,max:180,ymin:-180,ymax:180})],maps:[map('Density of the angles','ψ (°)','φ (°)',lin(-180,180,N),lin(-180,180,N),grid,{})]};});
E('clash-score','Atoms that cannot be where they are','','Adding hydrogens and looking for overlaps is a check no data can fool. The number of serious overlaps per thousand atoms is the standard score.','n#:Atoms:2500:200:50000;d:Resolution (Å):2:0.8:4;q:Refinement=Careful|Automatic|None;h:Hydrogens added?=Yes|No;w:Waters placed too close (%):2:0:20',p=>{const
 /* clashes per thousand atoms, roughly as seen in deposited structures against resolution */
 base={'Careful':2,'Automatic':9,'None':35}[p.q]*(1+(p.d-2)*.8),
 hidden=p.h==='Yes'?1:.25,
 score=Math.max(0,base*hidden*(1+p.w/10)),
 clashes=Math.round(score*p.n/1000),
 pct=(s)=>Math.max(0,Math.min(100,100*(1-normCdf((Math.log(Math.max(.2,s))-Math.log(9))/.9)))),
 rank=pct(score),
 ds=lin(.8,4,120),ss=ds.map(D=>Math.max(0,{'Careful':2,'Automatic':9,'None':35}[p.q]*(1+(D-2)*.8)*hidden*(1+p.w/10))),
 ok=score<10;
 return {metrics:[['Atoms',p.n],['Clash score (per 1000 atoms)',score],['Serious overlaps',clashes],['Better than this share of structures (%)',rank],['Hydrogens included',p.h],['Waters placed too close (%)',p.w],['Target for a good structure','below 10, and below 5 at high resolution'],['Verdict',ok?'acceptable':'too many overlaps: rebuild or re-refine'],['Note',p.h==='No'?'without hydrogens most overlaps are invisible':'all contacts are being tested']],note:'Most real clashes involve hydrogen atoms, so a model checked without them looks far better than it is. The score depends on resolution because at low resolution the data cannot push atoms apart, which is why restraints and checks matter most there.',plots:[plot('Clash score against resolution','Resolution (Å)','Clashes per 1000 atoms',[['This kind of refinement',ds,ss],['Target',[.8,4],[10,10],'dash'],['Yours',[p.d,p.d],[0,Math.max(...ss)],'dash']],{ymin:0,revx:true})]};});
E('model-to-map','Fitting a model into density','','A model is placed in a map by maximising the agreement between the two. The danger is fitting the noise, so the agreement is also measured against data the fit never saw.','d:Resolution of the map (Å):3.2:1.5:10;e:Error in the model (Å):0.8:0.05:4;r:Refinement=Rigid body|All atoms|All atoms with restraints;o:Half the data held back?=Yes|No',p=>{const
 /* correlation between model and map, falling with the error and the resolution */
 cc=(err,d)=>Math.max(0,Math.exp(-2*PI*PI*err*err/(3*d*d))*.95),
 cc0=cc(p.e,p.d),
 /* free refinement lowers the apparent error but not the real one */
 over={'Rigid body':0,'All atoms':.45*Math.min(1,p.d/3),'All atoms with restraints':.12*Math.min(1,p.d/3)}[p.r],
 errFit=p.e*(1-.4*(p.r==='Rigid body'?.2:1)),
 ccWork=Math.min(.99,cc(errFit,p.d)*(1+over)),
 ccFree=cc(errFit,p.d),
 gap=ccWork-ccFree,
 fsc05=p.d*(1+.3*errFit/1),
 es=lin(.05,4,120),cs=es.map(x=>cc(x,p.d)),
 ds=lin(1.5,10,120),cd=ds.map(D=>cc(p.e,D)),
 honest=p.o==='Yes';
 return {metrics:[['Resolution of the map (Å)',p.d],['Error in the model at the start (Å)',p.e],['After refinement (Å)',errFit],['Agreement with the map used',ccWork],['Agreement with the data held back',honest?ccFree:'not measured'],['Gap between them',honest?gap:'unknown'],['Model against map, resolution at 0.5 (Å)',fsc05],['Refinement',p.r],['Verdict',!honest?'nobody can tell, because no data were held back':gap>.05?'the model is being fitted to the noise: add restraints':'the fit is honest'],['Advice',p.r==='All atoms'&&p.d>3?'at this resolution use restraints, not free atoms':'the method suits the resolution']],note:'The same trap exists here as in crystallography: with enough free parameters a model will fit any map. Holding back half the data, or refining against one half map and testing against the other, is what keeps the number meaningful.',plots:[plot('Agreement against the error in the model','Error (Å)','Correlation',[['Correlation',es,cs],['Yours',[p.e,p.e],[0,Math.max(...cs)],'dash']],{ymin:0,ymax:1}),plot('Agreement against resolution','Resolution (Å)','Correlation',[['Correlation',ds,cd],['Your map',[p.d,p.d],[0,1],'dash']],{ymin:0,ymax:1,revx:true})]};});
E('model-comparison','Comparing two structures fairly','','A single root mean square deviation can be ruined by one badly placed tail. Measures that weight close atoms more heavily say much more about whether two structures are the same.','n#:Residues:150:20:800;e:Typical difference (Å):1:0.05:5;t:Residues in a badly placed tail (%):5:0:40;T:Error in that tail (Å):12:1:40;c:Your own cut-off for a good residue (Å):5:1:10;s#:Random seed:11:1:999',p=>{const r=rng(p.s),
 base=chain(p.n,'random',p.s),
 ntail=Math.round(p.n*p.t/100),
 moved=base.map((v,i)=>v.map(x=>x+(i>=p.n-ntail?p.T:p.e)*r.normal()/Math.sqrt(3))),
 rms=kabsch(base,moved),
 devs=base.map((v,i)=>Math.hypot(...v.map((x,k)=>x-moved[i][k]))),
 core=base.map((_,i)=>i).filter(i=>i<p.n-ntail),
 rmsCore=kabsch(core.map(i=>base[i]),core.map(i=>moved[i])),
 /* the counting measures of Zemla and of Zhang and Skolnick */
 gdt=mean([1,2,4,8].map(c=>100*devs.filter(v=>v<c).length/p.n)),
 d0=Math.max(.5,1.24*Math.cbrt(p.n-15)-1.8),
 tm=mean(devs.map(v=>1/(1+Math.pow(v/d0,2)))),
 lddt=(()=>{let ok=0,tot=0;for(let i=0;i<p.n;i++)for(let j=0;j<p.n;j++){if(Math.abs(i-j)<2)continue;
  const dr=Math.hypot(...base[i].map((x,k)=>x-base[j][k]));if(dr>15)continue;
  const dm=Math.hypot(...moved[i].map((x,k)=>x-moved[j][k])),dd=Math.abs(dr-dm);
  for(const t of [.5,1,2,4]){tot++;if(dd<t)ok++;}}
  return 100*ok/Math.max(1,tot);})(),
 hh=hist(devs,0,Math.max(...devs),30);
 return {metrics:[['Residues',p.n],['Root mean square deviation (Å)',rms],['Over the core only (Å)',rmsCore],['Residues in the tail',ntail],['GDT total score',gdt],['Residues within your cut-off (%)',100*devs.filter(v=>v<p.c).length/p.n],['d₀ for this length (Å)',d0],['TM score',tm],['Local score, lDDT (%)',lddt],['Same fold?',tm>.5?'yes':'no'],['Which number is misleading?',rms>1.3*rmsCore?'the overall deviation, because of the tail':'none here']],note:'The TM score divides by a length-dependent distance, so a score of 0.5 means the same fold whatever the size of the protein, while a deviation of three ångström means something quite different for a small domain and a large one. Local measures ignore how the rest of the molecule is placed and are the fairest way to score predicted models.',plots:[plot('Deviation along the chain','Residue','Deviation (Å)',[['Deviation',base.map((_,i)=>i+1),devs],['Overall value',[1,p.n],[rms,rms],'dash']],{ymin:0}),plot('Distribution of the deviations','Deviation (Å)','Residues',[['Residues',...step(hh.x,hh.y.map(v=>v*p.n*(hh.x[1]-hh.x[0])))],['Cut-off',[p.c,p.c],[0,Math.max(...hh.y)*p.n*(hh.x[1]-hh.x[0])],'dash']],{ymin:0})]};});
E('side-chain-accuracy','Getting the side chains right','','Backbones are predicted well; side chains are harder. Whether the first dihedral is right decides whether a model can say anything about chemistry.','b:Backbone error (Å):0.5:0.05:3;B:Buried residues (%):50:0:100;t:Side chain=Short (Ser, Thr, Val)|Medium (Leu, Asp, Asn)|Long (Lys, Arg, Glu)|Aromatic (Phe, Tyr, Trp);m:Method=Rotamer library|Prediction with coevolution|Rebuilt into density;n#:Residues:200:20:1000',p=>{const
 nchi={'Short (Ser, Thr, Val)':1,'Medium (Leu, Asp, Asn)':2,'Long (Lys, Arg, Glu)':4,'Aromatic (Phe, Tyr, Trp)':2}[p.t],
 /* the chance of the first dihedral being right, as reported for side-chain prediction */
 base={'Rotamer library':.78,'Prediction with coevolution':.85,'Rebuilt into density':.95}[p.m],
 buried=base*1.12,exposed=base*.8,
 chi1=Math.min(.99,(p.B/100*buried+(1-p.B/100)*exposed)*Math.exp(-Math.max(0,p.b-.5)/1.5)),
 chi12=chi1*Math.pow(.82,nchi-1),
 rmsdSide=1.1/chi1*.9,
 bs=lin(.05,3,120),cs=bs.map(x=>Math.min(.99,(p.B/100*buried+(1-p.B/100)*exposed)*Math.exp(-Math.max(0,x-.5)/1.5))),
 right=Math.round(p.n*chi1),
 use=chi1>.8;
 return {metrics:[['Side chain',p.t],['Dihedrals it has',nchi],['First dihedral correct (%)',100*chi1],['All dihedrals correct (%)',100*chi12],['Correct in '+p.n+' residues',right],['Side-chain deviation (Å)',rmsdSide],['Buried residues (%)',p.B],['Buried against exposed','buried side chains are predicted far better'],['Good enough for chemistry?',use?'yes, for most purposes':'no, rebuild the side chains in density']],note:'Buried side chains have few choices and are predicted well; those on the surface move and often have no single answer, so a low score there may mean the question was wrong. Each further dihedral along the chain is roughly another twenty percent chance of being wrong.',plots:[plot('Accuracy against the backbone error','Backbone error (Å)','First dihedral correct (%)',[['Accuracy',bs,cs.map(v=>100*v)],['Yours',[p.b,p.b],[0,100],'dash']],{ymin:0,ymax:100})]};});
E('complex-prediction','Predicting how two proteins meet','','Predicting a pair is harder than predicting each alone, because the interface must be right as well. A set of agreed measures says how close the answer is.','i:Interface area (Å²):1200:300:4000;c:Coevolution between the two chains (Nf):10:0:200;s:Same complex in the training data?=No|Yes;t:Type=Permanent complex|Transient complex|Antibody and antigen|Peptide and domain;n#:Models produced:5:1:25;e:Interface residues predicted correctly (%):60:5:100',p=>{const
 base={'Permanent complex':.72,'Transient complex':.45,'Antibody and antigen':.2,'Peptide and domain':.5}[p.t],
 boost=p.s==='Yes'?.25:0,
 coev=Math.min(.3,p.c/200*.3),
 area=Math.min(.15,(p.i-600)/4000*.15),
 q=Math.max(.02,Math.min(.95,base+boost+coev+area-.3*(1-p.e/100))),
 band=q>.8?'high quality':q>.49?'medium quality':q>.23?'acceptable':'wrong',
 best=1-Math.pow(1-q,p.n),
 cs=lin(0,200,120),qs=cs.map(C=>Math.max(.02,Math.min(.95,base+boost+Math.min(.3,C/200*.3)+area-.3*(1-p.e/100)))),
 ns=lin(1,25,25),bs=ns.map(N=>1-Math.pow(1-q,N));
 return {metrics:[['Type of complex',p.t],['Interface area (Å²)',p.i],['Coevolution between the chains, Nf',p.c],['Score of one model, DockQ',q],['Quality band',band],['Chance that one of '+p.n+' models is acceptable (%)',100*best],['Seen in the training data',p.s],['Hardest case','antibody and antigen, where no coevolution exists'],['Advice',q<.23?'look for coevolution between the chains, or use experimental restraints':'the prediction is usable as a starting point']],note:'Antibodies bind antigens they never evolved alongside, so no coevolution signal exists and prediction is much weaker there than for complexes that have been partners for a long time. Scores above about 0.23 are counted as acceptable and above 0.49 as medium quality.',plots:[plot('Score against coevolution between the chains','Coevolution, Nf','DockQ score',[['Score',cs,qs],['Acceptable above',[0,200],[.23,.23],'dash'],['Medium above',[0,200],[.49,.49],'dash'],['Yours',[p.c,p.c],[0,1],'dash']],{ymin:0,ymax:1}),plot('Chance of success against the number of models','Models produced','Chance that one is acceptable (%)',[['Chance',ns,bs.map(v=>100*v)]],{ymin:0,ymax:100})]};});
})();
