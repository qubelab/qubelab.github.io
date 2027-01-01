/* Theory, equations and reference keys: quenching and energy transfer. */
QSeq.notes(String.raw`
#stern-volmer
Collisions with a quencher add a decay rate and shorten the lifetime. A complex that is already dark before excitation removes emitters but leaves the lifetime of the others unchanged. Therefore both intensity and lifetime should be measured.
= \frac{F_0}{F} = (1+k_qτ_0[Q])(1+K_S[Q]) || Dynamic and static quenching together
= \frac{τ_0}{τ} = 1+k_qτ_0[Q] || Only the dynamic part changes the lifetime
@ stern eftink
? Intensity and lifetime against the concentration of a quencher.
+ A straight line gives the rate constant.
+ Tells whether a group is open to the solvent.
- Intensity alone cannot separate the two mechanisms.
- Absorption by the quencher must be corrected.
#diffusion-quenching
Smoluchowski calculated how fast spheres meet by diffusion. Collins and Kimball added a finite reaction rate at contact. Pairs that start close react first, so the rate constant falls with time until a steady flow is reached.
= k_d = 4πN_A(r_1+r_2)(D_1+D_2) ≈ \frac{8RT}{3η} || Diffusion limit
= \frac{1}{k_s} = \frac{1}{k_d}+\frac{1}{k_a} || Steady rate constant
= k(t) = k_s[1+\frac{k_a}{k_d}e^{α^2t}erfc(α\sqrt t)] || Early transient
@ smoluchowski collins
? The curved start of a decay in a solution with a quencher.
+ Gives the reaction rate at contact and the diffusion coefficient.
+ Sets the upper limit for all bimolecular reactions.
- Needs high concentrations and short pulses.
- Charges change the result.
#protected-sites
In a protein some fluorophores are buried. The normal plot then bends downwards. Lehrer divided by the change of the signal instead, which gives a straight line whose intercept is the accessible fraction.
= \frac{F_0}{F_0-F} = \frac{1}{f_aK_a[Q]}+\frac{1}{f_a} || Lehrer equation
@ lehrer eftink
? Quenching of a protein by iodide or acrylamide.
+ Counts the exposed tryptophans.
+ Needs only intensities.
- Assumes two clear groups.
- Weak quenching of buried groups gives a wrong fraction.
#fret-distance
The donor and the acceptor couple through their transition dipoles. The coupling falls with the third power of the distance and the rate with the sixth. At the Förster radius half of the excitations are transferred. A spread of distances makes the donor decay non-exponential.
= k_T = \frac{1}{τ_D}(\frac{R_0}{r})^6 || Transfer rate
= E = \frac{1}{1+(r/R_0)^6} = 1-\frac{τ_{DA}}{τ_D} || Efficiency
@ forster stryer lakowicz
? Donor emission and lifetime with and without an acceptor.
+ Measures distances of 2 to 10 nm in solution and in cells.
+ Follows motion in real time.
- The orientation of the dyes is rarely known.
- Dyes are attached with flexible links that blur the distance.
#forster-radius
The rate of transfer can be written with quantities from normal spectra. The donor emission must overlap the acceptor absorption. The sixth root makes the radius insensitive to small errors.
= R_0^6 = \frac{9(ln 10)κ^2Φ_DJ}{128π^5N_An^4} || Förster radius
= J = \int F_D(λ)ε_A(λ)λ^4dλ || Overlap integral with normalized emission
= R_0 = 0.02108(κ^2n^{-4}Φ_DJ)^{1/6} || Radius in nm, J in M⁻¹ cm⁻¹ nm⁴
@ forster forster49
? Spectra and yield of the dyes, which give the range of the transfer.
+ Predicts good dye pairs before synthesis.
+ Errors shrink because of the sixth root.
- Spectra change when the dyes are attached.
- Not valid at very short distances.
#orientation-factor
Two dipoles couple best when they lie in one line and not at all when they are perpendicular in the right way. For fast random rotation the mean of κ² is 2/3. For frozen random dipoles each pair has its own value, and the mean efficiency is lower.
= κ = cos γ-3cos α cos β || General form
= κ^2 = (sin θ_Dsin θ_Acos φ-2cos θ_Dcos θ_A)^2 || With the angles of this experiment
= ⟨κ^2⟩ = \frac{2}{3}, \quad 0≤κ^2≤4 || Mean and limits
@ dale stryer
? The effect of the dipole directions on energy transfer.
+ Polarization measurements limit the possible range.
+ The sixth root softens the error in the distance.
- Cannot be measured directly.
- Rigid dyes can give large errors.
#forster-decay
A donor in solution sees acceptors at all distances. Averaging over random positions gives a stretched exponential. The exponent is the dimension of the space divided by six, so the decay reveals whether molecules lie in a volume, on a surface or along a line.
= I(t) = I_0exp[-\frac{t}{τ}-Γ(1-\frac{d}{6})c(\frac{t}{τ})^{d/6}] || Decay in d dimensions
= c = n V_d(R_0) || Mean number of acceptors within the Förster radius
@ forster49 drake
? The shape of the donor decay among many acceptors.
+ Gives the density of acceptors in a membrane.
+ Shows the dimension of the space.
- Assumes that nothing moves during the lifetime.
- Molecules must not avoid or attract each other.
#dexter
Dexter transfer exchanges two electrons between the molecules. The orbitals must overlap, so the rate falls exponentially and is useful only near contact. The total spin is kept, so a triplet can pass its energy on, which Förster transfer cannot do.
= k_D = KJ'e^{-2(r-r_c)/L} || Exchange rate
= ^3D^*+A → D+{^3}A^* || Allowed for exchange, forbidden for dipoles
@ dexter terenin
? Transfer of triplet energy over short distances.
+ Moves triplet excitons in films and devices.
+ Works without spectral strength of the acceptor.
- Range of only about 1 nm.
- The prefactor is hard to calculate.
#triplet-sensitization
Many molecules have a low triplet yield. A sensitizer such as benzophenone crosses to its triplet state with a yield near one and then transfers the energy by exchange in a collision. The step is limited by diffusion if it is at least 12 kJ/mol downhill.
= k = \frac{k_d}{1+e^{-(E_D-E_A)/R T}} || Rate constant for exothermic and endothermic transfer
= Φ_A = Φ_{isc}\frac{k[A]}{k[A]+1/τ_D} || Triplet yield of the acceptor
@ terenin hammond
? Triplet energies and the rates of transfer between molecules.
+ Reaches triplet states that light cannot reach directly.
+ Many sensitizers with known energies exist.
- Acceptors that change shape break the rule.
- Oxygen must be removed.
#singlet-oxygen
Oxygen has a triplet ground state and a singlet state only 94 kJ/mol above it. Triplet molecules transfer their energy to it. The lifetime of singlet oxygen depends strongly on the solvent, because O–H vibrations take up the energy.
= Φ_Δ = Φ_TS_Δ\frac{k_q[\text{O}_2]}{k_q[\text{O}_2]+1/τ_T} || Quantum yield
= [^1\text{O}_2](t) ∝ e^{-t/τ_Δ}-e^{-t/τ_T} || Signal after a pulse
@ schweitzer
? The weak glow of singlet oxygen at 1270 nm.
+ Direct and specific proof of singlet oxygen.
+ Heavy water makes the signal much stronger.
- Extremely weak, so a sensitive detector is needed.
- Hard to see in living cells.
#tta-upconversion
A sensitizer absorbs low-energy light and passes triplets to an emitter. Two emitter triplets that meet can combine to one excited singlet with higher energy than each photon. The output rises with the square of the light at first and then becomes linear.
= \frac{d[T]}{dt} = g-k_T[T]-k_{TT}[T]^2 || Triplets under steady light
= Φ_{UC} = \frac{1}{2}fΦ_{ISC}Φ_{ET}Φ_{TTA}Φ_F || Quantum yield, at most 0.5
= g_{th} = \frac{k_T^2}{k_{TT}} || Threshold between the two regimes
@ singhrachford monguzzi
? Blue emission from green light and its dependence on power.
+ Works with weak, continuous light such as sunlight.
+ Molecules can be chosen for many colours.
- Oxygen stops the process.
- Molecules must be able to move or be packed closely.
#exciton-migration
An excitation in a crystal or polymer hops between equal molecules like a random walker. It lives until it decays or finds a trap. The mean distance grows with the square root of the lifetime, so doubling the range needs a four times longer life.
= \frac{dP_i}{dt} = k_h(P_{i-1}+P_{i+1}-2P_i)-\frac{P_i}{τ} || Hopping in a chain
= D = k_ha^2, \quad L_D = \sqrt{Dτ} || Diffusion coefficient and diffusion length
@ mikhnenko drake
? The loss of emission by traps in a solid.
+ Gives the diffusion length needed for solar cells.
+ Very small amounts of trap are enough.
- Impurities act as unknown traps.
- Disorder slows hopping with time.
#light-harvesting
Antenna pigments absorb light and pass the energy to the reaction centre. Detailed balance makes the uphill step slower by a Boltzmann factor, so an energy slope acts as a funnel. A large slope is fast and safe but wastes energy as heat.
= \frac{k_{up}}{k_{down}} = e^{-ΔE/k_BT} || Detailed balance
= Φ = k_t\int_0^{∞} P_n dt || Share that is trapped in the last pigment
@ mirkovic forster
? The flow of excitation energy between pigments.
+ Explains quantum yields above 90 percent.
+ The same rules help to design artificial antennas.
- Strongly coupled pigments share excitation and need another theory.
- The real network is three-dimensional.
#excimer
An excimer is a pair that is bound only in the excited state. Its ground state is repulsive, so the emission is broad and has no vibrational structure. The ratio of excimer to monomer light measures how easily the molecules meet.
= M^*+M ⇌ E^* || Formation and dissociation
= \frac{Φ_E}{Φ_M} = \frac{k_{fE}}{k_{fM}}\frac{k_1[M]}{k_d+1/τ_E} || Ratio of the two yields
@ birks
? The ratio of excimer to monomer emission.
+ Reports on viscosity and distance in membranes and polymers.
+ A ratio does not depend on the lamp.
- Pairs that exist before excitation confuse the analysis.
- Oxygen shortens the long lifetimes.
`);
