/* Theory, equations and reference keys: quantum effects and ab initio dynamics. */
QSeq.notes(String.raw`
#path-integral
Feynman's path integral maps a quantum particle onto a classical ring of P beads. Neighbouring beads are joined by springs that get stiffer with temperature and mass. For P → ∞ the ring gives the exact quantum statistics.
= Z = \lim_{P→∞} C_P\int e^{-β\sum_{k}[\frac{mω_P^2}{2P}(x_{k+1}-x_k)^2+\frac{U(x_k)}{P}]}dx_1…dx_P || Partition function for P → ∞
= ω_P = \frac{P}{βħ}, \quad β = \frac{1}{k_B T} || Spring frequency of the ring
= E = ⟨\frac{k_B T}{2}+\frac{1}{2P}\sum_{k} (x_k-\bar{x})U'(x_k)+\frac{1}{P}\sum_{k} U(x_k)⟩ || Centroid virial estimator of the energy
= E = \frac{ħω}{2}coth\frac{ħω}{2k_B T} || Exact result for a harmonic oscillator
@ feynmanhibbs chandler1981 herman1982 ceperley1995
? Energy and spread of a quantum particle from a ring of beads.
+ Exact quantum statistics when enough beads are used.
- Cost grows with beads, most at low temperature.
- No real-time dynamics.
#nuclear-quantum
A proton has a large zero-point energy and can tunnel. In a short hydrogen bond its distribution spreads over the barrier. A deuteron is heavier and more localized, which changes geometry and equilibrium constants.
= -\frac{ħ^2}{2m}ψ''+U(x)ψ = Eψ || Schrödinger equation solved on a grid
= ρ(x) = \frac{1}{Z}\sum_{n} e^{-E_n/k_B T}|ψ_n(x)|^2 || Thermal distribution
@ marx1999 ceriotti2016 chandler1981
? Position of a proton in a hydrogen bond, for H and D.
+ Explains isotope effects and shared protons.
- Needs an accurate potential.
- Costly in large systems.
#ring-polymer
The ring of beads is moved with classical equations. The correlation function of its centre approximates the Kubo-transformed quantum correlation. The result is exact at short times, for harmonic potentials and at high temperature.
= H_P = \sum_{k}[\frac{p_k^2}{2m}+\frac{mω_P^2}{2}(x_{k+1}-x_k)^2+U(x_k)] || Ring polymer Hamiltonian at temperature P·T
= K(t) = \frac{1}{βZ}\int_{0}^{β}Tr[e^{-(β-s)H}xe^{-sH}x(t)]ds || Kubo-transformed correlation
= K(t) ≈ ⟨\bar{x}(0)\bar{x}(t)⟩ || Ring polymer approximation with the bead average
@ craig2004 habershon2013
? Approximate quantum correlation functions in real time.
+ Simple extension of MD.
+ Exact for harmonic motion.
- No true interference.
- Spurious ring vibrations at high frequency.
#tunnelling
Quantum particles pass a barrier with some probability even below its top. Averaging over the thermal energies gives a factor for the rate. Below the crossover temperature tunnelling dominates and the Arrhenius plot bends.
= κ(T) = \frac{1}{k_B T}\int_{0}^{∞} P(E)e^{(V-E)/k_B T}dE || Tunnelling factor
= κ ≈ 1+\frac{1}{24}(\frac{ħω_b}{k_B T})^2 || Wigner correction for small tunnelling
= T_c = \frac{ħω_b}{2πk_B} || Crossover temperature
= P(E) = \frac{sinh^2a}{sinh^2a+cosh^2\sqrt{u^2-π^2/4}}, \quad a = u\sqrt{E/V}, \quad u = \frac{2πV}{ħω_b} || Symmetric Eckart barrier
@ eckart1930 wigner1938 bell1980
? Transmission and rate against temperature for H and D.
+ Shows when classical rate theory fails.
- One-dimensional barrier.
- Real paths are curved.
#car-parrinello
Electrons are much faster than nuclei and stay in their ground state. Born–Oppenheimer dynamics solves for this state in each step. Car–Parrinello dynamics gives the electronic variables a small mass, so that they follow on their own if their frequencies are far above those of the nuclei.
= M\ddot{R} = -∇min_ψ⟨ψ|H(R)|ψ⟩ || Born–Oppenheimer dynamics
= L = \frac{μ}{2}\sum_{i}⟨\dot{ψ}_i|\dot{ψ}_i⟩+\frac{M\dot{R}^2}{2}-E[ψ,R]+\text{constraints} || Car–Parrinello Lagrangian
= ω_e = \sqrt{\frac{2ΔE}{μ}} || Fictitious electronic frequency for energy gap ΔE
@ car1985 marx2009
? Electronic and nuclear motion with a fictitious mass.
+ Avoids solving the electronic problem at every step.
- Small time steps.
- Fictitious mass must keep the systems apart.
- Poor for metals.
#surface-hopping
Nuclei move on one electronic state at a time. The electronic amplitudes follow the Schrödinger equation along the path, and their change sets the probability of a hop. After a hop the velocity is adjusted to conserve the energy.
= \dot{c}_1 = -\frac{i}{ħ}E_1c_1-\dot{x}d_{12}c_2 || Amplitude of state 1; the same with indices exchanged for state 2 (d₂₁ = −d₁₂)
= g = max[0,-\frac{Δ|c_a|^2}{|c_a|^2}] || Probability to leave the active state a in one step (two states)
= d_{12} = \frac{⟨ψ_1|∂H/∂x|ψ_2⟩}{E_2-E_1} || Non-adiabatic coupling
@ tully1990 subotnik2016
? Electronic populations while passing a crossing.
+ Treats large molecules after light absorption.
- Decoherence is not described correctly.
- Needs many trajectories.
#empirical-valence-bond
Reactant and product are described by simple energy functions. A coupling mixes them, and the lower eigenvalue is the energy surface of the reaction. Enzymes lower the reorganization energy because their environment is already arranged for the transition state.
= E = \frac{E_1+E_2}{2}-\sqrt{(\frac{E_1-E_2}{2})^2+W^2} || Ground state of the two-state model
= ΔE^{‡} = \frac{(λ+ΔE)^2}{4λ} || Marcus barrier for small coupling
= k = \frac{k_B T}{h}e^{-ΔE^{‡}/k_B T} || Transition-state theory rate
@ warshel1980 marcus1956 warshel2006
? Energy profile of a reaction from two mixed force fields.
+ Very fast, so reactions in proteins can be sampled fully.
- Must be calibrated to a reference reaction.
#qm-mm
The energy is the sum of a quantum part, a classical part and their interaction. In electrostatic embedding the classical charges enter the Hamiltonian and polarize the electrons. In mechanical embedding they act only on the classical level.
= E = E_{QM}+E_{MM}+E_{QM/MM} || Partition of the energy
= H_{QM/MM} = -\sum_{i,M} \frac{eq_M}{4πε_0|r_i-R_M|}+\sum_{A,M} \frac{eZ_Aq_M}{4πε_0|R_A-R_M|} || Electrons i and nuclei A in the field of the charges q
@ warshel1976 field1990 senn2009
? Barrier of a reaction with its surroundings.
+ Quantum accuracy where bonds break, at moderate cost.
- The boundary needs care.
- Sampling is limited by the quantum part.
`);
