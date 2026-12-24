/* Theory, equations and reference keys: binding, adsorption and solutions. */
QSeq.notes(String.raw`
#ligand-binding
A binding site is either empty or occupied. The ratio of both follows from the free ligand and the dissociation constant. Usually only the total amount of ligand is known. If the protein takes away a noticeable part of it, the exact balance of matter must be solved. A competitor for the same site shifts the curve to higher ligand concentration without changing its shape.
= K_d = \frac{[P][L]}{[P L]} || Dissociation constant
= [P L] = \frac{s-\sqrt{s^2-4P_0L_0}}{2},\quad s = P_0+L_0+K_d || Exact amount of complex
= ΔG = R T\text{ ln}K_d || Free energy of binding (standard state 1 mol/L)
@ klotz wang hulme
? The share of occupied sites, for example from the change of fluorescence when ligand is added.
+ Exact for any ratio of protein, ligand and competitor.
+ Shows whether an experiment can measure the constant at all.
- Assumes identical, independent sites.
- Needs enough time to reach equilibrium, which can be hours for strong binding.
#itc-titration
Every drop of ligand releases or takes up heat until the sites are full. The size of the first signals gives the heat of binding, the position of the step the number of sites, and its steepness the strength. From these the entropy follows as well. The product of concentration and binding constant, the number c of Wiseman, decides whether the step has a useful shape.
= q_i = ΔH V([P L]_i-[P L]_{i-1}e^{-v/V}) || Heat of one drop, with the liquid that flows over
= ΔG = ΔH-TΔS = R T\text{ ln}K_d || Free energy, heat and entropy
= c = \frac{n P_0}{K_d} || Number of Wiseman
@ wiseman turnbull leavitt
? The electrical power that keeps the sample cell at the temperature of a reference cell after each drop.
+ Measures heat, strength and number of sites in one run, without labels.
+ Works in free solution with natural molecules.
- Needs much more material than optical methods.
- Fails when the heat of binding happens to be near zero.
#cooperative-binding
Haemoglobin has two forms. The tense form binds oxygen weakly and is preferred when empty. Each bound molecule shifts the balance towards the relaxed form, which binds strongly. All four sites change together. The result is an S-shaped curve that is steep at the oxygen pressure of the tissue. Myoglobin has one site and a simple curve.
= Y = \frac{α(1+α)^{n-1}+L c α(1+c α)^{n-1}}{(1+α)^n+L(1+c α)^n} || Model of Monod, Wyman and Changeux
= α = \frac{p}{K_R},\quad c = \frac{K_R}{K_T} || Reduced pressure and ratio of the affinities
= n_H = \frac{\text{d ln}(Y/(1-Y))}{\text{d ln}p} || Hill number
@ mwc hill1910 imai perutz
? The share of sites with oxygen, from the colour of the blood pigment at different oxygen pressures.
+ Explains the S shape with only three numbers.
+ The same model fits many receptors and enzymes.
- Forms in which only some of the units have changed are left out.
- The Hill number is not the number of sites, only a lower limit.
#gas-adsorption
Each place on the surface is empty or holds one atom. Without forces between the atoms this gives the isotherm of Langmuir. The pressure for half coverage follows from the partition function of the gas. If neighbours attract each other, the model is the same as an Ising magnet, with the pressure in the role of the field. Below a critical temperature the coverage jumps.
= θ = \frac{P}{P+P_0},\quad P_0 = \frac{k_B T}{λ^3}e^{-ε/k_B T} || Langmuir isotherm
= P = P_0\frac{θ}{1-θ}e^{-z w θ/k_B T} || Average field for z neighbours with attraction w
= T_c = 0.567\frac{w}{k_B} || Exact critical temperature on the square lattice
@ langmuir fowler hillbook
? The amount of gas on a clean surface at different pressures, by weight, volume or desorption.
+ The binding energy follows from isotherms at two temperatures.
+ The simulation includes the islands that the average field misses.
- Real surfaces have steps and defects with other binding energies.
- Vibrations of the adsorbed atoms change the pressure scale.
#bet-surface-area
Close to its boiling point a gas forms several layers. The first layer is held by the surface, all others almost like a liquid. Brunauer, Emmett and Teller summed over all layers. In a certain range of pressure the data can be drawn as a straight line. Its slope and intercept give the amount in one full layer, and with the size of a molecule the surface area.
= \frac{x}{n(1-x)} = \frac{1}{n_m C}+\frac{C-1}{n_m C}x || Straight line of BET, x is the relative pressure
= C ≈ e^{(E_1-E_L)/R T} || Extra binding of the first layer
= S = n_m N_A a_m || Surface area
@ bet sing rouquerol
? The volume of nitrogen taken up by a powder at 77 K at increasing pressure.
+ Standard method for powders, catalysts and batteries.
+ Needs only simple volume and pressure measurements.
- The result for narrow pores depends on the chosen pressure range.
- The size of the adsorbed molecule is an assumption.
#helix-coil
Each unit of a peptide chain is coiled or part of a helix. A new helix must first fix several units before the first hydrogen bond forms, which costs a factor σ. After that every unit adds a factor s. The matrix method sums over all arrangements. A small σ makes the change sharp, but never a true phase transition, because the chain is one-dimensional.
= h_{i+1} = s(h_i+σc_i),\quad c_{i+1} = h_i+c_i || Weights of chains that end with a helical or a coiled unit
= θ = \frac{s}{N}\frac{∂\text{ ln}Z}{∂s},\quad Z = h_N+c_N || Share of helical units
= σ = 10^{-2}…10^{-4} || Typical start constant of peptides
@ zimmbragg scholtz poland
? The share of helix from the circular dichroism at 222 nm while the peptide is heated.
+ Exact for any chain length, including the frayed ends.
+ Two numbers describe a whole family of peptides.
- Different amino acids have different constants.
- Interactions between side chains are left out.
#dna-melting
The strength of a DNA double strand depends mainly on the stacking of neighbouring pairs. The heat and the entropy of the ten possible neighbours are known from many melting experiments. Their sum gives the melting temperature. Because two strands must meet, it also depends on the concentration. Salt screens the charges of the strands and makes the double strand more stable.
= T_m = \frac{ΔH}{ΔS+R\text{ ln}(C_T/4)} || Melting temperature of two different strands
= ΔS(\text{Na}) = ΔS(1\text{ M})+0.368(N-1)\text{ ln}[\text{Na}^+] || Salt correction in cal/(mol K), N pairs
@ santalucia breslauer marmur
? The absorption at 260 nm, which rises by 20 to 40 % when the strands separate.
+ Predicts melting temperatures of short strands within about 2 °C.
+ Essential for choosing primers for PCR.
- Long DNA opens in pieces and not all at once.
- Magnesium, mismatches and dyes need extra terms.
#debye-huckel
Around each ion there are slightly more ions of opposite charge. This cloud shields the charge beyond the Debye length and lowers the energy of the ion. Its effective concentration, the activity, is then smaller than the real one. The effect grows with the root of the ionic strength. At higher concentration the size of the ions and their water shells become important.
= κ^{-1} = \sqrt{\frac{ε_0ε k_B T}{2N_A q^2 I}} || Debye length
= I = \frac{1}{2}\sum_i c_i z_i^2 || Ionic strength
= \text{log}γ = -\frac{A|z_+z_-|\sqrt{I}}{1+κa} || Activity coefficient with ion diameter a
@ debyehuckel davies robinson
? Activities of salts, from cell voltages, freezing points or solubilities.
+ Exact at very low concentration, without any fitted number.
+ The Debye length also controls colloids, membranes and proteins.
- Fails above about 0.1 mol/L, and earlier for highly charged ions.
- Ions of the same charge but different kind are treated alike.
#donnan-potential
Large charged molecules cannot pass the membrane, but their small partner ions can. Both sides must stay neutral, and each small ion must have the same electrochemical potential on both sides. This is possible only with a voltage across the membrane and an uneven distribution of salt. The extra ions inside also raise the osmotic pressure.
= V = -\frac{R T}{F}\text{ arsinh}\frac{X}{2c_s},\quad X = -z c_M || Donnan voltage, X is the fixed charge as positive partner ions
= c_+c_- = c_s^2 || Product of the salt ions is equal on both sides
= Π = R T(c_M+c_++c_--2c_s) || Osmotic pressure
@ donnan overbeek tanford
? The voltage between both sides of a membrane with two salt bridges, and the osmotic pressure.
+ Explains swelling of gels, cartilage and ion exchangers.
+ Gives the charge of a macromolecule from a simple cell.
- Ideal solutions are assumed, which is rough for high charge.
- In living cells pumps change the balance.
#membrane-potential
Each ion alone would bring the membrane to its own balance voltage. A real membrane lets several ions pass, and the voltage settles where their currents cancel. The most permeable ion has the greatest weight. At rest this is potassium. When sodium channels open, the voltage jumps towards the balance voltage of sodium, and this is the nerve signal.
= E = \frac{R T}{z F}\text{ ln}\frac{c_o}{c_i} || Balance voltage of one ion (Nernst)
= V = \frac{R T}{F}\text{ ln}\frac{P_K K_o+P_N N_o+P_C C_i}{P_K K_i+P_N N_i+P_C C_o} || Goldman equation for K, Na (N) and Cl (C)
@ goldman hodgkinkatz hille
? The voltage inside a cell with a fine glass electrode, while the solution outside is changed.
+ Relates the voltage to channels and concentrations.
+ Changes of outer potassium test it directly.
- Assumes a constant field and independent ions.
- Describes steady states only, not the time course of a nerve signal.
#titration-curve
Every acid group holds its proton or not. The ratio changes by a factor of ten per pH unit. The total charge of the solution must be zero, which fixes the pH after each addition of base. Where half of a group has lost its proton, the pH equals the pK and changes only slowly. This is a buffer. At the equivalence point the pH jumps.
= \text{pH} = \text{p}K+\text{log}\frac{[A^-]}{[H A]} || Equation of Henderson and Hasselbalch
= [H^+]+[\text{Na}^+] = [\text{OH}^-]+\sum_i i[A^{i-}] || Balance of charges
= β = \text{ln}10([H^+]+[\text{OH}^-]+C\frac{K[H^+]}{(K+[H^+])^2}) || Buffer strength of one group
@ henderson hasselbalch vanslyke
? The pH with a glass electrode while base is added drop by drop.
+ Gives amount and pK of an acid in one run.
+ The exact balance works for any number of groups.
- Groups with similar pK values cannot be separated.
- Activities shift the pK values in salty solutions.
`);
