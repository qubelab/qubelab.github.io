/* Cellular Biophysics Academy — the membrane as a barrier and as a battery. */
(()=>{'use strict';const {family,plot,lin,rng,lg}=QSeq,{L10}=QSeq.ph,{mean}=QSeq.sg,{VT,nernst,ghkV,FAR,RGAS,KB,NAv}=QSeq.cb,PI=Math.PI;
const E=family('cell-membranes',{title:'Membranes & Transport',tag:'MEMBRANES',blurb:'The bilayer as a capacitor and a barrier, permeability and osmosis, equilibrium potentials, the Donnan rule, the resting potential, carriers, pumps and cotransport, and diffusion in the plane of the membrane.',model:'Fluxes use Fick\u2019s law and the constant-field equations, potentials the Nernst and Goldman equations with physiological concentrations, and lateral diffusion the Saffman and Delbr\u00fcck result. Temperatures are in kelvin throughout.'});

E('bilayer-capacitance','The membrane as a capacitor','','A lipid bilayer is two nanometres of oil between two salt solutions, which makes it an unusually good capacitor. Everything electrical about a cell starts from that number.',
 'd:Thickness of the oily core (nm):2.3:1.5:5;e:Relative permittivity of the core:2.1:1.8:4;A:Area of the cell (µm²):1000:10:100000;V:Membrane potential (mV):-70:-150:50;a:Area per lipid (Å²):65:40:90',
 p=>{const e0=8.8541878128e-12,
 C=p.e*e0/(p.d*1e-9),                     /* F/m² */
 Cu=C*1e6/1e4,                            /* µF/cm² */
 Atot=p.A*1e-12,
 Ctot=C*Atot,                             /* F */
 Q=Ctot*Math.abs(p.V)*1e-3,               /* C */
 ions=Q/1.602176634e-19,
 lipids=2*Atot/(p.a*1e-20),
 /* how much the charge changes the bulk concentration of a small cell */
 vol=Math.pow(p.A*1e-12/(4*PI),1.5)*4/3*PI*1e3,   /* litres, for a sphere of that area */
 dC=Q/96485.33212/vol*1e6,                /* µmol/L */
 Efield=Math.abs(p.V)*1e-3/(p.d*1e-9),
 ds=lin(1.5,5,80),Cs=ds.map(d=>p.e*e0/(d*1e-9)*1e2);
 return {metrics:[['Specific capacitance (µF/cm²)',Cu],['Capacitance of the whole cell (pF)',Ctot*1e12],['Charge stored (fC)',Q*1e15],['Charges moved',ions],['Lipids in the membrane',lipids],['Charges per lipid',ions/lipids],['Field across the membrane (MV/m)',Efield/1e6],['Change in internal concentration (µmol/L)',dC],['Is the inside noticeably depleted?',dC<100?'no, the bulk concentrations hardly move':'yes, this is a very small compartment']],
 note:'A bilayer holds about one microfarad per square centimetre whatever the cell, because the thickness of the oily core hardly varies. Charging it to the resting potential moves only about one ion for every nine hundred lipids, which is why the potential costs so little and changes so fast.',
 plots:[plot('Capacitance against thickness','Thickness of the core (nm)','Specific capacitance (µF/cm²)',[['Parallel plate',ds,Cs],['This membrane',[p.d],[Cu],'dots']])]};});

E('membrane-permeability','What crosses a bilayer unaided','','Small greasy molecules dissolve in the bilayer and cross it; ions and sugars do not. The rule Overton found in 1899 still predicts the rate over ten orders of magnitude.',
 's:Solute=Water|Urea|Glycerol|Glucose|Sodium ion;f:Multiply the partition coefficient by:1:0.01:100;D:Diffusion in the bilayer (µm²/s):100:1:500;d:Thickness of the barrier (nm):3:1.5:6;c:Outside concentration (mmol/L):1:0.001:300;A:Area of the cell (µm²):1000:10:100000',
 p=>{const lib={Water:[4.2e-5,2.4e-3],Urea:[1.5e-7,4e-6],Glycerol:[7e-7,5.4e-6],Glucose:[1e-9,2.6e-8],'Sodium ion':[3e-13,1e-12]},
 K=lib[p.s][0]*p.f,
 P=K*p.D*1e-8/(p.d*1e-7),                 /* cm/s from µm²/s and nm */
 Pmeas=lib[p.s][1],
 flux=P*1e-2*p.c,                         /* mol/(m²·s), since 1 mmol/L = 1 mol/m³ */
 N=flux*p.A*1e-12*6.02214076e23,          /* molecules per second */
 vol=4/3*PI*Math.pow(Math.sqrt(p.A*1e-12/(4*PI)),3)*1e3,
 t=p.c*1e-3*vol/(flux*p.A*1e-12+1e-30),
 Ks=lin(-13,-4,100).map(x=>Math.pow(10,x)),Ps=Ks.map(K=>K*p.D*1e-8/(p.d*1e-7));
 return {metrics:[['Partition coefficient of '+p.s,K],['Permeability from the model (cm/s)',P],['Measured for '+p.s+' (cm/s)',Pmeas],['Ratio of model to measurement',P/Pmeas],['Flux at this concentration (mol m⁻² s⁻¹)',flux],['Molecules crossing per second',N],['Time to fill the cell (s)',t],['Half-time for a 10 µm cell (s)',Math.log(2)*(1e-3/6)/(P+1e-30)],['Does it need a protein?',Pmeas>1e-7?'no, it crosses the bilayer on its own':'yes, a channel or carrier is needed']],
 note:'Permeability is how much solute dissolves in the oil times how fast it moves there, divided by the thickness. Over nine decades of partition coefficient the measured permeabilities follow that line, which is why an ion, with a partition coefficient near 10⁻¹³, needs a protein.',
 plots:[plot('Overton rule','log₁₀ partition coefficient','log₁₀ permeability (cm/s)',[['Model',Ks.map(Math.log10),Ps.map(Math.log10)],['Measured solutes',Object.values(lib).map(v=>Math.log10(v[0])),Object.values(lib).map(v=>Math.log10(v[1])),'dots'],['This solute',[Math.log10(K)],[Math.log10(P)],'dots']])]};});

E('osmosis-and-volume','Water follows the solute','','A cell has no pump for water. Its volume is set by how much solute it holds against how much the outside holds, and it reaches that volume within seconds.',
 'o:Outside osmolarity (mOsm/L):150:50:1200;V:Volume in an isotonic solution (µm³):1000:50:20000;b:Volume that cannot shrink (%):30:0:70;L:Water permeability (µm/s per atm):0.2:0.01:5;A:Area of the cell (µm²):1000:10:100000;T:Temperature (°C):37:0:50',
 p=>{const T=p.T+273.15,V0=p.V,b=p.b/100*V0,W0=V0-b,
 solute=300*W0,                           /* mOsm·µm³, conserved */
 Veq=b+solute/p.o,
 osm0=300,                                /* before the shock */
 dPi=(osm0-p.o)*RGAS*T/101325,            /* atm, 1 mOsm/L = 1 mol/m³ */
 Jv=-p.L*dPi,                             /* µm/s of water, inward when the outside is dilute */
 rate=-Jv*p.A,                            /* µm³/s at the start */
 tau=Math.abs((V0-Veq)/(Math.abs(rate)+1e-12)),
 os=lin(100,1200,100),Vs=os.map(o=>(b+solute/o)/V0),
 ts=lin(0,Math.max(.5,6*tau),120),
 Vt=ts.map(t=>Veq+(V0-Veq)*Math.exp(-t/Math.max(tau,1e-4)));
 return {metrics:[['Volume in an isotonic solution (µm³)',V0],['Volume that cannot shrink (µm³)',b],['Osmotically active water (µm³)',W0],['Final volume (µm³)',Veq],['Change in volume (%)',100*(Veq/V0-1)],['Osmotic pressure difference at the start (atm)',dPi],['Water flux at the start (µm/s)',-Jv],['Time constant of the change (s)',tau],['Reading',p.o>330?'the cell shrinks':Veq>1.8*V0?'the cell swells so far that its membrane would tear':p.o<270?'the cell swells':'the cell keeps its volume']],
 note:'Plotting volume against the inverse of outside osmolarity gives a straight line whose intercept is the part of the cell that holds no water: the Boyle and van \u2019t Hoff plot. Water crosses fast enough that a cell reaches its new volume in seconds, or in a fraction of one when it has water channels, so volume always follows solute.',
 plots:[plot('Volume against outside osmolarity','Outside osmolarity (mOsm/L)','Volume / isotonic volume',[['Boyle and van \u2019t Hoff',os,Vs],['This solution',[p.o],[Veq/V0],'dots']]),
  plot('Volume against time','Time (s)','Volume (µm³)',[['Volume',ts,Vt]])]};});

E('nernst-potential','The potential one ion would like','','Each ion has a potential at which its chemical and electrical pulls cancel. Those four numbers set everything a membrane can do.',
 'K:Potassium outside (mmol/L):5:1:150;k:Potassium inside (mmol/L):140:5:200;N:Sodium outside (mmol/L):145:10:200;n:Sodium inside (mmol/L):12:1:150;c:Calcium outside (mmol/L):2:0.1:10;C:Calcium inside (nmol/L):100:10:10000;T:Temperature (°C):37:0:45',
 p=>{const T=p.T+273.15,
 EK=nernst(1,p.K,p.k,T),ENa=nernst(1,p.N,p.n,T),ECa=nernst(2,p.c,p.C*1e-6,T),
 slope=VT(T)*Math.log(10),
 rs=lin(-2,3,100).map(x=>Math.pow(10,x)),
 es=rs.map(r=>VT(T)*Math.log(r)),
 work=Math.abs(ECa)*2*96485.33212*1e-3/4184;
 return {metrics:[['Potassium equilibrium potential (mV)',EK],['Sodium equilibrium potential (mV)',ENa],['Calcium equilibrium potential (mV)',ECa],['Slope of the Nernst line (mV per decade)',slope],['Thermal voltage RT/F (mV)',VT(T)],['Potassium gradient (times)',p.k/p.K],['Calcium gradient (times)',p.c/(p.C*1e-6)],['Work to hold the calcium gradient (kcal/mol)',work],['Which ion is furthest from rest at −70 mV?',Math.abs(ENa+70)>Math.abs(ECa+70)?'sodium':'calcium']],
 note:'The Nernst line has a slope of about 61 mV per decade at body temperature, so the twenty-thousand-fold calcium gradient is worth more than a hundred millivolts. Those gradients are the cell\u2019s stored energy, and opening a channel spends it.',
 plots:[plot('Equilibrium potential against the gradient','log₁₀ (outside / inside)','Potential (mV)',[['One charge',rs.map(Math.log10),es],['Two charges',rs.map(Math.log10),es.map(v=>v/2)],['Potassium',[Math.log10(p.K/p.k)],[EK],'dots'],['Sodium',[Math.log10(p.N/p.n)],[ENa],'dots']])]};});

E('donnan-equilibrium','What a trapped protein does to the salt','','Proteins carry charge and cannot leave. That alone moves the small ions about, creates a potential and draws in water, before any pump is involved.',
 'z#:Charge on each trapped molecule:-10:-60:-1;P:Trapped molecules (mmol/L):4:0.1:30;s:Salt outside (mmol/L):150:10:300;T:Temperature (°C):37:0:45;p:Pump out this fraction of sodium (%):0:0:100',
 p=>{const T=p.T+273.15,X=-p.z*p.P,                /* positive charge that must be balanced */
 /* solve for the inside concentrations with electroneutrality and equal products */
 c=p.s,k=(X+Math.sqrt(X*X+4*c*c))/2,              /* small cation inside */
 an=k-X,
 r=k/c,
 V=VT(T)*Math.log(1/r),
 osmIn=k+an+p.P,osmOut=2*c,
 dPi=(osmIn-osmOut)*RGAS*T/101325,
 pumped=p.p/100,
 osmIn2=osmIn-pumped*(osmIn-osmOut),
 Xs=lin(0,60,80),rs=Xs.map(x=>{const X2=x*p.P,k2=(X2+Math.sqrt(X2*X2+4*c*c))/2;return VT(T)*Math.log(c/k2);});
 return {metrics:[['Fixed charge inside (mmol/L)',X],['Cation inside (mmol/L)',k],['Anion inside (mmol/L)',an],['Ratio of cations inside to outside',r],['Donnan potential (mV)',V],['Osmolarity inside (mOsm/L)',osmIn],['Osmolarity outside (mOsm/L)',osmOut],['Osmotic pressure that would burst the cell (atm)',dPi],['With the pump running (mOsm/L)',osmIn2],['Fate without a pump',dPi>.04?'the cell swells and bursts':'the imbalance is small enough for a membrane to hold']],
 note:'A trapped anion pulls cations in and pushes anions out, which both makes a potential and raises the osmolarity inside. A bare membrane bursts at a few hundredths of an atmosphere. Animal cells answer this by pumping sodium out, so that sodium behaves as if it were outside: the pump is what keeps them from swelling.',
 plots:[plot('Donnan potential against trapped charge','Charge per trapped molecule','Potential (mV)',[['Donnan',Xs,rs],['This cell',[-p.z],[V],'dots']])]};});

E('resting-potential','Adding the ions up','','The resting potential is not any one equilibrium potential but a weighted average, and the weights are the permeabilities. Change a permeability and the potential moves.',
 'k:Permeability of potassium:1:0.01:1;n:Permeability of sodium:0.04:0:1;l:Permeability of chloride:0.45:0:2;K:Potassium outside (mmol/L):5:1:100;T:Temperature (°C):37:0:45;g:Pump current (µA/cm²):0:0:2;R:Membrane resistance (kΩ·cm²):10:0.5:20',
 p=>{const T=p.T+273.15,out={K:p.K,Na:145,Cl:110},inn={K:140,Na:12,Cl:10},
 Vm=ghkV({K:p.k,Na:p.n,Cl:p.l},out,inn,T),
 EK=nernst(1,p.K,inn.K,T),ENa=nernst(1,out.Na,inn.Na,T),ECl=nernst(-1,out.Cl,inn.Cl,T),
 pumpV=-p.g*p.R,                                 /* µA/cm² times kΩ·cm² gives mV */
 Vtot=Vm+pumpV,
 ks=lin(1,100,80),vs=ks.map(K=>ghkV({K:p.k,Na:p.n,Cl:p.l},{K,Na:145,Cl:110},inn,T)),
 ns=lin(0,1,80),vn=ns.map(n=>ghkV({K:p.k,Na:n,Cl:p.l},out,inn,T)),
 frac=Math.abs((Vm-ENa)/(EK-ENa));
 return {metrics:[['Resting potential (mV)',Vm],['Potassium equilibrium potential (mV)',EK],['Sodium equilibrium potential (mV)',ENa],['Chloride equilibrium potential (mV)',ECl],['How far towards potassium (%)',100*frac],['Extra from the electrogenic pump (mV)',pumpV],['Resting potential in all (mV)',Vtot],['Slope against outside potassium (mV per decade)',(ghkV({K:p.k,Na:p.n,Cl:p.l},{K:50,Na:145,Cl:110},inn,T)-ghkV({K:p.k,Na:p.n,Cl:p.l},{K:5,Na:145,Cl:110},inn,T))],['Reading',frac>.9&&frac<1.1?'the membrane behaves as a potassium electrode':'the other ions pull the potential well away from potassium']],
 note:'With the resting permeabilities the membrane sits close to the potassium potential but never reaches it, because the small sodium permeability drags it up. Raising outside potassium depolarises the cell along the Nernst line, which is why potassium in the blood is watched so closely.',
 plots:[plot('Resting potential against outside potassium','log₁₀ potassium outside (mmol/L)','Potential (mV)',[['Goldman',ks.map(Math.log10),vs],['Nernst for potassium',ks.map(Math.log10),ks.map(K=>nernst(1,K,inn.K,T)),'dash'],['This cell',[Math.log10(p.K)],[Vm],'dots']]),
  plot('Potential against sodium permeability','Permeability of sodium','Potential (mV)',[['Goldman',ns,vn]])]};});

E('carrier-transport','A carrier saturates, a channel does not','','A carrier has to bind, change shape and let go, so it can only work so fast. That single difference separates carriers from channels in any measurement.',
 'V:Maximum rate per carrier (1/s):1000:10:100000;K:Half-saturating concentration (mmol/L):5:0.1:50;c:Concentration outside (mmol/L):5:0.01:100;N:Carriers per cell:50000:1000:1000000;i:Inhibitor (fraction of K):0:0:10;m:Kind=Carrier|Channel',
 p=>{const cs=lin(.01,100,160),
 Keff=p.K*(1+p.i),
 rate=c=>p.m==='Carrier'?p.V*c/(Keff+c):p.V*c/p.K*.5,    /* a channel stays proportional */
 v=rate(p.c),
 flux=v*p.N,
 sat=p.m==='Carrier'?100*p.c/(Keff+p.c):0,
 turn=1/p.V*1e3,
 chan=p.V*p.c/p.K*.5*p.N;
 return {metrics:[['Transport per carrier (1/s)',v],['Molecules into the cell per second',flux],['Saturation of the carrier (%)',sat],['Half-saturating concentration used (mmol/L)',Keff],['Time for one cycle (ms)',turn],['If these were channels instead (1/s per protein)',p.V*p.c/p.K*.5],['Ratio at ten times the half-saturating concentration',(p.V*10*.5)/(p.V*10*p.K/(Keff+10*p.K))],['Mechanism',p.m],['What the curve shows',p.m==='Carrier'?'a plateau: the carriers are the bottleneck':'a straight line: nothing saturates']],
 note:'A carrier turns over between a hundred and ten thousand times a second, a channel passes a million ions a second, and the difference shows in the shape of the curve: the carrier saturates with a Michaelis constant, the channel does not. Competitive inhibitors raise that constant without changing the maximum.',
 plots:[plot('Rate against concentration','Concentration outside (mmol/L)','Transport per protein (1/s)',[['Carrier',cs,cs.map(c=>p.V*c/(Keff+c))],['Channel-like',cs,cs.map(c=>p.V*c/p.K*.5)],['This point',[p.c],[v],'dots']])]};});

E('sodium-pump','The pump that pays for everything','','Three sodium out, two potassium in, one molecule of ATP. The stoichiometry makes the pump electrogenic and makes it the largest single item in the energy budget of a resting cell.',
 'n:Pumps per µm²:1000:10:5000;A:Area of the cell (µm²):1000:10:100000;r:Cycles per second per pump:50:1:200;G:Free energy from ATP (kJ/mol):-50:-60:-30;R:Input resistance (MΩ):100:1:2000;V:Membrane potential (mV):-70:-120:0;l:Sodium leak (relative):1:0:4',
 p=>{const N=p.n*p.A,
 cycles=N*p.r,
 Na=3*cycles,K=2*cycles,
 atp=cycles/6.02214076e23*1e18,                 /* amol/s */
 I=cycles*1.602176634e-19*1e12,                 /* pA, one net charge per cycle */
 EK=nernst(1,5,140,310.15),ENa=nernst(1,145,12,310.15),
 cost=(3*(ENa-p.V)+2*(p.V-EK))*FAR*1e-6,          /* kJ/mol to move three sodium out and two potassium in */
 Vrev=3*ENa-2*EK+p.G*1e6/FAR,                     /* mV where the ATP can no longer turn the pump */
 dV=Math.min(I*1e-12*p.R*1e6*1e3,Math.max(0,p.V-Vrev)),
 power=cycles/6.02214076e23*Math.abs(p.G)*1e3*1e15,  /* fW */
 leak=p.l*3*cycles,
 bal=cycles?leak/(3*cycles):0,
 ns=lin(10,5000,80),Is=ns.map(n=>n*p.A*p.r*1.602176634e-19*1e12);
 return {metrics:[['Pumps on the cell',N],['Cycles per second',cycles],['Sodium out per second',Na],['Potassium in per second',K],['ATP used (amol/s)',atp],['Pump current (pA)',I],['Contribution to the potential (mV)',-dV],['Power used by the pump (fW)',power],['Energy needed for one cycle (kJ/mol)',cost],['Share of the ATP energy used (%)',100*cost/Math.abs(p.G)],['Can ATP turn the pump?',cost<=Math.abs(p.G)?'yes':'no, the gradients cost more than the ATP gives'],['Leak in against pump out',bal],['Is the cell in balance?',Math.abs(bal-1)<.1?'yes, pump and leak match':bal>1?'no, sodium is running in faster than it is pumped out':'no, the pump is ahead of the leak']],
 note:'The pump moves one net charge per cycle, so it contributes a few millivolts of hyperpolarisation directly; it cannot push the membrane beyond the voltage where one cycle costs all the energy of the ATP. Stop it and the potential falls at once by that much, then slowly as the gradients run down. In a resting neuron this one protein takes a large share of the ATP budget.',
 plots:[plot('Pump current against density','Pumps per µm²','Current (pA)',[['Pump current',ns,Is],['This cell',[p.n],[I],'dots']])]};});

E('cotransport','Spending the sodium gradient','','A cotransporter lets sodium run downhill and drags something else uphill with it. How far uphill depends only on the sodium gradient and the stoichiometry.',
 'N:Sodium outside (mmol/L):145:50:200;n:Sodium inside (mmol/L):12:1:100;V:Membrane potential (mV):-70:-120:0;s#:Sodium ions per solute:1:1:3;T:Temperature (°C):37:0:45;c:Solute outside (mmol/L):5:0.01:50;k:Solute carried=Glucose (neutral)|Amino acid (neutral)|Chloride (negative)',
 p=>{const T=p.T+273.15,vt=VT(T),
 muNa=vt*Math.log(p.N/p.n)+(-p.V),               /* mV of driving force per sodium, inward */
 z=p.k==='Chloride (negative)'?-1:0,
 drive=p.s*muNa,
 ratio=Math.exp((drive-z*p.V)/vt),                /* a negative solute has to climb against the inside voltage */
 inside=p.c*ratio>1000?'more than any cell could hold':p.c*ratio,
 G=-drive*1e-3*96485.33212*p.s/p.s/1000,          /* kJ per mol of solute */
 ss=[1,2,3],rs=ss.map(s=>Math.exp((s*muNa-z*p.V)/vt)),
 vs=lin(-120,0,80),rv=vs.map(V=>Math.exp((p.s*(vt*Math.log(p.N/p.n)-V)-z*V)/vt));
 return {metrics:[['Driving force on one sodium (mV)',muNa],['Sodium ions per solute',p.s],['Total driving force (mV)',drive],['Free energy available (kJ/mol)',G],['Concentration ratio that can be reached',ratio],['Solute inside at equilibrium (mmol/L)',inside],['With two sodium ions instead',Math.exp((2*muNa-z*p.V)/vt)],['Fraction of the gradient from the voltage (%)',muNa>1?100*(-p.V)/muNa:'sodium has no pull left'],['Reading',ratio>100?'the solute can be concentrated strongly':ratio>1?'the gradient only concentrates the solute a little':'the solute is pushed out, not in']],
 note:'Roughly half of the pull on sodium is chemical and half electrical, so depolarising a cell weakens every sodium-coupled transporter it has. A chloride ion is repelled by the negative inside, which cancels the electrical half for one sodium. Adding a second sodium ion squares the concentrating power, which is why the intestinal and kidney transporters use two.',
 plots:[plot('Concentrating power against stoichiometry','Sodium ions per solute','log₁₀ ratio inside to outside',[['Equilibrium ratio',ss,rs.map(Math.log10),'bar']]),
  plot('Concentrating power against voltage','Membrane potential (mV)','log₁₀ ratio inside to outside',[['Equilibrium ratio',vs,rv.map(Math.log10)]])]};});

E('membrane-diffusion','Moving in the plane of the membrane','','A protein in a membrane diffuses in two dimensions through a viscous sheet, so its size barely matters. That logarithm is the Saffman and Delbrück result.',
 'r:Radius of the protein (nm):2:0.5:20;e:Viscosity of the membrane (Pa·s):0.5:0.01:5;w:Viscosity of the water (mPa·s):0.7:0.3:5;h:Thickness of the membrane (nm):4:3:6;T:Temperature (°C):37:0:45;t:Time watched (s):10:0.1:100;f:Immobile fraction (%):20:0:80',
 p=>{const T=p.T+273.15,eta=p.e,etaw=p.w*1e-3,
 Lsd=eta*p.h*1e-9/(2*etaw),
 /* Saffman and Delbrück for small proteins; the Petrov and Schwille formula carries it on to large ones */
 Dm=r=>{const e=r*1e-9/Lsd,L=Math.log(2/e);
  return KB*T/(4*PI*eta*p.h*1e-9)*(L-.577216+4*e/PI-e*e/2*L)/(1-e*e*e/PI*L+.73761*Math.pow(e,2.74819)/(1+.52119*Math.pow(e,.61465)))*1e12;},
 D=Dm(p.r),   /* µm²/s */
 Dbulk=KB*T/(6*PI*etaw*p.r*1e-9)*1e12,
 d2=Math.sqrt(4*D*p.t),
 rs=lin(.5,20,80),Ds=rs.map(Dm),
 mobile=1-p.f/100,
 ts=lin(0,Math.max(1,p.t),100),rec=ts.map(t=>mobile*(1-Math.exp(-t*D/4)));   /* a bleached spot of radius 2 µm */
 return {metrics:[['Diffusion in the membrane (µm²/s)',D],['Same protein free in water (µm²/s)',Dbulk],['Ratio',Dbulk/D],['Saffman and Delbrück length (µm)',Lsd*1e6],['Distance covered in '+p.t+' s (µm)',d2],['Twice the radius gives (µm²/s)',Dm(2*p.r)],['Mobile fraction (%)',100*mobile],['Time to cross a 10 µm cell (s)',100/(4*D)],['Reading',D>.5?'the protein is freely mobile':'this is a slow, crowded membrane']],
 note:'Because the drag comes from the sheet rather than from the surrounding water, the diffusion coefficient depends only on the logarithm of the radius: doubling the size of a protein slows it by about a tenth, not by half. Recovery after bleaching measures the same number together with the fraction that never moves.',
 plots:[plot('Diffusion against size','Radius of the protein (nm)','Diffusion coefficient (µm²/s)',[['Saffman and Delbrück',rs,Ds],['This protein',[p.r],[D],'dots']]),
  plot('Recovery after bleaching','Time (s)','Fluorescence recovered',[['Recovery',ts,rec]])]};});
})();
