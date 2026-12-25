/* Terms of the Mathematical & Computational Methods Academy for the index of terms. */
QTerms.add('math',"Mathematical & Computational Methods","math_academy.html",String.raw`
Adaptive step size|math_differential.html#adaptive-step|A step length chosen from an estimate of the local error: short where the solution turns quickly, long where it is smooth.
Algorithmic scaling|math_computing.html#algorithm-scaling|How the cost of a method grows with the size of the problem, written as O(N), O(N log N) or O(N³).
Asymptotic series|math_calculus.html#asymptotic-series|A series that diverges yet gives an accurate answer if it is cut off at the smallest term.
Automatic differentiation|math_computing.html#automatic-differentiation|Exact derivatives of a program, obtained by applying the chain rule to each elementary operation rather than by finite differences.
Bifurcation|math_differential.html#bifurcations|A value of a parameter at which the number or stability of the solutions of a system changes.
Block diagonalization|math_symmetry.html#block-diagonalization|Splitting a matrix into independent blocks by sorting its basis by symmetry, so each block is solved on its own.
Butterfly effect|math_differential.html#lorenz-attractor|Exponential growth of a tiny difference in the starting state, which makes long predictions of a chaotic system useless.
Character table|math_symmetry.html#character-tables|A table of the traces of the matrices of each irreducible representation of a point group, one row per representation.
Commutator|math_operators.html#commutators-and-product-operators|[A, B] = AB − BA; it is zero when two operators can be measured at the same time and drives the motion when it is not.
Condition number|math_linear.html#condition-number|How much a matrix magnifies a relative error: a large value means the answer is sensitive to small changes in the data.
Conjugate gradient|math_linear.html#conjugate-gradient|An iterative solver for a symmetric positive-definite system that needs only matrix–vector products and no stored matrix.
Density matrix|math_operators.html#density-matrix-states|The operator ρ that holds both populations and coherences and describes pure and mixed states alike.
Eigenvalue|math_linear.html#eigenvalues-and-eigenvectors|The number λ by which a matrix stretches one of its special directions, A v = λ v.
Eigenvector|math_linear.html#eigenvalues-and-eigenvectors|A direction that a matrix leaves unchanged apart from a factor.
Finite element|math_fields.html#finite-elements|A method that splits a region into small cells and builds the solution from simple functions on each cell.
Floating-point error|math_computing.html#floating-point-errors|The rounding error of numbers stored with a limited number of binary digits, about 2.2 × 10⁻¹⁶ for one double.
Floquet theory|math_operators.html#floquet-theory|The treatment of a periodically driven system through the eigenvalues of its propagator over one period.
Fourier spectral method|math_fields.html#spectral-accuracy|Solving a differential equation in Fourier space, where derivatives become multiplications and smooth solutions converge faster than any power of the grid spacing.
Gaussian elimination|math_linear.html#gaussian-elimination|The systematic removal of unknowns that turns a linear system into a triangular one, usually with pivoting for stability.
Green's function|math_differential.html#greens-function|The response of a linear system to a single sharp kick; any other input is built from it by convolution.
Group|math_symmetry.html#group-table|A set with an associative operation, an identity and an inverse for every element; the symmetry operations of a molecule form one.
Importance sampling|math_computing.html#importance-sampling|Monte Carlo sampling from a distribution that follows the integrand, with the bias removed by a weight.
Interpolation|math_computing.html#interpolation|Building a curve that passes through given points, in order to read values between them.
Jacobi rotation|math_linear.html#jacobi-diagonalization|A sequence of plane rotations that drives the off-diagonal elements of a symmetric matrix to zero.
Kronecker product|math_operators.html#kronecker-product|The tensor product written as matrices: it builds the operators of two spins from those of one.
Korteweg–de Vries equation|math_fields.html#kdv-solitons|A nonlinear wave equation whose solitary waves keep their shape and survive collisions.
Laplace transform|math_calculus.html#laplace-transform|An integral transform that turns differential equations into algebra; the inverse brings the answer back to time.
Lindblad equation|math_operators.html#lindblad-equation|The most general master equation that keeps a density matrix positive and normalized while it relaxes.
Liouville space|math_operators.html#liouville-space|The space in which a density matrix is a vector and a superoperator is a matrix, so relaxation and evolution combine in one step.
Logistic map|math_differential.html#logistic-map|x → r x (1 − x), the simplest map that shows period doubling and chaos.
Matrix exponential|math_linear.html#matrix-exponential|exp(A), which solves a linear system of differential equations; computing it stably is harder than it looks.
Monte Carlo integration|math_computing.html#monte-carlo-integration|Estimating an integral from random points, with an error that falls as 1/√N whatever the number of dimensions.
Newton's method|math_computing.html#root-finding|Root finding by following the tangent; it doubles the number of correct digits each step once it is close.
Orthogonal polynomials|math_calculus.html#orthogonal-polynomials|Families such as Legendre, Hermite and Chebyshev that are perpendicular under a given weight and make stable expansions.
Phase portrait|math_differential.html#phase-portrait|A drawing of the trajectories of a system in its state space, showing fixed points, cycles and basins.
Power iteration|math_linear.html#power-iteration|Repeated multiplication by a matrix, which converges to the eigenvector of the largest eigenvalue.
Product operator|math_operators.html#commutators-and-product-operators|A basis such as I_x, 2I_xS_z in which pulses and couplings act as simple rotations.
Propagator|math_operators.html#propagator-methods|The operator that takes a state from one time to another, exp(−iHt/ħ) for a constant Hamiltonian.
Quasi-random sequence|math_computing.html#quasi-random-numbers|A low-discrepancy sequence such as Sobol or Halton that fills space more evenly than random points and converges faster.
Residue theorem|math_calculus.html#residue-theorem|An integral around a closed contour equals 2πi times the sum of the residues inside it.
Richardson extrapolation|math_computing.html#richardson-extrapolation|Combining results at two step sizes to cancel the leading error term and gain an order of accuracy.
Runge–Kutta method|math_differential.html#runge-kutta|A one-step integrator that evaluates the derivative several times inside a step; RK4 is the classic.
Saddle-point method|math_calculus.html#saddle-point-method|An approximation of an integral by the neighbourhood of the point where the exponent is stationary.
Singular value decomposition|math_linear.html#singular-value-decomposition|A = U Σ Vᵀ, which ranks the directions of a matrix by importance and gives the best low-rank approximation.
Soliton|math_fields.html#kdv-solitons|A solitary wave that keeps its shape because dispersion and nonlinearity balance.
Spinor|math_symmetry.html#double-turn-of-spinors|An object that needs a rotation of 720°, not 360°, to come back to itself; spin-½ states are spinors.
Stability region|math_differential.html#stability-regions|The set of step sizes for which a numerical method does not blow up on a test equation.
Stiff equation|math_differential.html#stiff-equation-solvers|An equation with very different time scales, which explicit methods can only follow with tiny steps.
Taylor series|math_calculus.html#taylor-series|An expansion of a function in powers around a point, with a remainder that says where it may be truncated.
Trace|math_operators.html#trace-sampling|The sum of the diagonal of a matrix; it can be estimated from random vectors when the matrix is too large to store.
Trotter error|math_operators.html#trotter-error|The error made by splitting exp(A + B) into alternating short steps of exp(A) and exp(B).
Wigner rotation matrix|math_symmetry.html#wigner-matrices|The matrix that rotates angular-momentum states of one rank; it also rotates spherical tensors.
`);
