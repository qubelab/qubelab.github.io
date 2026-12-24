/* Theory, equations and reference keys: calculus, series and complex numbers. */
QSeq.notes(String.raw`
#numerical-differentiation
The slope of a function is estimated from the difference of two values. A large step gives a wrong formula, a small step subtracts two almost equal numbers and loses their digits. Between them lies a best step, far larger than most people expect. Using points on both sides raises the order. If the function can be evaluated for complex numbers, a tiny imaginary step gives the derivative without any subtraction.
= f'(x) ≈ \frac{f(x+h)-f(x)}{h} || Forward difference, error proportional to h
= f'(x) ≈ \frac{f(x+h)-f(x-h)}{2h} || Central difference, error proportional to h²
= f'(x) ≈ \frac{\text{Im} f(x+ih)}{h} || Complex step
@ fornberg1988 squire1998 martins2003
? The error of four formulas against the step size.
+ Both sources of error appear as straight lines with clear slopes.
+ The best step can be read off for each formula.
- The complex step needs a program that accepts complex numbers.
- Noise in measured data makes the best step much larger than here.
#numerical-integration
An area is estimated from function values at a few points. The rule of trapezoids joins the points by lines, Simpson by parabolas. Gauss allowed the points themselves to move and reached exact results for polynomials up to degree 2n − 1 with only n values. For smooth functions the error then falls exponentially. Jumps, kinks and vertical slopes spoil every rule that does not know about them.
= T = h(\frac{f_0}{2}+f_1+…+f_{n-1}+\frac{f_n}{2}) || Trapezoids, error proportional to h²
= S = \frac{h}{3}(f_0+4f_1+2f_2+…+f_n) || Simpson, error proportional to h⁴
= \int_{-1}^{1}f(x)\,dx ≈ \sum_{k=1}^{n}w_kf(x_k) || Gauss: the points are the zeros of the Legendre polynomial
@ davis1984 trefethen2008 trefethen2014
? The relative error of three rules against the number of function values, for five functions.
+ The gain from choosing the points well is very large.
+ Difficult functions show where each rule fails.
- Only one dimension is treated.
- The adaptive methods of real libraries are not included.
#taylor-series
A smooth function is rebuilt near a point from its derivatives at that point. Inside a certain distance the series converges, outside it does not, however many terms are used. The distance is set by the nearest singular point in the complex plane. This explains why 1/(1 + x²), which looks harmless on the real line, has a series that fails beyond x = 1.
= f(x) = \sum_{n=0}^{∞}\frac{f^{(n)}(0)}{n!}x^n || Series around zero
= R = |z_0| || Radius: distance to the nearest singular point
= |f-P_n|\,~\,(\frac{|x|}{R})^{n+1} || Error after n powers inside the radius
@ arfken2013 bender1999
? The polynomial of chosen degree beside the function, and its error at one point.
+ Shows convergence, slow convergence and failure in one picture.
+ Connects a real series with complex numbers.
- Only series around zero are shown.
- Large terms with opposite signs can also lose digits, as for sin x at large x.
#asymptotic-series
Some useful series have a radius of convergence of zero: their terms finally grow without limit. Yet the first terms come closer and closer to the exact value. One should stop at the smallest term, and the remaining error is then exponentially small. Perturbation series in quantum mechanics and in quantum electrodynamics are thought to be of this kind.
= \int_0^{∞}\frac{e^{-t}}{1+xt}dt\,~\,\sum_{n=0}^{∞}(-1)^n n!\,x^n || Integral of Euler and its series
= n_{opt} ≈ \frac{1}{x} || Best number of terms
= \text{error} ≈ \sqrt{\frac{π}{2x}}\,e^{-1/x} || Smallest error that can be reached
@ dyson1952 bender1999 boyd1999
? The error of the sum against the number of terms, and its lowest point.
+ Explains why more terms can make a result worse.
+ The rule of thumb is compared with the real best value.
- One example only; other series have other best points.
- Methods that go beyond the smallest term, such as Borel sums, are not shown.
#complex-functions
A function of a complex number moves points of a plane to points of another plane. If it has a derivative, small shapes are only turned and enlarged, never sheared, so angles are kept. This makes such functions a tool for flow around wings and for electric fields in two dimensions. Colouring the plane by the angle of the value shows zeros and poles at a glance: all colours meet there.
= f'(z) = \lim_{h→0}\frac{f(z+h)-f(z)}{h} || Derivative, equal for all directions of h
= \frac{∂u}{∂x} = \frac{∂v}{∂y}, \quad \frac{∂u}{∂y} = -\frac{∂v}{∂x} || Conditions of Cauchy and Riemann
= \frac{1}{2πi}∮\frac{f'(z)}{f(z)}dz = Z-P || Zeros minus poles inside a closed path
@ needham1997 wegert2012
? The image of a square grid, the growth and turning at a point, and the number of turns around zero.
+ Makes complex functions visible in two ways.
+ Counts zeros and poles without solving an equation.
- Functions with several branches are not continued across their cuts.
- Lines close to a pole leave the picture.
#residue-theorem
The integral of a smooth complex function around a closed path is zero. If there are poles inside, only their residues count, and the shape of the path has no influence. This turns many difficult real integrals into simple counting. It also gives response functions in physics: closing the path above or below the real line decides between cause and effect. Computed with equal steps on a circle, the integral converges exponentially fast.
= ∮ f(z)\,dz = 2πi\sum_k \text{Res}(f,z_k) || Residue theorem
= \text{Res}(f,z_0) = \lim_{z→z_0}(z-z_0)f(z) || Residue at a simple pole
= \int_{-∞}^{∞}\frac{dx}{x^2+1} = π || A real integral obtained in this way
@ arfken2013 trefethen2014
? The integral around a circle of chosen size and place, step by step and from the poles inside.
+ Shows directly that only the poles inside matter.
+ The two results agree to rounding when the path stays away from the poles.
- Accuracy is lost when a pole lies very close to the path.
- Only circles are offered as paths.
#orthogonal-polynomials
Polynomials can be made perpendicular to each other when the scalar product is an integral with a weight. Each weight gives its own family: Legendre polynomials describe angles, Hermite polynomials the quantum oscillator, Laguerre polynomials the hydrogen atom, Chebyshev polynomials the best approximations. Any reasonable function can be built as a sum of them. Each coefficient is the shadow of the function on one member and does not change when more members are added.
= \int w(x)P_m(x)P_n(x)\,dx = h_nδ_{mn} || Perpendicular with a weight
= c_n = \frac{1}{h_n}\int w(x)f(x)P_n(x)\,dx || Shadow of a function
= (n+1)P_{n+1} = (2n+1)xP_n-nP_{n-1} || Recurrence of the Legendre polynomials
@ szego1975 arfken2013 dlmf
? The overlap of two members, and a function rebuilt from the first members of a family.
+ Four families of physics appear side by side.
+ Shows why smooth functions need few terms and steps many.
- A step always overshoots at its edge.
- Very high degrees need more careful formulas.
#laplace-transform
The Laplace transform weighs a function with a decaying exponential and sums it over all times. It turns differential equations into algebra. Coming back is the hard part. The transform is so smooth that small errors in it correspond to large changes of the function. The method of Gaver and Stehfest uses values on the real axis with huge weights of alternating sign, so the number of useful terms is limited by the digits of the computer.
= F(s) = \int_0^{∞}f(t)e^{-st}dt || Transform
= \text{L}[f'](s) = sF(s)-f(0) || A derivative becomes a product
= f(t) ≈ \frac{ln 2}{t}\sum_{k=1}^{N}V_kF(\frac{k ln 2}{t}) || Way back of Gaver and Stehfest
@ stehfest1970 abate2006 davies1979
? The error of the recovered function against the number of terms.
+ Shows an ill-posed problem in its simplest form.
+ Needs only real values of the transform.
- Oscillating functions are recovered badly.
- With noisy measured data the way back is far worse than here.
#saddle-point-method
An integral over a sharp peak depends only on the neighbourhood of its top, where the peak looks like a bell curve. Its height and its curvature give the area. For the factorial this yields the formula of Stirling, which carries much of statistical mechanics. The next term of the expansion improves the result by several orders of magnitude.
= \int e^{Nφ(x)}dx ≈ e^{Nφ(x_0)}\sqrt{\frac{2π}{N|φ''(x_0)|}} || Area of a sharp peak at x₀
= n! ≈ \sqrt{2πn}\,(\frac{n}{e})^n || Formula of Stirling
= n! ≈ \sqrt{2πn}\,(\frac{n}{e})^n(1+\frac{1}{12n}) || With the first correction
@ bender1999 daniels1954 dlmf
? The exact integral, the estimate from the top of the peak and their relative error.
+ Accurate even for small n and excellent for large ones.
+ Shows why the relative width of a peak shrinks with size.
- Fails when two peaks are close together or the peak lies at an edge.
- The series of corrections is asymptotic and cannot be continued without limit.
#vector-fields
The divergence of a field tells where its arrows begin, the curl where they circle. Both can be measured from outside: the flow through a closed border equals the sum of the divergence inside, and the circulation along the border equals the sum of the curl. The equations of Maxwell are written in this language. A field without curl in a region without holes comes from a potential.
= ∮ \vec{F}·\vec{n}\,ds = \int ∇·\vec{F}\,dA || Theorem of Gauss in the plane
= ∮ \vec{F}·d\vec{l} = \int(\frac{∂F_y}{∂x}-\frac{∂F_x}{∂y})dA || Theorem of Stokes in the plane
= \vec{F} = \frac{\vec{r}}{r^2} ⇒ ∮ \vec{F}·\vec{n}\,ds = 2π || Source inside the loop
@ schey2005 griffiths2017
? Flow and circulation for a circular loop, compared with divergence and curl summed inside.
+ Both sides of the theorems are computed independently.
+ Shows what a single point source does to the rule.
- Only plane fields and circular loops are shown.
- The arrows are drawn with limited length close to the source.
`);
