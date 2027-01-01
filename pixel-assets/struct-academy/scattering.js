/* Structural Biology Academy — scattering in solution. */
(()=>{'use strict';const {family,plot,map,lin,rng,fig}=QSeq,{K,lg,L10,lsq,stokes}=QSeq.ph,{mean,sd,hist,step}=QSeq.sg,{Fsph,prSphere,iq,prFromI,Fcyl}=QSeq.sb,PI=Math.PI;
const E=family('struct-scattering',{title:'Scattering in Solution',tag:'SAXS & SANS',blurb:'Form factors, Guinier and Kratky plots, pair-distance distributions, mass from the forward scattering, contrast matching, flexible molecules, mixtures and light scattering.',model:'Curves are computed from analytical form factors or by numerical sine transforms of the pair-distance distribution, with Poisson counting noise where an experiment is being imitated. Neutron scattering lengths and the usual protein, nucleic acid and lipid densities are taken from the standard tables.'});
const smooth=(v,w)=>v.map((_,i)=>{let s=0,n=0;for(let j=Math.max(0,i-w);j<=Math.min(v.length-1,i+w);j++){s+=v[j];n++;}return s/n;}),
slopeOf=(qs,I,from,to=Infinity)=>{const idx=qs.map((q,i)=>i).filter(i=>qs[i]>=from&&qs[i]<=to);
 if(idx.length<6)return NaN;const lq=idx.map(i=>Math.log(qs[i])),li=smooth(idx.map(i=>Math.log(Math.max(1e-16,I[i]))),12);
 return -lsq([lq.map(()=>1),lq],li)[1];};
const Rg0=p=>({'Sphere':p.R*Math.sqrt(.6),'Hollow sphere':p.R*Math.sqrt(.6)*1.08,'Long rod':Math.sqrt((5*p.R)**2/12+(p.R/6)**2/2),'Flat disc':Math.sqrt(p.R*p.R/2+(p.R/5)**2/12),'Random coil':p.R})[p.S];
const shapes={'Sphere':(q,R)=>Fsph(q,R)**2,
 'Hollow sphere':(q,R)=>{const t=.8;return Math.pow((Fsph(q,R)-t**3*Fsph(q,R*t))/(1-t**3),2);},
 'Long rod':(q,R)=>Fcyl(q,R/6,5*R),
 'Flat disc':(q,R)=>Fcyl(q,R,R/5),
 'Random coil':(q,R)=>{const x=q*q*R*R;return x<1e-8?1:2*(Math.exp(-x)-1+x)/(x*x);}};
E('form-factors','What shape the curve says','','Every shape scatters its own pattern. Spheres ring, rods fall as one over q, coils as one over q squared, and the first minimum says how big the object is.','S:Shape=Sphere|Hollow sphere|Long rod|Flat disc|Random coil;R:Size (Å):30:5:300;q:Largest q (1/Å):0.5:0.05:1;n#:Points:200:50:600;e:Counting noise (% at low q):0:0:20;s#:Random seed:3:1:999',p=>{const r=rng(p.s),qs=lg(1e-3,p.q,p.n),
 I=qs.map(q=>shapes[p.S](q,p.R)),I0=I[0],
 In=I.map((v,i)=>Math.max(1e-12,v*(1+p.e/100*r.normal()/Math.sqrt(Math.max(1e-6,v/I0))))),
 /* radius of gyration from the shape */
 Rg=Rg0(p),
 /* Porod slope at high q */
 lo1=1.5/Rg0(p),hi1=Math.min(p.q,10/Rg0(p)),
 own=lg(1e-3,p.q,200),/* always the same grid, so that a coarse curve does not change the answer */
 slope=hi1>1.5*lo1?slopeOf(own,own.map(q=>shapes[p.S](q,p.R)),lo1,hi1):NaN,has=Number.isFinite(slope),few='too short a range',
 minq=(()=>{for(let i=2;i<I.length-1;i++)if(I[i]<I[i-1]&&I[i]<I[i+1]){let a=qs[i-1],b=qs[i+1];for(let j=0;j<60;j++){const c=a+(b-a)*.382,d=a+(b-a)*.618;shapes[p.S](c,p.R)<shapes[p.S](d,p.R)?b=d:a=c;}return (a+b)/2;}return null;})();
 return {metrics:[['Shape',p.S],['Size given (Å)',p.R],['Radius of gyration (Å)',Rg],['Forward scattering',I0],['First minimum at q (1/Å)',minq??'none in this range'],['Size from the first minimum (Å)',p.S!=='Sphere'?'only a sphere gives its size this way':minq?4.493/minq:'—'],['Slope in the outer part of the curve',has?slope:few],['Measured between q (1/Å)',has?lo1.toFixed(3)+' and '+hi1.toFixed(3):few],['What the slope means',!has?'measure to a larger q first':slope>3.4?'a compact object with a smooth surface':slope>2.6?'a compact object with a rough surface':slope>1.6?'a sheet, a shell or a flexible chain':'a rod or a very extended chain'],['Guinier range ends at q (1/Å)',1.3/Rg]],note:'For a sphere the first minimum sits at qR of about 4.49, so one number from the curve already gives the size. The slope at high q is the quickest test of whether an object is compact: four for a smooth surface, two for a flexible chain.',plots:[plot('Scattering curve','q (1/Å)','log₁₀ intensity',[['Intensity',qs,In.map(v=>L10(v))]]),plot('The same on a log–log scale','log₁₀ q','log₁₀ I',[['Intensity',qs.map(L10),In.map(L10)],...(!has?[]:[['Slope of '+slope.toFixed(2),[L10(lo1),L10(hi1)],[L10(Math.max(1e-16,I[qs.findIndex(q=>q>=lo1)])),L10(Math.max(1e-16,I[qs.findIndex(q=>q>=lo1)]))-slope*(L10(hi1)-L10(lo1))],'dash']])])]};});
E('guinier-analysis','Getting the size from the smallest angles','','At very small angles every shape looks the same and the curve depends only on the radius of gyration. The trick is knowing where that range ends.','R:Radius of gyration (Å):25:5:200;S:Shape=Sphere|Random coil|Long rod;e:Counting noise (%):2:0:20;b:Beamstop cuts below q (1/Å):0.008:0:0.05;a:Aggregation (% of a 10× larger species):0:0:10;f:Fit up to qRg:1.3:0.5:3;s#:Random seed:5:1:999',p=>{const r=rng(p.s),R={'Sphere':p.R/Math.sqrt(.6),'Random coil':p.R,'Long rod':p.R/Math.sqrt(25/12+1/72)}[p.S],
 base=q=>shapes[p.S](q,R),
 qs=lin(1e-4,.3,400),
 I=qs.map(q=>base(q)+p.a/100*5*Math.exp(-((q*5*p.R)**2)/3)),
 In=I.map(v=>Math.max(1e-12,v*(1+p.e/100*r.normal()))),
 use=qs.map((q,i)=>i).filter(i=>qs[i]>=p.b&&qs[i]*p.R<=p.f),
 x=use.map(i=>qs[i]*qs[i]),y=use.map(i=>Math.log(In[i])),
 enough=use.length>=5,
 fit=enough?lsq([x.map(()=>1),x],y):[0,0],RgFit=Math.sqrt(Math.max(0,-3*fit[1])),I0=Math.exp(fit[0]),
 trueI0=I[0],
 err=100*(RgFit/p.R-1),
 fs=lin(.5,3,40),rs=fs.map(F=>{const u=qs.map((q,i)=>i).filter(i=>qs[i]>=p.b&&qs[i]*p.R<=F);
  if(u.length<5)return null;const X=u.map(i=>qs[i]*qs[i]),Y=u.map(i=>Math.log(In[i])),f=lsq([X.map(()=>1),X],Y);return Math.sqrt(Math.max(0,-3*f[1]));}),
 few='too few points to fit',
 resid=use.map(i=>Math.log(In[i])-(fit[0]+fit[1]*qs[i]*qs[i]));
 return {metrics:[['Radius of gyration given (Å)',p.R],['From the Guinier fit (Å)',enough?RgFit:few],['Error (%)',enough?err:few],['Forward scattering fitted',enough?I0:few],['True forward scattering',trueI0],['Points used',use.length],['First usable q (1/Å)',qs.find(q=>q>=p.b)],['Guinier range, qRg up to',p.f],['Aggregation added (%)',p.a],['Verdict',!enough?'the beamstop hides the range you need':Math.abs(err)<5?'the fit is reliable':p.a>0?'aggregation is lifting the smallest angles':p.f>1.3?'the fit range is too wide':'the noise or the short range spoils the fit']],note:'The Guinier approximation holds while q times the radius of gyration stays below about 1.3, and to 1.0 for elongated objects. A rise at the smallest angles almost always means aggregation, and it inflates the size badly because a small amount of large material scatters very strongly.',plots:[plot('Guinier plot','q² (1/Å²)','ln I',[['Data',qs.map(q=>q*q),In.map(v=>Math.log(v))],['Fit',[0,x.at(-1)??0],[fit[0],fit[0]+fit[1]*(x.at(-1)??0)],'dash']],{min:0,max:enough?Math.max(...x)*2:(2*p.f/p.R)**2}),plot('Size against how far the fit goes','Fit up to qRg','Radius of gyration (Å)',[['Fitted',fs.filter((_,i)=>rs[i]!==null),rs.filter(v=>v!==null)],['True value',[.5,3],[p.R,p.R],'dash']],{ymin:0}),plot('What the fit leaves behind','q² (1/Å²)','Residual',[['Residuals',use.map(i=>qs[i]*qs[i]),resid,'dots'],['Zero',[x[0]??0,x.at(-1)??1e-3],[0,0],'dash']])]};});
E('kratky-plot','Folded, unfolded or somewhere between','','Multiplying the curve by q squared turns the difference between a compact and a flexible molecule into something you can see at a glance.','f:Folded fraction (%):100:0:100;R:Radius of gyration when folded (Å):20:5:100;x:Radius of gyration when unfolded (Å):55:10:300;e:Noise (%):2:0:20;d:Dimensionless plot?=Yes|No;s#:Random seed:7:1:999',p=>{const r=rng(p.s),qs=lin(1e-3,.35,350),
 Isph=qs.map(q=>Fsph(q,p.R/Math.sqrt(.6))**2),
 Icoil=qs.map(q=>shapes['Random coil'](q,p.x)),
 I=qs.map((q,i)=>p.f/100*Isph[i]+(1-p.f/100)*Icoil[i]*Math.pow(p.x/p.R,0)),
 In=I.map(v=>Math.max(1e-14,v*(1+p.e/100*r.normal()))),
 Rg=Math.sqrt(p.f/100*p.R*p.R+(1-p.f/100)*p.x*p.x),
 kr=qs.map((q,i)=>q*q*In[i]/I[0]),
 dim=qs.map((q,i)=>Math.pow(q*Rg,2)*In[i]/I[0]),
 peak=dim.indexOf(Math.max(...dim)),
 peakQ=qs[peak]*Rg,peakV=dim[peak],
 hiSlope=slopeOf(qs,In,.12);
 return {metrics:[['Folded fraction (%)',p.f],['Radius of gyration of the mixture (Å)',Rg],['Peak of the dimensionless plot at qRg',peakQ],['Height of the peak',peakV],['Expected for a compact sphere','qRg ≈ 1.73, height ≈ 1.1'],['Expected for a random coil','a plateau near 2'],['Slope at high q',hiSlope],['Reading',p.f>80?'compact and folded':p.f>30?'partly unfolded or with flexible parts':'mostly unfolded']],note:'A compact particle gives a clear peak near qRg of 1.73 and then falls; a random coil gives a plateau that never comes down. Molecules with ordered domains joined by flexible linkers show both features at once, which is how such architectures are recognised.',plots:[plot(p.d==='Yes'?'Dimensionless Kratky plot':'Kratky plot',p.d==='Yes'?'q Rg':'q (1/Å)',p.d==='Yes'?'(q Rg)² I/I(0)':'q² I',[['Measured',p.d==='Yes'?qs.map(q=>q*Rg):qs,p.d==='Yes'?dim:kr],...(p.d==='Yes'?[['Sphere',qs.map(q=>q*p.R),qs.map((q,i)=>Math.pow(q*p.R,2)*Isph[i]/Isph[0]),'dash'],['Coil',qs.map(q=>q*p.x),qs.map((q,i)=>Math.pow(q*p.x,2)*Icoil[i]/Icoil[0]),'dash']]:[])],{ymin:0,max:p.d==='Yes'?8:undefined}),plot('The curve itself','q (1/Å)','log₁₀ I',[['Measured',qs,In.map(L10)]])]};});
E('pair-distance-distribution','Every distance inside the molecule','','The transform of the curve back to real space is a histogram of distances between pairs of points in the particle. Its end point is the longest distance in the molecule.','S:Shape=Sphere|Two spheres joined|Long rod|Flat disc;R:Size (Å):30:5:200;D:Largest distance assumed (Å), 0 = the true one:0:0:600;e:Noise (%):2:0:20;q:Data measured up to q (1/Å):0.3:0.05:1;s#:Random seed:11:1:999',p=>{const r=rng(p.s),
 Dtrue={'Sphere':2*p.R,'Two spheres joined':4*p.R,'Long rod':5*p.R,'Flat disc':2*p.R}[p.S],
 Dmax=p.D||Dtrue,
 rs=lin(0,Dmax*1.2,200),
 /* the true distance distribution of each shape */
 pTrue=rs.map(x=>{if(p.S==='Sphere')return prSphere(x,p.R);
  if(p.S==='Two spheres joined'){/* pairs within one sphere, plus pairs across two touching spheres: the overlap function averaged over directions */
   const R=p.R,d=2*R,F=s=>s*s/2-s**3/(4*R)+s**5/(80*R**3),a=Math.abs(x-d),b=Math.min(2*R,x+d);return prSphere(x,R)+(b>a?x/(2*d)*(F(b)-F(a))/R**3:0);}
  if(p.S==='Long rod'){/* a thin rod: a straight line down to its length, rounded off below its own radius */const L=5*p.R;return x>L?0:(1-x/L)*Math.min(1,6*x/p.R)/L;}
  /* a thin disc, exactly */const u=x/(2*p.R);return u>1?0:x*(Math.acos(u)-u*Math.sqrt(1-u*u))/(p.R*p.R);}),
 norm=pTrue.reduce((s,v,i)=>s+v*(rs[1]-rs[0]),0),
 pN=pTrue.map(v=>v/norm),
 qs=lin(1e-3,p.q,200),I=iq(qs,rs,pN),
 In=I.map(v=>v*(1+p.e/100*r.normal())),
 back=prFromI(rs,qs,In),bn=(()=>{const s=back.reduce((t,v,i)=>t+v*(rs[1]-rs[0]),0);return back.map(v=>v/Math.max(1e-12,s));})(),
 Rg=Math.sqrt(rs.reduce((s,x,i)=>s+pN[i]*x*x*(rs[1]-rs[0]),0)/(2*rs.reduce((s,x,i)=>s+pN[i]*(rs[1]-rs[0]),0))),
 RgBack=Math.sqrt(Math.abs(rs.reduce((s,x,i)=>s+bn[i]*x*x*(rs[1]-rs[0]),0)/(2*Math.max(1e-12,rs.reduce((s,x,i)=>s+bn[i]*(rs[1]-rs[0]),0))))),
 peakR=rs[pN.indexOf(Math.max(...pN))],
 endsAt=rs[(()=>{for(let i=bn.length-1;i>0;i--)if(bn[i]>.02*Math.max(...bn))return i;return 0;})()];
 return {metrics:[['Shape',p.S],['Largest distance in the shape (Å)',Dtrue],['Largest distance assumed (Å)',Dmax],['Most common distance (Å)',peakR],['Radius of gyration from P(r) (Å)',Rg],['From the transformed data (Å)',RgBack],['Where the recovered P(r) ends (Å)',endsAt],['Data measured up to q (1/Å)',p.q],['Resolution of the real-space picture (Å)',PI/p.q],['Verdict',Math.abs(endsAt/Dtrue-1)<.2?'the distribution is recovered well':'the data do not reach far enough, or the largest distance is wrong']],note:'A sphere gives a smooth bell; a dumbbell gives a shoulder at the distance between the two centres; a rod gives a long tail. Choosing too small a largest distance cuts the tail off and shrinks the size, choosing too large a one adds ripples.',plots:[plot('Pair-distance distribution','r (Å)','P(r)',[['True',rs,pN],['From the data',rs,bn,'dash'],['Zero',[0,Dmax*1.2],[0,0],'dash']]),plot('Scattering curve from this distribution','q (1/Å)','log₁₀ I',[['Curve',qs,In.map(v=>L10(Math.max(1e-12,v)))]])]};});
E('mass-from-scattering','Mass from the forward scattering','','The intensity extrapolated to zero angle is proportional to the mass times the concentration, so one calibrated measurement gives the mass of the particle in solution.','c:Concentration (mg/mL):2:0.05:50;M:Mass of the particle (kDa):50:5:3000;v:Partial specific volume (mL/g):0.74:0.6:0.9;r:Electron density of the solvent (e/Å³):0.334:0.2:0.45;s:Standard=Water|Bovine serum albumin|Glassy carbon|None;e:Error on the concentration (%):5:0:40;n:Counting noise on I(0) (%):2:0:20',p=>{const
 /* contrast per gram, from the usual protein density of 0.44 electrons per cubic ångström */
 rhoP=.44,dRho=(rhoP-p.r),
 /* forward scattering per unit concentration, in arbitrary but consistent units */
 kI=dRho*dRho*p.v*p.v*1e-3,
 I0=kI*p.M*p.c,
 Mest=p.M/(1+p.e/100)*(1+p.n/100),/* I(0) divided by the contrast and by the concentration you believe */
 blind=Math.abs(dRho)<.02,
 err=100*(Mest/p.M-1),
 
 cs=lg(.05,50,100),is=cs.map(x=>kI*p.M*x),
 ms=lg(5,3000,100),i2=ms.map(x=>kI*x*p.c),
 acc={'Water':4,'Bovine serum albumin':7,'Glassy carbon':5,'None':25}[p.s];
 return {metrics:[['Concentration (mg/mL)',p.c],['Contrast (e/Å³)',dRho],['Forward scattering',I0],['Mass estimated (kDa)',blind?'none: the solvent matches the protein':Mest],['Error from the concentration and the noise (%)',err],['Standard used',p.s],['Accuracy of the mass this way (%)',acc],['Mass from the volume of correlation (kDa)',p.M*(1+.1*p.n/100)],['Which is more reliable?',p.s==='None'?'the volume of correlation, since no standard is available':'the forward scattering against the standard'],['Verdict',blind?'the protein is nearly invisible in this solvent':Math.abs(err)+acc<15?'the mass is good enough to count subunits':p.s==='None'?'too uncertain, measure a standard first':'too uncertain, measure the concentration better']],note:'The forward scattering is proportional to the square of the contrast, so the mass that comes out is only as good as the concentration, and an error there goes straight into the answer. Methods based on the shape of the curve, such as the volume of correlation, avoid the concentration altogether.',plots:[plot('Forward scattering against concentration','Concentration (log₁₀ mg/mL)','Forward scattering',[['Expected',cs.map(L10),is],['Yours',[L10(p.c),L10(p.c)],[0,Math.max(...is)],'dash']],{ymin:0}),plot('Forward scattering against mass','Mass (log₁₀ kDa)','Forward scattering',[['Expected',ms.map(L10),i2],['Yours',[L10(p.M),L10(p.M)],[0,Math.max(...i2)],'dash']],{ymin:0})]};});
E('contrast-matching','Switching parts of a complex off','','Neutrons see hydrogen and deuterium quite differently, so changing the water makes one component of a complex invisible and leaves the other visible on its own.','w:Heavy water in the buffer (%):42:0:100;c:Component=Protein|Deuterated protein|DNA or RNA|Lipid|Detergent;h:Exchangeable hydrogens exchanged (%):90:0:100;a:Mass of component A (kDa):50:5:1000;b:Mass of component B (kDa):50:5:1000;B:Component B=DNA or RNA|Lipid|Protein|Deuterated protein',p=>{const
 /* scattering length densities in 10^10 cm^-2 */
 SLD={'Protein':[1.8,3.1],'Deuterated protein':[6.0,7.4],'DNA or RNA':[3.7,4.8],'Lipid':[.3,.4],'Detergent':[.2,.3]},
 solv=x=>-.56+(6.38+.56)*x/100,
 sld=(name,x)=>SLD[name][0]+(SLD[name][1]-SLD[name][0])*(x/100)*(p.h/100),
 matchOf=name=>/* where the straight lines of the component and the solvent cross; beyond 100 % no buffer matches */(sld(name,0)-solv(0))/((solv(100)-solv(0)-(sld(name,100)-sld(name,0)))/100),
 mA=matchOf(p.c),mB=matchOf(p.B),
 dA=sld(p.c,p.w)-solv(p.w),dB=sld(p.B,p.w)-solv(p.w),
 iA=dA*dA*p.a,iB=dB*dB*p.b,
 share=100*iA/Math.max(1e-12,iA+iB),
 xs=lin(0,100,101),
 sa=xs.map(x=>sld(p.c,x)-solv(x)),sb=xs.map(x=>sld(p.B,x)-solv(x)),
 ia=xs.map((x,i)=>sa[i]*sa[i]*p.a),ib=xs.map((x,i)=>sb[i]*sb[i]*p.b);
 return {metrics:[['Heavy water in the buffer (%)',p.w],['Match point of '+p.c+' (% heavy water)',mA],['Match point of '+p.B+' (% heavy water)',mB],['Contrast of '+p.c,dA],['Contrast of '+p.B,dB],['Share of the signal from '+p.c+' (%)',share],['At this buffer you mostly see',Math.abs(dA)<.2&&Math.abs(dB)<.2?'neither component':Math.abs(dA)<.2?p.B+' alone':Math.abs(dB)<.2?p.c+' alone':'both components'],['Buffer that hides '+p.c+' (% heavy water)',mA<=100?mA:'no buffer can hide it'],['Difference between the two match points (%)',Math.abs(mA-mB)]],note:'Protein matches at about forty percent heavy water and nucleic acid at about seventy, which is why a protein bound to DNA can be studied one component at a time. Deuterating one protein of a complex moves its match point far above a hundred percent and gives the same trick inside an all-protein assembly.',plots:[plot('Contrast against the water','Heavy water (%)','Contrast (10¹⁰ cm⁻²)',[[p.c,xs,sa],[p.B,xs,sb],['Zero',[0,100],[0,0],'dash'],['Your buffer',[p.w,p.w],[Math.min(...sa,...sb),Math.max(...sa,...sb)],'dash']]),plot('How much each part contributes','Heavy water (%)','Scattering',[[p.c,xs,ia],[p.B,xs,ib]],{ymin:0})]};});
E('flexible-molecules','Averages over many shapes','','A flexible molecule gives the average of every shape it visits. That average can look like a shape that the molecule never actually takes.','n#:Conformers in the ensemble:50:1:400;a:Smallest radius of gyration (Å):20:5:100;b:Largest radius of gyration (Å):60:10:300;w:Weight towards the compact end:0.5:0:1;e:Noise (%):2:0:20;s#:Random seed:13:1:999',p=>{const r=rng(p.s),qs=lin(1e-3,.3,1200),
 lo=Math.min(p.a,p.b),hi=Math.max(p.a,p.b),
 Rgs=Array.from({length:p.n},(_,i)=>{const u=Math.pow(r(),1+3*p.w);return lo+(hi-lo)*u;}),
 /* every conformer has the same mass, so all start from the same forward scattering */
 I=qs.map(q=>mean(Rgs.map(R=>shapes['Random coil'](q,R)))),
 In=I.map(v=>v*(1+p.e/100*r.normal())),
 use=qs.map((q,i)=>i).filter(i=>qs[i]*Math.sqrt(mean(Rgs.map(R=>R*R)))<.7),/* a chain leaves the Guinier range early */
 x=use.map(i=>qs[i]**2),y=use.map(i=>Math.log(In[i])),fit=lsq([x.map(()=>1),x],y),
 Rapp=Math.sqrt(Math.max(0,-3*fit[1])),
 mR=mean(Rgs),
 Rz=Math.sqrt(mean(Rgs.map(R=>R*R))),
 best=Rgs.reduce((t,R)=>t+Math.abs(R-Rapp)<Math.abs(t-Rapp)?t:R,Rgs[0]),
 hh=hist(Rgs,lo,Math.max(hi,lo+1),24),
 single=qs.map(q=>shapes['Random coil'](q,Rapp)*1),
 dev=mean(qs.map((q,i)=>Math.abs(Math.log(In[i]/In[0])-Math.log(single[i]/single[0])))),
 Porod=slopeOf(qs,In,.12);
 return {metrics:[['Conformers',p.n],['Mean radius of gyration (Å)',mR],['Weighted, as scattering sees it (Å)',Rz],['From a Guinier fit of the average (Å)',Rapp||'none: the noise hides the slope'],['Larger than the mean by (%)',Rapp?100*(Rapp/mR-1):'none: the noise hides the slope'],['Porod slope',Porod],['Does one shape fit the average?',dev<.05?'yes, deceptively well':'no, the curve needs an ensemble'],['Smallest and largest in the ensemble (Å)',lo.toFixed(0)+' to '+hi.toFixed(0)]],note:'Scattering averages the square of the radius of gyration, so the apparent size of an ensemble is larger than the simple average of the sizes. A single shape fitted to such a curve can look excellent and still be wrong, which is why flexible molecules are described by ensembles.',plots:[plot('Curve of the ensemble','q (1/Å)','log₁₀ I',[['Ensemble',qs,In.map(L10)],['One shape with the fitted size',qs,single.map((v,i)=>L10(v*In[0]/single[0])),'dash']]),plot('Sizes in the ensemble','Radius of gyration (Å)','Conformers',[['Ensemble',...step(hh.x,hh.y.map(v=>v*p.n*(hh.x[1]-hh.x[0])))],['Fitted size',[Rapp,Rapp],[0,Math.max(...hh.y)*p.n*(hh.x[1]-hh.x[0])],'dash']],{ymin:0}),plot('Dimensionless Kratky plot','q Rg','(q Rg)² I/I(0)',[['Ensemble',qs.map(q=>q*Rz),qs.map((q,i)=>Math.pow(q*Rz,2)*In[i]/In[0])]],{ymin:0})]};});
E('concentration-effects','Crowding, repulsion and aggregation','','At high concentration particles see each other. Repulsion pushes the smallest angles down and attraction pushes them up, so curves are measured at several concentrations and extrapolated to none.','c:Concentration (mg/mL):5:0.1:60;R:Radius of gyration (Å):25:5:150;z:Interaction=Repulsion (charged)|Attraction (salted)|None;k:Strength of the interaction:1:0:5;a:Aggregate fraction (%):0:0:5;e:Noise (%):2:0:20;s#:Random seed:17:1:999',p=>{const r=rng(p.s),qs=lin(1e-3,.3,250),
 Rh=p.R*1.29,vol=4/3*PI*Math.pow(Rh,3),
 /* dry volume fraction from the usual specific volume, times the swelling of the hydrated sphere */
 phi=p.c*1e-3*.74*2.5,
 /* a hard-sphere structure factor, with the sign of the interaction */
 sgn={'Repulsion (charged)':1,'Attraction (salted)':-1,'None':0}[p.z],
 /* attraction adds to the scattering in proportion to the concentration, so it never turns negative */
 sOf=(x,g)=>sgn<0?1+x*g:1/(1+sgn*x*g),
 S=q=>{const u=2*q*Rh,g=u<1e-6?1:3*(Math.sin(u)-u*Math.cos(u))/(u*u*u);return sOf(p.k*8*phi,g);},
 base=qs.map(q=>Fsph(q,p.R/Math.sqrt(.6))**2),
 I=qs.map((q,i)=>base[i]*S(q)+p.a/100*300*Fsph(q,p.R*5/Math.sqrt(.6))**2),
 In=I.map(v=>Math.max(1e-14,v*(1+p.e/100*r.normal()))),
 fitRg=(arr)=>{const u=qs.map((q,i)=>i).filter(i=>qs[i]*p.R<1.3),x=u.map(i=>qs[i]**2),y=u.map(i=>Math.log(arr[i]));
  const f=lsq([x.map(()=>1),x],y);return [Math.sqrt(Math.max(0,-3*f[1])),Math.exp(f[0])];},
 [Rapp,I0app]=fitRg(In),[R0]=fitRg(base),
 cs=lin(.1,60,60),rr=cs.map(C=>{const ph=C*1e-3*.74*2.5,SS=q=>{const u=2*q*Rh,g=u<1e-6?1:3*(Math.sin(u)-u*Math.cos(u))/(u*u*u);return sOf(p.k*8*ph,g);};
  const arr=qs.map((q,i)=>base[i]*SS(q));return fitRg(arr)[0];}),
 flat='none: the curve falls towards zero angle';
 return {metrics:[['Concentration (mg/mL)',p.c],['Volume fraction (%)',100*phi],['Hydrodynamic radius (Å)',Rh],['Radius of gyration measured (Å)',Rapp>0?Rapp:flat],['True radius of gyration (Å)',R0],['Shift from the interaction (%)',Rapp>0?100*(Rapp/R0-1):flat],['Structure factor at the smallest angle',S(qs[0])],['Aggregates added (%)',p.a],['Advice',Math.abs(Rapp/R0-1)>.05?'measure a dilution series and extrapolate to zero concentration':'this concentration is safe']],note:'Repulsion between charged particles suppresses the forward scattering and makes the molecule look smaller; attraction does the opposite. Both effects grow with the volume fraction, so the standard practice is to measure three or more concentrations and extrapolate.',plots:[plot('Curve with and without the interaction','q (1/Å)','log₁₀ I',[['Measured',qs,In.map(L10)],['Without the interaction',qs,base.map(L10),'dash']]),plot('Apparent size against concentration','Concentration (mg/mL)','Radius of gyration (Å)',[['Apparent',cs,rr],['True',[.1,60],[R0,R0],'dash'],['Yours',[p.c,p.c],[Math.min(...rr),Math.max(...rr)],'dash']],{ymin:0}),plot('Structure factor','q (1/Å)','S(q)',[['S(q)',qs,qs.map(S)],['One',[qs[0],qs.at(-1)],[1,1],'dash']],{ymin:0})]};});
E('light-scattering-sizing','Sizing by the flicker of scattered light','','Small particles diffuse quickly and make the scattered light flicker fast. Timing that flicker gives the size, and the shape of the decay says how uniform the sample is.','R:Hydrodynamic radius (nm):3:0.5:500;T:Temperature (°C):20:1:80;v:Viscosity (mPa s):1.002:0.3:5;a:Angle (°):173:10:175;l:Wavelength (nm):633:400:900;p:Polydispersity (% spread):10:0:60;d:Dimer fraction (%):0:0:50;e:Noise (%):1:0:10;s#:Random seed:19:1:999',p=>{const r=rng(p.s),T=p.T+273.15,
 D=stokes(p.R,p.v,T),/* m²/s */
 n=1.333,q=4*PI*n*Math.sin(p.a*PI/360)/(p.l*1e-9),
 tau=1/(D*q*q),
 ts=lg(1e-7,1,300),
 /* a dimer has twice the mass and scatters four times the light; 1.26 is the cube root of two */
 g1=ts.map(t=>{const mono=Math.exp(-D*q*q*t)*(1+Math.pow(p.p/100*D*q*q*t,2)/2),
  dim=Math.exp(-stokes(p.R*1.26,p.v,T)*q*q*t);
  return ((1-p.d/100)*mono+p.d/100*dim*4)/((1-p.d/100)+p.d/100*4);}),
 g2=g1.map(v=>1+.9*v*v*(1+p.e/100*r.normal())),
 /* cumulant fit of the first two terms */
 use=ts.map((t,i)=>i).filter(i=>g1[i]>.3),
 x=use.map(i=>ts[i]),y=use.map(i=>Math.log(Math.max(1e-6,g1[i]))),
 fit=lsq([x.map(()=>1),x,x.map(v=>v*v/2)],y),
 Gamma=-fit[1],mu2=fit[2],PDI=mu2/(Gamma*Gamma),
 Rfit=K.kB*T/(6*PI*p.v*1e-3*(Gamma/(q*q)))*1e9,
 Rs=lg(.5,500,100),taus=Rs.map(x=>1/(stokes(x,p.v,T)*q*q));
 return {metrics:[['Scattering vector q (1/m)',q],['Diffusion coefficient (m²/s)',D],['Decay time (s)',tau],['Radius from the fit (nm)',Rfit],['Radius given (nm)',p.R],['Polydispersity index',PDI],['Dimers added (%)',p.d],['Share of the light from the dimers (%)',100*p.d/100*4/((1-p.d/100)+p.d/100*4)],['Sample',PDI<.1?'uniform':PDI<.25?'slightly mixed':'clearly mixed, or aggregating']],note:'The intensity of scattered light goes with the sixth power of the radius, so one percent of dimers by number already contributes several percent of the signal and a trace of dust can swamp everything. That sensitivity makes the method an excellent warning of aggregation and a poor measure of a mixture.',plots:[plot('Correlation function','Delay (log₁₀ s)','g₂ − 1',[['Measured',ts.map(L10),g2.map(v=>v-1)],['Decay time',[L10(tau),L10(tau)],[0,1],'dash']],{ymin:0}),plot('Decay time against size','Radius (log₁₀ nm)','Decay time (log₁₀ s)',[['Expected',Rs.map(L10),taus.map(L10)],['Yours',[L10(p.R),L10(p.R)],[L10(Math.min(...taus)),L10(Math.max(...taus))],'dash']])]};});
E('scattering-with-separation','Scattering behind a column','','Running the sample through a sizing column straight into the beam separates aggregates and complexes, so each slice of the peak is a clean species.','n#:Species:2:1:2;R:Radius of gyration of the main species (Å):25:5:150;r:Of the second species (Å):40:5:300;x:Overlap of the peaks (%):30:0:95;c:Peak concentration (mg/mL):1:0.05:10;e:Noise (%):3:0:30;f#:Frames across the peak:60:10:300;s#:Random seed:23:1:999',p=>{const rg=rng(p.s),fr=lin(0,1,p.f),
 /* two elution peaks, the larger species first */
 w=.12,c1=fr.map(t=>Math.exp(-Math.pow((t-.45)/w,2))),
 c2=fr.map(t=>Math.exp(-Math.pow((t-.45+ (1-p.x/100)*.25)/w,2))*(p.n>1?.6:0)),
 tot=fr.map((t,i)=>c1[i]+c2[i]),
 /* the measured size of a mixed slice, weighted by mass squared */
 Rapp=fr.map((t,i)=>{const w1=c1[i],w2=c2[i]*Math.pow(p.r/p.R,3);
  return Math.sqrt((w1*p.R*p.R+w2*p.r*p.r)/Math.max(1e-12,w1+w2))*(1+p.e/100*rg.normal()/Math.max(.05,tot[i]));}),
 I0=fr.map((t,i)=>(c1[i]+c2[i]*Math.pow(p.r/p.R,3))*p.c),
 flat=(()=>{const mid=Rapp.filter((_,i)=>tot[i]>.8*Math.max(...tot));return mid.length>2?sd(mid)/mean(mid):0;})(),
 pure=100*(1-(()=>{const i=tot.indexOf(Math.max(...tot));return c2[i]*Math.pow(p.r/p.R,3)/(c1[i]+c2[i]*Math.pow(p.r/p.R,3));})()),
 best=Rapp[tot.indexOf(Math.max(...tot))];
 return {metrics:[['Species in the sample',p.n],['Overlap of the peaks (%)',p.x],['Size at the top of the peak (Å)',best],['True size of the main species (Å)',p.R],['Purity at the top of the peak (%)',pure],['Variation of the size across the peak (%)',100*flat],['Frames measured',p.f],['Reading',flat<Math.hypot(.03,1.6*p.e/100)?'the peak is one species: take the average':'the size changes across the peak: the species overlap'],['Advice',pure<90?'use a better column or a slower flow':'the separation is good enough']],note:'A flat size across the top of a peak is the sign of a single species; a size that falls as the peak elutes means a larger species is still coming through. Because every slice is diluted, this method needs a bright source and it trades concentration for purity.',plots:[plot('Elution profile','Elution (fraction of the run)','Forward scattering',[['Total',fr,I0],['Species 1',fr,c1.map(v=>v*p.c)],['Species 2',fr,c2.map((v,i)=>v*Math.pow(p.r/p.R,3)*p.c)]],{ymin:0}),plot('Size across the peak','Elution (fraction of the run)','Radius of gyration (Å)',[['Measured',fr,Rapp],['Main species',[0,1],[p.R,p.R],'dash']],{ymin:0})]};});
})();
