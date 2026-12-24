/* Theory, equations and reference keys: ordinary differential equations. */
QSeq.notes(String.raw`
#runge-kutta
A differential equation gives the slope at every point. Euler followed the slope of the present point for a whole step, which leaves the true path quickly. Runge and Kutta looked at the slope several times within each step and combined the results so that the first terms of the Taylor series are matched. The classical method of order four needs four looks and makes halving the step sixteen times more accurate.
= y_{n+1} = y_n+hf(t_n,y_n) || Euler, order 1
= y_{n+1} = y_n+\frac{h}{6}(k_1+2k_2+2k_3+k_4) || Classical Runge–Kutta, order 4
= E(h) ≈ Ch^p || Error of a method of order p
@ runge1895 kutta1901 hairer1993
? The largest error of four methods against the step size, and the measured order.
+ The order of each method is the slope of a straight line.
+ The number of slope calculations is counted, not only the steps.
- The test problems have simple exact solutions.
- All methods here use equal steps.
#stability-regions
A method can be accurate for small steps and still explode for larger ones. The test equation y′ = λy shows why: each step multiplies the solution by a number that depends only on λh. If its size exceeds one, the result grows although the true solution decays. The set of safe values is an island for explicit methods and includes the whole left half of the plane for good implicit ones.
= y_{n+1} = R(z)y_n, \quad z = λh || One step for the test equation
= R = 1+z+\frac{z^2}{2}+\frac{z^3}{6}+\frac{z^4}{24} || Runge–Kutta 4
= R = \frac{1}{1-z}, \quad R = \frac{1+z/2}{1-z/2} || Implicit Euler, Crank–Nicolson
@ dahlquist1963 hairer1996 hairer1993
? The growth per step for each complex value of rate × step, and the largest stable step.
+ One picture explains why a simulation runs away.
+ Decay and oscillation are treated together.
- Holds strictly only for linear equations.
- A stable result can still be inaccurate.
#stiff-equation-solvers
An equation is stiff when a fast process has long died out but still dictates the step size. Curtiss and Hirschfelder described this in 1952 for chemical kinetics. Explicit methods must follow the fast rate for ever. Implicit methods solve an equation in each step and are stable for any step. Implicit Euler removes the fast part strongly. Crank–Nicolson is more accurate for the slow part, but lets fast parts flip sign without fading when the steps are large.
= y' = -λ(y- cos t)- sin t || Test equation with the slow solution cos t
= h < \frac{2}{λ} \, \text{(Euler)}, \quad h < \frac{2.785}{λ} \, \text{(Runge–Kutta 4)} || Limits of explicit methods
= y_{n+1} = y_n+hf(t_{n+1},y_{n+1}) || Implicit Euler
@ curtiss1952 hairer1996 dahlquist1963
? The solution and the error at late times for four methods and a chosen fast rate.
+ Shows why chemical networks need special solvers.
+ Stability and accuracy can be told apart.
- One linear equation stands for a whole network.
- The cost of solving the implicit equation is not counted.
#adaptive-step
A comet needs tiny steps near the Sun and can take huge ones far away. Embedded methods compute two results of different order from the same slopes. Their difference estimates the error, and the next step is chosen so that this error stays just below the allowed value. The method of Dormand and Prince is the standard choice in many programs.
= h_{new} = 0.9\,h(\frac{\text{tol}}{\text{err}})^{1/5} || Choice of the next step for orders 5 and 4
= \text{err} = ‖y^{(5)}-y^{(4)}‖ || Error estimate from two results
= \ddot{\vec{r}} = -\frac{\vec{r}}{r^3} || Motion around the Sun, period 2π for a half axis of 1
@ dormand1980 hairer1993 fehlberg1970
? The steps chosen along an orbit, the work, and the miss after full orbits.
+ The gain over equal steps is counted in force calculations.
+ Accuracy is set by one number instead of a step size.
- The estimate concerns a single step, not the final error.
- Energy drifts slowly; long orbits are better served by symplectic methods.
#phase-portrait
Two variables that drive each other define an arrow at each point of a plane. Following the arrows gives the whole future of any start without a formula. Near a resting point the arrows are described by a matrix of slopes, and its eigenvalues say whether motion spirals in, runs away or circles. The oscillator of van der Pol shows something new: a closed loop that attracts every other path.
= \dot{x} = f(x,y), \quad \dot{y} = g(x,y) || Two coupled equations
= J_{ij} = \frac{∂f_i}{∂x_j}, \quad \dot{\vec{u}} = J\vec{u} || Matrix of slopes near a resting point
= \ddot{x}-μ(1-x^2)\dot{x}+x = 0 || Oscillator of van der Pol
@ strogatz2015 vanderpol1926 poincare1881
? The flow in the plane, the paths from many starts and the type of each resting point.
+ The behaviour of all starts is seen at once.
+ Nonlinear systems are as easy to draw as linear ones.
- Works directly only for two variables.
- The linear picture holds only close to the resting point.
#bifurcations
When a setting is changed slowly, a system usually changes slowly too. At special values, resting points appear, vanish or exchange their stability, and the behaviour jumps. The recovery from small pushes becomes slower and slower on the way there. If the way back uses another jump, the system remembers its history. Lasers, magnets, neurons and climate models all show these few patterns.
= \dot{x} = μ-x^2 || Saddle-node: two points appear together
= \dot{x} = μx-x^3 || Pitchfork: one point becomes three
= τ = \frac{1}{|f'(x^*)|} || Time to recover from a small push
@ strogatz2015 scheffer2009
? The resting points against the setting, their stability and the path of a slow sweep.
+ Four basic types can be compared.
+ Memory and early warning signs are visible.
- One variable only, so oscillations cannot appear.
- Random noise, which triggers early jumps in nature, is left out.
#logistic-map
A population that grows in proportion to its size and to the space left follows a simple rule from year to year. As the growth factor rises, the steady value gives way to a cycle of two, then four, then eight values, and finally to chaos. Feigenbaum found that the distances between the doublings shrink by a factor that is the same for a whole class of systems. The Lyapunov exponent tells whether two close starts approach or separate.
= x_{n+1} = rx_n(1-x_n) || Logistic map
= λ = \lim_{N→∞}\frac{1}{N}\sum_{n=1}^{N} ln |r(1-2x_n)| || Lyapunov exponent
= δ = \lim_{n→∞}\frac{r_n-r_{n-1}}{r_{n+1}-r_n} = 4.6692 || Number of Feigenbaum
@ may1976 feigenbaum1978 strogatz2015
? The late values of the map against the growth factor, with the Lyapunov exponent.
+ The road to chaos appears in one picture that can be enlarged.
+ Order and chaos are separated by the sign of one number.
- Discrete steps have no direct counterpart in continuous motion of one variable.
- Very narrow windows of order are easily missed.
#lorenz-attractor
Lorenz reduced a model of warm air to three equations and found that they never repeat. Two starts that differ by one part in a million are completely different after a short time, although no chance is involved. The error grows exponentially, so a better start buys only a little more time. The paths still stay on the same thin, folded surface, and its averages can be predicted well.
= \dot{x} = σ(y-x), \quad \dot{y} = x(ρ-z)-y, \quad \dot{z} = xy-βz || Equations of Lorenz
= |δ(t)| ≈ |δ_0|e^{λt} || Growth of a small difference
= ρ_c = σ\frac{σ+β+3}{σ-β-1} || Heating at which the resting points lose stability
@ lorenz1963 sprott2003 strogatz2015
? The path in space, the distance of two close starts and the largest Lyapunov exponent.
+ The limit of forecasts can be measured.
+ Chaos, rest and return can be chosen with one setting.
- The model describes real air only very roughly.
- The exponent has a small statistical error because the time is finite.
#shooting-method
Some problems fix conditions at both ends instead of at the start. One guesses the missing starting value, follows the motion, looks where it ends and corrects the guess. This is a search for the zero of a function, each value of which costs one simulation. With air drag there is no simple formula for the angle, but the search works as before.
= \ddot{\vec{r}} = -k|\vec{v}|\vec{v}+\vec{g} || Flight with drag proportional to the square of the speed
= F(α) = X(α)-X_{target} = 0 || Condition for the angle
= α_{n+1} = α_n-F(α_n)\frac{α_n-α_{n-1}}{F(α_n)-F(α_{n-1})} || Next guess by the secant rule
@ keller1976 press2007
? The trial shots, the landing point against the angle and the number of shots needed.
+ Turns a new kind of problem into two known ones.
+ Steep and flat solutions can both be found.
- Fails when the result reacts too strongly to the first guess.
- No solution exists beyond the greatest range.
#greens-function
A linear system answers a sum of forces by the sum of the answers. Any force can be cut into short kicks, so it is enough to know the answer to one kick. Its sum over all earlier kicks, weighted with their strength, gives the motion for any force. In spectroscopy the free induction decay is such an answer, and its Fourier transform is the spectrum.
= \ddot{x}+2γ\dot{x}+ω_0^2x = f(t) || Damped oscillator with a force
= G(t) = \frac{e^{-γt}}{ω} sin ωt, \quad ω = \sqrt{ω_0^2-γ^2} || Answer to one kick at t = 0
= x(t) = \int_{0}^{t}G(t-t')f(t')\,dt' || Sum over all earlier kicks
@ green1828 arfken2013 ernst1987
? The answer to a kick, and the motion under four forces computed in two independent ways.
+ One function contains everything about a linear system.
+ The result is checked against a direct solution.
- Holds only for linear systems.
- Strong forces that change the spring are outside this picture.
`);
