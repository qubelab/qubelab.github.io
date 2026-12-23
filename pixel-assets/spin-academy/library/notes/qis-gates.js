/* Theory, equations and reference keys: entangling gates and entanglement protocols. */
QSeq.notes(String.raw`
#j-cnot
Scalar coupling makes the target precess in opposite directions for the two control states. After a time 1/(2J) the directions differ by 180° and a 90° pulse turns this into a conditional flip.
= U = e^{-iπI_{1z}I_{2z}}, \quad t = \frac{1}{2J} || Evolution under H = 2πJ I₁zI₂z
@ gershenfeld1997 cory1997
#crot
A weak pulse on one component of a doublet acts only for one control state. The other component sees a detuned pulse, which can be made a full rotation.
= Ω = \frac{J}{\sqrt{4k^2 - 1}}, \quad k = 1, 2, … || Rabi frequency at which the off-resonant rotation is 2πk
@ jelezko2004b russ2018
#exchange-swap
Heisenberg exchange lowers the singlet relative to the triplet. A pulse of area π swaps two spins and half of it entangles them.
= U(t) = exp(-i2πJt\,\vec{S}_1·\vec{S}_2) || Exchange evolution, J in Hz
= Jt = \frac{1}{2} (SWAP), \quad \frac{1}{4} (\sqrt{SWAP}) || Pulse areas
@ loss1998 petta2005
#ms-gate
Two tones near the motional sidebands displace the ion motion in a direction set by the joint spin state. When the loop closes the motion is disentangled and the area is left as a phase.
= U = exp(-i\frac{θ}{4}(σ_x^1 + σ_x^2)^2), \quad δt_g = 2πK || Gate at loop closure, detuning δ
@ sorensen1999 sackett2000
#cross-resonance
Driving one qubit at the frequency of its neighbour gives a rotation of the neighbour that depends on the state of the first. No tunable coupling is needed.
= H = \frac{Ω_{ZX}}{2}σ_zσ_x, \quad Ω_{ZX} ≈ \frac{JΩ}{Δ} || Leading term for two-level qubits, J ≪ Δ
@ rigetti2010 sheldon2016
#rydberg-blockade
Strong interaction between Rydberg states prevents both atoms from being excited. The target completes its 2π rotation, and gains a sign, only if the control is not in the Rydberg state.
= V(R) = \frac{C_6}{R^6}, \quad ε ≈ \frac{Ω^2}{2V^2} || Van der Waals shift and blockade error (angular frequencies)
@ jaksch2000 saffman2010
#refocusing
π pulses at the times when a Walsh function changes sign reverse selected interactions. Couplings between spins with different patterns average to zero.
= \bar{H} = \sum_{i<j}J_{ij}I_{iz}I_{jz}\frac{1}{T}\int_0^T s_i(t)s_j(t)dt || Average coupling for sign functions s_i = ±1
@ leung2000 jones1999
#toffoli
A doubly controlled NOT is universal for classical logic. It can be built from six CNOT gates and single-qubit T gates, so its error is dominated by the CNOTs.
= CCX|a,b,c⟩ = |a,b,c ⊕ ab⟩ || Action on basis states
= F ≈ (1 - ε_{CNOT})^6 || Leading error estimate
@ barenco1995
#bell-state
A Hadamard gate and a CNOT convert a product state into a maximally entangled one. A fidelity above one half proves entanglement.
= |Φ^+⟩ = \frac{|00⟩ + |11⟩}{\sqrt{2}} || Target state
= C = max(0, λ_1 - λ_2 - λ_3 - λ_4) || Concurrence from the square roots λ of eigenvalues of ρ(σ_yσ_y)ρ*(σ_yσ_y)
@ wootters1998 james2001
#electron-nuclear-bell
Selective radiofrequency and microwave pulses act on single transitions of a hyperfine-coupled pair. The entangled state is identified by its phase, which is the sum or difference of the two pulse phases.
= |Ψ⟩ = \frac{|↑↓⟩ ± |↓↑⟩}{\sqrt{2}} || Zero-quantum Bell state; the Φ states are double-quantum
@ mehring2003 simmons2011
#ghz
Superposition of all spins up and all down responds to phase N times faster than one spin. Parity measured after a common rotation oscillates N times per turn.
= |GHZ⟩ = \frac{|0⟩^{⊗N} + |1⟩^{⊗N}}{\sqrt{2}} || Greenberger–Horne–Zeilinger state
= ⟨Π(φ)⟩ = Vcos(Nφ), \quad F = \frac{P_{0…0} + P_{1…1} + V}{2} || Parity contrast and fidelity
@ sackett2000 leibfried2004
#w-state
One excitation is shared equally among all qubits. Tracing out one qubit leaves an entangled mixture, in contrast to GHZ states.
= |W_N⟩ = \frac{1}{\sqrt{N}}(|10…0⟩ + |01…0⟩ + … + |0…01⟩) || W state
= C_{pair} = \frac{2}{N} || Concurrence of any pair
@ dur2000
#chsh
Local hidden-variable models limit a combination of four correlations to two. Entangled qubits reach a larger value for suitable angles.
= S = |E(a,b) - E(a,b') + E(a',b) + E(a',b')| ≤ 2 || CHSH inequality
= S_{QM} = 2\sqrt{2}V || Quantum value for visibility V at optimal angles
@ clauser1969 bell1964
#mermin-ghz
Three-qubit GHZ states give definite products of outcomes that no assignment of local values can reproduce.
= M = ⟨XXX⟩ - ⟨XYY⟩ - ⟨YXY⟩ - ⟨YYX⟩ || Mermin polynomial
= |M| ≤ 2 (local), \quad M = 4 (quantum) || Bounds
@ mermin1990
#teleportation
A Bell measurement on the unknown state and one half of an entangled pair gives two bits. They tell the receiver which correction restores the state.
= |ψ⟩|Φ^+⟩ = \frac{1}{2}\sum_{ab}|β_{ab}⟩ ⊗ X^bZ^a|ψ⟩ || Decomposition in the Bell basis β_ab
= \bar{F} = \frac{2F_{Bell} + 1}{3} > \frac{2}{3} || Average fidelity and classical limit
@ bennett1993 bouwmeester1997
#dense-coding
The sender encodes two bits by applying one of four Pauli operations to one half of a Bell pair. The receiver distinguishes four orthogonal Bell states.
= χ = 2 - S(ρ) || Capacity in bits for a Bell-diagonal shared state with entropy S
@ bennett1992
#entanglement-swapping
A joint measurement on two inner qubits entangles the outer ones. Repeaters use this to extend entanglement beyond the loss length of a channel.
= w_{out} = w_1w_2 || Werner parameters multiply with an ideal Bell measurement
= F = \frac{1 + 3w}{4} || Fidelity of a Werner state
@ zukowski1993 briegel1998
#distillation
Two copies are compared with bilateral CNOT gates and a parity check. If the parities agree, the kept pair has higher fidelity, provided F > ½.
= F' = \frac{F^2 + \frac{1}{9}(1 - F)^2}{F^2 + \frac{2}{3}F(1 - F) + \frac{5}{9}(1 - F)^2} || BBPSSW recurrence for Werner states
@ bennett1996 deutsch1996
#qkd
Measurement in the wrong basis disturbs the state. An intercept–resend attack causes a 25% error rate, which the users detect by comparing part of the key.
= R = 1 - 2h(e), \quad h(e) = -e\,log_2e - (1 - e)log_2(1 - e) || Secret-key fraction, positive for e < 11%
@ bennett2014 ekert1991 shor2000
#swap-test
A controlled SWAP between two registers writes their overlap into the ancilla. The Hadamard test does the same for expectation values of a unitary.
= P(0) = \frac{1 + |⟨ψ|φ⟩|^2}{2} || SWAP test
= P(0) = \frac{1 + Re⟨ψ|U|ψ⟩}{2} || Hadamard test
@ buhrman2001
#electron-nuclear-memory
Conditional microwave and radiofrequency π pulses exchange the electron and nuclear states. The nuclear coherence is longer because its magnetic moment is much smaller.
= F(T) ≈ \frac{1}{2}(1 + η^2e^{-T/T_{2n}}) || Recovered equatorial-state fidelity for transfer efficiency η
@ morton2008 dutt2007
`);
