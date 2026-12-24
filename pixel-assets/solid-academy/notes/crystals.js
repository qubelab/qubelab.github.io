/* Theory, equations and reference keys: crystals and lattice vibrations. */
QSeq.notes(String.raw`
#reciprocal-lattice
Only certain plane waves have the same phase at every point of a crystal. Their wave vectors form a lattice of their own, the reciprocal lattice. A long side of the real cell gives a short side of the reciprocal one. X-rays are reflected when the change of their wave vector is a point of this lattice. The Brillouin zone holds all points that are closer to the origin than to any other lattice point, and every wave of the crystal can be described inside it.
= \vec{a}_i·\vec{b}_j = 2πδ_{ij} || Definition
= A_{zone} = \frac{(2π)^2}{A_{cell}} || Areas of zone and cell
= \vec{k}'-\vec{k} = \vec{G} || Condition for diffraction
@ ewald1921 bragg1913 ashcroft1976
? The positions of diffraction spots, which are the points of the reciprocal lattice.
+ One picture explains diffraction, electron bands and phonons.
+ The zone is found from the lattice alone.
- Only layers are drawn, real crystals need a third direction.
- The brightness of the spots depends on the atoms in the cell, which are left out.
#madelung-constant
In an ionic crystal every ion attracts its neighbours and repels the next ones. The sum over all ions converges so slowly that its value depends on the order in which ions are added. Growing neutral blocks, or the method of Ewald, give the true value. A steep repulsion keeps the ions apart, so that the crystal settles at the distance with the lowest energy.
= U(r) = -\frac{Mz^2e^2}{4πε_0r}+\frac{B}{r^n} || Energy of a pair in the crystal
= U_0 = -\frac{Mz^2e^2}{4πε_0r_0}(1-\frac{1}{n}) || Energy at the best distance
= M = -\sum_{i≠0}\frac{(±1)}{r_i/r_0} || Madelung constant
@ madelung1918 ewald1921b evjen1932 borwein1985
? The lattice energy, from heats of formation in a Born–Haber cycle.
+ One number for each structure describes the attraction.
+ The energy agrees with experiment within a few per cent.
- Bonds with shared electrons are not described.
- The steepness of the repulsion must come from the compressibility.
#crystal-vacancies
Taking an atom out of a crystal costs about one electronvolt. But there are many places where it can be missing, and this disorder lowers the free energy. A small share of empty places is therefore always present. An atom next to a vacancy can jump into it, and this is how atoms move in a solid metal. Both steps need energy, and the two energies add up.
= c = exp(S_f/k_B) exp(-E_f/k_BT) || Share of empty places
= D = f a^2ν_0 c exp(-E_m/k_BT) || Diffusion of the atoms
= L = \sqrt{6Dt} || Typical distance after a time
@ simmons1963 mehrer2007 ashcroft1976
? Length and lattice spacing of a hot crystal: their difference counts the vacancies.
+ Explains why diffusion in solids is so sensitive to temperature.
+ Measured concentrations are reproduced with two numbers.
- Pairs of vacancies near the melting point are ignored.
- Grain boundaries can carry atoms much faster.
#lattice-vibrations
The atoms of a crystal are coupled like masses on springs, so vibrations travel as waves. With two different atoms in the cell there are two branches. In the acoustic branch neighbours move together at long wavelengths, and the slope is the speed of sound. In the optical branch they move against each other. If the ions carry charges, infrared light can drive this motion.
= ω^2 = C(\frac{1}{m_1}+\frac{1}{m_2})±C\sqrt{(\frac{1}{m_1}+\frac{1}{m_2})^2-\frac{4 sin^2(q a/2)}{m_1m_2}} || Both branches
= v = a\sqrt{\frac{C}{2(m_1+m_2)}} || Speed of sound
= ω_{opt}(0) = \sqrt{2C(\frac{1}{m_1}+\frac{1}{m_2})} || Highest optical frequency
@ bornhuang1954 brillouin1953 brockhouse1958
? The frequency for each wave vector, with inelastic scattering of neutrons.
+ Shows sound, optical phonons and the gap between them.
+ All quantities follow from two masses and one spring.
- Springs reach only the next neighbour.
- Electric forces between ions, which split the optical branch, are missing.
#phonon-density
Heat capacity and many other properties need only the number of vibrations in each frequency interval. At low frequency it grows with the square of the frequency in a crystal, linearly in a layer, and is constant in a chain. Where a branch is flat the density has an edge or a peak, named after Van Hove. The model of Debye replaces the true curve by a smooth one that ends at a sharp limit.
= g(ω) = \sum_qδ(ω-ω_q) || Density of vibrations
= g_D(ω) = \frac{9Nω^2}{ω_D^3} || Debye model in three dimensions
= C_V = \int g(ω)k_B\frac{x^2e^x}{(e^x-1)^2}dω, \quad x = \frac{ħω}{k_BT} || Heat capacity
@ debye1912 vanhove1953 bornhuang1954
? The density of vibrations from neutron or nuclear resonant scattering.
+ Shows how the dimension shapes a density.
+ The heat capacity can be compared with the Debye model.
- One spring constant and one direction of motion are used.
- Real crystals have several branches with their own edges.
#impurity-vibration
A light atom on the same springs wants to swing faster than the crystal allows. Its vibration cannot travel away and stays bound near the atom. Its frequency lies above the band, and the amplitude falls exponentially with the distance. A heavy atom instead gives a broad resonance inside the band. Infrared spectra show such lines, and the shift with the isotope proves which atom moves.
= ε = 1-\frac{M'}{M} || Relative difference of the masses
= ω_{loc} = \frac{ω_{max}}{\sqrt{1-ε^2}} || Local vibration of a chain, equal springs
= u_n = u_0(-1)^n(\frac{1-ε}{1+ε})^{|n|} || Amplitude in the chain
@ montroll1955 barker1975 bornhuang1954
? Sharp infrared lines above the highest frequency of the pure crystal.
+ The numerical result agrees with an exact formula.
+ Isotopes identify the atom that vibrates.
- In a real crystal the atom must be lighter by a certain amount before the mode splits off.
- Motion in three directions is not included.
#thermal-displacement
Atoms move even at zero temperature, because a quantum oscillator cannot be at rest. On warming the mean square displacement grows in proportion to the temperature. This weakens the sharp reflections of X-rays but does not broaden them. Lindemann noticed that crystals melt when the swing reaches a fixed fraction of the distance between neighbours, roughly one tenth.
= ⟨u^2⟩ = \frac{9ħ^2}{M k_BΘ}(\frac{1}{4}+\frac{T^2}{Θ^2}\int_0^{Θ/T}\frac{x}{e^x-1}dx) || Mean square displacement, Debye model
= I = I_0 exp(-2B\frac{sin^2 θ}{λ^2}), \quad B = \frac{8π^2}{3}⟨u^2⟩ || Loss of intensity
= \sqrt{⟨u^2⟩} ≈ 0.1d || Rule of Lindemann for melting
@ debye1913 waller1923 lindemann1910
? The fall of the diffraction intensity with temperature.
+ One parameter, the Debye temperature, gives the displacement.
+ The motion at zero temperature is included.
- Lindemann's rule is an observation, not a theory of melting.
- The Debye temperature itself falls on warming.
#thermal-expansion
In a symmetric potential the mean position would not depend on the amplitude. The repulsion between atoms is steeper than the attraction, so a stronger vibration moves the mean outwards. Grüneisen connected the expansion with the heat capacity: both vanish at low temperature together. His parameter tells how much the vibrations slow down when the crystal is stretched.
= α_V = \frac{γC_V}{K V} || Law of Grüneisen
= γ = -\frac{d ln ω}{d ln V} || Grüneisen parameter
= ⟨x⟩ ≈ \frac{3k_BT}{4aD} || Mean shift of a Morse bond
@ gruneisen1912 girifalco1959 ashcroft1976
? The length of a rod, with an interferometer or from the lattice spacing.
+ Connects expansion, heat capacity and stiffness.
+ The low temperature limit comes out correctly.
- One parameter for all vibrations is an average.
- Some materials shrink on warming because of sideways motion, which is not covered.
#heat-conduction
Phonons carry heat until they are scattered. In a cold crystal they fly from wall to wall, and the conductivity rises with the third power of the temperature. In a warm crystal they collide with each other, and only collisions that involve a reciprocal lattice vector reduce the flow. In between there is a peak, whose height depends on the purity. Even a mixture of isotopes scatters phonons.
= κ = \frac{1}{3}C v ℓ || Conductivity of a gas of phonons
= \frac{1}{τ} = \frac{v}{L}+Aω^4+Bω^2T e^{-C/T} || Boundary, isotopes and phonons
= κ = \frac{k_B^4T^3}{2π^2ħ^3v}\int_0^{Θ/T}τ\frac{x^4e^x}{(e^x-1)^2}dx || Callaway model
@ callaway1959 holland1963 glassbrenner1964 inyushkin2018
? The temperature drop along a bar with a known flow of heat.
+ Covers five powers of ten in size with one set of parameters.
+ Shows why thin films and wires conduct poorly.
- The strengths are fitted to silicon and hold only there.
- The two directions of vibration are described by one mean speed.
#crystal-slip
To shift one half of a crystal over the other, all bonds would have to break at once. Measured strengths are a thousand times lower. The reason is the dislocation: the misfit is limited to a narrow region that moves step by step. In the model of Frenkel and Kontorova a chain of atoms lies on a wavy substrate. The stiffer the chain, the wider the misfit, and the easier it moves.
= E = \sum_n\frac{K}{2}(x_{n+1}-x_n-a)^2+\frac{V}{2}(1-cos\frac{2πx_n}{a}) || Energy of the chain
= x(n) = \frac{2a}{π} arctan \, e^{n/w}, \quad w = \frac{a}{2π}\sqrt{\frac{2K}{V}} || Shape of a wide misfit
= E_k = \frac{2a}{π}\sqrt{2K V} || Its energy
@ peierls1940 taylor1934 peyrard1983 braun1998
? The force needed to move the misfit by one lattice spacing.
+ The barrier is calculated exactly for the discrete chain.
+ Also describes friction between surfaces and adsorbed layers.
- One dimension only, without the long-range strain of a real dislocation.
- Heat, which helps the misfit over small barriers, is not included.
`);
