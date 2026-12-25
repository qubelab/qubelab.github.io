/* Terms of the Quantum Chemistry Academy for the index of terms. */
QTerms.add('qchem',"Quantum Chemistry","qchem_academy.html",String.raw`
Basis set|qchem_scf.html#gaussian-basis|The set of functions in which molecular orbitals are expanded; Gaussians are used because their integrals are cheap.
Basis set superposition error|qchem_scf.html#superposition-error|A false stabilization of a complex, because each fragment borrows the functions of the other.
Born–Oppenheimer approximation|qchem_surfaces.html#reaction-surface|Treating the nuclei as fixed while the electrons are solved, which is what makes a potential energy surface possible.
Broken-symmetry solution|qchem_scf.html#broken-symmetry|An unrestricted solution of lower energy whose spin symmetry is no longer exact, used for stretched bonds and antiferromagnets.
Configuration interaction|qchem_correlation.html#dissociation-correlation|A wavefunction built from several determinants, which recovers correlation but is not size-consistent when truncated.
Correlation energy|qchem_correlation.html#dissociation-correlation|The energy missing from Hartree–Fock, because electrons avoid each other beyond the mean field.
Density functional theory|qchem_correlation.html#kohn-sham-atom|A method that works with the electron density and an approximate exchange–correlation functional rather than the wavefunction.
Dispersion interaction|qchem_correlation.html#dispersion-force|The attraction between neutral atoms from correlated fluctuations of their electron clouds, falling as 1/r⁶.
Electron density|qchem_bonds.html#electron-density|ρ(r), the probability of finding an electron at a point; it determines the ground state in principle.
Exchange coupling|qchem_magnetic.html#exchange-coupling|The energy difference between the singlet and the triplet of two electrons, written as −2J S₁·S₂.
Fermi contact interaction|qchem_magnetic.html#hyperfine-coupling|The hyperfine coupling that comes from spin density at the nucleus, which only s character can provide.
g value|qchem_magnetic.html#g-values|The factor connecting the magnetic moment to the spin, shifted from 2.0023 by spin–orbit mixing of excited states.
Geometry optimization|qchem_surfaces.html#geometry-optimization|The search for a stationary point on the energy surface, usually with the gradient and an updated Hessian.
Graphene band structure|qchem_excited.html#graphene-bands|The Hückel bands of a honeycomb sheet, which touch at two inequivalent corners of the Brillouin zone.
Hartree–Fock method|qchem_scf.html#hartree-fock|A self-consistent mean-field solution with one determinant, which includes exchange exactly and correlation not at all.
Hückel theory|qchem_bonds.html#huckel-molecules|A π-only model with one parameter per bond, which gives orbital energies, charges and bond orders by hand.
Jahn–Teller effect|qchem_surfaces.html#jahn-teller|A degenerate state distorts the molecule to lower its symmetry and its energy.
Karplus relation|qchem_magnetic.html#karplus-curve|The dependence of a three-bond J coupling on the dihedral angle, used to read conformations from NMR.
Kohn–Sham orbitals|qchem_correlation.html#kohn-sham-atom|The orbitals of a fictitious non-interacting system with the same density as the real one.
Koopmans' theorem|qchem_scf.html#koopmans|The orbital energy of Hartree–Fock approximates minus the ionization energy, because relaxation and correlation partly cancel.
Ligand field theory|qchem_magnetic.html#tanabe-sugano|The splitting of d orbitals by the ligands, which sets the colour and the spin state of a complex.
Localized orbital|qchem_bonds.html#localized-orbitals|A unitary rotation of the occupied orbitals that produces bonds and lone pairs without changing the total energy.
Mulliken population|qchem_bonds.html#population-analysis|An atomic charge from dividing the overlap evenly; it depends strongly on the basis set.
Møller–Plesset perturbation theory|qchem_correlation.html#perturbation-series|Correlation added as a perturbation to Hartree–Fock; MP2 is cheap, and the series need not converge.
Normal mode|qchem_surfaces.html#normal-modes|A vibration in which every atom moves at the same frequency and phase, the eigenvector of the mass-weighted Hessian.
Peierls distortion|qchem_excited.html#peierls-distortion|A one-dimensional metal lowers its energy by alternating its bond lengths, opening a gap.
Polarizability|qchem_magnetic.html#polarizability|The dipole induced per unit field, which governs dispersion forces and Raman intensities.
Potential energy surface|qchem_surfaces.html#reaction-surface|The electronic energy as a function of the nuclear positions, on which reactions take their path.
Quantum Monte Carlo|qchem_correlation.html#quantum-monte-carlo|Solving the electronic problem by random sampling, which treats correlation directly at a statistical cost.
Restricted and unrestricted|qchem_scf.html#broken-symmetry|Whether the two spin sets share spatial orbitals; unrestricted solutions allow spin polarization but are not spin eigenstates.
Ring current|qchem_magnetic.html#ring-current|The circulation of π electrons in an aromatic ring, which shifts nearby NMR signals.
Self-consistent field|qchem_scf.html#scf-convergence|The iteration in which the orbitals build the potential that in turn determines the orbitals.
Self-interaction error|qchem_correlation.html#fractional-electrons|The spurious repulsion of an electron with itself left by approximate functionals, which bends the energy of a fractional electron.
Size consistency|qchem_correlation.html#size-consistency|A method is size-consistent when the energy of two distant molecules equals the sum of their energies.
Slater determinant|qchem_scf.html#hartree-fock|An antisymmetrized product of orbitals, the simplest wavefunction that obeys the Pauli principle.
Spin crossover|qchem_magnetic.html#spin-crossover|A switch between a low-spin and a high-spin state when temperature, pressure or light changes the balance.
Spin density|qchem_magnetic.html#spin-density-aromatic|The difference between the α and β electron densities, which decides where a radical shows hyperfine couplings.
Spin–orbit coupling|qchem_magnetic.html#zero-field-splitting|The coupling of spin and orbital motion, which shifts g values and splits the levels of a triplet at zero field.
Valence bond theory|qchem_bonds.html#molecular-orbital-valence-bond|A description of a bond as a pair of localized electrons, complementary to molecular-orbital theory.
Walsh diagram|qchem_bonds.html#walsh-diagram|Orbital energies against a bending angle, which explains why a molecule is bent or linear.
Zero-field splitting|qchem_magnetic.html#zero-field-splitting|The splitting of the levels of a spin greater than ½ without any applied field, measured by D and E.
Zero-point energy|qchem_surfaces.html#diatomic-constants|The vibrational energy ½hν that remains at absolute zero and shifts reaction energies between isotopes.
`);
