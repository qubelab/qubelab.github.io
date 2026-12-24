/* Structural Biology Academy — crystals and diffraction. */
(()=>{'use strict';const {family,plot,map,lin,rng,fig,TAU}=QSeq,{K,lg,L10,lsq}=QSeq.ph,{mean,sd,hist,step,quant}=QSeq.sg,{cell,f0,blob,sf,fft2,shift2}=QSeq.sb,PI=Math.PI;
const E=family('struct-crystals',{title:'Crystals & Diffraction',tag:'CRYSTALS',blurb:'Unit cells, Bragg’s law, systematic absences, structure factors, temperature factors, completeness, damage and twinning.',model:'Diffraction is computed from atoms placed in a unit cell with Cromer–Mann scattering factors, or from closed formulas where they exist. Doses, exposures and detector geometry use values typical of a synchrotron beamline.'});
E('unit-cells','Unit cells and what fits inside','','A crystal is one box repeated. How much protein that box can hold is fixed by its volume, and the rest is water, usually about half.','a:a (Å):78:5:1000;b:b (Å):78:5:1000;c:c (Å):37:5:1000;A:α (°):90:30:150;B:β (°):90:30:150;G:γ (°):90:30:150;n#:Symmetry-related copies in the cell:8:1:96;M:Mass of the molecule (kDa):14.3:0.1:3000;z#:Molecules per asymmetric unit:1:1:12',p=>{const cl=cell(p.a,p.b,p.c,p.A,p.B,p.G),V=cl.V,
 Vm=V/(p.n*p.z*p.M*1e3),solv=1-1.23/Vm,
 mols=p.n*p.z,prot=mols*p.M*1e3*1.66054e-24,/* g */dens=prot/(V*1e-24)/(1-solv),
 /* how many reflections to a resolution */refl=d=>4*PI/3/(d*d*d)*V/p.n/2,
 ds=lin(1,4,120),ns=ds.map(refl),
 ASU=V/p.n,
 vms=lin(1.6,5,120),sol=vms.map(v=>100*(1-1.23/v));
 return {metrics:[['Volume of the cell (Å³)',V],['Volume of one asymmetric unit (Å³)',ASU],['Molecules in the cell',mols],['Matthews coefficient Vm (Å³/Da)',Vm],['Solvent content (%)',100*solv],['Protein per cell (kDa)',mols*p.M],['Reflections to 2 Å',refl(2)],['Reflections to 1.5 Å',refl(1.5)],['Is the packing usual?',Vm>1.6&&Vm<4?'yes, a normal crystal':Vm<=1.6?'too tight, check the content':'very open, check the content']],note:'Most protein crystals have a Matthews coefficient between about 1.9 and 3.5 Å³ per dalton, which means 30 to 70 percent water. That water is what lets the molecules keep working inside the crystal and what makes the crystals so fragile.',plots:[plot('Solvent content against the Matthews coefficient','Vm (Å³/Da)','Water in the crystal (%)',[['Rule of Matthews',vms,sol],['Your crystal',[Vm,Vm],[0,80],'dash']],{ymin:0,ymax:80}),plot('Reflections needed','Resolution (Å)','Unique reflections',[['Unique reflections',ds,ns]],{ymin:0,revx:true})]};});
E('bragg-and-resolution','Bragg’s law and where the spots land','','Each set of lattice planes reflects at one angle. The shortest spacing you can reach sets the resolution, and it depends on the wavelength and on how far the detector sits.','l:Wavelength (Å):0.9795:0.3:3;a:Cell edge a (Å):78:5:500;D:Detector distance (mm):200:30:1500;s:Detector half-width (mm):210:20:500;d:Resolution asked for (Å):2:0.6:20;h#:Index h:4:0:40;k#:Index k:2:0:40;L#:Index l:1:0:40;c:Cell edge c (Å):37:5:500',p=>{const cl=cell(p.a,p.a,p.c),dhkl=cl.d(p.h,p.k,p.L),
 th=Math.asin(Math.min(1,p.l/(2*dhkl)))*180/PI,tth=2*th,
 edge=Math.atan(p.s/p.D)*180/PI,dmin=p.l/(2*Math.sin(Math.atan(p.s/p.D)/2)),
 rneed=p.D*Math.tan(2*Math.asin(p.l/(2*p.d))),
 ths=lin(.5,50,200),dd=ths.map(t=>p.l/(2*Math.sin(t*PI/360))),
 spots=lin(1,12,12).map(n=>[n,p.D*Math.tan(2*Math.asin(Math.min(.99,p.l/(2*p.a/n))))]),
 res=lin(.8,4,120),rr=res.map(d=>p.D*Math.tan(2*Math.asin(Math.min(.99,p.l/(2*d)))));
 return {metrics:[['Spacing of these planes (Å)',dhkl],['Scattering angle 2θ (°)',tth],['Spot lands at (mm from the beam)',p.D*Math.tan(tth*PI/180)],['Highest angle the detector sees (°)',edge],['Best resolution at the corner-free edge (Å)',dmin],['For '+p.d+' Å the spot sits at (mm)',rneed],['Is that resolution on the detector?',rneed<p.s?'yes':'no, move the detector closer'],['Detector distance for '+p.d+' Å at the edge (mm)',p.s/Math.tan(2*Math.asin(Math.min(.99,p.l/(2*p.d))))]],note:'Bragg’s law is the whole geometry: longer wavelengths push the spots outwards, so a shorter wavelength or a closer detector is needed for high resolution. Moving the detector closer also makes neighbouring spots harder to separate.',plots:[plot('Resolution against angle','Scattering angle 2θ (°)','Resolution (Å)',[['Bragg’s law',ths,dd],['Your reflection',[tth,tth],[0,10],'dash']],{ymin:0,ymax:10}),plot('Where a resolution lands on the detector','Resolution (Å)','Distance from the beam (mm)',[['Position',res,rr],['Edge of the detector',[.8,4],[p.s,p.s],'dash']],{ymin:0,revx:true})]};});
E('systematic-absences','Missing reflections give the symmetry','','Screw axes and centred lattices make whole classes of reflections vanish. Reading which ones are missing is how the space group is found.','g:Lattice and screw axes=P 2₁ 2₁ 2₁|P 2₁|C 2|P 1|I 4|F 2 2 2|P 6₃;n#:Reflections along each axis:12:4:40;i:Noise on a missing reflection (% of the mean):2:0:50;s#:Random seed:3:1:999',p=>{const r=rng(p.s),
 rules={'P 2₁ 2₁ 2₁':{ax:h=>h%2===0,cen:()=>true,name:'h00, 0k0, 00l odd are absent'},
  'P 2₁':{ax:(h,which)=>which!=='b'||h%2===0,cen:()=>true,name:'0k0 odd is absent'},
  'C 2':{ax:()=>true,cen:(h,k)=>(h+k)%2===0,name:'h + k odd is absent'},
  'P 1':{ax:()=>true,cen:()=>true,name:'nothing is absent'},
  'I 4':{ax:()=>true,cen:(h,k,l)=>(h+k+l)%2===0,name:'h + k + l odd is absent'},
  'F 2 2 2':{ax:()=>true,cen:(h,k,l)=>(h%2===k%2)&&(k%2===l%2),name:'mixed parities are absent'},
  'P 6₃':{ax:(l)=>l%2===0,cen:()=>true,name:'00l odd is absent'}}[p.g],
 N=p.n,axes=['a','b','c'],
 rows=axes.map((A,ai)=>{const vals=[];for(let n=1;n<=Math.min(8,N);n++){const hkl=[0,0,0];hkl[ai]=n;
   const present=rules.cen(...hkl)&&(p.g==='P 2₁'?rules.ax(n,A):rules.ax(n)),
   I=present?100*(.4+r()):p.i*r();vals.push(I);}return [A+'-axis (0 0 n)',vals];}),
 general=[];let miss=0,tot=0;
 for(let h=0;h<=N;h++)for(let k=0;k<=N;k++)for(let l=0;l<=N;l++){if(!h&&!k&&!l)continue;tot++;if(!rules.cen(h,k,l))miss++;}
 const grid=new Float64Array((2*N+1)*(2*N+1));
 for(let h=-N;h<=N;h++)for(let k=-N;k<=N;k++){const ok=rules.cen(h,k,0)&&(h||k);grid[(h+N)*(2*N+1)+(k+N)]=ok?Math.exp(-(h*h+k*k)/(N*N))*(0.3+r()):0;}
 return {metrics:[['Rule for this lattice',rules.name],['Reflections in the l = 0 layer',((2*N+1)**2-1)],['Of them absent by centring (%)',100*miss/tot],['Axial reflections checked',3*Math.min(8,N)],['Strongest axial reflection that should be absent (% of the mean)',p.i],['Can the screw axis be seen?',p.i<20?'yes, the odd reflections are clearly weaker':'no, the noise hides them'],['Asymmetric unit of the data (fraction)',p.g==='P 1'?1:p.g==='P 2₁'||p.g==='C 2'?.5:.25]],note:'Centring removes a fixed share of all reflections, while a screw axis removes only reflections along one line, so one needs good data on a few axial reflections to see it. A weak measurement that should be exactly zero is the usual reason for a wrong space group.',plots:[plot('Axial reflections','Index n','Intensity (% of the mean)',[...rows.map(([n,v])=>[n,v.map((_,i)=>i+1),v,'bar'])],{ymin:0})],maps:[map('The l = 0 layer of the reciprocal lattice','k','h',lin(-N,N,2*N+1),lin(-N,N,2*N+1),grid,{})]};});
E('structure-factors','Adding up the waves from every atom','','Each atom sends out a wave. Their sum, with the right phases, is the structure factor, and its square is what the detector counts.','n#:Atoms in the cell:400:2:4000;a:Cell edge (Å):40:10:300;B:Temperature factor B (Å²):20:0:150;m#:Reflections along each index:8:2:16;h#:Heavy atom added? 0 = none, else its atomic number:0:0:80;c:Atoms clustered into a molecule (%):0:0:100;s#:Random seed:7:1:999',p=>{const r=rng(p.s),cl=cell(p.a,p.a,p.a),
 els=[],frac=[];const mix=[['C',.52],['N',.15],['O',.22],['S',.01]];
 for(let i=0;i<p.n;i++){let u=r(),el='C';for(const [e,w] of mix){if(u<w){el=e;break;}u-=w;}els.push(el);
  if(r()<p.c/100){/* inside a compact molecule in the middle of the cell */const R=p.a/5;let x,y,z,d;do{x=(2*r()-1)*R;y=(2*r()-1)*R;z=(2*r()-1)*R;d=Math.hypot(x,y,z);}while(d>R);frac.push([.5+x/p.a,.5+y/p.a,.5+z/p.a]);}
  else frac.push([r(),r(),r()]);}
 if(p.h>0)els[0]=p.h>60?'HG':p.h>30?'SE':'FE';
 const F=[];
 for(let h=-p.m;h<=p.m;h++)for(let k=-p.m;k<=p.m;k++)for(let l=0;l<=p.m;l++){if(!h&&!k&&!l)continue;
  const [re,im]=sf(h,k,l,frac,els,p.B,cl);F.push({h,k,l,A:Math.hypot(re,im),I:re*re+im*im,ph:Math.atan2(im,re)*180/PI,d:cl.d(h,k,l),s2:cl.dstar2(h,k,l)/4});}
 const Is=F.map(f=>f.I),mI=mean(Is),ratio=mean(Is.map(v=>v*v))/(mI*mI),
 big=[...F].sort((a,b)=>b.A-a.A)[0],amps=F.map(f=>f.A),mA=mean(amps),
 /* Wilson plot: mean intensity in shells of s², divided by the sum of the squared scattering factors */
 nb=10,s2max=Math.max(...F.map(f=>f.s2)),
 sh=Array.from({length:nb},(_,b)=>{const lo=b*s2max/nb,hi=(b+1)*s2max/nb,sel=F.filter(f=>f.s2>=lo&&f.s2<hi);
  if(!sel.length)return null;const s2=(lo+hi)/2,Sf=els.reduce((t,e)=>t+f0(e,Math.sqrt(s2))**2,0);
  return [s2,Math.log(mean(sel.map(f=>f.I))/Sf)];}).filter(Boolean),
 fit=lsq([sh.map(()=>1),sh.map(v=>v[0])],sh.map(v=>v[1])),Bfit=-fit[1]/2,
 hh=hist(amps.map(v=>v/mA),0,4,40),
 wil=hh.x.map(x=>100*2*x*Math.exp(-x*x*PI/4)*PI/4*(hh.x[1]-hh.x[0])*2/Math.sqrt(PI)*Math.sqrt(PI)/2);
 return {metrics:[['Reflections computed',F.length],['Mean amplitude',mA],['⟨I²⟩/⟨I⟩² (2 for data without twinning)',ratio],['Strongest reflection',big.h+' '+big.k+' '+big.l],['Its amplitude relative to the mean',big.A/mA],['Phase of that reflection (°)',big.ph],['Temperature factor from the Wilson plot (Å²)',Bfit],['Temperature factor entered (Å²)',p.B],['Heavy atom',p.h?'yes, one atom with Z = '+p.h:'none'],['Share of the intensity from the heavy atom (%)',p.h?100*p.h*p.h/(p.h*p.h+els.length*36):0]],note:'Amplitudes of randomly placed atoms follow the distribution of Wilson, so the ratio of the mean square intensity to the square of the mean intensity is close to two. The slope of the Wilson plot gives the overall temperature factor without knowing where any atom sits.',plots:[plot('Distribution of amplitudes','Amplitude / mean','Reflections (%)',[['Computed',...step(hh.x,hh.y.map(v=>100*v*(hh.x[1]-hh.x[0])))],['Wilson',hh.x,hh.x.map(x=>100*(PI/2)*x*Math.exp(-PI*x*x/4)*(hh.x[1]-hh.x[0])),'dash']],{ymin:0}),plot('Wilson plot','sin²θ/λ² (1/Å²)','ln(⟨I⟩ / Σf²)',[['Shells',sh.map(v=>v[0]),sh.map(v=>v[1]),'dots'],['Straight line',[0,s2max],[fit[0],fit[0]+fit[1]*s2max],'dash']]),plot('Mean intensity against resolution','Resolution (Å)','Mean intensity',[['Shells',sh.map(v=>1/(2*Math.sqrt(v[0]))),sh.map(v=>Math.exp(v[1])),'bar']],{ymin:0,revx:true})]};});
E('temperature-factors','How movement blurs the picture','','Atoms vibrate and parts of a molecule move. Both spread the electron density and weaken the high-resolution data, and both are described by the temperature factor.','B:Temperature factor B (Å²):25:0:200;d:Resolution (Å):2:0.5:6;r:Distance between two atoms (Å):1.4:0.8:4;q:Share of the molecule that is disordered (%):0:0:60;Q:Its temperature factor (Å²):90:10:400',p=>{const u=Math.sqrt(p.B/(8*PI*PI)),
 s=1/(2*p.d),fall=Math.exp(-2*p.B*s*s),
 width=x=>Math.exp(-4*PI*PI*x*x/(p.B+8)),/* width of a density peak */
 xs=lin(-2.5,2.5,300),
 sig=Math.sqrt(p.B/(8*PI*PI)+p.d*p.d/50),
 den=x=>Math.exp(-x*x/(2*sig*sig)),
 two=xs.map(x=>den(x-p.r/2)+den(x+p.r/2)),
 dip=1-Math.max(...[0].map(()=>den(p.r/2)*2))/Math.max(...two),
 Bs=lin(0,200,120),
 ms=Bs.map(B=>Math.sqrt(B/(8*PI*PI))),
 res=lin(.8,5,120),fs=res.map(D=>100*Math.exp(-2*p.B/(4*D*D))),
 mix=(1-p.q/100)*Math.exp(-2*p.B*s*s)+p.q/100*Math.exp(-2*p.Q*s*s),
 Beff=-Math.log(mix)/(2*s*s);
 return {metrics:[['Typical movement of an atom (Å)',u],['Intensity left at '+p.d+' Å (%)',100*fall],['Width of a density peak (Å)',2.355*sig],['Two atoms '+p.r+' Å apart',p.r>2.2*sig?'are separated':'blur into one'],['Resolution needed to separate them (Å)',Math.sqrt(Math.max(.01,(p.r/2.2)**2-p.B/(8*PI*PI))*50)],['Effective temperature factor with the disordered part (Å²)',Beff],['Intensity at '+p.d+' Å with disorder (%)',100*mix],['B of a very well ordered structure (Å²)',10]],note:'The temperature factor mixes real vibration with static disorder between molecules in the crystal, and the two cannot be told apart from one data set. A disordered loop keeps a high value and often disappears from the map altogether.',plots:[plot('Density of two atoms','Position (Å)','Electron density',[['Sum',xs,two],['Atom 1',xs,xs.map(x=>den(x-p.r/2)),'dash'],['Atom 2',xs,xs.map(x=>den(x+p.r/2)),'dash']],{ymin:0}),plot('Loss of intensity with resolution','Resolution (Å)','Intensity left (%)',[['Falloff',res,fs],['Your resolution',[p.d,p.d],[0,100],'dash']],{ymin:0,ymax:100,revx:true}),plot('Movement against the temperature factor','B (Å²)','Root mean square movement (Å)',[['√(B/8π²)',Bs,ms],['Yours',[p.B,p.B],[0,Math.max(...ms)],'dash']],{ymin:0})]};});
E('data-completeness','Counting the data you actually have','','A data set is judged by how complete it is, how often each reflection was measured and how strong the weakest shell still is. These three decide what can be done with it.','d:Resolution limit (Å):1.8:0.7:5;a:Cell edge (Å):78:20:400;n#:Symmetry operations:8:1:48;w:Wedge of data collected (°):180:5:360;o:Oscillation per image (°):0.2:0.05:2;e:Exposure per image (s):0.1:0.005:10;f:Flux (photons/s), log₁₀:12:9:14;B:Overall temperature factor (Å²):25:0:150;s#:Shells:10:3:20',p=>{const cl=cell(p.a,p.a,p.a),V=cl.V,
 uniq=4*PI/3/(p.d**3)*V/p.n/2,
 images=p.w/p.o,total=uniq*p.n*2*Math.min(1,p.w/360)*1,
 mult=Math.max(1,total/uniq*Math.min(1,p.w/(360/Math.max(1,p.n/2)))),
 comp=Math.min(100,100*Math.min(1,p.w/(180/Math.max(1,p.n/4)))),
 shells=Array.from({length:p.s},(_,i)=>{const lo=p.d*((p.s/(p.s-i))**(1/3)),hi=i?p.d*((p.s/(p.s-i+1))**(1/3)):1e9,
  dmid=(Math.min(hi,20)+lo)/2,s2=1/(4*dmid*dmid),
  I=1e4*Math.exp(-2*p.B*s2)*p.e*10**(p.f-12),sig=Math.sqrt(I+25),
  return0=I/sig;return {lo,dmid,ios:I/sig,comp:comp*(1-.02*i),rmerge:100*.3/Math.max(.5,I/sig)};}),
 cut=shells.find(s=>s.ios<2),
 dose=10**p.f*p.e*images*1.6e-16/1e-9;
 return {metrics:[['Unique reflections',uniq],['Images collected',images],['Multiplicity (how often each was measured)',mult],['Completeness (%)',comp],['Resolution where I/σ falls below 2 (Å)',cut?cut.dmid:'better than '+p.d],['I/σ in the outer shell',shells.at(-1).ios],['R-merge in the outer shell (%)',shells.at(-1).rmerge],['Total exposure (s)',p.e*images],['Is the wedge long enough?',comp>95?'yes':'no, collect a wider wedge']],note:'Completeness depends on the symmetry: a cubic crystal needs only a few degrees of rotation, while a crystal with no symmetry needs a full half turn. Multiplicity averages away errors, so weak data measured many times can still be useful.',plots:[plot('Signal by shell','Resolution (Å)','I/σ',[['I/σ',shells.map(s=>s.dmid),shells.map(s=>s.ios)],['Usual cut at 2',[p.d,Math.min(20,shells[0].dmid)],[2,2],'dash']],{ymin:0,revx:true}),plot('R-merge by shell','Resolution (Å)','R-merge (%)',[['R-merge',shells.map(s=>s.dmid),shells.map(s=>s.rmerge)]],{ymin:0,revx:true})]};});
E('crystal-radiation-damage','How long a crystal survives the beam','','X-rays destroy what they measure. The dose a crystal can take before it loses half its high-resolution data is roughly the same for all protein crystals.','f:Flux (photons/s), log₁₀:12:9:14;b:Beam size (µm):50:1:500;x:Crystal size (µm):50:1:500;e:Exposure per image (s):0.1:0.005:10;n#:Images:900:10:7200;T:Temperature=100 K (frozen)|293 K (room temperature);l:Wavelength (Å):0.9795:0.5:2;d:Resolution wanted (Å):2:0.8:5',p=>{const A=PI*(p.b/2*1e-4)**2,/* cm² */mu=.2,/* 1/mm, absorption of protein at 1 Å */
 Ephoton=12398/p.l*1.602e-19,/* J */
 vol=(p.x*1e-4)**3,mass=vol*1.35,/* g */
 absorbed=10**p.f*p.e*Ephoton*(1-Math.exp(-mu*p.x*1e-3))*Math.min(1,(p.x/p.b)**2>1?1:1),
 dosePer=absorbed/(mass*1e-3),/* Gy per image */
 limit=p.T==='100 K (frozen)'?2e7:3e5,
 total=dosePer*p.n,imgs=limit/dosePer,
 T=lin(0,Math.max(1,p.n),200),dose=T.map(i=>dosePer*i),
 decay=dose.map(D=>100*Math.exp(-Math.log(2)*D/limit)),
 dres=dose.map(D=>p.d*(1+.5*D/limit)),
 ok=total<limit;
 return {metrics:[['Dose per image (Gy)',dosePer],['Total dose (MGy)',total/1e6],['Half-dose limit (MGy)',limit/1e6],['Images before half the signal is gone',imgs],['Signal left at the end (%)',100*Math.exp(-Math.log(2)*total/limit)],['Resolution at the end (Å)',p.d*(1+.5*total/limit)],['Crystals needed for a full data set',Math.max(1,p.n/Math.max(1,imgs))],['Within the limit?',ok?'yes':'no, split the data over several crystals or spread the beam']],note:'The limit of about 20 to 30 megagrays at 100 K is the one named after Henderson and refined by Owen and colleagues. At room temperature a crystal takes roughly a hundred times less, which is why nearly all data are collected frozen.',plots:[plot('Signal against dose','Dose (MGy)','High-resolution signal left (%)',[['Decay',dose.map(v=>v/1e6),decay],['Half-dose limit',[limit/1e6,limit/1e6],[0,100],'dash']],{ymin:0,ymax:100}),plot('Resolution lost during the run','Image','Resolution (Å)',[['Resolution',T,dres]],{rev:true})]};});
E('diffraction-image','A diffraction pattern from a lattice','','The crystal says where the spots are, the molecule says how strong they are. Both are in one picture.','n#:Atoms in the molecule:40:1:400;R:Size of the molecule (Å):8:1:40;a:Cell edge (Å):30:8:200;c#:Cells across the crystal:8:2:16;N#:Grid points (rounded to a power of two):256:64:512;B:Temperature factor (Å²):15:0:150;o:Disorder of the lattice (% of the cell):0:0:20;s#:Random seed:11:1:999',p=>{const r=rng(p.s),N=2**Math.round(Math.log2(p.N)),
 L=p.a*p.c,sc=N/L,re=new Float64Array(N*N),im=new Float64Array(N*N),{els,xyz}=blob(p.n,p.R,p.s);
 for(let i=0;i<p.c;i++)for(let j=0;j<p.c;j++){const jx=p.o/100*p.a*r.normal(),jy=p.o/100*p.a*r.normal();
  for(let k=0;k<xyz.length;k++){const x=i*p.a+p.a/2+xyz[k][0]+jx,y=j*p.a+p.a/2+xyz[k][1]+jy,
   ix=((Math.round(x*sc)%N)+N)%N,iy=((Math.round(y*sc)%N)+N)%N;re[ix*N+iy]+=QSeq.sb.Z(els[k]);}}
 const [fr,fi]=fft2(re.slice(),im.slice(),N),I=new Float64Array(N*N);
 for(let i=0;i<N*N;i++){const h=(i/N|0),k=i%N,q=Math.hypot(h>N/2?h-N:h,k>N/2?k-N:k)/L;I[i]=(fr[i]*fr[i]+fi[i]*fi[i])*Math.exp(-2*p.B*q*q/4);}
 const sI=shift2(I,N),cenI=sI[(N/2)*N+N/2],mx=Math.max(...Array.from(sI).filter((v,i)=>i!==(N/2)*N+N/2)),
 lgI=Array.from(sI,v=>Math.log10(1+v/Math.max(mx,1e-9)*1e3)),den=shift2(re,N),
 /* intensity on the lattice points against the space between them */
 onSpot=[],offSpot=[];for(let i=0;i<N;i++)for(let j=0;j<N;j++){const h=i-N/2,k=j-N/2;
  ((h%p.c===0)&&(k%p.c===0)?onSpot:offSpot).push(sI[i*N+j]);}
 const prof=[],nb=40,cenp=N/2;const ring=[];for(let i=0;i<N;i++)for(let j=0;j<N;j++)ring.push([Math.hypot(i-cenp,j-cenp),sI[i*N+j]]);
 for(let b=0;b<nb;b++){const sel=ring.filter(v=>v[0]>=b*N/2/nb&&v[0]<(b+1)*N/2/nb);prof.push(sel.length?mean(sel.map(v=>v[1])):0);}
 const qs=Array.from({length:nb},(_,b)=>(b+.5)*N/2/nb/L),
 spots=Array.from(sI).filter(v=>v>mx*.05).length;
 return {metrics:[['Grid points',N+' × '+N],['Crystal (Å across)',L],['Spacing of the spots (1/Å)',1/p.a],['Spots above 5 % of the strongest',spots],['Highest resolution on this grid (Å)',2*L/N],['Width of a spot (1/Å)',1/L],['Mean intensity on the lattice points',mean(onSpot)],['Mean intensity between them',mean(offSpot)],['Intensity in the spots (% of the total)',100*onSpot.reduce((t,v)=>t+v,0)/Math.max(1e-9,onSpot.reduce((t,v)=>t+v,0)+offSpot.reduce((t,v)=>t+v,0))],['What the disorder does',p.o>3?'spots fade and a diffuse background grows':'the pattern stays sharp']],note:'The spots sit on the reciprocal lattice, so their spacing is one over the cell edge and their width one over the size of the crystal. Their strengths follow the transform of a single molecule, and disorder moves intensity out of the spots into a smooth background.',plots:[plot('Mean intensity against resolution','1/d (1/Å)','Mean intensity',[['Radial average',qs,prof]],{ymin:0})],maps:[map('Diffraction pattern (logarithmic)','1/d along k (1/Å)','1/d along h (1/Å)',lin(-N/2/L,N/2/L,N),lin(-N/2/L,N/2/L,N),lgI,{}),map('The crystal projected','y (Å)','x (Å)',lin(0,L,N),lin(0,L,N),den,{})]};});
E('laue-symmetry','Symmetry in the data','','The diffraction pattern always has a centre of symmetry, and the crystal adds its own. Together they say how much of reciprocal space must be measured.','g:Crystal class=Orthorhombic (mmm)|Triclinic (1)|Monoclinic (2/m)|Tetragonal (4/m)|Tetragonal (4/mmm)|Trigonal (-3)|Hexagonal (6/mmm)|Cubic (m-3m);a:Error on each measurement (%):5:0.1:50;n#:Unique reflections:20000:100:500000;f:Anomalous signal (%):0:0:20;s#:Random seed:13:1:999',p=>{const r=rng(p.s),
 T={'Triclinic (1)':[1,'1','P1'],'Monoclinic (2/m)':[2,'2/m','P2₁'],'Orthorhombic (mmm)':[4,'mmm','P2₁2₁2₁'],'Tetragonal (4/m)':[4,'4/m','P4₁'],'Tetragonal (4/mmm)':[8,'4/mmm','P4₃2₁2'],'Trigonal (-3)':[3,'-3','P3₁'],'Hexagonal (6/mmm)':[12,'6/mmm','P6₃22'],'Cubic (m-3m)':[24,'m-3m','P4₃32']}[p.g],
 mult=T[0]*2,/* including the centre of symmetry of the pattern */
 asu=1/mult,
 obs=p.n*Math.min(mult,8),
 /* R-merge grows with the error and falls with multiplicity */
 Rm=p.a/100*Math.sqrt(2)*100/Math.sqrt(Math.min(mult,8)),
 Rpim=Rm/Math.sqrt(Math.max(1,Math.min(mult,8)-1)),
 CC=1/(1+(p.a/100)**2*2),
 bij=p.f>0&&T[1]!=='1'?'Friedel pairs differ, keep them apart':'Friedel pairs can be merged',
 ns=lin(1,24,24),rs=ns.map(m=>p.a/100*Math.sqrt(2)*100/Math.sqrt(m)),ps=ns.map(m=>p.a/100*Math.sqrt(2)*100/Math.sqrt(m)/Math.sqrt(Math.max(1,m-1)));
 return {metrics:[['Laue class',T[1]],['A space group in this class',T[2]],['Symmetry-related copies of each reflection',T[0]],['With Friedel’s law',mult],['Fraction of reciprocal space to measure',asu],['Measurements for '+p.n+' unique reflections',obs],['R-merge expected (%)',Rm],['R-pim, which falls with multiplicity (%)',Rpim],['Anomalous data',bij]],note:'R-merge grows with multiplicity even though the merged data get better, which is why R-pim and the correlation between half data sets are now preferred. Friedel’s law breaks only when atoms absorb at the wavelength used, and that small difference is what carries the phase information.',plots:[plot('How the merging numbers depend on multiplicity','Measurements per reflection','Percent',[['R-merge',ns,rs],['R-pim',ns,ps],['Your multiplicity',[Math.min(mult,8),Math.min(mult,8)],[0,Math.max(...rs)],'dash']],{ymin:0})]};});
E('powder-pattern','Rings instead of spots','','Many small crystals in all orientations turn every spot into a ring. The positions still give the cell, and the width gives the size of the crystals.','a:Cell edge (Å):10:3:60;l:Wavelength (Å):1.5406:0.3:3;L:Crystal size (nm):50:1:1000;m:Extra broadening (° 2θ):0.05:0:1;t:Largest angle (° 2θ):90:20:160;c:Lattice=Primitive|Body-centred|Face-centred;n:Noise (% of the strongest peak):1:0:20;s#:Random seed:17:1:999',p=>{const r=rng(p.s),refl=[];
 for(let h=0;h<=8;h++)for(let k=0;k<=8;k++)for(let l=0;l<=8;l++){const q=h*h+k*k+l*l;if(!q)continue;
  if(p.c==='Body-centred'&&(h+k+l)%2)continue;
  if(p.c==='Face-centred'&&!((h%2===k%2)&&(k%2===l%2)))continue;
  const d=p.a/Math.sqrt(q),sn=p.l/(2*d);if(sn>=1)continue;const tt=2*Math.asin(sn)*180/PI;if(tt>p.t)continue;
  const e=refl.find(v=>Math.abs(v.q-q)<1e-9);if(e)e.m++;else refl.push({q,d,tt,m:1,hkl:[h,k,l]});}
 refl.sort((a,b)=>a.tt-b.tt);
 const sch=(tt)=>.9*p.l*180/PI/(p.L*10*Math.cos(tt*PI/360)),
 xs=lin(5,p.t,900),
 y=xs.map(x=>{let s=0;for(const R of refl){const w=Math.hypot(sch(R.tt),p.m)/2.355;s+=R.m*Math.exp(-(((x-R.tt)/w)**2)/2)/(1+R.tt/50);}return s;}),
 mx=Math.max(...y),yn=y.map(v=>100*v/mx+p.n*r.normal()),
 first=refl[0],
 fwhm=sch(first.tt);
 return {metrics:[['Rings in this range',refl.length],['First ring at 2θ (°)',first.tt],['Its indices',first.hkl.join(' ')],['Its multiplicity',first.m],['Spacing of the first ring (Å)',first.d],['Width from the crystal size (° 2θ)',fwhm],['Total width of the first peak (° 2θ)',Math.hypot(fwhm,p.m)],['Crystal size from the width (nm)',.9*p.l*180/PI/(Math.hypot(fwhm,p.m)*Math.cos(first.tt*PI/360))/10],['Can the first two rings be told apart?',refl.length>1&&(refl[1].tt-refl[0].tt)>Math.hypot(fwhm,p.m)?'yes':'no, they overlap']],note:'The equation of Scherrer links the width of a ring to the size of the crystals, and it is only useful below about one hundred nanometres. Centred lattices remove whole rings, which is the quickest way to tell the three cubic lattices apart.',plots:[plot('Powder pattern','2θ (°)','Intensity (% of the strongest)',[['Pattern',xs,yn]],{ymin:0}),plot('Where the rings sit','2θ (°)','Multiplicity',[['Rings',refl.map(v=>v.tt),refl.map(v=>v.m),'stick']],{ymin:0})]};});
E('twinning','Two crystals in one','','A twinned crystal looks like one crystal but the data are a mixture of two orientations. The statistics of the intensities give it away before the structure is ever solved.','f:Twin fraction:0.5:0:0.5;n#:Reflections:20000:200:200000;R:Resolution (Å):2:0.8:4;p:Pseudo-symmetry in the real structure (%):0:0:60;e:Measurement error (%):3:0.1:30;s#:Random seed:19:1:999',p=>{const r=rng(p.s),N=p.n,I1=[],I2=[],Iobs=[];
 for(let i=0;i<N;i++){const a=-Math.log(1-r()),b=-Math.log(1-r());/* Wilson distribution for acentric data */
  const bb=(1-p.p/100)*b+p.p/100*a;I1.push(a);I2.push(bb);
  const x=(1-p.f)*a+p.f*bb;Iobs.push(Math.max(1e-6,x*(1+p.e/100*r.normal())));}
 const m=mean(Iobs),m2=mean(Iobs.map(v=>v*v)),ratio=m2/(m*m),
 /* L test of Padilla and Yeates on neighbouring pairs */
 Ls=[];for(let i=0;i+1<N;i+=2){const a=Iobs[i],b=Iobs[i+1];Ls.push(Math.abs(a-b)/(a+b));}
 const Lm=mean(Ls),
 hh=hist(Ls,0,1,25),cum=hh.y.map((_,i)=>hh.y.slice(0,i+1).reduce((s,v)=>s+v,0)*(hh.x[1]-hh.x[0])),
 est=(()=>{/* twin fraction from ⟨I²⟩/⟨I⟩² for acentric data */const R=Math.max(1.5,Math.min(2,ratio));const t=(1-Math.sqrt(Math.max(0,(2*R-3)/(R*2-2))))/2;return isFinite(t)?Math.max(0,Math.min(.5,t)):0;})(),
 verdict=ratio<1.65?'strongly twinned':ratio<1.9?'partly twinned':'no sign of twinning';
 return {metrics:[['⟨I²⟩/⟨I⟩² (2 normal, 1.5 perfect twin)',ratio],['⟨|L|⟩ (0.5 normal, 0.375 perfect twin)',Lm],['Twin fraction entered',p.f],['Twin fraction estimated',est],['Reflections used',N],['Weak reflections below 10 % of the mean (%)',100*Iobs.filter(v=>v<.1*m).length/N],['Pseudo-symmetry put in (%)',p.p],['Verdict',verdict],['Warning',p.p>20?'pseudo-symmetry can imitate twinning':'none']],note:'Twinning removes the very weak reflections, because every measurement is a sum of two, and that is what both tests see. Pseudo-symmetry in the real structure produces the same pattern, so the two must be told apart with care before a structure is refined against twinned data.',plots:[plot('Cumulative distribution of L','|L|','Share of pairs below (%)',[['Measured',hh.x,cum.map(v=>100*v)],['Untwinned: L',[0,1],[0,100],'dash'],['Perfect twin',hh.x,hh.x.map(l=>100*l*(3-l*l)/2),'dash']],{ymin:0,ymax:100}),plot('Distribution of intensities','I / ⟨I⟩','Reflections (%)',[['Measured',...step(hist(Iobs.map(v=>v/m),0,4,40).x,hist(Iobs.map(v=>v/m),0,4,40).y.map(v=>100*v*.1))]],{ymin:0})]};});
})();
