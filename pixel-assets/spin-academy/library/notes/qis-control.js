/* Theory, equations and reference keys: qubit characterization, decoupling and control. */
QSeq.notes(String.raw`
#rabi
A resonant drive rotates the Bloch vector about an axis in the xy plane. Off resonance the rotation is faster but incomplete, and variations from shot to shot damp the oscillation.
= P_1(t) = \frac{Ω^2}{Ω^2 + Δ^2}sin^2(π\sqrt{Ω^2 + Δ^2}\,t) || Excited-state probability; Ω and Δ in Hz
@ rabi1937 krantz2019
? Excited-state population against drive time, which gives the Rabi frequency and the π-pulse length.
+ First and quickest proof of coherent control.
+ Calibrates every gate.
- Decay mixes drive noise, detuning and T₂.
- It does not measure T₂ directly.
#rabi-chevron
Measuring the Rabi formula against both detuning and pulse length gives nested fringes. Their symmetry axis is the qubit frequency.
= Ω_{eff} = \sqrt{Ω^2 + Δ^2} || Fringe frequency at detuning Δ
@ rabi1937 krantz2019
? Population against drive time and detuning.
+ Finds resonance frequency and Rabi frequency together, even from poor starting values.
- A full 2D scan is slow compared with a spectroscopy scan plus one Rabi trace.
#ramsey
Two π/2 pulses separated by free evolution turn the phase between |0⟩ and |1⟩ into a population. The fringe rate is the detuning and the envelope is the free-induction decay.
= P(τ) = \frac{1}{2}[1 + cos(2πΔτ)e^{-τ/T_2}e^{-2π^2σ^2τ^2}] || Markovian and quasi-static Gaussian noise of rms σ (Hz)
= T_2^* = \frac{1}{\sqrt{2}πσ} || Gaussian part of the decay
@ ramsey1950 krantz2019
? Fringes after two π/2 pulses, which give detuning and T₂*.
+ Very precise frequency measurement.
+ Sensitive to static noise.
- Slow drifts limit T₂*.
- A deliberate detuning is needed to see fringes.
- The sign is ambiguous.
#qubit-t1
Energy exchange with the environment returns the qubit to its thermal state. The same process also limits phase coherence.
= P_1(τ) = P_{th} + (P_0 - P_{th})e^{-τ/T_1} || Decay from initial population P₀ to the thermal value
= \frac{1}{T_2} = \frac{1}{2T_1} + \frac{1}{T_φ} || Contribution to dephasing
@ krantz2019 bloch1946
? Decay of the excited population, which gives the energy relaxation time.
+ Simple.
+ Sets the upper limit of all coherence times.
- Says nothing about dephasing.
- T₁ can fluctuate from hour to hour.
#allxy
All pairs drawn from identity, X, Y and their half rotations are applied. The ideal results are 0 for five pairs, ½ for twelve and 1 for four, and each error type distorts the staircase in its own way.
= P = \frac{1 - ⟨Z⟩}{2}, \quad |ψ⟩ = U_2U_1|0⟩ || Ideal staircase from the product of two gates
@ reed2013
? Populations after 21 pairs of gates, whose pattern shows the type of pulse error.
+ Recognizes amplitude, detuning and shape errors within seconds.
- Diagnostic picture, not a number for the gate fidelity.
#error-amplification
A coherent rotation error adds up in amplitude, while random errors add in probability. A long train of π pulses therefore measures small calibration errors.
= P(n) = \frac{1}{2}[1 ± e^{-n/n_2}sin(nε)] || Signal after a π/2 pulse and n pulses with error ε
@ sheldon2016b
? Population after many repeated gates, which magnifies a small rotation error.
+ Calibrates pulse amplitude to parts in 10⁴.
- Coherence time limits the number of gates.
- Only systematic errors add up.
#drag
A short pulse has spectral weight at the transition to |2⟩, which lies only the anharmonicity away. A derivative component in quadrature cancels this weight and the phase error from level shifts.
= Ω_y(t) = -λ\frac{\dot{Ω}_x(t)}{α} || DRAG correction for anharmonicity α (angular units)
@ motzoi2009
? Leakage and phase error against the derivative component of the pulse.
+ Allows fast gates in weakly anharmonic qubits with no extra hardware.
- Only corrects known nearby levels.
- Needs calibration of an extra parameter.
#state-tomography
Expectation values of a complete set of Pauli operators determine the density matrix. With finite data the maximum-likelihood estimate keeps it physical.
= ρ = \frac{1}{2}(1 + \vec{r}·\vec{σ}), \quad r_i = Tr(ρσ_i) || Bloch representation
= F = ⟨ψ|ρ|ψ⟩ || Fidelity to a pure target state
@ james2001
? The density matrix, from measurements along several axes.
+ Complete description of a state, including coherence and entanglement.
- Settings grow as 3ⁿ.
- Readout errors enter the result.
- Noise can give unphysical states.
#process-tomography
The gate acts on a set of input states that spans operator space. The Pauli transfer matrix lists how each Bloch component is mapped to the others.
= R_{ij} = \frac{1}{2}Tr[σ_iE(σ_j)] || Pauli transfer matrix of the process E
= F_{avg} = \frac{Tr(R_{ideal}^T R)/2 + 1}{3} || Average gate fidelity of one qubit
@ chuang1997 greenbaum2015 nielsen2002
? The full map of a gate, from many input states and measurements.
+ Shows which kind of error a gate has.
- Cost grows exponentially.
- Mixed up with preparation and readout errors.
#randomized-benchmarking
Random Clifford gates turn arbitrary errors into an average depolarizing channel. The survival probability decays exponentially with a rate that does not depend on preparation and measurement errors.
= F(m) = Ap^m + B || Survival after m Cliffords
= r = (1 - p)\frac{d - 1}{d}, \quad d = 2^n || Average error per Clifford
@ knill2008 magesan2011
? Decay of survival with the number of random gates, which gives the average gate error.
+ Independent of preparation and readout errors.
+ Scales well.
- Gives one average number, without the type of error.
- Assumes mostly random, gate-independent noise.
#interleaved-rb
The gate of interest is inserted after every random Clifford. Comparison with the reference decay isolates its error, within bounds that depend on coherent errors.
= r_{gate} = \frac{d - 1}{d}(1 - \frac{p_{int}}{p_{ref}}) || Error of the interleaved gate
@ magesan2012
? Extra decay when one gate is placed between random gates.
+ Isolates the error of a single gate.
- Bounds can be wide if errors are coherent.
- Needs a good reference decay.
#xeb
Outputs of random circuits have a speckle pattern with exponentially distributed probabilities. Noise makes the samples uniform, and the correlation with the ideal pattern gives the fidelity.
= F_{XEB} = 2^n⟨P(x_i)⟩_i - 1 || Linear cross-entropy fidelity from samples x_i
= Pr(p) = 2^ne^{-2^np} || Porter–Thomas distribution
@ boixo2018 arute2019
? Agreement between sampled bit strings and an ideal random circuit.
+ Tests large devices and any gate set with shallow circuits.
- The ideal output must be simulated classically.
- Can be misled by correlated errors.
#readout
Integrated probe signals form two noisy distributions. Longer integration separates them, but relaxation during the readout turns some |1⟩ results into |0⟩.
= F = 1 - \frac{P(0|1) + P(1|0)}{2} || Assignment fidelity
= ε_{sep} = \frac{1}{2}erfc(\frac{SNR}{2\sqrt{2}}) || Overlap error for separation SNR·σ
@ gambetta2007 krantz2019
? Distributions of the readout signal for both states, which give assignment errors.
+ Shows the best threshold and allows correction of averages.
- Correction amplifies noise and does not help single shots.
- Decay during readout remains.
#zeno
Each projective measurement resets the short-time evolution, which is quadratic in time. The survival probability approaches one as measurements become frequent.
= P_n = cos^{2n}(\frac{π}{2n}) → 1 - \frac{π^2}{4n} || Probability to be found in |0⟩ in all n measurements
@ misra1977 itano1990
? Survival of a state under frequent measurements.
+ Shows measurement back-action clearly.
+ Can confine a system to a subspace.
- Needs measurements much faster than the dynamics.
- Imperfect measurements add dephasing.
#leggett-garg
Macroscopic realism and non-invasive measurement limit correlations between three times. Coherent precession violates the limit.
= K = C_{21} + C_{32} - C_{31} ≤ 1 || Leggett–Garg inequality
= K_{QM} = 2cosωτ - cos2ωτ ≤ \frac{3}{2} || Precessing two-level system
@ leggett1985
? Correlations at three different times, combined into K.
+ Tests macroscopic realism with a single system.
- Requires non-invasive measurement, a loophole that is hard to close.
#weak-measurement
An ancilla rotated by a small state-dependent angle gives partial information. Dephasing of the system is the exact counterpart of the information gained.
= D^2 + V^2 ≤ 1 || Distinguishability D and remaining coherence V, equality for a pure ancilla
@ aharonov1988 englert1996
? Partial information about a qubit and the disturbance it causes.
+ Allows continuous monitoring and feedback with little back-action.
- Each shot is very noisy, so many repeats are needed.
- Needs an ancilla.
#hahn-dd
A single π pulse inverts the phase from slow noise so that it cancels at 2τ. Noise that changes between the halves is not removed and sets T₂.
= C(2τ) = e^{-(2τ/T_2)^3} || Decay for slowly diffusing (Ornstein–Uhlenbeck) noise
@ hahn1950 cywinski2008
? Coherence after a single π pulse, which gives the echo time T₂.
+ Removes static noise with one extra pulse.
- No help against noise faster than the pulse spacing.
#dd-comparison
Pulse sequences modulate the qubit with a sign function whose spectrum is the filter. Placement of the pulses decides how well low-frequency noise is rejected.
= t_j = T\frac{j - 1/2}{n} (CPMG), \quad t_j = Tsin^2(\frac{πj}{2(n + 1)}) (UDD) || Pulse positions
= F(ωT) = \frac{1}{2}|1 + (-1)^{n+1}e^{iωT} + 2\sum_j(-1)^je^{iωt_j}|^2 || Filter function for ideal pulses
@ uhrig2007 cywinski2008 viola1998
? Coherence for several decoupling sequences with the same number of pulses.
+ Shows which timing suits a given noise spectrum.
- Differences are small for common noise.
- Pulse errors often matter more than timing.
#dd-scaling
With n pulses the qubit samples noise at a frequency proportional to n. The gain depends on how fast the noise spectrum falls.
= T_2(n) = T_2(1)n^{α/(α+1)} || Scaling for S(ω) ∝ ω^{−α}; α = 2 gives 2/3
@ delange2010 cywinski2008
? Coherence time against the number of pulses, whose power law reveals the noise type.
+ Separates slow from fast noise with a simple fit.
- The simple law fails when T₁, pulse width or errors dominate.
#dd-robustness
Real pulses have angle and offset errors that accumulate in simple trains. Phase patterns such as XY-8 or KDD cancel them for all initial states.
= XY8: \quad X-Y-X-Y-Y-X-Y-X || Pulse axes in one cycle
@ gullion1990 souza2011
? Fidelity of decoupling sequences with imperfect pulses.
+ Shows sequences that protect any state despite errors.
- Robust sequences need more pulses and phase control.
#noise-spectroscopy
A long train with spacing τ responds mainly to noise at 1/(2τ). Measured decays at many spacings then give the spectrum of the environment.
= χ(T) ≈ \frac{4T}{π^2}S(ω = \frac{π}{τ}) || Leading harmonic, for χ = −ln C and two-sided S normalized as ⟨δω²⟩ = ∫S dω/2π
@ bylander2011 alvarez2011
? Noise power at the filter frequency of a decoupling sequence.
+ Maps the spectrum of the environment with the qubit itself.
- Filter harmonics mix frequencies.
- Limited to roughly 1/T₂ up to the pulse rate.
#spin-lock-qis
Continuous drive along the state protects it from noise except near the Rabi frequency. The decay rate reports the noise at that frequency.
= \frac{1}{T_{1ρ}} = \frac{1}{2T_1} + \frac{1}{2}S(Ω_R) || On-resonance decay for longitudinal noise S(ω)
@ yan2013 redfield1955
? Decay during a continuous drive, which gives noise at the Rabi frequency.
+ Clean single-frequency filter.
+ Reaches higher frequencies than pulse trains.
- Drive amplitude noise adds decay.
- Heating at strong drive.
#concatenated-drive
Fluctuations of the drive limit continuous decoupling. A second, weaker drive at the first Rabi frequency protects against them, and further orders are possible.
= H = Ω_1cos(ωt)σ_x + Ω_2cos(ωt + \frac{π}{2})cos(Ω_1t)σ_x || Second-order concatenated drive (angular frequencies)
@ cai2012
? Coherence of a qubit protected by two nested drives.
+ Protects against noise in the environment and in the drive itself.
- Needs precise phase modulation.
- The protected qubit is slower to control.
#composite-gates
Several pulses are combined so that systematic errors cancel for any input state. This differs from composite inversion, which works only for magnetization along z.
= BB1: \quad 180_{φ}360_{3φ}180_{φ}θ_0, \quad cosφ = -\frac{θ}{4π} || Wimperis broadband correction of a rotation θ (θ in radians)
@ wimperis1994 cummins2003
? Gate fidelity against amplitude or detuning error.
+ Turns a poorly calibrated pulse into a nearly perfect gate.
- Several times longer, so more is lost to decoherence.
- Each type corrects certain errors only.
#adiabatic-passage
A slow frequency sweep keeps the qubit in one eigenstate of the drive. The transfer does not depend on exact pulse area but takes longer than a π pulse.
= P = 1 - exp(-\frac{πΩ^2}{2|\dot{Δ}|}) || Landau–Zener probability (angular frequencies)
@ zener1932 landau1932
? Transfer probability against sweep rate.
+ Robust to amplitude and frequency errors.
- Slow.
- Needs coherence longer than the sweep.
- Not a general gate.
#stirap
Two overlapping pulses in counter-intuitive order keep the system in a dark state without population in the lossy intermediate level.
= |D⟩ = cosϑ|1⟩ - sinϑ|3⟩, \quad tanϑ = \frac{Ω_P}{Ω_S} || Dark state
= \int\sqrt{Ω_P^2 + Ω_S^2}dt >> π || Adiabaticity condition
@ gaubatz1990 vitanov2017
? Population moved between two states through a third, unstable one.
+ The lossy level stays almost empty.
+ Insensitive to exact pulse areas.
- Needs two phase-stable fields on two-photon resonance.
- Slow compared with π pulses.
#grape
The fidelity gradient with respect to all control amplitudes is found from one forward and one backward propagation. Gradient ascent then shapes the pulse.
= \frac{∂Φ}{∂u_k(j)} = -Δt\,Re⟨λ_j|i[H_k, ρ_j]⟩ || GRAPE gradient at time step j
@ khaneja2005
? Fidelity of a numerically shaped pulse over a range of errors.
+ Finds fast and robust pulses where intuition fails.
- Depends on a good model of the hardware.
- May stop at a local optimum.
- Pulses are hard to interpret.
#geometric-gate
A state carried around a closed loop gains a phase equal to half the solid angle. The dynamic phase is removed by choosing the path.
= γ_g = ∓\frac{1}{2}Ω_{solid} || Geometric phase of the two spin states
@ berry1984 jones2000
? Phase set by the area of a closed path on the Bloch sphere.
+ Does not depend on the speed of the path, so some errors cancel.
- Longer than direct gates.
- Not immune to errors that change the area.
#dcg
Rotations are arranged so that first-order effects of slow noise cancel over the gate. The gate fidelity then improves at the cost of duration.
= \int_0^TU^†(t)σ_zU(t)dt = 0 || First-order cancellation condition for dephasing noise
@ khodjasteh2009
? Gate error against detuning for a gate with built-in decoupling.
+ Suppresses slow noise during the gate, not only between gates.
- Many times longer than a simple gate.
- Limited to noise slower than the sequence.
`);
