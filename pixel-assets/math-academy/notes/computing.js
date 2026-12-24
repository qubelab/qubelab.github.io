/* Theory, equations and reference keys: numerical computing, Monte Carlo and optimization. */
QSeq.notes(String.raw`
#floating-point-errors
A computer stores numbers in binary form with a fixed number of digits, about 16 in double precision. Even 0.1 is not exact. One operation is almost perfect. Trouble comes when two nearly equal numbers are subtracted, because the leading digits cancel and only the rounded tail is left. Rewriting the formula usually helps. Long sums lose digits slowly; Kahan showed how to carry the lost part along.
= \text{fl}(a+b) = (a+b)(1+δ), \quad |δ| ≤ 1.1×10^{-16} || One operation in double precision
= 1- cos x = 2 sin^2\frac{x}{2} || Same value without cancellation
= x_1 = \frac{2c}{b+\sqrt{b^2-4ac}} || Small root of ax² − bx + c = 0 without cancellation
@ goldberg1991 kahan1965 higham2002
? The error of a direct and of a careful formula, and the error of long sums.
+ Shows that the formula matters more than the number of digits.
+ Single and double precision can be compared.
- The careful form must be found anew for each formula.
- Rounding in parallel programs also depends on the order of the work.
#interpolation
A polynomial of degree n − 1 passes through n points. For equal steps, more points can make the curve worse: it swings wildly near the ends, as Runge found in 1901. Points that crowd towards the ends remove the problem completely. Splines join short pieces of low degree with equal slopes and curvatures. They converge more slowly but never run wild.
= p(x) = \sum_kf_k\prod_{j≠k}\frac{x-x_j}{x_k-x_j} || Polynomial through all points (Lagrange)
= x_k = cos \frac{(2k-1)π}{2n} || Points of Chebyshev
= Λ\,~\,\frac{2^n}{e\,n ln n} \, \text{(equal)}, \quad \frac{2}{π} ln n \, \text{(Chebyshev)} || Growth of errors in the data
@ runge1901 berrut2004 deboor2001
? The largest error of four kinds of curve against the number of points.
+ The failure and its cure appear side by side.
+ Noise can be added to see how it is magnified.
- Measured data often cannot be taken at the best points.
- Noisy data should be fitted, not interpolated.
#root-finding
To find where a function is zero, bisection halves an interval that contains a change of sign. It never fails and gains one binary digit per step. Newton follows the tangent and doubles the number of correct digits, but only near the root. The secant rule needs no derivative and is almost as fast. Good library routines combine a safe bracket with fast steps.
= x_{n+1} = x_n-\frac{f(x_n)}{f'(x_n)} || Newton
= e_{n+1} ≈ \frac{f''}{2f'}e_n^2 || The error is squared
= e_{n+1}\,~\,e_n^{1.618} || Secant rule
@ brent1973 press2007 ypma1995
? The error after each step for three methods and four equations.
+ Safe and fast methods can be compared directly.
+ Bad starting points show how Newton fails.
- One equation with one unknown only.
- Double roots slow Newton down and hide from bisection.
#newton-fractal
Newton's method has several roots to choose from. Close to a root the choice is clear, but between them neighbouring starts lead to different roots, on every scale. In 1879 Cayley solved the case of two roots and found that of three difficult. For three or more roots each point of the border touches all regions at once. Such fractal borders also appear in weather, chemistry and the search for molecular structures.
= z_{k+1} = z_k-a\frac{z_k^n-1}{nz_k^{n-1}} || Step with relaxation a
= z_j = e^{2π i j/n} || The n roots
= 0 < a < 2 || Range in which a root still attracts
@ cayley1879 peitgen1986 hubbard2001
? The root reached from each starting point, and the number of steps needed.
+ The border can be enlarged without end.
+ Shows why a good first guess matters.
- The picture has a limited number of points.
- Real problems have far more variables than two.
#monte-carlo-integration
Throw random points into a box and count how many fall inside a body. The share gives its volume. The error falls as one over the square root of the number of points, in any number of dimensions. A regular grid needs a number of points that grows exponentially with the dimension. For many variables, as in statistical mechanics, random sampling is therefore the only way.
= V ≈ V_{box}\frac{n_{hit}}{n} || Volume from hits
= \frac{ΔV}{V} = \sqrt{\frac{1-p}{pn}} || Relative error for a hit probability p
= V_d = \frac{π^{d/2}}{Γ(d/2+1)} || Exact volume of a ball of radius 1
@ metropolis1949 hammersley1964 caflisch1998
? The volume of a ball in up to twelve dimensions with its error.
+ The rule for the error does not depend on the dimension.
+ The error can be estimated from the same points.
- Ten times more accuracy costs a hundred times more points.
- Blind throwing wastes most points in high dimensions.
#importance-sampling
A rare event may need billions of random trials before it is seen once. It is better to sample where it happens and to correct each point with a weight, the ratio of the true to the sampled probability. The answer stays unbiased and the error can fall by a factor of thousands. Free energy calculations and rare event methods in molecular simulation rest on this idea. A badly chosen sampling is dangerous, because a few huge weights are easily missed.
= ⟨f⟩_p = ⟨f\frac{p}{q}⟩_q || Sample from q, correct with a weight
= w(x) = \frac{p(x)}{q(x)} || Weight of a point
= σ^2 = \frac{⟨f^2w^2⟩_q-⟨fw⟩_q^2}{n} || Error of the result
@ kahnmarshall1953 hammersley1964 torrie1977
? The probability of a rare event by blind and by shifted sampling.
+ Gains of many orders of magnitude are possible.
+ Shows also how the method can mislead.
- The best sampling must be known roughly in advance.
- In many dimensions good weights are hard to find.
#random-number-generators
A computer follows rules, so its random numbers only look random. Simple generators multiply, add and keep a remainder. Marsaglia showed in 1968 that their points always fall on planes. RANDU, used worldwide for years, puts all triples on just 15 planes. Good generators pass long lists of tests and have huge periods. A simulation should always be repeated with another generator if a result looks strange.
= x_{n+1} = (ax_n+c) \, \text{mod} \, m || Generator with a remainder
= 9x_n-6x_{n+1}+x_{n+2} = \text{whole number} || Hidden rule of RANDU (a = 65539, m = 2³¹)
= χ^2 = \sum_k\frac{(O_k-E_k)^2}{E_k} || Test of equal frequencies
@ marsaglia1968 park1988 matsumoto1998 knuth1997
? Four generators under tests of frequency, correlation, period and hidden planes.
+ A generator that passes simple tests is caught by a better one.
+ The planes can be seen by eye.
- Passing a few tests proves nothing.
- The quality of the browser generator depends on the browser.
#quasi-random-numbers
Random points leave gaps and form clumps. For integration it is better to fill the gaps on purpose. Halton wrote the counting numbers in several bases and mirrored their digits behind the point. The error then falls almost as one over the number of points instead of one over its square root. The advantage is large for smooth functions of a few variables and shrinks with more dimensions or with jumps.
= n = \sum_kd_kb^k → φ_b(n) = \sum_kd_kb^{-k-1} || Digits in base b, mirrored
= |\text{error}| ≤ V(f)D_n || Bound of Koksma and Hlawka
= D_n\,~\,\frac{(ln n)^d}{n} || Unevenness of Halton points
@ halton1960 niederreiter1992 caflisch1998 sobol1967
? The error of an integral with random and with Halton points in up to twelve dimensions.
+ Much more accuracy for the same number of points.
+ Points can be added at any time.
- No simple error estimate, unless the points are shifted at random.
- High dimensions need better sequences than this one.
#optimizers
The lowest point of a landscape is found by going downhill. Gradient descent looks only at the present slope and zigzags through narrow valleys. Momentum remembers earlier steps. Adam adjusts the step of each variable and is common in machine learning. BFGS builds a picture of the curvature from the slopes it has seen, and finds molecular geometries in a few dozen steps. None of them leaves a wrong valley.
= \vec{x}_{k+1} = \vec{x}_k-α∇f(\vec{x}_k) || Gradient descent
= α < \frac{2}{λ_{max}} || Largest step before it runs away
= \vec{v} ← β\vec{v}-α∇f, \quad \vec{x} ← \vec{x}+\vec{v} || Momentum
@ rosenbrock1960 kingma2014 nocedal2006 polyak1964
? The way through three landscapes and the height left after each step for four methods.
+ All methods start at the same point and are compared directly.
+ Noise shows why different fields prefer different methods.
- Two variables only.
- One setting of the step does not suit all methods equally well.
#global-optimization
A landscape with many valleys traps every method that only goes downhill. Annealing accepts some uphill steps and slowly forbids them, like a metal that cools. Differential evolution keeps a population and takes its steps from the differences between members. Genetic methods combine good solutions. None of them can prove that the lowest valley has been found, so several runs are needed.
= f = r d+\sum_{i=1}^{d}(z_i^2-r cos 2πz_i), \quad z_i = x_i-0.7 || Landscape of Rastrigin, shifted
= p = min(1,e^{-Δf/T}) || Accepting a step at temperature T
= \vec{v} = \vec{a}+F(\vec{b}-\vec{c}) || Trial of differential evolution
@ kirkpatrick1983 storn1997 wales1997 wolpert1997
? The lowest value found against the number of function calls, and the rate of success.
+ Methods are compared at an equal number of calls.
+ Repeated runs give an honest rate of success.
- The settings of each method are fixed and could be tuned further.
- The landscape is regular, which helps some methods.
#algorithm-scaling
Two correct programs can differ in time by a factor of thousands. What counts for large problems is how the number of steps grows with the size. The fast Fourier transform needs n log n steps instead of n². It made two-dimensional spectra and digital signals possible. A faster computer helps a good algorithm far more than a bad one.
= X_k = \sum_{j=0}^{n-1}x_je^{-2π i j k/n} || Direct sum: n² steps
= T(n) = 2T(\frac{n}{2})+cn ⇒ T\,~\,n log_2n || Fast Fourier transform
= n' = n\,f^{1/p} || Size reached with a computer f times faster, steps growing with the power p of n
@ cooley1965 strassen1969 greengard1987 knuth1997
? Steps and time of slow and fast methods for four tasks, against the size.
+ Shows at once whether a calculation is possible at all.
+ The fast Fourier transform is checked against the direct sum.
- Moving data often takes longer than the arithmetic.
- Factors in front of the power are only rough.
#automatic-differentiation
A program is a long chain of simple steps, and the derivative of each step is known. The chain rule connects them. Forward mode carries the slope along with each number. Backward mode first runs the program, then walks back and collects the slopes for all inputs at once, for the cost of a few runs. Neural networks are trained in this way. Unlike differences, the result has no step size and no loss of digits.
= (a+a'ε)(b+b'ε) = ab+(a'b+ab')ε, \quad ε^2 = 0 || Numbers that carry their slope
= \frac{dy}{dx} = \frac{∂y}{∂u_n}\frac{∂u_n}{∂u_{n-1}}…\frac{∂u_1}{∂x} || Chain rule
= \bar{u}_{k} = \bar{u}_{k+1}\frac{∂u_{k+1}}{∂u_k} || Backward sweep
@ wengert1964 rumelhart1986 griewank2008 baydin2018
? The slope of a small program in both modes, compared with differences.
+ Exact up to rounding for any length of the program.
+ The cost for many inputs is counted.
- Backward mode must store all values on the way.
- Jumps and decisions in a program need care.
#richardson-extrapolation
If the error of a method shrinks in a known way with the step, two results are enough to remove its largest part. Richardson used this in 1911, and Romberg turned it into a table for integrals. The differences between results also reveal the order that is really achieved, which is a valuable test of any program. At a point where a derivative is infinite, the assumed order is wrong and the gain is lost.
= A(h) = A_0+c_1h^2+c_2h^4+… || How the error depends on the step
= A_0 ≈ \frac{4A(h/2)-A(h)}{3} || Result with the first term removed
= p = log_2\frac{A(h)-A(h/2)}{A(h/2)-A(h/4)} || Order observed
@ richardson1911 romberg1955 joyce1971 roache1994
? The error of direct and extrapolated results for four problems, with the observed order.
+ Large gain in accuracy for almost no extra work.
+ Tests at the same time whether the program behaves as expected.
- Needs a smooth and regular error.
- Noise in the results is magnified.
`);
