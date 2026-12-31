/* Cellular Biophysics Academy — getting about inside a cell. */
(()=>{'use strict';const {family,plot,lin,rng}=QSeq,{mean,sd}=QSeq.sg,{KB,Dsphere,walk,msd,bergPurcell}=QSeq.cb,PI=Math.PI;
const E=family('cell-transport',{title:'Transport & Organisation',tag:'TRANSPORT',blurb:'Diffusion in cytoplasm and when motors beat it, molecular crowding, subdiffusion, transport through the nuclear pore, vesicle traffic, the time to find a small target, the physical limit on sensing a gradient, droplets that separate out, and why cells are the size they are.',model:'Diffusion uses the Stokes and Einstein relation with crowding corrections, searches the Smoluchowski rate, sensing the Berg and Purcell limit, and random walks are simulated with fixed seeds.'});

E('diffusion-in-the-cytoplasm','How fast things get about','','Diffusion is quick over a micrometre and hopeless over a centimetre, because the time goes as the square of the distance. That one fact shapes the size of cells.',
 'M:Mass of the molecule (kDa):27:0.1:5000;e:Viscosity of cytoplasm (mPa·s):1:0.7:20;c:Crowding slowdown (times):3.5:1:20;T:Temperature (°C):37:0:45;L:Distance to cross (µm):10:0.1:1000;v:Partial specific volume (cm³/g):0.73:0.6:0.9',
 p=>{const T=p.T+273.15,
 r=Math.cbrt(3*p.M*1e3*p.v/(4*PI*6.02214076e23))*1e7,  /* nm */
 Dw=Dsphere(r,p.e,T),
 D=Dw/p.c,
 t=p.L*p.L/(6*D),
 tms=t*1e3,
 cross=Math.sqrt(6*D*1),                               /* µm in one second */
 Ms=lin(.1,1000,100),Ds=Ms.map(M=>Dsphere(Math.cbrt(3*M*1e3*p.v/(4*PI*6.02214076e23))*1e7,p.e,T)/p.c),
 Ls=lin(.1,1000,100),ts=Ls.map(L=>L*L/(6*D)),
 mm=1000*1000/(6*D)/3600;
 return {metrics:[['Radius of the molecule (nm)',r],['Diffusion coefficient in water (µm²/s)',Dw],['In cytoplasm (µm²/s)',D],['Time to cross '+p.L+' µm (ms)',tms],['Distance covered in one second (µm)',cross],['Time to cross a millimetre (hours)',mm],['A molecule eight times heavier diffuses (µm²/s)',D/2],['Time to cross a bacterium, 1 µm (ms)',1e3/(6*D)],['Reading',t<1?'diffusion is fast enough on this scale':'too slow: this distance needs transport']],
 note:'Doubling the mass of a protein slows it by only about a fifth, because the radius goes as the cube root, but doubling the distance quadruples the time. Green fluorescent protein covers a micrometre in about five milliseconds and would take more than a century to cross a metre.',
 plots:[plot('Diffusion against mass','log₁₀ mass (kDa)','Diffusion coefficient (µm²/s)',[['In cytoplasm',Ms.map(Math.log10),Ds],['This molecule',[Math.log10(p.M)],[D],'dots']]),
  plot('Time against distance','log₁₀ distance (µm)','log₁₀ time (s)',[['Diffusion time',Ls.map(Math.log10),ts.map(Math.log10)],['This distance',[Math.log10(p.L)],[Math.log10(t)],'dots']])]};});

E('diffusion-versus-transport','When it pays to use a motor','','Below a certain distance diffusion wins and a motor is a waste of ATP. Above it, nothing but a motor will do, and that distance is the diffusion coefficient over the motor speed.',
 'D:Diffusion coefficient (µm²/s):5:0.01:100;v:Motor speed (µm/s):1:0.05:5;L:Distance (µm):100:0.5:100000;n#:Motors on the cargo:2:1:10;a:ATP per step:1:1:4;d:Step size (nm):8:4:40',
 p=>{const Lstar=p.D/p.v,
 tD=p.L*p.L/(6*p.D),
 tM=p.L/p.v,
 pe=p.L*p.v/p.D,
 steps=p.L*1e3/p.d,
 atp=steps*p.a*p.n,
 energy=atp*50e3/6.02214076e23*1e18,                   /* aJ */
 Ls=lin(0,Math.log10(Math.max(1000,p.L)/.5),120).map(x=>.5*Math.pow(10,x)),tds=Ls.map(L=>L*L/(6*p.D)),tms=Ls.map(L=>L/p.v),
 axon=1e6/p.v/86400;
 return {metrics:[['Distance where they draw level (µm)',6*Lstar],['Time by diffusion (s)',tD],['Time by motor (s)',tM],['Which is faster?',tD<tM?'diffusion':'the motor'],['Péclet number',pe],['Steps needed',steps],['ATP used',atp],['Energy spent (aJ)',energy],['A metre-long axon by motor (days)',axon],['Reading',tD<tM?'diffusion is quicker and free':'the motor earns its ATP here']],
 note:'The crossover is at six times the diffusion coefficient divided by the speed, some thirty micrometres for a protein and a kinesin and far less for a vesicle, so transport only pays over long distances: axons, the mitotic spindle, a plant cell. A motor carrying a cargo a metre down an axon takes a fortnight and burns a hundred million molecules of ATP.',
 plots:[plot('Time against distance','log₁₀ distance (µm)','log₁₀ time (s)',[['Diffusion',Ls.map(Math.log10),tds.map(Math.log10)],['Motor',Ls.map(Math.log10),tms.map(Math.log10)],['This distance',[Math.log10(p.L)],[Math.log10(Math.min(tD,tM))],'dots']])]};});

E('crowding-and-binding','A cytoplasm is not a dilute solution','','A third of the volume of a cell is taken up by other molecules. They do not react, but they take up room, and that pushes every association forwards.',
 'f:Volume taken by crowders (%):30:0:40;r:Radius of the crowder (nm):4:2:20;a:Radius of the reactant (nm):2:0.5:4;K:Dissociation constant in water (µmol/L):10:0.01:1000;c:Concentration of each partner (µmol/L):5:0.01:500;n#:Subunits in the assembly:2:2:12',
 p=>{const phi=p.f/100,
 /* scaled particle theory: the work to make a cavity for one particle */
 q=p.a/p.r,
 lnG=-Math.log(1-phi)+(3*q+3*q*q+q*q*q)*phi/(1-phi)+(4.5*q*q+3*q*q*q)*Math.pow(phi/(1-phi),2)+3*q*q*q*Math.pow(phi/(1-phi),3),
 gamma=Math.exp(lnG),
 /* two particles become one, so the activity coefficients do not cancel */
 qd=Math.cbrt(2)*p.a/p.r,
 lnD=-Math.log(1-phi)+(3*qd+3*qd*qd+qd*qd*qd)*phi/(1-phi)+(4.5*qd*qd+3*qd*qd*qd)*Math.pow(phi/(1-phi),2)+3*qd*qd*qd*Math.pow(phi/(1-phi),3),
 boost=Math.exp(2*lnG-lnD),
 Kc=p.K/boost,
 bound=c=>{const K=Kc;return (c+c+K-Math.sqrt(Math.pow(c+c+K,2)-4*c*c))/2;},
 b1=bound(p.c),b0=(()=>{const K=p.K,c=p.c;return (c+c+K-Math.sqrt(Math.pow(c+c+K,2)-4*c*c))/2;})(),
 oligo=Math.pow(boost,p.n-1),
 fs=lin(0,45,80),bs=fs.map(f=>{const ph=f/100,
  lg=-Math.log(1-ph)+(3*q+3*q*q+q*q*q)*ph/(1-ph)+(4.5*q*q+3*q*q*q)*Math.pow(ph/(1-ph),2)+3*q*q*q*Math.pow(ph/(1-ph),3),
  ld=-Math.log(1-ph)+(3*qd+3*qd*qd+qd*qd*qd)*ph/(1-ph)+(4.5*qd*qd+3*qd*qd*qd)*Math.pow(ph/(1-ph),2)+3*qd*qd*qd*Math.pow(ph/(1-ph),3);
  return Math.exp(2*lg-ld);});
 return {metrics:[['Volume taken by crowders (%)',p.f],['Activity coefficient of one reactant',gamma],['Binding strengthened by (times)',boost],['Dissociation constant in water (µmol/L)',p.K],['In the crowded cell (µmol/L)',Kc],['Complex formed in water (µmol/L)',b0],['Complex formed when crowded (µmol/L)',b1],['An assembly of '+p.n+' is favoured by (times)',oligo>1e9?'more than a billion':oligo],['Free volume left (%)',100*(1-phi)],['Reading',oligo>10?'crowding changes the answer by more than an order of magnitude':'crowding shifts the balance but does not dominate']],
 note:'Scaled particle theory treats the crowders as hard spheres that simply take up room, and that alone can tighten a binding constant several-fold, because the complex needs less space than its two parts. The effect compounds with the number of subunits, which is why filaments and large assemblies form in a cell at concentrations where a test tube stays clear.',
 plots:[plot('Binding against crowding','Volume taken by crowders (%)','Strengthening (times)',[['Scaled particle theory',fs,bs],['This cytoplasm',[p.f],[boost],'dots']])]};});

E('anomalous-diffusion','When the mean square displacement bends','','In a crowded, structured cytoplasm a particle does not cover ground as fast as a free walk. The exponent of the mean square displacement says what is holding it up.',
 'a:Exponent:0.75:0.3:1;D:Generalised coefficient (µm²/sᵃ):1:0.01:20;n#:Steps in a track:400:50:1500;m#:Tracks:20:5:100;e:Localisation error (nm):30:0:200;t:Time step (ms):20:1:500;S#:Random seed:3:1:999',
 p=>{const r=rng(p.S),dt=p.t*1e-3,H=p.a/2,N=p.n,
 g=k=>.5*(Math.pow(k+1,2*H)-2*Math.pow(k,2*H)+Math.pow(Math.abs(k-1),2*H)),
 /* Hosking's recursion generates fractional Gaussian noise exactly */
 gs=Float64Array.from({length:N+1},(_,k)=>g(k)),rows=[null],sds=[1];      /* the coefficients are the same for every track */
 for(let i=1,v=1,phi=new Float64Array(0);i<N;i++){
  let num=gs[i];for(let j=0;j<i-1;j++)num-=phi[j]*gs[i-1-j];
  const pNew=num/v,psi=new Float64Array(i);
  for(let j=0;j<i-1;j++)psi[j]=phi[j]-pNew*phi[i-2-j];
  psi[i-1]=pNew;v*=(1-pNew*pNew);rows.push(phi=psi);sds.push(Math.sqrt(Math.max(v,1e-12)));}
 const fgn=()=>{const x=new Float64Array(N);x[0]=r.normal();
  for(let i=1;i<N;i++){const phi=rows[i];let m=0;for(let j=0;j<i;j++)m+=phi[j]*x[i-1-j];x[i]=m+sds[i]*r.normal();}
  return x;},
 scale=Math.sqrt(2*p.D*Math.pow(dt,p.a)),
 tracks=[];
 for(let k=0;k<p.m;k++){const dx=fgn(),dy=fgn(),tr=[[0,0]];let X=0,Y=0;
  for(let i=0;i<N;i++){X+=scale*dx[i];Y+=scale*dy[i];
   tr.push([X+p.e*1e-3*r.normal(),Y+p.e*1e-3*r.normal()]);}
  tracks.push(tr);}
 const lags=lin(1,Math.min(40,p.n/5),15).map(Math.round),
 ms=lags.map(L=>mean(tracks.map(tr=>{let s=0,c=0;for(let i=0;i+L<tr.length;i++){const a=tr[i+L][0]-tr[i][0],b=tr[i+L][1]-tr[i][1];s+=a*a+b*b;c++;}return s/c;}))),
 xs=lags.map(L=>Math.log10(L*dt)),ys=ms.map(Math.log10),
 n=xs.length,sx=xs.reduce((a,v)=>a+v,0),sy=ys.reduce((a,v)=>a+v,0),
 sxx=xs.reduce((a,v)=>a+v*v,0),sxy=xs.reduce((a,v,i)=>a+v*ys[i],0),
 slope=(n*sxy-sx*sy)/(n*sxx-sx*sx),
 inter=(sy-slope*sx)/n,
 offset=4*Math.pow(p.e*1e-3,2),
 free=slope>.9;
 return {metrics:[['Exponent put in',p.a],['Exponent measured',slope],['Error in the exponent',slope-p.a],['Displacement² at one second (µm²)',Math.pow(10,inter)],['Offset from localisation error (µm²)',offset],['Tracks',p.m],['Points per track',p.n],['Apparent coefficient at 1 s (µm²/s)',Math.pow(10,inter)/4],['Reading',free?'ordinary diffusion':slope>.5?'subdiffusion, as crowded cytoplasm gives':'strongly subdiffusive: the particle is nearly trapped']],
 note:'An exponent below one means each step is anticorrelated with the one before, as happens when a particle is caged by its neighbours or moves through a viscoelastic network. Localisation error adds a constant to every displacement and so flattens the curve at short lags, which is the commonest way of measuring an exponent that is too low.',
 plots:[plot('Mean square displacement','log₁₀ lag (s)','log₁₀ displacement² (µm²)',[['Measured',xs,ys],['Fitted line',xs,xs.map(v=>inter+slope*v),'dash']]),
  plot('Two tracks','x (µm)','y (µm)',tracks.slice(0,2).map((tr,i)=>['Track '+(i+1),tr.map(v=>v[0]),tr.map(v=>v[1])]))]};});

E('nuclear-transport','Through the pore and uphill','','The nuclear pore lets small things through and stops large ones, unless they carry a signal. The gradient of RanGTP is what turns that sorting into a pump.',
 'M:Mass of the cargo (kDa):60:1:5000;s:Carries an import signal=Yes|No;n#:Pores on the nucleus:3000:100:20000;r:Transport per pore per second:100:1:1000;c:Cargo in the cytoplasm (µmol/L):1:0.001:50;g:RanGTP gradient (times):500:1:10000;V:Volume of the nucleus (µm³):500:10:5000;l:Leak back (% per minute):2:0:50',
 p=>{const passive=p.M<40,
 carried=p.s==='Yes',
 rate=carried?p.n*p.r:passive?p.n*p.r*Math.exp(-(p.M)/15):0,
 molecules=p.c*1e-6*p.V*1e-15*6.02214076e23,
 fill=rate>0?molecules/rate:Infinity,
 accum=carried?p.g/(1+p.g*p.l/100):passive?1:0,
 ms=lin(1,200,80),rs=ms.map(M=>carried?p.n*p.r:M<40?p.n*p.r*Math.exp(-M/15):0),
 ts=lin(0,600,120),ns=ts.map(t=>accum*(1-Math.exp(-t/Math.max(accum?fill*accum:1,1e-6)))),
 energy=carried?rate:0;
 return {metrics:[['Mass of the cargo (kDa)',p.M],['Crosses without help?',passive?'yes, it is small enough':'no, it is too large'],['Carries a signal?',p.s],['Molecules through the whole envelope per second',rate],['Molecules needed to fill the nucleus',molecules],['Time to reach the level outside (s)',rate>0?fill:'it never gets in'],['Accumulation inside over outside',accum],['Ran hydrolysed per second',energy],['Pores on the nucleus',p.n],['Reading',carried&&accum<=1.2?'the leak undoes the import: hardly any more inside than outside':carried?'the cargo is concentrated inside, paid for by Ran':passive?'it equilibrates, it does not accumulate':'it stays out']],
 note:'Molecules under about forty kilodaltons slip through the mesh of the pore, and the exponential fall with size above that is what makes the pore a sieve. Import receptors cross either way freely; it is the RanGTP gradient, kept up by hydrolysis, that releases the cargo inside and so makes the transport directional.',
 plots:[plot('Transport against size','Mass of the cargo (kDa)','Molecules per second',[['Through the pores',ms,rs],...(carried?[['The same without a signal',ms,ms.map(M=>M<40?p.n*p.r*Math.exp(-M/15):0),'dash']]:[]),['This cargo',[p.M],[rate],'dots']]),
  plot('Filling the nucleus','Time (s)','Inside over outside',[['Accumulation',ts,ns]])]};});

E('vesicle-traffic','Budding, moving and fusing','','A compartment keeps its size because vesicles leave it as fast as they arrive. Sorting is never perfect, and the arithmetic of how good it has to be is unforgiving.',
 'r:Vesicles leaving per second:10:0.1:200;d:Diameter of a vesicle (nm):60:30:300;A:Area of the compartment (µm²):200:5:5000;c:Cargo concentration in the donor (per µm²):1000:1:20000;f:Sorting fidelity (%):95:50:99.99;n#:Steps in the pathway:3:1:8;t:Time (s):60:1:600',
 p=>{const Av=4*PI*Math.pow(p.d/2*1e-3,2),            /* µm² of membrane per vesicle */
 loss=p.r*Av,
 turn=p.A/loss,
 cargo=p.c*Av,
 flux=cargo*p.r,
 ok=Math.pow(p.f/100,p.n),
 wrong=1-ok,
 perDay=p.r*86400,
 ts=lin(0,p.t,120),left=ts.map(t=>100*Math.exp(-t/turn)),
 ns=lin(1,8,8),oks=ns.map(n=>100*Math.pow(p.f/100,n));
 return {metrics:[['Membrane in one vesicle (µm²)',Av],['Membrane leaving per second (µm²/s)',loss],['Time to renew the compartment (s)',turn],['Membrane renewed in the time shown (%)',100*(1-Math.exp(-p.t/turn))],['Cargo molecules per vesicle',cargo],['Cargo delivered per second',flux],['Vesicles per day',perDay],['Correct delivery after '+p.n+' steps (%)',100*ok],['Wrongly delivered (%)',100*wrong],['Fidelity needed for 99 % overall (%)',100*Math.pow(.99,1/p.n)],['Reading',wrong<.05?'the pathway is accurate enough':'errors build up over the steps: retrieval is needed']],
 note:'A sixty-nanometre vesicle carries about a hundredth of a square micrometre of membrane, so a compartment of a few hundred square micrometres sending out ten a second is renewed in about half an hour. Because fidelity multiplies along a pathway, a chain of sorting steps needs retrieval routes to send back what escapes.',
 plots:[plot('Membrane left in the compartment','Time (s)','Membrane not yet renewed (%)',[['Renewal',ts,left]]),
  plot('Fidelity along the pathway','Steps','Correctly delivered (%)',[['Accuracy',ns,oks],['This pathway',[p.n],[100*ok],'dots']])]};});

E('finding-a-small-target','How long to find one molecule','','A protein looking for one site on the genome is a needle in a haystack, and plain three-dimensional diffusion is slower than the measured rate. Sliding along the DNA closes the gap.',
 'D:Diffusion coefficient (µm²/s):5:0.1:100;a:Radius of the target (nm):2:0.2:20;V:Volume of the cell (µm³):1:0.05:5000;n#:Copies of the searcher:10:1:1000;s:Fraction of time sliding (%):50:0:95;l:Length of a slide (bp):50:1:2000;D1:Sliding coefficient (µm²/s):0.05:0.001:1',
 p=>{const k=4*PI*p.D*1e-12*p.a*1e-9,                  /* m³/s */
 kM=k*6.02214076e23*1e3,                               /* per molar per second */
 conc=p.n/(p.V*1e-15)/6.02214076e23,                   /* mol/L */
 t3=1/(k*1e18/p.V*p.n),                                /* s, with volume in µm³ */
 speed=p.l*.34,                                        /* nm covered per slide */
 /* only the free share of the time brings new landings, and the sliding share of the landings reads a whole slide */
 gain=(1-p.s/100)*(1+p.s/100*speed/p.a),
 slide=speed*speed*1e-6/(2*p.D1)*1e3,                  /* ms */
 t=t3/gain,
 ns=lin(1,200,80),ts=ns.map(n=>t3*p.n/n/gain);
 return {metrics:[['Rate constant of capture (M⁻¹s⁻¹)',kM],['Concentration of searchers (nmol/L)',conc*1e9],['Time to find it by diffusion alone (s)',t3],['Speedup from sliding (times)',gain],['Time with sliding (s)',t],['Length of one slide (nm)',speed],['Target radius (nm)',p.a],['Time for one slide (ms)',slide],['Reading',gain<1?'too much sliding: the protein keeps reading the same stretch':t<60?'the site is found within a minute':'slow: more copies would help']],
 note:'The Smoluchowski rate for a two-nanometre target and a protein of five square micrometres a second is around 10⁸ per molar per second, so ten copies in a bacterium need about a second. Alternating three-dimensional hops with one-dimensional sliding along DNA raises the rate, which is how repressors can bind faster than this limit in the test tube, and the gain is best when about half of the time goes into sliding. In a living cell the search takes longer, because the protein also stops at many wrong places.',
 plots:[plot('Search time against the number of searchers','Copies in the cell','Time to find the target (s)',[['Search time',ns,ts],['This number',[p.n],[t],'dots']])]};});

E('gradient-sensing-limit','The smallest gradient a cell can feel','','A cell measures concentration by counting molecules that arrive, and counting is noisy. That sets a hard limit on the gradient it can detect, whatever the machinery inside.',
 'c:Concentration (nmol/L):10:0.01:10000;g:Gradient (% across the cell):5:0.1:100;R:Radius of the cell (µm):5:0.5:50;D:Diffusion of the ligand (µm²/s):100:1:1000;t:Averaging time (s):10:0.1:300;n#:Receptors:50000:100:1000000;K:Binding constant (nmol/L):10:0.01:10000',
 p=>{const C=p.c*1e-9*6.02214076e23/1e15,                     /* molecules per µm³ */
 Dm=p.D,
 noise=1/Math.sqrt(4*PI*Dm*p.R*C*p.t),                  /* relative error, perfect absorber */
 signal=p.g/100,
  occ=p.c/(p.c+p.K),
 recNoise=1/Math.sqrt(p.n*occ*(1-occ)),
 total=Math.hypot(noise,recNoise),
 snr=signal/total/2,                                 /* the difference between two halves, against all the noise */
 minGrad=100*2*total,
 flux=4*PI*Dm*p.R*C,
 gs=lin(.1,100,80),ss=gs.map(g=>(g/100)/total/2),
 able=snr>1;
 return {metrics:[['Molecules per µm³',C],['Molecules arriving per second',flux],['Counted in '+p.t+' s',flux*p.t],['Noise from counting (%)',100*noise],['Noise from the receptors (%)',100*recNoise],['Total noise (%)',100*total],['Gradient across the cell (%)',p.g],['Signal over noise',snr],['Smallest gradient it could feel (%)',minGrad],['Reading',able?'the gradient is detectable':'below the limit of this cell: the noise hides it']],
 note:'Berg and Purcell showed that the precision of a concentration measurement depends only on how many molecules arrive, so averaging longer or growing larger both help as a square root. A bacterium detects gradients of a fraction of a percent along its length by swimming and comparing over seconds, because standing still it could not.',
 plots:[plot('Signal over noise against the gradient','Gradient across the cell (%)','Signal over noise',[['With all the noise',gs,ss],['Detectable',gs,gs.map(()=>1),'dash'],['This gradient',[p.g],[snr],'dots']])]};});

E('phase-separation','Droplets that come out of solution','','Above a saturation concentration a protein separates into droplets, and the concentration outside then stops rising however much more is added. That buffering is half the point of a condensate.',
 'c:Total concentration (µmol/L):20:0.1:500;s:Saturation concentration (µmol/L):5:0.01:100;d:Concentration in the droplet (mmol/L):2:1:100;V:Volume of the cell (µm³):1000:10:20000;g:Surface tension (µN/m):1:0.01:100;M:Mass of the protein (kDa):30:5:500;D:Diffusion outside the droplets (µm²/s):10:0.1:100;n#:Droplets:50:1:1000',
 p=>{const inDrop=Math.max(0,(p.c-p.s))/(p.d*1e3-p.s),
 volume=inDrop*p.V,
 r1=Math.cbrt(3*volume/(4*PI*p.n)),
 partition=p.d*1e3/p.s,
 Vm=p.M*1e3*0.73e-6,                                   /* m³ per mole of protein */
 K=8*(p.g*1e-6)*Vm*Vm*(p.s*1e-3)*(p.D*1e-12)/(9*8.314462618*310)*1e18,  /* µm³/s, LSW */
 ripen=r1>0?(Math.pow(2*r1,3)-Math.pow(r1,3))/Math.max(K,1e-30):Infinity,
 fuse=r1*1e-6/(p.g*1e-6),                              /* viscosity of 1 Pa·s times radius over surface tension */
 ts=lin(0,Math.min(ripen*1.2,1e6),120),rs=ts.map(t=>r1>0?Math.cbrt(Math.pow(r1,3)+K*t):0),
 cs=lin(.1,500,100),outs=cs.map(c=>Math.min(c,p.s)),
 above=p.c>p.s;
 return {metrics:[['Saturation concentration (µmol/L)',p.s],['Concentration outside the droplets (µmol/L)',Math.min(p.c,p.s)],['Concentration inside (mmol/L)',p.d],['Partition coefficient',partition],['Fraction of the cell that is droplet (%)',100*inDrop],['Volume of all droplets (µm³)',volume],['Radius of each droplet (µm)',r1],['Laplace pressure in a droplet (Pa)',r1>0?2*p.g*1e-6/(r1*1e-6):0],['Time to double the radius by ripening (s)',r1>0?ripen:'no droplets'],['Time for two droplets to fuse (s)',r1>0?fuse:'no droplets'],['Reading',above?'droplets form and buffer the concentration outside':'below saturation: one phase only']],
 note:'Once droplets exist, adding more protein makes them bigger but leaves the concentration outside at the saturation value, so a condensate holds the cytoplasm at a fixed concentration. Coarsening by evaporation and recondensation is slow at these tiny surface tensions, which is why condensates in cells grow mainly by meeting and fusing. Fusion is reckoned for a droplet a thousand times more viscous than water.',
 plots:[plot('Concentrations against total','Total concentration (µmol/L)','Outside the droplets (µmol/L)',[['Outside',cs,outs],['Saturation',cs,cs.map(()=>p.s),'dash'],['This cell',[p.c],[Math.min(p.c,p.s)],'dots']]),
  plot('Coarsening by ripening','Time (s)','Radius (µm)',[['Ripening',ts,rs]])]};});

E('size-and-shape-limits','Why cells are the size they are','','Supply comes through the surface and demand grows with the volume, so there is a size at which a sphere cannot feed itself. Every way round it is a change of shape or a change of transport.',
 'R:Radius of the cell (µm):10:0.5:500;M:Demand (µmol per litre per second):20:0.1:200;c:Outside concentration (µmol/L):100:1:2000;D:Diffusion coefficient (µm²/s):1000:10:3000;s:Shape=Sphere|Flat sheet|Long cylinder|With microvilli;f:Extra area from folds (times):1:1:30',
 p=>{const R=p.R,
 V=4/3*PI*R*R*R,
 Asph=4*PI*R*R,
 area=p.s==='Flat sheet'?Asph*3:p.s==='Long cylinder'?Asph*1.5:p.s==='With microvilli'?Asph*p.f:Asph,
 demand=p.M*1e-6*V*1e-15*6.02214076e23,                /* molecules/s */
 supply=4*PI*p.D*1e-12*(R*1e-6)*(p.c*1e-6*6.02214076e23*1e3)*(area/Asph),
 ratio=supply/demand,
 Rmax=Math.sqrt(6*p.D*p.c/p.M)*Math.sqrt(area/Asph),
 sv=area/V,
 inner=p.c-p.M*R*R/(6*p.D)*Asph/area,
 Rs=lin(.5,Math.max(300,R),100),
 sups=Rs.map(r=>4*PI*p.D*1e-12*(r*1e-6)*(p.c*1e-6*6.02214076e23*1e3)*(area/Asph)),
 dems=Rs.map(r=>p.M*1e-6*(4/3*PI*r*r*r)*1e-15*6.02214076e23);
 return {metrics:[['Volume (µm³)',V],['Surface area (µm²)',area],['Surface over volume (per µm)',sv],['Demand (molecules/s)',demand],['Supply by diffusion (molecules/s)',supply],['Supply over demand',ratio],['Concentration at the centre (µmol/L)',inner>0?inner:'it runs out before the centre'],['Radius where supply meets demand (µm)',Math.sqrt(3*p.D*p.c/p.M)*Math.sqrt(area/Asph)],['Largest radius before the centre runs out (µm)',Rmax],['Shape',p.s],['Reading',ratio>1&&inner<=0?'just enough comes in, but the centre starves':ratio>1?'the cell can feed itself by diffusion':'too large for this shape: it needs folds, a flatter shape or stirring']],
 note:'Supply rises with the radius while demand rises with its cube, so the ratio falls as the square: a cell ten times larger is a hundred times worse off. Flattening, branching, folding the surface into microvilli and stirring the inside are the four ways out, and large cells use all of them.',
 plots:[plot('Supply and demand against size','Radius (µm)','Molecules per second',[['Supply',Rs.map(v=>v),sups],['Demand',Rs,dems],['This cell',[R],[demand],'dots']])]};});
})();
