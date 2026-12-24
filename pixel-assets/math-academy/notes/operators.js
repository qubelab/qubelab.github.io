/* Theory, equations and reference keys: operators, Liouville space and spin dynamics. */
QSeq.notes(String.raw`
#kronecker-product
The states of two spins are all pairs of single states, so their number multiplies. An operator that acts only on the first spin is written as its matrix combined with a unit matrix for the second. The Kronecker product does this: every element of the first matrix is replaced by that element times the second matrix. Ten spins ½ already need 1024 states. The order of the spins is free, but must stay the same in the whole program.
= (A⊗B)_{ik,jl} = A_{ij}B_{kl} || Kronecker product
= S_{1x} = S_x⊗1, \quad S_{2x} = 1⊗S_x || Operators of two spins
= (A⊗B)(C⊗D) = AC⊗BD || Rule for products
@ vanloan2000 ernst1987 hogben2011
? The matrix of a product of two spin operators, with its trace and eigenvalues.
+ Shows the step with which every spin program begins.
+ Commutation of different spins is checked on the way.
- Only two spins are drawn.
- Real programs store only the few elements that are not zero.
#commutators-and-product-operators
The density matrix turns under a Hamiltonian, and the commutator gives the direction. If taking the commutator twice returns the starting operator, the motion is a simple rotation between two operators. For coupled spins ½ this gives a small set of rules with which pulse sequences can be worked out on paper. The transfer of polarisation in many two-dimensional experiments is explained in this way.
= \frac{dρ}{dt} = -i[H,ρ] || Equation of motion (ħ = 1)
= ρ(t) = ρ_0 cos ωt-i[\frac{H}{ω},ρ_0] sin ωt || If the double commutator returns ρ₀
= I_{1x} → I_{1x} cos πJt+2I_{1y}I_{2z} sin πJt || Evolution under a coupling
@ sorensen1983 ernst1987 levitt2008
? The parts of the state after a time under one term of the Hamiltonian.
+ All results come from matrices, so the rules are proved on the way.
+ Pairs that commute are easy to find.
- One term of the Hamiltonian acts at a time.
- Relaxation is not included.
#density-matrix-states
A state vector describes a system that is known as well as nature allows. If that knowledge is missing, a density matrix is needed. A pair of spins in a singlet is perfectly known as a whole, yet each spin alone is completely random. The entropy measures the missing knowledge, and the concurrence of Wootters measures how strongly the pair is entangled. Radical pairs begin their life in just such a state.
= ρ = \sum_kp_k|ψ_k⟩⟨ψ_k|, \quad \text{tr}ρ = 1 || Density matrix
= S = -\text{tr}(ρ log_2ρ) || Entropy in bits
= ρ_1 = \text{tr}_2ρ || State of one spin alone
@ wootters1998 werner1989 nielsen2010
? Purity, entropy and entanglement of a pair of spins and of one spin alone.
+ Pure, mixed and entangled states are separated by numbers.
+ The border of entanglement at one third is visible.
- The simple measure of entanglement holds only for two spins ½.
- States of real radical pairs also include their nuclei.
#liouville-space
The density matrix can be written as one long column. Every linear process, coherent or not, then becomes a single matrix acting on this column. Its eigenvalues contain frequencies as imaginary parts and decay rates as real parts, and the eigenvector with value zero is the steady state. The price is size: the matrix has as many rows as the density matrix has elements. For one spin the result is exactly the equations of Bloch.
= \frac{d\vec{ρ}}{dt} = L\vec{ρ}, \quad \vec{ρ}(t) = e^{L t}\vec{ρ}(0) || Motion in Liouville space
= L_H = -i(H⊗1-1⊗H^T) || Part from the Hamiltonian, rows stacked
= \frac{dM_z}{dt} = -\frac{M_z-M_0}{T_1}+v M_y || One of the equations of Bloch
@ bloch1946 fano1957 ernst1987
? The motion of the magnetisation, the eigenvalues and the superoperator of one spin.
+ Motion, relaxation and driving are treated in the same way.
+ The result agrees with the equations of Bloch to rounding.
- The matrix grows with the fourth power of the number of states.
- Relaxation times are given here, not derived.
#lindblad-equation
Loss and dephasing can be added to the equation of motion in many ways, but most of them can produce negative probabilities. Lindblad, and Gorini, Kossakowski and Sudarshan, found in 1976 the general form that never does. For one spin it leads to a famous limit: T2 cannot exceed twice T1. If a larger value is entered here and the upper level is empty at equilibrium, the smallest eigenvalue of the density matrix falls below zero.
= \frac{dρ}{dt} = -i[H,ρ]+\sum_k(L_kρL_k^†-\frac{1}{2}(L_k^†L_kρ+ρL_k^†L_k)) || Lindblad equation
= \frac{1}{T_2} = \frac{1}{2T_1}+\frac{1}{T_φ} || Emission and pure dephasing
= T_2 ≤ 2T_1 || Limit for physical motion
@ lindblad1976 gorini1976 breuer2002
? Populations, coherence and the smallest eigenvalue of the density matrix in time.
+ A wrong choice of rates reveals itself.
+ The operator form is checked against exact formulas.
- Assumes that the surroundings forget at once.
- Only one spin with three processes is shown.
#propagator-methods
For large systems the exponential of the Hamiltonian cannot be stored. One needs only its effect on one state, and this can be built from repeated products of the Hamiltonian with a vector. The Taylor series is the simplest and the worst choice. Chebyshev polynomials spread the error evenly over the range of energies. The Krylov method adapts to the state and usually needs the fewest products.
= e^{-i H t}ψ ≈ \sum_{k=0}^{K}a_k(t)\,T_k(H')ψ || Chebyshev polynomials of the scaled Hamiltonian
= a_k = (2-δ_{k0})(-i)^kJ_k(\frac{ΔE\,t}{2}) || Coefficients: Bessel functions
= e^{-i H t}ψ ≈ V_me^{-iT_mt}\vec{e}_1 || Krylov space built by the Lanczos recipe
@ talezer1984 parklight1986 leforestier1991 lanczos1950
? The error of four methods against the number of products for a chain of spins.
+ Methods are compared at equal work.
+ The number of products needed can be estimated before starting.
- Memory for the vectors of the Krylov method is not counted.
- Hamiltonians that change in time need extra care.
#radical-pair-from-scratch
A pair of electrons is born as a singlet. A nucleus on one side and the magnetic field turn the spins, and the pair flips between singlet and triplet. Each kind of pair disappears at its own rate. The singlet yield is what a magnetic field can change. It is computed here with the superoperator, with a sum over energy levels, and by small time steps. The three results must agree, and this is how a simulation should be tested.
= H = ω(S_{1z}+S_{2z})+a\,\vec{S}_1·\vec{I} || Hamiltonian, one nucleus on the first radical
= \frac{dρ}{dt} = -i[H,ρ]-\frac{k_S}{2}(P_Sρ+ρP_S)-\frac{k_T}{2}(P_Tρ+ρP_T) || Motion with reaction after Haberkorn
= Φ_S = k_S\int_0^{∞}\text{tr}(P_Sρ)\,dt || Singlet yield
@ haberkorn1976 steiner1989 timmel1998 hogben2011
? The singlet share in time and the yield against the magnetic field, by three routes.
+ A complete simulation that can be followed line by line.
+ The yield without field agrees with a formula.
- One nucleus with equal coupling in all directions.
- Spin relaxation, exchange and dipolar coupling are left out.
#random-field-relaxation
Molecules tumble, and each spin feels a small field that changes at random. A single spin wanders about, but the average over many decays smoothly. The theory of Bloch, Wangsness and Redfield gives the rates from the strength of the field and its correlation time. T1 needs fields that change at the precession frequency. T2 also feels slow changes. The theory holds if the field changes before it can turn the spin noticeably.
= \frac{1}{T_1} = 2b^2J(ω) || Decay along the main field
= \frac{1}{T_2} = b^2(J(0)+J(ω)) || Decay across the main field
= J(ω) = \frac{τ_c}{1+ω^2τ_c^2} || Strength of the noise at frequency ω
@ redfield1957 wangsness1953 bloembergen1948 uhlenbeck1930
? The average of simulated spins in a random field, beside the decay predicted by theory.
+ Theory and simulation are independent of each other.
+ Shows where the theory stops being valid.
- The result scatters because the number of spins is limited.
- The spin relaxes to zero, not to thermal equilibrium.
#trotter-error
Two parts of a Hamiltonian that do not commute cannot be applied one after the other without error. In thin slices the error becomes small. The simple order gives an error that falls as one over the number of slices. The symmetric form falls with the square, and a combination by Suzuki with the fourth power. Quantum computers simulate molecules in this way, and the number of slices sets the length of the program.
= e^{-i(A+B)t} = \lim_{n→∞}(e^{-i A t/n}e^{-i B t/n})^n || Formula of Trotter
= \text{error} ≤ \frac{t^2}{2n}‖[A,B]‖ || First order: the commutator decides
= S_4(τ) = S_2(pτ)^2S_2((1-4p)τ)S_2(pτ)^2, \quad p = \frac{1}{4-4^{1/3}} || Fourth order of Suzuki
@ trotter1959 suzuki1990 childs2021 lloyd1996
? The error of the whole motion against the number of slices for three orders.
+ The measured order confirms each formula.
+ Every slice stays a perfect rotation, so probability is kept.
- The estimate from the commutator is often far too high.
- Only small chains of spins can be compared with the exact result.
#floquet-theory
A Hamiltonian that repeats in time has no fixed energies, but after each full period the motion is described by one matrix, and its phases give quasi-energies. Shirley turned the problem into a static one: one copy of the system for each number of photons. Weak drives at resonance give the usual oscillation of Rabi. Strong drives shift the resonance, as Bloch and Siegert found, and can even stop the motion.
= H(t) = \frac{Δ}{2}σ_z+V cos(ωt)\,σ_x || Two levels with a swinging field
= ψ(t) = e^{-iεt}u(t), \quad u(t+T) = u(t) || Theorem of Floquet
= δω ≈ \frac{V^2}{4Δ} || Shift of the resonance of Bloch and Siegert
@ shirley1965 blochsiegert1940 rabi1937 grifoni1998
? The transfer between two levels, exact and in the rotating frame, and the quasi-energies.
+ Valid for drives of any strength.
+ Two different methods give the same quasi-energy.
- The matrix must be cut at a finite number of photons.
- Damping is not included.
#cost-of-spin-systems
Each spin ½ doubles the number of states. A density matrix holds the square of this number, a superoperator the fourth power. A laptop therefore handles about 29 spins as a state vector, 14 as a density matrix and 7 as a superoperator. Knowing this before starting saves much time. Symmetry, random sampling of the nuclei and dropping of unimportant correlations push the limits further.
= N = 2^{n}·3^{m} || States of n spins ½ and m spins 1
= M = 16N, \, 16N^2, \, 16N^4 \, \text{bytes} || State vector, density matrix, superoperator
= t ∝ N^3 || Time to diagonalise a Hamiltonian
@ feynman1982 hogben2011 kuprov2007
? Memory and rough computing time for a given number of spins and four methods.
+ Gives the limit of a computer before a program is written.
+ Large nuclei such as nitrogen can be added.
- Times are estimates within a factor of about ten.
- Clever methods for special systems are not counted.
#trace-sampling
Nuclear spins are completely disordered at room temperature, so a simulation must average over all their states. Instead, one can start from a few waves in which all states appear with random weights and phases. Cross terms cancel on average, and the larger the system, the better they cancel. Radical pairs with many nuclei can then be treated with state vectors instead of density matrices.
= \frac{1}{N}\text{tr}A ≈ \frac{1}{M}\sum_{m=1}^{M}⟨χ_m|A|χ_m⟩ || Trace from random states
= \text{error}\,~\,\frac{1}{\sqrt{NM}} || Large systems need fewer samples
= P_S(t) = \frac{1}{M}\sum_m⟨Ψ_m(t)|P_S|Ψ_m(t)⟩ || Singlet share of a radical pair
@ weisse2006 lewis2016 hutchinson1989 steiner1989
? The singlet share and yield from a few random states, beside the average over all states.
+ Saves most of the work for many nuclei.
+ The scatter between samples gives an error estimate.
- Different reaction rates of singlet and triplet need a slightly longer calculation.
- For few nuclei the full average is just as cheap.
`);
