/* Theory, equations and reference keys: photochemical reactions. */
QSeq.notes(String.raw`
#actinometry
Light reduces iron(III) in ferrioxalate to iron(II) with a known quantum yield above one, because the oxalate radical reduces a second iron ion. The iron(II) is measured as its red phenanthroline complex. The result is the number of photons that entered the cell.
= n_{Fe} = \frac{A_{510}V_3}{εl}\frac{V_1}{V_2} || Iron(II) formed, V₁ irradiated, V₂ taken, V₃ final volume
= q = \frac{n_{Fe}}{Φtf} || Photon flux
= Φ_{sample} = \frac{n_{product}}{q t f_{sample}} || Quantum yield of another reaction
@ hatchard montalti
? The number of photons that enter a reaction vessel.
+ Uses the same vessel and light as the real experiment.
+ Does not need a calibrated detector.
- The solution must be handled in red light.
- Works only up to about 500 nm.
#photolysis-kinetics
The rate equals the absorbed photon flux times the quantum yield. If all light is absorbed, the rate is constant. If little is absorbed, it is proportional to the concentration. A product that absorbs at the same wavelength takes away part of the light.
= \frac{d[A]}{dt} = -Φ\frac{I_0}{V}(1-10^{-A_{tot}})\frac{ε_A[A]}{ε_A[A]+ε_B[B]} || General rate law
= k = 2.303ΦI_0ε_Al/V || First-order constant for a clear solution
@ montalti braslavsky
? The concentration of a reactant during irradiation.
+ Gives the quantum yield from one curve.
+ Shows screening by the product.
- Needs good stirring.
- Further reactions of the product are left out.
#photostationary-state
A photoswitch absorbs in both forms. After some time the forward and backward reactions are equally fast, and the composition stays constant. It does not depend on the light intensity unless a thermal reaction competes.
= \frac{[B]}{[A]} = \frac{ε_AΦ_{AB}}{ε_BΦ_{BA}} || Photostationary state without thermal reaction
= \frac{[B]}{[A]} = \frac{k_{AB}}{k_{BA}+k_T} || With a thermal back reaction
@ bandara irie
? The composition of a photoswitch under steady light.
+ The colour of the light sets the composition.
+ Together with the spectra it gives both quantum yields.
- Full conversion is rare because the bands overlap.
- Very weak light gives a wrong result if the thermal step is fast.
#photoswitch-cycles
The thermal lifetime of the less stable form follows the Eyring equation. Azobenzenes return within milliseconds to days, while diarylethenes stay for centuries. Small losses in each cycle add up to fatigue.
= k_T = \frac{k_BT}{h}e^{ΔS^{‡}/R}e^{-ΔH^{‡}/R T} || Eyring equation
= t_{1/2} = \frac{ln2}{k_T} || Thermal half-life
= x_n = (1-p)^n || Share left after n cycles with a loss p
@ irie bandara
? Switching curves, thermal half-life and fatigue.
+ Shows whether a switch is good for memory or for fast motion.
+ The half-life at 20 °C can be predicted from hot samples.
- Side products are often ignored.
- Results in solution differ from those in solids.
#stilbene-isomerization
In the excited state the double bond of stilbene is weak. The molecule twists over a small barrier to a perpendicular shape, from where it falls back to either isomer. In a viscous solvent the motion is slower and more molecules fluoresce.
= k_{iso} = A(1+\frac{η}{η_0})^{-g}e^{-E_a/R T} || Empirical friction law used here
= log Φ_F = C+x log η || Förster–Hoffmann law of molecular rotors
= Φ_{E→Z} = β\frac{k_{iso}}{k_{iso}+k_r} || Isomerization yield
@ waldeck haidekker
? Fluorescence and isomerization in solvents of different viscosity.
+ Measures viscosity inside cells.
+ A test case for theories of friction.
- Polarity also changes the barrier.
- The friction seen by a molecule is not the bulk viscosity.
#surface-crossing
Two electronic states cross along the reaction path. A coupling splits them, and a molecule that moves slowly follows its adiabatic surface. A fast molecule jumps and keeps its electronic character. The simulation moves a quantum wavepacket through the crossing and compares it with the Landau–Zener formula.
= P = exp(-\frac{2πV^2}{ħ vΔF}) || Chance to keep the electronic character
= iħ\frac{∂}{∂t}\vec ψ = [-\frac{ħ^2}{2m}\frac{∂^2}{∂x^2}+\mathbf V(x)]\vec ψ || Coupled Schrödinger equation
@ zener levine
? The population of two electronic states after a crossing.
+ Links speed, slope and coupling in one formula.
+ Explains ultrafast decay through conical intersections.
- Real crossings have many dimensions.
- Molecules can pass the crossing several times.
#orbital-symmetry
In a concerted reaction each orbital keeps its symmetry with respect to the element that stays during the motion. Conrotation keeps a two-fold axis, disrotation a mirror plane. If the filled orbitals lead to the filled orbitals of the product, the reaction is allowed. Excitation moves one electron and reverses the rule.
= 4q\text{ electrons: heat conrotatory, light disrotatory} || Electrocyclic rule
= 4q+2\text{ electrons: heat disrotatory, light conrotatory} || Electrocyclic rule
= E_j = α+2β cos\frac{jπ}{n+1} || Orbital energies of the open chain
@ hoffwood woodward
? Which way the ends of a chain turn during ring closure.
+ Predicts the stereochemistry without calculation.
+ Covers a very large class of reactions.
- Holds only for concerted reactions.
- Says nothing about the quantum yield.
#photocycloaddition
An excited enone reacts with an alkene to a biradical, which closes to a cyclobutane or falls apart again. A double reciprocal plot separates the two factors: the intercept shows the losses in the biradical, and the slope shows the competition with the triplet decay.
= Φ = Φ_{isc}f\frac{k_r[A]}{1/τ+(k_r+k_q)[A]} || Quantum yield
= \frac{1}{Φ} = \frac{1}{Φ_{∞}}(1+\frac{1}{(k_r+k_q)τ[A]}) || Double reciprocal form
@ poplata wagner
? The quantum yield at several alkene concentrations.
+ Gives the lifetime of the triplet without a laser.
+ Shows how much is lost in the biradical.
- Weak data points have a large weight unless corrected.
- Triplet alkenes can add side reactions.
#norrish-reactions
In type I the bond next to the carbonyl group breaks into two radicals. In type II the excited oxygen takes a hydrogen atom from the γ position, and the biradical splits or closes to a cyclobutanol. A triplet quencher such as a diene competes with both.
= Φ_I = Φ_{isc}\frac{k_α}{k_α+k_γ+k_d+k_q[Q]} || Yield of α-cleavage
= \frac{Φ_0}{Φ} = 1+k_qτ_T[Q] || Stern–Volmer law of the products
@ norrish wagner
? The products of a ketone with and without a quencher.
+ Gives absolute rates by comparison with diffusion.
+ Explains how plastics age in the sun.
- The return of the biradical hides part of the reaction.
- Works only if all products come from the triplet.
#cage-effect
Two radicals from one molecule are neighbours at first, held by a cage of solvent. They meet many times before they part. The chance to escape depends on the viscosity, and this lowers the quantum yield of photolysis in liquids.
= Φ_{cage} = \frac{R}{r_0}\frac{k_r}{k_r+k_d}, \quad k_d = 4πR D N_A || Final share of recombination
= S(t) = 1-Φ_{cage}[erfc(a)-e^{-a^2}e^{(a+b)^2}erfc(a+b)] || Survival with a = (r₀ − R)/√(4Dt)
@ frankrab noyes collins
? The yield of free radicals in solvents of different viscosity.
+ Explains low quantum yields in liquids.
+ The time course is visible with short pulses.
- Real cages have structure.
- Spin can block the recombination.
#radical-chain
Light splits a halogen molecule into atoms. Each atom starts a chain that makes many product molecules before two atoms recombine. The rate is proportional to the square root of the light, because two chains end together. Chlorine atoms react fast with hydrogen, bromine atoms very slowly at room temperature.
= \text{X}·+\text{H}_2 → \text{HX}+\text{H}·, \quad \text{H}·+\text{X}_2 → \text{HX}+\text{X}· || Chain
= [X] = \sqrt{\frac{I_a}{k_t[M]}} || Steady state when atoms recombine in pairs
= Φ_{HX} = \frac{2k_2[X][H_2]}{I_a} || Quantum yield
@ bodenstein frankrab
? The number of product molecules per absorbed photon.
+ A quantum yield above two proves a chain reaction.
+ The light dependence shows how chains end.
- Traces of oxygen change the result strongly.
- Mixtures of chlorine and hydrogen can explode.
#photopolymerization
A photoinitiator splits into radicals, which add monomers one after another. The rate grows with the square root of the light. Dissolved oxygen catches the first radicals, so nothing happens until it is used up. Light fades with depth, which limits the thickness.
= R_p = k_p[M]\sqrt{\frac{R_i}{2k_t}} || Rate of polymerization
= R_i = Φ·2.303ε[PI]I_ae^{-2.303ε[PI]z} || Radicals formed at a depth z
= t_{ind} = \frac{[\text{O}_2]}{R_i} || Induction time
@ yagci decker
? The conversion of monomer during light exposure.
+ Fast curing at room temperature.
+ Light can write patterns, as in 3D printing.
- Oxygen makes the surface sticky.
- Deep layers stay soft.
#ozone-layer
Light below 242 nm splits oxygen, and the atoms form ozone. Ozone is split again by longer ultraviolet light, which heats the stratosphere. High up there is little oxygen; low down there is little ultraviolet light, so a layer forms in between.
= \text{O}_2+hν → 2\text{O}, \quad \text{O}+\text{O}_2+M → \text{O}_3+M || Formation
= \text{O}_3+hν → \text{O}+\text{O}_2, \quad \text{O}+\text{O}_3 → 2\text{O}_2 || Cycle and loss
= [\text{O}_3] = [\text{O}_2]\sqrt{\frac{J_2k_2[M]}{J_3k_3}} || Steady state
@ chapman crutzen molina
? The height profile of ozone and the light that it absorbs.
+ Four reactions explain the layer.
+ Shows why catalysts are so important.
- Transport by winds is missing.
- Without catalysts the model gives too much ozone.
#photochemical-smog
NO₂ is split by light of up to 420 nm, and the oxygen atom makes ozone. NO destroys this ozone again within minutes, so the three gases reach a balance. Peroxy radicals from organic vapours turn NO into NO₂ without using ozone, and ozone builds up.
= \text{NO}_2+\text{O}_2+hν → \text{NO}+\text{O}_3, \quad \text{NO}+\text{O}_3 → \text{NO}_2+\text{O}_2 || Cycle; the first step is the sum of NO₂ photolysis and O + O₂ → O₃
= [\text{O}_3] = \frac{J[\text{NO}_2]}{k[\text{NO}]} || Leighton relation
= \text{RO}_2+\text{NO} → \text{RO}+\text{NO}_2 || Step that breaks the balance
@ leighton atkinson madronich
? NO, NO₂ and ozone in air during a sunny day.
+ A simple ratio reveals hidden radicals.
+ Explains the ozone peak in the afternoon.
- Emissions and wind are left out.
- The real chemistry has thousands of reactions.
#photocatalysis
Light above the band gap creates electrons and holes, which reach the surface and react with adsorbed molecules. The rate follows the coverage of the surface. In strong light electron–hole recombination grows faster than the reaction, so the rate rises only with the square root.
= r = \frac{k(I)Kc}{1+Kc} || Langmuir–Hinshelwood law
= k(I) ∝ I\text{ (weak light)}, \quad k(I) ∝ \sqrt I\text{ (strong light)} || Effect of recombination
= ln\frac{c_0}{c}+K(c_0-c) = kKt || Integrated form
@ fujishima hoffmann
? The breakdown of a pollutant on a lit semiconductor.
+ Destroys many organic pollutants completely.
+ Uses cheap and stable powders.
- Pure titanium dioxide uses only ultraviolet light.
- The law alone does not prove the mechanism.
#photocaging
A photolabile group blocks the activity of a molecule. A light flash removes it and releases the active form at a chosen place and time. The photochemical step is fast, but the final release may be a slower dark reaction.
= k_p = 2.303εΦ\frac{I}{N_Ahν} || Photolysis rate
= x = 1-e^{-k_pt} || Converted fraction
= εΦ || Uncaging cross-section, the key number of a cage
@ klan ellis
? The release of an active molecule after a light pulse.
+ Starts a biological process within microseconds.
+ Light can be aimed at one cell.
- Ultraviolet light harms cells.
- By-products can react.
#action-spectrum
If a process is started by one pigment, its efficiency at each wavelength follows the absorption of that pigment. The effect must be measured at small doses and with equal numbers of photons. Other pigments in the sample shift the maximum by screening.
= σ(λ) = 2.303ε(λ)Φ || Photochemical cross-section
= P(λ) = 1-e^{-σF} || Effect of a dose F
= T = \frac{1-10^{-A_s}}{2.303A_s} || Mean light in a layer that screens with absorbance A_s
@ warburg butler
? The size of a light effect at each wavelength.
+ Identifies a pigment without isolating it.
+ Discovered phytochrome and the respiratory enzyme.
- Needs many careful doses.
- Screening and scattering distort the curve.
`);
