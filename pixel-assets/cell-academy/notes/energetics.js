/* Theory, equations and reference keys: bioenergetics. */
QSeq.notes(String.raw`
#redox-potentials
Respiration is a series of oxidation and reduction steps down a ladder of midpoint potentials, from the pair at minus three hundred and twenty millivolts that carries electrons from food to the oxygen pair at plus eight hundred and twenty. The total drop of about one and a seventh volts for two electrons is two hundred and twenty kilojoules a mole, and the chain divides it into three places where enough is released to pump protons. The Nernst expression is the same one that gives ion equilibria, with the ratio of oxidised to reduced species in place of a concentration ratio.
= E = E^{0'}+\frac{RT}{nF}ln\frac{[\text{ox}]}{[\text{red}]} || Nernst relation for a redox pair
= ΔG = -nFΔE || Free energy of an electron transfer
= ΔE = E_{\text{acceptor}}-E_{\text{donor}} || Driving force of a step
@ clark1960 nicholls2013 wikstrom1977 mitchell1961
? The free energy available from a redox step and how many protons it can pump.
+ Works from midpoint potentials and the actual ratios, not from standard values alone.
+ Compares the energy per proton with the energy available at each site.
- Midpoint potentials are taken as pH-independent over the range shown.
- The chain is treated as a sequence of equilibria, not with explicit kinetics.
#proton-motive-force
Mitchell's proposal was that the energy of respiration is stored not as a chemical intermediate but as a gradient of protons across a membrane, with an electrical part and a chemical part that are interchangeable. In a mitochondrion almost all of it is electrical, about a hundred and sixty millivolts of membrane potential, with a pH difference of half a unit or so adding the rest, and the total of around two hundred millivolts is what drives the synthesis of ATP. The conversion factor, the thermal voltage times the natural logarithm of ten, is sixty-one and a half millivolts per pH unit at body temperature.
= Δp = Δψ-\frac{2.303RT}{F}ΔpH || Proton-motive force
= \frac{2.303RT}{F} = 61.5\text{ mV at }37°\text{C} || Millivolts per pH unit
= ΔG_{H^+} = FΔp || Free energy per proton
@ mitchell1961 mitchell1966 nicholls2013 ferguson2010
? The total proton-motive force and how it divides between electrical and chemical parts.
+ Reports the energy per proton and compares it with the cost of making ATP.
+ Makes the interchangeability of the two components explicit.
- The two components are taken as simply additive, as the chemiosmotic theory assumes.
- Local proton domains at the membrane surface are not considered.
#atp-synthase
The synthase is a rotary motor: protons flowing through the membrane sector turn a ring of c subunits, and because the catalytic head has three sites, one full turn makes three molecules of ATP. The number of protons per ATP is therefore the number of c subunits divided by three, which differs between organisms, from eight in animals to fourteen in chloroplasts and fifteen in some cyanobacteria. The motor is reversible, and runs backwards as an ATP-driven pump whenever the proton-motive force falls below what the free energy of ATP demands.
= \frac{H^+}{\text{ATP}} = \frac{c}{3} || Stoichiometry from the ring
= ΔG_{\text{synth}} = ΔG_{\text{ATP}}-\frac{c}{3}FΔp || Net free energy
= T = \frac{3ΔG_{\text{ATP}}}{2π} || Torque needed for one turn
@ boyer1997 walker1998 stock1999 watt2010
? Whether the synthase can run forwards at a given proton-motive force, and the torque and rate it implies.
+ The stoichiometry is derived from the ring size rather than assumed.
+ Reports the torque, which single-molecule experiments measure directly.
- The motor is treated as tightly coupled, with no slip.
- The kinetics are reduced to a maximum rate, not a full cycle.
#respiratory-control
A mitochondrion with nothing to do builds up its proton-motive force until the pumps stall against it, and respiration then falls to whatever the leak demands. Give it ADP and the synthase lets protons back in, the force falls slightly and oxygen consumption jumps several-fold. The ratio of those two rates, the respiratory control ratio, is the standard measure of whether a preparation is intact, and the steepness comes from the strong dependence of the pumps on the force.
= J_{\text{pump}} = J_{max}(1-(\frac{Δp}{Δp_{max}})^n) || Pumping against the force
= \text{RCR} = \frac{J_{\text{state 3}}}{J_{\text{state 4}}} || Respiratory control ratio
= J_{\text{leak}} = C_{\text{leak}}Δp || Ohmic leak; a real one rises more steeply at high force
@ chance1955 nicholls1974 brand2011 nicholls2003
? The oxygen consumption and the proton-motive force at rest and when ATP is being made.
+ Pump, leak and synthase are balanced against each other to find the steady state.
+ The fraction of respiration wasted on leak is reported at each demand.
- The pump relation is phenomenological, chosen to reproduce measured curves.
- Substrate supply is taken as unlimited.
#mitochondrial-potential
A lipophilic cation with a delocalised charge, such as tetraphenylphosphonium or one of the fluorescent dyes, distributes itself across a membrane according to the Nernst relation, so it accumulates tenfold for every sixty-one and a half millivolts. At a hundred and sixty millivolts that is several hundredfold, which is why these dyes stain mitochondria so brightly and why the staining disappears the moment the membrane is uncoupled. The method is quantitative only while the dye is dilute enough not to quench itself or to affect the potential it reports.
= \frac{[D]_{\text{in}}}{[D]_{\text{out}}} = exp(-\frac{zFΔψ}{RT}) || Nernstian accumulation
= Δψ = -\frac{RT}{zF}ln\frac{[D]_{\text{in}}}{[D]_{\text{out}}} || Potential from the ratio
= 61.5\text{ mV per decade} || At body temperature
@ rottenberg1979 ehrenberg1988 nicholls2013 perry2011
? The membrane potential of a mitochondrion from the accumulation of a charged dye.
+ Volume ratio and self-quenching are both accounted for.
+ Shows how steeply the signal depends on the potential.
- Binding of the dye to membranes, which inflates the ratio, is not included.
- The cytoplasmic potential is taken as a fixed offset.
#proton-leak-and-heat
Not every proton that is pumped out comes back through the synthase. Some leak, and in brown fat a protein called thermogenin makes that leak the whole point: the proton-motive force is dissipated as heat rather than captured as ATP, and a newborn or a hibernating mammal warms itself with it. Even in ordinary tissue the leak accounts for a fifth or more of resting respiration, which is a large part of basal metabolic rate.
= P = J_{\text{O}_2} × 470\text{ kJ/mol} || Heat from the oxygen used
= \text{fraction wasted} = \frac{J_{\text{leak}}}{J_{\text{total}}} || Proportion of respiration leaked
= \frac{dT}{dt} = \frac{P}{mc_p} || Rate of warming
@ nicholls1974 cannon2004 brand2005 rolfe1997
? The heat produced by uncoupled mitochondria and the share of respiration that the leak takes.
+ Power is computed from the oxygen used, which holds for any fuel.
+ Puts the result in watts per gram, comparable with measured thermogenesis.
- Blood flow and heat loss are not modelled, so the warming rate is an upper bound.
- The uncoupled share is set by hand rather than worked out from a conductance.
#free-energy-of-atp
The free energy released by hydrolysing ATP is not a constant. Its standard value is about thirty kilojoules a mole, but a cell holds the reaction far from equilibrium, with the ratio of ATP to its products billions of times above where it would settle, and the actual free energy is nearer sixty, which is about twenty-three times the thermal energy. That is the currency that every motor, pump and biosynthetic step is paid in, and it is why a single molecule of ATP can do several tens of piconewton-nanometres of work against a load.
= ΔG = ΔG^{0'}+RTln\frac{[\text{ADP}][P_i]}{[\text{ATP}]} || Actual free energy of hydrolysis
= \frac{ΔG}{k_BT} ≈ 23 || In units of thermal energy
= \text{energy charge} = \frac{[\text{ATP}]+\frac{1}{2}[\text{ADP}]}{[\text{ATP}]+[\text{ADP}]+[\text{AMP}]} || Adenylate energy charge
@ rosing1972 atkinson1968 alberty1969 milo2015
? The free energy actually available from ATP in a cell, given its concentrations.
+ Uses the real concentrations, so the answer is the cellular value, not the standard one.
+ Reports the result in kilojoules and in units of thermal energy.
- Magnesium shifts the standard value through three binding constants, for ATP, ADP and phosphate, and competing ions are left out.
- Ionic strength and pH corrections are not applied separately.
#atp-budget
A cell contains only a few seconds' worth of ATP. The pool turns over so fast that a busy cell remakes the whole of it several times a minute, and a human remakes something close to their own body weight in ATP each day without ever holding more than about a hundred grams of it. Writing the budget out shows where it goes: in most cells protein synthesis and the sodium pump take the largest shares, and in a firing neuron the pump takes most of it.
= t_{\text{pool}} = \frac{[\text{ATP}]V}{J_{\text{demand}}} || Lifetime of the pool
= J_{\text{glycolysis}} = 2J_{\text{glucose}}\text{, } J_{\text{oxidative}} ≈ 30J_{\text{glucose}} || Yields per glucose
= \frac{\text{ATP per day}}{\text{body mass}} ≈ 1 || For a person at rest; a busy cell turns over many times its own mass
@ milo2015 rolfe1997 attwelllaughlin2001 buttgereit1995
? The rate at which a cell uses ATP, where it goes, and how long its pool would last.
+ Demands are listed separately so their shares can be compared.
+ Checks that the supply from glucose matches the demand.
- The shares are typical figures for a mammalian cell, not measured for one cell type.
- Creatine phosphate, which buffers the pool in muscle and brain, is not included.
#photosynthesis-light-reactions
Two photosystems in series lift an electron from water, at plus eight hundred and twenty millivolts, to ferredoxin at minus four hundred and thirty, which is more than one photon can do, hence the Z scheme. Eight photons move four electrons, which releases one molecule of oxygen and stores energy in NADPH and in the proton gradient that makes ATP. A photon at six hundred and eighty nanometres carries a hundred and seventy-six kilojoules a mole, so about a third is kept in NADPH and a few per cent more in ATP, with the rest lost in thermalisation and in the energy needed to keep the reactions irreversible.
= E_{\text{photon}} = \frac{hc}{λ}N_A || Energy per mole of photons
= 2\text{H}_2\text{O}+8hν → \text{O}_2+4\text{H}^++4e^- || Quantum requirement
= η = \frac{\text{energy stored}}{\text{energy absorbed}} || Efficiency of the light reactions
@ hilbendall1960 blankenship2014 emerson1957 dau2008
? The rate of oxygen evolution and the share of absorbed light that is kept in NADPH.
+ The quantum requirement and the photon energy are both explicit.
+ The ratio of ATP to NADPH produced is computed from the stoichiometry.
- Photoinhibition and non-photochemical quenching are not modelled.
- Cyclic electron flow is included only through the ratio, not kinetically.
#oxygen-supply-limit
Oxygen reaches a cell by diffusion, and a lump of tissue consuming it has a concentration that falls parabolically from the surface. Krogh worked out the consequence: beyond a couple of hundred micrometres from a capillary the centre runs out, which is why capillary spacing in active tissue is about that and why an unvascularised tumour stops growing at a similar size. The limit depends on the square root of the ratio of the diffusion coefficient to the consumption rate.
= c(r) = c_0-\frac{M}{6D}(R^2-r^2) || Concentration in a consuming sphere
= R_{max} = \sqrt{\frac{6Dc_0}{M}} || Radius at which the centre reaches zero
= c_0 = \frac{M}{4D}(2R^2ln\frac{R}{r_c}-R^2+r_c^2) || Largest Krogh cylinder R around a capillary of radius r_c
= J_{\text{supply}} = 4πDRc_0 || Diffusive supply to a sphere
@ krogh1919 thomlinson1955 carmeliet2000 wittenberg2003
? The largest radius a tissue can have before its centre runs out of oxygen.
+ Uses the diffusion and consumption values of real tissue.
+ The result is compared with measured capillary spacing.
- The tissue is a uniform sphere or a single Krogh cylinder, not a real network of vessels.
- Myoglobin-facilitated diffusion is not included.
`);
