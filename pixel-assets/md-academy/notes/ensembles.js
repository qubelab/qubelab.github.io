/* Theory, equations and reference keys: ensembles, thermostats and barostats. */
QSeq.notes(String.raw`
#maxwell-boltzmann
At equilibrium velocities are independent of positions and each component is normally distributed. The temperature of a small sample fluctuates, because it is computed from a finite number of velocities.
= p(v_x) = \sqrt{\frac{m}{2πk_B T}}e^{-mv_x^2/2k_B T} || One velocity component
= f(v) = 4πv^2(\frac{m}{2πk_B T})^{3/2}e^{-mv^2/2k_B T} || Speed distribution
= T = \frac{2K}{N_fk_B}, \quad \frac{σ_T}{T} = \sqrt{\frac{2}{N_f}} || Kinetic temperature and its fluctuation
@ frenkelsmit allentildesley
#thermostats
In a canonical ensemble the kinetic energy follows a gamma distribution. Weak coupling drives the temperature to its target but suppresses the fluctuations. Adding the right random term, as in stochastic velocity rescaling, restores the correct distribution.
= \frac{dT}{dt} = \frac{T_0-T}{τ} || Weak coupling (Berendsen)
= dK = (K_0-K)\frac{dt}{τ}+2\sqrt{\frac{KK_0}{N_f}}\frac{dW}{\sqrt{τ}} || Stochastic velocity rescaling
= p(K) ∝ K^{N_f/2-1}e^{-K/k_B T} || Canonical distribution of the kinetic energy
@ berendsen1984 bussi2007 andersen1980
#nose-hoover
An extra variable acts as friction that can be positive or negative. If the motion is ergodic, positions and velocities follow the canonical distribution. A single harmonic oscillator is not ergodic; coupling the thermostat to further thermostats solves this.
= \dot{p} = F-ξp, \quad \dot{ξ} = \frac{1}{Q}(\sum_{i}\frac{p_i^2}{m_i}-N_fk_B T) || Nosé–Hoover equations
= H' = K+U+\frac{Qξ^2}{2}+N_fk_B Tη, \quad \dot{η} = ξ || Conserved quantity
@ nose1984 hoover1985 martyna1992
#langevin-dynamics
Friction removes energy and random kicks supply it. The fluctuation–dissipation theorem links their strengths. Motion is ballistic for times shorter than 1/γ and diffusive for longer times.
= m\dot{v} = F-mγv+\sqrt{2mγk_B T}ξ(t) || Langevin equation
= D = \frac{k_B T}{mγ} || Einstein relation
= ⟨Δx^2⟩ = \frac{2k_B T}{mγ^2}(γt-1+e^{-γt}) || Displacement of a free particle along one axis
@ langevin1908 uhlenbeck1930 schneider1978
#barostats
At constant pressure the volume becomes a variable. A Monte Carlo step scales the box and all positions and is accepted with the correct probability. The volume fluctuations are linked to the compressibility.
= acc = min[1,e^{-[ΔU+PΔV]/k_B T+(N+1)ln(V'/V)}] || Acceptance of a step in ln V
= κ_T = \frac{⟨V^2⟩-⟨V⟩^2}{⟨V⟩k_B T} || Compressibility from the fluctuations
= \frac{dP}{dt} = \frac{P_0-P}{τ_P} || Weak coupling: right mean, wrong fluctuations
@ mcdonald1972 berendsen1984 parrinello1981 bernetti2020
#fluctuations
In contact with a heat bath the energy fluctuates. The derivative of the mean energy with temperature equals the variance of the energy. This is a general link between fluctuation and response.
= C_V = \frac{⟨E^2⟩-⟨E⟩^2}{k_B T^2} || Heat capacity from energy fluctuations
= \frac{σ_E}{⟨E⟩} ∝ \frac{1}{\sqrt{N}} || Relative size for large systems
@ lebowitz1967 frenkelsmit
#metropolis
A random walk is built so that its long-time distribution is the Boltzmann distribution. It is enough that forward and backward moves balance for every pair of states. Moves that are too small explore slowly, moves that are too large are refused.
= acc(a→b) = min[1,e^{-(U_b-U_a)/k_B T}] || Metropolis rule
= p_aW_{ab} = p_bW_{ba} || Detailed balance
@ metropolis1953 hastings1970
#pressure
The virial theorem gives the pressure from the momenta and the pair forces. At low density the first correction to the ideal gas law is the second virial coefficient.
= P = ρk_B T+\frac{1}{3V}\sum_{i<j} r_{ij}·F_{ij} || Virial equation
= \frac{P}{ρk_B T} = 1+B_2ρ+… || Virial expansion
= P_{tail} = \frac{16}{3}πρ^2εσ^3[\frac{2}{3}(\frac{σ}{r_c})^9-(\frac{σ}{r_c})^3] || Correction for the cut-off
@ clausius1870 johnson1993 allentildesley
#widom
The excess chemical potential is the free energy of adding one particle. It equals the average Boltzmann factor of a test particle placed at random. In dense liquids nearly all insertions overlap and the average is ruled by rare events.
= μ_{ex} = -k_B T ln⟨e^{-ΔU/k_B T}⟩ || Widom insertion
= μ = k_B T ln(ρΛ^3)+μ_{ex} || Total chemical potential
= μ_{ex} ≈ 2B_2ρk_B T || Low-density limit
@ widom1963 frenkelsmit
#annealing
At high temperature all states can be reached. If the temperature falls slowly, the system stays near equilibrium and ends in the lowest state. If it falls too fast, it is trapped where it happens to be.
= p_i ∝ e^{-U_i/k_B T(t)} || Distribution during slow cooling
= T(t) = T_0(\frac{T_1}{T_0})^{t/t_{max}} || Exponential cooling used here
@ kirkpatrick1983 metropolis1953
`);
