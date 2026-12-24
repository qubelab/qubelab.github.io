/* Theory, equations and reference keys: force fields and long-range interactions. */
QSeq.notes(String.raw`
#lennard-jones
The attraction r⁻⁶ comes from fluctuating dipoles (London dispersion). The repulsion r⁻¹² imitates the overlap of electron clouds. All results can be written in units of σ, ε and the mass.
= U(r) = 4ε[(\frac{σ}{r})^{12}-(\frac{σ}{r})^6] || Lennard-Jones potential
= r_{min} = 2^{1/6}σ, \quad U(r_{min}) = -ε || Position and depth of the minimum
= B_2(T) = -2π\int_{0}^{∞}(e^{-U(r)/k_B T}-1)r^2 dr || Second virial coefficient
@ jones1924 london1937 rahman1964
? Energy and force between two neutral atoms.
+ Cheap and good for noble gases.
+ Two parameters.
- The r⁻¹² wall is too steep.
- No many-body or polar effects.
#repulsion-forms
The overlap of electron clouds decays about exponentially, as in the Buckingham and Morse forms. The r⁻¹² form is cheap because it is the square of r⁻⁶. The purely repulsive WCA part is the Lennard-Jones potential cut at its minimum and shifted up.
= U_{exp-6} = \frac{ε}{α-6}[6e^{α(1-r/r_m)}-α(\frac{r_m}{r})^6] || Buckingham potential with depth ε at r_m
= U_{WCA}(r) = U_{LJ}(r)+ε, \quad r < r_m || Purely repulsive reference system
@ buckingham1938 morse1929 weeks1971
? Repulsive energy for several formulas.
+ Shows how the choice changes contacts and pressure.
- Exponential forms cost more and may collapse at very short distance.
#combining-rules
The size of a mixed pair is taken as the mean of the two sizes. The geometric mean of the depths follows from a simple dispersion model but overestimates the attraction between very different atoms.
= σ_{12} = \frac{σ_1+σ_2}{2}, \quad ε_{12} = \sqrt{ε_1ε_2} || Lorentz–Berthelot rules
= σ_{12}^6 = \frac{σ_1^6+σ_2^6}{2}, \quad ε_{12} = \sqrt{ε_1ε_2}\frac{2σ_1^3σ_2^3}{σ_1^6+σ_2^6} || Waldman–Hagler rules
@ lorentz1881 waldman1993 jorgensen1996
? Mixed-pair parameters from different rules.
+ Avoids fitting every pair.
- Errors for unlike atoms.
- Rules must not be mixed between force fields.
#bond-stretching
Near its minimum a bond acts like a spring. The Morse potential also describes dissociation; its force constant is fixed by the depth and the range. Because the curve is softer on the outside, the mean bond length grows with temperature.
= U = D_e(1-e^{-a(r-r_0)})^2, \quad k = 2D_ea^2 || Morse potential and its force constant
= E_n = ħω(n+\frac{1}{2})-\frac{(ħω)^2}{4D_e}(n+\frac{1}{2})^2 || Vibrational levels
= ω = \sqrt{k/μ} || Harmonic frequency with reduced mass μ
@ morse1929 cornell1995
? Energy and vibration levels of a bond.
+ Harmonic form is fast.
+ Morse describes breaking.
- Harmonic bonds cannot break.
- Morse needs more parameters and has weak forces far out.
#torsion
The periodic energy of a rotation about a bond is written as a short Fourier series. Together with the 1–4 interactions it sets the energies of the conformers. The Boltzmann factor gives their populations.
= U(φ) = \frac{V_1}{2}(1+cos φ)+\frac{V_2}{2}(1-cos 2φ)+\frac{V_3}{2}(1+cos 3φ) || Torsion energy
= p(φ) = \frac{e^{-U(φ)/k_B T}}{\int e^{-U(φ')/k_B T}dφ'} || Population
= k ≈ \frac{k_B T}{h}e^{-ΔU/k_B T} || Rough crossing rate over a barrier
@ jorgensen1996 cornell1995 eyring1935
? Energy against dihedral angle and conformer populations.
+ Controls molecular shape with few parameters.
- Poorly transferable.
- Must be refitted for new chemistry.
#electrostatics
A solvent reduces the force between charges by its permittivity. Mobile ions collect around each charge and screen it. Linearized Poisson–Boltzmann theory gives an exponential decay.
= U(r) = \frac{q_1q_2}{4πε_0ε_rr}e^{-κr} || Screened Coulomb energy of point charges
= l_B = \frac{e^2}{4πε_0ε_rk_B T} || Bjerrum length: distance where the energy of two unit charges is k_B T
= κ^2 = 4πl_B\sum_{i} ρ_iz_i^2 || Inverse square of the Debye length
@ debye1923 israelachvili
? Charge–charge energy in vacuum, solvent and salt.
+ Simple models give quick estimates.
- Continuum models miss water structure and ion pairing.
#cutoffs
If the potential jumps at the cut-off, energy is not conserved. Shifting the potential removes the jump of the energy, and shifting the force removes the jump of the force. The missing attraction is added as a tail correction.
= U_{sf}(r) = U(r)-U(r_c)+(r-r_c)F(r_c) || Force-shifted potential, with F = −dU/dr
= U_{tail}/N = \frac{8}{3}πρεσ^3[\frac{1}{3}(\frac{σ}{r_c})^9-(\frac{σ}{r_c})^3] || Energy tail correction
= P_{tail} = \frac{16}{3}πρ^2εσ^3[\frac{2}{3}(\frac{σ}{r_c})^9-(\frac{σ}{r_c})^3] || Pressure tail correction
@ toxvaerd2011 steinbach1994 allentildesley
? Energy and force near the cut-off for several schemes.
+ Large saving of computer time.
- Changes pressure and structure.
- Harmful for charges.
#periodic-boundaries
The box is repeated in all directions, so there are no walls. In the minimum-image convention each pair interacts through its shortest distance. Round boxes need less solvent for the same distance between images.
= r_{ij} → r_{ij}-L round(\frac{r_{ij}}{L}) || Minimum image in a cubic box
= r_c < \frac{L}{2} || Condition for the cut-off
= \frac{V}{V_{cube}} = 0.770, \quad 0.707 || Truncated octahedron and rhombic dodecahedron with the same image distance
@ bekker1997 allentildesley
? Distances and paths in a repeating box.
+ Removes surfaces, so few particles imitate bulk.
- Artificial periodicity.
- Box must be larger than twice the cut-off and the molecule.
#ewald
Each point charge is surrounded by a Gaussian cloud of opposite charge. The screened charges interact only at short range. The smooth clouds are summed in reciprocal space, and the interaction of each cloud with its own charge is removed.
= E = E_{real}+E_{rec}+E_{self} || Three parts of the energy
= E_{real} = \frac{1}{2}\sum_{i,j,n} q_iq_j\frac{erfc(αr_{ij,n})}{r_{ij,n}} || Short-range part
= E_{rec} = \frac{2π}{V}\sum_{k≠0} \frac{e^{-k^2/4α^2}}{k^2}|S(k)|^2, \quad S(k) = \sum_{j} q_je^{ik·r_j} || Reciprocal part
= E_{self} = -\frac{α}{\sqrt{π}}\sum_{i} q_i^2 || Self-energy
@ ewald1921 madelung1918 deleeuw1980
? Coulomb energy of a periodic system against its parameters.
+ Exact sum with controllable error.
- Cost grows as N√N.
- Imposes periodicity.
- Net charge needs care.
#particle-mesh
The charges are spread on a grid with smooth B-splines. A fast Fourier transform then gives the reciprocal sum. The cost grows almost linearly with the number of charges.
= Q(k) = \sum_{i} q_iM_n(u_i-k) || Charges on the grid with splines of order n
= E_{rec} ≈ \frac{2π}{V}\sum_{m≠0} \frac{e^{-k_m^2/4α^2}}{k_m^2}B(m)|FFT[Q](m)|^2 || Energy on the grid; B(m) corrects for the spreading
= t_{run} ∝ N log N || Compared with N² for the direct sum
@ darden1993 essmann1995 hockney
? Error and cost of the grid-based Coulomb sum.
+ N log N cost.
+ Standard in biomolecular MD.
- Grid and spline errors.
- Communication limits parallel runs.
#neighbour-lists
A list holds all pairs inside the cut-off plus a buffer. It stays valid until two particles together have moved through the buffer. Sorting the particles into cells makes building the list proportional to N.
= N_{pairs} = \frac{2}{3}πρN(r_c+r_b)^3 || Pairs in the list
= 2 max|Δr_i| < r_b || Condition for the list to be valid
@ verlet1967 quentrec1973 pall2013
? Number of pair checks with and without a list.
+ Speeds up simulations many times.
- Too thin a buffer misses pairs.
- Needs memory.
#water-models
A rigid molecule carries positive charges on the hydrogens and a negative charge on the oxygen or close to it. A single Lennard-Jones site sits on the oxygen. The dipole is larger than in the gas because it includes the mean polarization in the liquid.
= U = \sum_{i∈a}\sum_{j∈b} \frac{q_iq_j}{4πε_0r_{ij}}+4ε[(\frac{σ}{r_{OO}})^{12}-(\frac{σ}{r_{OO}})^6] || Energy of two molecules
= μ = 2q_H(r_{OH}cos\frac{θ}{2}-d_M) || Dipole moment; d_M is the shift of the negative charge
@ jorgensen1983 berendsen1987 abascal2005
? Geometry, dipole and properties of common water models.
+ Cheap and well tested.
- No model matches all properties.
- Must fit the force field used.
#polarization
An electric field induces a dipole in each atom. The induced dipoles create fields themselves, so the equations are solved together. Two point dipoles diverge at short distance, which damping functions prevent.
= μ_i = α_i(E_i+\sum_{j≠i} T_{ij}μ_j) || Induced dipoles
= U_{ind} = -\frac{1}{2}\sum_{i} μ_i·E_i || Induction energy; E is the field of the fixed charges
= α_{∥} = \frac{α_1+α_2+4α_1α_2/r^3}{1-4α_1α_2/r^6} || Polarizability of a pair along its axis
@ applequist1972 thole1981 ponder2010
? Dipoles induced by neighbouring charges.
+ Adapts to the surroundings, such as ions and interfaces.
- Several times slower.
- More parameters.
- Risk of over-polarization.
#many-body
In covalent solids an energy term depends on bond angles. In metals the bond energy grows with the square root of the number of neighbours. In noble gases three fluctuating dipoles give a weak three-body term.
= U = \sum_{i<j} φ_2(r_{ij})+\sum_{i,j<k} φ_3(r_{ij},r_{ik},θ_{j i k}), \quad φ_3 ∝ (cos θ+\frac{1}{3})^2 || Stillinger–Weber potential
= E_i = \sum_{j} Ae^{-p(r_{ij}/r_0-1)}-\sqrt{\sum_{j} ξ^2e^{-2q(r_{ij}/r_0-1)}} || Second-moment (embedded atom) form
= U_{ATM} = C_9\frac{1+3cos θ_1cos θ_2cos θ_3}{(r_{12}r_{23}r_{13})^3} || Axilrod–Teller triple-dipole energy
@ stillinger1985 daw1984 cleri1993 axilrod1943
? Energy of metals or silicon with terms beyond pairs.
+ Describes elastic constants and surfaces that pair models miss.
- Parameters are specific to one material.
#learned-potential
Gaussian process regression expresses the energy as a weighted sum of similarity functions centred on the training data. Forces enter as derivatives of the same functions. The method also reports how uncertain a prediction is.
= E(x) = \sum_{i} c_ik(x,x_i), \quad k = e^{-(x-x')^2/2l^2} || Prediction as a sum over the training points
= c = (K+s^2I)^{-1}y || Weights from the training data with noise s
= var[E(x)] = k(x,x)-k_x^T(K+s^2I)^{-1}k_x || Uncertainty of the prediction
@ behler2007 bartok2010 deringer2021
? Error of a model fitted to quantum data.
+ Near-quantum accuracy at much lower cost.
- Unreliable outside its training data.
- Slower than classical force fields.
`);
