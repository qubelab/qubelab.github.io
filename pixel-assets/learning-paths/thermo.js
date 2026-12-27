/* Learning path; the format is described in core.js. Answers are checked by self-test.js against the experiments. */
QPath.add('thermo',`
T Heat, Chance and Reaction Rates
L Beginner to intermediate
I Why heat flows one way, how a temperature decides the population of a level, what happens at a phase transition, and how all of it turns into a rate constant. Eleven steps from counting states to an enzyme and a predator.
B School chemistry and the idea of a logarithm.
G Use the Boltzmann factor and a partition function with confidence.
G Say what is critical about a critical point.
G Read an Arrhenius plot, a Michaelis–Menten curve and a noisy trajectory.
@ stat_partition#counting-states | Why heat flows one way
W Two solids exchange energy at random. Nothing pushes the energy anywhere, yet it ends up shared in one particular way: the split that can be arranged in the most ways.
D Start with all the energy in one solid and watch where it goes. Change the sizes of the two solids and look at the most likely split.
Q Why does energy flow from the hot body to the cold one?
+ Because the shared state can be reached in overwhelmingly more ways than the separated one.
- Because heat is a fluid that seeks its own level.
- Because cold bodies attract energy.
- Because the energy of the hot body decays.
X Nothing forbids the reverse; it is simply fantastically unlikely, as the chance of the starting split shows.
N Give solid A 100 oscillators and solid B 40, with 100 packets in total. How many packets does A most likely hold? || n:Oscillators in solid A := 100 || Most likely packets in A || 72 || 3
X It is {a}: the packets divide in the ratio of the oscillators, which is what equal temperature means.
K Entropy is counting. The second law is the statement that large numbers win.
@ stat_partition#level-populations | The Boltzmann factor
W One sum over all levels, the partition function, gives the populations, the mean energy, the entropy and the heat capacity. Everything in thermal physics comes out of it.
D Change the spacing of the levels and the temperature. Find where the lowest level holds nine tenths of the molecules.
Q A level lies well above kT. What is its population?
+ Small, and falling exponentially as the gap grows.
- Half of the ground state population.
- Zero exactly.
- The same as the ground state.
X The ratio is exp(−ΔE/kT), the single most used formula in this academy.
N Keep the vibrational ladder and the spacing of 200 cm⁻¹, and lower the temperature to 100 K. What percentage sits in the lowest level? || T:Temperature (K) := 100 || Lowest level (%) || 94.373 || 3
X {a} per cent: at 100 K the spacing is nearly three times kT, so the ladder is almost empty above the bottom rung.
K Compare the gap with kT, which is 208 cm⁻¹ at room temperature. That one comparison predicts most spectra.
@ stat_partition#two-level-system | A spin in a field
W Two levels and nothing else: a spin in a magnetic field. Its heat capacity has a peak instead of a plateau, and the population difference is what magnetic resonance measures.
D Choose the proton at 9.4 T and read the population difference. Then try the electron at 0.34 T.
Q Why is the NMR signal of protons so weak?
+ The gap is minute against kT, so the two levels are populated almost equally.
- Protons have a small magnetic moment and no spin.
- The sample contains too few protons.
- The relaxation is too fast.
X At 9.4 T and room temperature the excess is a few parts in a hundred thousand.
N Choose the proton spin at 9.4 T and keep 300 K. What is the difference between the lower and upper level, in per cent? || s:System := Proton spin at 9.4 T || Difference, lower − upper (%) || 0.0032015 || 4
X {a} per cent, about three in a hundred thousand. Every trick of NMR exists to make that number useful.
K A two-level system has a heat capacity peak where the gap is about 2.4 kT. Below it the system is frozen, above it the levels are equal.
@ stat_phases#ising-square | What is critical about a critical point
W Spins on a square lattice, each wanting to agree with its neighbours. Below a certain temperature they order by themselves, and near it everything becomes slow and large.
D Cool the lattice through 2.269 and watch the magnetization appear. Then watch the susceptibility near the transition.
Q Why do simulations become so slow near the critical temperature?
+ The regions of agreement grow to the size of the lattice and take ever longer to change.
- The temperature cannot be set accurately.
- The energy becomes infinite.
- The algorithm fails at that point.
X Critical slowing down is why cluster algorithms were invented.
N Cool the lattice to T = 2.0 with the cluster method. What is the magnetization in the simulation? || T:Temperature (J / k_B) := 2.0; a:Method := Clusters (Wolff) || Magnetization, simulation (size) || 0.91125 || 4
X It is about {a}, a clear majority in one direction although no field is applied. This is spontaneous symmetry breaking.
K A phase transition is a collective effect. Nothing in a single spin knows about the critical temperature.
@ stat_random#random-walk | The square root law
W A walker takes random steps. One path is unpredictable, but the average squared distance grows in proportion to the number of steps, and nothing else.
D Change the number of steps and compare the typical distance with the length of the path. Then add a small drift.
Q A molecule needs one second to diffuse a tenth of a millimetre. How long does it need for a millimetre?
+ About a hundred seconds
- About ten seconds
- About a second
- About a thousand seconds
X Distance grows as the square root of the time, so ten times the distance needs a hundred times the time.
N Raise the number of steps to 1600. What is the typical distance, in nm? || n:Steps := 1600 || Typical distance (nm) || 39.992 || 4
X {a} nm, twice the value at 400 steps. Four times the steps, twice the distance.
K Diffusion is slow over distance and fast over short gaps. That is why cells are small.
@ stat_random#diffusion-profile | Fick on a film
W The same random walk, written as an equation for the concentration. It says how long a layer takes to spread and how much gas passes through a film.
D Choose the film with a fixed concentration on one side and watch the profile become a straight line.
Q A membrane is made twice as thick. How does the time to reach the steady state change?
+ It becomes four times longer.
- It doubles.
- It halves.
- It does not change.
X The time follows L²/D, the one formula worth remembering here.
N Set the thickness to 200 µm. How long does it take to cross it, in seconds? || L:Thickness (µm) := 200 || Time to cross the thickness, L²/D (s) || 80 || 3
X It is {a} s, four times the 20 s of a 100 µm film.
K Thickness squared over the diffusion coefficient. Everything else is detail.
@ stat_random#stochastic-kinetics | When molecules can be counted
W In a volume the size of a cell, a reaction is a series of random events. Gillespie's method plays them one at a time and is exact, where the rate equation is only an average.
D Lower the number of molecules at the start and watch the scatter grow against the smooth curve.
Q Why does the relative noise grow as the number of molecules falls?
+ The scatter grows as the square root of the number, so divided by the number it falls as one over the square root.
- Because the rate constants change.
- Because the simulation becomes inaccurate.
- Because the reaction slows down.
X A hundred molecules give ten per cent noise; ten thousand give one per cent.
N Start with 500 molecules of A instead of 50. What is the scatter divided by the mean, in per cent? || N:Molecules A at the start := 500 || Scatter / mean (%) || 89.259 || 4
X {a} per cent, against 272 per cent with fifty molecules: the mean at the end is now large enough for the average to mean something.
K The rate equation is the limit of many molecules. In a cell that limit often fails.
@ stat_rates#arrhenius-plot | A barrier from a slope
W Measure a rate at several temperatures, plot the logarithm against one over the temperature, and the slope gives the barrier. The intercept, far outside the data, is much less certain.
D Narrow the temperature range and watch the error of the prefactor grow while the error of the barrier stays small.
Q Why is the prefactor so much less certain than the activation energy?
+ It is an extrapolation to infinite temperature, far outside the measured range.
- It depends on the number of points only.
- It is not measured at all.
- Because the rates are measured badly.
X Lengthening the temperature range helps the intercept far more than adding points in the middle.
N Keep the N₂O₅ reaction and widen the temperature range to 100 K. What is the error of the activation energy, in kJ/mol? || w:Temperature range (K) := 100 || Its error (± kJ/mol) || 0.47922 || 4
X It falls to ±{a} kJ/mol from ±1.2 with a 40 K range. A wider range is worth more than better rates.
K The slope is a difference of energies, the intercept an extrapolation. They are not equally trustworthy.
@ stat_rates#transition-state | The rate from the top of the barrier
W Transition state theory computes a rate from the structure and the vibrations at the top of the barrier alone, with no fitted number. For light atoms, tunnelling must be added.
D Switch the tunnelling correction off and on at 300 K, then at 1000 K.
Q Why does tunnelling matter most at low temperature?
+ Thermal energy is then too small to cross the barrier, so the only way through is under it.
- The barrier is lower at low temperature.
- Vibrations are faster when it is cold.
- It does not; it matters most when it is hot.
X That is why the kinetic isotope effect of hydrogen can reach factors of a hundred in the cold.
N Lower the temperature to 300 K and keep the Eckart barrier. What is the tunnelling factor? || T:Temperature (K) := 300 || Tunnelling factor || 13.282 || 4
X It is {a}, far above the factor of 2.4 at 500 K: tunnelling carries most of the reaction in the cold.
K A rate constant can be computed from a potential surface. The hard part is the surface, not the statistics.
@ stat_networks#michaelis-menten | An enzyme at work
W An enzyme binds, acts and lets go. The speed rises with the substrate and then levels off when every enzyme is busy. Two numbers describe it, and both have a meaning.
D Raise the substrate until the rate stops growing. Then compare the Michaelis constant with the dissociation constant of the complex.
Q When is the Michaelis constant equal to the dissociation constant of the complex?
+ When the turnover is slow compared with the release of the substrate.
- Always.
- When the substrate is saturating.
- When the enzyme is dilute.
X Here the turnover is 10 per second against a release of 50 per second, so the two differ by a fifth.
N Raise the substrate to 100 µM. What is the rate, in µM/s? || S:Substrate (µM) := 100 || Rate at this substrate (µM/s) || 0.4717 || 4
X {a} µM/s, already 94 per cent of the largest possible rate of 0.5 µM/s.
K The Michaelis constant is the substrate at half the maximum rate. The efficiency of an enzyme is the turnover divided by it.
@ stat_networks#lotka-volterra | Oscillations without a clock
W Prey feed hunters, hunters eat prey, and the two numbers circle for ever. The same equations describe an autocatalytic reaction, and with few individuals chance can end the cycle.
D Change the starting numbers and watch the orbit grow while the period hardly moves. Then add a limit on the food.
Q Why does the period of small oscillations not depend on the starting numbers?
+ Near the balance point the equations are those of a harmonic oscillator, with a frequency set by the rate constants.
- Because the numbers are conserved.
- Because the simulation uses a fixed step.
- It does depend on them, strongly.
X Far from the balance point the orbit is no longer harmonic and the period does grow.
N Start with 300 prey instead of 150. What is the period, in years? || x:Prey at the start := 300 || Period (years) || 8.9612 || 4
X {a} years, against 8.35 for the smaller orbit: a larger excursion takes a little longer, but the small-swing formula is still close.
K A cycle needs no clock, only a feedback with a delay. Chemistry has the same oscillators as ecology.
= FINAL
Q What does the partition function do?
+ It sums the Boltzmann factors of all states, and every thermal quantity follows from it.
- It counts the molecules in a sample.
- It gives the number of states below kT.
- It is the ratio of two populations.
X Energy, entropy, heat capacity and equilibrium constants are all derivatives of its logarithm.
Q A reaction gets three times faster when the temperature rises by 10 K near room temperature. What is its activation energy, roughly?
+ About 80 kJ/mol
- About 8 kJ/mol
- About 800 kJ/mol
- It cannot be estimated from that
X This is the old rule of thumb that rates double or treble every ten degrees.
Q What does the critical temperature of the Ising model separate?
+ A state with spontaneous order from a disordered one.
- A solid from a liquid.
- A stable from an unstable algorithm.
- A classical from a quantum regime.
X Below it the lattice chooses a direction without being told.
Q A protein diffuses across a bacterium in 0.1 s. How long would it need across a cell a hundred times larger?
+ About 1000 s
- About 10 s
- About 100 s
- About 0.1 s
X The time grows with the square of the distance, so a hundred times the size is ten thousand times the time, about a quarter of an hour.
Q What does Gillespie's method give that a rate equation cannot?
+ The fluctuations of a small system, exactly.
- A faster calculation for large systems.
- The equilibrium constant.
- A smoother trajectory.
X With a few hundred molecules the fluctuations are the interesting part.
`);
