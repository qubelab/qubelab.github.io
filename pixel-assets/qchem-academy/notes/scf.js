/* Theory, equations and reference keys: Hartree–Fock and basis sets. */
QSeq.notes(String.raw`
#gaussian-basis
The product of two Gaussians on different atoms is a single Gaussian between them, which makes all integrals easy. Boys therefore proposed them for molecules in 1950. A Gaussian has no cusp at the nucleus and falls too fast at large distance. Fixed sums of Gaussians imitate the correct exponential; STO-3G is the sum of three with the largest overlap.
= g(r) = (\frac{2α}{π})^{3/4}e^{-αr^2} || Normalized Gaussian of s type
= χ(r) = \sum_kd_kg(α_k,r) || Contracted function
= E_1 = -\frac{4}{3π}≈-0.4244 || Best energy with one Gaussian, in hartree
@ boys hehre bes
? How well a sum of Gaussians imitates the hydrogen orbital.
+ Fast integrals for any molecule.
+ The energy converges quickly with the number of functions.
- The value at the nucleus stays too small.
- Many functions are needed for weakly bound electrons.
#hartree-fock
Hartree–Fock theory describes the electrons by one antisymmetric product of orbitals. Each electron feels the mean field of the others and an exchange term without a classical picture. Written in a basis set, this gives a matrix equation that depends on its own solution. The theory recovers about 99 % of the total energy; the small rest is the correlation energy.
= F_{μν} = H_{μν}+\sum_{λσ}P_{λσ}[(μν|λσ)-\frac{1}{2}(μλ|νσ)] || Fock matrix of a closed shell
= \mathbf F \mathbf C = \mathbf S \mathbf C ε || Roothaan–Hall equations
= E = \frac{1}{2}\sum_{μν}P_{μν}(H_{μν}+F_{μν})+V_{nn} || Total energy
= -\frac{V}{T} = 2 || Virial ratio of an exact solution at equilibrium
@ hartree fock roothaan mcmurchie
? Total energy, orbital energies, dipole moment and the parts of the energy.
+ Starting point of almost all accurate methods.
+ Gives good structures and orbital pictures.
- Electron correlation is missing, which is as large as a bond energy.
- Bond energies are far too small.
#scf-convergence
The Fock matrix depends on the density, and the density on the Fock matrix. A simple repetition can jump between two densities for ever. Damping mixes the new density with the old one. Pulay's DIIS combines the Fock matrices of several cycles so that the error becomes as small as possible.
= \mathbf e = \mathbf F \mathbf P \mathbf S-\mathbf S \mathbf P \mathbf F || Error, zero for the solution
= \mathbf F' = \sum_ic_i\mathbf F_i,  \sum_ic_i = 1 || Extrapolated Fock matrix
= \mathbf P_{n+1}' = (1-d)\mathbf P_{n+1}+d\mathbf P_n || Damping
@ pulay pulay2 roothaan
? The error and the energy after each cycle for three procedures.
+ DIIS usually needs only about ten cycles.
+ Works without any knowledge of the molecule.
- May lead to a solution that is not the lowest one.
- Molecules with a small orbital gap stay difficult.
#basis-set-limit
Every additional function can only lower the Hartree–Fock energy, because of the variational principle. Even-tempered sets use exponents in a geometric series, so two numbers describe the whole set. For helium and beryllium the limit is known with many digits. The distance to the exact energy that remains is the correlation energy.
= α_k = αβ^k || Exponents of an even-tempered set
= E_{\text{HF}}≤E_n || Upper bound for every basis set
= E_{\text{corr}} = E_{\text{exact}}-E_{\text{HF}} || Definition of the correlation energy
@ schmidtruedenberg clementi lowdincorr dunning
? The Hartree–Fock energy for growing basis sets.
+ The error can be made as small as wanted.
+ Shows the limit of the method apart from the basis set.
- Molecules need functions of high angular momentum too.
- Large sets become nearly linearly dependent.
#superposition-error
In a complex, each molecule uses the functions of its partner to improve its own description. This lowers the energy and looks like attraction. Boys and Bernardi computed each monomer with the functions of the whole complex, where the partner is present only as ghost atoms. The difference to the plain monomer is the error.
= ΔE = E_{AB}-E_A-E_B || Interaction energy without correction
= ΔE^{\text{CP}} = E_{AB}^{AB}-E_A^{AB}-E_B^{AB} || All energies in the basis set of the complex
@ boysbernardi klopper hobza
? The binding energy of a complex with and without correction.
+ Simple and applies to every method.
+ Shows at once whether a basis set is too small.
- The corrected value is not always closer to the truth.
- Inside one molecule the error cannot be separated so easily.
#koopmans
Koopmans showed that the energy to remove an electron equals the negative orbital energy if the other orbitals do not react. Two effects are missing. The orbitals of the ion relax, which lowers the ionization energy, and the correlation energy of the lost electron raises it. For valence electrons they partly cancel.
= I_i≈-ε_i || Theorem of Koopmans
= I = E(N-1)-E(N) || Difference of two calculations
= I = hν-E_{\text{kin}} || Photoelectron spectroscopy
@ koopmans turner kimura
? Ionization energies, compared with photoelectron spectra.
+ One calculation gives the whole spectrum.
+ Connects orbitals with a measurement.
- The order of close levels can be wrong, as in N₂.
- Fails for inner valence electrons, where one line splits into many.
#broken-symmetry
In restricted theory both electrons of a pair share one orbital. When a bond breaks, this forces ionic states into the wavefunction and the energy becomes much too high. Beyond the Coulson–Fischer point a solution with different orbitals for different spins lies lower. It separates correctly, but it is a mixture of singlet and triplet.
= ⟨S^2⟩ = S_z(S_z+1)+N_β-\sum_{ij}|⟨φ_i^α|φ_j^β⟩|^2 || Spin expectation value
= Ψ_{\text{UHF}} = c_S|S⟩+c_T|T⟩+… || Mixture of spin states
@ coulsonfischer poplenesbet lowdinspin
? Energy and spin of the molecule while the bond is stretched.
+ Correct energy for separated atoms.
+ Cheap way to describe radical pairs and magnetic centres.
- The wavefunction has no pure spin.
- The curve has a kink in its slope where symmetry breaks.
#integral-screening
A calculation with N functions contains about N⁴/8 repulsion integrals. In an extended molecule most products of two functions vanish, because the atoms are far apart. The Cauchy–Schwarz inequality gives an upper limit for each integral at almost no cost. Only about N² integrals remain, and special methods for the far field reduce this further.
= (μν|λσ) = \int\int\frac{χ_μ(1)χ_ν(1)χ_λ(2)χ_σ(2)}{r_{12}}dτ_1dτ_2 || Two-electron integral
= |(μν|λσ)|≤\sqrt{(μν|μν)}\sqrt{(λσ|λσ)} || Upper limit of Cauchy and Schwarz
= n = \frac{1}{8}(N^4+2N^3+3N^2+2N) || Number of different integrals
@ haeserahlrichs almlof whitegordon
? The number of integrals that matter for a chain of atoms.
+ No loss of accuracy, because the limit is strict.
+ Made calculations on thousands of atoms possible.
- The gain is small for compact molecules.
- Diffuse functions reduce the savings.
`);
