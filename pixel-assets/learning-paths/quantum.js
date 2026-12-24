/* Learning path; the format is described in core.js. Answers are checked by self-test.js against the experiments. */
QPath.add('quantum',`
T First Steps in Quantum Mechanics
L Beginner
I Eleven experiments lead from the light that frees electrons to pairs of particles that no local theory can explain.
B School physics. Formulas appear, but the pictures come first.
G Explain why energies of bound particles come in steps.
G Predict simple measurements on a spin.
G Tell a superposition from ordinary ignorance.
@ quantum_waves#photoelectric-effect | Light comes in portions
W Classical waves of any colour should free electrons if they are bright enough. They do not, and this was one of the first signs of quantum physics.
D Raise the intensity at a fixed wavelength, then change the wavelength. See which of the two changes the stopping voltage.
Q Red light frees no electrons from a metal. What happens if the red lamp is made ten times brighter?
+ Still no electrons are freed.
- Ten times more electrons are freed than before the change.
- Electrons are freed after a longer time.
- The electrons that leave are ten times faster.
X Each photon acts alone. More photons of too little energy do not help (apart from rare two-photon events at extreme intensity).
N Sodium is lit with 300 nm. What is the stopping voltage? || l:Wavelength (nm) := 300 || Stopping voltage (V) || 1.7728 || 2
X It is {a} V: the photon energy minus the work function.
K The colour sets the energy of each electron. The brightness sets their number.
@ quantum_waves#matter-waves | Particles are waves too
W If light has particles, perhaps particles have waves. Electrons on a crystal gave the proof.
D Find the diffraction peak of electrons at 54 eV. Then try heavier particles at the same energy.
Q Two particles have the same kinetic energy. Which has the longer wavelength?
+ The lighter one
- The heavier one
- Both have the same
- The one with the larger charge
X The wavelength is h divided by the momentum, and at equal energy the lighter particle has less momentum.
N A neutron has the energy of heat at room temperature, 0.025 eV. What is its wavelength? || p:Particle := Neutron; E:Kinetic energy (eV) := 0.025 || Wavelength (nm) || 0.18089 || 2
X It is {a} nm, about the distance between atoms. This is why slow neutrons can show crystal structures.
K Every particle has a wavelength h/p. It matters when it is comparable to the size of the obstacles.
@ quantum_waves#measurement-statistics | Chance with rules
W A single quantum measurement is random, but the odds follow exact rules. A spin is the simplest place to see them.
D Repeat a measurement 10, 1000 and 100 000 times. Then compare a second measurement on the same axis with one on another axis.
Q A spin was just measured as “up” along z. It is measured along z again at once. What is the result?
+ “Up” with certainty
- “Up” or “down” with equal chance
- “Down” with certainty
- It depends on the state before the first measurement
X The first measurement leaves the spin in the state it found. Measuring along x in between would make the result random again.
N The state has a polar angle of 120°. What is the predicted probability of “up”? || t:State polar angle θ (°) := 120 || Predicted probability of “up” || 0.25 || 2
X It is {a}, the square of cos(θ/2).
K Quantum mechanics predicts probabilities. A measurement changes the state.
@ quantum_wells#infinite-well | Why energies come in steps
W Lock a wave between two walls and only certain wavelengths fit, as on a guitar string. This is the origin of energy levels.
D Change the length of the box and watch the levels. Then mix two states and see the probability move.
Q The box is made twice as long. What happens to the energy of each level?
+ It falls to one quarter.
- It falls to one half.
- It doubles.
- It stays the same.
X The wavelength doubles, so the momentum halves, and the energy goes with the square of the momentum.
N The box is 2 nm long. What is the wavelength of the light between the first two levels? || L:Box length (nm) := 2 || Transition wavelength (nm) || 4396.3 || 2
X It is {a} nm, four times longer than for 1 nm. Larger quantum dots emit redder light for the same reason.
K Confinement creates levels. The smaller the box, the larger the steps.
@ quantum_wells#barrier-tunnelling | Through the wall
W A wave does not stop dead at a wall that is too high. It fades inside, and a little may come out on the other side.
D Make the barrier wider in small steps and read the transmission. Then try a heavier particle.
Q How does the tunnelling probability change with the width of a thick barrier?
+ It falls exponentially.
- It falls in a straight line.
- It does not depend on the width.
- It falls with the square of the width.
X Each extra piece of barrier takes away the same fraction. This makes tunnelling microscopes so sensitive to distance.
N The barrier is 0.6 nm wide instead of 0.5 nm. What is the logarithm of the transmission? || d:Barrier width (nm) := 0.6 || log₁₀ transmission || -4.9317 || 2
X It is {a}, almost one unit less: 0.1 nm more width lets nearly ten times fewer electrons through.
K Tunnelling falls exponentially with width and with the square root of mass and barrier height.
@ quantum_wells#harmonic-oscillator | A spring that never rests
W Chemical bonds vibrate like springs. In quantum mechanics their energies are equally spaced and never reach zero.
D Go from the ground state to high quantum numbers. Compare the probability with that of a classical pendulum.
Q Why does an oscillator keep half a quantum of energy even at absolute zero?
+ Position and momentum cannot both be sharp, so it cannot rest at the minimum.
- Absolute zero can never be reached, so some heat is always left.
- The spring heats itself by friction.
- The mass of the oscillator would become zero.
X A particle at rest at a fixed point would break the uncertainty relation.
N What is the energy of the lowest level of this carbon monoxide model? || n:Quantum number := 0 || Level energy (cm⁻¹) || 1071.5 || 1
X It is {a} cm⁻¹, half of the vibration quantum of 2143 cm⁻¹.
K Levels lie at ħω(n + ½). The zero-point energy cannot be removed.
@ quantum_atoms#hydrogen-spectrum | The colours of hydrogen
W The lines of hydrogen gave the first numbers that a theory of atoms had to explain.
D Look at the series that end on level 2, then on level 1 and 3. Compare hydrogen with deuterium.
Q Why does each series of lines end at a shortest wavelength?
+ The levels crowd together below the ionization energy, so the largest jump has a limit.
- The atom has only ten levels.
- The detector cannot see shorter wavelengths.
- The electron reaches the speed of light.
X The levels go as −1/n², so jumps from ever higher levels approach a fixed energy.
N What is the wavelength of the first line that ends on level 1? || n:Lower level := 1 || First line of the series (nm) || 121.57 || 1
X It is {a} nm, the Lyman α line in the ultraviolet.
K A spectral line is the difference of two levels.
@ quantum_atoms#stern-gerlach | A spin has only two answers
W Silver atoms in a magnetic field gradient make two spots instead of a smear. The spin shows only two values.
D Count the spots for different angular momenta. Then turn the second magnet from 0 to 180°.
Q A beam selected as “up” enters a second magnet turned by 90°. What happens?
+ It splits into two equal beams.
- It all goes up again.
- It all goes down.
- It is not deflected.
X “Up” along one axis is an equal superposition of both results along a perpendicular axis.
N The second magnet is turned by 120°. Which share goes to the upper spot? || t:Angle of the second magnet (°) := 120 || Second magnet: share in the upper spot (%) || 25 || 2
X It is {a} %, the square of cos 60°. It is the same rule as in step 3.
K A spin j shows 2j + 1 values along any axis.
@ quantum_dynamics#rabi-oscillation | Driving a two-level system
W A resonant field swings a system between two states. All pulses in magnetic resonance and quantum computing are built on this.
D Run it on resonance, then add detuning. Watch both the speed and the height of the oscillation.
Q The drive is detuned from resonance. How does the oscillation change?
+ It becomes faster but does not reach full excitation.
- It becomes slower but reaches full excitation.
- It stops at once.
- Only its colour changes.
X The effective frequency is √(Ω² + Δ²), and the highest excitation is Ω²/(Ω² + Δ²).
N The detuning equals the Rabi frequency, 5 MHz. What is the highest excitation? || d:Detuning (MHz) := 5 || Highest excitation without decay || 0.5 || 2
X It is {a}: half of the population at most.
K On resonance, a pulse of the right length moves everything (π) or makes an equal superposition (π/2).
@ quantum_dynamics#decoherence | How superpositions fade
W Superpositions are fragile. Contact with the surroundings turns them into ordinary mixtures.
D Compare the decay of the coherence with that of the population. Then make pure dephasing slower.
Q What does pure dephasing do?
+ It destroys the phase between the states but leaves the populations alone.
- It moves all population to the ground state.
- It increases the purity of the state.
- It changes the energy of the levels.
X Energy exchange is described by T₁. Pure dephasing needs no exchange of energy.
N Pure dephasing is almost removed, Tφ = 1 000 000 µs. What is T₂? || b:Pure dephasing time Tφ (µs) := 1000000 || Coherence time T₂ (µs) || 99.99 || 2
X It is {a} µs, twice T₁. No system of this kind can do better.
K T₂ is never longer than 2T₁.
@ quantum_many#bell-test | Stronger than any local theory
W Entangled particles show correlations that no theory with local, preset answers can give. A single number, S, decides.
D Look at S for the best angles. Then lower the visibility of the pairs until the violation is gone.
Q What does a value of S above 2 rule out?
+ All theories in which each particle carries its answers with it and nothing travels faster than light
- Quantum mechanics
- The existence of photons
- Every kind of randomness in nature
X Quantum mechanics predicts up to 2√2 ≈ 2.83. The violation cannot be used to send messages.
N The visibility of the pairs is 0.6. What is S in theory? || V:Visibility of the pairs := 0.6 || S in theory || 1.6971 || 2
X It is {a}, below 2. The pairs must have a visibility above 0.71 to break the limit at the best angles.
K Entanglement gives correlations that no local theory with preset answers can copy.
= FINAL
Q An electron is confined to a smaller region. What happens to its lowest kinetic energy?
+ It rises.
- It falls to zero.
- It stays the same.
- It becomes negative.
X A smaller region means shorter wavelengths and larger momentum. The box and the oscillator both show it.
Q What is the difference between a spin in an equal superposition of up and down and an equal mixture of up and down spins?
+ The superposition gives a certain result along one axis; the mixture is random along every axis.
- None; no measurement can tell them apart.
- The mixture has a higher energy in every field.
- The superposition gives three spots in a Stern–Gerlach magnet.
X An equal superposition with a fixed phase is simply “up” along some direction in the xy plane.
Q Why do we not see a tennis ball diffract at a door?
+ Its wavelength is far smaller than the door.
- It has no wavelength because it is not charged.
- Quantum mechanics forbids large objects.
- It moves too slowly to have a wavelength.
X The wavelength h/p of a ball is about 10⁻³⁴ m.
Q A pulse of exactly half the length of a π pulse acts on a system in its ground state. What is the result?
+ An equal superposition of both states
- The fully excited state
- The unchanged ground state
- A mixture without any phase
X This is a π/2 pulse, the opening of nearly every pulse experiment.
Q Which statement about a measurement is true?
+ It gives one of the eigenvalues, with odds set by the state before.
- It always gives the mean value.
- It never changes the state.
- Its result can be known in advance for every observable at once.
X The mean value appears only after many repetitions. It need not be a possible single result.
`);
