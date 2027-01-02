/* Structural Biology Academy — from intensities to a map. */
(()=>{'use strict';const {family,plot,map,lin,rng,fig,TAU}=QSeq,{K,lg,L10,lsq}=QSeq.ph,{mean,sd,hist,step,normCdf,quant}=QSeq.sg,{cell,f0,blob,sf,fft2,shift2}=QSeq.sb,PI=Math.PI;
const E=family('struct-phasing',{title:'Phases, Maps & Refinement',tag:'PHASING',blurb:'The phase problem, Patterson maps, heavy atoms, anomalous differences, molecular replacement, density modification, R factors and refinement.',model:'Maps are computed by discrete Fourier transforms of simulated structure factors on a grid. Phase errors, heavy-atom differences and refinement statistics follow the standard relations used in crystallography.'});
const grid=(N,objs,sig)=>{const z=new Float64Array(N*N);for(const [cx,cy,w] of objs)for(let i=0;i<N;i++)for(let j=0;j<N;j++){
 const dx=Math.min(Math.abs(i-cx),N-Math.abs(i-cx)),dy=Math.min(Math.abs(j-cy),N-Math.abs(j-cy));z[i*N+j]+=w*Math.exp(-(dx*dx+dy*dy)/(2*sig*sig));}return z;};
E('phase-problem','Why the phases matter more','','The detector measures how strong each wave is but not when it arrives. Mixing the strengths of one structure with the phases of another shows which half carries the picture.','N#:Grid points (power of two):64:32:128;n#:Atoms:6:2:30;m#:Atoms in the other structure:6:2:30;f:Phases taken from the other structure (%):100:0:100;e:Error added to the amplitudes (%):0:0:100;s#:Random seed:3:1:999',p=>{const r=rng(p.s),N=2**Math.round(Math.log2(p.N)),
 A=Array.from({length:p.n},()=>[r()*N,r()*N,1+r()]),B=Array.from({length:p.m},()=>[r()*N,r()*N,1+r()]),
 za=grid(N,A,N/40),zb=grid(N,B,N/40),
 F=(z)=>{const re=Float64Array.from(z),im=new Float64Array(N*N);fft2(re,im,N);return [re,im];},
 [ar,ai]=F(za),[br,bi]=F(zb),
 re=new Float64Array(N*N),im=new Float64Array(N*N);
 for(let i=0;i<N*N;i++){const Aa=Math.hypot(ar[i],ai[i])*(1+p.e/100*r.normal()),pa=Math.atan2(ai[i],ar[i]),pb=Math.atan2(bi[i],br[i]),
  ph=p.f/100*pb+(1-p.f/100)*pa;re[i]=Aa*Math.cos(ph);im[i]=Aa*Math.sin(ph);}
 fft2(re,im,N,true);
 const mix=shift2(re,N),orig=shift2(za,N),other=shift2(zb,N),
 cc=(x,y)=>{const mx=mean(Array.from(x)),my=mean(Array.from(y));let a=0,b=0,c=0;for(let i=0;i<x.length;i++){a+=(x[i]-mx)*(y[i]-my);b+=(x[i]-mx)**2;c+=(y[i]-my)**2;}return a/Math.sqrt(b*c);},
 ca=cc(mix,orig),cb=cc(mix,other),
 fs=lin(0,100,21),cs=fs.map(f=>{const R=new Float64Array(N*N),I=new Float64Array(N*N);
  for(let i=0;i<N*N;i++){const Aa=Math.hypot(ar[i],ai[i]),pa=Math.atan2(ai[i],ar[i]),pb=Math.atan2(bi[i],br[i]),ph=f/100*pb+(1-f/100)*pa;R[i]=Aa*Math.cos(ph);I[i]=Aa*Math.sin(ph);}
  fft2(R,I,N,true);return cc(shift2(R,N),orig);});
 return {metrics:[['Atoms in the first structure',p.n],['Atoms in the second',p.m],['Phases taken from the second (%)',p.f],['Map against the first structure (correlation)',ca],['Map against the second (correlation)',cb],['Which structure does the map show?',cb>ca?'the one that gave the phases':'the one that gave the amplitudes'],['Error put on the amplitudes (%)',p.e],['Share of other phases that halves the correlation (%)',fs.find((f,i)=>cs[i]<cs[0]/2)??'more than 100']],note:'A map built from one set of amplitudes and another set of phases shows the structure that supplied the phases. This is why solving a structure means finding phases, and why a model used for phasing can bias the map towards itself.',plots:[plot('How the map follows the phases','Phases taken from the other structure (%)','Correlation with the first structure',[['Correlation',fs,cs],['Zero',[0,100],[0,0],'dash']])],maps:[map('Map from mixed amplitudes and phases','y','x',lin(0,N,N),lin(0,N,N),mix,{}),map('The structure that gave the amplitudes','y','x',lin(0,N,N),lin(0,N,N),orig,{}),map('The structure that gave the phases','y','x',lin(0,N,N),lin(0,N,N),other,{})]};});
E('patterson-map','A map you can make without phases','','The transform of the intensities alone gives a map of every distance between atoms. With a few heavy atoms it can be read directly.','N#:Grid points (power of two):64:32:128;n#:Heavy atoms:3:1:8;l:Light atoms:30:0:400;z#:Atomic number of the heavy atom:34:16:80;e:Noise on the intensities (%):3:0:50;s#:Random seed:5:1:999',p=>{const r=rng(p.s),N=2**Math.round(Math.log2(p.N)),
 H=Array.from({length:p.n},()=>[r()*N,r()*N,p.z]),L=Array.from({length:p.l},()=>[r()*N,r()*N,7]),
 z=grid(N,[...H,...L],N/48),re=Float64Array.from(z),im=new Float64Array(N*N);fft2(re,im,N);
 const I=new Float64Array(N*N);for(let i=0;i<N*N;i++)I[i]=(re[i]*re[i]+im[i]*im[i])*(1+p.e/100*r.normal());
 I[0]=0;/* the origin peak is removed */
 const pr=Float64Array.from(I),pi=new Float64Array(N*N);fft2(pr,pi,N,true);
 const pat=shift2(pr,N),mx=Math.max(...pat),
 /* true difference vectors between the heavy atoms */
 vecs=[];for(let i=0;i<p.n;i++)for(let j=0;j<p.n;j++)if(i!==j)vecs.push([((H[i][0]-H[j][0])%N+N)%N,((H[i][1]-H[j][1])%N+N)%N]);
 const found=vecs.filter(([x,y])=>{const a=Math.round(x)%N,b=Math.round(y)%N;return pat[((a+N/2)%N)*N+((b+N/2)%N)]>.2*mx;}).length,
 peaks=Array.from(pat).filter(v=>v>.2*mx).length,
 nP=p.n*(p.n-1),
 ratio=(p.z*p.z*p.n)/(p.z*p.z*p.n+49*p.l);
 return {metrics:[['Heavy atoms',p.n],['Vectors between them (not counting the origin)',nP],['Vectors found in the map (%)',nP?100*found/nP:'one atom has no vectors'],['Grid points above one fifth of the highest',peaks],['Share of the scattering from the heavy atoms (%)',100*ratio],['Light atoms in the way',p.l],['Can the heavy atoms be found?',!nP?'nothing to find with a single atom':found/Math.max(1,nP)>.7?'yes, the vectors stand out':'no, too much other scattering'],['Peaks for n heavy atoms',p.n+'(' +p.n+' − 1) = '+nP]],note:'The Patterson function is the transform of the intensities, so it needs no phases at all. Every pair of atoms gives a peak at their difference vector, which means n atoms give n(n − 1) peaks away from the origin, and only a few heavy atoms can be unravelled by hand.',maps:[map('Patterson map (origin removed)','v','u',lin(-N/2,N/2,N),lin(-N/2,N/2,N),pat,{}),map('The structure itself','y','x',lin(0,N,N),lin(0,N,N),shift2(z,N),{})]};});
E('isomorphous-replacement','Phases from a heavy atom','','Soaking a heavy atom into the crystal changes every intensity a little. Those changes, measured carefully, give the phase of each reflection.','z#:Atomic number of the heavy atom:80:16:92;n#:Heavy atoms per molecule:1:1:8;M:Mass of the protein (kDa):25:5:500;e:Error on each measurement (%):3:0.1:20;i:Non-isomorphism (% change of the protein):1:0:20;d:Derivatives:1:1:4',p=>{const Natoms=p.M*1e3/110*7.8,/* atoms without hydrogen, 7.8 per residue of 110 Da */
 Fp=Math.sqrt(Natoms)*6.7,Fh=Math.sqrt(p.n)*p.z,
 /* the expected relative difference, after Crick and Magdoff */
 dF=Fh/Fp/Math.sqrt(2),
 noise=Math.sqrt(2)*p.e/100+p.i/100,
 ratio=dF/noise,
 errOne=Math.min(90,Math.atan(noise/Math.max(dF,1e-9))*180/PI/Math.sqrt(p.d)),
 /* a single derivative leaves two equally good phases, which averages to 2/π at best */
 fom=Math.max(.05,(p.d<2?2/PI:1)*Math.cos(errOne*PI/180)),phErr=Math.acos(fom)*180/PI,
 zs=lin(10,92,120),ds=zs.map(Z=>100*Math.sqrt(p.n/2)*Z/Fp),
 Ms=lg(5,500,120),dm=Ms.map(m=>100*Math.sqrt(p.n/2)*p.z/(Math.sqrt(m*1e3/110*7.8)*6.7)),
 ok=dF>noise;
 return {metrics:[['Atoms in the protein, without hydrogen',Natoms],['Typical protein structure factor',Fp],['Heavy-atom contribution',Fh],['Expected change in the amplitudes (%)',100*dF],['Noise and non-isomorphism together (%)',100*noise],['Signal over noise',ratio],['Derivatives used',p.d],['Mean phase error (°)',phErr],['Figure of merit',fom],['Will it work?',ok?'yes, the difference is above the noise':'no, use a heavier atom or a smaller crystal form']],note:'The rule of Crick and Magdoff says the relative change goes with the square root of the ratio of heavy-atom to protein scattering, so one mercury atom gives about twenty percent on a 25 kDa protein and about two on a ribosome. Non-isomorphism, meaning the crystal itself changed on soaking, is usually the larger problem.',plots:[plot('Signal against the heavy atom','Atomic number','Change in the amplitudes (%)',[['Expected change',zs,ds],['Noise level',[10,92],[100*noise,100*noise],'dash'],['Yours',[p.z,p.z],[0,Math.max(...ds)],'dash']],{ymin:0}),plot('Signal against the size of the protein','Mass (log₁₀ kDa)','Change in the amplitudes (%)',[['Expected change',Ms.map(L10),dm],['Noise level',[L10(5),L10(500)],[100*noise,100*noise],'dash']],{ymin:0})]};});
E('anomalous-scattering','Phases from absorption','','Near an absorption edge an atom scatters a little out of step with the others. Friedel’s law then breaks, and the small difference carries the phase.','a:Element=Selenium (K edge)|Sulfur (K edge)|Iron (K edge)|Bromine (K edge)|Platinum (L3 edge);n#:Anomalous atoms per molecule:4:1:40;M:Mass of the protein (kDa):30:5:500;e:Error on each measurement (%):1.5:0.1:10;m:Measurements per reflection:8:1:60;w:Wavelength=At the peak|At the inflection point|Remote|Far from the edge',p=>{const T={'Selenium (K edge)':[3.9,-8,12658],'Sulfur (K edge)':[.56,-1.5,2472],'Iron (K edge)':[3.4,-7.5,7112],'Bromine (K edge)':[3.8,-7.7,13474],'Platinum (L3 edge)':[9.5,-18,11564]}[p.a],
 sc={'At the peak':[1,.3],'At the inflection point':[.6,1],'Remote':[.5,.3],'Far from the edge':[.05,.05]}[p.w],
 fpp=T[0]*sc[0],fp=T[1]*sc[1],
 Natoms=p.M*1e3/110*7.8,Fp=Math.sqrt(Natoms)*6.7,
 /* Bijvoet difference, after Hendrickson */
 dano=Math.sqrt(2)*Math.sqrt(p.n)*fpp/Fp,
 ddisp=Math.sqrt(2)*Math.sqrt(p.n)*Math.abs(fp)/Fp,
 noise=p.e/100*Math.sqrt(2/p.m),
 ratio=dano/noise,
 ms=lin(1,60,60),rs=ms.map(m=>dano/(p.e/100*Math.sqrt(2/m))),
 need=ms.find((m,i)=>rs[i]>1.5),
 Ms=lg(5,500,120),dm=Ms.map(x=>100*Math.sqrt(2)*Math.sqrt(p.n)*fpp/(Math.sqrt(x*1e3/110*7.8)*6.7)),
 res=1.2*Math.sqrt(Fp/(Math.sqrt(p.n)*fpp))/1.4;
 return {metrics:[['Energy of the edge (eV)',T[2]],['f″ at this wavelength (electrons)',fpp],['f′ at this wavelength (electrons)',fp],['Bijvoet difference (%)',100*dano],['Dispersive difference between wavelengths (%)',100*ddisp],['Noise after '+p.m+' measurements (%)',100*noise],['Signal over noise',ratio],['Measurements needed for a clear signal',need??'more than 60'],['Will single-wavelength phasing work?',ratio>1.5?'yes':'no, measure more or choose a heavier atom']],note:'Selenium put into methionine is the usual choice, because one selenium per fifty to seventy residues gives a Bijvoet difference of a few percent at the peak wavelength. The difference is tiny, so the data must be measured many times, and from the same crystal, to beat the noise.',plots:[plot('Signal against how often each reflection is measured','Measurements per reflection','Signal over noise',[['Signal over noise',ms,rs],['A clear signal',[1,60],[1.5,1.5],'dash']],{ymin:0}),plot('Signal against the size of the protein','Mass (log₁₀ kDa)','Bijvoet difference (%)',[['Difference',Ms.map(L10),dm],['Noise',[L10(5),L10(500)],[100*noise,100*noise],'dash']],{ymin:0})]};});
E('molecular-replacement','Phasing with a model you already have','','If a similar structure is known, it can be placed in the new cell by searching for its orientation and position. How similar it must be is a question of fractions of an ångström.','i:Sequence identity to the model (%):35:10:100;n#:Residues:200:30:2000;c:Residues in the model (%):90:30:100;R:Resolution of the data (Å):2.5:1:6;m#:Molecules in the asymmetric unit:1:1:8;w:Wrong parts of the model trimmed?=No|Yes',p=>{const
 /* Chothia and Lesk: deviation grows as identity falls */
 cut=p.w==='Yes'?.85:1,/* what is trimmed is the part that fits worst */
 rms=.4*Math.exp(1.87*(1-p.i/100))*cut,
 frac=p.c/100*(p.w==='Yes'?.95:1),
 /* part of the fold that is still alike: about half at 20 % identity, nine tenths at 50 % (Chothia and Lesk) */
 core=x=>Math.max(.3,Math.min(1,.5+.4*(x-20)/30)),dev=x=>.4*Math.exp(1.87*(1-x/100))*cut,
 /* mean over the resolution sphere of exp(−b·s²/smax²) */
 ball=b=>{let s=0;for(let i=0;i<200;i++){const u=(i+.5)/200;s+=3*u*u*Math.exp(-b*u*u)/200;}return s;},
 /* σA² of one placed copy is (its share of the scattering) × exp(−4π²Δ²s²/3); the expected gain is Σσ_A⁴/2 over all unique reflections */
 refl=4*PI/3/p.R**3*p.n*p.m*110*2.4/2,
 gain=x=>refl/2*(frac*core(x)/p.m)**2*ball(8*PI*PI*dev(x)**2/(3*p.R*p.R)),
 sigA=Math.sqrt(frac*core(p.i)*ball(4*PI*PI*rms*rms/(3*p.R*p.R))),
 LLG=gain(p.i),Z=Math.sqrt(LLG),
 ok=Z>7,
 is=lin(10,100,120),rr=is.map(dev),
 zz=is.map(x=>Math.sqrt(gain(x))),
 Rstart=Math.max(.25,.55-.3*sigA);
 return {metrics:[['Expected coordinate difference (Å)',rms],['Share of the structure the model covers (%)',100*frac],['Quality of the model, σA (mean over the data)',sigA],['Translation score Z',Z],['Log-likelihood gain, roughly',LLG],['R factor expected after placing it (%)',100*Rstart],['Share of the fold that is still alike (%)',100*core(p.i)],['Identity needed for a clear solution (%)',is.find((x,i)=>zz[i]>7)??'more than 100'],['Will it work?',ok?'yes, the search should find it':'probably not, look for a closer model or use prediction']],note:'The relation of Chothia and Lesk between sequence identity and coordinate difference is why molecular replacement becomes hard below about thirty percent identity. Predicted models changed this: they often reach the accuracy of a thirty-five percent homologue even when no close relative is known.',plots:[plot('How the model deteriorates','Sequence identity (%)','Coordinate difference (Å)',[['Chothia and Lesk',is,rr],['Yours',[p.i,p.i],[0,Math.max(...rr)],'dash']],{ymin:0}),plot('Chance of finding the solution','Sequence identity (%)','Translation score Z',[['Z score',is,zz],['Usually a solution',[10,100],[7,7],'dash']],{ymin:0})]};});
E('density-modification','Improving a map with what you know','','A map always contains information that was not used: the solvent is flat, molecules in the cell are the same, the density cannot be negative. Pushing the map towards those facts improves the phases.','s:Solvent content (%):50:20:80;e:Starting phase error (°):60:10:88;n#:Cycles:15:1:60;c#:Copies of the molecule in the cell (averaging):1:1:12;r:Resolution (Å):2.8:1:5;h:Also flatten negative density?=Yes|No',p=>{const f=p.s/100,
 /* each cycle removes part of the error; averaging over copies helps as the square root */
 gain=(1-Math.exp(-2*f))*(p.h==='Yes'?1.15:1)*Math.sqrt(p.c)*0.35,
 errs=[p.e];for(let i=0;i<p.n;i++){const e=errs.at(-1);errs.push(Math.min(e,Math.max(12,e-gain*(e-15)*0.35)));}
 const fin=errs.at(-1),fom0=Math.cos(p.e*PI/180),fom=Math.cos(fin*PI/180),
 cc0=fom0*.9,cc=fom*.95,
 ss=lin(20,80,60),gs=ss.map(x=>{let e=p.e;for(let i=0;i<p.n;i++)e=Math.min(e,Math.max(12,e-(1-Math.exp(-2*x/100))*(p.h==='Yes'?1.15:1)*Math.sqrt(p.c)*.35*(e-15)*.35));return e;}),
 ok=fin<35;
 return {metrics:[['Solvent in the cell (%)',p.s],['Phase error at the start (°)',p.e],['Phase error at the end (°)',fin],['Figure of merit at the start',fom0],['Figure of merit at the end',fom],['Map correlation at the end',cc],['Copies averaged',p.c],['Cycles',p.n],['Is the map interpretable?',ok&&p.r<3.5?'yes, chains should be traceable':ok?'the phases are good, but the resolution is too low':'not yet, it needs better phases or more copies']],note:'Flattening the solvent works because half of a protein crystal is disordered water, which must be featureless. Averaging over several copies in the cell is even stronger, since each copy is an independent measurement of the same density, and together these methods can rescue phases that start out almost random.',plots:[plot('Phase error during the cycles','Cycle','Phase error (°)',[['Error',errs.map((_,i)=>i),errs],['Useful map',[0,p.n],[35,35],'dash']],{ymin:0,ymax:90}),plot('How much the solvent content helps','Solvent content (%)','Phase error at the end (°)',[['After '+p.n+' cycles',ss,gs],['Yours',[p.s,p.s],[0,90],'dash']],{ymin:0,ymax:90})]};});
E('map-quality','What a map looks like at each resolution','','Resolution decides what can be seen: at four ångström only the backbone, at three the shape of large side chains, at one and a half separate atoms and holes in rings.','d:Resolution (Å):2:0.8:6;B:Temperature factor (Å²):25:0:120;N#:Grid points (power of two):64:32:128;r:Distance between the two atoms (Å):1.5:0.8:3;e:Phase error (°):0:0:80;s#:Random seed:13:1:999',p=>{const r=rng(p.s),N=2**Math.round(Math.log2(p.N)),L=12,/* Å across the box */sc=N/L,
 at=[[N/2-p.r/2*sc,N/2,6],[N/2+p.r/2*sc,N/2,6],[N/2,N/2+2.5*sc,8],[N/2-2.5*sc,N/2-2*sc,7]],
 z=grid(N,at,.25*sc),re=Float64Array.from(z),im=new Float64Array(N*N);fft2(re,im,N);
 for(let i=0;i<N*N;i++){const h=(i/N|0),k=i%N,q=Math.hypot(h>N/2?h-N:h,k>N/2?k-N:k)/L;
  const cut=q>1/p.d?0:1,damp=Math.exp(-p.B*q*q/4),A=Math.hypot(re[i],im[i])*cut*damp,ph=Math.atan2(im[i],re[i])+p.e*PI/180*r.normal();
  re[i]=A*Math.cos(ph);im[i]=A*Math.sin(ph);}
 fft2(re,im,N,true);
 const mp=re,mx=Math.max(...mp),
 line=Array.from({length:N},(_,i)=>mp[i*N+Math.round(N/2)]),xs=lin(-L/2,L/2,N),
 i1=Math.round(N/2-p.r/2*sc),i2=Math.round(N/2+p.r/2*sc),mid=Math.round(N/2),
 pk=i=>mp[i*N+mid],v1=pk(i1),v2=pk(i2),vm=pk(mid),
 dip=1-vm/Math.max(1e-9,(v1+v2)/2),
 sep=dip>.2,need=(p.r/1.6-Math.sqrt(p.B/(8*PI*PI)))/.42,
 res=lin(.8,6,100),dips=res.map(D=>{/* resolution needed to split two atoms: Rayleigh-like */const w=.42*D+Math.sqrt(p.B/(8*PI*PI));const e=Math.exp(-((p.r/2)**2)/(2*w*w));return 1-e*2/(1+e);});
 return {metrics:[['Resolution (Å)',p.d],['Peak width in the map (Å)',.42*p.d+Math.sqrt(p.B/(8*PI*PI))],['Two atoms '+p.r+' Å apart',sep?'are resolved':'blur into one peak'],['Dip between them (% of the peak)',100*Math.min(1,Math.max(0,dip))],['Phase error (°)',p.e],['Height of the strongest peak',mx],['What can be seen',p.e>60?'little, the phases are too poor':p.d<1.3?'single atoms and holes in rings':p.d<2.5?'side chains and ordered water':p.d<3.5?'the fold and large side chains':p.d<4.5?'the backbone path':'only the shape of the molecule'],['Resolution needed to split them (Å)',need>.5?need:'none is enough: the atoms move too much']],note:'Resolution is a cut in reciprocal space, so a map at two ångström is the true density convoluted with a blurring function of about that width. Phase errors above roughly sixty degrees destroy the map even when the amplitudes are perfect.',plots:[plot('A line through the two atoms','Position (Å)','Density',[['Density',xs,line],['Zero',[-L/2,L/2],[0,0],'dash']])],maps:[map('The map','y (Å)','x (Å)',lin(-L/2,L/2,N),lin(-L/2,L/2,N),mp,{}),map('The true density','y (Å)','x (Å)',lin(-L/2,L/2,N),lin(-L/2,L/2,N),z,{})]};});
E('r-factors','R, R-free and overfitting','','A model can always be made to fit the data better by adding parameters. The only honest test is data that were never used in the refinement.','n#:Atoms:2000:100:20000;d:Resolution (Å):2:0.8:4;a:Cell edge (Å):60:20:200;m#:Symmetry operations:4:1:24;p:Parameters per atom:4:1:9;r:Restraints per atom:6:0:20;e:Error in the model (Å):0.3:0.01:2;f:Free set (%):5:1:20',p=>{const cl=cell(p.a,p.a,p.a),refl=4*PI/3/(p.d**3)*cl.V/p.m/2,
 par=p.n*p.p,rest=p.n*p.r,
 ratio=refl/par,eff=(refl+rest)/par,
 /* R grows with the coordinate error; overfitting lowers R but not R-free */
 Rfree=Math.min(.6,.05+.30*(1-Math.exp(-2.5*p.e))+.02*p.d),
 over=Math.max(0,.5*(1-Math.min(1,eff/3))),
 R=Math.max(.04,Rfree-.025-Rfree*over*.45),
 gap=Rfree-R,free=Math.round(refl*p.f/100),
 ds=lin(.8,4,80),rr=ds.map(D=>{const nr=4*PI/3/(D**3)*cl.V/p.m/2,e=(nr+rest)/par;return Math.max(0,.5*(1-Math.min(1,e/3)));}),
 ok=gap<.05;
 return {metrics:[['Unique reflections',refl],['Parameters refined',par],['Reflections per parameter',ratio],['With restraints counted',eff],['Reflections kept free',free],['R factor (%)',100*R],['R-free (%)',100*Rfree],['Gap between them (%)',100*gap],['Verdict',ok?'the gap is normal':'the gap is too large: the model is overfitted']],note:'The free set of Brünger is left out of refinement and used only for testing, which is why R-free hardly falls when parameters are added for their own sake. A rule of thumb is that the gap should stay below about five percent, and that each atom needs several reflections or a restraint to hold it.',plots:[plot('Overfitting against resolution','Resolution (Å)','How much R is pushed below R-free',[['Overfitting',ds,rr],['Your resolution',[p.d,p.d],[0,Math.max(...rr)],'dash']],{ymin:0,revx:true}),plot('R and R-free against the error in the model','Coordinate error (Å)','Percent',[['R-free',lin(.01,2,80),lin(.01,2,80).map(e=>100*Math.min(.6,.05+.30*(1-Math.exp(-2.5*e))+.02*p.d))],['R',lin(.01,2,80),lin(.01,2,80).map(e=>{const f=Math.min(.6,.05+.30*(1-Math.exp(-2.5*e))+.02*p.d);return 100*Math.max(.04,f-.025-f*over*.45);})]],{ymin:0})]};});
E('refinement','Fitting the model to the data','','Refinement moves atoms to fit the density while chemistry holds them together. The weight between the two is the whole art.','w:Weight on the data (relative):1:0.01:20;d:Resolution (Å):2:0.8:4;n#:Cycles:20:1:100;e:Starting error (Å):0.6:0.05:3;b:Bond restraint strength:1:0:10',p=>{const
 /* the data pull the model towards the truth but also towards the noise */
 pullD=.25*p.w/(1+p.w)*(2/p.d),pullR=.2*p.b/(1+p.b),noise=.08*p.w/(1+p.w)*(p.d/2),
 geoTarget=.006*Math.sqrt(p.w)*(p.d/2)/(1+.3*p.b),E=[p.e],G=[.03];
 for(let i=0;i<p.n;i++){const e=E.at(-1);E.push(Math.max(.02,e-pullD*e+noise*(1-Math.exp(-e))*0.4));G.push(G.at(-1)+(geoTarget-G.at(-1))*.3);}
 const fin=E.at(-1),geo=G.at(-1),
 R=Math.min(.6,.05+.30*(1-Math.exp(-2.5*fin))+.02*p.d),Rf=R+Math.max(.02,.02+.05*p.w/(1+p.w)*(p.d/2-.5)),
 ws=lg(.01,20,80),errAt=W=>{let e=p.e;for(let i=0;i<p.n;i++)e=Math.max(.02,e-.25*W/(1+W)*(2/p.d)*e+.08*W/(1+W)*(p.d/2)*(1-Math.exp(-e))*.4);return e;},fs=ws.map(errAt),
 best=(()=>{const i=fs.indexOf(Math.min(...fs));let a=Math.log(ws[Math.max(0,i-1)]),b=Math.log(ws[Math.min(79,i+1)]);for(let k=0;k<40;k++){const c=a+.382*(b-a),d=b-.382*(b-a);errAt(Math.exp(c))<errAt(Math.exp(d))?b=d:a=c;}return Math.exp((a+b)/2);})();
 return {metrics:[['Coordinate error at the start (Å)',p.e],['Coordinate error at the end (Å)',fin],['Bond length deviation at the end (Å)',geo],['Target bond deviation for this weight (Å)',geoTarget],['R factor (%)',100*R],['R-free (%)',100*Rf],['Best weight on the data',best],['Your weight',p.w],['Geometry',geo<.02?'normal':'strained, lower the weight on the data'],['Advice',p.w>best*3?'the weight is too high for this resolution':p.w<best/3?'the restraints are dominating':'the weight is about right']],note:'At high resolution the data can carry the model on their own; at low resolution the chemistry must do most of the work, otherwise the model fits noise and the bond lengths drift. The weight that gives the smallest error is usually the one that keeps the bond deviation near 0.01 ångström.',plots:[plot('Error during refinement','Cycle','Coordinate error (Å)',[['Error',E.map((_,i)=>i),E]],{ymin:0}),plot('Choosing the weight','log₁₀ weight on the data','Error at the end (Å)',[['Final error',ws.map(L10),fs],['Yours',[L10(p.w),L10(p.w)],[0,Math.max(...fs)],'dash']],{ymin:0}),plot('Geometry during refinement','Cycle','Bond deviation (Å)',[['Deviation',G.map((_,i)=>i),G],['Normal limit',[0,p.n],[.02,.02],'dash']],{ymin:0})]};});
E('model-bias','When the map only shows what you put in','','A map made with phases from a model tends to show that model, even where it is wrong. Difference maps and leaving parts out are the way to check.','e:Share of the model that is wrong (%):10:0:50;t:Map=2Fo − Fc|Fo − Fc|Omit map|Simulated annealing omit;s:Quality of the model, σA:0.8:0.2:0.99;r:Resolution (Å):2:0.8:4',p=>{const wrong=p.e/100,
 /* how strongly the wrong model shows up in the map */
 bias={'2Fo − Fc':1-p.s*.5,'Fo − Fc':.35*(1-p.s*.5),'Omit map':.25,'Simulated annealing omit':.08}[p.t],
 signal={'2Fo − Fc':1,'Fo − Fc':.5,'Omit map':.75,'Simulated annealing omit':.72}[p.t],
 shown=bias,real=signal*(1-wrong),
 peak=real/Math.max(bias,.01),
 diff=p.e>0?6*(1-bias)*(2/p.r)*Math.min(1,wrong*10):0,
 ts=['2Fo − Fc','Fo − Fc','Omit map','Simulated annealing omit'],
 bs=ts.map(t=>({'2Fo − Fc':1-p.s*.5,'Fo − Fc':.35*(1-p.s*.5),'Omit map':.25,'Simulated annealing omit':.08})[t]);
 return {metrics:[['Map used',p.t],['Wrong part of the model (%)',p.e],['How strongly the wrong model still appears',shown],['Real density of the true structure',real],['Ratio of true signal to bias',peak],['Height of a difference peak (σ)',diff],['Will the mistake be seen?',p.e===0?'there is no mistake to see':diff>3?'yes, the difference map shows it':'perhaps not, use an omit map with annealing'],['Best map for checking',p.e>5?'Simulated annealing omit':'Fo − Fc is enough']],note:'Phases from the model pull the map towards the model, which is why a wrongly placed side chain can keep its density for many cycles. Leaving a region out and shaking the rest with simulated annealing removes most of that memory, and a difference peak above three sigma is the usual threshold for believing a change.',plots:[plot('How much each map remembers the model','Map','Bias left',[['Bias',ts.map((_,i)=>i),bs,'bar']],{ymin:0,labels:ts})]};});
})();
