/* Theory notes for the foundation pages and interactive tools; ids are the page file names */
QSeq.notes(String.raw`
#pulse_sequences
A pulse rotates the magnetization about an axis in the transverse plane, and a delay lets the spins precess under their offsets and mutual coupling. Any sequence is therefore an ordered product of rotations. Relaxation is applied after each delay: T_1 returns the populations to equilibrium and T_2 removes the coherences.
= H/h = Δν_A I_z + Δν_B S_z + J I_z S_z || Rotating-frame Hamiltonian of two weakly coupled spins
= ρ(t) = U ρ(0) U^†, \quad U = U_n ⋯ U_2 U_1 || Pulses and delays act in time order, from right to left
= R_φ(β) = exp[-iβ(I_x cos φ + I_y sin φ)] || Ideal pulse with flip angle β and phase φ
= I_x → I_x cos(πJt) + 2I_y S_z sin(πJt) || Evolution of in-phase into antiphase magnetization during a delay t
@ hahn1950 sorensen1984 bloch1946
? Bloch vectors, spectra and populations after any sequence of ideal pulses and delays.
+ Immediate feedback on what each pulse does.
+ Good for learning product operators.
- Ideal, instantaneous pulses and at most two coupled spins.
- Relaxation acts only during delays.
#quantum_gates
A quantum circuit is a sequence of unitary matrices acting on a state vector. Single-qubit gates rotate one Bloch vector. Two-qubit gates such as CNOT can entangle the qubits: the state of each qubit alone is then mixed and its Bloch vector becomes shorter than one.
= |ψ⟩ = U_n ⋯ U_2 U_1 |00⟩ || State after n gates
= \mathbf{r}_A = (⟨σ_x⟩, ⟨σ_y⟩, ⟨σ_z⟩) || Bloch vector of qubit A
= \frac{|0⟩ + |1⟩}{\sqrt{2}} |0⟩ → \frac{|00⟩ + |11⟩}{\sqrt{2}} || A Hadamard gate followed by CNOT prepares a Bell state
= C = \sqrt{1 - |\mathbf{r}_A|^2} || Concurrence of a pure two-qubit state: 0 for product states and 1 for Bell states
@ barenco1995 wootters1998 vandersypen2005
? Basis probabilities, Bloch vectors and concurrence of a one- or two-qubit circuit.
+ Shows entanglement, which single Bloch vectors hide.
- Perfect gates.
- Real devices add noise and readout errors.
#three_channel
Two electrons and one nucleus are driven on separate channels. Echoes remove static offsets, so the remaining modulation reports the couplings: electron–electron dipolar coupling in DEER, and hyperfine coupling in ESEEM and electron–nuclear double resonance.
= H/h = Δν_A S_{1z} + Δν_B S_{2z} + ν_n I_z + d S_{1z}S_{2z} + A S_{1z}I_z + B S_{1z}I_x || Secular Hamiltonian; the term B mixes the nuclear states and causes ESEEM
= V(t) = V_0 cos(2πdt) || Three-pulse DEER echo for an ideal pump pulse at delay t
= ν_{α,β} = \sqrt{(ν_n ± A/2)^2 + (B/2)^2} || Nuclear frequencies in the two electron spin states
= k = (\frac{ν_n B}{ν_α ν_β})^2 || ESEEM modulation depth parameter
@ rowan1965 mims1972 milov1981
? Echo signals of Hahn-echo, DEER, ESEEM and ENDOR-type sequences in one two-electron, one-nucleus system.
+ Compares the methods on the same spins.
- Hard, ideal pulses and one orientation.
- Real spectra are powder averages.
#rp_pulse
Microwave pulses change the spin state of a radical pair while it is alive, and so change which products form. Products that formed before a pulse are kept. A π pulse on only one electron, for example, converts singlet pairs into triplet pairs.
= ρ(t) = e^{-kt} U(t) ρ(0) U^†(t) || Evolution of the surviving pairs for equal singlet and triplet rates
= Φ_S = k \int_0^∞ Tr[P_S ρ(t)] dt || Singlet product yield, summed over all intervals between pulses
= P_S = \frac{1}{4} - \mathbf{S}_1·\mathbf{S}_2 || Projector on the singlet state
@ haberkorn1976 wasielewski1983 araki2000
? Singlet and triplet yields against the timing and angle of microwave pulses.
+ Shows how pulses steer a chemical reaction.
- Instantaneous pulses, equal reaction rates and no spin relaxation.
#rp_three_channel
Separate rotations of electron A, electron B and the nucleus act on a reacting radical pair. The nuclear spin takes part in singlet–triplet mixing through the hyperfine coupling, so a nuclear rotation can change the later reaction yield even though the reaction itself depends only on the electron spins.
= H/h = \frac{μ_B B}{h}(g_A S_{1z} + g_B S_{2z}) - \frac{γ_n}{2π}B I_z + \mathbf{S}·\mathbf{A}·\mathbf{I} + J \mathbf{S}_1·\mathbf{S}_2 + H_{dip}/h || Hamiltonian of two electrons and one nucleus
= ρ → R ρ R^†, \quad R = exp(-iβ S_{1x}) || Ideal rotation on one channel; the other channels use the operators of electron B or the nucleus
= Φ_S + Φ_T = 1 || Every pair reacts through one of the two channels, with or without pulses
@ steiner1989 haberkorn1976 rodgers2009
? Reaction yields after pulses on either electron or on the nucleus.
+ Separates the role of each spin.
- One nucleus only.
- Real pairs have many, and selective pulses are not perfect.
#magnetic_isotopes
A nucleus with non-zero spin has a magnetic moment and precesses in a field. The gyromagnetic ratio sets its frequency and strongly affects its sensitivity. Nuclei with spin above ½ also have an electric quadrupole moment, which often broadens their lines.
= ν_0 = \frac{|γ|}{2π} B_0 || Larmor frequency
= μ_z = γ ħ m, \quad m = -I, …, I || Magnetic moment along the field for each of the 2I + 1 states
= S ∝ N |γ|^3 I(I + 1) B_0^2 || Usual scaling of signal with abundance N, for equal linewidths; coil and noise effects can change the field exponent
@ harris2001 stone2005 purcell1946
? Larmor frequency, spin and natural abundance of common nuclei.
+ Quick choice of nucleus and frequency for an experiment.
- Real sensitivity also depends on relaxation, line width and the probe.
#thermal_polarization
At thermal equilibrium the spin levels follow a Boltzmann distribution. Magnetic energies are far below the thermal energy at room temperature, so nuclear polarization is only parts per million. Electron moments are about 660 times larger than the proton moment, which is the basis of dynamic nuclear polarization.
= p_m = \frac{exp(m hν/k_B T)}{\sum_{m'} exp(m' hν/k_B T)}, \quad ν = \frac{γ}{2π}B || Population of state m
= P = tanh(\frac{hν}{2k_B T}) || Polarization of a spin ½
= P ≈ \frac{(I + 1) hν}{3k_B T} || High-temperature limit of ⟨m⟩/I for any spin I
@ abragam1978 ardenkjaer2003
? Boltzmann polarization of electrons and nuclei against field and temperature.
+ Shows how much signal could be gained by cooling or hyperpolarization.
- Equilibrium only.
- At low temperature T₁ may be too long to reach it.
#triplet_zfs
Two unpaired electrons in a triplet interact through their dipolar field, so the three sublevels are split even without an external field. D measures the axial part and E the departure from axial symmetry. A magnetic field competes with this splitting, and the levels depend on its direction.
= H/h = D(S_z^2 - \frac{2}{3}) + E(S_x^2 - S_y^2) + \frac{g μ_B}{h}\mathbf{B}·\mathbf{S} || Spin Hamiltonian of a triplet
= \frac{D}{3} ± E, \quad -\frac{2D}{3} || Energies of the three sublevels at zero field
= ν_± = D ± \sqrt{(\frac{g μ_B B}{h})^2 + E^2} || Transition frequencies from the state with zero spin projection, for B along z (absolute values apply above the level crossing)
@ hutchison1958 schmidt1967 levanon1975
? Energy levels and transition fields of a triplet, which depend on D, E and field direction.
+ Explains triplet EPR and ODMR spectra exactly.
- One orientation.
- Populations and hyperfine couplings are not included.
#rp_energy
The singlet and the three triplet states of a radical pair are split by exchange, dipolar coupling and the Zeeman effect. Hyperfine coupling and a difference in g mix them. Mixing is most effective where levels come close together, and avoided crossings mark those fields.
= H/h = \frac{μ_B B}{h}(g_A S_{1z} + g_B S_{2z}) - \frac{γ_n}{2π}B I_z + \mathbf{S}·\mathbf{A}·\mathbf{I} + J \mathbf{S}_1·\mathbf{S}_2 + H_{dip}/h || Hamiltonian that is diagonalized at each field
= E_T - E_S = J || Exchange splitting in this sign convention; positive J puts the triplet above the singlet
= ⟨n|P_S|n⟩ || Singlet character of eigenstate n
= g μ_B B ≈ h|J| || Field at which one outer triplet level meets the singlet, without dipolar and hyperfine terms
@ steiner1989 closs1973 rodgers2009
? Energy levels of a radical pair and their singlet character against field.
+ Shows where levels cross and mixing is strongest.
- Levels alone do not give yields.
- Dynamics is needed.
#rp_entanglement
A pair born in the singlet state is maximally entangled. Hyperfine coupling transfers part of this correlation to the nucleus, so the two electrons alone can lose and regain their entanglement. Singlet probability above one half is enough to prove that the electrons are entangled.
= |S⟩ = \frac{|αβ⟩ - |βα⟩}{\sqrt{2}} || Singlet state
= ρ_e = Tr_n ρ || Electron state after averaging over the nucleus
= C ≥ max(0, 2⟨P_S⟩ - 1) || Lower bound on the electronic concurrence
= Tr ρ_e^2 ≤ 1 || Purity; it equals 1 only for a pure electron state
@ wootters1998 cai2010 gauger2011
? Singlet fidelity, coherence and concurrence of a radical pair in time.
+ Links spin chemistry with quantum information measures.
- These quantities are hard to measure in real radical pairs.
#cw_epr
An EPR line appears where the microwave quantum matches an energy difference between spin levels. In a powder or frozen solution every molecular orientation contributes, so anisotropic g, hyperfine and zero-field interactions give broad patterns with peaks at the principal values.
= H/h = \frac{μ_B}{h}\mathbf{B}·\mathbf{g}·\mathbf{S} + D[S_z^2 - \frac{S(S + 1)}{3}] || Electron spin Hamiltonian; hyperfine shifts are added to first order
= g(θ) = \sqrt{g_⊥^2 sin^2 θ + g_∥^2 cos^2 θ} || Effective g for an axial tensor
= B_{res} = \frac{hν}{g(θ) μ_B} || Resonance field for S = ½ without hyperfine coupling
= I(B) = \int_0^1 w(θ) f(B - B_{res}(θ)) d(cos θ) || Powder average with transition weight w and line shape f; CW detection records its field derivative
@ stoll2006 hutchison1958
? First-derivative EPR spectrum of a powder with g, hyperfine and zero-field anisotropy.
+ Shows how each parameter shapes the spectrum.
- Simplified line shapes.
- No saturation or slow motion.
#rp_semiclassical
Real radicals have many magnetic nuclei, and the full quantum problem grows exponentially with their number. The semiclassical model replaces the nuclei of each radical by one random static field. Averaging over many random fields gives the typical MARY curve.
= σ_i^2 = \frac{1}{3} \sum_k A_{ik}^2 I_k(I_k + 1) || Variance of each field component of radical i
= P(\mathbf{b}_i) = \frac{1}{(2πσ_i^2)^{3/2}} exp(-\frac{|\mathbf{b}_i|^2}{2σ_i^2}) || Gaussian distribution of the hyperfine field, in frequency units
= Φ_S(B) = \int \int P(\mathbf{b}_A) P(\mathbf{b}_B) Φ_S(B; \mathbf{b}_A, \mathbf{b}_B) d\mathbf{b}_A d\mathbf{b}_B || Average yield, estimated here by Monte Carlo sampling
@ schulten1978 weller1983 steiner1989
? Singlet probability averaged over random nuclear fields.
+ Handles many nuclei at low cost.
- Misses quantum beats of single nuclei and long-time effects.
#rp_advanced_kinetics
Singlet and triplet pairs usually react at different rates, and random motion causes spin relaxation. Both effects are added to the equation of motion of the density matrix. Yields then follow from a single linear equation instead of a long time integration.
= \frac{dρ}{dt} = -2πi[H/h, ρ] - \frac{k_S + k_{BET}}{2}\{P_S, ρ\} - \frac{k_T}{2}\{P_T, ρ\} - k_{esc} ρ + \sum_j k_j D[L_j]ρ || Haberkorn reaction terms with escape and Lindblad relaxation
= D[L]ρ = LρL^† - \frac{1}{2}\{L^†L, ρ\} || Lindblad dissipator
= Φ_S = k_S \int_0^∞ Tr[P_S ρ] dt = -k_S Tr[P_S Λ^{-1} ρ(0)] || Yield from the inverse of the total Liouvillian Λ
@ haberkorn1976 lindblad1976 gorini1976 kattnig2016
? Yields with unequal singlet and triplet rates, dephasing and relaxation.
+ Shows how reaction and relaxation compete.
- Many parameters, which data rarely fix independently.
#rp_gradient
If a reaction yield depends on the magnetic field, a field that changes across a sample is turned into a change of brightness. The contrast is greatest where the yield curve is steepest, not where the field itself is largest.
= B(x, y) = B_0 + G_x x + G_y y || Linear field gradient
= \frac{I(x, y)}{I_0} = 1 + α[Φ_S(B(x, y)) - Φ_S(B_0)] || Brightness relative to the centre; α is a chosen scale factor
= ΔI ∝ α |\frac{dΦ_S}{dB}| ΔB || Contrast for a small field difference ΔB
@ lee2011 steiner1989 schulten1978
? Yield against position in a field gradient.
+ Turns a field effect into a position signal.
- Resolution is limited by the width of the field response.
#rp_dipolar
Exchange and dipolar coupling both split singlet from triplet. If the splitting is larger than the hyperfine coupling, it blocks singlet–triplet mixing at low field. Mixing returns at the field where one outer triplet level crosses the singlet. The dipolar part also depends on the direction of the axis between the radicals.
= H_{dip}/h = d[\mathbf{S}_1·\mathbf{S}_2 - 3(\mathbf{S}_1·\hat{r})(\mathbf{S}_2·\hat{r})] || Point-dipole interaction
= d = \frac{μ_0 μ_B^2 g_A g_B}{4πh r^3} ≈ \frac{52.04\ MHz}{(r/nm)^3} || Dipolar constant for g values near 2
= Φ_S = \sum_{m,n} ⟨m|ρ_0|n⟩⟨n|P_S|m⟩ \frac{k^2}{k^2 + 4π^2 ν_{mn}^2} || Yield for equal rates, for real eigenvectors; ν_{mn} is the difference of energies m and n
@ efimova2008 odea2005 closs1973
? Yield and level shifts caused by the dipolar coupling, against distance and angle.
+ Shows when the partner radical blocks weak-field effects.
- Point-dipole model.
- Exchange changes the picture at short distance.
#rp_isotopes
Replacing one isotope by another leaves the electron density almost unchanged but changes the nuclear moment and spin. The hyperfine coupling, and with it the magnetic field effect, therefore changes. Carbon-12, for example, has no spin, while carbon-13 opens an extra path for singlet–triplet mixing.
= \mathbf{A}' = \mathbf{A} \frac{γ'}{γ} || Hyperfine tensor after isotope substitution at fixed electron density
= \frac{γ(^2H)}{γ(^1H)} ≈ 0.154 || Deuteration reduces a proton coupling about 6.5 times
= A_{eff} ∝ |A| \sqrt{I(I + 1)} || Effective strength of singlet–triplet mixing by one nucleus
@ buchachenko2001 turro1978 weller1983
? Yields for different isotopes at the hyperfine site.
+ Direct illustration of the magnetic isotope effect.
- One nucleus.
- Ignores mass effects and secondary sites.
`);
