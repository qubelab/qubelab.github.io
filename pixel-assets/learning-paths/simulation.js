/* Learning path; the format is described in core.js. Answers are checked by self-test.js against the experiments. */
QPath.add('simulation',`
T How Simulations Work
L Intermediate
I Every experiment on this site is a calculation. This path shows what happens inside: numbers with limited digits, steps in time, matrices, random points, and the honest error bar at the end.
B Basic calculus. Matrices are explained on the way.
G Judge whether a time step is small enough.
G Know why spin simulations use matrices and what the eigenvalues mean.
G Put a correct error bar on a simulated mean value.
@ math_computing#floating-point-errors | Numbers have a last digit
W A computer stores about 16 digits. Usually this is plenty, but one badly chosen formula can lose them all.
D Compute 1 − cos x for smaller and smaller x and watch how many correct digits are left. Compare with the better formula.
Q Which operation is the most dangerous for the accuracy of a result?
+ Subtracting two nearly equal numbers
- Multiplying two large numbers
- Dividing by two
- Adding two numbers of the same size and sign
X The leading digits cancel, and only the uncertain last digits remain.
N The size of x is 10⁻⁴. About how many correct digits are left by the direct formula? || x:Size of x (log₁₀) := -4 || Correct digits left || 8.2803 || 6
X About {a} of 16 digits are left. The formula 2 sin²(x/2) gives the same value without the loss.
K Avoid differences of nearly equal numbers. Rewriting a formula costs nothing and can save every digit.
@ math_differential#runge-kutta | Following a slope
W Physics gives us slopes: how fast something changes now. A simulation turns slopes into a path, one step at a time.
D Compare Euler and Runge–Kutta 4 with the same step. Then halve the step and see how the two errors react.
Q A method of order four is used. The step is halved. What happens to the error, as long as rounding does not matter?
+ It becomes about 16 times smaller.
- It becomes 2 times smaller.
- It becomes 4 times smaller.
- It stays the same, but the run takes longer.
X The error goes with the fourth power of the step, and 2⁴ = 16.
N Euler’s method is used with half the step, 0.125. How large is the largest error? || h:Step := 0.125 || Largest error || 0.02427 || 3
X It is {a}, about half of the error with a step of 0.25. This is what order one means.
K Higher order pays off quickly: a few more slope calculations per step, far fewer steps.
@ math_differential#stiff-equation-solvers | Fast and slow together
W Chemical and spin systems often mix nanoseconds with seconds. Simple methods must then crawl at the pace of the fastest process, even when it is long over.
D Run explicit Euler with the default step and see it run away. Then choose implicit Euler with the same step.
Q What is the advantage of an implicit method for a stiff equation?
+ It stays stable with steps much longer than the fastest time.
- It needs no calculation of slopes.
- It is exact for every step.
- It works without a starting value.
X An implicit method solves an equation at every step. This costs more per step but removes the limit set by the fast process.
N The fast rate is 1000. What is the largest stable step of explicit Euler? || l:Fast rate := 1000 || Largest stable step || 0.002 || 2
X It is {a}, which is 2 divided by the rate, even though the solution itself changes slowly.
K If a run explodes, the step is too large for the fastest process, or the method is wrong for the problem.
@ math_linear#eigenvalues-and-eigenvectors | Directions that stay
W Quantum mechanics and vibrations are written with matrices. Their eigenvectors are the states that keep their form, and the eigenvalues are energies or rates.
D Turn the test arrow until the matrix no longer turns it. You have found an eigenvector.
Q Which matrices always have real eigenvalues?
+ Symmetric and Hermitian matrices
- All matrices with positive elements
- All rotation matrices
- All triangular matrices with complex diagonal elements
X This is why energies in quantum mechanics come out as real numbers: the Hamiltonian is Hermitian.
N Both diagonal elements are 2, and both others are 3. What is the first eigenvalue? || a:Top left := 2; b:Top right := 3; c:Bottom left := 3; d:Bottom right := 2 || First eigenvalue || 5 || 1
X It is {a}. You can check it by hand: for this pattern the eigenvalues are 2 + 3 and 2 − 3.
K An eigenvector keeps its direction. In its own basis, a matrix is nothing but a list of numbers.
@ math_linear#matrix-exponential | One matrix for all times
W The solution of a linear equation is the exponential of its matrix. Spin simulations use it to jump over any stretch of time with a constant Hamiltonian.
D Look at the error of the plain series, then shorten the time and see it vanish.
Q Why does the plain series fail for a large matrix, although it always converges in theory?
+ Huge terms of opposite sign must cancel, and rounding errors remain.
- The series has only a few terms.
- The exponential of a matrix does not exist.
- The computer cannot multiply matrices.
X Terms near 10¹² cannot cancel down to a small result when only 16 digits are kept.
N The time is shortened to 0.2. How large is A·t now? || t:Time := 0.2 || Size of A·t || 8.7501 || 2
X It is {a}. Scaling and squaring uses the same idea: it takes a short time, where the series is harmless, and squares the result.
K For constant matrices, use the exponential, and use a proven method to compute it.
@ math_operators#liouville-space | Motion and decay in one matrix
W Spins turn, and they also relax. In Liouville space both fit into one matrix, which is how many magnetic resonance programs work.
D Look at the eigenvalues in the complex plane. Change the offset, then T₂, and see which way they move.
Q What do the real and imaginary parts of the eigenvalues mean here?
+ Real part: decay rate. Imaginary part: frequency.
- Real part: energy. Imaginary part: temperature.
- Real part: number of spins. Imaginary part: field.
- Both parts are rounding errors.
X One eigenvalue is always zero. It belongs to the steady state that no longer changes.
Q The matrix for one spin ½ is 4 × 4 in Liouville space. How large is it for three spins ½?
+ 64 × 64
- 12 × 12
- 8 × 8
- 256 × 256
X Each spin multiplies the side by four: 4³ = 64. This growth is the main cost of spin simulations.
K Liouville space treats motion and relaxation together, at the price of matrices that grow four times with each spin.
@ math_computing#monte-carlo-integration | Answers from chance
W Some problems have too many dimensions for a grid. Random points still work, and their error follows a simple law.
D Raise the number of dimensions from 2 to 10. Watch how little of the box the ball fills.
Q You want an error ten times smaller from a Monte Carlo calculation. How many more points do you need?
+ 100 times more
- 10 times more
- √10 times more
- 1000 times more
X The error falls with the square root of the number of points.
N How large is the volume of a ball of radius 1 in ten dimensions? || d:Dimensions := 10 || Exact volume of the ball || 2.5502 || 2
X It is {a}, while the box has a volume of 1024. Blind sampling now wastes almost every point.
K The Monte Carlo error does not depend on the number of dimensions, but the share of useful points can.
@ md_forcefields#lennard-jones | The simplest force field
W Molecular dynamics needs a rule for the forces. The Lennard-Jones potential is the most used one: atoms attract at a distance and repel when they touch.
D Compare neon, argon and xenon. Notice how size and strength grow together.
Q What is the force between two atoms exactly at the minimum of the potential?
+ Zero
- The largest attraction
- The largest repulsion
- Equal to ε
X The force is the slope of the energy, and the slope is zero at the minimum. The largest attraction is a little further out.
N At which distance does the potential of xenon have its minimum? || ty:Atom := Xenon || Minimum at (nm) || 0.44618 || 1
X It is at {a} nm, which is 2^(1/6) ≈ 1.12 times σ.
K Two numbers, σ and ε, describe a simple atom well enough for liquids and gases.
@ md_integrators#time-step | The fastest vibration rules
W In molecular dynamics the time step must resolve the fastest motion. This single number decides how long a protein can be simulated.
D Look at the O–H stretch and then at the heavy-atom angles. Compare the advised steps.
Q Why do many programs freeze the bonds to hydrogen?
+ Without the fastest vibration, the time step can be longer.
- Hydrogen atoms have no mass.
- Bonds to hydrogen never vibrate.
- The program would otherwise lose energy at each bond.
X Freezing them allows about 2 fs instead of 0.5 to 1 fs. Water then keeps a rigid shape.
N The fastest motion is a vibration of 1600 cm⁻¹. What is the advised step? || nu:Wavenumber (cm⁻¹) := 1600 || Advised step, period/10 (fs) || 2.0848 || 2
X It is {a} fs. A slower vibration has a longer period and allows a longer step.
K Use at least about ten steps for each period of the fastest motion.
@ md_ensembles#thermostats | Keeping the right temperature
W Experiments run at constant temperature, but Newton’s equations keep the energy constant. A thermostat closes this gap, and not all thermostats do it correctly.
D Compare the width of the temperature distribution for the six methods.
Q A thermostat keeps the temperature of a small system exactly constant at every step. What is wrong with this?
+ The temperature of a small system must fluctuate; the fluctuations are suppressed.
- The mean temperature must be wrong.
- The particles can no longer move.
- Nothing; this is the ideal case.
X In the canonical ensemble the kinetic energy fluctuates. Methods that suppress this give wrong heat capacities.
Q The system gets four times as many particles. What happens to the relative fluctuations of its temperature?
+ They become half as large.
- They become four times as large.
- They stay the same.
- They become 16 times smaller.
X Relative fluctuations fall with the square root of the number of particles.
K A thermostat must give the right mean and the right fluctuations.
@ md_analysis#statistical-error | An honest error bar
W A simulation gives thousands of frames, but neighbouring frames are nearly the same. The usual error formula then promises far too much.
D Compare the naive error with the error from long blocks. Then change the correlation time.
Q A trajectory has 20 000 frames that remember each other over 50 frames. What does the naive error formula do?
+ It gives an error that is much too small.
- It gives an error that is much too large.
- It gives the correct error.
- It gives a wrong mean value.
X The formula assumes independent frames. Here there are only about 200 independent samples.
N The correlation time is 200 frames. How many independent samples are left? || tau:Correlation time (frames) := 200 || Independent samples || 50 || 2
X Only {a} of 20 000 frames count. The error is twenty times larger than the naive formula says.
K Count independent samples, not frames. Average over blocks that are longer than the memory.
= FINAL
Q A simulation explodes after a few steps. What should you try first?
+ A smaller time step
- A larger system
- More digits in the output
- A different colour scale
X An unstable run usually means that the step is too long for the fastest process.
Q Two runs differ only in the time step, and their results differ clearly. What does this tell you?
+ At least one step was too long; the result is not yet converged.
- The physics depends on the step in reality.
- Both results are correct within rounding.
- The random seed was wrong.
X A result can be trusted only when a smaller step no longer changes it.
Q A spin system gets one more spin ½. How much does the memory for the full superoperator grow?
+ 16 times
- 2 times
- 4 times
- 8 times
X The side grows four times, so the number of elements grows 4² = 16 times.
Q You average a quantity over a long run. Which check tells you whether the error bar is honest?
+ The error no longer grows when the blocks are made longer.
- The mean value is a round number.
- The error is smaller than in an older paper.
- Every frame gives the same value.
X When the blocks are longer than the memory, they are independent, and the error reaches a plateau.
Q Which task is best suited to Monte Carlo sampling?
+ An integral over 50 dimensions
- A one-dimensional integral of a smooth function to 12 digits
- Solving two linear equations
- Finding the largest of ten numbers
X A grid with only two points per side would already need 2⁵⁰ points. In one dimension, ordinary rules are far better.
`);
