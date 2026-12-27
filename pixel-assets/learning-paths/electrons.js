/* Learning path; the format is described in core.js. Answers are checked by self-test.js against the experiments. */
QPath.add('electrons',`
T Electrons in Molecules
L Intermediate to advanced
I What a quantum chemistry calculation actually does: one electron in a bond, a basis set, a self-consistent field, an ionization energy, and the correlation energy that all of it leaves out. Twelve steps, each with the error against experiment on display.
B Some chemistry, and an idea of what an orbital is.
G Say what a basis set, an SCF cycle and a correlation energy are.
G Read an error in kJ/mol and know whether it matters.
G Choose a method knowing what it will get wrong.
@ qchem_bonds#h2-plus | The simplest bond there is
W One electron and two protons make a bond that can be solved almost by hand. Two orbitals combine, the overlap decides how much they split, and the model is already a third short of the real bond energy.
D Switch the orbital size from the free-atom value to the best for this distance and watch the bond energy improve.
Q Why does the simplest combination of two hydrogen orbitals underestimate the bond energy of H₂⁺?
+ The atomic orbital contracts in the molecule, and a fixed free-atom orbital cannot do that.
- Because the electron is counted twice.
- Because the protons repel each other.
- Because the overlap is too large.
X Letting the orbital shrink recovers much of the missing energy, which is the whole idea of a flexible basis.
N Set the distance to 1.06 Å, the real one. What is the overlap S? || R:Distance (Å) := 1.06 || Overlap S || 0.58561 || 4
X S = {a}, against 0.46 at 1.32 Å. A larger overlap splits the two levels further apart.
K Overlap makes bonds. Everything else in the subject is a correction to this picture.
@ qchem_bonds#electron-density | Looking at the density itself
W Orbitals are a construction; the density is observable. Its value and curvature at the point between two atoms say what kind of bond it is.
D Compare N₂ with LiF and watch the Laplacian at the critical point change sign.
Q What does a negative Laplacian of the density at a bond critical point mean?
+ Density is concentrated between the atoms: a shared-electron bond.
- The bond is ionic.
- The bond is weak.
- The calculation has not converged.
X Closed-shell and ionic interactions give a positive Laplacian and a much lower density there.
N Switch the molecule to LiF. What is the density at the bond critical point, in e/a₀³? || m:Molecule := LiF || Density at the bond critical point (e/a₀³) || 0.070863 || 4
X {a} e/a₀³, a small fraction of the 0.64 in N₂: an ionic bond has almost no density between the atoms.
K A map of the density settles arguments about bonding that orbital pictures cannot.
@ qchem_bonds#huckel-molecules | A model with one parameter
W Hückel theory keeps only the π electrons and one parameter. It still predicts which rings are aromatic, where the charge sits and where the unpaired spin goes.
D Compare benzene with cyclobutadiene and look at the gap, then make the azulene cation.
Q Why does Hückel theory still get taught?
+ It explains aromaticity, charges and spin densities from topology alone.
- Because it is accurate.
- Because it is easy to program.
- Because it gives correct bond lengths.
X Topology is often enough: 4n + 2 comes out of the connectivity, not out of the integrals.
N Switch the molecule to cyclobutadiene. What is the HOMO–LUMO gap, in eV? || m:Molecule := Cyclobutadiene || HOMO–LUMO gap (eV) || 0.0000e+0 || 3
X {a} eV, against 3.34 eV for naphthalene: a gap of zero is exactly why cyclobutadiene is not aromatic.
K One parameter and a connectivity table explain half of organic chemistry.
@ qchem_scf#gaussian-basis | Why Gaussians, when they are wrong
W An atomic orbital has a cusp at the nucleus and Gaussians do not. They are used anyway, because their integrals are analytic, and three of them already give most of the energy.
D Raise the number of Gaussians and watch the error fall while the density at the nucleus stays too low.
Q What is wrong with a Gaussian description of an orbital at the nucleus?
+ A Gaussian has zero slope there, so the cusp is never reproduced.
- Gaussians decay too slowly.
- Gaussians cannot be normalized.
- Nothing; the error is only at long range.
X Properties that depend on the density at the nucleus, such as hyperfine couplings, suffer most from this.
N Raise the number of Gaussians to 6. What is the error, in kJ/mol? || n:Number of Gaussians := 6 || Error (kJ/mol) || 0.1429 || 4
X {a} kJ/mol, against 7.9 kJ/mol with three: six Gaussians bring the energy inside chemical accuracy.
K Gaussians are chosen for their integrals, not their shape. Know which properties that spoils.
@ qchem_scf#scf-convergence | Making the field self-consistent
W Each cycle builds a new field from the last density, and plain iteration can oscillate for ever. Damping tames it, and DIIS gets there several times faster.
D Stretch the bond and watch the plain iteration fail where DIIS still converges.
Q Why does a plain self-consistent field iteration oscillate?
+ The new density overshoots, and the next cycle overshoots back.
- Because the integrals are inaccurate.
- Because the basis is too small.
- Because the starting guess is bad; a better guess always fixes it.
X A small HOMO–LUMO gap makes the overshoot worse, which is why stretched bonds are the hard cases.
N Stretch the bond length factor to 1.6. How many cycles does DIIS need? || s:Bond length factor := 1.6 || Cycles, DIIS || 24 || 3
X {a} cycles, against 14 at the equilibrium geometry, while plain iteration does not converge at all.
K Convergence is a numerical problem, not a chemical one. Change the algorithm before changing the molecule.
@ qchem_scf#basis-set-limit | The best Hartree–Fock can do
W Adding functions brings the energy down towards the Hartree–Fock limit, and there it stops. What is left below that limit is the correlation energy, and no basis set will ever reach it.
D Lower the number of s functions and watch the error grow, then compare the gap to the exact energy.
Q A calculation reaches the Hartree–Fock limit exactly. How far is it from the exact energy?
+ By the correlation energy, which is about 110 kJ/mol even for helium.
- It is exact.
- By the zero-point energy.
- By a relativistic correction only.
X Correlation is a bigger error than most chemists expect, and it does not cancel reliably.
N Set the atom to beryllium. What is the correlation energy, in kJ/mol? || a:Atom := Beryllium || Correlation energy (kJ/mol) || -247.68 || 4
X {a} kJ/mol, against −110 kJ/mol for helium: four electrons correlate more than two.
K A converged basis is not a converged answer. The two errors are separate and must be reported separately.
@ qchem_scf#koopmans | Reading a photoelectron spectrum
W The negative of an orbital energy is a first estimate of an ionization energy. It is wrong in a knowable direction, because the ion relaxes, and comparing both estimates with experiment shows the cancellation at work.
D Switch the molecule to N₂ and compare the two estimates with the measurement.
Q Why does Koopmans' theorem overestimate an ionization energy?
+ It ignores the relaxation of the remaining electrons, which stabilizes the ion.
- It ignores the nuclear motion.
- It uses the wrong basis set.
- It underestimates it, not overestimates it.
X The correlation error works the other way, so the two partly cancel, which is why the theorem is as good as it is.
N Switch the molecule to N₂. What is the error of Koopmans' theorem, in eV? || m:Molecule := N₂ || Error of Koopmans (eV) || 1.3511 || 4
X {a} eV, against 1.02 eV for water. The error is systematic, which is what makes it useful.
K A cancellation of errors can be a tool, provided you know which errors are cancelling.
@ qchem_correlation#dissociation-correlation | Where every simple method fails
W A stretched bond is the hardest easy problem in the subject. Restricted Hartree–Fock dissociates to the wrong state, unrestricted theory breaks the spin symmetry, and perturbation theory diverges.
D Stretch the bond to 3 Å and compare the four energies with the exact result in the same basis.
Q Why does restricted Hartree–Fock fail at a stretched bond?
+ One determinant cannot describe two electrons on separate atoms, so it keeps an ionic component.
- Because the basis set is too small.
- Because the orbitals are not orthogonal.
- Because the nuclei move.
X Two determinants fix it at once, which is why multireference methods exist.
N Stretch the bond to 3 Å. What is the weight of the main configuration, in per cent? || R:Distance (Å) := 3 || Weight of the main configuration (%) || 55.111 || 4
X {a} per cent, against 90 per cent at 1.5 Å. Below about 90 per cent a single-reference method is no longer safe.
K Check the weight of the leading configuration before trusting any single-reference result.
@ qchem_correlation#perturbation-series | Does the series converge
W Møller–Plesset perturbation theory is cheap and often excellent. It is also a series that need not converge, and the ratio of successive terms says which case you are in.
D Stretch the bond and watch the ratio of the last two terms approach and pass one.
Q What does a ratio of successive perturbation terms near one mean?
+ The series is barely converging, and higher orders cannot be trusted.
- The calculation is accurate to that order.
- The basis set is too small.
- The system has no correlation energy.
X For stretched bonds the series can diverge outright, and MP2 then has no justification at all.
N Stretch the bond to 2.5 Å. What is the ratio of the last two terms? || R:Distance (Å) := 2.5 || Ratio of the last two terms || 2.8199 || 4
X {a}, against 0.073 at equilibrium. A ratio above one means the series is diverging, and MP2 has no justification here.
K A perturbation series comes with a convergence test. Run it before quoting the number.
@ qchem_correlation#size-consistency | Counting molecules correctly
W Two molecules far apart must have twice the correlation energy of one. Truncated configuration interaction does not manage that, and the error grows with the size of the system.
D Raise the number of molecules and watch the share recovered by configuration interaction fall.
Q Why is size consistency important for a method used on large molecules?
+ Without it, the error grows with the size of the system, so energies cannot be compared.
- Because it makes the calculation faster.
- Because it fixes the basis set error.
- It matters only for separated fragments.
X Coupled cluster is size consistent by construction, which is the main reason it replaced truncated CI.
N Raise the number of molecules to 30. What share does configuration interaction with double excitations recover, in per cent? || n:Number of H₂ molecules := 30 || Share recovered by CI (%) || 77.739 || 4
X {a} per cent, against 90.6 per cent for ten molecules. The method gets worse simply because the system is larger.
K Ask of any method whether it scales correctly with size before asking how accurate it is.
@ qchem_correlation#kohn-sham-atom | Density functional theory on an atom
W A functional of the density gives a total energy within a fraction of a per cent, and an ionization energy within a few per cent, for a tiny fraction of the cost. The orbital energies, however, are not ionization energies.
D Switch the correlation off and watch the total energy and the ionization energy both get worse.
Q Why is the highest occupied Kohn–Sham orbital energy a poor ionization energy in practice?
+ Common functionals have a self-interaction error that pushes it far too high.
- Because the density is wrong.
- Because the orbitals are not physical by definition.
- It is not; it agrees with experiment.
X The difference between two total energies is far more reliable, and this experiment shows both.
N Set the atomic number to 18. What is the error of the method, in per cent? || Z:Atomic number := 18 || Error of this method (%) || 0.30494 || 4
X {a} per cent for argon, even better than the 0.55 per cent for neon in relative terms, although a third of a per cent of a total energy this large is still thousands of kJ/mol.
K Judge a functional by energy differences, not by total energies or orbital energies.
@ qchem_correlation#dispersion-force | Attraction between neutral atoms
W Two neutral atoms with no overlap still attract, because their fluctuating dipoles correlate. The energy falls as the inverse sixth power, and most simple functionals miss it entirely.
D Compare helium with xenon and watch C₆ grow with the polarizability.
Q Why do many density functionals miss dispersion?
+ It comes from long-range correlation between distant electrons, which a local functional cannot see.
- Because the atoms are neutral.
- Because the basis sets are too small.
- Because the distance is too large to compute.
X That is why a dispersion correction is added by hand in almost every modern calculation.
N Switch the pair to xenon. What is the measured well depth, in meV? || a:Pair := Xenon || Measured well depth (meV) || 24.376 || 4
X {a} meV, against 12.4 meV for argon. Dispersion is weak, and it holds molecular crystals together all the same.
K Dispersion is correlation at long range. If the method cannot see it, add it.
= FINAL
Q A calculation in a very large basis set still disagrees with experiment by 100 kJ/mol. What is the likely cause?
+ The correlation energy, which no basis set alone recovers.
- An error in the integrals.
- Relativistic effects.
- A failure of the self-consistent field.
X Basis-set error and correlation error are separate, and both have to be addressed.
Q Why can a single-determinant method not describe a breaking bond?
+ Two electrons separating onto two atoms need at least two determinants.
- Because the orbitals become degenerate.
- Because the basis set fails at long distance.
- It can, if the basis is large enough.
X The weight of the leading configuration is the warning sign to watch.
Q What does size consistency mean?
+ The energy of two distant fragments equals the sum of their separate energies.
- The cost of the calculation scales with the number of atoms.
- The basis set grows with the system.
- The error per electron is constant.
X Truncated configuration interaction fails this test; coupled cluster passes it.
Q Koopmans' theorem is unusually accurate for many molecules. Why?
+ Relaxation and correlation errors have opposite signs and partly cancel.
- Because orbital energies are observable.
- Because relaxation is negligible.
- Because correlation is negligible.
X Useful cancellation, not absent errors.
Q A density functional calculation of a molecular crystal gives no binding at all. What is missing?
+ Dispersion, which most functionals do not include.
- The zero-point energy.
- The basis set superposition error.
- Spin polarization.
X A dispersion correction is now standard practice for exactly this reason.
`);
