/* Learning path; the format is described in core.js. Answers are checked by self-test.js against the experiments. */
QPath.add('motion',`
T Running a Molecular Simulation Properly
L Intermediate to advanced
I Velocities, time steps, cut-offs, periodic boundaries, thermostats, structure, transport and free energy, with the error of each choice shown as a number. Thirteen steps for anyone who runs simulations or reads them.
B Newton's laws and the Boltzmann factor.
G Choose a time step, a cut-off and a neighbour list with reasons.
G Say what a thermostat does to the dynamics and when that matters.
G Get a free energy difference with an error bar you can defend.
@ md_ensembles#maxwell-boltzmann | Where the velocities come from
W A simulation starts by drawing velocities from a distribution. The three speeds that describe it differ, and the temperature of a finite sample has a spread of its own.
D Lower the number of molecules and watch the sampled temperature scatter further from the one asked for.
Q Why does the temperature of a small simulation fluctuate?
+ It is a mean over a finite number of molecules, and that mean has a spread of about T√(2/3N).
- Because the thermostat is imperfect.
- Because the time step is too large.
- It does not; temperature is fixed by the input.
X With a hundred atoms the spread is about eight per cent, which is why small systems need long averages.
N Lower the number of molecules to 200. What spread is expected on the temperature, in K? || N:Molecules drawn := 200 || Expected spread of this value (K) || 17.321 || 4
X {a} K, against 3.5 K with 5000 molecules: the spread grows as one over the square root of the number.
K Temperature is an average, and in a simulation it is an average over very few particles.
@ md_integrators#energy-conservation | Choosing a time step
W The velocity Verlet integrator conserves energy to a noise that grows as the square of the time step. Measuring that slope is the honest way to choose one.
D Double the time step and watch the noise in the total energy grow fourfold.
Q What does it mean when the energy noise falls as the square of the time step?
+ The integrator is second order, as velocity Verlet should be.
- The simulation is converged.
- The forces are exact.
- The thermostat is working.
X A slope other than two usually means a bug in the forces or a discontinuity from a cut-off.
N Double the time step to 0.008. What is the RMS noise of the total energy per particle? || dt:Time step (reduced) := 0.008 || RMS noise of total energy per particle || 0.0006672 || 4
X {a}, about four times the noise at half the step, exactly as a second-order method requires.
K Measure the order of your integrator once. It is the cheapest test of a simulation code there is.
@ md_integrators#reversibility | Running time backwards
W Verlet dynamics is reversible: reverse the velocities and the system retraces its path. Chaos and finite precision eventually destroy that, and the way they do is instructive.
D Switch to single precision and watch the return fail.
Q Why does a reversed trajectory not return exactly to its starting point?
+ The dynamics is chaotic, so rounding errors grow exponentially with time.
- Because the integrator is not reversible.
- Because energy is lost.
- Because the thermostat adds noise.
X The Lyapunov time of a dense fluid is short, which is why individual trajectories mean nothing and averages mean everything.
N Run for 10 before the reversal. How far from the start does the system return, in σ? || t:Time before reversal := 10 || RMS distance from the start after return (σ) || 0.15672 || 4
X {a} σ, against about 10⁻⁸ σ after half the time: the error grows exponentially, not linearly.
K A trajectory is not a prediction. Statistical averages are what a simulation produces.
@ md_integrators#constraints | Freezing the fastest motion
W Constraining bonds to hydrogen removes the fastest vibration and lets the time step grow. The price is a few iterations per step and a careful count of the degrees of freedom.
D Raise the time step to 5 fs and watch the number of SHAKE iterations and the energy drift grow.
Q Why does constraining X–H bonds allow a larger time step?
+ The highest frequency in the system is removed, and the step is limited by the highest frequency.
- Because the forces become smaller.
- Because the molecule becomes rigid.
- Because fewer atoms move.
X A 3000 cm⁻¹ stretch needs about 1 fs; without it, 2 to 4 fs is safe.
N Raise the time step to 5 fs. How many SHAKE iterations are needed on average? || dt:Time step (fs) := 5 || Mean SHAKE iterations || 4.9325 || 4
X {a} iterations, against 3.88 at 2 fs. The constraint solver costs more as the step grows, and still less than the step saves.
K Constraints buy a larger time step. Remember to take the frozen degrees of freedom out of the temperature.
@ md_forcefields#cutoffs | Where to stop the interaction
W Cutting an interaction off creates a jump in the force, which heats the system. Shifting, switching and a tail correction each fix a different part of the damage.
D Shorten the cut-off to 1.5 σ and watch the energy at the cut-off and the tail correction grow.
Q Why does a plain cut-off heat a simulation?
+ The force jumps at the cut-off, and the integrator cannot follow a jump.
- Because the energy at the cut-off is not zero.
- Because the neighbour list is too small.
- Because the tail correction is missing.
X Shifting the potential fixes the energy; switching the force fixes the dynamics; the tail correction fixes the pressure.
N Shorten the cut-off to 1.5 σ. What is the tail correction to the energy per particle? || rc:Cut-off (σ or nm) := 1.5 || Tail correction, energy per particle || -1.9277 || 4
X {a} per particle, against −0.43 at 2.5 σ: a short cut-off throws away a substantial part of the cohesive energy.
K A cut-off is three separate approximations. Correct all three or say which you have not.
@ md_forcefields#ewald | Summing charges that never stop
W A Coulomb sum does not converge by cutting it off. Ewald splits it into a short-range part and a smooth part summed in reciprocal space, and reproduces the Madelung constant to seven figures.
D Lower the splitting parameter and watch the real-space part grow while the total stays put.
Q Why can Coulomb interactions not simply be cut off?
+ The sum falls as 1/r while the number of neighbours grows as r², so it does not converge.
- Because charges are not point-like.
- Because the box is periodic.
- They can be, with a large enough cut-off.
X The error of a cut-off Coulomb sum does not fall with distance; it only changes sign.
N Switch the crystal to CsCl. What Madelung constant comes out? || ty:Crystal := CsCl || Madelung constant || 1.7627 || 5
X {a}, against 1.747565 for rock salt. A different lattice, a different number, both to seven figures.
K Charges are summed in reciprocal space. Every modern code does this, and it is worth knowing why.
@ md_forcefields#neighbour-lists | Not computing every pair
W Every pair is too many. A buffered neighbour list, rebuilt every few steps, turns an N² problem into a linear one, and the buffer width is a real optimization.
D Widen the buffer and watch the steps between rebuilds grow along with the cost of each list.
Q What sets the best width for a neighbour-list buffer?
+ The balance between the cost of a longer list and the cost of rebuilding it more often.
- The cut-off alone.
- The size of the box.
- The time step alone.
X Diffusion decides how fast particles cross the buffer, so the best width depends on temperature and mass.
N Widen the buffer to 0.3 nm. How many steps pass between list updates? || rb:Buffer (nm) := 0.3 || Steps between list updates || 113 || 4
X {a} steps, against 20 with a 0.1 nm buffer. Each list is larger, and it lasts six times as long.
K A neighbour list is the reason a simulation of a million atoms is possible at all.
@ md_ensembles#langevin-dynamics | Friction, noise and the same temperature
W Langevin dynamics adds friction and a matching random force. The balance between them fixes the temperature, and the friction decides whether the dynamics is still ballistic or already diffusive.
D Raise the friction a hundredfold and watch the velocity memory and the diffusion constant collapse.
Q What connects the friction and the random force in Langevin dynamics?
+ The fluctuation–dissipation relation, which makes the stationary distribution the Boltzmann one.
- Nothing; they are chosen independently.
- The time step.
- The mass of the particle.
X Break that relation and the simulation samples the wrong distribution, quietly.
N Raise the friction to 100 per ps. What is the diffusion constant, in 10⁻⁵ cm²/s? || g:Friction γ (1/ps) := 100 || Diffusion constant (10⁻⁵ cm²/s) || 0.24943 || 4
X {a}, a tenth of the value at 10 per ps: strong friction slows the dynamics even though the temperature is unchanged.
K A thermostat sets the distribution. It also changes the dynamics, so do not read kinetics off a heavily damped run.
@ md_liquids#radial-distribution | The structure of a liquid
W The radial distribution function is what a liquid has instead of a lattice. Its first peak gives the nearest-neighbour distance and its integral the coordination number.
D Raise the temperature to 2 and watch the peaks flatten.
Q What does the height of the first peak of g(r) say?
+ How strongly the neighbours are ordered; it flattens towards one as the liquid heats.
- The density of the liquid.
- The size of the particles.
- The pressure.
X At high temperature g(r) tends to one everywhere, which is the ideal-gas limit.
N Raise the temperature to 2. What is the height of the first peak? || T:Temperature := 2 || Height of the first peak || 2.2734 || 4
X {a}, against 2.79 at a temperature of 0.85. The liquid is still structured, but much less so.
K One function contains the structure of a liquid, and it is measurable by scattering.
@ md_liquids#diffusion | Two routes to one number
W The diffusion constant can be read from the slope of the mean squared displacement or from the integral of the velocity autocorrelation. They must agree, and in a finite box both are too small.
D Lower the density and watch the diffusion constant rise.
Q Why does a periodic box underestimate the diffusion constant?
+ The particle interacts hydrodynamically with its own images, which slows it down.
- Because the box is too small for the cut-off.
- Because the time step is too large.
- It overestimates it, not underestimates it.
X The correction goes as one over the box length, so it must be extrapolated, not ignored.
N Lower the density to 0.5. What is the diffusion constant from the displacement? || rho:Density := 0.5 || D from the displacement || 0.24268 || 4
X {a}, four times the value at a density of 0.8. A less crowded liquid moves much more freely.
K Two estimators and a box-size correction. Quote the extrapolated value, or say that you did not extrapolate.
@ md_freeenergy#umbrella-sampling | A free energy along a coordinate
W A barrier well above ten kT is hardly ever crossed in a plain simulation. Restraining the system in overlapping windows and stitching the histograms together gives the whole profile.
D Lower the number of windows until the overlap between neighbours vanishes.
Q Why must neighbouring umbrella windows overlap?
+ Without overlap there is no way to fix their relative free energies.
- To save sampling time.
- To keep the spring constant small.
- They need not overlap if the windows are long enough.
X WHAM solves for the offsets self-consistently, and with no overlap those offsets are undetermined.
N Lower the number of windows to 8. What is the smallest overlap between neighbours? || w:Windows := 8 || Smallest overlap of neighbours || 0.01705 || 4
X {a}, against 0.23 with sixteen windows. Below about 0.1 the stitched profile cannot be trusted.
K Check the overlap, not just the length of the run. It is the quantity that decides whether WHAM has an answer.
@ md_freeenergy#bar | Getting the most out of both directions
W One-sided free energy perturbation is biased, in opposite directions from either end. Bennett's acceptance ratio uses both sets of samples and is several times more accurate for the same cost.
D Raise the shift between the two states and watch the one-sided estimates fail while BAR holds.
Q Why is free energy perturbation in one direction biased?
+ It depends on rare configurations of one state that look typical in the other, and those are under-sampled.
- Because the samples are correlated.
- Because the force field is approximate.
- It is not biased, only noisy.
X Averaging the forward and backward estimates does not fix it; using both sets properly, as BAR does, is what fixes it.
N Raise the shift of the minimum to 5. What is the RMS error of the Bennett estimate, in units of k_BT? || d:Shift of the minimum := 5 || RMS error, Bennett acceptance ratio || 0.9291 || 4
X {a} k_BT, against 5.2 k_BT for the forward perturbation and 5.4 k_BT for the backward one. The harder the transformation, the larger the advantage.
K Two-sided estimators are nearly free and much better. There is no reason left to use one-sided perturbation.
@ md_quantum#nuclear-quantum | When the nuclei are not classical
W A proton in a hydrogen bond is not a classical particle. Path-integral simulation replaces it with a ring of beads and recovers the quantum density, the zero-point energy and the isotope effect.
D Switch to deuterium and watch the density at the centre of the barrier fall.
Q Why is a proton in a short hydrogen bond treated as a quantum particle?
+ Its de Broglie wavelength is comparable with the width of the barrier, so it delocalizes through it.
- Because the barrier is high.
- Because the bond is strong.
- Because the temperature is low.
X Deuterium, twice as heavy, has a wavelength smaller by √2 and tunnels far less, which is the origin of large isotope effects.
N Switch the isotope to deuterium. What is the tunnel splitting, in cm⁻¹? || iso:Isotope := Deuterium || Tunnel splitting (cm⁻¹) || 46.892 || 4
X {a} cm⁻¹, against 196 cm⁻¹ for hydrogen. Twice the mass, a far smaller splitting.
K Hydrogen is the atom most often wrongly treated as classical. Beads are the cheapest way to fix it.
= FINAL
Q A simulation shows a slow upward drift in total energy. What is the first thing to check?
+ The time step and the treatment of the cut-off.
- The thermostat coupling.
- The random seed.
- The box size.
X A force discontinuity at the cut-off and too large a step are the two usual causes.
Q Why must Coulomb interactions be treated by Ewald or a mesh method?
+ The 1/r sum does not converge when it is simply cut off.
- Because charges are large.
- Because the box is periodic.
- To save time.
X A short cut-off on charges produces artefacts that look like real structure.
Q A thermostat with strong coupling gives the right average temperature. What is wrong with reading a diffusion constant off that run?
+ The thermostat has changed the dynamics, so transport properties are not the real ones.
- Nothing; the temperature is correct.
- The pressure will be wrong instead.
- The structure will be wrong.
X Sample with a thermostat, then measure dynamics in a run without one, or with very weak coupling.
Q An umbrella sampling calculation gives a smooth profile but no overlap between two windows. What can be concluded?
+ Nothing about the free energy difference across that gap.
- That the barrier is higher than it looks.
- That the spring constants were too strong.
- That the profile is correct but noisy.
X A smooth-looking profile can hide an undetermined offset.
Q Why does a free energy calculated from a 10 ns run need a block-averaged error bar?
+ Successive frames are correlated, so the naive error is far too small.
- Because the force field is approximate.
- Because the time step is finite.
- Because the box is periodic.
X A correlation time of fifty frames means fifty times fewer independent samples than frames.
`);
