/* Theory, equations and reference keys: dynamics and open systems. */
QSeq.notes(String.raw`
#spin-precession
The magnetic moment of a spin feels a torque in a field and turns around it. The expectation values follow the classical equation exactly. The two energy levels differ by ħω, and the same frequency appears as the resonance frequency in NMR and EPR.
= ω_L = γB || Larmor frequency
= \frac{d⟨\vec S⟩}{dt} = γ⟨\vec S⟩×\vec B || Equation of motion
= ΔE = ħγB || Energy difference of the two levels
@ larmor rabi
? The frequency at which the transverse spin components oscillate.
+ Frequencies can be measured with very high precision.
+ Gives magnetic moments and fields.
- Field inhomogeneity makes the spins lose their common phase.
- A single measurement gives only one component.
#rabi-oscillation
A field at the transition frequency turns the state between two levels. In the rotating frame the drive is a constant field and the motion is a simple rotation. A detuning tilts the axis: the state moves faster but does not reach the upper level.
= P(t) = \frac{Ω^2}{Ω^2+Δ^2}sin^2(\frac{\sqrt{Ω^2+Δ^2}}{2}t) || Excited population without decay
= t_π = \frac{π}{Ω} || Duration of a full flip
= \dot{\vec r} = \vec Ω×\vec r || Rotation of the Bloch vector
@ rabi blochinduction
? The population of the upper level after a drive of given length.
+ Calibrates every pulse in magnetic resonance and quantum computing.
+ The decay of the oscillation shows the quality of the drive.
- Drive noise also damps the oscillation.
- Neighbouring levels limit the usable strength.
#ramsey-interference
Two short pulses replace one long pulse. Between them the state collects a phase at the detuning, and the second pulse turns the phase into a population. The width of the fringes depends only on the pause. Slow noise reduces the contrast.
= P = \frac{1}{2}[1+C cos(2πΔT+φ)] || Excitation after both pulses
= C = exp[-\frac{1}{2}(2πσT)^2] || Contrast for random detunings with the width σ
= T_2^* = \frac{1}{\sqrt 2πσ} || Coherence time
@ ramsey
? The detuning between an oscillator and an atomic transition.
+ The basis of atomic clocks and many sensors.
+ The atom is not disturbed during the pause.
- Fringes repeat, so the central one must be identified.
- Slow drifts limit the longest useful pause.
#level-sweep
Two coupled levels approach each other, and the sweep takes the system through the avoided crossing. Landau, Zener, Stückelberg and Majorana found the exact jump probability in 1932. It depends only on the coupling squared divided by the sweep rate.
= P = exp(-\frac{2πW^2}{ħv}) || Probability to jump across the gap
= H = \frac{v t}{2}σ_z+Wσ_x || Hamiltonian with the sweep rate v
= t_c = \frac{2W}{v} || Time near the crossing for slow sweeps
@ zener shevchenko
? The probability that a system stays in its state or changes levels during a sweep.
+ Gives very small couplings from the sweep rate.
+ Slow sweeps transfer populations without exact pulses.
- The formula assumes a linear sweep from far away.
- Noise at the crossing changes the result.
#quantum-zeno
For short times the survival probability falls with the square of the time, not linearly. Many measurements divide the pulse into short parts, and each one resets the state. In the limit of very frequent measurements the state stays frozen.
= P(t) ≈ 1-(\frac{t}{τ_Z})^2 || Short-time behaviour
= P_n = cos^{2n}(\frac{θ}{2n}) || Never found in the other state after n measurements
= ρ_{00} = \frac{1}{2}[1+cos^n(\frac{θ}{n})] || Final population of the start state for a total angle θ
@ misra itano
? How often the system is still in its first state after a pulse with interruptions.
+ Shows that a measurement changes the dynamics.
+ Can protect states against slow errors.
- An exponential decay cannot be slowed down in this way at accessible times.
- Each measurement must be fast and complete.
#berry-phase
When the Hamiltonian changes slowly around a closed path, the state returns to itself with two phases. The dynamic phase depends on the energy and the time. The geometric phase depends only on the path: for a spin 1/2 it is half the solid angle enclosed by the field direction.
= γ = -m\,Ω || Geometric phase for the projection m and the solid angle Ω
= Ω = 2π(1-cos θ) || Solid angle of a cone
= γ = i\int ⟨n|∇_R n⟩·d\vec R || General form, integral over the closed path
@ berry tomita
? The extra phase after a slow turn of the field.
+ Does not depend on the speed of the turn.
+ Explains effects in optics, chemistry and solids.
- Can only be seen by interference.
- The change must be slow, so decoherence has time to act.
#ehrenfest
The mean position and momentum obey Newton's law with the mean force. The mean force is equal to the force at the mean position only if the potential is at most quadratic or the packet is narrow. In other potentials the packet spreads, and the classical path is lost after some time.
= \frac{d⟨p⟩}{dt} = -⟨\frac{dV}{dx}⟩ || Ehrenfest's theorem
= ⟨V'(x)⟩ ≈ V'(⟨x⟩)+\frac{1}{2}V'''(⟨x⟩)Δx^2 || Correction from the width of the packet
= m\frac{d⟨x⟩}{dt} = ⟨p⟩ || Mean velocity
@ ehrenfest heller
? The difference between the mean quantum motion and the classical path.
+ Shows when classical dynamics is a good model.
+ Exact for the harmonic oscillator.
- The mean value hides the splitting of a packet.
- The theorem alone does not give the wavefunction.
#quantum-carpet
The energies of a box are proportional to n², so all phases become equal again after the revival time. At simple fractions of this time the packet is divided into several copies of itself. The pattern in space and time is called a quantum carpet and has an optical counterpart, the Talbot effect.
= T_{rev} = \frac{4mL^2}{πħ} || Revival time
= ψ(x,t) = \sum_n c_n φ_n(x)e^{-2πi n^2 t/T} || Packet with the revival time T
= ψ(x,\frac{T}{2}) = -ψ(L-x,0) || Mirror image at half the revival time
@ robinett aronstein
? The return of a packet after its complete break-up.
+ Shows that the evolution keeps all information.
+ Similar revivals are seen in molecules and Rydberg atoms.
- Needs exact n² energies.
- The smallest decoherence removes the fine pattern.
#bloch-oscillation
A constant force increases the wave number of the particle steadily. In a lattice the energy is periodic in the wave number, so the velocity changes its sign and the particle swings. A packet on one site spreads and contracts again with the same period.
= T_B = \frac{h}{F a} || Period for the energy drop F a per site
= E(k) = -2J cos k a || Energy band
= A = \frac{4J}{F a} || Full swing in lattice sites
= |ψ_m(t)|^2 = J_m^2(\frac{4J}{F a}sin\frac{πt}{T_B}) || Start on one site, with the Bessel function
@ bloch zenerfield bendahan leo
? The periodic motion of a particle in a tilted lattice.
+ The period depends only on the force, which allows precise force sensors.
+ Seen in superlattices and with cold atoms.
- Scattering in normal crystals is faster than the period.
- Strong forces cause jumps to the next band.
#jaynes-cummings
An atom in a cavity exchanges one quantum with the field. The rate depends on the square root of the photon number. A coherent field contains many photon numbers, so the oscillations lose their common phase and later return. The revival has no classical explanation.
= H = ħω a^†a+\frac{ħω_0}{2}σ_z+ħg(aσ_{+}+a^†σ_{-}) || Jaynes–Cummings Hamiltonian
= Ω_n = \sqrt{Δ^2+4g^2(n+1)} || Rabi frequency with n photons
= t_r = \frac{2π\sqrt{\bar n}}{g} || First revival
@ jaynes eberly brune
? The state of an atom after a time in a cavity.
+ Proves that light consists of whole quanta.
+ The same model describes superconducting qubits in resonators.
- Loss and dark counts are not included.
- The rotating-wave approximation needs g much smaller than ω.
#decoherence
An open system exchanges energy and information with its surroundings. The Lindblad equation describes this when the surroundings have a short memory. Relaxation changes the populations with T₁. Dephasing removes the phase between the states and leaves a mixture.
= \dot ρ = -\frac{i}{ħ}[H,ρ]+\sum_k (L_kρL_k^†-\frac{1}{2}\{L_k^†L_k,ρ\}) || Lindblad equation
= \frac{1}{T_2} = \frac{1}{2T_1}+\frac{1}{T_φ} || Coherence time
= S = -Tr(ρ log_2 ρ) || Entropy of the state
@ lindblad gorini zurek
? The loss of coherence and energy of a system in contact with its surroundings.
+ Explains why large objects show no superpositions.
+ Two times describe most simple systems.
- Fails when the surroundings remember the past.
- The rates must be measured or calculated separately.
#quantum-jumps
A single atom does not follow the smooth master equation. As long as no photon is seen, its state changes smoothly but not in the usual way, because even “no click” is information. A click resets it to the ground state. The mean of many such paths gives the master equation.
= H_{eff} = H-\frac{iħ}{2}\sum_k L_k^†L_k || Evolution between the jumps
= dP = Γ|c_e|^2 dt || Probability of a photon in the time dt
= ρ_{ee} = \frac{Ω^2}{Γ^2+2Ω^2} || Steady population on resonance
@ dalibard plenio nagourney
? The times at which a driven atom emits photons.
+ Needs only a state vector, which saves memory for large systems.
+ Describes what one detector really sees.
- Many runs are needed for smooth means.
- The path depends on the kind of detection.
`);
