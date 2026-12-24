/* Theory, equations and reference keys: chemical bonds and molecular orbitals. */
QSeq.notes(String.raw`
#h2-plus
The molecular ion H₂⁺ has one electron, so no electron repulsion disturbs the picture. Adding the two hydrogen orbitals puts more density between the protons, subtracting them removes it. The energy gain needs overlap. A proper bond also needs orbitals that shrink towards the nuclei: with a free effective charge the model reaches 84 % of the true bond energy.
= ψ_± = \frac{a±b}{\sqrt{2(1±S)}} || Sum and difference of the two atomic orbitals
= E_± = \frac{H_{aa}±H_{ab}}{1±S}+\frac{1}{R} || Energy in atomic units
= S = e^{-w}(1+w+\frac{w^2}{3}),  w = ζR || Overlap of two 1s orbitals
@ burrau paulingh2 ruedenberg
? The energy and the electron density of H₂⁺ for each distance of the protons.
+ Exact results exist, so every approximation can be tested.
+ Shows bonding without electron repulsion.
- Two atomic orbitals cannot describe the polarization of the atoms.
- One-electron bonds are rare in chemistry.
#molecular-orbital-valence-bond
Molecular orbital theory puts both electrons into the bonding orbital. Multiplied out, this gives covalent and ionic structures with equal weight, which is wrong for a long bond. The Heitler–London function contains only the covalent part. Mixing the doubly excited configuration into the molecular orbital function, or ionic parts into the valence bond function, leads to the same final result.
= Ψ_{\text{MO}} = \frac{(a+b)(1)(a+b)(2)}{2(1+S)} || Molecular orbital function, space part
= Ψ_{\text{VB}} = \frac{a(1)b(2)+b(1)a(2)}{\sqrt{2(1+S^2)}} || Heitler–London function
= Ψ_{\text{CI}} = c_1|σ_g^2⟩-c_2|σ_u^2⟩ || Configuration interaction joins both pictures
@ heitlerlondon coulsonfischer kolos
? The energy of H₂ in two simple theories and in their common improvement.
+ Both theories meet once enough configurations are mixed.
+ The ionic share has a clear chemical meaning.
- The minimal basis set gives a wrong distance and a wrong depth.
- The share of structures depends on the chosen orbitals.
#diatomic-orbitals
Atomic orbitals of the same symmetry combine to σ and π molecular orbitals. Electrons fill them from below, two per orbital. In O₂ and B₂ the last two electrons enter a pair of equal π orbitals with parallel spins, so both molecules are magnetic. Oxygen's magnetism was an early success of molecular orbital theory.
= \text{BO} = \frac{n-n^*}{2} || Simple bond order from bonding and antibonding electrons
= B_{AB} = \sum_{μ∈A}\sum_{ν∈B}(\mathbf P \mathbf S)_{μν}(\mathbf P \mathbf S)_{νμ} || Bond order of Mayer, closed shells
= FC = SCε || Roothaan equations for the orbitals
@ mulliken lennardjones roothaan mayer
? Orbital energies, bond order, number of unpaired electrons and dipole moment.
+ One diagram explains bond strength and magnetism of a whole row.
+ Photoelectron spectra show the levels directly.
- Hartree–Fock swaps the two highest levels of N₂; the ionization of the σ orbital comes first in experiment.
- C₂ and F₂ need electron correlation for a good energy.
#huckel-molecules
For a flat conjugated molecule, Hückel kept only the π electrons, one energy α for each carbon and one coupling β for each bond. The connection of the atoms alone fixes orbitals, bond orders, charges and spin densities. Rings with 4n + 2 electrons gain energy; rings with 4n electrons do not. Azulene has a dipole although it is a hydrocarbon.
= H_{ij} = α_iδ_{ij}+β_{ij} || Hückel matrix
= p_{ij} = \sum_k n_kc_{ki}c_{kj} || Bond order between the atoms i and j
= q_i = \sum_k n_kc_{ki}^2 || Number of π electrons on atom i
= E_k = α+2β cos\frac{2πk}{N} || Levels of a ring with N atoms
@ huckel coulson streitwieser
? π levels, bond orders, charges and unpaired spin of conjugated molecules.
+ Can be solved by hand and still predicts trends well.
+ The same matrix describes graphene and nanotubes.
- Electron repulsion is left out, so singlets and triplets have the same energy.
- Charges in polar molecules come out too large.
#walsh-diagram
Bending a linear XH₂ molecule lowers one orbital strongly: the 3a₁ orbital changes from a pure p orbital to a mixture with s. If this orbital is filled, the molecule is bent. BeH₂ with four valence electrons is linear, CH₂ and water are bent. Triplet CH₂ has one electron there and is bent less.
= ε_i(θ)⟹E(θ) || The number of electrons in each orbital decides about the shape
= ψ_{3a_1} = c_1s+c_2p_z+c_3(h_1+h_2) || The orbital that drives the bending
@ walsh bender buenker
? Orbital energies and the total energy as a function of the bond angle.
+ Explains shapes with the number of electrons only.
+ Works for excited states and ions too.
- The sum of orbital energies is not the total energy.
- The small basis set gives angles that are too small.
#electron-density
The electron density can be measured by X-ray diffraction and determines all ground state properties. In a molecule it looks almost like overlapping spheres. Only the difference to free atoms shows the bond. Between two nuclei the density has a saddle, the bond critical point. A negative Laplacian there means that charge is gathered between the atoms.
= ρ(\vec r) = \sum_{μν}P_{μν}χ_μ(\vec r)χ_ν(\vec r) || Density from the density matrix
= Δρ = ρ-\sum_Aρ_A^{\text{atom}} || Deformation density
= ∇ρ(\vec r_c) = 0 || Bond critical point
@ bader coppens bes
? The electron density along a bond and its change against free atoms.
+ The density is an observable, unlike orbitals.
+ Separates shared from ionic bonds.
- The difference map depends on the chosen free atoms.
- Core electrons dominate the total density and hide the bond.
#population-analysis
Chemists like to give each atom a charge, but a molecule has no borders between atoms. Mulliken divides the overlap density equally, Löwdin first makes the orbitals orthogonal. Both depend on the basis set and can change wildly when diffuse functions are added. The dipole moment, in contrast, is an observable.
= q_A = Z_A-\sum_{μ∈A}(\mathbf P \mathbf S)_{μμ} || Mulliken charge
= q_A = Z_A-\sum_{μ∈A}(\mathbf S^{1/2}\mathbf P \mathbf S^{1/2})_{μμ} || Löwdin charge
= \vec μ = \sum_AZ_A\vec R_A-\int\vec r ρ(\vec r)dτ || Dipole moment in atomic units
@ mullikenpop lowdin mayer
? Atomic charges, bond order and dipole moment with four basis sets.
+ Costs nothing after a calculation.
+ Trends within one basis set are useful.
- Mulliken charges have no limit for large basis sets.
- Charges from different programs or methods must not be compared.
#localized-orbitals
The energy of a closed shell does not change when its filled orbitals are mixed. Foster and Boys chose the mixture whose orbital centres are as far apart as possible. The result looks like a chemical drawing, with cores, bonds and lone pairs. Double bonds appear as two bent, equal bonds.
= φ_i' = \sum_jU_{ij}φ_j,  \mathbf U^T\mathbf U = \mathbf 1 || Rotation among the filled orbitals
= \sum_i|⟨φ_i|\vec r|φ_i⟩|^2→\text{max} || Condition of Foster and Boys
@ fosterboys edmiston pipek
? The centres and shapes of the localized orbitals.
+ Connects delocalized theory with chemical intuition.
+ Makes calculations of large molecules faster.
- The choice of the condition is not unique.
- Aromatic rings have several equivalent solutions.
#molecular-symmetry
Every vibration belongs to a symmetry species of the point group. Counting the atoms that stay in place under each operation gives the species of all motions; translations and rotations are subtracted. A vibration is infrared active if it transforms like x, y or z, and Raman active if it transforms like a product of two of them.
= n_i = \frac{1}{h}\sum_RN_Rχ(R)χ_i(R) || How often a species occurs
= χ_{3N}(R) = N_{\text{stay}}(R)(±1+2 cos θ_R) || Character of all atomic motions
= Γ_{\text{vib}} = Γ_{3N}-Γ_{\text{trans}}-Γ_{\text{rot}} || Vibrations alone
@ wilsondc herzberg cotton
? The number of infrared and Raman lines expected for a given structure.
+ Needs no calculation of energies.
+ Tells possible structures apart by counting lines.
- Says nothing about frequencies and intensities.
- Overtones and combination bands add further weak lines.
`);
