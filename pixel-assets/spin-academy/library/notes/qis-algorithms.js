/* Theory, equations and reference keys: algorithms, simulation and error correction. */
QSeq.notes(String.raw`
#pseudopure
A room-temperature ensemble is almost completely mixed. After pulses and gradients the small deviation is proportional to a pure state, and the identity part gives no signal.
= ρ = \frac{1 - ε}{2^n}1 + ε|00⟩⟨00| || Pseudo-pure state with polarization ε ~ 10⁻⁵
@ cory1997 gershenfeld1997
#temporal-averaging
Results from several runs with permuted populations are added. Unwanted populations then become equal and do not contribute.
= \bar{ρ} = \frac{1}{3}\sum_{k=0}^2P_kρP_k^† || Average over cyclic permutations of the three excited populations
@ knill1998
#deutsch-jozsa
The oracle writes the function value into phases. Interference puts all amplitude in |0…0⟩ for a constant function and none for a balanced one.
= A_{0…0} = \frac{1}{2^n}\sum_x(-1)^{f(x)} || Amplitude that is measured
@ deutsch1992 jones1998
#bernstein-vazirani
Phases (−1)^{s·x} form a Walsh function. The Hadamard transform converts it to the basis state |s⟩ with one query.
= H^{⊗n}\frac{1}{\sqrt{2^n}}\sum_x(-1)^{s·x}|x⟩ = |s⟩ || Readout of the hidden string
@ bernstein1997
#simon
The function has the same value for x and x⊕s. Each run gives a random y with y·s = 0, and linear algebra over bits returns s.
= P(y) = 2^{-(n-1)} \quad if\ y·s = 0, \quad else\ 0 || Distribution of results
@ simon1997
#grover
Each iteration rotates the state by a fixed angle toward the marked item. Too many iterations rotate past it.
= P_k = sin^2[(2k + 1)θ], \quad sinθ = \frac{1}{\sqrt{N}} || Success after k iterations
= k_{opt} ≈ \frac{π}{4}\sqrt{N} || Optimal number of queries
@ grover1997 chuang1998
#qft
The transform maps basis states to phase ramps. Because it factorizes into Hadamards and controlled phases, only about n²/2 gates are needed.
= |x⟩ → \frac{1}{\sqrt{N}}\sum_{k=0}^{N-1}e^{2πixk/N}|k⟩ || Quantum Fourier transform
= R_m = diag(1, e^{2πi/2^m}) || Controlled phase; small ones can be dropped
@ coppersmith2002 weinstein2001
#phase-estimation
Controlled powers of a unitary write its eigenphase in binary form. The inverse Fourier transform reads it with t-bit precision.
= P(k) = \frac{1}{2^{2t}}\frac{sin^2[π(2^tφ - k)]}{sin^2[π(φ - k/2^t)]} || Distribution of the result k
@ cleve1998
#shor
Factoring is reduced to finding the period of modular powers. Phase estimation gives a multiple of 1/r, and continued fractions recover r.
= a^r ≡ 1\ mod\ N, \quad gcd(a^{r/2} ± 1, N) || Factors from an even period r
@ shor1997 vandersypen2001
#vqe
A parameterized circuit prepares trial states and a classical optimizer lowers the measured energy. The variational principle guarantees an upper bound.
= E(θ) = \frac{⟨ψ(θ)|H|ψ(θ)⟩}{⟨ψ(θ)|ψ(θ)⟩} ≥ E_0 || Variational energy
= H = g_0 + g_1Z_1 + g_2Z_2 + g_3Z_1Z_2 + g_4X_1X_2 || Two-qubit Hamiltonian of H₂
@ peruzzo2014 omalley2016
#qaoa
Alternating evolution under the cost function and a transverse mixer raises the probability of good solutions. More layers improve the result.
= |γ,β⟩ = \prod_{l=1}^pe^{-iβ_lB}e^{-iγ_lC}|+⟩^{⊗n} || QAOA state
= C = \sum_{(i,j)}\frac{1 - Z_iZ_j}{2} || MaxCut cost operator
@ farhi2014
#hhl
Phase estimation finds eigenvalues, an ancilla rotation divides by them, and uncomputing leaves the solution as a quantum state. Success is less likely for small eigenvalues.
= |x⟩ ∝ \sum_j\frac{β_j}{λ_j}|u_j⟩ || Solution of A|x⟩ = |b⟩ in the eigenbasis of A
= p = \sum_j|\frac{Cβ_j}{λ_j}|^2 || Probability of the ancilla result 1
@ harrow2009
#hamiltonian-simulation
Non-commuting parts of a Hamiltonian are applied one after another in short steps. The error falls as a power of the step size.
= e^{-i(A+B)t} = (e^{-iAt/n}e^{-iBt/n})^n + O(\frac{t^2}{n}) || First-order product formula
= S_2(δ) = e^{-iAδ/2}e^{-iBδ}e^{-iAδ/2} || Second-order step with error O(δ³)
@ lloyd1996 trotter1959
#time-crystal
Interacting disordered spins respond at half the drive frequency even when the flip pulses are imperfect. The lifetime of this order grows with system size only if interactions stabilize it.
= U_F = e^{-i\sum(J_iZ_iZ_{i+1} + h_iZ_i)}e^{-i\frac{π}{2}(1 - ε)\sum X_i} || Floquet operator of one period
@ else2016 zhang2017 choi2017
#quantum-walk
A coin decides the direction of each step without being measured. Interference between paths makes the distribution spread in proportion to the number of steps.
= σ ≈ \sqrt{1 - \frac{1}{\sqrt{2}}}\,n = 0.54n || Spread of the symmetric Hadamard walk; a classical walk gives √n
@ aharonov1993 kempe2003
#dqc1
One partly polarized qubit controls a unitary on a maximally mixed register. Its coherence gives the normalized trace, a task that seems hard classically although entanglement is small.
= ⟨X⟩ + i⟨Y⟩ ∝ α\frac{Tr U_n}{2^n} || Signal for ancilla polarization α
@ knill1998b
#loschmidt
Evolution is reversed after a small perturbation. The overlap with the initial state measures sensitivity, and the commutator growth describes scrambling of information.
= M(t) = |⟨ψ|e^{iHt}Ve^{-iHt}|ψ⟩|^2 || Echo with perturbation V
= C(t) = \frac{1}{2}⟨[W(t), V]^†[W(t), V]⟩ = 1 - Re⟨W(t)VW(t)V⟩ || Squared commutator for unitary, Hermitian W and V
@ jalabert2001 garttner2017
#repetition-code
One logical bit is stored in three qubits and two parity checks locate a single flip. Hadamard gates turn the same code against phase errors.
= p_L = 3p^2 - 2p^3 || Logical error, lower than p for p < ½
@ cory1998 shor1995
#stabilizer-codes
Codewords are joint +1 eigenstates of commuting Pauli products. Measuring these products identifies an error without revealing the encoded state.
= S_i|ψ_L⟩ = |ψ_L⟩ || Stabilizer condition
= p_L ∝ p^{⌊(d-1)/2⌋ + 1} || Leading logical error of a distance-d code; d = 3 corrects one error
@ laflamme1996 steane1996 shor1995 gottesman1997
#surface-code
Local checks on a square lattice detect error chains by their ends. Below threshold each increase of distance suppresses the logical error by a constant factor.
= p_L ≈ A(\frac{p}{p_{th}})^{(d+1)/2} || Scaling below threshold
@ fowler2012 kitaev2003 acharya2025
#dfs
Noise that acts equally on two spins gives no relative phase between |01⟩ and |10⟩. Quantum information stored in this pair is protected without correction.
= (Z_1 + Z_2)|01⟩ = (Z_1 + Z_2)|10⟩ = 0 || Condition for protection
= σ_{eff}^2 = 2σ^2(1 - c) || Remaining noise variance of the splitting for correlation c
@ lidar1998 kielpinski2001
#zero-noise-extrapolation
The circuit is repeated with deliberately increased noise. Extrapolating the expectation value to zero noise removes bias but increases variance.
= E(0) ≈ \frac{λE(1) - E(λ)}{λ - 1} || Linear (Richardson) extrapolation from noise factors 1 and λ
@ temme2017 kandala2019
`);
