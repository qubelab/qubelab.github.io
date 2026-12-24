/* Theory, equations and reference keys: magnetic and electric properties. */
QSeq.notes(String.raw`
#hyperfine-coupling
The isotropic coupling is proportional to the unpaired spin density exactly at the nucleus, so only orbitals with s character contribute. In planar π radicals the unpaired electron has a node there. Exchange still pushes spin into the bonds: electrons with parallel spin stay closer to the radical centre, and the hydrogen receives negative spin. HCO is different, because its orbital touches the hydrogen directly.
= A_{\text{iso}} = \frac{2}{3}μ_0g_eμ_Bg_Nμ_Nρ_s(0)\frac{1}{2S} || Fermi contact coupling in joules
= ρ_s = ρ_α-ρ_β || Spin density
= ρ_s^{\text{proj}}≈ρ_{\text{SOMO}}+\frac{1}{3}(ρ_s^{\text{UHF}}-ρ_{\text{SOMO}}) || Removal of the next spin state for a doublet
@ fermi mcconnell fessenden adrian chipman
? The isotropic hyperfine coupling of each nucleus in a radical.
+ Direct test of the calculated spin density.
+ Sign and size tell σ from π radicals.
- Needs a good density at the nucleus, which Gaussians do not have.
- Vibration changes the couplings by up to a few tenths of a millitesla.
#spin-density-aromatic
McConnell found that the coupling of a hydrogen on an aromatic ring is proportional to the spin on its carbon, with a constant near −2.5 mT. The squares of the Hückel orbital therefore predict the spectrum. McLachlan added the polarization of the filled orbitals, which gives negative spin density at some carbons, as measured by NMR.
= a_H = Qρ_C || Relation of McConnell
= ρ_i = c_{0i}^2 || Spin density of the singly filled orbital
= α_i' = α_i+2λc_{0i}^2β || Shifted energies in the method of McLachlan
@ mcconnell mclachlan tuttle carringtonrev
? The hyperfine pattern of an aromatic radical ion.
+ A small matrix explains a spectrum with many lines.
+ Works for large ring systems.
- The constant Q differs a little between cations and anions.
- Needs flat molecules without heavy atoms.
#g-values
A free electron has g = 2.0023. In a molecule spin–orbit coupling mixes a little orbital motion into the ground state. An electron that can jump into an empty orbital gives a smaller g, a hole that can move into a filled orbital gives a larger one. Which direction shows the largest shift tells the shape of the occupied orbital.
= g_i = g_e∓\frac{nλ}{Δ_i} || Second-order shift, minus for an electron and plus for a hole
= g_∥ = g_e+\frac{8k^2|ζ|}{Δ_{xy}},  g_⊥ = g_e+\frac{2k^2|ζ|}{Δ_{xz,yz}} || Copper(II) with the hole in x²−y²
= H = \sum_iε_i+ζ\vec l⋅\vec s+μ_B\vec B⋅(k\vec l+g_e\vec s) || Hamiltonian used here
@ pryce abragambleaney ballhausengray
? The principal g-values and the powder EPR spectrum of an ion.
+ Gives the ground state orbital from a simple spectrum.
+ Covalency can be estimated from the reduction of the shift.
- Perturbation theory fails when the partner state is close.
- Several parameters often fit the same two numbers.
#tanabe-sugano
In an octahedral field the five d orbitals split by Δ. The repulsion between the electrons, described by the Racah parameters B and C, competes with this splitting. Tanabe and Sugano plotted the energies in units of B, so one diagram serves all ions with the same number of electrons. The lines bend where states of equal symmetry repel each other.
= E(t_{2g}) = -\frac{2}{5}Δ,  E(e_g) = +\frac{3}{5}Δ || Orbital energies
= E(^4T_{2g})-E(^4A_{2g}) = Δ || First band of a d³ ion
= B = \frac{F^2}{49}-\frac{5F^4}{441},  C = \frac{35F^4}{441} || Racah parameters from Slater integrals
@ tanabesugano racah figgis jorgensen
? The energies of all d–d states and the positions of the bands.
+ Two parameters explain a complete spectrum.
+ The reduction of B measures covalency.
- Charge-transfer bands are not included.
- Lower symmetry splits the bands further.
#zero-field-splitting
Spin–orbit coupling connects the ground state with excited states of the d shell. In a distorted field the connections differ along the axis and in the plane, so the spin levels split. With negative D the spin prefers to point along the axis and must climb a barrier to turn around. This is the principle of molecular magnets.
= H = D[S_z^2-\frac{1}{3}S(S+1)]+E(S_x^2-S_y^2) || Spin Hamiltonian
= D = ζ^2(\frac{1}{Δ_⊥}-\frac{1}{Δ_∥}) || Estimate for nickel(II), from the energies of the partner states
= U = |D|S^2 || Barrier for whole spins and negative D
@ abragambleaney krzystek boca gatteschi
? The splitting D and the levels in a magnetic field.
+ Links the shape of a complex with its magnetism.
+ High-field EPR measures D very precisely.
- The sign of small splittings is hard to predict.
- Spin–spin coupling must be added for accurate values.
#exchange-coupling
The Pauli principle makes the space part of a triplet antisymmetric. If the two orbitals overlap, the singlet gains more energy and lies lower. The gap falls exponentially with the distance. Large molecules are treated with the broken-symmetry method: a calculation with opposite spins on the two centres gives J after a correction for the mixed spin.
= H = J\vec S_1⋅\vec S_2,  J = E_T-E_S || Convention used here
= J = \frac{2(E_{\text{HS}}-E_{\text{BS}})}{⟨S^2⟩_{\text{HS}}-⟨S^2⟩_{\text{BS}}} || Spin projection of Yamaguchi
= J≈1.64R^{5/2}e^{-2R} || Two hydrogen atoms at large distance, atomic units
@ noodleman yamaguchi herringflicker anderson
? The energy difference between triplet and singlet of a distant pair.
+ Two simple calculations give J even for large molecules.
+ Describes radical pairs, diradicals and metal clusters.
- J is a tiny difference of large energies.
- The result depends strongly on the density functional.
#spin-crossover
In some iron(II) complexes the ligand field nearly equals the pairing energy. Low temperature favours the low-spin state with its strong bonds, high temperature the high-spin state with its larger entropy. Molecules in a crystal feel the size of their neighbours. Above a critical cooperativity the change happens at once, at different temperatures for heating and cooling.
= ln\frac{1-γ}{γ} = \frac{ΔH+Γ(1-2γ)}{RT}-\frac{ΔS}{R} || Model of Slichter and Drickamer
= T_{1/2} = \frac{ΔH}{ΔS} || Switching temperature
= Γ > 2RT_{1/2} || Condition for hysteresis
= χT = \frac{1}{8}g^2S(S+1)γ || Spin-only value in cm³ K mol⁻¹, approximately
@ slichter gutlich kahn
? The magnetic susceptibility on heating and cooling.
+ A simple magnetic measurement gives enthalpy and entropy.
+ Hysteresis offers a molecular memory.
- The mean-field model ignores the structure of the crystal.
- Defects and grain size change real curves.
#ring-current
In a field at right angles to the ring, the π electrons of benzene circle and create their own small field. Above the ring it opposes the applied field, outside the ring it adds to it. Protons of aromatic rings therefore appear at higher shift than those of alkenes, while protons above a ring appear at lower shift.
= Δδ = -\frac{ne^2}{6πmc^2a}\sum_{\text{loops}}\frac{1}{\sqrt{(1+ρ)^2+z^2}}[K+\frac{1-ρ^2-z^2}{(1-ρ)^2+z^2}E] || Formula of Johnson and Bovey, Gaussian units
= k^2 = \frac{4ρ}{(1+ρ)^2+z^2} || Modulus of the elliptic integrals K and E
= Δδ∝\frac{1-3 cos^2θ}{r^3} || Far from the ring: field of a dipole, with the sign for the plane
@ pople johnsonbovey schleyer
? The change of the chemical shift around an aromatic molecule.
+ Shows the position of aromatic groups in proteins.
+ Widely used as a test of aromatic character.
- Equal ring currents in fused rings are an approximation.
- Other shielding effects are of similar size close to the ring.
#diamagnetic-shielding
A magnetic field makes the whole electron cloud rotate, and this current weakens the field at the nucleus. Lamb's formula needs only the mean of 1/r. Core electrons contribute most, but they hardly change between compounds. The chemical shift of carbon or fluorine comes mainly from excited states that the field mixes in, the paramagnetic part.
= σ_d = \frac{α^2}{3}⟨\sum_i\frac{1}{r_i}⟩ || Lamb formula in atomic units
= B_{\text{nucleus}} = (1-σ)B_0 || Field at the nucleus
= σ = σ_d+σ_p || Diamagnetic and paramagnetic part
@ lamb ramsey malli
? The shielding of the nucleus in a free atom or ion.
+ Exact for spherical atoms, without excited states.
+ Needed to turn measured frequencies into nuclear moments.
- Does not give chemical shifts of heavier nuclei.
- Relativity becomes important for heavy atoms.
#karplus-curve
The nuclear spins of two protons talk through the bonding electrons. Over three bonds the coupling is largest when the C–H bonds are parallel or opposite and smallest at a right angle, because it follows the overlap of the bonds. Karplus derived the curve from valence bond theory; constants are fitted to known structures.
= ^3J(φ) = A cos^2φ+B cos φ+C || Karplus equation
= J_{\text{obs}} = \sum_ip_iJ(φ_i) || Average over fast motions
@ karplus karplus63 vuister
? The coupling constant between two protons and the angle behind it.
+ Gives angles in solution without a crystal.
+ Averages contain information about motion.
- Up to four angles fit one coupling.
- Substituents change the constants.
#polarizability
In an electric field the electron cloud shifts and the energy falls with the square of the field. The dipole changes in proportion to the polarizability. A calculation adds the field to the Hamiltonian and compares the dipoles for both field directions. The outer, loosely bound part of the density responds most, so diffuse and polarization functions matter.
= μ(F) = μ_0+αF+\frac{1}{2}βF^2+… || Dipole in a field
= E(F) = E_0-μ_0F-\frac{1}{2}αF^2-… || Energy in a field
= α = \frac{μ(F)-μ(-F)}{2F} || Finite field formula
@ cohenroothaan buckingham maroulis
? The dipole moment and the polarizability of a molecule.
+ Works with every method that gives a dipole.
+ Leads to refractive index and dispersion forces.
- Small basis sets give values that are much too small.
- Very strong fields pull the electron away.
`);
