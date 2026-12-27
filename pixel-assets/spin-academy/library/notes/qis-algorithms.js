/* Theory, equations and reference keys: algorithms, simulation and error correction. */
QSeq.notes(String.raw`
#pseudopure
A room-temperature ensemble is almost completely mixed. After pulses and gradients the small deviation is proportional to a pure state, and the identity part gives no signal.
= ρ = \frac{1 - ε}{2^n}1 + ε|00⟩⟨00| || Pseudo-pure state with polarization ε ~ 10⁻⁵
@ cory1997 gershenfeld1997
? A state that behaves like |00⟩, prepared from a thermal ensemble.
+ Allows algorithms at room temperature.
- Signal falls exponentially with the number of qubits.
- No true entanglement.
#temporal-averaging
Results from several runs with permuted populations are added. Unwanted populations then become equal and do not contribute.
= \bar{ρ} = \frac{1}{3}\sum_{k=0}^2P_kρP_k^† || Average over cyclic permutations of the three excited populations
@ knill1998
? The sum of experiments with permuted populations, equal to an effective pure state.
+ Simple, without gradients.
- Number of experiments grows quickly with qubits.
- Needs a stable spectrometer.
#deutsch-jozsa
The oracle writes the function value into phases. Interference puts all amplitude in |0…0⟩ for a constant function and none for a balanced one.
= A_{0…0} = \frac{1}{2^n}\sum_x(-1)^{f(x)} || Amplitude that is measured
@ deutsch1992 jones1998
? Whether a function is constant or balanced.
+ One call instead of many.
+ A clean demonstration of interference.
- Artificial problem.
- A classical randomized method is nearly as good.
#bernstein-vazirani
Phases (−1)^{s·x} form a Walsh function. The Hadamard transform converts it to the basis state |s⟩ with one query.
= H^{⊗n}\frac{1}{\sqrt{2^n}}\sum_x(-1)^{s·x}|x⟩ = |s⟩ || Readout of the hidden string
@ bernstein1997
? A hidden bit string.
+ One query instead of n.
- Only a linear speed-up in queries.
- Artificial oracle.
#simon
The function has the same value for x and x⊕s. Each run gives a random y with y·s = 0, and linear algebra over bits returns s.
= P(y) = 2^{-(n-1)} \text{ if } y·s = 0, \quad\text{else } 0 || Distribution of results
@ simon1997
? The hidden period of a function.
+ Exponentially fewer queries than any classical method.
+ Led to Shor’s algorithm.
- Few practical uses.
- Needs several runs and classical post-processing.
#grover
Each iteration rotates the state by a fixed angle toward the marked item. Too many iterations rotate past it.
= P_k = sin^2[(2k + 1)θ], \quad sinθ = \frac{1}{\sqrt{N}} || Success after k iterations
= k_{opt} ≈ \frac{π}{4}\sqrt{N} || Optimal number of queries
@ grover1997 chuang1998
? A marked item in an unsorted list.
+ Quadratic speed-up for very general search problems.
- The oracle must be built.
- The gain is only quadratic.
- The iteration count must be right.
#qft
The transform maps basis states to phase ramps. Because it factorizes into Hadamards and controlled phases, only about n²/2 gates are needed.
= |x⟩ → \frac{1}{\sqrt{N}}\sum_{k=0}^{N-1}e^{2πi x k/N}|k⟩ || Quantum Fourier transform
= R_m = diag(1, e^{2πi/2^m}) || Controlled phase; small ones can be dropped
@ coppersmith2002 weinstein2001
? Peaks that reveal the period of a quantum state.
+ Needs only about n² gates.
- The amplitudes cannot be read out directly, so it helps only inside other algorithms.
#phase-estimation
Controlled powers of a unitary write its eigenphase in binary form. The inverse Fourier transform reads it with t-bit precision.
= P(k) = \frac{1}{2^{2t}}\frac{sin^2[π(2^tφ - k)]}{sin^2[π(φ - k/2^t)]} || Distribution of the result k
@ cleve1998
? The eigenphase of a unitary, bit by bit.
+ Precision grows exponentially with register size.
+ Key to chemistry and factoring.
- Deep circuits.
- Needs an input state close to the eigenstate and error correction.
#shor
Factoring is reduced to finding the period of modular powers. Phase estimation gives a multiple of 1/r, and continued fractions recover r.
= a^r ≡ 1\ mod\ N, \quad gcd(a^{r/2} ± 1, N) || Factors from an even period r
@ shor1997 vandersypen2001
? The factors of a number, through its order.
+ Exponential advantage over the best known classical methods.
- Needs of the order of a million physical qubits for real keys.
- Demonstrations use tiny numbers.
#vqe
A parameterized circuit prepares trial states and a classical optimizer lowers the measured energy. The variational principle guarantees an upper bound.
= E(θ) = \frac{⟨ψ(θ)|H|ψ(θ)⟩}{⟨ψ(θ)|ψ(θ)⟩} ≥ E_0 || Variational energy
= H = g_0 + g_1Z_1 + g_2Z_2 + g_3Z_1Z_2 + g_4X_1X_2 || Two-qubit Hamiltonian of H₂
@ peruzzo2014 omalley2016
? The ground-state energy of a small molecule.
+ Shallow circuits.
+ Tolerates some errors.
- Many measurements.
- The classical optimization can stall.
- No proven advantage.
#qaoa
Alternating evolution under the cost function and a transverse mixer raises the probability of good solutions. More layers improve the result.
= |γ,β⟩ = \prod_{l=1}^pe^{-iβ_lB}e^{-iγ_lC}|+⟩^{⊗n} || QAOA state
= C = \sum_{(i,j)}\frac{1 - Z_iZ_j}{2} || MaxCut cost operator
@ farhi2014
? A large cut of a graph.
+ Short circuits on present hardware.
+ Quality grows with depth.
- No clear advantage over good classical methods.
- Parameters are hard to optimize.
#hhl
Phase estimation finds eigenvalues, an ancilla rotation divides by them, and uncomputing leaves the solution as a quantum state. Success is less likely for small eigenvalues.
= |x⟩ ∝ \sum_j\frac{β_j}{λ_j}|u_j⟩ || Solution of A|x⟩ = |b⟩ in the eigenbasis of A
= p = \sum_j|\frac{Cβ_j}{λ_j}|^2 || Probability of the ancilla result 1
@ harrow2009
? Properties of the solution of a linear system.
+ Exponential speed-up in size under strict conditions.
- Input and output of data can remove the gain.
- Needs well-conditioned matrices.
#hamiltonian-simulation
Non-commuting parts of a Hamiltonian are applied one after another in short steps. The error falls as a power of the step size.
= e^{-i(A+B)t} = (e^{-iA t/n}e^{-iB t/n})^n + O(\frac{t^2}{n}) || First-order product formula
= S_2(δ) = e^{-iAδ/2}e^{-iBδ}e^{-iAδ/2} || Second-order step with error O(δ³)
@ lloyd1996 trotter1959
? Dynamics of an interacting system built from small steps.
+ Natural use of quantum computers.
+ Error can be controlled by the step size.
- Many gates.
- The step error must be balanced against gate noise.
#time-crystal
Interacting disordered spins respond at half the drive frequency even when the flip pulses are imperfect. The lifetime of this order grows with system size only if interactions stabilize it.
= U_F = e^{-i\sum(J_iZ_iZ_{i+1} + h_iZ_i)}e^{-i\frac{π}{2}(1 - ε)\sum X_i} || Floquet operator of one period
@ else2016 zhang2017 choi2017
? A response at twice the drive period.
+ Stable against imperfect pulses.
+ A new non-equilibrium phase.
- Finite coherence limits the lifetime.
- Must be told apart from slow thermalization.
#quantum-walk
A coin decides the direction of each step without being measured. Interference between paths makes the distribution spread in proportion to the number of steps.
= σ ≈ \sqrt{1 - \frac{1}{\sqrt{2}}}\,n = 0.54n || Spread of the symmetric Hadamard walk; a classical walk gives √n
@ aharonov1993 kempe2003
? The spreading of a walker on a line.
+ Spreads quadratically faster than a classical walk.
- Decoherence quickly makes it classical.
- Needs many steps to be useful.
#dqc1
One partly polarized qubit controls a unitary on a maximally mixed register. Its coherence gives the normalized trace, a task that seems hard classically although entanglement is small.
= ⟨X⟩ + i⟨Y⟩ ∝ α\frac{Tr U_n}{2^n} || Signal for ancilla polarization α
@ knill1998b
? The normalized trace of a unitary.
+ Works with highly mixed qubits, as in NMR.
- Not a universal quantum computer.
- Precision falls with low polarization.
#loschmidt
Evolution is reversed after a small perturbation. The overlap with the initial state measures sensitivity, and the commutator growth describes scrambling of information.
= M(t) = |⟨ψ|e^{iH t}Ve^{-iH t}|ψ⟩|^2 || Echo with perturbation V
= C(t) = \frac{1}{2}⟨[W(t), V]^†[W(t), V]⟩ = 1 - Re⟨W(t)VW(t)V⟩ || Squared commutator for unitary, Hermitian W and V
@ jalabert2001 garttner2017
? The return probability after time reversal, which shows the spread of perturbations.
+ Sensitive probe of chaos and scrambling.
- Perfect reversal is impossible.
- Errors and scrambling look alike.
#repetition-code
One logical bit is stored in three qubits and two parity checks locate a single flip. Hadamard gates turn the same code against phase errors.
= p_L = 3p^2 - 2p^3 || Logical error, lower than p for p < ½
@ cory1998 shor1995
? Logical error against physical error for a three-qubit code.
+ The simplest demonstration of error correction.
- Protects against one type of error only.
#stabilizer-codes
Codewords are joint +1 eigenstates of commuting Pauli products. Measuring these products identifies an error without revealing the encoded state.
= S_i|ψ_L⟩ = |ψ_L⟩ || Stabilizer condition
= p_L ∝ p^{⌊(d-1)/2⌋ + 1} || Leading logical error of a distance-d code; d = 3 corrects one error
@ laflamme1996 steane1996 shor1995 gottesman1997
? Logical error after correcting any single-qubit error.
+ Corrects arbitrary errors, although only parities are measured.
- Needs many extra qubits and very good gates to give a net gain.
#surface-code
Local checks on a square lattice detect error chains by their ends. Below threshold each increase of distance suppresses the logical error by a constant factor.
= p_L ≈ A(\frac{p}{p_{th}})^{(d+1)/2} || Scaling below threshold
@ fowler2012 kitaev2003 acharya2025
? Logical error against code size.
+ High threshold of about 1 % and only neighbour couplings.
- Hundreds to thousands of physical qubits for one logical qubit.
- Heavy decoding.
#dfs
Noise that acts equally on two spins gives no relative phase between |01⟩ and |10⟩. Quantum information stored in this pair is protected without correction.
= (Z_1 + Z_2)|01⟩ = (Z_1 + Z_2)|10⟩ = 0 || Condition for protection
= σ_{eff}^2 = 2σ^2(1 - c) || Remaining noise variance of the splitting for correlation c
@ lidar1998 kielpinski2001
? Coherence of a qubit encoded in two spins with common noise.
+ Passive protection without measurements or extra pulses.
- Works only for noise that is the same on both spins.
- Doubles the qubit number.
#zero-noise-extrapolation
The circuit is repeated with deliberately increased noise. Extrapolating the expectation value to zero noise removes bias but increases variance.
= E(0) ≈ \frac{λE(1) - E(λ)}{λ - 1} || Linear (Richardson) extrapolation from noise factors 1 and λ
@ temme2017 kandala2019
? An expectation value extrapolated to zero noise.
+ No additional qubits.
+ Works on present devices.
- Increases statistical error.
- The extrapolation model may be wrong.
- Does not scale to deep circuits.
`);
