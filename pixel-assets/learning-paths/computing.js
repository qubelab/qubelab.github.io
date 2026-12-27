/* Learning path; the format is described in core.js. Answers are checked by self-test.js against the experiments. */
QPath.add('computing',`
T Quantum Computing with Spins
L Intermediate
I Calibrate a qubit, measure how long it lives, protect it, entangle two of them, test Bell's inequality, run an algorithm and count the price of error correction. Twelve steps with the numbers a real experiment produces.
B The idea of a superposition and of a pulse; the quantum path is a good preparation.
G Calibrate a π pulse and read T₂* , T₂ and T₁ from the right experiment.
G Say what fidelity, concurrence and a CHSH value of 2.7 mean.
G Work out how many physical qubits a logical one costs.
@ qis_characterization#rabi | Calibrating a pulse
W Drive a two-level system and its population oscillates. The time for a half turn is the π pulse, and everything afterwards depends on getting it right.
D Detune the drive and watch the oscillation become faster and shallower at the same time.
Q A drive is detuned. What happens to the Rabi oscillation?
+ It becomes faster and no longer reaches the excited state.
- It becomes slower and still reaches it.
- It stops entirely.
- Only its phase changes.
X The generalized Rabi frequency is √(Ω² + Δ²), and the amplitude falls as Ω²/(Ω² + Δ²).
N Detune the drive by 5 MHz. What is the generalized Rabi frequency, in MHz? || d:Detuning (MHz) := 5 || Generalized Rabi frequency (MHz) || 7.0711 || 3
X {a} MHz, against 5 MHz on resonance: the detuning adds in quadrature.
K Calibrate on resonance, and treat a shortened π pulse as a sign of detuning rather than of a weak drive.
@ qis_characterization#ramsey | The time a phase survives
W Two π/2 pulses with a gap between them turn a phase into a population. The fringes fade in T₂*, which is set by the slow noise the qubit sees from shot to shot.
D Raise the quasi-static noise and watch T₂* shorten in proportion.
Q What does T₂* measure that T₂ does not?
+ The slow, shot-to-shot spread of the frequency, which an echo removes.
- The lifetime of the excited state.
- The error of the pulses.
- The readout error.
X A Ramsey experiment measures the inhomogeneous width; a Hahn echo refocuses it.
N Raise the quasi-static noise to 1 MHz. What is T₂* from the noise, in µs? || s:Quasi-static noise σ (MHz) := 1 || T₂* from noise, √2/(2πσ) (µs) || 0.22508 || 4
X {a} µs, four times shorter than with 0.25 MHz, exactly in proportion to the noise.
K Ramsey for T₂*, echo for T₂, inversion recovery for T₁. Three experiments, three different numbers.
@ qis_decoupling#hahn-dd | Refocusing what is slow
W A π pulse in the middle swaps the two halves of the evolution, so anything that has not changed during the sequence cancels. What is left is the noise that is faster than the pulse spacing.
D Lengthen the correlation time of the bath and watch the echo gain over T₂* grow.
Q Why does an echo help against slow noise but not against fast noise?
+ Slow noise is the same before and after the pulse, so it cancels; fast noise is not.
- Fast noise is weaker.
- The pulse removes the fast noise instead.
- It helps equally against both.
X That is why dynamical decoupling is a high-pass filter on the noise spectrum.
N Shorten the correlation time of the bath to 2 µs. What is the echo T₂, in µs? || tc:Correlation time τc (µs) := 2 || T₂ echo (µs) || 2.9416 || 4
X {a} µs, against 5.5 µs with a 20 µs bath: when the noise moves faster, the echo has less to refocus.
K Decoupling buys time against slow noise only. The faster the bath, the more pulses are needed.
@ qis_characterization#qubit-t1 | The ceiling on coherence
W Energy relaxation sets an upper bound on T₂ of twice T₁, and the thermal population of the excited state says how cold the qubit really is.
D Raise the thermal population and watch the effective temperature rise.
Q Why can T₂ never be longer than twice T₁?
+ Any energy decay also destroys the phase, so relaxation puts a ceiling on dephasing times.
- Because T₁ is always measured first.
- Because the pulses are imperfect.
- It can be, in good samples.
X Reaching that ceiling is the mark of a qubit limited only by relaxation.
N Raise the thermal population of the excited state to 0.1. What is the effective kT/hν? || th:Thermal population of |1⟩ := 0.1 || Effective kT/hν || 0.45512 || 4
X {a}, against 0.26 at a population of 0.02: a warmer qubit starts its algorithm in the wrong state part of the time.
K T₁ is the ceiling, T₂ the floor you actually live with, and the thermal population the quality of your initialization.
@ qis_characterization#state-tomography | Reading a state
W Measuring along three axes reconstructs the state. The fidelity says how close it is to the one you wanted, and a raw Bloch length above one is the signature of too few shots.
D Lower the shots per axis and watch the raw Bloch length wander above one.
Q What does a reconstructed Bloch vector longer than one mean?
+ Statistical noise; the estimate must be projected back onto the physical set.
- The state is more pure than pure.
- The measurement axes are not orthogonal.
- The qubit is entangled with another.
X That is why maximum-likelihood reconstruction is used instead of plain inversion.
N Raise the depolarization to 0.2. What is the fidelity to the ideal pure state? || mix:Depolarization := 0.2 || Fidelity to ideal pure state || 0.88605 || 4
X {a}, against 0.992 with two per cent depolarization: a tenfold worse channel costs about eleven per cent of the fidelity.
K Tomography is a measurement with error bars. Quote the shots along with the fidelity.
@ qis_characterization#randomized-benchmarking | An error per gate, free of readout
W Random sequences of gates that should return the qubit to its starting state decay at a rate that gives the error per gate, and the readout error only changes the height of the curve, not its decay.
D Raise the readout error and watch the error per Clifford stay where it is.
Q Why is randomized benchmarking insensitive to readout error?
+ Readout error changes the offset and amplitude of the decay, not its rate.
- Because readout is performed only once.
- Because the sequences are random.
- It is not; readout error inflates the gate error.
X That separation is why the method became the standard.
N Raise the depolarizing error per gate to 0.02. What is the error per Clifford? || dep:Depolarizing error per gate := 0.02 || Error per Clifford r = (1−p)/2 || 0.010047 || 4
X {a}, about five times the error per Clifford at a gate error of 0.004, in proportion as it should be.
K One number per gate, measured without trusting the readout. Everything else is bookkeeping.
@ qis_entanglement#j-cnot | A two-qubit gate from a coupling
W In NMR a controlled-NOT is built from a free evolution of 1/(2J) between pulses. The coupling sets the gate time, and the gate time sets how much coherence is lost.
D Lower the coupling and watch the gate time and the coherence loss grow together.
Q Why is a small J coupling a problem for a quantum gate?
+ The gate takes 1/(2J), and a long gate loses coherence.
- Small couplings give the wrong rotation angle.
- Small couplings cannot be measured.
- It is not a problem; only the pulses matter.
X A 5 Hz coupling needs 100 ms, which is longer than T₂ in a large molecule such as a protein.
N Lower the coupling to 50 Hz. What is the gate time, in ms? || J:J (Hz) := 50 || Gate time (ms) || 10 || 3
X {a} ms, four times the 2.5 ms at 200 Hz. The coupling is the clock of the gate.
K Every two-qubit gate takes a time set by the interaction. Stronger coupling, faster gate, more crosstalk.
@ qis_entanglement#bell-state | Entanglement, measured
W A Bell state is the simplest entangled state. Fidelity, purity and concurrence each answer a different question about how well it was made.
D Raise the depolarizing error until the concurrence reaches zero, and see what the fidelity is there.
Q A two-qubit state has a fidelity of 0.6 to a Bell state. Is it entangled?
+ Yes: above a fidelity of one half to a Bell state, a state must be entangled.
- No; one needs at least 0.9.
- It cannot be decided from the fidelity.
- Only if the purity is one.
X That threshold is what makes the entanglement witness useful.
N Raise the depolarizing error to 0.3. What is the concurrence? || e:Depolarizing error := 0.3 || Concurrence || 0.42311 || 4
X {a}, down from 0.75. Concurrence reaches zero while the fidelity is still well above zero, so it is the stricter test.
K Fidelity, purity and concurrence are three different numbers. Report the one that answers the question asked.
@ qis_entanglement#chsh | Testing Bell's inequality
W No local theory can give a CHSH value above 2. Quantum mechanics reaches 2.83, and a real experiment reaches what its visibility allows.
D Lower the visibility until the violation disappears, and find the threshold.
Q What visibility is needed to violate the CHSH inequality at all?
+ About 71 per cent, which is 1/√2.
- Fifty per cent.
- Ninety per cent.
- One hundred per cent.
X Below that the measured S falls under 2 and no violation can be claimed.
N Lower the visibility to 0.8. What is the measured S? || v:Visibility := 0.8 || Measured S || 2.2947 || 4
X S = {a}, still above 2 but by a smaller margin. With fewer pairs that margin would not be significant.
K A violation needs both a large S and enough pairs. Quote the standard error with it.
@ qis_algorithms#pseudopure | Starting from a warm sample
W An NMR sample at room temperature is almost completely mixed. A pseudo-pure state makes the background uniform, so that only the small excess behaves like a pure state.
D Compare the homonuclear case with ¹H–¹³C and watch the useful excess change.
Q Why does the pseudo-pure trick not scale to many qubits?
+ The useful excess falls exponentially with the number of spins.
- Because the pulses become too long.
- Because the couplings are too small.
- Because the sample heats up.
X That is the central objection to liquid-state NMR as a route to a large quantum computer.
N Lower the coupling to 100 Hz. What is the spread of the three background levels? || J:J (Hz) := 100 || Spread of the three background levels || 3.3307e-16 || 3
X {a}, zero to within rounding: the three background levels are equal, which is what pseudo-pure means.
K A pseudo-pure state is a trick of bookkeeping, not a cold sample. It works, and it does not scale.
@ qis_algorithms#grover | A search that uses amplitude
W Grover's algorithm finds a marked item in about √N steps instead of N. Too many iterations overshoot, and gate errors eat the advantage.
D Run more than the optimal number of iterations and watch the success probability fall again.
Q Why does running Grover for too long make it worse?
+ The amplitude rotates past the marked state and starts to come back.
- The qubits decohere.
- The oracle stops working.
- It does not; more iterations always help.
X The algorithm is a rotation, and the optimal number of steps is about π√N/4.
N Raise the error per two-qubit gate to 0.03. What is the success probability? || e:Error per two-qubit gate := 0.03 || Success probability || 0.42293 || 4
X {a}, against 0.73 with one per cent errors: the advantage over the classical 0.19 is shrinking fast.
K A quantum speed-up is only a speed-up if the gates are good enough to reach the end of the algorithm.
@ qis_algorithms#surface-code | The price of a logical qubit
W Error correction works below a threshold error rate, and the cost of a logical qubit grows as the physical error approaches it. The arithmetic is sobering and it is also encouraging.
D Lower the physical error rate towards a tenth of the threshold and watch the number of physical qubits collapse.
Q Why does the cost fall so steeply when the physical error rate improves?
+ The suppression per unit of distance is the ratio of threshold to error, so a better ratio needs a far smaller code.
- Because fewer qubits are measured.
- Because the threshold rises.
- Because the code becomes two-dimensional.
X A factor of two in the physical error rate can mean a factor of four in the number of qubits.
N Lower the physical error rate to 0.1 per cent. How many physical qubits does one logical qubit need? || p:Physical error rate (%) := 0.1 || Physical qubits per logical (2d²−1) || 1249 || 4
X {a}, against 5201 at 0.3 per cent: three times better hardware, about four times fewer qubits.
K Below threshold, every improvement in the physical error rate pays twice over.
= FINAL
Q A Ramsey experiment gives 1 µs and a Hahn echo gives 50 µs on the same qubit. What does that say?
+ The qubit is limited by slow noise, which the echo refocuses.
- The echo measurement is wrong.
- T₁ is 1 µs.
- The pulses are miscalibrated.
X A large ratio between T₂ and T₂* is the signature of a quasi-static bath.
Q Why is randomized benchmarking preferred to process tomography for measuring gate quality?
+ It separates gate error from readout error and needs far fewer experiments.
- It is more accurate for a single gate.
- It gives the full process matrix.
- It works only for Clifford gates, which is an advantage.
X Tomography measures everything, including the errors of its own measurements.
Q A CHSH experiment gives S = 2.4 with a standard error of 0.25. What can be claimed?
+ Little: the violation is less than two standard errors from 2.
- A clear violation of local realism.
- That quantum mechanics is wrong.
- That the visibility is above 0.9.
X Significance needs both a large S and enough pairs.
Q Grover's algorithm searches 10⁶ items. About how many oracle calls does it need?
+ About eight hundred
- About a million
- About a thousandth of a million
- About sixty
X Roughly π√N/4, which is about 785 for a million items.
Q Physical error rates improve from 0.5 per cent to 0.1 per cent, with a threshold of 0.8 per cent. What happens to the cost of a logical qubit?
+ It falls dramatically, because the suppression per unit of code distance improves.
- It falls in proportion to the error rate.
- It stays the same.
- It rises, because more syndrome measurements are needed.
X The distance needed falls roughly as one over the logarithm of the ratio, and the qubit count as its square.
`);
