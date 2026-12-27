/* Theory, equations and reference keys: many particles and entanglement. */
QSeq.notes(String.raw`
#identical-particles
Identical particles cannot be labelled. Exchanging them must leave all probabilities unchanged, so the wavefunction keeps its sign for bosons or changes it for fermions. The antisymmetric function is zero when both positions agree. Two fermions can therefore never share one state.
= Ψ_{±} = \frac{φ_a(x_1)φ_b(x_2)±φ_b(x_1)φ_a(x_2)}{\sqrt 2} || Symmetric (bosons) and antisymmetric (fermions) states
= ⟨(x_1-x_2)^2⟩_{±} = D∓2|⟨a|x|b⟩|^2 || Mean squared distance, D for distinguishable particles
@ paulispin diracqm hbt
? The probability of finding two identical particles close together.
+ Explains the periodic table and the stability of matter.
+ Bunching and antibunching are measured with cold atoms.
- Interactions are left out here.
- The effect needs overlapping wavefunctions.
#helium-atom
The repulsion of the electrons prevents an exact solution. First-order perturbation theory is already within about 5 % of the measured energy. A trial function with a reduced nuclear charge takes the screening into account. In excited states the exchange integral K separates the singlet from the triplet, although the repulsion does not depend on the spin.
= H = \sum_{i=1}^2(-\frac{1}{2}∇_i^2-\frac{Z}{r_i})+\frac{1}{r_{12}} || Hamiltonian in atomic units
= E(ζ) = ζ^2-2Zζ+\frac{5}{8}ζ || Mean energy of the trial function
= ζ = Z-\frac{5}{16} || Best effective charge
= E_{±} = E_0+J±K || Singlet and triplet of an excited configuration
@ hylleraas pekeris heisenberghe
? The ground state energy and the singlet–triplet gap of a two-electron atom.
+ The simplest case of electron repulsion and exchange.
+ Accurate reference values are known.
- The simple function misses the correlation of the electrons.
- First-order exchange is too large for helium.
#fermi-gas
The valence electrons of a metal are treated as free particles in a box. Each momentum state holds two electrons, so the states are filled up to the Fermi energy of some electronvolts. Only electrons within k_BT of this edge can take up heat, which explains the small electronic heat capacity.
= E_F = \frac{ħ^2}{2m}(3π^2n)^{2/3} || Fermi energy
= f(E) = \frac{1}{e^{(E-μ)/k T}+1} || Fermi–Dirac distribution
= γ = \frac{π^2}{2}\frac{R}{T_F} || Coefficient of the electronic heat capacity per mole
@ sommerfeld fermi
? The energies of the electrons in a metal and their share of the heat capacity.
+ One number, the density, gives many properties.
+ Also describes white dwarf stars and nuclei.
- The lattice and the interactions are missing.
- Fails for insulators and transition metals.
#heisenberg-chain
Exchange between neighbours couples the spins. In the ferromagnet the state with all spins parallel is exact. In the antiferromagnet, the state with alternating spins is not an eigenstate; quantum fluctuations lower the energy and leave correlations that fall off slowly. The program finds all levels of a short chain.
= H = J\sum_i(S_i^x S_{i+1}^x+S_i^y S_{i+1}^y+ΔS_i^z S_{i+1}^z) || Hamiltonian
= \frac{E_0}{N J} = \frac{1}{4}-ln 2 || Infinite antiferromagnetic chain
= χ = \frac{g^2μ_B^2⟨M^2⟩}{k T} || Susceptibility from the fluctuations of the total spin
@ bethe bonner
? The energy, the correlations and the magnetic susceptibility of a row of spins.
+ Gives the exchange coupling from susceptibility data.
+ Exact for the chosen length.
- The effort grows as 2ᴺ.
- Short chains differ from long ones at low temperature.
#hubbard-dimer
Two sites with two electrons are the smallest model of a chemical bond with repulsion. For small U the electrons fill a molecular orbital. For large U one electron stays on each site, and a virtual jump of an electron gives an antiferromagnetic coupling. Molecular orbital theory alone fails in this range.
= H = -t\sum_σ (c_{1σ}^†c_{2σ}+c_{2σ}^†c_{1σ})+U\sum_i n_{i↑}n_{i↓} || Hamiltonian
= E_S = \frac{U-\sqrt{U^2+16t^2}}{2} || Singlet ground state for equal sites
= J ≈ \frac{4t^2}{U} || Exchange splitting for strong repulsion
@ hubbard anderson
? The exchange splitting and the double occupation of a two-electron bond.
+ Solved exactly, and still shows strong correlation.
+ Explains the exchange in biradicals and copper dimers.
- Only one orbital per site.
- Ferromagnetic direct exchange is not included.
#bell-test
Bell showed that all theories with local hidden variables obey an inequality. In the form of Clauser, Horne, Shimony and Holt the combination S of four correlations cannot exceed 2. Entangled pairs reach 2√2. Experiments without the known loopholes confirm the quantum value.
= S = E(a,b)-E(a,b')+E(a',b)+E(a',b') || Combination of the four settings
= |S| ≤ 2 || Limit for local theories
= E(a,b) = V cos 2(a-b) || Correlation of polarized photon pairs with the visibility V
= S_{max} = 2\sqrt 2 V || Best quantum value
@ bell chsh aspect hensen
? The correlation of measurement results on two separated particles.
+ Needs no model of the source.
+ Certifies entanglement and secret keys.
- Low detector efficiency opens a loophole.
- A result below 2 does not prove that the pairs are not entangled.
#entanglement-dynamics
An interaction that depends on both systems gives each state of A a different effect on B. The pair stays in a pure state, but A alone loses its phase. The entropy of one part measures the entanglement of a pure pair. For mixed states the negativity is used.
= H = \frac{πħJ}{2}σ_z⊗σ_z || Ising coupling
= ρ_A = Tr_B|Ψ⟩⟨Ψ| || State of one part
= S_A = -Tr(ρ_A log_2 ρ_A) || Entanglement entropy of a pure pair
= N = \sum_i |λ_i^{-}| || Negativity from the negative eigenvalues of the partial transpose
@ schrodingercat vidal
? The entanglement that an interaction creates in time.
+ The same interaction is the two-qubit gate of a quantum computer.
+ Shows why contact with surroundings looks like decoherence.
- Needs both systems in superpositions at the start.
- The entropy alone cannot separate entanglement from noise.
#quantum-eraser
A partner photon stores which path was taken, and the interference disappears. If the partner is measured so that the path can no longer be known, the photons can be sorted into two groups with opposite fringes. Without the results of the partner, the groups cannot be separated.
= V_0 = |⟨m_1|m_2⟩| || Visibility for the marker states of both paths
= P_{±}(φ) = \frac{1±cos φ}{4} || Joint probabilities with an analyser at 45°
= P_{+}+P_{-} = \frac{1}{2} || Sum without fringes
@ scully kim walborn
? The interference of photons sorted by the result of their partners.
+ Shows that the lost fringes are a matter of correlation.
+ The order of the two measurements does not matter.
- Needs coincidence counting and many pairs.
- Cannot send a signal, although it is often described that way.
#cat-state
The superposition of two coherent states has an interference pattern with negative values in the Wigner function. A classical mixture has two hills and nothing between them. Losing a single photon changes the parity, so the pattern disappears faster the larger the distance is.
= |C_{±}⟩ = \frac{|α⟩±|-α⟩}{\sqrt{2(1±e^{-2|α|^2})}} || Even and odd cat states
= C = e^{-2|α|^2 l} || Fringe contrast after losing the share l of the energy
= W(0) = \frac{⟨(-1)^n⟩}{π} || The centre of the Wigner function measures the parity
@ schrodingercat wigner deleglise
? The interference pattern in phase space that proves a superposition.
+ Negative values cannot come from a classical mixture.
+ Cat states can store protected quantum information.
- Extremely sensitive to loss.
- A full measurement of the pattern needs many equal states.
`);
