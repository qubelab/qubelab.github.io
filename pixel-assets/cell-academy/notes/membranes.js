/* Theory, equations and reference keys: membranes and transport. */
QSeq.notes(String.raw`
#bilayer-capacitance
A lipid bilayer has a core of two to three nanometres of hydrocarbon between two conducting solutions, so it is a capacitor, and a good one: about one microfarad per square centimetre, a figure so reproducible that it is used to measure the area of a cell. The number follows from the dielectric constant of hydrocarbon, near two, and the thickness of the hydrophobic core. Its consequence is that very little charge has to move to change the potential across a membrane. Charging a whole cell by a hundred millivolts moves only about one ion for every six hundred lipids, which is why a large cell can fire thousands of times before the concentrations inside it change much, even with its pumps stopped.
= C = \frac{ε_0ε_r}{d} || Capacitance of a parallel plate
= Q = CV || Charge needed for a given potential
= \frac{N_{\text{ions}}}{N_{\text{lipids}}} = \frac{CVa}{2e} || Charges moved per lipid, for an area a per lipid in each of the two leaflets
@ fricke1925 cole1968 hille2001 benz1975
? The capacitance of a patch of membrane and how many ions must cross to change its potential.
+ Uses the dielectric constant and thickness rather than a quoted value.
+ Shows directly why the ionic composition of a cell hardly changes when it fires.
- Treats the bilayer as a uniform slab, ignoring the polar head groups.
- Proteins in the membrane raise the real capacitance a little and are not included.
#membrane-permeability
Overton found in the eighteen nineties that a substance crosses a cell membrane at a rate that tracks how well it dissolves in olive oil. That is still the best single rule in membrane transport: a molecule must leave the water, dissolve in the hydrocarbon, diffuse across and come out the other side, so its permeability is the product of a partition coefficient and a diffusion coefficient divided by the thickness. Water is a famous exception, crossing faster than its partitioning predicts, and ions are the other extreme, so slow that sodium would take years to fill a cell through a bare bilayer. Everything a cell needs quickly therefore needs a protein.
= P = \frac{KD}{d} || Permeability from solubility and diffusion
= J = P(c_{\text{out}}-c_{\text{in}}) || Flux across the membrane
= t_{1/2} = \frac{ln 2 V}{PA} || Time for a cell to equilibrate
@ overton1899 finkelstein1976 walter1986 missner2009
? The permeability of a bilayer to a solute, and how long a cell takes to equilibrate with it.
+ The solubility and diffusion steps are kept separate, as Overton's rule requires.
+ Covers twelve orders of magnitude, from water to sodium.
- Carrier-mediated and channel-mediated routes are excluded by construction.
- Unstirred layers next to the membrane, which limit fast permeants, are not modelled.
#osmosis-and-volume
A cell behaves as an osmometer over much of its range: put it in a dilute solution and it swells until the internal osmolarity matches the outside. The relation is not a straight line in volume but in its reciprocal, because the solute inside is fixed while the water is not, and a part of the cell, perhaps a third, is protein and organelle that does not take part at all. The rate of swelling is set by the water permeability, which is high in cells that have aquaporins and ten times lower in those that do not.
= Π = iRTc || Osmotic pressure of a dilute solution
= V = b+\frac{n_{\text{osm}}}{c_{\text{out}}} || Boyle and van 't Hoff relation
= \frac{dV}{dt} = P_fA V_w(c_{\text{in}}-c_{\text{out}}) || Rate of water flow
@ lucke1932 kedem1958 finkelstein1987 verkman1992
? How far a cell swells or shrinks in a given solution, and how quickly it gets there.
+ The non-osmotic volume is treated explicitly rather than ignored.
+ The time course follows from a measured water permeability.
- Regulatory volume decrease, in which a cell pumps solute out, is not included.
- The membrane is assumed not to be stretched enough to change its tension.
#nernst-potential
When a membrane is permeable to one ion only, that ion comes to equilibrium when the electrical work of moving it exactly cancels the entropy gained from diluting it. The result is the Nernst potential, and at body temperature it is about sixty-one millivolts for each tenfold difference in concentration, halved for a divalent ion. Every resting potential, every reversal potential and every reading of a pH electrode rests on it.
= E = \frac{RT}{zF}ln\frac{c_{\text{out}}}{c_{\text{in}}} || Equilibrium potential
= \frac{RT}{F} = 26.7\text{ mV at }37°\text{C} || Thermal voltage
= E = \frac{61.5}{z}log_{10}\frac{c_{\text{out}}}{c_{\text{in}}} || In millivolts per decade
@ nernst1888 hodgkinkatz1949 hille2001 bezanilla2008
? The potential at which the flow of one ion stops, and how it changes with concentration.
+ The slope per decade is computed from the temperature, not assumed.
+ The same expression handles monovalent and divalent ions.
- Applies only to an ion the membrane is permeable to and at equilibrium.
- Activity coefficients are taken as one, which is a few percent out in a cell.
#donnan-equilibrium
A cell is full of protein and nucleic acid that cannot leave, and almost all of it is negatively charged. Small ions then redistribute so that the product of the permeable cation and anion concentrations is the same on both sides, which leaves more cations inside, a small negative potential, and, awkwardly, more total solute inside than out. A cell held by Donnan equilibrium alone would take in water and burst; animal cells escape by pumping sodium out, which is the double Donnan arrangement, while plants and bacteria escape by having a wall.
= \frac{[C^+]_{\text{in}}}{[C^+]_{\text{out}}} = \frac{[A^-]_{\text{out}}}{[A^-]_{\text{in}}} = r || Donnan ratio
= [C^+]_{\text{in}}[A^-]_{\text{in}} = [C^+]_{\text{out}}[A^-]_{\text{out}} || Equal products
= E_{\text{D}} = -\frac{RT}{F}ln r || Donnan potential, negative inside when the trapped charge is negative
@ donnan1911 overbeek1956 tosteson1960 macknight1977
? The way small ions sit either side of a membrane with trapped charge, and the pressure that results.
+ The osmotic consequence, not just the potential, is worked out.
+ Shows why a pump or a wall is needed for a cell to survive.
- Protein charge is taken as fixed, not as a function of pH.
- Only one permeable cation and one anion are treated.
#resting-potential
A real membrane is permeable to several ions at once, and its potential sits where the total current is zero: close to the equilibrium potential of whichever ion is most permeable, which at rest is potassium. The Goldman, Hodgkin and Katz expression weights each concentration by its permeability and reproduces the measured dependence on external potassium, including the fact that the slope falls below sixty millivolts per decade at low concentrations because sodium then matters more. The sodium pump adds a few millivolts of its own by carrying more charge out than it brings in.
= V_m = \frac{RT}{F}ln\frac{P_{\text{K}}[\text{K}]_o+P_{Na}[\text{Na}]_o+P_{Cl}[\text{Cl}]_i}{P_{\text{K}}[\text{K}]_i+P_{Na}[\text{Na}]_i+P_{Cl}[\text{Cl}]_o} || Goldman, Hodgkin and Katz voltage
= V_m = \frac{g_KE_K+g_{Na}E_{Na}+g_{Cl}E_{Cl}}{g_K+g_{Na}+g_{Cl}} || Chord conductance form
= V_{\text{pump}} = -I_{\text{pump}}R_m || Electrogenic contribution
@ goldman1943 hodgkinkatz1949 thomas1972 armstrong2003
? The resting potential of a cell and how far it departs from the potassium equilibrium potential.
+ Both the Goldman and the conductance forms are shown, and they agree.
+ The electrogenic pump is included as a current, not as a fudge.
- Permeabilities are taken as constant with voltage, which they are not.
- Calcium, which contributes little at rest but is not zero, is left out.
#carrier-transport
A carrier is not a hole; it is an enzyme that binds its substrate on one side, changes shape and releases it on the other. That alternating access makes its rate saturate with concentration exactly as an enzyme does, with a half-saturating concentration and a maximum flux, while a channel of the same selectivity would carry a current proportional to concentration without limit. The difference in turnover is enormous: a carrier manages hundreds to thousands a second, a channel ten million.
= J = J_{max}\frac{c}{K_m+c} || Saturating flux
= J_{\text{net}} = J_{max}(\frac{c_{\text{out}}}{K_m+c_{\text{out}}}-\frac{c_{\text{in}}}{K_m+c_{\text{in}}}) || Net flux of a passive carrier
= \frac{J_{\text{channel}}}{J_{\text{carrier}}} ≈ 10^4 || Turnover compared
@ jardetzky1966 widdas1952 stein1986 drew2016
? The flux through a saturable carrier and how it differs from a channel of the same selectivity.
+ Saturation and trans-inhibition both come out of the same scheme.
+ The comparison with a channel is made at matched selectivity.
- The carrier is treated as symmetric, with the same constants on both sides.
- Binding of two substrates in order, as many carriers do, is not represented.
#sodium-pump
The sodium and potassium pump carries three sodium ions out and two potassium in for each molecule of ATP, so it moves net charge and makes a current. A cell of ordinary size carries about a million of them, each turning over a hundred times a second, which is enough to consume a fifth of the resting energy of the whole body and, in a neuron, considerably more. Its stoichiometry is what makes the arrangement stable: without the pump a cell with trapped protein swells, and with it the sodium that leaks in is returned at a cost the cell can meet.
= 3\text{Na}^+_{\text{in}}+2\text{K}^+_{\text{out}}+\text{ATP} → 3\text{Na}^+_{\text{out}}+2\text{K}^+_{\text{in}} || Stoichiometry
= I_{\text{pump}} = eNk_{\text{cat}} || Net current: one charge per cycle
= P_{\text{pump}} = N k_{\text{cat}}ΔG_{\text{ATP}} || Power consumed
@ skou1957 post1972 glynn1985 morth2007
? The current and the energy consumption of the pumps on a cell.
+ The electrogenic current follows from the stoichiometry.
+ Puts the cost in both molecules of ATP and watts, and compares it with the work done against the gradients.
- The pump rate is taken as fixed rather than as a function of sodium and voltage.
- Pump isoforms with different affinities are not distinguished.
#cotransport
A gradient of sodium is a store of free energy, and a protein that carries sodium and a sugar together can spend it to drive the sugar uphill. The limit of the accumulation follows from the energetics alone: with one sodium per sugar it is the exponential of the sodium electrochemical driving force over the thermal voltage, and with two sodium ions it is that squared, which is how the kidney recovers glucose almost completely. Running the carrier backwards, as the sodium and calcium exchanger does when a cell depolarises, is the same arithmetic in reverse.
= Δμ_{Na} = \frac{RT}{F}ln\frac{[\text{Na}]_o}{[\text{Na}]_i}-V_m || Inward driving force on sodium, in volts
= \frac{[S]_i}{[S]_o} = exp(\frac{F(nΔμ_{Na}-zV_m)}{RT}) || Limit of accumulation for a solute of charge z
= ΔG = -nFΔμ_{Na}+RTln\frac{[S]_i}{[S]_o} || Free energy of the cycle
@ crane1960 wright2007 kanner1983 hilgemann1991
? How far a cotransporter can concentrate its substrate on the energy in the sodium gradient.
+ The limit is derived from free energy, so it holds whatever the mechanism.
+ Shows how much the second sodium ion buys.
- Slippage, where the carrier moves one substrate without the other, is not included.
- The kinetics of the cycle are not modelled, only its thermodynamic limit.
#membrane-diffusion
A protein in a membrane is a cylinder in a two-dimensional fluid, and that geometry makes its diffusion coefficient depend only logarithmically on its radius, which is why a dimer moves almost as fast as a monomer. The absolute value is low, around a square micrometre a second, because the membrane is a hundred times more viscous than water. Bleaching a spot and watching it refill measures that coefficient and, just as usefully, the fraction that does not recover, which is the part of the population held by the cytoskeleton or in a raft.
= D = \frac{k_BT}{4πη_mh}(ln\frac{η_mh}{η_wa}-γ) || Saffman and Delbrück result, for a protein much smaller than the length η_mh/2η_w
= F(t) = F_∞(1-exp(-\frac{t D}{w^2/4})) || Recovery after bleaching
= f_{\text{mobile}} = \frac{F_∞-F_0}{F_i-F_0} || Mobile fraction
@ saffmandelbruck1975 axelrod1976 petrov2008 ramadurai2009
? The diffusion coefficient of a membrane protein and the fraction of it that is free to move.
+ Uses the two-dimensional hydrodynamic result, carried on to large radii with the formula of Petrov and Schwille.
+ Recovery curve and immobile fraction are both produced.
- The membrane is taken as a uniform viscous sheet with no domains.
- Obstruction by other proteins at high density is not modelled.
`);
