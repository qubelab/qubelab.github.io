/* Theory, equations and reference keys: excited states and extended systems. */
QSeq.notes(String.raw`
#single-excitations
An excited state is a mixture of many single excitations. The matrix contains the orbital energy differences, the attraction between electron and hole, and an exchange term that acts only in singlets. The triplet therefore lies lower. The exchange term is small when the two orbitals occupy different regions, as in the n→π* state of formaldehyde.
= A_{ia,jb} = δ_{ij}δ_{ab}(ε_a-ε_i)+2(ia|jb)-(ij|ab) || Singlet matrix; the triplet has no exchange term 2(ia|jb)
= f = \frac{2}{3}ω|\vec μ_{0n}|^2 || Oscillator strength in atomic units
= ΔE_{ST}≈2K_{ia} || Gap between singlet and triplet
@ foresman dreuw walzl schreiber
? Excitation energies, intensities and the movement of charge.
+ Simple picture with orbitals for each state.
+ Same quality for many states at once.
- Energies are too high because correlation is missing.
- States with two excited electrons cannot be described.
#pi-electron-spectra
Pariser, Parr and Pople kept the π electrons of Hückel theory and added the repulsion between them. Benzene now shows its three bands: two weak ones and a strong one near 7 eV. Repulsion lowers the excited state far below the orbital gap. Longer molecules absorb at lower energy, which turns polyenes and acenes from colourless to orange.
= F_{ii} = \frac{1}{2}P_{ii}γ_{ii}+\sum_{j≠i}(P_{jj}-1)γ_{ij} || Diagonal elements, relative to a carbon atom
= F_{ij} = β_{ij}-\frac{1}{2}P_{ij}γ_{ij} || Off-diagonal elements
= γ_{ij} = \frac{e^2}{4πε_0(R_{ij}+a)},  a = \frac{e^2}{4πε_0γ_0} || Repulsion of Mataga and Nishimoto
@ pariser poplepi mataga platt
? The ultraviolet spectrum of a π-electron system.
+ Fast and surprisingly accurate for dyes.
+ Separates singlets from triplets.
- σ electrons and heteroatoms need extra parameters.
- Triplet energies come out too low, and hidden polyene states are missing.
#peierls-distortion
Peierls showed that a one-dimensional metal is unstable. Pairing the atoms opens a gap and lowers the filled states, and for small displacements this gain is always larger than the elastic cost. Su, Schrieffer and Heeger described polyacetylene in this way. Doping creates moving kinks between the two patterns of bonds, which carry charge.
= t_{n,n+1} = t_0+(-1)^n2αu || Resonance integrals of short and long bonds
= E_k = ±\sqrt{(2t_0cos ka)^2+(4αu sin ka)^2} || Bands of the chain
= E_g = 8αu || Band gap
@ peierls ssh heeger longuetsalem
? The energy, the band structure and the gap of a chain with alternating bonds.
+ Explains why plastics can be semiconductors.
+ A model for topological states at chain ends.
- Electron repulsion opens a gap too.
- Real chains are short, twisted and disordered.
#graphene-bands
Graphene has two atoms per cell and one p orbital on each. The two bands meet at the corners of the zone in cones, where the energy grows linearly with the wavevector. Electrons there behave like massless particles with a speed of about one three-hundredth of the speed of light. A difference between the two atoms opens a gap.
= E_± = ±t|f(\vec k)|,  f = \sum_{j=1}^3e^{i\vec k⋅\vec δ_j} || Bands without overlap
= E≈±ħv_F|\vec k-\vec K|,  v_F = \frac{3td}{2ħ} || Cone at the corner of the zone, bond length d
= g(E) = \frac{2|E|}{π(ħv_F)^2} || Density of states near the cone, per area
@ wallace castroneto novoselov reich
? The energy bands and the density of states of graphene.
+ Photoemission shows the cones directly.
+ One parameter describes most properties.
- The σ bands and layers below are left out.
- Repulsion between electrons raises the speed near the cone.
#nanotube-gap
A nanotube is a rolled strip of graphene. The wave around the tube must close on itself, so only certain lines of wavevectors remain. If a line passes through a cone, the tube is a metal; this happens when n − m is a multiple of three. All other tubes are semiconductors whose gap is inversely proportional to the diameter.
= \vec C_h = n\vec a_1+m\vec a_2 || Roll-up vector
= \vec k⋅\vec C_h = 2πq || Allowed waves around the tube
= n-m = 3p || Condition for a metal
= E_g≈\frac{2ta_{CC}}{d} || Gap of a semiconducting tube with the diameter d
@ iijima saito hamada wildoer
? The band gap and the density of states of a nanotube.
+ Two whole numbers fix the electronic properties.
+ Scanning tunnelling spectroscopy confirms the rule.
- Curvature opens small gaps in most metallic tubes.
- Real samples are mixtures of many kinds.
#ionic-covalent
The ground state of a salt molecule near equilibrium is ionic, but separated ions cost more energy than separated atoms. The two curves would cross at a distance that depends only on ionization energy and electron affinity. A coupling turns the crossing into a gap. Fast atoms jump over it, slow ones change their character.
= R_x = \frac{e^2}{4πε_0(I-A)} || Crossing distance
= E_± = \frac{V_i+V_c}{2}±\sqrt{\frac{(V_i-V_c)^2}{4}+W^2} || Energies of the two states
= P = exp(-\frac{2πW^2}{ħv|F_i-F_c|}) || Probability to jump from one curve to the other
@ pauling berry zewail landauzener
? The character of the bond and the outcome of the separation.
+ Femtosecond experiments show the crossing directly.
+ Explains the harpoon mechanism of alkali reactions.
- Two states are not enough for accurate energies.
- The coupling must come from a calculation or an experiment.
#core-levels
Inner electrons feel almost the full nuclear charge, so their energy grows with the square of the atomic number. Moseley used this rule to order the elements. The hole attracts all other electrons, which screens it within a femtosecond. Half an electron in the hole gives nearly the same energy as the difference of two calculations, as Slater showed.
= E_B = E(N-1)-E(N) || Binding energy
= E_B≈-ε_{1s}(\frac{1}{2}) || Transition state of Slater
= E_{Kα}≈\frac{3}{4}(Z-1)^2×13.6 \text{ eV} || Law of Moseley
@ moseley slatertransition siegbahn cardona
? The energy needed to remove a 1s electron and the X-ray line that follows.
+ Every element has its own energies, which allows chemical analysis.
+ Shifts of a few electronvolts show the chemical state.
- Local functionals treat the localized hole poorly.
- Relativity must be added from about sodium on.
#bands-from-orbitals
Two atoms give two levels, a crystal with N atoms gives N levels that lie so close together that they form a band. The width depends on the coupling and on the number of neighbours. In one dimension the states crowd at the band edges, in two dimensions in the middle. The filled part of the band binds the atoms together.
= E_k = -2t\sum_{i=1}^dcos k_ia || Band of a simple lattice in d dimensions
= E_j = -2t cos\frac{jπ}{N+1} || Levels of an open chain with N atoms
= W = 4dt || Width of the band
@ bloch hoffmann vanhove
? Levels, band width and density of states for growing numbers of atoms.
+ Connects molecules, clusters and solids.
+ The density of states can be measured by tunnelling.
- Electron repulsion can turn a half-filled band into an insulator.
- Real bands mix several kinds of orbitals.
`);
