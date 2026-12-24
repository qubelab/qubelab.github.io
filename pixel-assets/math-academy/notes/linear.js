/* Theory, equations and reference keys: vectors, matrices and eigenvalues. */
QSeq.notes(String.raw`
#matrix-as-map
A matrix is a table of numbers that says where each axis goes. The first column is the image of the first axis, the second column that of the second, and every other point follows as a sum of the two. A unit circle always turns into an ellipse whose half axes are the singular values. The determinant tells how areas change and, by its sign, whether left and right are exchanged. When it is zero the plane is flattened to a line and the step cannot be undone.
= (A\vec{x})_i = \sum_j A_{ij}x_j || Matrix acting on a vector
= det A = a_{11}a_{22}-a_{12}a_{21} = ±σ_1σ_2 || Change of areas, from the singular values
= A^T A = 1 || Condition for a rotation or a mirror: lengths are kept
@ strang2016 trefethen1997
? The image of a square, a circle and a grid under a matrix of your choice, with its determinant and stretches.
+ Every property of the matrix can be seen directly.
+ Rotations, mirrors, shears and projections appear as special cases.
- Only two dimensions can be drawn.
- The strength setting has a different meaning for each kind of matrix.
#gaussian-elimination
A system of linear equations is solved by subtracting multiples of one row from the others until a triangle remains. The multiplier is a quotient, and when the divisor is tiny the multiplier is huge. The large numbers then swamp the original data and rounding destroys the answer. Swapping rows so that the largest available divisor is used keeps all multipliers at or below one. Wilkinson showed that this makes the method reliable in practice.
= m_{ik} = \frac{a_{ik}}{a_{kk}}, \quad a_{ij} ← a_{ij}-m_{ik}a_{kj} || One elimination step
= A = P L U || The result: a permutation times two triangular matrices
= N ≈ \frac{2}{3}n^3 || Arithmetic steps for n equations
@ wilkinson1961 higham2002 golub2013
? The error of the solution with and without row swaps when the first divisor becomes small.
+ The failure and its cure are visible on a system of three equations.
+ Single and double precision can be compared.
- Large systems in practice also need care with memory traffic.
- The computing times assume a constant speed and no parallel work.
#condition-number
Two lines that cross at a small angle define their crossing point badly: a small shift of one line moves the point a long way. The condition number expresses this as the largest factor by which a relative error of the data can grow. It is the ratio of the largest to the smallest singular value. Roughly one decimal digit is lost for every factor of ten. The Hilbert matrix is the classic example of a harmless looking system that is almost impossible to solve.
= κ(A) = \frac{σ_{max}}{σ_{min}} || Condition number
= \frac{‖δx‖}{‖x‖} ≤ κ(A)\frac{‖δb‖}{‖b‖} || Largest growth of an error of the right-hand side
= κ = cot(\frac{θ}{2}) || Two lines of equal weight at angle θ
@ turing1948 higham2002 trefethen1997
? The scatter of the crossing point for noisy data, and the error of computed solutions for Hilbert matrices.
+ Separates the difficulty of a problem from the quality of a method.
+ The bound is compared with the largest error that really occurs.
- The bound is a worst case; typical errors are smaller.
- The condition number depends on the scaling of rows and columns.
#eigenvalues-and-eigenvectors
Most arrows change direction when a matrix acts on them. Along a few special directions the arrow is only stretched, and the factor is the eigenvalue. Once these directions are known, a complicated coupled problem falls apart into independent simple ones. Energy levels, normal modes, relaxation rates and principal components are all found in this way. Symmetric matrices always have perpendicular eigenvectors; others can have too few of them.
= A\vec{v} = λ\vec{v} || Definition
= λ^2-λ\,\text{tr}A+ det A = 0 || Equation for a 2 × 2 matrix
= A = \sum_k λ_k\vec{v}_k\vec{v}_k^T || Symmetric matrix as a sum of projections
@ strang2016 golub2013
? The turning of arrows in all directions, and the directions that do not turn.
+ The meaning of an eigenvector is visible without any formula.
+ Complex and merging eigenvalues can be found by changing the numbers.
- Limited to two dimensions.
- Complex eigenvectors cannot be drawn as arrows.
#power-iteration
Multiply any vector by the same matrix again and again. The part along the eigenvector of the largest eigenvalue grows fastest and finally dominates. The remaining error shrinks by the ratio of the second to the first eigenvalue at every step, which can be painfully slow. Inverse iteration works with the inverse of the shifted matrix and finds the eigenvalue next to the shift. If the shift is updated by the Rayleigh quotient, the number of correct digits about triples at every step for symmetric matrices.
= \vec{x}_{k+1} = \frac{A\vec{x}_k}{‖A\vec{x}_k‖} || Power iteration
= ρ = \frac{\vec{x}^TA\vec{x}}{\vec{x}^T\vec{x}} || Rayleigh quotient, the best estimate of the eigenvalue
= \vec{x}_{k+1} ∝ (A-ρ_k 1)^{-1}\vec{x}_k || Rayleigh quotient iteration
@ parlett1998 tapia2018 page1998
? How fast the misfit of the eigenvalue equation falls for three methods.
+ Needs only products of the matrix with a vector.
+ Shows the difference between linear and cubic convergence.
- Finds one eigenvalue at a time.
- The plain method is slow when the two largest eigenvalues are close.
#jacobi-diagonalization
In 1846 Jacobi removed the off-diagonal elements of a symmetric matrix one after the other, each by a rotation in the plane of two axes. An element that has been removed comes back when its neighbours are treated, but always smaller. The sum of the off-diagonal squares falls steadily, and near the end extremely fast. The product of all rotations holds the eigenvectors, perpendicular to the last digit. This academy uses the method for all its symmetric matrices.
= tan 2θ = \frac{2a_{pq}}{a_{qq}-a_{pp}} || Angle that removes the element pq
= S' = S-2a_{pq}^2, \quad S = \sum_{i≠j}a_{ij}^2 || Fall of the off-diagonal sum
= V^TAV = \text{diag}(λ_1,…,λ_n) || Result
@ jacobi1846 golub2000 golub2013
? The off-diagonal remainder after each rotation, and the matrix on its way to diagonal form.
+ Simple, very accurate and easy to follow.
+ Eigenvectors come for free.
- Slower than reduction to tridiagonal form for large matrices.
- Works in this form only for symmetric matrices.
#singular-value-decomposition
Every matrix, whatever its shape, is a sum of simple layers: a column times a row times a weight. Sorted by weight, the first layers hold most of the content. Eckart and Young proved in 1936 that cutting the sum gives the best possible approximation of that rank. The method compresses pictures, separates components in series of spectra and removes noise. The weights also tell how many independent components the data hold.
= A = \sum_k σ_k\vec{u}_k\vec{v}_k^T || Decomposition into layers
= ‖A-A_r‖^2 = \sum_{k>r}σ_k^2 || Error after r layers, the smallest possible
= A^TA\vec{v}_k = σ_k^2\vec{v}_k || Connection to eigenvalues
@ eckart1936 stewart1993 golub2013
? The picture rebuilt from a few layers, the weights of the layers and the saving in storage.
+ Gives the best approximation of a given rank.
+ Signal and noise separate clearly in the weights.
- A turned or shifted object needs many layers.
- The layers have no direct physical meaning by themselves.
#orthogonalization
The recipe of Gram and Schmidt makes vectors perpendicular by subtracting shadows. On paper it is perfect. In the computer the classical version loses its right angles quickly when the vectors are nearly parallel. Subtracting one shadow at a time loses fewer digits, doing the step twice is enough for all practical purposes, and the mirrors of Householder keep right angles always.
= \vec{q}_k ∝ \vec{a}_k-\sum_{j<k}(\vec{q}_j·\vec{a}_k)\vec{q}_j || Subtracting the shadows
= H = 1-2\vec{w}\vec{w}^T || Householder mirror
= ‖Q^TQ-1‖\,~\,ε κ^2 \, \text{(classical)}, \quad ε κ \, \text{(modified)} || Loss of right angles
@ bjorck1994 giraud2005 householder1958
? The departure from right angles for four methods as the vectors become more alike.
+ Shows that equal formulas can behave very differently.
+ The rules for the loss can be read from the slopes.
- The test vectors are artificial.
- Speed on parallel computers, a strong point of the classical version, is not shown.
#conjugate-gradient
Solving a system with a symmetric positive matrix is the same as finding the bottom of a valley. Steepest descent zigzags across a narrow valley. Conjugate gradients choose directions that do not spoil what has already been gained, so in n dimensions the bottom is reached after at most n steps. In practice far fewer are needed when the eigenvalues lie close together. The matrix itself need never be stored.
= f(\vec{x}) = \frac{1}{2}\vec{x}^TA\vec{x}-\vec{b}^T\vec{x} || Height of the valley
= \vec{p}_i^TA\vec{p}_j = 0 \quad (i≠j) || Conjugate directions
= \frac{‖e_k‖_A}{‖e_0‖_A} ≤ 2(\frac{\sqrt{κ}-1}{\sqrt{κ}+1})^k || Upper limit of the error
@ hestenes1952 saad2003 greenbaum1997
? The paths of two methods through a valley, and the misfit after each step for a large system.
+ The gain over steepest descent is dramatic and easy to see.
+ Shows why grouped eigenvalues help.
- Needs a symmetric positive matrix.
- Rounding slowly destroys the conjugate directions in long runs.
#matrix-exponential
The solution of linear equations of motion is an exponential of a matrix. The series of the exponential always converges, but for a large argument huge terms of opposite sign must cancel, and in 16 digits they cannot. Scaling and squaring avoids this: compute the exponential of a small fraction of the matrix and square it repeatedly. This is what most libraries do. With eigenvectors at hand the exponential becomes trivial.
= e^{A} = \sum_{k=0}^{∞}\frac{A^k}{k!} || Series
= e^{A} = (e^{A/2^s})^{2^s} || Scaling and squaring
= e^{A} = V\,\text{diag}(e^{λ_k})\,V^{-1} || From the eigenvectors
@ moler2003 higham2005 alMohy2009
? The error of the plain series against the number of terms, compared with scaling and squaring.
+ Shows a method that is right on paper and useless in practice.
+ The largest term explains the size of the error.
- Only a 2 × 2 matrix is used.
- Libraries use a quotient of polynomials instead of the plain series.
`);
