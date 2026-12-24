/* Theory, equations and reference keys: approximation methods and scattering. */
QSeq.notes(String.raw`
#perturbation-theory
If the Hamiltonian is a solvable part plus a small term, the energies can be expanded in powers of its strength. The first order is the mean value of the extra term. The second order adds virtual jumps to other levels and always lowers the ground state. For x⁴ the series diverges, but its first terms are still useful.
= H = H_0+λW || Solvable part and small extra term
= E_n^{(1)} = ⟨n|W|n⟩ || First-order shift
= E_n^{(2)} = \sum_k \frac{|⟨k|W|n⟩|^2}{E_n-E_k} || Second-order shift, k ≠ n
@ rayleigh benderwu
? The shift of energy levels caused by a small extra term.
+ Gives formulas that show how each quantity matters.
+ The first order needs only the unperturbed state.
- Fails when the extra term is as large as the level spacing.
- Degenerate levels need a separate treatment.
#stark-effect
The states 2s and 2p of hydrogen have equal energy, and a field mixes them at once. The mixed states have a permanent dipole moment, so the shift is linear in the field. The ground state has no partner of equal energy and only shifts with the square of the field.
= E^{(1)} = \frac{3}{2}n(n_1-n_2)e a_0 F || Linear shift
= E^{(2)} = -\frac{n^4}{16}[17n^2-3(n_1-n_2)^2-9m^2+19]F^2 || Quadratic shift in atomic units
= F_c = \frac{F_{au}}{16n^4} || Field that ionizes the atom classically
@ schrodingerstark gallagher
? The shift and splitting of hydrogen lines in an electric field.
+ Rydberg atoms are very sensitive field sensors.
+ The broadening of hydrogen lines gives the density of plasmas.
- The levels ionize in strong fields.
- Other atoms show the linear effect only in high states.
#variational-method
The mean energy of any normalized function is at least the ground state energy. One chooses a function with free parameters and searches for the minimum. The energy error is of second order in the error of the function, so the energy is better than the wavefunction.
= E_{var} = \frac{⟨φ|H|φ⟩}{⟨φ|φ⟩} ≥ E_0 || Variational principle
= φ_b = (\frac{2b}{π})^{1/4}e^{-b x^2} || Trial function
= E(b) = \frac{b}{2}+\frac{3}{16b^2} || Mean energy for the potential x⁴
@ ritz hylleraas
? An upper limit of the ground state energy.
+ The basis of most methods in quantum chemistry.
+ Always gives an upper limit, so results can be ranked.
- Shows the quality of the energy, not of other properties.
- A poor choice of functions cannot be repaired by the parameters.
#wkb-method
If the potential changes little over one wavelength, the wave behaves locally like a plane wave with the classical momentum. A bound state must contain a whole number of half waves plus one half, which comes from the turning points.
= \int_a^b p(x)dx = πħ(n+\frac{1}{2}) || Quantization rule between the turning points a and b
= p(x) = \sqrt{2m(E-V(x))} || Classical momentum
= E_n ∝ (n+\frac{1}{2})^{2a/(a+2)} || Levels in the potential ❘x❘ᵃ
@ wentzel kramers
? Approximate energy levels from the classical motion.
+ Becomes better for higher levels.
+ Also gives tunnelling probabilities.
- Poor for the lowest levels, except in a parabola.
- Fails near the turning points without special formulas.
#avoided-crossing
Two states with a coupling W between them form a 2 × 2 matrix. Its eigenvalues never come closer than 2W. Far from the crossing the states are almost pure, and at the crossing they are equal mixtures. When the system passes the crossing slowly, it changes its character.
= E_{±} = \bar E±\sqrt{\frac{Δ^2}{4}+W^2} || Levels for the distance Δ of the uncoupled states
= tan 2θ = \frac{2W}{Δ} || Mixing angle
= δE ≈ \frac{W^2}{Δ} || Shift far from the crossing
@ neumannwigner
? The smallest distance of two coupled levels, which gives the coupling.
+ The gap gives the coupling directly.
+ The same matrix describes chemical bonds and qubits.
- Only two levels are included.
- Broad lines can hide a small gap.
#driven-transition
A periodic perturbation transfers energy in portions ħω. In first order the probability is the Fourier transform of the pulse at the transition frequency. It grows with t² on resonance and the line narrows as 1/t. When the probability is no longer small, the exact Rabi formula is needed.
= P(t) = \frac{V_0^2}{ħ^2}\frac{sin^2(δt/2)}{δ^2} || First-order probability for a detuning δ
= P(t) = \frac{Ω^2}{Ω^2+δ^2}sin^2(\frac{\sqrt{Ω^2+δ^2}t}{2}) || Rabi formula with Ω = V₀/ħ
= ΔE ≈ \frac{2πħ}{t} || Line width set by the interaction time
@ diracradiation rabi
? The probability that an oscillating field excites the system.
+ First order is enough for weak fields.
+ Shows why long pulses are selective.
- First order can give probabilities above one.
- The rotating-wave approximation fails for very strong fields.
#golden-rule
When a level is coupled to many states of nearly equal energy, the probability flows away and does not return. The rate depends on the square of the coupling and on the density of the final states. With discrete levels, the waves come back into phase after the time h/δ and the population returns.
= Γ = \frac{2π}{ħ}|V|^2ρ(E) || Fermi's golden rule
= ρ = \frac{1}{δ} || Density of levels with the distance δ
= t_{rev} = \frac{h}{δ} || Time of the return
@ diracradiation bixonjortner
? The decay rate of a level into a dense set of states.
+ One formula for emission, scattering and electron transfer.
+ The limits of the rule are easy to see here.
- Needs weak coupling and a dense set of final states.
- Very short and very long times do not follow the exponential.
#moving-wall
A sudden change leaves the wave as it is, and the old state must be expanded in the new levels. A slow change keeps the quantum number and only shifts the energy. The adiabatic theorem states that jumps vanish when the change is slow compared with the level distance.
= c_n = ⟨n_{new}|ψ_{old}⟩ || Amplitudes after a sudden change
= E_n(t) = \frac{n^2π^2ħ^2}{2mL(t)^2} || Levels of the growing box
= \dot c_n = -\frac{i}{ħ}E_n c_n-\sum_k ⟨n|\dot k⟩c_k || Equations for the moving levels
@ bornfock doescher
? The level populations after a change of the box.
+ Shows both limits and everything between them.
+ The adiabatic limit is the basis of many control methods.
- Real potentials do not have hard walls.
- A slow change leaves more time for decoherence.
#partial-waves
A plane wave is a sum of spherical waves with angular momentum l. A target of radius a affects only waves with l up to about k a. Each wave gets a phase shift δ. At low energy only l = 0 is left, and one number, the scattering length, describes everything.
= σ = \frac{4π}{k^2}\sum_l (2l+1)sin^2 δ_l || Total cross-section
= f(θ) = \frac{1}{k}\sum_l (2l+1)e^{iδ_l}sin δ_l P_l(cos θ) || Scattering amplitude
= a_s = -\lim_{k→0}\frac{tan δ_0}{k} || Scattering length
@ faxen ramsauer
? How strongly and in which directions a target scatters particles.
+ Few numbers describe slow collisions completely.
+ Shows resonances and the Ramsauer minimum.
- Many waves are needed at high energy.
- Only central forces are covered.
#born-scattering
For fast particles the wave inside the target is almost the incoming plane wave. The amplitude is then the Fourier transform of the potential at the momentum transfer q. For a screened charge this gives the Rutherford formula with a screening term. The exact result comes from a numerical solution for each angular momentum.
= f(q) = -\frac{m}{2πħ^2}\int V(\vec r)e^{-i\vec q·\vec r}d^3r || First Born approximation
= \frac{dσ}{dΩ} = (\frac{2mZ e^2}{4πε_0ħ^2})^2\frac{1}{(q^2+1/a^2)^2} || Screened charge
= q = 2k sin(\frac{θ}{2}) || Momentum transfer
@ borncollision rutherford
? The angular distribution of fast particles scattered by a charge.
+ Turns scattering data into the shape of the target.
+ The basis of X-ray, electron and neutron diffraction theory.
- Fails for slow particles and strong potentials.
- Gives no phase of the scattered wave in first order.
`);
