/* Theory, equations and reference keys: angular momentum and atoms. */
QSeq.notes(String.raw`
#rigid-rotor
The angular momentum of a rotating molecule is quantized, and each level J has 2J + 1 states. Molecules with a dipole moment absorb microwaves with ΔJ = 1; molecules without one can be studied by Raman scattering with ΔJ = 2. In molecules with two equal nuclei the exchange symmetry ties the nuclear spin to even or odd J.
= E_J = B J(J+1)-D J^2(J+1)^2 || Rotational levels with centrifugal stretching
= B = \frac{ħ}{4πc I} || Rotational constant for the moment of inertia I
= P_J ∝ g_J(2J+1)e^{-E_J/k T} || Population with the nuclear spin weight g
@ dennison herzberg
? The rotational lines of a molecule and their intensities.
+ Gives bond lengths with very high precision.
+ The intensities give the temperature of a gas.
- Works only for small molecules in the gas phase.
- Vibration changes the rotational constant slightly.
#spherical-harmonics
The functions Y are the common eigenfunctions of L² and L_{z}. They describe the angular part of every state in a central field. l − |m| nodes lie on cones around the z axis, and the real forms have |m| nodal planes through this axis. The length of L is always larger than its largest projection.
= L^2 Y = ħ^2 l(l+1)Y || Square of the angular momentum
= L_z Y = ħm Y || Projection on the z axis
= Y(θ,φ) = N P(cos θ)e^{i mφ} || Form with the associated Legendre function P
@ condon wignerbook
? The directions in which a state with given l and m is likely to be found.
+ One set of functions for atoms, molecules and scattering.
+ The nodes can be counted directly.
- The choice of the z axis is arbitrary without a field.
- The pictures of real orbitals mix states with +m and −m.
#hydrogen-radial
In the Coulomb field of a nucleus, the angular part separates and leaves a radial equation with a centrifugal term. The energy depends only on n. For the same n, states with small l come closer to the nucleus, and only s states have a finite density there.
= E_n = -\frac{Z^2 R}{n^2} || Energy with the Rydberg energy R = 13.606 eV
= P(r) = r^2 R_{nl}(r)^2 || Probability to find the electron at the distance r
= ⟨r⟩ = \frac{a_0}{2Z}[3n^2-l(l+1)] || Mean distance
= |ψ(0)|^2 = \frac{Z^3}{πn^3a_0^3} || Density at the nucleus for s states
@ schrodinger pauli
? The distance of the electron from the nucleus.
+ Exact solution that all of atomic physics builds on.
+ The density at the nucleus sets the isotropic hyperfine coupling.
- Exact only for one electron.
- Relativity matters for heavy nuclei.
#hydrogen-orbitals
An orbital is the wavefunction of one electron. Its square gives the probability density. An orbital has n − 1 nodes in total: spheres from the radial part, and cones or planes from the angular part. The shape does not turn or move in time, because the state is stationary.
= ψ_{n l m} = R_{nl}(r)Y_{lm}(θ,φ) || Product form
= ψ_c = \frac{ψ_{+m}+(-1)^mψ_{-m}}{\sqrt 2} || Real combination that gives lobes along an axis
= N_r = n-l-1 || Number of spherical nodes
@ schrodinger stodolna
? The shape, the sign and the nodes of an orbital.
+ The nodes explain the order of the energies and chemical bonding.
+ The nodal structure has been imaged in experiments with hydrogen.
- Orbitals of atoms with many electrons are only approximate.
- A section does not show the full three-dimensional shape.
#hydrogen-spectrum
A jump between two levels emits a photon with the energy difference. The nucleus moves too, so the reduced mass enters. This small effect separates the lines of hydrogen and deuterium and led to the discovery of deuterium. A muon is 207 times heavier than an electron and comes much closer to the nucleus.
= \frac{1}{λ} = R_M Z^2(\frac{1}{n_1^2}-\frac{1}{n_2^2}) || Rydberg formula
= R_M = R_∞\frac{μ}{m_e} || Rydberg constant with the reduced mass
= μ = \frac{m M}{m+M} || Reduced mass
@ bohr urey pohl
? The wavelengths that a one-electron atom emits.
+ The most precisely tested spectra in physics.
+ Muonic atoms measure the size of the proton.
- Fine details need relativity and quantum electrodynamics.
- Air changes the wavelengths by about 0.03 %.
#fine-structure
The Dirac equation adds the change of the mass with speed, the spin–orbit coupling and a contact term for s states. All are of the order of α² relative to the Bohr energy. The energy depends only on n and j, so 2s and 2p with j = 1/2 stay equal until the Lamb shift is included.
= E_{nj} = E_n[1+\frac{(Zα)^2}{n^2}(\frac{n}{j+1/2}-\frac{3}{4})] || First order in α²
= ΔE ∝ Z^4 || Splitting against the nuclear charge
= α = \frac{e^2}{4πε_0ħc} ≈ \frac{1}{137} || Fine-structure constant
@ dirac lamb
? The small splitting of the hydrogen levels.
+ A direct test of relativistic quantum theory.
+ The Z⁴ law explains why heavy atoms have a strong spin–orbit coupling.
- High resolution is needed for light atoms.
- Atoms with many electrons need screened charges.
#stern-gerlach
A magnetic field that changes in space pulls on magnetic moments. A classical moment could have any direction and would give a smeared line. The experiment shows separate spots, one for each value of m. A second magnet turned by θ splits the selected beam again with probabilities that depend on θ.
= F_z = m g μ_B\frac{dB}{dz} || Force on an atom in the state m
= z = \frac{F_z}{M v^2}L(\frac{L}{2}+D) || Deflection for a magnet of length L and a drift D
= P_{+} = cos^{4j}(\frac{θ}{2}) || Share in the upper spot after the second magnet
@ gerlach frisch
? The number and the distance of the spots of an atomic beam.
+ Shows the quantization of angular momentum directly.
+ Selects one spin state for further experiments.
- Works for neutral atoms only; charged particles are bent too strongly.
- The speed distribution blurs the spots.
#angular-addition
Two angular momenta that interact are best described by their total. The total runs from the sum to the difference in steps of one. Clebsch–Gordan coefficients give the weight of each product state. The same rule produces singlets and triplets, hyperfine levels and atomic terms.
= |J M⟩ = \sum C_{m_1m_2}|m_1⟩|m_2⟩ || Expansion in product states with m₁ + m₂ = M
= J = j_1+j_2, …, |j_1-j_2| || Possible totals
= ⟨\vec J_1·\vec J_2⟩ = \frac{ħ^2}{2}[J(J+1)-j_1(j_1+1)-j_2(j_2+1)] || Energy pattern of a scalar coupling
@ condon wignerbook
? The probabilities of finding given projections in a state of fixed total.
+ One table serves every pair of angular momenta.
+ Gives selection rules and relative line strengths.
- Signs depend on the chosen convention.
- Three or more momenta need further coefficients.
#zeeman-effect
A weak field turns the total angular momentum J, and each level splits according to its Landé factor. When the field is stronger than the spin–orbit coupling, L and S turn separately. The program diagonalizes the full matrix, so it covers both limits and the range between them.
= H = A\vec L·\vec S+μ_B B(L_z+g_s S_z) || Hamiltonian
= g_J = 1+(g_s-1)\frac{J(J+1)-L(L+1)+S(S+1)}{2J(J+1)} || Landé factor
= E ≈ μ_B B(m_L+2m_S)+A m_L m_S || Strong field
@ zeeman paschen lande
? The splitting of atomic levels and lines in a magnetic field.
+ Measures magnetic fields on the Sun and in plasmas.
+ Gives the quantum numbers of unknown levels.
- Weak fields need a high resolution.
- Hyperfine structure adds more lines at low field.
#ring-flux
The magnetic flux inside a ring changes the phase of an electron on its way around, although the field at the electron may be zero. The energies are periodic in the flux with the period h/e. The ground state then carries a current that flows without a voltage.
= E_n = \frac{ħ^2}{2mr^2}(n+\frac{Φ}{Φ_0})^2 || Energy levels on the ring
= Φ_0 = \frac{h}{e} || Flux quantum
= I = -\frac{dE}{dΦ} || Persistent current
@ aharonov buttiker bleszynski
? The energy and the current of electrons in a ring with a magnetic flux.
+ Shows that potentials have a physical effect.
+ The current is an equilibrium property.
- Needs small rings and very low temperature.
- Disorder reduces the current in metals.
#landau-levels
In a strong field, electrons in a plane move on cyclotron orbits with quantized energy. Each level holds one electron per flux quantum. The Fermi energy jumps when a level is filled, which causes oscillations of many properties and the quantum Hall effect.
= E_n = ħω_c(n+\frac{1}{2})±\frac{1}{2}gμ_B B, ω_c = \frac{e B}{m} || Levels with spin splitting
= n_B = \frac{e B}{h} || States per area in one level
= ν = \frac{n}{n_B} || Filling factor
= R_H = \frac{h}{νe^2} || Hall resistance
@ landau klitzing
? The energy levels, the filling and the Hall resistance of a two-dimensional electron gas.
+ The Hall plateaus define the resistance standard.
+ Oscillations give the density and the mass of the electrons.
- Needs clean samples, low temperature and high field.
- The plateaus themselves need disorder, which is not calculated here.
`);
