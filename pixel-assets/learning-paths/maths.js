/* Learning path; the format is described in core.js. Answers are checked by self-test.js against the experiments. */
QPath.add('maths',`
T The Mathematics Behind a Simulation
L Beginner to intermediate
I Every simulation stands on the same handful of ideas: finite digits, derivatives from differences, steps through time, eigenvalues, random numbers and the cost of an algorithm. Eleven steps that explain why a computed answer is almost right, and how nearly right it is.
B School algebra and the idea of a derivative.
G Say where the error of a computed number comes from and how it scales.
G Choose a step size, a method and a grid with reasons.
G Read a condition number, an order of convergence and a cost in steps.
@ math_computing#floating-point-errors | Sixteen digits, and how to lose them
W A computer keeps about sixteen digits. Subtracting two numbers that are nearly equal throws most of them away, and nothing later in the program can bring them back.
D Choose 1 − cos x and make x smaller and smaller. Watch the digits that survive, then compare the careful formula.
Q Why does 1 − cos x lose accuracy for small x?
+ Both numbers are close to 1, so the leading digits cancel and only the rounding error is left.
- Because the cosine is computed badly for small arguments.
- Because the result is too small to be stored.
- Because the computer cannot store the number 1 exactly.
X The two numbers are known to sixteen digits each. Their difference is known to far fewer.
N Set the size of x to 10⁻⁷. How many correct digits are left in the direct formula? || x:Size of x (log₁₀) := -7 || Correct digits left || 3.0973 || 3
X Only about {a} digits survive. The careful formula 2 sin²(x/2) keeps them all.
K Cancellation is the commonest way to lose accuracy. Rewrite the formula instead of asking for more digits.
@ math_calculus#numerical-differentiation | A slope from two points
W Derivatives in a program come from differences. A smaller step gives a better slope, until rounding takes over, so every formula has a best step.
D Use the forward difference and make the step smaller and smaller. Find where the error stops falling and starts rising.
Q Why does the error rise again when the step becomes very small?
+ The difference of two nearly equal values loses digits, and dividing by a tiny step magnifies what is left.
- The derivative does not exist at that point.
- The function is evaluated outside its range.
- Smaller steps always help; the rise is an artefact of the plot.
X The same cancellation as in the first step, now divided by something small.
N Keep the forward difference and set the step to 10⁻³. What is the error? || h:Step (log₁₀) := -3 || Error || 0.00042 || 4
X The error is about {a}, and it falls in step with h because the forward difference is first order.
K Two errors fight: the formula falls with the step, rounding rises. The best step is where they meet.
@ math_calculus#numerical-integration | Areas from a few points
W Integration is the opposite: adding values is stable, and a clever choice of points pays off enormously for a smooth function.
D Integrate exp(x) with trapezoids, then with Simpson, then with Gauss, using the same number of values.
Q Why does Gauss–Legendre beat the trapezoid rule so heavily here?
+ It chooses both the positions and the weights of the points, which is exact for polynomials of high degree.
- It uses many more function values.
- It works only for the exponential function.
- It computes the integral analytically.
X With n well chosen points it is exact for every polynomial up to degree 2n − 1.
N Use Simpson's rule with 9 values. What is the relative error? || m:Rule := Simpson; n:Function values := 9 || Relative error || 1.4000e-6 || 4
X It is about {a}, far below the trapezoid rule with the same nine values.
K A smooth function rewards a good rule. A jump or a kink takes the reward away.
@ math_differential#runge-kutta | Stepping through time
W Follow the slope for a short step, look again, repeat. Looking several times within one step is what separates Euler from Runge–Kutta.
D Compare Euler and Runge–Kutta 4 at the same step. Then halve the step and watch what each error does.
Q Halving the step of a fourth-order method changes the error by roughly what factor?
+ Sixteen
- Two
- Four
- It does not change
X Fourth order means the error falls as the step to the fourth power, and 2⁴ = 16.
N Use Runge–Kutta 4 with a step of 0.25. What is the largest error? || m:Method := Runge–Kutta 4; h:Step := 0.25 || Largest error || 1.5000e-5 || 4
X It is about {a}, against 0.05 for Euler with the same step and a quarter of the work.
K The order of a method says how fast its error falls. A higher order costs more per step and usually wins anyway.
@ math_differential#stiff-equation-solvers | When a fast process holds everything up
W A process that is over in a microsecond can force a million tiny steps on a calculation meant to last an hour. That is stiffness, and it is solved by a different kind of method.
D Keep the fast rate and raise the step until explicit Euler runs away. Then switch to implicit Euler with the same step.
Q Why can the implicit method take such a large step?
+ Its factor per step stays below one for any step, so the fast part dies away instead of growing.
- It ignores the fast part of the equation.
- It is more accurate at every step.
- It uses a smaller step internally.
X Stability and accuracy are different questions. The implicit method is stable at any step, though not accurate at any step.
N Raise the fast rate to 400. What is the largest stable step for explicit Euler? || l:Fast rate := 400 || Largest stable step || 0.005 || 3
X It is {a}: twice the rate, half the step, however little the fast part still contributes.
K Stiffness is about the fastest rate in the problem, not about the answer you want.
@ math_fields#heat-equation-schemes | A field on a grid
W A partial differential equation becomes a grid of cells that pass heat to their neighbours. The step in time and the spacing in space are no longer independent.
D Raise the step ratio above one half with the explicit scheme and watch the zigzags grow. Then try Crank–Nicolson.
Q The grid is made twice as fine. What happens to the number of time steps the explicit scheme needs?
+ Four times as many
- Twice as many
- Half as many
- It does not change
X The stable step falls with the square of the spacing, so halving the spacing quarters the step.
N Use the explicit scheme with a step ratio of 0.6. What is the factor per step for the shortest zigzag? || m:Method := Explicit; r:Step ratio D·Δt/Δx² := 0.6 || Factor per step for the shortest zigzag || -1.4151 || 3
X It is {a}. Its size is above one, so that zigzag doubles every few steps and swamps the solution.
K On a grid, stability ties the time step to the spacing. Implicit schemes cut the tie.
@ math_linear#eigenvalues-and-eigenvectors | The directions that stay
W A matrix turns almost every arrow. The few that keep their direction are the eigenvectors, and their stretch is the eigenvalue. Most of physics is written in them.
D Change the four entries and watch the two special directions. Make the matrix symmetric and look at the angle between them.
Q Why are the eigenvectors of a symmetric matrix at right angles?
+ A symmetric matrix stretches along perpendicular axes; that is what symmetry means geometrically.
- Because its eigenvalues are always positive.
- Because its determinant is one.
- It is a coincidence of two by two matrices.
X The same fact underlies normal modes, principal axes and the spectral theorem.
N Set the four entries to 3, 1, 1, 2. What is the first eigenvalue? || a:Top left := 3; b:Top right := 1; c:Bottom left := 1; d:Bottom right := 2 || First eigenvalue || 3.618 || 3
X It is {a}, and the sum of the two eigenvalues is 5, the trace of the matrix.
K Eigenvalues are the stretches, eigenvectors the directions. Their sum is the trace and their product the determinant.
@ math_linear#condition-number | How much an error grows
W Two almost parallel lines cross at a point nobody can locate well. The condition number says by how much a small error in the data grows in the answer.
D Make the angle between the lines smaller and compare the error of the data with the error of the result.
Q A system has a condition number of 10⁶ and the data are known to ten digits. How many digits of the answer can be trusted?
+ About four
- About ten
- About sixteen
- None
X Every power of ten in the condition number costs one digit.
N Set the angle between the lines to 2 degrees. What is the condition number? || a:Angle between the lines (°) := 2 || Condition number || 57.29 || 3
X It is about {a}. A one per cent error in the data can become a much larger error in the crossing point.
K The condition number belongs to the problem, not to the method. No algorithm can repair it.
@ math_linear#matrix-exponential | The exponential of a matrix
W The series 1 + A + A²/2 + … solves every linear differential equation, and spin dynamics is written with it. Summed as it stands it can be wrong in every digit.
D Raise the fast rate so that the size of A·t grows, and compare the plain series with scaling and squaring.
Q Why does the plain series fail when the matrix is large?
+ The terms grow to enormous values before they cancel, and the cancellation destroys every digit.
- The series does not converge for large matrices.
- The matrix has no exponential.
- Too few terms are taken.
X The series converges for every matrix. The trouble is entirely one of rounding.
N Set the decay rate of the fast part to 50. What is the error of the plain series? || r:Decay rate of the fast part := 50 || Error of the plain series || 1.3000e+20 || 5
X The error is about {a}, while scaling and squaring stays near the rounding limit.
K A formula that is right on paper can be useless in sixteen digits. Use the algorithm, not the definition.
@ math_computing#monte-carlo-integration | Throwing darts in twelve dimensions
W Random points estimate a volume with an error that falls as one over the square root of their number, whatever the number of dimensions. In many dimensions nothing else works at all.
D Raise the number of dimensions with a grid in mind, and compare the points a regular grid would need.
Q Why does Monte Carlo win in high dimensions?
+ Its error depends only on the number of points, while a grid needs a fixed number of points along every axis.
- It is more accurate for every integral.
- It uses fewer operations per point.
- Random numbers are cheaper than grid points.
X A grid with 21 points per axis needs 21¹² points in twelve dimensions. The darts do not care.
N Set the number of dimensions to 8 and keep 10⁴ points. What is the expected relative error? || d:Dimensions := 8; n:Points (log₁₀) := 4 || Expected relative error (%) || 7.8787 || 4
X About {a} per cent, and four times as many points would halve it.
K The square root law is slow but it is independent of the dimension. That is why it is everywhere.
@ math_computing#algorithm-scaling | Why the algorithm matters most
W Two programs give the same spectrum. One takes a second and the other a year. A faster computer barely helps; a better algorithm changes everything.
D Raise the size of the problem and watch the two times separate. Then give the slow method a computer a hundred times faster.
Q A computer a hundred times faster is bought. How much larger a problem can an n² method handle in the same hour?
+ Ten times larger
- A hundred times larger
- Ten thousand times larger
- The same size
X Time grows with the square of the size, so the size grows with the square root of the speed.
N Set the size of the problem to 10⁷. What is the ratio of the two times? || n:Size of the problem (log₁₀) := 7 || Ratio || 688100 || 3
X The fast transform is about {a} times quicker, and the gap widens with every further decade.
K Hardware gives factors. Algorithms give powers. Choose the algorithm first.
= FINAL
Q Which error cannot be reduced by a better algorithm?
+ The growth of an error in the data, set by the condition number of the problem
- The error of a first-order difference formula
- The error of an unstable time step
- The error of a plain matrix exponential
X Conditioning belongs to the problem. Everything else on the list is a property of the method.
Q A method is second order. Its step is divided by ten. By what factor does its error fall?
+ A hundred
- Ten
- Twenty
- A thousand
X Second order means the error follows the square of the step.
Q What makes an equation stiff?
+ It contains a process far faster than the one being followed.
- It has no analytic solution.
- Its solution grows without limit.
- It contains many variables.
X The fast process limits the step of an explicit method long after it has died away.
Q Why is the relative error of a Monte Carlo estimate independent of the dimension?
+ It depends only on the spread of the values and the number of samples.
- Because random numbers are uniformly distributed.
- Because the volume of a ball shrinks in high dimensions.
- It is not; it grows with the dimension.
X That is the whole reason simulations of many particles use random sampling.
Q Two programs solve the same problem, one in n² steps and one in n log n steps. What does a faster computer change?
+ Very little; the gap between them widens as the problem grows.
- It removes the difference between the two.
- It helps the n² program more than the n log n program.
- It changes the order of both methods.
X Speed multiplies; the order of an algorithm is an exponent, and exponents win.
`);
