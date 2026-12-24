/* Theory, equations and reference keys: potential surfaces, vibrations and reactions. */
QSeq.notes(String.raw`
#diatomic-constants
Nuclei are thousands of times heavier than electrons, so the electronic energy can be computed for fixed nuclei. It then serves as the potential in which the nuclei move. The second derivative at the minimum gives the harmonic wavenumber, the third and fourth derivatives the anharmonicity. Dunham's formulas connect them with the measured spectrum.
= ω_e = \frac{1}{2πc}\sqrt{\frac{k}{μ}} || Harmonic wavenumber
= G(v) = ω_e(v+\frac{1}{2})-ω_ex_e(v+\frac{1}{2})^2 || Vibrational levels
= V = a_0x^2(1+a_1x+a_2x^2),  x = \frac{r-r_e}{r_e} || Expansion of Dunham
= ω_ex_e = \frac{3}{2}B_e(\frac{5}{4}a_1^2-a_2) || Anharmonicity from the expansion
@ bornoppenheimer dunham huberherzberg
? Bond length, wavenumber and anharmonicity of a diatomic molecule.
+ Three numbers can be compared directly with spectra.
+ Isotopes need no new electronic calculation.
- Without correlation, bonds are too stiff.
- The expansion fails close to dissociation.
#geometry-optimization
A stable structure is a point where all forces vanish and the curvature is positive in every direction. Steepest descent follows the force but zigzags when directions have different stiffness. Quasi-Newton methods estimate the curvature from the change of the forces and need far fewer steps. Pulay's analytical forces made this practical.
= \vec x_{n+1} = \vec x_n-s\vec g_n || Steepest descent
= \vec x_{n+1} = \vec x_n-\mathbf H_n\vec g_n || Quasi-Newton step with an approximate inverse curvature
= \mathbf H_{n+1}(\vec g_{n+1}-\vec g_n) = \vec x_{n+1}-\vec x_n || Condition for the update
@ pulayforce broyden schlegel
? The path to the minimum and the number of steps.
+ Finds structures that are hard to measure.
+ Quasi-Newton steps converge quickly near the minimum.
- Finds only the nearest minimum.
- Flexible molecules have very many minima.
#normal-modes
Close to equilibrium the energy is a quadratic function of the displacements. After dividing by the square roots of the masses, the matrix of second derivatives has eigenvectors that vibrate independently. Its eigenvalues are the squared frequencies. The force constants do not depend on the isotope, so isotope shifts test the assignment of a spectrum.
= \bar H_{ij} = \frac{1}{\sqrt{m_im_j}}\frac{∂^2E}{∂x_i∂x_j} || Mass-weighted matrix of second derivatives
= \bar{\mathbf H}\vec q_k = ω_k^2\vec q_k || Normal modes
= E_0 = \frac{1}{2}\sum_kħω_k || Zero-point energy
@ wilsondc scottradom benedict
? The three vibrations of water for several isotopes.
+ Assigns infrared and Raman lines to motions.
+ Gives the zero-point energy and heat capacity.
- Anharmonicity is hidden in the scale factor.
- Large, soft motions are not harmonic.
#ammonia-inversion
The nitrogen atom of ammonia can sit on either side of the hydrogen plane. It tunnels through the barrier, so every vibrational level is split in two. The transition between the lowest pair lies at 24 GHz and drove the first maser. With heavier deuterium the splitting is fifteen times smaller. The barrier is a hard test for basis sets.
= Ψ_± = \frac{1}{\sqrt 2}(ψ_L±ψ_R) || States of the lowest pair
= ΔE≈\frac{ħω}{π}exp(-\frac{1}{ħ}\int\sqrt{2μ(V-E)}dh) || Splitting by tunnelling
@ dennison gordonmaser swalen
? The barrier, the shape and the splitting of the levels.
+ The splitting is known with extreme precision.
+ Very sensitive to the height and width of the barrier.
- One coordinate is only an approximation of the real motion.
- The calculated barrier needs d functions on nitrogen.
#internal-rotation
Ethane prefers the staggered form. The barrier of 12 kJ/mol was discovered when the measured entropy did not fit free rotation. It comes from the repulsion of filled orbitals and from a weak delocalization between the C–H bonds. Even a small basis set gives it well, because most errors cancel.
= V(φ) = \frac{V_3}{2}(1+cos 3φ) || Potential of ethane, zero in the staggered form
= -F\frac{d^2ψ}{dφ^2}+V(φ)ψ = Eψ,  F = \frac{ħ^2}{2I_r} || Torsional levels
= k = \frac{k_BT}{h}e^{-V_b/(R T)} || Estimate of the rate over a barrier
@ kemppitzer pitzerlipscomb hunt
? The energy, the levels and the distribution of a dihedral angle.
+ Small basis sets are often good enough.
+ The same function is used in force fields.
- Molecules with lone pairs need better basis sets.
- In real molecules bond lengths and angles relax during the rotation.
#reaction-surface
A reaction is a path over an energy landscape. London, Eyring, Polanyi and Sato built the first surface for H + H₂ from the curves of the three pairs. The highest point of the lowest path is the transition state. Classical trajectories show that energy above the barrier is not enough: the motion must also turn into the exit valley at the right moment.
= V = \sum_iQ_i-\sqrt{\frac{1}{2}\sum_{i<j}(J_i-J_j)^2} || Form of London, without the Sato factor
= Q±J ⟷ ^1E, ^3E || Coulomb and exchange parts from singlet and triplet curves
= m_i\ddot{\vec r}_i = -∇_iV || Classical motion of the nuclei
@ eyringpolanyi sato karplusporter schatz
? The path, the energy and the outcome of one collision.
+ Explains the role of vibration and collision energy.
+ Trajectories are easy to compute and to understand.
- Quantum tunnelling and zero-point energy are not in the motion.
- The formula is only a rough model of the true surface.
#isotope-effect
Hydrogen and deuterium have the same electronic energy but different zero-point energy. If the C–H stretch is lost in the transition state, the C–D bond must climb higher, and the rate falls by a factor of about seven at room temperature. Larger values, or a small ratio of prefactors, point to tunnelling.
= \frac{k_H}{k_D} = exp[\frac{hc}{2k_BT}(\bar ν_H-\bar ν_D)] || Zero-point effect for a lost stretch
= κ = 1+\frac{1}{24}(\frac{hν^‡}{k_BT})^2 || Tunnelling correction of Wigner
= \frac{k_H}{k_T} = (\frac{k_H}{k_D})^{1.44} || Rule of Swain and Schaad
@ bigeleisen eckart wignertunnel swain bell
? The ratio of the rates with light and heavy hydrogen.
+ Shows whether a bond to hydrogen breaks in the slow step.
+ Reveals tunnelling in enzymes.
- Several steps can hide the intrinsic effect.
- Simple tunnelling corrections fail for low temperature.
#jahn-teller
Jahn and Teller proved that a nonlinear molecule with a degenerate electronic state cannot keep its symmetry. A distortion splits the two states, and the gain is linear, while the cost is only quadratic. The lower surface looks like a Mexican hat; quadratic coupling adds three dents. On a path around the centre the electronic wave changes its sign.
= E_± = \frac{1}{2}Kρ^2±\sqrt{F^2ρ^2+2FGρ^3cos 3φ+G^2ρ^4} || Energy of the two surfaces
= E_{\text{JT}} = \frac{F^2}{2(K-2|G|)} || Energy gained by the distortion
= ρ_0 = \frac{F}{K-2|G|} || Size of the distortion
@ jahnteller longuet bersuker
? The shape of the two energy surfaces and the size of the distortion.
+ Explains the long bonds of copper(II) complexes.
+ The model needs only three parameters.
- Fast tunnelling between the dents can hide the distortion.
- In crystals neighbours couple and distort together.
#solvent-field
Onsager placed the molecule in a cavity of a uniform dielectric. The dipole polarizes the surroundings, and the reaction field acts back on the molecule. In quantum chemistry the field enters the Hartree–Fock equations and must be found together with the orbitals. Modern methods use cavities with the shape of the molecule.
= \vec R = \frac{2(ε-1)}{2ε+1}\frac{\vec μ}{a^3} || Reaction field of a point dipole
= F' = F+\vec R⋅\vec r || Field in the Fock operator, electron charge −1
= ΔG = ⟨Ψ|H_0|Ψ⟩-E_0-\frac{1}{2}\vec R⋅\vec μ || Free energy of solvation, electrostatic part
@ onsager tapia tomasi
? The dipole moment and the energy of a molecule in a solvent.
+ Costs hardly more than a calculation in vacuum.
+ Describes polar solvents well on average.
- Hydrogen bonds to single solvent molecules are missing.
- The result depends strongly on the size of the cavity.
#reaction-energy
Hartree–Fock theory loses the extra correlation energy of every new electron pair, so atomization energies are too small by hundreds of kJ/mol. In a reaction between closed-shell molecules the number of pairs stays the same and most of the error cancels. The best results come from reactions that keep every type of bond.
= ΔE = \sum_iν_iE_i || Energy of the reaction
= D_e = \sum_AE_A-E_{\text{molecule}} || Atomization energy
= ΔE_{\text{exp}} = ΔH_0-ΔE_{\text{ZPE}} || Measured value without zero-point vibration
@ hehreiso helgakerbook curtiss
? Reaction energies and atomization energies against experiment.
+ Clever reactions give good results with simple methods.
+ Shows which errors are systematic.
- Without cancellation the results are useless.
- Small basis sets can hide or enlarge the error of the method.
`);
