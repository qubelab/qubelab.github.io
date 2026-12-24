/* Theory, equations and reference keys: symmetry and group theory. */
QSeq.notes(String.raw`
#group-table
A set of operations is a group when four rules hold: doing two in a row gives another member, one member does nothing, every member can be undone, and the brackets in a chain of three do not matter. The order of two operations may matter, and for turns and mirrors it often does. Operations that become each other after a change of viewpoint form a class. In the table every member appears once in each row and each column.
= AB = C, \quad AE = EA = A, \quad AA^{-1} = E || Product, unit and inverse
= A' = X^{-1}AX || A and A′ belong to the same class
= \sum_i d_i^2 = g || Squared dimensions add up to the number of members
@ cayley1854 cotton1990 tinkham2003
? The product of two operations in both orders, and the full table of a group.
+ Works out all products from real matrices.
+ Groups that commute and groups that do not can be compared.
- Only small finite groups are offered.
- The numbering of the operations is arbitrary.
#character-tables
Each symmetry operation can be written as a matrix, but the matrix depends on the axes. Its trace does not. The traces of the smallest possible representations form the rows of the character table. Seen as vectors, weighted with the sizes of the classes, these rows are perpendicular and have equal length. This single fact makes all the counting in the following experiments possible.
= χ(R) = \sum_i D_{ii}(R) || Character: the trace
= \frac{1}{g}\sum_Rχ_i(R)χ_j(R) = δ_{ij} || Rows are perpendicular (real characters)
= χ_{A×B}(R) = χ_A(R)χ_B(R) || Product of two species
@ mulliken1933 cotton1990 wigner1959
? The overlap of two rows, their product and the species of an arrow for seven groups.
+ The characters of an arrow are computed, not copied from a table.
+ The map of all overlaps proves the table correct.
- Groups with complex characters are left out.
- The names of species depend on the choice of axes.
#reducing-representations
A molecule of N atoms can move in 3N ways. Only atoms that stay in place under an operation contribute to its trace, so the character is found by counting. The rows of the table then tell how often each species occurs. After removing shifts and turns of the whole molecule, the vibrations remain. Their species decide which ones absorb infrared light and which scatter in Raman.
= χ(R) = N_R(±1+2 cos θ_R) || N counts the atoms that stay; plus for turns, minus for mirrors and turned mirrors
= n_i = \frac{1}{g}\sum_Rχ(R)χ_i(R) || How often species i occurs
= Γ_{vib} = Γ_{3N}-Γ_{shift}-Γ_{turn} || Vibrations
@ wilson1955 cotton1990 mulliken1933
? The symmetry species of vibrations, orbitals or bond stretches, and the number of infrared and Raman lines.
+ Predicts the number of lines without knowing a single force.
+ Atoms are really moved by the operations and counted.
- Says nothing about frequencies or intensities.
- Overtones and accidental coincidences are not covered.
#projection-operators
To build an orbital of pure symmetry, apply every operation to one starting orbital, multiply each image by the character of the wanted species and add. Everything of another symmetry cancels. The result mixes only with orbitals of the same species on the central atom, so a large problem splits into small ones. If nothing remains, the species does not occur.
= P_i = \frac{d_i}{g}\sum_Rχ_i(R)R || Projection operator of species i
= P_iP_i = P_i, \quad P_iP_j = 0 || Projecting twice changes nothing
= \int ψ_iHψ_j\,dτ = 0 \quad (i≠j) || Different species never mix
@ cotton1990 wigner1959 albright2013
? The coefficients of the outer orbitals for a chosen species and starting atom.
+ A fixed recipe that needs no guessing.
+ The drawing shows signs and sizes at once.
- For species with several dimensions the members must still be made perpendicular.
- The energies are not calculated here.
#symmetry-selection-rules
A transition is possible only if the integral of start state, operator and end state is not zero. The integral vanishes if the product of the three does not contain the fully symmetric species, whatever the functions look like in detail. With a centre of symmetry light connects only even with odd states. A vibration of suitable species can lend intensity to a forbidden transition, as in the weak ultraviolet band of benzene.
= μ_{fi} = \int ψ_f^*\,\vec{μ}\,ψ_i\,dτ || Transition dipole
= A_1 ⊂ Γ_f×Γ_μ×Γ_i || Condition for an allowed transition
= A_1 ⊂ Γ_f×Γ_{vib}×Γ_μ×Γ_i || Same with the help of a vibration
@ herzberg1933 cotton1990 wigner1959
? Which pairs of species are connected by electric light of each polarisation and by magnetic transitions.
+ No integral has to be calculated.
+ Polarised light can be used to find the species of a state.
- An allowed transition may still be very weak.
- Spin–orbit coupling, which weakens the spin rules, is not included.
#rotations-and-quaternions
Euler proved that any two turns together equal one turn about a new axis. Exchanging the order gives another axis but the same angle. Hamilton's quaternions describe a turn with four numbers of total length one: the cosine of half the angle, and the axis times the sine of half the angle. They avoid the blocked positions of three successive angles and are used in spacecraft, computer graphics and molecular simulations of rigid bodies.
= q = (cos \frac{θ}{2},\vec{n} sin \frac{θ}{2}) || Turn by θ about the axis n
= cos \frac{θ}{2} = cos \frac{α}{2} cos \frac{β}{2}-\vec{a}·\vec{b}\, sin \frac{α}{2} sin \frac{β}{2} || Angle of two turns together
= \text{tr}R = 1+2 cos θ || Angle from the matrix
@ hamilton1844 altmann1986 evans1977
? The axis and angle of the single turn that replaces two, in both orders.
+ Matrix and quaternion results are compared.
+ Four numbers instead of nine, and easy to repair after rounding.
- A quaternion and its negative describe the same turn.
- Only a few directions of the axes are offered.
#wigner-matrices
A state of definite projection along one axis is a mixture of projections along a tilted axis. The functions of Wigner give the mixture. They describe pulses acting on spins, the turning of tensors in nuclear magnetic resonance, molecules in polarised light and scattering angles. For rank two the middle element is zero at 54.74°, the magic angle that sharpens the lines of solids.
= d^j_{m'm}(β) = ⟨jm'|e^{-iβJ_y}|jm⟩ || Definition
= d^2_{00} = \frac{3 cos^2β-1}{2} || Zero at the magic angle
= \int_0^{π}d^j_{m'm}(β)^2 sin β\,dβ = \frac{2}{2j+1} || Normalisation
@ wigner1931 edmonds1957 varshalovich1988
? One element against the tilt angle, the probabilities of all levels and the whole matrix.
+ Works for whole and half spins alike.
+ Sum rules check the result.
- Only the tilt is shown; the other two angles add phases.
- Sign conventions differ between books.
#orientation-averaging
In a powder or a glass every direction occurs, so a spectrum is an average over a sphere. The calculation must replace the sphere by a set of directions. Equal steps in both angles crowd points at the poles. A golden spiral spreads them evenly for any number. Gauss points in one angle and equal steps in the other are exact for all smooth functions up to a certain degree. Narrow lines need many directions, whatever the choice.
= ⟨f⟩ = \frac{1}{4π}\int_0^{2π}\int_0^{π}f(θ,φ) sin θ\,dθ\,dφ || Average over the sphere
= δ(θ,φ) = \frac{Δ}{2}(3 cos^2θ-1+η sin^2θ cos 2φ) || Shift for a direction of the field
= ΔN ≈ \frac{\text{width of the pattern}}{\text{line width}} || Lines needed without ripples
@ edenlevitt1998 bak1997 lebedev1999
? The error of a powder pattern and of a smooth function against the number of directions.
+ Four choices can be compared at equal cost.
+ A reference with 40 000 directions is shown.
- Interpolation between directions, which saves much time, is not included.
- The best sets for special symmetry are not offered.
#double-turn-of-spinors
Turning a spin ½ by 360° brings back every measured value, but the wave carries a minus sign. Only after 720° is everything as before. In 1975 the sign was measured in neutron interferometers: one of two paths passed through a magnetic field that turned the spins, and the brightness repeated after two full turns. The same factor appears in the double groups of molecules with an odd number of electrons.
= U(α) = e^{-iαJ_z}, \quad |m⟩ → e^{-imα}|m⟩ || Turn about z
= U(2π) = (-1)^{2j} || Full turn: minus sign for half spins
= I = \frac{1}{2}(1+C cos \frac{α}{2} cos φ) || Brightness for unpolarised spin ½
@ rauch1975 werner1975 altmann1986
? The brightness behind an interferometer against the turning angle, for spins from ½ to 2.
+ A sign that seems abstract has a measured effect.
+ Whole and half spins can be compared directly.
- Losses and imperfect overlap are put into one contrast number.
- Phase shifts other than the turn itself are only set by hand.
#block-diagonalization
If a quantity is conserved, states with different values of it never mix. Sorting the states by this quantity splits the Hamiltonian into blocks on its diagonal. Because the work grows with the third power of the size, many small blocks are far cheaper than one large matrix. For coupled spins ½ the total projection gives blocks of binomial size, and total spin divides them further.
= [H,S_z] = 0 || Condition for blocks
= dim(M) = \frac{n!}{n_↑!\,n_↓!} || Size of a block
= H = J\sum_{⟨ij⟩}\vec{S}_i·\vec{S}_j+b\sum_iS_{x,i} || Model; the second term breaks the blocks
@ wigner1959 sandvik2010 hogben2011
? The blocks of the Hamiltonian, their sizes and the work saved.
+ The matrix is shown before and after sorting.
+ A field across the axis shows how a symmetry is lost.
- Only up to seven spins are treated.
- Shift symmetry and mirror symmetry of the ring are not used.
`);
