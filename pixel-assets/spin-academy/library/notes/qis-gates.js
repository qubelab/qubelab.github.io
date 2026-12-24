/* Theory, equations and reference keys: entangling gates and entanglement protocols. */
QSeq.notes(String.raw`
#j-cnot
Scalar coupling makes the target precess in opposite directions for the two control states. After a time 1/(2J) the directions differ by 180° and a 90° pulse turns this into a conditional flip.
= U = e^{-iπI_{1z}I_{2z}}, \quad t = \frac{1}{2J} || Evolution under H = 2πJ I₁zI₂z
@ gershenfeld1997 cory1997
? Truth table and fidelity of a CNOT made from free J evolution.
+ Uses only the natural coupling and simple pulses.
- Slow (milliseconds) because J is small.
- Other couplings must be refocused.
#crot
A weak pulse on one component of a doublet acts only for one control state. The other component sees a detuned pulse, which can be made a full rotation.
= Ω = \frac{J}{\sqrt{4k^2 - 1}}, \quad k = 1, 2, … || Rabi frequency at which the off-resonant rotation is 2πk
@ jelezko2004b russ2018
? Target rotation that depends on the control state, by driving one line of a doublet.
+ One pulse.
+ No waiting for coupling evolution.
- Must be slow compared with the splitting, or needs exact synchronization.
- Leaves a phase to correct.
#exchange-swap
Heisenberg exchange lowers the singlet relative to the triplet. A pulse of area π swaps two spins and half of it entangles them.
= U(t) = exp(-i2πJt\,\vec{S}_1·\vec{S}_2) || Exchange evolution, J in Hz
= Jt = \frac{1}{2} (SWAP), \quad \frac{1}{4} (\sqrt{SWAP}) || Pulse areas
@ loss1998 petta2005
? Spin exchange against pulse duration.
+ Very fast (ns) in quantum dots and controlled by a voltage.
- Sensitive to charge noise.
- Exchange alone makes a universal set only with encoded qubits.
#ms-gate
Two tones near the motional sidebands displace the ion motion in a direction set by the joint spin state. When the loop closes the motion is disentangled and the area is left as a phase.
= U = exp(-i\frac{θ}{4}(σ_x^1 + σ_x^2)^2), \quad δt_g = 2πK || Gate at loop closure, detuning δ
@ sorensen1999 sackett2000
? Entangling rotation of two ions through shared motion.
+ Tolerates warm motion.
+ Fidelities above 99.9 %.
- Slower than solid-state gates.
- Crowding of motional modes in long chains.
- Needs stable lasers.
#cross-resonance
Driving one qubit at the frequency of its neighbour gives a rotation of the neighbour that depends on the state of the first. No tunable coupling is needed.
= H = \frac{Ω_{ZX}}{2}σ_zσ_x, \quad Ω_{ZX} ≈ \frac{JΩ}{Δ} || Leading term for two-level qubits, J ≪ Δ
@ rigetti2010 sheldon2016
? ZX rotation produced by driving one qubit at the frequency of the other.
+ Microwave-only, so fixed-frequency qubits with long coherence can be used.
- Unwanted terms need echoes.
- Frequency crowding limits the layout.
- Gates take 100–400 ns.
#rydberg-blockade
Strong interaction between Rydberg states prevents both atoms from being excited. The target completes its 2π rotation, and gains a sign, only if the control is not in the Rydberg state.
= V(R) = \frac{C_6}{R^6}, \quad ε ≈ \frac{Ω^2}{2V^2} || Van der Waals shift and blockade error (angular frequencies)
@ jaksch2000 saffman2010
? Conditional phase between two atoms when one Rydberg excitation blocks another.
+ Strong, switchable interaction over micrometres.
+ Many gates in parallel.
- Rydberg decay and laser noise limit fidelity.
- Atoms can be lost.
#refocusing
π pulses at the times when a Walsh function changes sign reverse selected interactions. Couplings between spins with different patterns average to zero.
= \bar{H} = \sum_{i<j}J_{ij}I_{iz}I_{jz}\frac{1}{T}\int_0^T s_i(t)s_j(t)dt || Average coupling for sign functions s_i = ±1
@ leung2000 jones1999
? Effective couplings left after π pulses in a chosen pattern.
+ Turns an always-on Hamiltonian into any chosen pair coupling.
- Number of pulses grows with register size.
- Pulse errors add up.
#toffoli
A doubly controlled NOT is universal for classical logic. It can be built from six CNOT gates and single-qubit T gates, so its error is dominated by the CNOTs.
= CCX|a,b,c⟩ = |a,b,c ⊕ ab⟩ || Action on basis states
= F ≈ (1 - ε_{CNOT})^6 || Leading error estimate
@ barenco1995
? Truth table and fidelity of a three-qubit gate built from simple gates.
+ Universal for classical logic.
+ Key part of arithmetic and error correction.
- Costs six two-qubit gates, so its error is several times larger.
#bell-state
A Hadamard gate and a CNOT convert a product state into a maximally entangled one. A fidelity above one half proves entanglement.
= |Φ^+⟩ = \frac{|00⟩ + |11⟩}{\sqrt{2}} || Target state
= C = max(0, λ_1 - λ_2 - λ_3 - λ_4) || Concurrence from the square roots λ of eigenvalues of ρ(σ_yσ_y)ρ*(σ_yσ_y)
@ wootters1998 james2001
? Fidelity, concurrence and witness of an entangled pair.
+ Standard proof that a device can entangle.
- High fidelity for one pair does not guarantee large circuits.
- Needs several measurement bases.
#electron-nuclear-bell
Selective radiofrequency and microwave pulses act on single transitions of a hyperfine-coupled pair. The entangled state is identified by its phase, which is the sum or difference of the two pulse phases.
= |Ψ⟩ = \frac{|↑↓⟩ ± |↓↑⟩}{\sqrt{2}} || Zero-quantum Bell state; the Φ states are double-quantum
@ mehring2003 simmons2011
? Coherence shared by an electron and a nucleus, detected through its phase signature.
+ Entangles spins with very different frequencies.
+ Links fast control with long memory.
- At thermal equilibrium the state is only pseudo-entangled unless field is high and temperature low.
#ghz
Superposition of all spins up and all down responds to phase N times faster than one spin. Parity measured after a common rotation oscillates N times per turn.
= |GHZ⟩ = \frac{|0⟩^{⊗N} + |1⟩^{⊗N}}{\sqrt{2}} || Greenberger–Horne–Zeilinger state
= ⟨Π(φ)⟩ = Vcos(Nφ), \quad F = \frac{P_{0…0} + P_{1…1} + V}{2} || Parity contrast and fidelity
@ sackett2000 leibfried2004
? Parity oscillations of an N-qubit state, which give coherence and fidelity.
+ Verifies many-qubit entanglement with two settings.
- Decays N times faster and is destroyed by loss of one qubit.
#w-state
One excitation is shared equally among all qubits. Tracing out one qubit leaves an entangled mixture, in contrast to GHZ states.
= |W_N⟩ = \frac{1}{\sqrt{N}}(|10…0⟩ + |01…0⟩ + … + |0…01⟩) || W state
= C_{pair} = \frac{2}{N} || Concurrence of any pair
@ dur2000
? Fidelity and remaining entanglement of a state with one shared excitation.
+ Survives the loss of a qubit.
- Harder to prepare than GHZ.
- Less useful for sensing.
#chsh
Local hidden-variable models limit a combination of four correlations to two. Entangled qubits reach a larger value for suitable angles.
= S = |E(a,b) - E(a,b') + E(a',b) + E(a',b')| ≤ 2 || CHSH inequality
= S_{QM} = 2\sqrt{2}V || Quantum value for visibility V at optimal angles
@ clauser1969 bell1964
? Correlations at four settings, combined into S.
+ S > 2 rules out local hidden variables and certifies entanglement.
- Needs high detection efficiency and space-like separation to close loopholes.
#mermin-ghz
Three-qubit GHZ states give definite products of outcomes that no assignment of local values can reproduce.
= M = ⟨XXX⟩ - ⟨XYY⟩ - ⟨YXY⟩ - ⟨YYX⟩ || Mermin polynomial
= |M| ≤ 2\text{ (local)}, \quad M = 4\text{ (quantum)} || Bounds
@ mermin1990
? Correlations of three qubits, combined into M.
+ A much stronger conflict with classical theory than for two qubits.
- Needs a three-qubit state with high fidelity.
- More sensitive to noise.
#teleportation
A Bell measurement on the unknown state and one half of an entangled pair gives two bits. They tell the receiver which correction restores the state.
= |ψ⟩|Φ^+⟩ = \frac{1}{2}\sum_{ab}|β_{ab}⟩ ⊗ X^bZ^a|ψ⟩ || Decomposition in the Bell basis β_ab
= \bar{F} = \frac{2F_{Bell} + 1}{3} > \frac{2}{3} || Average fidelity and classical limit
@ bennett1993 bouwmeester1997
? Fidelity of a state recreated on a distant qubit.
+ Moves a state without moving the particle.
+ A building block of networks.
- Uses up one Bell pair and needs two classical bits and fast feed-forward.
#dense-coding
The sender encodes two bits by applying one of four Pauli operations to one half of a Bell pair. The receiver distinguishes four orthogonal Bell states.
= χ = 2 - S(ρ) || Capacity in bits for a Bell-diagonal shared state with entropy S
@ bennett1992
? Two classical bits recovered from one transmitted qubit.
+ Doubles the capacity of a channel when entanglement is shared in advance.
- The shared pair must be sent earlier.
- Noise removes the advantage quickly.
#entanglement-swapping
A joint measurement on two inner qubits entangles the outer ones. Repeaters use this to extend entanglement beyond the loss length of a channel.
= w_{out} = w_1w_2 || Werner parameters multiply with an ideal Bell measurement
= F = \frac{1 + 3w}{4} || Fidelity of a Werner state
@ zukowski1993 briegel1998
? Fidelity of entanglement between particles that never met.
+ Extends entanglement over long distances with repeaters.
- Fidelity falls at every stage.
- Needs memories or purification.
#distillation
Two copies are compared with bilateral CNOT gates and a parity check. If the parities agree, the kept pair has higher fidelity, provided F > ½.
= F' = \frac{F^2 + \frac{1}{9}(1 - F)^2}{F^2 + \frac{2}{3}F(1 - F) + \frac{5}{9}(1 - F)^2} || BBPSSW recurrence for Werner states
@ bennett1996 deutsch1996
? Fidelity of one pair made from two noisy pairs, and the success probability.
+ Raises fidelity using local operations only.
- Consumes many pairs.
- Fails below a threshold fidelity of 1/2.
- Needs good gates.
#qkd
Measurement in the wrong basis disturbs the state. An intercept–resend attack causes a 25% error rate, which the users detect by comparing part of the key.
= R = 1 - 2h(e), \quad h(e) = -e\,log_2e - (1 - e)log_2(1 - e) || Secret-key fraction, positive for e < 11%
@ bennett2014 ekert1991 shor2000
? Error rate and secret key rate of a quantum key.
+ Security rests on physics, not on computing difficulty.
- Rate falls with distance.
- Needs an authenticated channel and trusted devices.
#swap-test
A controlled SWAP between two registers writes their overlap into the ancilla. The Hadamard test does the same for expectation values of a unitary.
= P(0) = \frac{1 + |⟨ψ|φ⟩|^2}{2} || SWAP test
= P(0) = \frac{1 + Re⟨ψ|U|ψ⟩}{2} || Hadamard test
@ buhrman2001
? Overlap of two unknown states.
+ Compares states without full tomography.
- Uses controlled SWAP gates, which are costly.
- Needs many repeats for small overlaps.
#electron-nuclear-memory
Conditional microwave and radiofrequency π pulses exchange the electron and nuclear states. The nuclear coherence is longer because its magnetic moment is much smaller.
= F(T) ≈ \frac{1}{2}(1 + η^2e^{-T/T_{2n}}) || Recovered equatorial-state fidelity for transfer efficiency η
@ morton2008 dutt2007
? Coherence recovered after storage in a nucleus.
+ Storage up to seconds or longer.
- Each transfer loses fidelity.
- Electron relaxation still disturbs the nucleus.
`);
