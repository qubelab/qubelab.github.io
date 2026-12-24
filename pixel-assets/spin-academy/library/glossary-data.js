/* Glossary of the spin sciences. Text only; glossary.js draws it and library-self-test.js checks it.
   ## topic   # term :: meaning   N/E/S/Q/O: name used in NMR and MRI, EPR, spin chemistry, quantum information, ODMR and sensing
   ! caution or conversion   > experiment ids */
(root=>{const G={};
G.compare=String.raw`
## Spins, states and frames
# Two-level system :: The basic object with two states, such as a spin-½ particle in a magnetic field.
N: Spin-½ nucleus (¹H, ¹³C, ¹⁵N)
E: Unpaired electron, S = ½ centre, spin label
S: Radical, one half of a radical pair
Q: Qubit
O: Spin centre, colour centre, sensor spin
! A qubit can also be two chosen levels of a larger spin. In an NV centre it is usually m_S = 0 and one of m_S = ±1.
> one-pulse rabi odmr-rabi
# Names of the two states :: Labels of the lower and upper level.
N: α and β; spin up and down
E: β (m_S = −½, lower) and α (m_S = +½)
S: α and β, or ↑ and ↓, for each electron
Q: |0⟩ and |1⟩; ground and excited state
O: Bright state (m_S = 0) and dark state (m_S = ±1) in NV centres
! For nuclei with positive γ, such as ¹H, α is the lower level. For the electron, β is the lower level, because its magnetic moment points against its spin.
# Number of magnetic sublevels :: How many states one spin has.
N: Spin quantum number I; quadrupolar nucleus if I > ½
E: Spin S; high-spin centre if S > ½; triplet if S = 1
S: Singlet and triplet of a pair
Q: Qubit, qutrit (3 levels), qudit (d levels)
O: Spin-1 centre (NV, VB⁻ in hBN); spin-3/2 centre (silicon vacancy in SiC)
> transient-nutation quad-nutation drag
# Bloch vector :: Three numbers that describe the average direction of a spin.
N: Magnetization vector M
E: Electron magnetization M
S: S–T₀ vector on a sphere with S and T₀ at the poles
Q: Bloch vector r of a qubit
O: Spin state on the Bloch sphere; pseudo-spin for spin-1 centres
! M is a sum over about 10¹⁵ or more spins. In quantum information, the same picture describes repeated runs of one qubit.
> state-tomography nutation
# Description of a mixed state :: The object that holds both populations and coherences.
N: Density operator, product operators (I_x, 2I_xS_z)
E: Density operator, product operators
S: Density operator of the pair; projection operators P_S and P_T
Q: Density matrix, sum of Pauli strings (XI, XZ)
O: Density matrix, populations of the sublevels
! Product operators and Pauli strings are the same basis up to factors: 2I_xS_z = ½ (X⊗Z).
> state-tomography inept
# Populations :: Diagonal elements of the density matrix.
N: Longitudinal magnetization M_z, spin order I_zS_z
E: Longitudinal magnetization, polarization
S: Singlet and triplet populations
Q: Populations, ⟨Z⟩
O: Population of the bright state, read as fluorescence
> inversion-recovery qubit-t1 odmr-t1
# Coherence :: A fixed phase relation between states; an off-diagonal element of the density matrix.
N: Transverse magnetization; single-, double- and zero-quantum coherence
E: Transverse magnetization, electron or nuclear coherence
S: S–T₀ coherence, zero-quantum coherence of the pair
Q: Superposition, phase coherence
O: Spin coherence, double-quantum coherence of m_S = ±1
> zq-dq ramsey oop-eseem dq-magnetometry
# Rotating frame :: A frame that turns with the drive, in which a resonant spin stands still.
N: Rotating frame
E: Rotating frame
S: Rotating frame (when microwaves or radio waves are used)
Q: Interaction picture, frame of the drive
O: Rotating frame
! Leaving out the part of the drive that turns the wrong way is the rotating-wave approximation. The small error is the Bloch–Siegert shift.
# Entangled pair :: A two-spin state that cannot be written as a product of single-spin states.
N: Singlet order, para-hydrogen
E: Spin-correlated radical pair
S: Singlet-born radical pair
Q: Bell state, EPR pair
O: Electron–nuclear Bell state, spin–photon entanglement
! In quantum information, “EPR pair” means Einstein–Podolsky–Rosen and has nothing to do with electron paramagnetic resonance.
> bell-state singlet-state scrp-trepr electron-nuclear-bell
# Order shared by two spins :: Correlation that no single-spin measurement shows.
N: Antiphase magnetization 2I_xS_z; longitudinal two-spin order 2I_zS_z
E: Electron–nuclear antiphase coherence, dipolar order
S: Antiphase doublet of a spin-correlated pair
Q: Two-qubit correlation ⟨XZ⟩, ⟨ZZ⟩
O: Conditional phase between sensor and nucleus
! Correlation alone is not entanglement. In thermal NMR samples, antiphase order is separable.
> inept scrp-trepr nuclear-dd-control
## Energies and couplings
# Resonance frequency :: The frequency at which a spin turns in the field.
N: Larmor frequency, ν₀ = γB₀/2π
E: Resonance condition hν = gμ_BB₀; Larmor frequency
S: Zeeman splitting
Q: Qubit frequency ω₀₁/2π
O: ODMR line, D ± γ_eB for NV centres
> pulsed-odmr multifrequency
# Shift by the surroundings :: Small change of the resonance frequency that identifies the local environment.
N: Chemical shift δ (ppm), shielding σ
E: g value, g shift
S: Difference of g values, Δg
Q: Detuning; frequency disorder between qubits
O: Zero-field splitting shift by strain, temperature or electric field
! Chemical shift and g shift have the same origin: currents and orbital motion of electrons induced by the field.
> csa-static multifrequency delta-g-mechanism
# Distance from resonance :: Difference between drive and spin frequency.
N: Offset, resonance offset Ω
E: Offset, frequency offset
S: Offset; Δω = ω_A − ω_B within a pair
Q: Detuning Δ or δ
O: Detuning
> rabi-chevron ramsey composite-180
# Anisotropy of the shift :: Dependence of the resonance on the direction of the field.
N: Chemical shift anisotropy (CSA)
E: g anisotropy, g tensor
S: g anisotropy, a source of relaxation at high field
Q: g tensor of a quantum dot or donor
O: Orientation of the defect axis
> csa-static multifrequency odmr-angle-map relaxation-mechanism
# Electron–nucleus coupling :: Magnetic interaction of an electron spin with a nuclear spin.
N: Paramagnetic (contact and pseudocontact) shift, Knight shift
E: Hyperfine coupling A; contact part a_iso and dipolar part T; superhyperfine coupling to ligands
S: Hyperfine coupling, hyperfine field B_1/2
Q: Hyperfine interaction, Overhauser field, spin bath
O: Hyperfine splitting of the host nucleus; coupling to ¹³C
! 1 mT corresponds to 28.0 MHz for g = 2.0023. One gauss is 0.1 mT, or 2.80 MHz.
> radical-hyperfine davies-endor mary donor-qubit odmr-ramsey
# Coupling through bonds or overlap :: Interaction that depends on the relative direction of two spins, not on their direction in space.
N: J coupling, scalar coupling, indirect spin–spin coupling (Hz)
E: Exchange coupling J (MHz to many cm⁻¹)
S: Exchange interaction J, with a singlet–triplet gap 2J
Q: Exchange (Heisenberg) coupling; ZZ or Ising coupling when only the secular part acts
O: Rare; exchange in coupled dots or molecules
! Conventions differ: H = JS₁·S₂, −2JS₁·S₂ and −J(½ + 2S₁·S₂) are all in use. Check sign and factor 2 before you compare values.
> j-echo j-resonance exchange-swap quantum-dot-st
# Coupling through space :: Magnetic dipole–dipole interaction, falling as 1/r³.
N: Dipolar coupling; residual dipolar coupling (RDC) in aligned samples
E: Dipolar coupling ω_dd, Pake pattern; 52.04 MHz at 1 nm for two free electrons
S: Dipolar coupling D of the pair
Q: Dipolar interaction, long-range Ising or flip-flop coupling
O: Dipolar field of target spins
> deer-4p redor ipap-rdc scrp-trepr nv-deer
# Splitting without a field :: Separation of the sublevels when no magnetic field is applied.
N: Quadrupole coupling C_Q and asymmetry η (nuclei with I > ½)
E: Zero-field splitting D and E
S: Triplet zero-field splitting; dipolar D of the pair
Q: Anharmonicity has the same role: it separates neighbouring transitions
O: Zero-field splitting D (2.87 GHz in NV⁻) and strain splitting E
! The mathematics is the same: a traceless second-rank tensor. D is an electron effect and C_Q a nuclear one.
> zero-field-odmr quadrupolar-ct odmr-cw triplet-trepr
# Levels that almost meet :: Two levels repel each other near a crossing, and their states mix.
N: Level anti-crossing (LAC), used in SABRE and PHIP
E: Avoided crossing, clock transition
S: Level crossing, J resonance (2J resonance); avoided level crossing (ALC) in µSR
Q: Avoided crossing, sweet spot, clock transition
O: Ground- and excited-state level anti-crossing (GSLAC near 102.4 mT, ESLAC near 51 mT)
> sabre j-resonance alc-musr odmr-pl-field donor-qubit cidnp-low-field
# Strong coupling between like spins :: The coupling is comparable with the frequency difference.
N: Strong coupling, second-order spectrum, roof effect
E: Second-order hyperfine shift; exchange-coupled dimer
S: Strongly coupled pair with S and T as eigenstates
Q: Resonant exchange, qubits on resonance
O: —
! “Strong coupling” has another meaning in cavity physics: coupling faster than all losses.
> ab-spectrum coupled-protons exchange-swap
## Pulses and control
# Turning a spin by a chosen angle :: Oscillation of the spin under a resonant field.
N: Nutation, flip angle β = γB₁t
E: Transient nutation, turning angle
S: Rabi oscillation of the pair in pulsed RYDMR
Q: Rabi oscillation, single-qubit rotation
O: Rabi oscillation in the fluorescence
> nutation transient-nutation rabi odmr-rabi
# Strength of the drive :: How fast the spin turns.
N: RF field strength γB₁/2π (kHz)
E: Microwave field B₁ (mT) or ν₁ (MHz)
S: B₁ field
Q: Rabi frequency Ω
O: Rabi frequency
! Many papers quote Ω in rad/s and ν₁ in Hz: Ω = 2πν₁. A linearly polarized field counts only with its one rotating half.
> nutation rabi
# Half-turn pulse :: Rotation by 180° that inverts or refocuses.
N: 180° pulse, inversion or refocusing pulse
E: π pulse; pump pulse in DEER
S: π pulse on one radical, exchanging singlet and triplet character
Q: X or Y gate, NOT gate, π pulse
O: π pulse
> composite-180 error-amplification
# Quarter-turn pulse :: Rotation by 90° that creates or reads coherence.
N: 90° pulse, excitation pulse
E: π/2 pulse
S: π/2 pulse
Q: √X, X/2 or Y/2 gate; the Hadamard gate does a similar job
O: π/2 pulse
! A Hadamard gate is a 180° turn about the axis between x and z, not a plain 90° pulse.
> one-pulse epr-fid ramsey
# Phase shift of a spin :: Turn about the z axis.
N: Chemical shift evolution; phase shift of the transmitter
E: Offset evolution
S: S–T₀ evolution by Δg or hyperfine difference
Q: Z rotation; S and T gates; virtual Z gate
O: Phase accumulation
! A virtual Z gate is what NMR has always done: it changes the phase of all later pulses instead of turning the spin.
> ramsey refocusing
# Pulse that acts on part of the spectrum :: Weak or shaped pulse with a narrow bandwidth.
N: Selective pulse, soft pulse, shaped pulse
E: Selective pulse, long π pulse
S: Selective excitation of one radical
Q: Spectrally selective gate; conditional rotation (CROT)
O: Hyperfine-selective π pulse
> selective-pulse crot davies-endor pulsed-odmr
# Pulse that tolerates errors :: One rotation replaced by several that cancel each other’s errors.
N: Composite pulse, broadband pulse
E: Composite pulse, broadband shaped pulse
S: —
Q: Composite gate (BB1, SK1, CORPSE), dynamically corrected gate
O: Composite or optimal-control pulse
> composite-180 composite-gates dcg
# Slow sweep through resonance :: The spin follows the turning effective field.
N: Adiabatic fast passage, adiabatic inversion (WURST, hyperbolic secant)
E: Chirp pulse, rapid passage
S: Adiabatic field sweep or switch
Q: Adiabatic passage, Landau–Zener transition
O: Adiabatic (chirped) inversion
> adiabatic-inversion chirp-echo adiabatic-passage
# Shape found by a computer :: Pulse calculated by numerical optimization.
N: Optimal control pulse (GRAPE)
E: Optimal control pulse
S: Reaction control, coherent control of yields
Q: Quantum optimal control, pulse-level control
O: Optimal control pulse
> grape
# Holding the spin with the drive :: A field along the magnetization stops dephasing.
N: Spin lock
E: Spin lock
S: Spin locking by strong B₁, seen as inverted RYDMR
Q: Continuous dynamical decoupling, dressed qubit
O: Spin lock, dressed-state sensing
> t1rho spin-lock-epr spin-lock-qis concatenated-drive rydmr
# Drive strong enough to equalize levels :: Absorption stops growing with power.
N: Saturation, presaturation
E: Power saturation
S: Saturation of the pair transition, B₁ broadening
Q: Saturation of a transition; mixed state under a strong, incoherent drive
O: Power broadening by microwaves and laser
> presaturation power-saturation odmr-cw odmr-sensitivity
# Shift caused by an off-resonant drive :: A field that does not match still moves the levels.
N: Bloch–Siegert shift
E: Bloch–Siegert shift
S: —
Q: AC Stark shift, light shift; used for Z gates
O: AC Stark (light) shift
! The Bloch–Siegert shift, in its strict sense, comes from the counter-rotating part of the drive. The AC Stark shift is the general case.
# Selecting the wanted signal :: Repeating with other phases, or using gradients, to remove unwanted pathways.
N: Phase cycling, coherence pathway selection, gradient selection
E: Phase cycling, echo crossing removal
S: Light on minus light off; field on minus field off
Q: Phase cycling; twirling and frame randomization act in a similar way on errors
O: Difference of two readouts with a final ±π/2 pulse
> cosy eseem-4p odmr-t1 randomized-benchmarking
## Relaxation and noise
# Return of energy to the surroundings :: Time constant for populations to reach equilibrium.
N: T₁, spin–lattice or longitudinal relaxation
E: T₁ or T₁ₑ, spin–lattice relaxation
S: Spin relaxation between T₊, T₋ and S, T₀
Q: T₁, energy relaxation, amplitude damping
O: T₁, spin–lattice relaxation; its change is used in relaxometry
! Amplitude damping, in its simple form, leads to |0⟩. Warm spins relax to a nearly equal mixture instead: generalized amplitude damping.
> inversion-recovery epr-inversion-recovery qubit-t1 odmr-t1 relaxation-mechanism
# Decay with refocusing :: Loss of phase memory that one echo cannot repair.
N: T₂, spin–spin or transverse relaxation
E: Phase-memory time T_m
S: Dephasing of the pair, S–T dephasing
Q: T₂, T₂ᴱ, echo coherence time
O: T₂, Hahn-echo coherence time
! T_m contains spin diffusion and instantaneous diffusion, so it depends on the experiment. T₂ is never longer than 2T₁.
> hahn-echo echo-decay hahn-dd odmr-hahn-echo
# Decay without refocusing :: Loss of phase that includes static spread of frequencies.
N: T₂*, width of the FID
E: T₂*, decay of the FID, inhomogeneous line width
S: Decay of quantum beats
Q: T₂*, Ramsey time, inhomogeneous dephasing
O: T₂*, set by the ¹³C bath and strain
! For a Lorentzian line, the full width at half maximum is 1/(πT₂*).
> one-pulse epr-fid ramsey odmr-ramsey time-resolved-mfe
# Loss of phase alone :: Dephasing without energy exchange.
N: Pure dephasing, adiabatic (secular) contribution to T₂
E: Pure dephasing, spectral diffusion
S: S–T dephasing by fluctuating J or D
Q: Pure dephasing time T_φ, phase damping, Z errors
O: Pure dephasing
! 1/T₂ = 1/(2T₁) + 1/T_φ
> qubit-t1 noise-spectroscopy
# Decay while the spin is driven :: Relaxation in the rotating frame.
N: T₁ρ, relaxation dispersion
E: T₁ρ
S: —
Q: T₁ρ, driven (Rabi) decay, dressed-state relaxation
O: T₁ρ, used to detect high-frequency signals
> t1rho r1rho-dispersion spin-lock-epr spin-lock-qis
# Frequencies of the noise :: How much fluctuation is present at each frequency.
N: Spectral density J(ω), correlation time τ_c
E: Spectral density, correlation time
S: Correlation time of motion that modulates A, g, J or D
Q: Noise power spectrum S(ω), 1/f noise
O: Noise spectrum of the bath
> field-cycling hetnoe-relaxation noise-spectroscopy t1-relaxometry
# Nearby nuclei as a source of noise :: Many weakly coupled spins disturb the observed one.
N: Spin diffusion, dipolar network
E: Nuclear spin diffusion, spectral diffusion
S: Hyperfine mixing by many nuclei (semiclassical nuclear field)
Q: Spin bath, Overhauser field noise
O: ¹³C bath, collapse and revival
> echo-decay odmr-hahn-echo quantum-dot-st
# Motion that averages an interaction :: Fast change makes lines narrow.
N: Motional narrowing; fast exchange; magic-angle spinning is a coherent version
E: Motional narrowing; exchange narrowing
S: Averaging of hyperfine fields by electron hopping
Q: Motional narrowing of noise
O: Motional narrowing by fast bath flips
> exchange-lineshape nitroxide-motion heisenberg-exchange mas
# Static spread of frequencies :: Each member of the ensemble has a slightly different frequency.
N: Inhomogeneous broadening, field inhomogeneity
E: Inhomogeneous broadening, unresolved hyperfine structure, g strain
S: Distribution of hyperfine fields
Q: Quasi-static noise, shot-to-shot detuning
O: Inhomogeneous broadening, strain distribution
> hahn-echo epr-hahn-echo ramsey
# Slowed evolution under observation :: Frequent disturbance keeps the system in its state.
N: Slow transfer when relaxation or exchange is very fast
E: Slow transfer to a fast-relaxing partner
S: Reaction-induced Zeno effect: fast singlet reaction slows triplet conversion
Q: Quantum Zeno effect
O: Zeno effect under strong laser readout
> zeno reaction-zeno
# Flipping by itself of a partner spin :: Random jumps that change the local field.
N: Scalar relaxation of the second kind; self-decoupling
E: Spontaneous flips used in RIDME
S: —
Q: Random telegraph noise
O: Telegraph noise from surface spins or charges
> ridme noise-spectroscopy
## Measurements that correspond
# Signal after one pulse :: Free oscillation of the spins, recorded in time.
N: Free induction decay (FID)
E: FID; often hidden in the dead time
S: Quantum beats of the recombination light
Q: Ramsey fringes
O: Ramsey fringes (free induction decay)
! An FID is recorded in one shot. Ramsey needs one run for each time point, because the qubit is read as a population.
> one-pulse epr-fid ramsey odmr-ramsey time-resolved-mfe
# Refocusing with one pulse :: Reversal of the static dephasing.
N: Spin echo, Hahn echo
E: Two-pulse echo, primary echo
S: Echo of the pair, detected out of phase
Q: Hahn echo, spin echo
O: Hahn echo
> hahn-echo epr-hahn-echo hahn-dd odmr-hahn-echo oop-eseem
# Echo from three pulses :: Phase information stored along z for some time.
N: Stimulated echo (STE, PGSTE, STEAM)
E: Stimulated echo, three-pulse echo
S: —
Q: Storage of a phase as a population; quantum memory
O: Correlation spectroscopy
> stimulated-echo epr-stimulated-echo correlation-spectroscopy
# Refocusing with many pulses :: Repeated π pulses that follow slow noise.
N: CPMG echo train
E: CPMG, Carr–Purcell train
S: —
Q: Dynamical decoupling: CPMG, XY-8, UDD, KDD
O: Dynamical decoupling (CPMG, XY-8)
> cpmg epr-cpmg dd-comparison odmr-decoupling
# Lifetime of populations :: Measurement of T₁.
N: Inversion recovery, saturation recovery
E: Inversion recovery, saturation recovery with a picket fence
S: Yield against pulse delay or switched field
Q: T₁ measurement after an X gate
O: All-optical T₁; differential T₁ with a π pulse
> inversion-recovery epr-inversion-recovery qubit-t1 odmr-t1 field-switching
# Slow or fast exchange seen by pulses :: Decay against pulsing rate shows the time scale of the fluctuation.
N: CPMG relaxation dispersion, R₁ρ dispersion
E: Decay against pulse number
S: —
Q: Noise spectroscopy with a filter function
O: Noise spectroscopy
> cpmg-dispersion noise-spectroscopy dd-scaling
# Spectrum of surrounding nuclei :: Nuclear frequencies detected through an electron spin.
N: Direct NMR of the nucleus
E: ENDOR (with RF), ESEEM and HYSCORE (without RF), ELDOR-detected NMR
S: CIDNP and stimulated nuclear polarization, read in the products
Q: Hyperfine spectroscopy of a register, conditional gates
O: Nanoscale NMR by dynamical decoupling
> davies-endor eseem-3p hyscore ednmr dd-nmr-sensing nuclear-dd-control
# Distance between two spins of different frequency :: A second channel flips the partner during an echo.
N: REDOR, SEDOR, TEDOR
E: DEER, also called PELDOR; RIDME; double-quantum coherence
S: Out-of-phase ESEEM of the radical pair
Q: Echo with π pulses on both qubits, giving a ZZ gate
O: DEER on surface or label spins
! DEER and PELDOR are two names for one experiment. REDOR is its counterpart under magic-angle spinning.
> redor deer-4p oop-eseem j-cnot nv-deer
# Proof of coupling by a double-quantum filter :: Only coupled pairs give a signal.
N: INADEQUATE, DQF-COSY
E: Double-quantum coherence (DQC)
S: Zero- and double-quantum order of the pair
Q: Parity measurement, coherence between |00⟩ and |11⟩
O: Double-quantum transition of one spin-1 centre
> inadequate-1d dqf-cosy dqc dq-magnetometry
# Transfer from a strong to a weak spin :: Moves polarization by a coupling.
N: INEPT (J coupling), cross polarization (dipolar coupling)
E: Electron-to-nucleus transfer in pulsed ENDOR
S: Transfer of electron spin order to nuclei in CIDNP
Q: Two CNOT gates or a SWAP; storage in a quantum memory
O: Polarization transfer to nuclei: PulsePol, Hartmann–Hahn
> inept cp electron-nuclear-memory pulsepol nv-hartmann-hahn
# Matched double resonance :: Two spins exchange polarization when their splittings in the driven frame are equal.
N: Hartmann–Hahn cross polarization
E: NOVEL
S: —
Q: Resonant exchange (iSWAP) in the dressed frame
O: Nuclear spin orientation via electron spin locking
> cp novel nv-hartmann-hahn exchange-swap
# Finding connected spins in two dimensions :: Peaks away from the diagonal show a connection.
N: COSY, TOCSY, HSQC
E: HYSCORE, SECSY, 2D-ELDOR
S: —
Q: Crosstalk or coupling map of a chip
O: Correlation spectroscopy of nuclei
> cosy hsqc hyscore secsy
# Slow exchange of magnetization :: Transfer during a mixing time.
N: NOESY, EXSY
E: 2D-ELDOR, saturation transfer
S: —
Q: —
O: Cross-relaxation between centres
> noesy exsy eldor secsy
# Observation of one line while another is driven :: Double resonance.
N: Decoupling, NOE difference, saturation transfer (STD, CEST)
E: ELDOR, ENDOR, TRIPLE
S: RYDMR, SNP
Q: Two-tone spectroscopy
O: Double resonance (DEER, ENDOR on NV)
> noe-steady cest eldor cw-triple rydmr
# Detection by light or product yield :: Magnetic resonance read without a pick-up coil.
N: Optically detected NMR, nuclear polarization seen in products
E: Optically or electrically detected magnetic resonance (ODMR, EDMR)
S: RYDMR (reaction yield detected magnetic resonance), OD-ESR, FDMR
Q: Spin-dependent fluorescence or spin-to-charge readout
O: ODMR
! RYDMR and ODMR follow the same idea: resonance changes a spin-dependent rate. RYDMR detects a pair, ODMR usually one centre.
> rydmr od-esr odmr-cw spin-pair-edmr zero-field-odmr odmr-radical-pair
# Response to a static field :: Signal recorded while B₀ is swept, without a resonant drive.
N: Field cycling, relaxation dispersion (NMRD)
E: Field-swept spectrum (with microwaves)
S: MARY curve, magnetic field effect (MFE)
Q: Level spectroscopy against a control parameter
O: Fluorescence against field; magneto-photoluminescence
> mary field-cycling odmr-pl-field triplet-triplet-annihilation
# Image from field gradients :: Position encoded as frequency or phase.
N: MRI, k-space
E: EPR imaging
S: Gradient sensing with a radical pair
Q: Addressing of single qubits in a field gradient
O: Wide-field or scanning magnetometry
> spin-echo-mri epr-imaging page:rp_gradient=Magnetic_gradient_sensing
# Diffusion of molecules or of polarization :: Random motion measured through the loss of an echo.
N: PGSE, DOSY, diffusion MRI
E: Spectral and spin diffusion; diffusion from Heisenberg exchange
S: Cage lifetime, re-encounter probability
Q: Quantum and classical random walk
O: Nanoscale diffusion from correlation signals
> pgse dosy heisenberg-exchange viscosity-cage-effect quantum-walk
# Reversal of the many-spin evolution :: The Hamiltonian is given the opposite sign.
N: Magic echo, solid echo; time reversal in multiple-quantum NMR
E: Solid echo (SIFTER)
S: —
Q: Loschmidt echo, out-of-time-order correlator
O: Time reversal in ensembles
> magic-echo solid-echo sifter loschmidt
# Turning unwanted couplings off :: Average Hamiltonian made small by pulses.
N: Decoupling (WALTZ), homonuclear decoupling (WAHUHA), refocusing
E: Dipolar decoupling, decoupling of protons in ENDOR and ESEEM
S: —
Q: Refocusing, dynamical decoupling, Hamiltonian engineering
O: Decoupling of a dense spin ensemble (DROID)
! “Decoupling” removes a chosen coupling in NMR. In quantum information, it mostly means protection from noise.
> decoupling homonuclear-decoupling refocusing dd-comparison
## Polarization and enhancement
# Difference of populations :: How far the spins are from an equal mixture.
N: Polarization P, Boltzmann factor
E: Polarization, spin polarization
S: Spin polarization of radicals or nuclei
Q: Purity, ground-state population, initialization fidelity
O: Optical spin polarization
! For spin ½, P = tanh(hν/2k_BT): about 10⁻⁵–10⁻⁴ for protons at room temperature, and 658 times larger for free electrons in the same field, as long as P is small.
> pseudopure odmr-optical-cycle page:thermal_polarization=Thermal_Spin_Polarization
# Preparing a known state :: What must happen before the experiment starts.
N: Recovery delay to thermal equilibrium; hyperpolarization
E: Shot repetition time; light excitation
S: Laser flash that creates pairs in S or T
Q: Initialization, reset
O: Optical pumping with a green laser
> ernst pseudopure odmr-optical-cycle time-resolved-mfe
# Polarization larger than thermal :: Order taken from a stronger source.
N: Hyperpolarization: DNP, PHIP, SABRE, optical pumping
E: Electron spin polarization (ESP)
S: CIDNP for nuclei, CIDEP for electrons
Q: Active reset, algorithmic cooling
O: Optical spin polarization, dynamic nuclear polarization at the ESLAC
> dissolution-dnp phip cidnp-net cidep-rpm odmr-nuclear-polarization
# Nuclei polarized by electrons :: Transfer of electron order to nuclei.
N: Dynamic nuclear polarization (DNP): Overhauser, solid effect, cross effect, NOVEL
E: DNP; the electron transition is pumped
S: Photo-CIDNP; no microwaves are needed
Q: Initialization of nuclear qubits
O: Optically pumped nuclear polarization, PulsePol
> dnp-se-ce overhauser-dnp solid-state-photo-cidnp pulsepol
# Lines in emission and absorption :: Sign of unequal populations.
N: Emission or enhanced absorption (E/A) in CIDNP and PHIP
E: Emission (E) and absorption (A) patterns of triplets
S: Net and multiplet polarization, Kaptein’s rules
Q: Population inversion
O: Bright and dark resonances
> cidnp-net cidnp-multiplet triplet-trepr cidep-triplet-mechanism
# Selective filling of triplet sublevels :: Spin–orbit coupling favours some sublevels.
N: Triplet DNP
E: Intersystem crossing populations p_x, p_y, p_z
S: Triplet mechanism (TM) of CIDEP
Q: State preparation of a molecular qubit
O: Intersystem crossing through the singlet shelf
> triplet-trepr cidep-triplet-mechanism odmr-triplet-readout
# Long-lived two-spin order :: A state that some relaxation processes cannot reach.
N: Long-lived singlet state (LLS)
E: —
S: Persistent S–T₀ correlation at high field
Q: Decoherence-free subspace
O: Protected subspace of two spins
> singlet-state dfs
## Spin chemistry in other words
# Singlet–triplet mixing :: The pair changes between its spin states.
N: Zero-quantum evolution by a shift difference
E: Mixing in a spin-correlated radical pair
S: Intersystem crossing of the pair, singlet–triplet interconversion, spin evolution
Q: Oscillation between |Ψ⁻⟩ and |Ψ⁺⟩ by a relative Z rotation
O: S–T₀ oscillation (quantum dots)
! S–T₀ mixing is a difference in precession of the two spins, not a flip of a single spin.
> mary quantum-dot-st delta-g-mechanism
# Reaction from one spin state only :: The chemistry acts as a spin measurement.
N: —
E: Spin-dependent recombination
S: Spin-selective recombination, Haberkorn rate k_S, k_T
Q: Projective measurement in the Bell basis; loss from one state
O: Pauli spin blockade; spin-to-charge conversion
> reaction-zeno spin-pair-edmr teleportation page:rp_advanced_kinetics=Spin-selective_kinetics_and_relaxation
# Response to a weak field :: The effect of fields smaller than the hyperfine coupling.
N: Zero- to ultralow-field NMR (ZULF)
E: Zero-field and low-field EPR
S: Low-field effect (LFE)
Q: Lifting of a degeneracy
O: Zero-field ODMR
> low-field-effect zulf
# Direction of a weak field :: A chemical yield or signal depends on field direction.
N: Orientation dependence of CSA or dipolar coupling
E: Angular dependence, rotation pattern
S: Chemical compass, anisotropic magnetic field effect
Q: Vector sensing
O: Vector magnetometry
> compass-anisotropy vector-magnetometry odmr-angle-map
# Two triplets meet :: Triplet pairs that form light or new states.
N: —
E: Quintet state of a triplet pair
S: Triplet–triplet annihilation, singlet fission
Q: Multi-exciton state as a possible qudit
O: Magneto-photoluminescence
> triplet-triplet-annihilation singlet-fission
## Quantum information in other words
# Flip that depends on another spin :: One spin turns only if the other is in a chosen state.
N: Selective inversion of one line of a doublet; INEPT core
E: Selective pulse on one hyperfine line; ENDOR π pulse
S: —
Q: CNOT, CROT, controlled-X gate
O: Conditional rotation of a nucleus
> j-cnot crot nuclear-dd-control
# Phase that depends on another spin :: Evolution under a secular two-spin coupling.
N: J evolution for 1/(2J)
E: Dipolar evolution in DEER; hyperfine evolution
S: Evolution under J and D
Q: ZZ rotation, CZ or CPHASE gate
O: Conditional phase
> j-echo j-cnot deer-4p rydberg-blockade
# Exchange of two spin states :: The states of two spins swap.
N: Isotropic mixing in TOCSY; cross polarization
E: Heisenberg spin exchange in collisions
S: Electron exchange, degenerate electron transfer
Q: SWAP, √SWAP, iSWAP gate
O: Flip-flop between electron and nucleus
> tocsy heisenberg-exchange exchange-swap
# State that acts as if pure :: Ensemble state prepared for quantum algorithms.
N: Pseudopure state
E: Pseudopure state
S: Pure singlet from a light reaction
Q: Pure state |00…0⟩
O: Optically initialized state
> pseudopure temporal-averaging
# Reading the result :: How the final state becomes a number.
N: Detection of M_x and M_y with a coil, ensemble average
E: Echo integral, lock-in signal
S: Product yield, fluorescence, absorbance
Q: Projective measurement of Z, single-shot readout, shots
O: Spin-dependent photon counts, contrast
> readout repetitive-readout odmr-optical-cycle
# Quality of a rotation :: How close the operation is to the target.
N: Inversion efficiency, pulse calibration
E: Inversion efficiency λ, modulation depth
S: —
Q: Gate fidelity, error per gate
O: π-pulse contrast
> composite-180 randomized-benchmarking spin-counting
# Full measurement of a state :: Reconstruction from several settings.
N: Phase-cycled detection of all coherences
E: Echo-detected density matrix tomography
S: —
Q: Quantum state tomography
O: State tomography with optical readout
> state-tomography electron-nuclear-bell
# Averaged Hamiltonian :: The simple evolution that remains after a periodic sequence.
N: Average Hamiltonian theory, Magnus expansion, recoupling
E: Average or effective Hamiltonian
S: Effective Hamiltonian of a rapidly modulated pair
Q: Hamiltonian engineering, Floquet Hamiltonian, Trotter steps
O: Floquet and average Hamiltonian design
> homonuclear-decoupling rfdr hamiltonian-simulation pulsepol
# Precision limit :: Smallest change that can be measured.
N: Signal-to-noise ratio, thermal noise of the coil
E: Signal-to-noise ratio, spins per mT
S: Shot noise of light, stability of the light source
Q: Standard quantum limit, Heisenberg limit
O: Sensitivity η in T/√Hz
> heisenberg-limit spin-squeezing odmr-sensitivity dc-magnetometry
# Spin coupled back to its circuit :: The resonator drains energy from the spins.
N: Radiation damping
E: Radiation damping, resonator ringdown
S: —
Q: Purcell decay; superradiance for ensembles
O: Purcell enhancement of light emission
! Radiation damping is a collective effect of many spins. The Purcell effect already acts on one.
> radiation-damping
`;
G.traps=String.raw`
# EPR :: Magnetic resonance: electron paramagnetic resonance, the same as ESR. | Quantum information: Einstein–Podolsky–Rosen, as in “EPR pair”.
# J :: NMR: scalar coupling in Hz. | EPR and spin chemistry: exchange interaction, often far larger. | Relaxation theory: spectral density J(ω). | Quantum dots: exchange energy between two dots.
# D :: EPR and ODMR: axial zero-field splitting. | Spin chemistry: dipolar coupling of the pair. | NMR: diffusion coefficient or dipolar coupling.
# S :: EPR: electron spin. | Spin chemistry: singlet state. | NMR: second, usually insensitive, spin; also the order parameter in S². | Quantum information: phase gate; CHSH value.
# T :: Spin chemistry: triplet state. | EPR: anisotropic hyperfine coupling. | Quantum information: π/8 gate. | Everywhere: temperature, time or tesla.
# E :: EPR and ODMR: rhombic zero-field splitting or strain. | CIDNP and CIDEP: emission. | Everywhere: energy.
# A :: EPR: hyperfine coupling. | CIDNP and CIDEP: enhanced absorption. | NMR: spin A of an AX or AB system.
# Overhauser :: NMR: nuclear Overhauser effect between two nuclei. | DNP: transfer from saturated electrons to nuclei. | Quantum dots: Overhauser field, the total hyperfine field of the nuclei on an electron.
# Exchange :: NMR: chemical exchange between sites. | EPR: Heisenberg exchange in collisions or the exchange interaction. | Spin chemistry: exchange interaction J or degenerate electron exchange. | Quantum information: swap interaction.
# Polarization :: Spins: difference of populations. | Optics: direction of the electric field of light. | Molecular simulation: induced dipole moments.
# Mixing :: NMR: a period in which magnetization is transferred. | Spin chemistry: conversion of S and T. | Quantum information: loss of purity, or the mixer step in QAOA.
# Spin diffusion :: NMR solids: transport of polarization by flip-flops. | NMR of proteins: relayed NOE. | EPR: echo decay caused by nuclear flip-flops.
# Saturation :: NMR and EPR: equal populations under continuous irradiation. | DNP: saturation factor of the electron line. | Optics: gain or detector limit.
# Contrast :: ODMR: relative change of fluorescence. | MRI: difference between tissues. | Optics: fringe visibility.
# Coherence time :: Spins: T₂ or T₂*, so always ask which. | Optics: time over which the light keeps its phase.
# Dead time :: EPR and NMR: ringing after a pulse that hides the signal. | Photon counting: pause of the detector after each photon.
# Echo time :: MRI and NMR: TE, from excitation to echo (2τ). | EPR: often τ or 2τ, so check the figure.
# Zero field :: NMR: ZULF, true zero field. | EPR: zero-field splitting D and E. | µSR: experiment without applied field.
# Singlet :: NMR: a line without splitting, or the nuclear singlet state. | Spin chemistry: electron pair with S = 0.
# Triplet :: NMR: a line split 1:2:1. | EPR and spin chemistry: state with S = 1.
# CP :: NMR: cross polarization. | EPR and quantum information: Carr–Purcell sequence. | Quantum dynamics: Car–Parrinello, or completely positive map.
# RF and MW :: NMR: RF is the main field (MHz). | EPR: microwaves drive electrons and RF drives nuclei. | Everywhere: both words describe the same kind of field, at different frequency.
# Pump and probe :: DEER: pump and observer microwave pulses. | Optics and spin chemistry: light pulses. | ODMR: laser for initialization and readout.
# Selective :: NMR: one signal or slice. | EPR: orientation or one hyperfine line. | Spin chemistry: reaction from one spin state.
# Tomography :: Quantum information: reconstruction of a state or process. | MRI and optics: images of slices.
# Relaxation :: Spins: return to equilibrium. | Molecular simulation: energy minimization or decay of a correlation. | Quantum information: often only T₁ processes.
# Ensemble :: Magnetic resonance: many spins measured together. | Molecular simulation: statistical ensemble such as NVT or NPT. | Quantum information: contrast to single-shot work on one qubit.
`;
G.units=String.raw`
# Field ↔ electron frequency :: 1 mT ↔ 28.025 MHz (free electron, g = 2.0023). 1 G = 0.1 mT ↔ 2.8025 MHz.
# Field ↔ proton frequency :: 1 T ↔ 42.577 MHz. An “18.8 T magnet” and an “800 MHz spectrometer” are the same thing.
# EPR bands :: X band ≈ 9.5 GHz (0.34 T), Q band ≈ 34 GHz (1.2 T), W band ≈ 95 GHz (3.4 T), at g ≈ 2.
# Chemical shift :: 1 ppm is one millionth of the spectrometer frequency: 800 Hz for protons at 800 MHz.
# Hyperfine couplings :: MHz in ENDOR and ODMR, mT or G in CW EPR and spin chemistry. A(MHz) = 28.025 · (g/2.0023) · A(mT).
# Dipolar coupling of two electrons :: ν_dd = 52.04 MHz/r³ with r in nm, for g = 2.0023.
# Energies :: 1 cm⁻¹ = 29.979 GHz = 0.12398 meV. k_BT at 298 K = 207 cm⁻¹ = 6.21 THz · h.
# Rates and angular frequency :: ω = 2πν. Rates such as 1/T₂ are in s⁻¹ and must not be multiplied by 2π.
# Line width ↔ T₂ :: Lorentzian: FWHM = 1/(πT₂). The peak-to-peak width of the first derivative is FWHM/√3.
# Sensitivity of sensors :: T/√Hz: the smallest field seen in one second of measuring. Four times longer averaging halves it.
`;
G.bridge=String.raw`
# State on a sphere :: Bloch sphere | Poincaré sphere for polarization (Stokes vector) | Unit vectors and quaternions for orientation
# Turn of the state :: Pulse, gate | Wave plate, rotation of the Stokes vector | Rigid-body rotation
# Split and recombine :: Ramsey: two π/2 pulses | Mach–Zehnder: two beamsplitters | —
# Spectrum from a time signal :: FID and Fourier transform | Fourier-transform spectroscopy, interferogram | Velocity autocorrelation and its spectrum
# Time over which phase survives :: T₂, T₂* | Coherence time, coherence length | Correlation time
# Return after dephasing :: Hahn echo | Photon echo; phase conjugation | Time reversal of a trajectory
# Pulse with changing frequency :: Adiabatic or chirp pulse | Chirped pulse, dispersion | Slow ramp of a parameter
# Position in Fourier space :: k-space in MRI | Spatial frequency, Fourier plane | Reciprocal space in Ewald sums
# Too few samples :: Folding, aliasing | Aliasing, moiré | Resonance and instability of a too long time step
# Fast motion averaged :: Order parameter S² from relaxation | — | Order parameter S² from bond-vector correlation
# Noise and correlation :: Spectral density J(ω) | Power spectrum, g⁽¹⁾(τ) | Time correlation function, Green–Kubo relation
# Equal populations at strong drive :: Saturation | Saturable absorption, gain clamping | —
# Slow walk through a barrier or crossing :: Landau–Zener passage | Adiabatic mode conversion | Surface hopping at an avoided crossing
# Small steps for a long evolution :: Trotter formula, average Hamiltonian | Split-step beam propagation | Splitting integrators: Verlet, RESPA, BAOAB
# Smooth answer from poor data :: Tikhonov regularization in DEER | Wiener deconvolution | Reweighting, WHAM
# Quantum particle at finite temperature :: Density matrix | Thermal light | Path integral, ring polymer
# Slow exchange between states :: Chemical exchange, EXSY | — | Markov state model, committor
`;
G.az=String.raw`
Adiabatic|all|Slow enough for the system to follow its eigenstates.
ALC|S|Avoided level crossing; in µSR, a dip in muon polarization at a matching field.
Antiphase|N E S|Doublet with one line up and one down; coherence that depends on a partner spin.
APT|N|Attached proton test, a ¹³C experiment that sorts carbons by the number of protons.
BIRD|N|Bilinear rotation decoupling, which treats ¹³C-bound protons separately.
Blind spot|E|Frequency that is missing for a certain pulse spacing in ESEEM or Mims ENDOR.
BPP theory|N|Bloembergen–Purcell–Pound theory of relaxation by molecular tumbling.
bSSFP|N|Balanced steady-state free precession, a fast MRI sequence.
CEST|N|Chemical exchange saturation transfer.
CHSH|Q|Clauser–Horne–Shimony–Holt inequality, a form of Bell’s inequality.
CIDEP|S|Chemically induced dynamic electron polarization.
CIDNP|S|Chemically induced dynamic nuclear polarization.
CISS|S|Chirality-induced spin selectivity.
Clifford gates|Q|Gates that map Pauli operators to Pauli operators.
CNOT|Q|Controlled-NOT, flips the target if the control is |1⟩.
Concurrence|Q S|Number from 0 to 1 that measures the entanglement of two qubits.
Contact coupling|E N|Hyperfine coupling from electron density at the nucleus; isotropic.
COSY|N|Correlation spectroscopy through J coupling.
CPMG|N E Q O|Carr–Purcell–Meiboom–Gill echo train.
CP-MAS|N|Cross polarization with magic-angle spinning.
Cross-relaxation|N E O|Relaxation in which two spins change together; source of the NOE.
CSA|N|Chemical shift anisotropy.
CW|E O|Continuous wave: irradiation without pulses.
Dark state|Q O|State that does not absorb or emit light.
DEER|E O|Double electron–electron resonance; the same as PELDOR.
DEPT|N|Distortionless enhancement by polarization transfer.
DNP|N E|Dynamic nuclear polarization.
DOSY|N|Diffusion-ordered spectroscopy.
DQC|E|Double-quantum coherence experiment for distances.
DRAG|Q|Derivative removal by adiabatic gate, a pulse shape against leakage.
Dressed state|Q O|Eigenstate of the spin together with its drive.
Dynamical decoupling|Q O|Trains of pulses that average out slow noise.
EDMR|E|Electrically detected magnetic resonance.
EDNMR|E|ELDOR-detected NMR, with forbidden transitions driven by microwaves.
ELDOR|E|Electron–electron double resonance.
EMR|E|Electron magnetic resonance, a name that covers EPR and related methods.
ENDOR|E|Electron–nuclear double resonance.
EPI|N|Echo-planar imaging: an image after one excitation.
Ernst angle|N|Flip angle that gives the best signal under rapid repetition.
Escape product|S|Product of radicals that left the cage without recombining.
ESEEM|E|Electron spin echo envelope modulation.
ESR|E|Electron spin resonance; the same as EPR.
EXSY|N|Exchange spectroscopy.
FID|N E|Free induction decay.
Fidelity|Q|Overlap of a real state or gate with the ideal one.
FLAIR|N|Fluid-attenuated inversion recovery in MRI.
Geminate pair|S|Two radicals born together from the same molecule or encounter.
GHZ state|Q|Greenberger–Horne–Zeilinger state, (|00…0⟩ + |11…1⟩)/√2.
GRAPE|N Q|Gradient ascent pulse engineering.
GSLAC, ESLAC|O|Level anti-crossings of the ground and excited state of a spin centre.
Haberkorn model|S|Standard description of spin-selective reaction in the density matrix.
Hahn echo|all|Echo from a π/2 and a π pulse.
Hartmann–Hahn match|N E O|Equal splittings of two spins in their driven frames.
HFC, HFI|E S|Hyperfine coupling, hyperfine interaction.
HMBC, HMQC, HSQC|N|Heteronuclear correlations over several bonds or one bond.
HYSCORE|E|Hyperfine sublevel correlation.
INADEQUATE|N|Double-quantum experiment for ¹³C–¹³C bonds.
INEPT|N|Insensitive nuclei enhanced by polarization transfer.
ISC|E S O|Intersystem crossing between states of different spin.
Isotope effect, magnetic|S|Different reactivity caused by nuclear spin, not mass.
J coupling|N|Coupling of two nuclei through bonding electrons.
Kaptein’s rules|S|Sign rules for net and multiplet CIDNP.
Karplus equation|N|Relation between a three-bond J coupling and a torsion angle.
Kramers doublet|E|Pair of levels that stays degenerate without a field, for half-integer spin.
Larmor frequency|all|Precession frequency of a spin in a field.
Leakage|Q|Loss of population to levels outside the qubit.
LFE|S|Low-field effect.
MARY|S|Magnetic field effect on reaction yield.
MAS|N|Magic-angle spinning at 54.74°.
MFE|S|Magnetic field effect.
Mims, Davies|E|The two main types of pulsed ENDOR.
Modulation depth|E|Size of the oscillating part of a DEER or ESEEM trace.
MQMAS|N|Multiple-quantum MAS for quadrupolar nuclei.
NISQ|Q|Noisy intermediate-scale quantum devices.
NOE|N|Nuclear Overhauser effect.
NOESY, ROESY|N|Through-space correlations by cross-relaxation.
NOVEL|E O|Nuclear orientation via electron spin locking.
NV centre|O|Nitrogen–vacancy centre in diamond.
ODMR|O E|Optically detected magnetic resonance.
OD-ESR|S|Optically detected ESR of recombining ion pairs.
OLED|S|Organic light-emitting diode; its efficiency depends on S and T pairs.
Out-of-phase echo|S E|Echo 90° away from the normal phase, typical for a singlet-born pair.
Pake pattern|N E|Powder spectrum of a dipolar-coupled pair.
Pauli operators|Q|X, Y and Z; twice the spin operators of spin ½.
PELDOR|E|Pulsed electron–electron double resonance; the same as DEER.
PFG, PGSE|N|Pulsed field gradient; pulsed-gradient spin echo.
PHIP|N|Parahydrogen-induced polarization.
PRE|N|Paramagnetic relaxation enhancement.
Pseudopure state|N Q|Mixed state whose signal equals that of a pure state.
PulsePol|O|Robust pulse sequence that polarizes nuclei with a spin centre.
Q, quality factor|N E Q|Ratio of stored to lost energy in a resonator.
QEC|Q|Quantum error correction.
Quantum beats|S|Oscillations of light or yield from coherent spin motion.
RB|Q|Randomized benchmarking.
RDC|N|Residual dipolar coupling in a weakly aligned sample.
REDOR|N|Rotational-echo double resonance.
Re-encounter|S|Second meeting of two radicals of the same pair.
Relaxometry|N O|Use of T₁ or T₂ changes as a measurement.
RIDME|E|Relaxation-induced dipolar modulation enhancement.
RPM|S|Radical pair mechanism.
RTPM|S|Radical–triplet pair mechanism.
RWA|Q|Rotating-wave approximation.
RYDMR|S|Reaction yield detected magnetic resonance.
SABRE|N|Signal amplification by reversible exchange with parahydrogen.
SCRP|S E|Spin-correlated radical pair.
SEOP|N|Spin-exchange optical pumping of noble gases.
SIFTER|E|Single-frequency technique for refocusing dipolar couplings.
SNP|S|Stimulated nuclear polarization.
SPAM|Q|State preparation and measurement errors.
Spectral diffusion|E O|Random change of a spin’s frequency in time.
Stabilizer|Q|Operator whose measured value reveals an error without reading the data.
STD|N|Saturation transfer difference, for ligand binding.
STEAM, PRESS|N|Localized spectroscopy sequences in MRI scanners.
STIRAP|Q|Stimulated Raman adiabatic passage.
T₁, T₂, T₂*, T₁ρ|all|Time constants of recovery, echo decay, free decay and spin-locked decay.
T_m|E|Phase-memory time of the two-pulse echo.
TM|S|Triplet mechanism of CIDEP.
TOCSY|N|Total correlation spectroscopy.
TR, TE, TI|N|Repetition, echo and inversion time in MRI.
trEPR|E S|Time-resolved EPR after a laser flash.
TROSY|N|Transverse relaxation-optimized spectroscopy.
TTA|S|Triplet–triplet annihilation.
VB⁻|O|Negatively charged boron vacancy in hexagonal boron nitride.
W state|Q|Entangled state with one excitation shared by all qubits.
XY-8|Q O|Decoupling sequence of eight π pulses with alternating x and y phase.
ZFS|E O S|Zero-field splitting, D and E.
ZULF|N|Zero- to ultralow-field NMR.
ZZ coupling|Q|Ising interaction; often an unwanted shift between qubits.
µSR|S|Muon spin rotation, relaxation or resonance.
`;
root.QSeqGlossary=G;if(typeof module!=='undefined')module.exports=G;})(globalThis);
