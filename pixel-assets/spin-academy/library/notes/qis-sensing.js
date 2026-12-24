/* Theory, equations and reference keys: quantum sensing and spin-qubit platforms. */
QSeq.notes(String.raw`
#pulsed-odmr
Separating the light from the microwaves removes optical broadening. A long weak π pulse then resolves the hyperfine lines of the nitrogen nucleus.
= Δν ≈ \frac{0.8}{t_π} || Fourier-limited width of a line for a π pulse of length t_π
= A_{14N} = -2.16\ MHz, \quad A_{15N} = 3.03\ MHz || Axial hyperfine constants of the NV centre
@ dreau2011 doherty2013
? Fluorescence against microwave frequency with short π pulses, which gives resolved hyperfine lines.
+ No broadening by laser or microwave power.
+ Narrow lines close to 1/T₂*.
- Slower than CW ODMR.
- Needs pulse timing.
#vector-magnetometry
Four crystal directions measure four projections of the same field. Any three independent projections are enough to give the vector.
= ν_{i,±} ≈ D ± γ_e\vec{B}·\hat{n}_i || First-order lines of orientation i
@ maertz2010 steinert2010
? Frequencies of up to eight lines from four crystal axes, which give the field vector.
+ Measures direction and size without moving the sensor.
+ Self-calibrated.
- Lines overlap for some directions.
- Contrast is shared among four axes.
- Assignment can be ambiguous.
#dc-magnetometry
A static field adds phase between two π/2 pulses. Sensitivity improves with the square root of the coherence time, contrast and photon number.
= φ = 2πγ_eBτ || Phase with γ_e = 28.03 GHz/T
= η ≈ \frac{1}{2πγ_eC\sqrt{N}}\frac{\sqrt{τ + t_{oh}}}{τ}e^{(τ/T_2^*)^p} || Shot-noise-limited sensitivity with overhead t_{oh}
@ taylor2008 degen2017 barry2020
? Ramsey phase caused by a static or slow field.
+ Best scheme for slowly varying fields.
- Limited by T₂*.
- Temperature and drift look like a field.
- The phase wraps.
#ac-magnetometry
A π pulse changes the sign of phase accumulation. A field that reverses at the same moment adds in both halves while slow noise is removed.
= φ = 8γ_eB_{ac}τ || Largest phase for a sine of period 2τ with its zero crossing at the π pulse (γ_e in Hz/T)
@ maze2008 taylor2008
? Echo phase caused by an oscillating field synchronized with the pulses.
+ More sensitive than DC sensing because T₂ is longer than T₂*.
- Sees only fields near the chosen frequency.
- Blind to static fields.
#dd-nmr-sensing
A small nuclear ensemble has statistical polarization of about √N spins. Its precession gives a random AC field that the sensor detects when the pulse spacing matches half the Larmor period.
= τ = \frac{1}{2ν_L} || Matching condition
= S = \frac{1}{2}[1 + e^{-χ}], \quad χ ∝ B_{rms}^2T^2 || Signal for random phase
= B_{rms}^2 = ρ_n(\frac{μ_0ħγ_n}{4π})^2\frac{5π}{96d^3} || Field of a half-space of protons above a shallow NV in (100) diamond
@ staudacher2013 mamin2013 pham2016
? A dip in coherence at the Larmor frequency of nearby nuclei.
+ Detects nanoscale numbers of nuclei outside the sensor at room temperature.
- Needs centres a few nanometres deep, which have shorter T₂.
- Resolution is limited to about 1/T₂.
- Harmonics mislead.
#correlation-spectroscopy
Two sensing blocks compare the signal phase at two times. The delay can be as long as T₁, so frequency resolution exceeds that of a single block.
= ⟨sinφ_1sinφ_2⟩ ∝ \frac{φ_0^2}{2}cos(2πf\,t_{corr})e^{-t_{corr}/T_1} || Correlation for weak phases
@ laraoui2013
? Correlation of two sensing blocks against the delay between them.
+ Resolution set by T₁ instead of T₂.
+ Exposes false harmonics.
- Smaller contrast and longer measuring time.
#qdyne
Independent measurements at fixed intervals sample the signal against an external clock. Resolution is limited by the clock and the signal, not by the sensor coherence.
= δf ∝ \frac{1}{T}, \quad σ_f ∝ T^{-3/2} || Line width and frequency precision for total time T
@ schmitt2017 boss2017 glenn2018
? The beat between a signal and a stable clock.
+ Resolution down to mHz, independent of the sensor lifetime.
- The signal must stay coherent.
- Undersampling makes frequencies ambiguous.
#nv-deer
A second microwave flips unpaired electrons at the same time as the NV refocusing pulse. Their dipolar field then adds phase instead of cancelling.
= S(τ) = e^{-(2τ/T_2)^n}exp[-\frac{1}{2}(2πγ_eB_{rms}2τ)^2] || Decay with recoupled surface spins
@ grotz2011 mamin2012
? Loss of echo when nearby electron spins are driven, which gives their density or distance.
+ Senses single electron spins at surfaces and labels on molecules.
- Needs shallow centres with good coherence.
- Surface spins cause a background.
#t1-relaxometry
Magnetic noise at the NV transition frequency causes spin flips. Paramagnetic ions fluctuate at gigahertz rates and shorten T₁ in proportion to their number.
= \frac{1}{T_1} = \frac{1}{T_{1,0}} + 3γ_e^2B_⊥^2\frac{τ_c}{1 + ω_0^2τ_c^2} || Relaxation from field noise (γ_e in rad s⁻¹ T⁻¹; prefactor depends on the readout definition)
@ steinert2013 tetienne2013
? Shortening of the sensor T₁ by GHz magnetic noise.
+ No microwaves needed in the basic form.
+ Detects paramagnetic ions and radicals in cells.
- Not specific to one species.
- Charge effects imitate relaxation.
- Slow.
#dq-magnetometry
The pair |+1⟩, |−1⟩ is twice as sensitive to field and insensitive to shifts of D. The complementary combination measures temperature without field error.
= φ_{DQ} = 2 · 2πγ_eBτ, \quad φ_T = 2πδD\,τ || Phases of the two modes
@ fang2013 toyli2013 mamin2014
? Ramsey phase between the |+1⟩ and |−1⟩ states.
+ Doubles the response to field and cancels temperature shifts.
- Magnetic noise also acts twice.
- Needs two microwave tones.
#nuclear-dd-control
Each weakly coupled nucleus precesses about different axes for the two electron states. At resonant pulse spacing the rotations add and are conditional on the electron.
= τ_k ≈ \frac{(2k - 1)π}{2ω_L + A_∥} || Resonant half-spacings for m_S = 0, −1 with pulse spacing 2τ (angular frequencies)
= P_x = \frac{1}{2}(1 + M), \quad M = 1 - (1 - \vec{n}_0·\vec{n}_1)sin^2(\frac{Nφ}{2}) || Coherence after N pulses
@ taminiau2012 kolkowitz2012
? Coherence dips that identify and control single nuclear spins.
+ Turns weakly coupled ¹³C into useful qubits.
+ Resolves many nuclei.
- Slow gates.
- Needs long T₂ and an exact pulse spacing.
#nv-hartmann-hahn
Locking the electron with a Rabi frequency equal to the nuclear Larmor frequency permits exchange of polarization. Repeated optical pumping polarizes the surrounding nuclei.
= Ω_R = ω_L || Matching between rotating and laboratory frames
= P(t) = \frac{1 - cos(A_⊥t/2)}{2} || Transfer for an effective spin-½ NV and one nucleus, no loss
@ london2013 henstra1988
? Transfer of optical polarization from a colour centre to nuclei.
+ Hyperpolarizes nuclei at room temperature and low field.
- Transfer to nuclei outside the crystal is weak.
- Narrow match.
- Alignment with the field matters.
#pulsepol
The sequence turns the full hyperfine interaction into a flip-flop term while refocusing detuning. It tolerates larger pulse errors than Hartmann–Hahn matching.
= τ = \frac{nπ}{ω_L}, \quad n = 3 || Strongest resonance, block length τ
= H_{avg} = \frac{α}{4}A_⊥(S_+I_- + S_-I_+), \quad α ≈ 0.72 || Average Hamiltonian
@ schwartz2018
? Nuclear polarization built up by a robust pulse sequence.
+ Tolerates detuning and amplitude errors much better than spin locking.
- Many pulses.
- Transfer is somewhat slower than an ideal match.
#repetitive-readout
The electron state is copied to a nuclear spin that survives optical readout. Reading the copy many times raises the photon number until one shot is sufficient.
= SNR(M) = \sqrt{M}\,SNR_1 || Gain until nuclear relaxation limits it
= F = 1 - \frac{ε_0 + ε_1}{2} || Single-shot fidelity from threshold errors
@ jiang2009 neumann2010
? Readout fidelity against the number of repeated readouts through a nuclear memory.
+ Makes single-shot readout possible at room temperature.
- Needs high field and good alignment to keep the nucleus stable.
- Adds time.
#heisenberg-limit
Entangled spins collect phase together and improve scaling from 1/√N to 1/N. Uncorrelated dephasing acts N times faster and cancels this gain at the best interrogation time.
= δφ_{SQL} = \frac{1}{\sqrt{N}}, \quad δφ_{HL} = \frac{1}{N} || Phase uncertainty
@ giovannetti2004 huelga1997 leibfried2004
? Phase uncertainty against number of entangled spins.
+ Precision can improve as 1/N instead of 1/√N.
- Entangled states decay faster, so the gain is lost for long times and uncorrelated noise.
#spin-squeezing
One-axis twisting shears the noise distribution of a coherent spin state. Rotating it aligns the narrow direction with the measured quantity.
= H = ħχS_z^2 || One-axis twisting
= ξ_R^2 = \frac{N(ΔS_⊥)^2}{|⟨\vec{S}⟩|^2} < 1 || Wineland criterion for useful squeezing
@ kitagawa1993 wineland1994
? Reduced noise of a collective spin, expressed by ξ².
+ Useful entanglement without addressing single spins.
+ Used in clocks.
- Too much squeezing bends the state.
- Loss and readout noise limit the gain.
#adaptive-phase
Long interrogation gives precision but is ambiguous. Shorter times resolve the ambiguity, and all bits of the phase are estimated in turn.
= φ_k = 2πγ_eB\,2^kτ_0 || Phase at step k
= B_{max} = \frac{1}{2γ_eτ_0} || Range set by the shortest time (±)
@ waldherr2012 nusran2012
? A field estimate that combines short and long interrogation times.
+ Wide range and high precision together.
- More time in total.
- One wrong early step spoils the result.
- Feedback electronics needed.
#quantum-dot-st
Two electrons are separated from a singlet, evolve and are recombined for charge detection. Nuclear fields mix S and T₀, and exchange at small detuning suppresses mixing.
= H = \frac{J(ε)}{2}σ_z + \frac{gμ_BΔB_z}{2}σ_x || Hamiltonian in the S–T₀ basis
= P_S(t) = \frac{1}{2}[1 + e^{-(t/T_2^*)^2}] || Dephasing at J = 0 for a Gaussian gradient
@ petta2005 hanson2007
? Singlet probability against separation time, which shows S–T₀ oscillations.
+ Fast electrical control.
+ Insensitive to uniform field noise.
- Nuclear field and charge noise limit coherence.
- Needs millikelvin temperatures.
#donor-qubit
The donor electron and nucleus share a large contact hyperfine coupling. Energies follow the Breit–Rabi formula, and at some fields transitions do not depend on field in first order.
= E = -\frac{A}{4} ± \frac{1}{2}\sqrt{(γ_e + γ_n)^2B^2 + A^2} || Mixed levels of ³¹P with A = 117.53 MHz (in Hz)
@ kane1998 pla2012 pla2013 wolfowicz2013
? ESR and NMR transitions of a donor in silicon.
+ Coherence of seconds in purified ²⁸Si.
+ Electron and nucleus form two qubits.
- Placement with atomic precision.
- Needs low temperature and high field.
#spin-photon
Only one spin state emits, so the photon time bin becomes entangled with the spin. Interference of photons from two nodes on a beam splitter projects the spins on a Bell state.
= |Ψ⟩ = \frac{|↑⟩|early⟩ + |↓⟩|late⟩}{\sqrt{2}} || Spin–photon state
= P_{succ} = \frac{1}{2}η^2\text{ (two-photon)}, \quad 2αη\text{ (single-photon)} || Success probabilities per attempt for detection efficiency η
@ togan2010 barrett2005 bernien2013
? Correlation between a spin state and the arrival time of a photon.
+ Links distant qubits through optical fibre.
- Low photon collection makes success rare.
- Photons must be indistinguishable.
`);
