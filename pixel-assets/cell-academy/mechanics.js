/* Cellular Biophysics Academy — the mechanics of cells and their surfaces. */
(()=>{'use strict';const {family,plot,lin,rng}=QSeq,{mean,sd}=QSeq.sg,{KB,bell}=QSeq.cb,PI=Math.PI;
const E=family('cell-mechanics',{title:'Cell Mechanics',tag:'MECHANICS',blurb:'Membrane bending and tension, aspiration into a pipette, cortical tension and cell shape, how bonds break under force, adhesion in flow, traction on a soft gel, the rheology of cytoplasm, migration as a persistent walk, turgor and mechanosensing.',model:'Membranes follow the Helfrich energy and the Laplace law, bonds the Bell and Evans model of forced dissociation, substrates linear elasticity, cytoplasm a power law, and migration a persistent random walk with fixed seeds.'});

E('membrane-tension','Bending and stretching a bilayer','','A bilayer costs little to bend and a great deal to stretch. Those two numbers decide what shapes a cell can take and how hard it is to pull a tube out of one.',
 'k:Bending modulus (kT):20:5:100;s:Tension (µN/m):50:0.1:20000;K:Area expansion modulus (mN/m):240:50:500;R:Radius of the vesicle (µm):10:0.1:100;T:Temperature (°C):37:0:45;r:Radius of the tube, 0 for the natural one (nm):0:0:200',
 p=>{const T=p.T+273.15,kT=KB*T,kappa=p.k*kT,
 sig=p.s*1e-6,                                       /* N/m */
 Ebend=8*PI*kappa/kT,                                /* in kT: a sphere costs 8πκ whatever its size */
 tether=2*PI*Math.sqrt(2*kappa*sig)*1e12,            /* pN */
 rTube=Math.sqrt(kappa/(2*sig))*1e9,                 /* nm */
 fixed=p.r?(PI*kappa/(p.r*1e-9)+2*PI*sig*p.r*1e-9)*1e12:tether,   /* pN, energy per length at the chosen radius */
 strain=100*sig/(p.K*1e-3),
 lysis=10*1e-3,
 ratio=sig/lysis,
 undul=kT/(8*PI*kappa)*Math.log(1+ (p.R*1e-6)*(p.R*1e-6)*sig/kappa),
 ss=lin(.1,Math.max(5000,p.s),100),ts=ss.map(s=>2*PI*Math.sqrt(2*kappa*s*1e-6)*1e12),
 rs=ss.map(s=>Math.sqrt(kappa/(2*s*1e-6))*1e9);
 return {metrics:[['Bending modulus (kT)',p.k],['Energy to make a sphere of any size (kT)',Ebend],['Tension (µN/m)',p.s],['Force to hold a tube (pN)',tether],['Natural radius of that tube (nm)',rTube],['Force at the chosen radius (pN)',fixed],['Areal strain at this tension (%)',strain],['Tension as a fraction of what bursts a cell',ratio],['Area hidden in thermal undulations (%)',100*undul],['Laplace pressure of the vesicle (Pa)',2*sig/(p.R*1e-6)],['Reading',ratio>1?'this tension would burst the membrane':'a tension a cell can hold']],
 note:'Bending costs little: a whole sphere takes some five hundred kT whatever its size, less than a tenth of a kT for each lipid of a small vesicle, which is why vesicles form so readily. Stretching is resisted by an area expansion modulus of some two hundred and forty millinewtons per metre, so a bilayer breaks after only a few percent of stretch. Pulling a tube costs a force set by the geometric mean of bending and tension, typically tens of piconewtons.',
 plots:[plot('Tether force against tension','Tension (µN/m)','Force (pN)',[['Tether force',ss,ts],['This tension',[p.s],[tether],'dots']]),
  plot('Tube radius against tension','Tension (µN/m)','Radius (nm)',[['Radius',ss,rs]])]};});

E('micropipette-aspiration','Sucking a cell into a glass tube','','Apply a suction and watch how far the surface flows in. The slope gives the tension and then the elastic moduli, and raising the suction until it bursts gives the strength.',
 'P:Suction pressure (Pa):1000:1:5000;Rp:Pipette radius (µm):2:0.3:4;Rc:Cell radius (µm):8:5:50;K:Area expansion modulus (mN/m):240:100:500;s:Resting tension (µN/m):30:1:500;b:Burst tension (mN/m):10:1:30',
 p=>{const Rp=p.Rp*1e-6,Rc=p.Rc*1e-6,
 tension=p.P*Rp/(2*(1-Rp/Rc))*1e3,                   /* mN/m from the law of Laplace */
 strain=Math.max(0,100*(tension-p.s*1e-3)/p.K),
 L=Math.max(0,2*strain/100*Rc*Rc/(Rp*(1-Rp/Rc))*1e6),  /* µm drawn in, from the area taken up */
 burstP=2*p.b*1e-3*(1-Rp/Rc)/Rp,
 burst=p.P>burstP,
 ps=lin(1,Math.max(3000,burstP*1.2),100),
 Ls=ps.map(P=>{const t=P*Rp/(2*(1-Rp/Rc))*1e3,st=(t-p.s*1e-3)/p.K;return Math.max(0,2*st*Rc*Rc/(Rp*(1-Rp/Rc))*1e6);}),
 slope=(Ls[60]-Ls[40])/(ps[60]-ps[40]);
 return {metrics:[['Tension in the membrane (mN/m)',tension],['Areal strain (%)',burst?'the membrane has burst':strain],['Length drawn in (µm)',burst?'the membrane has burst':L],['Length in pipette radii',burst?'the membrane has burst':L/p.Rp],['Pressure that would burst it (Pa)',burstP],['Area expansion modulus (mN/m)',p.K],['Slope of length against pressure (µm/Pa)',slope],['Resting tension (µN/m)',p.s],['Reading',burst?'the cell bursts at this suction':L>p.Rp?'the surface flows in past a hemisphere':L>0?'the surface is drawn in a little':'the suction does not overcome the resting tension']],
 note:'The law of Laplace with two radii gives the tension from the suction alone, so the method needs no model of the inside of the cell. Red cells enter smoothly because their membrane has an area reserve; a cell with a stiff cortex resists until the cortex yields.',
 plots:[plot('Aspirated length against pressure','Suction pressure (Pa)','Length drawn in (µm)',[['Aspiration',ps,Ls],['This pressure',[p.P],[L],'dots']])]};});

E('cortical-tension','Why cells are round','','A thin layer of actin and myosin under the membrane pulls the surface tight, so a cell in suspension is a drop with a pressure inside it. Laplace\u2019s law connects the three numbers.',
 's:Cortical tension (mN/m):0.5:0.01:5;R:Radius of the cell (µm):8:1:50;h:Thickness of the cortex (nm):200:50:1000;m:Myosin activity (relative):1:0.1:3;A:Contact with the dish (µm):4:0:20;a:Adhesion energy (µJ/m²):50:0:1000',
 p=>{const sig=p.s*1e-3*p.m,
 R=p.R*1e-6,
 dP=2*sig/R,
 stress=sig/(p.h*1e-9),
 force=dP*PI*Math.pow(p.A*1e-6,2)*1e12,              /* pN pressing on the dish */
 /* spreading: the contact angle from the balance of adhesion and tension */
 cosTh=p.a*1e-6/sig-1,                                /* Young and Dupré: adhesion energy = tension × (1 + cos θ) */
 flat=cosTh>=1,
 theta=flat?0:Math.acos(cosTh)*180/PI,
 contact=flat?Infinity:R*Math.cbrt(4/(Math.pow(1-cosTh,2)*(2+cosTh)))*Math.sqrt(1-cosTh*cosTh)*1e6,   /* a drop of the same volume */
 ss=lin(.01,5,80),ps=ss.map(s=>2*s*1e-3*p.m/R),
 round=dP>20;
 return {metrics:[['Cortical tension (mN/m)',sig*1e3],['Pressure inside the cell (Pa)',dP],['Pressure in millimetres of water',dP/9.81],['Stress in the cortex (kPa)',stress/1e3],['Force on the dish (nN)',force/1e3],['Contact angle (°)',theta],['Radius of the contact (µm)',contact<20*p.R?contact:'it spreads out completely'],['Doubling the radius gives (Pa)',dP/2],['Reading',p.a*1e-6>sig?'adhesion wins: the cell spreads':round?'tension wins: the cell stays round':'a soft, easily deformed cell']],
 note:'Half a millinewton per metre over a cell of eight micrometres is a pressure of just over a hundred pascals, a centimetre of water, and that is what rounds a cell up as it enters mitosis. Whether a cell spreads is a competition between that tension and the energy it gains by sticking, exactly as for a drop on a surface.',
 plots:[plot('Pressure against tension','Cortical tension (mN/m)','Pressure (Pa)',[['Laplace',ss,ps],['This cell',[p.s],[dP],'dots']])]};});

E('bond-rupture','Pulling a bond apart','','A bond under force does not have a strength; it has a lifetime, and that lifetime shortens exponentially with force. Pull faster and it breaks at a higher force, by a logarithm.',
 'k:Off rate with no force (1/s):1:0.0001:100;x:Width of the barrier (nm):0.5:0.05:3;r:Loading rate (pN/s):100:0.1:100000;T:Temperature (°C):37:0:45;F:Force held (pN):10:0:100;c:Bond=Slip bond|Catch bond;n#:Bonds in parallel:1:1:20',
 p=>{const T=p.T+273.15,kT=KB*T*1e21,                /* pN·nm */
 life=F=>p.c==='Catch bond'?1/(p.k*(Math.exp(-F*p.x/kT)*1+Math.exp((F-25)*p.x/kT*2))):1/(p.k*Math.exp(F*p.x/kT)),
 t0=life(0),tF=life(p.F),
 slip=r=>kT/p.x*Math.log(r*p.x/(kT*p.k)),
 /* most likely force: Bell and Evans for a slip bond, the peak of (off rate) × (chance to have survived) for a catch bond */
 peak=r=>{if(p.c!=='Catch bond')return slip(r);let S=0,b=0,at=0;const d=.1;for(let F=0;F<400;F+=d){const k=1/life(F),h=k*Math.exp(-S);S+=k*d/r;if(h>b){b=h;at=F;}if(S>50)break;}return at;},
 fStar=peak(p.r),
 rs=lin(-1,5,80).map(x=>Math.pow(10,x)),
 fs=rs.map(r=>Math.max(0,peak(r))),
 slope=kT/p.x*Math.log(10),
 Fs=lin(0,100,100),ls=Fs.map(life),
 /* n bonds that share the load and break one after another (Williams) */
 team=(()=>{const need=p.r*p.x/(kT*p.k);let lo=0,hi=5000;for(let i=0;i<60;i++){const F=(lo+hi)/2;let s=0;for(let j=1;j<=p.n;j++)s+=Math.exp(-F*p.x/(j*kT))/(j*j);if(1/s<need)lo=F;else hi=F;}return lo;})(),
 best=p.c==='Catch bond'?Math.max(0,(50-Math.log(2)*kT/p.x)/3):0;/* where the slope of the off rate is zero */
 return {metrics:[['Lifetime with no force (s)',t0],['Lifetime at '+p.F+' pN (s)',tF],['Shortening (times)',t0/tF],['Most likely rupture force (pN)',fStar>0?fStar:'it lets go by itself first'],['Force per decade of loading rate (pN)',slope],['Thermal energy kT (pN·nm)',kT],['Force where the lifetime is longest (pN)',best],['Rupture force for '+p.n+' bonds in parallel (pN)',p.c==='Catch bond'?'worked out for slip bonds only':team>1e-6?team:'they let go by themselves first'],['Kind of bond',p.c],['Reading',p.c==='Catch bond'?'a catch bond: pulling makes it live longer, up to a point':'a slip bond: force always shortens its life']],
 note:'The Bell model gives a rupture force that grows as the logarithm of the loading rate, with a slope set by the width of the barrier, so dynamic force spectroscopy maps the energy landscape. Catch bonds, found in selectins and in integrins, reverse that over a range of forces, which is how a cell can hold on more tightly as flow increases.',
 plots:[plot('Rupture force against loading rate','log₁₀ loading rate (pN/s)','Rupture force (pN)',[['Bell and Evans',rs.map(Math.log10),fs],['This rate',[Math.log10(p.r)],[Math.max(0,fStar)],'dots']]),
  plot('Lifetime against force','Force (pN)','Lifetime (s)',[['Lifetime',Fs,ls.map(v=>Math.min(v,t0*10))]])]};});

E('adhesion-in-flow','Holding on in a flowing vessel','','A white cell in a blood vessel is pulled by the flow and held by a handful of bonds. Whether it rolls, sticks or is swept away is a race between bond formation and bond rupture.',
 'w:Wall shear stress (Pa):0.2:0.01:5;R:Radius of the cell (µm):4:1:15;n#:Bonds formed at once:5:1:50;k:Off rate with no force (1/s):1:0.01:50;x:Width of the barrier (nm):0.5:0.05:3;o:On rate per receptor (1/s):10:0.1:200;T:Temperature (°C):37:0:45',
 p=>{const T=p.T+273.15,kT=KB*T*1e21,
 R=p.R*1e-6,
 F=32*p.w*R*R*1e12,                                   /* pN, drag on a sphere at a wall */
 Tq=43.9*p.w*R*R*R,
 perBond=F/p.n,
 off=p.k*Math.exp(Math.min(600,perBond*p.x/kT)),
 life=1/off,
 roll=life*1e3,
 vel=F*1e-12/(6*PI*1e-3*R)*1e6,                       /* µm/s if nothing held it */
 bal=p.o/off,
 ws=lin(.01,5,80),fs=ws.map(w=>32*w*R*R*1e12),
 ls=ws.map(w=>1/(p.k*Math.exp(32*w*R*R*1e12/p.n*p.x/kT))),
 state=bal>3?'firm adhesion':bal>.3?'rolling':'swept away';
 return {metrics:[['Drag force on the cell (pN)',F],['Torque about the contact (pN·µm)',Tq*1e12*1e6],['Force per bond (pN)',perBond],['Off rate under load (1/s)',off<1e9?off:'it tears at once'],['Lifetime of a bond (ms)',off<1e9?roll:'it tears at once'],['Free velocity if it let go (µm/s)',vel],['On rate per receptor (1/s)',p.o],['Formation over rupture',bal],['Bonds needed to roll instead of detach',p.o>p.k?Math.max(1,Math.ceil(F/(kT/p.x*Math.log(p.o/p.k)))):'none would do: they break faster than they form'],['Reading',state]],
 note:'At a tenth of a pascal the drag on a white cell is around fifty piconewtons, shared between a few bonds, so each carries about ten piconewtons and lives for a fraction of a second. Rolling is that cycle repeated: bonds at the front form as fast as bonds at the back break.',
 plots:[plot('Force against shear stress','Wall shear stress (Pa)','Drag force (pN)',[['Drag',ws,fs],['This flow',[p.w],[F],'dots']]),
  plot('Bond lifetime against shear stress','Wall shear stress (Pa)','Lifetime (s)',[['Lifetime',ws,ls]])]};});

E('traction-forces','Measuring the pull of a cell','','A cell on a soft gel dimples it. Measuring how far the beads move and knowing the stiffness of the gel gives the force, and the gel has to be soft enough for the cell to notice.',
 'E:Stiffness of the gel (kPa):10:0.1:100;v:Poisson ratio:0.45:0:0.49;F:Force at one adhesion (nN):20:0.1:200;r:Distance from the adhesion (µm):5:0.5:30;n#:Adhesions:30:1:200;d:Resolution of the bead tracking (nm):20:1:200;A:Area of the cell (µm²):1500:100:10000',
 p=>{const Eg=p.E*1e3,
 u=p.F*1e-9*(1+p.v)/(PI*Eg*p.r*1e-6)*1e9,            /* nm, Boussinesq */
 total=p.F*p.n,
 stress=total*1e-9/(p.A*1e-12),
 visible=u>p.d,
 rs=lin(.5,30,80),us=rs.map(r=>p.F*1e-9*(1+p.v)/(PI*Eg*r*1e-6)*1e9),
 Es=lin(.1,100,80),ues=Es.map(E=>p.F*1e-9*(1+p.v)/(PI*E*1e3*p.r*1e-6)*1e9),
 reach=p.F*1e-9*(1+p.v)/(PI*Eg*p.d*1e-9)*1e6,
 sense=p.E>.5&&p.E<50;
 return {metrics:[['Displacement at '+p.r+' µm (nm)',u],['Total force of the cell (nN)',total],['Mean traction stress (Pa)',stress],['Stiffness of the gel (kPa)',p.E],['Resolution of the tracking (nm)',p.d],['How far the displacement is visible (µm)',reach],['Displacement on a gel ten times stiffer (nm)',u/10],['Force resolved by one bead (nN)',p.F*p.d/u],['Can this adhesion be seen?',visible?'yes':'no, the gel is too stiff for this force'],['Reading',sense?'in the range cells respond to, from brain to muscle':'outside the range most cells can tell apart']],
 note:'A single focal adhesion pulls with tens of nanonewtons and moves the surface of a ten-kilopascal gel by one or two hundred nanometres a few micrometres away, which is why bead tracking works at all. Cells read the stiffness of their surroundings over roughly the range from brain tissue at a kilopascal to muscle at ten.',
 plots:[plot('Displacement against distance','Distance from the adhesion (µm)','Displacement (nm)',[['Elastic half-space',rs,us],['Tracking resolution',rs,rs.map(()=>p.d),'dash'],['This point',[p.r],[u],'dots']]),
  plot('Displacement against stiffness','Stiffness (kPa)','Displacement (nm)',[['Displacement',Es,ues]])]};});

E('cell-rheology','Cytoplasm is neither liquid nor solid','','Push on a cell and it keeps creeping, with no time constant anywhere. Over five decades of frequency the response follows a weak power law, which no spring and dashpot can imitate.',
 'A:Compliance at one second (Pa⁻¹):0.001:0.00001:0.1;b:Power-law exponent:0.2:0.01:0.9;f:Frequency (Hz):1:0.001:1000;F:Force applied (pN):100:1:5000;r:Radius of the bead (µm):2.25:0.1:10;t:Time of the creep (s):10:0.1:300',
 p=>{const J=t=>p.A*Math.pow(t,p.b),
 Jt=J(p.t),
 G0=1/p.A,
 Gstar=G0*Math.pow(2*PI*p.f,p.b)/gamma(1+p.b),
 phase=p.b*90,
 Gp=Gstar*Math.cos(phase*PI/180),Gpp=Gstar*Math.sin(phase*PI/180),
 x=p.F*1e-12*Jt/(6*PI*p.r*1e-6)*1e9,                 /* nm of bead movement */
 ts=lin(.01,Math.max(1,p.t),120),Js=ts.map(J),
 fs=lin(-3,3,80).map(v=>Math.pow(10,v)),Gs=fs.map(f=>G0*Math.pow(2*PI*f,p.b)/gamma(1+p.b)),
 solid=p.b<.1,fluid=p.b>.75;
 return {metrics:[['Compliance at '+p.t+' s (Pa⁻¹)',Jt],['Stiffness at one second (Pa)',G0],['Complex modulus at '+p.f+' Hz (Pa)',Gstar],['Storage modulus (Pa)',Gp],['Loss modulus (Pa)',Gpp],['Loss over storage',Gpp/Gp],['Phase angle (°)',phase],['Bead movement under '+p.F+' pN (nm)',x<1e4?x:'more than the cell is wide'],['Exponent',p.b],['Reading',solid?'almost elastic: a stiff, solid-like cell':fluid?'almost liquid: the cell flows':'a soft glassy material, as most cells are']],
 note:'An exponent near 0.2 means the cell is much closer to a solid than to a liquid but has no single relaxation time, the signature of soft glassy matter. The exponent rises towards one as the cytoskeleton is loosened and falls as the cell is stiffened, so one number describes the whole spectrum.',
 plots:[plot('Creep','Time (s)','Compliance (Pa⁻¹)',[['Power law',ts,Js]]),
  plot('Modulus against frequency','log₁₀ frequency (Hz)','log₁₀ modulus (Pa)',[['Complex modulus',fs.map(Math.log10),Gs.map(Math.log10)],['This frequency',[Math.log10(p.f)],[Math.log10(Gstar)],'dots']])]};
 function gamma(z){const g=7,C=[0.99999999999980993,676.5203681218851,-1259.1392167224028,771.32342877765313,-176.61502916214059,12.507343278686905,-0.13857109526572012,9.9843695780195716e-6,1.5056327351493116e-7];
  if(z<.5)return PI/(Math.sin(PI*z)*gamma(1-z));z-=1;let x=C[0];for(let i=1;i<g+2;i++)x+=C[i]/(z+i);const t=z+g+.5;
  return Math.sqrt(2*PI)*Math.pow(t,z+.5)*Math.exp(-t)*x;}});

E('cell-migration','A crawl with a memory','','A migrating cell keeps its direction for a while and then forgets it. That single time constant turns a straight run at short times into a random walk at long ones.',
 'S:Speed (µm/min):1:0.05:10;P:Persistence time (min):20:3:200;t:Time watched (min):240:10:1000;n#:Cells tracked:40:5:400;g:Chemical gradient (% bias):0:0:50;d:Tracking error (µm):0.2:0:3;s#:Random seed:7:1:999',
 p=>{const r=rng(p.s),dt=1,N=Math.round(p.t/dt),tracks=[];
 for(let k=0;k<p.n;k++){let x=0,y=0,th=2*PI*r();const tr=[[0,0]];
  for(let i=0;i<N;i++){th+=Math.sqrt(2*dt/p.P)*r.normal();
   const bias=p.g/100*dt/p.P*Math.sin(-th);th+=bias;
   x+=p.S*dt*Math.cos(th);y+=p.S*dt*Math.sin(th);tr.push([x+p.d*r.normal(),y+p.d*r.normal()]);}
  tracks.push(tr);}
 const msd=lag=>mean(tracks.map(tr=>{let s=0,c=0;for(let i=0;i+lag<tr.length;i++){const a=tr[i+lag][0]-tr[i][0],b=tr[i+lag][1]-tr[i][1];s+=a*a+b*b;c++;}return s/c;})),
 lags=lin(1,Math.min(100,N/3),30).map(Math.round),
 ms=lags.map(msd),
 theory=lags.map(L=>2*p.S*p.S*p.P*(L-p.P*(1-Math.exp(-L/p.P)))),
 net=mean(tracks.map(tr=>Math.hypot(tr[tr.length-1][0],tr[tr.length-1][1]))),
 path=p.S*p.t,
 straight=net/path,
 drift=mean(tracks.map(tr=>tr[tr.length-1][0]))/p.t,
 diff=p.S*p.S*p.P/2;
 return {metrics:[['Speed (µm/min)',p.S],['Persistence time (min)',p.P],['Path length (µm)',path],['Net displacement (µm)',net],['Straightness',straight],['Random motility coefficient (µm²/min)',diff],['Mean displacement along the gradient (µm/min)',drift],['Displacement expected for a pure random walk (µm)',Math.sqrt(4*diff*p.t)],['Cells tracked',p.n],['Reading',p.t<p.P?'shorter than the memory: the cells move in straight lines':'longer than the memory: the cells diffuse']],
 note:'The mean square displacement of a persistent walk rises as the square of time while the cell remembers its direction and becomes linear once it has forgotten, and the crossover is the persistence time. A weak chemical gradient does not stop the wandering; it only tilts it, which is why chemotaxis needs many cells or a long time to show.',
 plots:[plot('Mean square displacement','log₁₀ lag (min)','log₁₀ displacement² (µm²)',[['Measured',lags.map(Math.log10),ms.map(Math.log10)],['Persistent walk',lags.map(Math.log10),theory.map(v=>Math.log10(Math.max(v,1e-9))),'dash']]),
  plot('Three tracks','x (µm)','y (µm)',tracks.slice(0,3).map((tr,i)=>['Cell '+(i+1),tr.map(v=>v[0]),tr.map(v=>v[1])]))]};});

E('turgor-and-wall','Pressure inside a walled cell','','A plant or bacterial cell is a pressure vessel. The wall carries a stress that is far larger than the pressure itself, because it is thin.',
 'c:Solute inside (mOsm/L):600:50:2000;o:Solute outside (mOsm/L):100:0:1500;T:Temperature (°C):25:0:45;r:Radius of the cell (µm):1:0.2:50;h:Thickness of the wall (nm):30:2:500;E:Stiffness of the wall (GPa):0.5:0.01:10;s:Strength of the wall (MPa):100:5:500',
 p=>{const T=p.T+273.15,
 P=Math.max(0,p.c-p.o)*8.314462618*T,                          /* Pa, since 1 mOsm/L = 1 mol/m³ */
 hoop=P*(p.r*1e-6)/(2*p.h*1e-9),
 rod=2*hoop,
 strain=100*hoop/(p.E*1e9),
 burst=2*p.s*1e6*(p.h*1e-9)/(p.r*1e-6),
 atm=P/101325,
 safety=p.s*1e6/hoop,
 cs=lin(50,2000,80),Ps=cs.map(c=>Math.max(0,c-p.o)*8.314462618*T/101325),
 fine=safety>2;
 return {metrics:[['Turgor pressure (kPa)',P/1e3],['In atmospheres',atm],['Hoop stress in the wall (MPa)',hoop/1e6],['Hoop stress if the cell is a rod (MPa)',rod/1e6],['Strain in the wall (%)',safety<1?'the wall has burst':strain],['Pressure that would burst it (kPa)',burst/1e3],['Safety factor',P?safety:'nothing to hold'],['Stress over pressure (times)',p.r*1e3/(2*p.h)],['Reading',!P?'no turgor: the cell shrinks away from its wall':safety<1?'the wall bursts':fine?'the wall holds the pressure comfortably':'the wall is close to its strength']],
 note:'A few hundred milliosmolar of extra solute is several atmospheres, more than a car tyre, and the thin wall multiplies that into tens of megapascals of stress. Removing the wall leaves a cell that bursts in water within seconds, which is why making protoplasts needs an osmotic support.',
 plots:[plot('Pressure against solute','Solute inside (mOsm/L)','Pressure (atmospheres)',[['Turgor',cs,Ps],['This cell',[p.c],[atm],'dots']])]};});

E('mechanosensing','Feeling a force','','A protein senses force by being pulled open. Whether it opens depends on the work the force does against the energy difference between its two shapes.',
 's:Membrane tension (mN/m):3:0:20;A:Area change on opening (nm²):20:1:40;G:Free energy of opening with no tension (kT):15:0:40;T:Temperature (°C):37:0:45;F:Force on a protein (pN):5:0:40;x:Length gained on unfolding (nm):10:1:40;u:Unfolding energy (kT):20:5:40',
 p=>{const T=p.T+273.15,kT=KB*T,kTpn=kT*1e21,
 work=p.s*1e-3*p.A*1e-18/kT,                         /* in kT */
 dG=p.G-work,
 Po=1/(1+Math.exp(dG)),
 half=p.G*kT/(p.A*1e-18)*1e3,                        /* mN/m at which half the channels are open */
 eFold=kT/(p.A*1e-18)*1e3,                           /* mN/m for an e-fold change */
 workF=p.F*p.x/kTpn,
 dGf=p.u-workF,
 Pu=1/(1+Math.exp(dGf)),
 fHalf=p.u*kTpn/p.x,
 ss=lin(0,20,80),pos=ss.map(s=>1/(1+Math.exp(p.G-s*1e-3*p.A*1e-18/kT))),
 fs=lin(0,40,80),pus=fs.map(F=>1/(1+Math.exp(p.u-F*p.x/kTpn)));
 return {metrics:[['Work done by the tension (kT)',work],['Free energy of opening now (kT)',dG],['Open probability of the channel',Po],['Tension for half the channels open (mN/m)',half],['Tension for an e-fold change (mN/m)',eFold],['Work done by the force on the protein (kT)',workF],['Chance the domain is unfolded',Pu],['Force at which it is half unfolded (pN)',fHalf],['Lysis tension of a bilayer (mN/m)',10],['Reading',p.s>10?'the bilayer would burst at this tension':Po>.5?'the channel is mostly open at this tension':'the channel is mostly shut']],
 note:'A channel with an area change of twenty square nanometres opens over a range of a few millinewtons per metre, which is a sizeable fraction of what bursts a bilayer, so these channels are safety valves. A protein domain with a ten-nanometre extension unfolds at around five to ten piconewtons, which is one motor\u2019s worth of force.',
 plots:[plot('Opening against tension','Membrane tension (mN/m)','Open probability',[['Channel',ss,pos],['This tension',[p.s],[Po],'dots']]),
  plot('Unfolding against force','Force (pN)','Chance of being unfolded',[['Domain',fs,pus],['This force',[p.F],[Pu],'dots']])]};});
})();
