/* Theory, equations and reference keys: organic, chiral and defect spins. */
QSeq.notes(String.raw`
#hopping-transport
In most organic solids the molecules are only weakly coupled, and a charge stays on one of them until it jumps. The site energies differ by about a tenth of an electronvolt, because every molecule has other neighbours. The charges spend most time on low sites. To move they must be lifted to the energy where most sites lie. A field tilts the landscape and makes jumps forwards easier.
= w_{ij} = w_0 exp(-2κr_{ij}) min(1,e^{-(ε_j-ε_i-e\vec{F}·\vec{r}_{ij})/k_BT}) || Rate of a jump
= ⟨ε⟩ = -\frac{σ^2}{k_BT} || Mean energy in equilibrium
= μ(F→0) ≈ μ_0 exp(-(\frac{2σ}{3k_BT})^2) || Mobility in Gaussian disorder
@ bassler1993 miller1960 pasveer2005
? The time a sheet of charge needs to cross a film after a light flash.
+ The steady state of the whole lattice is solved, without random walks.
+ Shows the effects of temperature and field together.
- Jumps reach only the next neighbours.
- Many charges fill the deep sites and raise the mobility, which is not included.
#space-charge-current
Charges that enter an insulator repel those that follow. At a contact that supplies charges freely, the current is limited only by this space charge. The charge in the layer is proportional to the voltage and so is the speed, which gives a square law. If there are traps, they must be filled first, and the current jumps when they are full. At low voltage the few charges already present act as a resistor.
= j = \frac{9}{8}ε_0ε_rμ\frac{V^2}{L^3} || Law of Mott and Gurney
= V_Ω = \frac{8e n_0L^2}{9ε_0ε_r} || Start of the square law
= V_{TFL} = \frac{e N_tL^2}{2ε_0ε_r} || All traps are filled
@ mott1940 lampert1956 blom1996
? Current against voltage for several thicknesses, on logarithmic scales.
+ Gives the mobility in the direction that matters in a device.
+ The jump measures the density of traps.
- Needs a contact without a barrier for one kind of charge.
- Traps with many different depths change the exponent.
#organic-spin-valve
Carbon and hydrogen are light, so the spin is hardly coupled to the motion and lives for microseconds. But a charge that hops slowly does not get far in this time. The field in the layer helps by carrying the spins along. A second magnet detects what is left. The sign of the effect depends on the interface, where the molecules bind to the metal.
= \frac{ΔR}{R} = \frac{2P_1P_2e^{-d/ℓ}}{1-P_1P_2e^{-d/ℓ}} || Two magnets with loss of spin
= ℓ_s = \sqrt{Dτ}, \quad D = \frac{μk_BT}{e} || Diffusion alone
= \frac{1}{ℓ} = \sqrt{\frac{F^2}{4}+\frac{1}{ℓ_s^2}}-\frac{F}{2}, \quad F = \frac{e E}{k_BT} || With drift in a field
@ xiong2004 yu2002 dediu2009
? The resistance of the layer in a changing field.
+ Shows which mobility is needed for a given thickness.
+ Diffusion and drift are both included.
- Tunnelling through thin spots can imitate the signal.
- The binding at the interface is hidden in the polarisations.
#chiral-spin-filter
Electrons that pass through chiral molecules come out polarized along their motion. The sign changes with the mirror image, and a mixture of equal parts gives nothing. In many experiments the polarisation grows with the length of the molecule. A simple description gives each spin its own exponential attenuation. The detector scatters electrons to the left or right by their spin, and its small efficiency sets the counting time.
= T_± = exp(-(β_0∓\frac{Δβ}{2})L) || Transmission of the two spins, one mirror image
= P = \frac{T_+-T_-}{T_++T_-} = tanh\frac{ΔβL}{2} || Polarisation
= δP = \frac{1}{S\sqrt{N}} || Statistical error of a Mott detector
@ gohler2011 ray1999 naaman2019 evers2022
? Left and right count rates of electrons emitted through the layer.
+ Mirror images and mixtures give a strong internal test.
+ Includes the counting statistics of the experiment.
- The law is a description of data, not an explanation.
- Damage of the molecules by the beam is not included.
#helix-spin-transport
An electron that moves along a helix sees the electric field of the molecule, which acts on its spin. In a chain with hops to the next site only, this effect can be removed by a rotation of the axes. Longer hops create loops, and the rotation no longer fits. In addition, time reversal forbids a polarisation between two contacts with one channel each. Lost phase opens further channels. The polarisation then changes sign with the handedness.
= H = \sum_{n,j}t_jc_{n+j}^†c_n+2is_j cos(jΔφ/2)c_{n+j}^†σ_{n,j}c_n+\text{h.c.} || Helix with spin–orbit coupling
= t_j = t e^{-(ℓ_j-ℓ_1)/ℓ_c} || Hop to neighbour j
= T_{pq} = Tr(Γ_pGΓ_qG^†) || Transmission between contacts
= \sum_qT_{pq}(V_p-V_q) = 0 || Each probe carries no net current
= G(M) = G(-M) || Two contacts, small voltage
@ guo2012 guo2014 bardarson2008 yang2019
? The spin of the current that leaves the molecule.
+ Shows which three conditions are needed in this model.
+ The general law for two contacts is fulfilled exactly.
- The coupling that is needed is much stronger than expected for carbon.
- Vibrations, interaction and the metal surface are missing.
#chiral-junction-statistics
A single molecule between a metal and a magnetic tip gives a different current every time it is contacted. The logarithm of the current is spread like a bell curve. To compare two directions of the magnet, one needs many curves and must state the uncertainty. A slow drift of the tip looks like a spin effect if all curves of one direction are taken first. Changing the direction after every curve removes this error.
= P = \frac{I_+-I_-}{I_++I_-} || Definition used in most papers
= P = tanh\frac{⟨ln I_+⟩-⟨ln I_-⟩}{2} || From the mean logarithms
= SE = \sqrt{\frac{s_+^2+s_-^2}{n}} || Standard error of the difference
= n ≈ 2(\frac{(1.96+0.84)s}{\text{lg}(I_+/I_-)})^2 || Curves for 80 % power at the 5 % level
@ xie2011 evers2022 naaman2019
? Many current–voltage curves for both directions of the magnet.
+ Tells before the experiment how many curves are needed.
+ Shows how a drift creates a false effect.
- Curves on one sample are not fully independent.
- The number describes the junction, not the spin polarisation of the electrons.
#defect-spectroscopy
Defects deep in the gap catch carriers. After a filling pulse they are full, and the capacitance of a diode is lowered. Heat frees the carriers one by one, and the capacitance returns exponentially. The instrument compares the capacitance at two times. The difference is largest at the temperature where the escape rate fits the two times. Other times move the peak, and a straight line gives the depth.
= e_n = σv_{th}N_Ce^{-E_T/k_BT} ∝ T^2e^{-E_T/k_BT} || Escape rate
= S(T) = \frac{ΔC}{C}(e^{-e_nt_1}-e^{-e_nt_2}) || Signal
= e_{max} = \frac{ln(t_2/t_1)}{t_2-t_1} || Rate at the peak
= \frac{ΔC}{C} ≈ \frac{N_T}{2N_D} || Density of traps
@ lang1974 sze2007
? The capacitance of a diode after voltage pulses while it warms up.
+ Finds one defect in a hundred thousand dopant atoms.
+ Each defect has its own peak and line.
- Does not tell which atoms form the defect.
- The capture cross section is taken as independent of temperature.
#host-crystals
A defect spin with long coherence needs a quiet crystal. Most noise comes from magnetic nuclei nearby. They differ from defect to defect, so that lines are shifted and a free signal fades in microseconds. An echo removes constant shifts. What remains are pairs of nuclei that exchange their spins. A large set of simulations showed that the echo time follows a simple power law of density, spin and nuclear g-factor.
= T_2 = 1.5×10^{18}|g|^{-1.6}I^{-1.1}n^{-1.0} \text{ s} || Scaling law, n in 1/cm³
= \frac{1}{T_2^2} = \sum_i\frac{1}{T_{2,i}^2} || Several kinds of nuclei
= T_2^* = \frac{1}{\sqrt{2}πσ_f} || Fading without an echo
@ kanai2022 wolfowicz2021 maze2008
? The fading of an echo and of a free signal of single defects.
+ Compares host crystals within seconds.
+ Shows how much isotope purification helps.
- Electron spins and vibrations are not included.
- The law fails for very few nuclei and for weak fields.
#spin-lattice-relaxation
Vibrations of the crystal change the surroundings of a spin and make it flip. At low temperature a single phonon with exactly the energy of the spin is needed. There are few of them, so the time is long. At higher temperature two phonons work together: one is absorbed and another emitted. If there is an excited spin state within the range of phonons, the spin can climb over it. In molecules, soft local vibrations are often the limit.
= \frac{1}{T_1} = A coth\frac{ħω}{2k_BT} || Direct process
= \frac{1}{T_1} = C T^n || Raman process, n is up to 9
= \frac{1}{T_1} = \frac{1}{τ_0}\frac{1}{e^{Δ/k_BT}-1} || Orbach process
= \frac{1}{T_1} = D\frac{e^{Δ/k_BT}}{(e^{Δ/k_BT}-1)^2} || Local vibration
@ orbach1961 vanvleck1940 abragam1970
? The return of the signal after saturation or inversion, at many temperatures.
+ Shows which process rules in which range.
+ Temperature and field dependence tell the processes apart.
- The strengths are fitted, not calculated.
- Coupling between neighbouring spins adds relaxation without any phonons.
#molecular-magnets
Some molecules contain several metal ions whose spins are locked to one large spin. The axial splitting makes both directions along the axis stable and puts a barrier between them. At low temperature the direction is kept for a long time. When a field brings levels of both sides to the same energy, the spin can tunnel. The loop then shows steps, and their height depends on the sweep rate.
= E_m = -|D|m^2-g μ_Bm B || Levels in a field along the axis
= U = |D|S^2 || Barrier for a whole spin
= B_n = \frac{n|D|}{g μ_B} || Fields where levels cross
= P = 1-exp(-\frac{πΔ^2}{2ħg μ_B|m-m'|dB/dt}) || Landau–Zener formula
@ sessoli1993 thomas1996 wernsdorfer1999 zener1932 goodwin2017
? The magnetization of a crystal in a swept field at low temperature.
+ Barrier, steps and time scale follow from few numbers.
+ Shows quantum tunnelling in an object of several hundred atoms.
- Neighbouring molecules shift the crossing fields, which is ignored.
- Tunnelling from excited levels is not included.
`);
