/* Theory, equations and reference keys: electrons in metals and bands. */
QSeq.notes(String.raw`
#drude-metal
In the model of Drude electrons are free particles that lose their direction after a mean time. A field then gives them a small drift speed and the law of Ohm follows. For light the electrons respond with a delay. Below the plasma frequency they screen the light and the metal reflects; above it the metal becomes transparent. Quantum theory changes the speed of the electrons but keeps the formula.
= σ_0 = \frac{n e^2τ}{m} || Conductivity
= ε(ω) = ε_∞-\frac{ω_p^2}{ω^2+iω/τ} || Response to light
= ω_p = \sqrt{\frac{n e^2}{ε_0m}} || Plasma frequency
@ drude1900 sommerfeld1928 johnson1972
? Resistance and reflected light, which give density and collision time.
+ Two parameters describe conduction from direct current to infrared light.
+ Explains transparent conductors.
- The colour of copper and gold comes from bound electrons and is missing.
- It cannot tell why some solids are insulators.
#nearly-free-electrons
A weak periodic potential hardly disturbs most electrons. But at the edge of the Brillouin zone the wave and its reflection have the same energy. They combine to two standing waves, one with the charge at the atoms and one between them. Their energies differ by twice the matching component of the potential. This is the band gap.
= E = \frac{ħ^2k^2}{2m}, \quad |k⟩ ↔ |k+G⟩ || Free electrons mixed by the lattice
= E_± = \frac{E_1+E_2}{2}±\sqrt{\frac{(E_1-E_2)^2}{4}+|V_G|^2} || Two waves near the zone edge
= E_{gap} = 2|V_G| || Gap at the zone edge
@ bloch1929 cohen1966 ashcroft1976
? Gaps in the energies of electrons, for example by photoemission.
+ Shows with two waves where gaps come from.
+ Works surprisingly well for simple metals.
- Tightly bound electrons need the opposite starting point.
- Interaction between electrons enters only through the mean potential.
#square-lattice-bands
In a layer of atoms each electron can hop to its neighbours, which makes a band. The states are filled up to the Fermi energy, and the border of the filled region is the Fermi surface. At half filling it is a diamond for nearest neighbour hopping. Where the band has a saddle, the density of states becomes very large. Diagonal hopping bends the Fermi surface, as seen in copper oxides.
= E(\vec{k}) = -2t(cos k_xa+cos k_ya)-4t' cos k_xa cos k_ya || Band energy
= \vec{v} = \frac{1}{ħ}∇_kE || Velocity of an electron
= n = \frac{2}{N}\sum_kf(E_k-μ) || Filling fixes the chemical potential
@ vanhove1953 damascelli2003 ashcroft1976
? Energy and direction of electrons knocked out by light.
+ Energies and directions can be compared with experiments directly.
+ Shows how a hole surface replaces an electron surface.
- One band and no interaction between the electrons.
- Strong interaction can make a half-filled layer an insulator.
#density-of-states
Electrons that are confined to a thin layer keep only discrete energies across it. Along the layer they stay free, and each level adds a constant density of states. A wire gives a spike at each level that falls with the inverse square root, a dot gives single lines. Lasers and detectors use this, because many states sit at one energy.
= g_3(E) = \frac{1}{2π^2}(\frac{2m}{ħ^2})^{3/2}\sqrt{E} || Bulk crystal
= g_2(E) = \frac{m}{πħ^2}\sum_iΘ(E-E_i) || Layer: equal steps
= g_1(E) = \frac{1}{πħ}\sum_i\sqrt{\frac{2m}{E-E_i}} || Wire: spikes
@ dingle1974 davies1997 ashcroft1976
? Steps or lines in the absorption of light, or in tunnelling.
+ All four shapes use the same mass and size.
+ The step of a layer does not depend on its thickness.
- Walls are taken as infinitely high.
- The attraction between electron and hole changes measured spectra.
#metal-heat-capacity
A classical gas of electrons would add 3/2 of the Boltzmann constant for each particle. The measured value is a hundred times smaller, as only electrons close to the Fermi energy find empty states. Their share grows with the temperature. A plot of C/T against T² gives a straight line, whose axis section counts the states at the Fermi energy. In some compounds the electrons behave as if they were a thousand times heavier.
= C = γT+βT^3 || Electrons and lattice
= γ = \frac{π^2}{3}k_B^2g(E_F) || Free electrons near the Fermi energy
= β = \frac{12π^4}{5}\frac{R}{Θ_D^3} || Vibrations at low temperature
@ sommerfeld1928 stewart1984 andres1975
? Heat needed to warm a crystal at a few kelvin.
+ Gives the density of states without a model of the bands.
+ Heavy electrons are seen at once.
- Vibrations and interaction both raise the effective mass.
- The simple law for the lattice fails above about one fiftieth of the Debye temperature.
#quantum-oscillations
In a magnetic field electrons run around the Fermi surface, and only orbits with certain areas are allowed. When the field changes, one level after another crosses the Fermi energy. Magnetization and resistance then swing with a constant period in 1/B. The frequency is the area of the largest or smallest cross section. The fading with temperature gives the mass, the fading with field the purity.
= F = \frac{ħ}{2πe}A_k || Onsager relation
= M ∝ R_TR_D sin(\frac{2πF}{B}+φ) || Oscillation
= R_T = \frac{X}{sinh X}, \quad X = \frac{2π^2k_BT m}{ħe B} || Thermal factor
= R_D = exp(-\frac{2π^2k_BT_Dm}{ħe B}) || Disorder factor
@ onsager1952 lifshitz1956 shoenberg1984
? Magnetization or resistance of a pure crystal in a slowly changing field.
+ The most exact way to measure a Fermi surface.
+ Mass and scattering time come from the same data.
- Needs very pure crystals, high fields and low temperature.
- Overtones and splitting by the spin are left out.
#conductance-steps
In a narrow opening the sideways motion of electrons is quantized like light in a fibre. Each allowed wave carries the same current for a given voltage, because its speed and its density of states cancel. The conductance is therefore the number of open waves times 2e²/h. A magnetic field splits the spins, and extra steps appear halfway. A smooth barrier gives sharp steps, heat washes them out.
= G = \frac{2e^2}{h}\sum_nT_n(E) || Landauer formula
= T_n(E) = \frac{1}{1+exp(-2π(E-E_n)/ħω_x)} || Saddle-shaped opening
= E_n = V_0+(n+\frac{1}{2})ħω_y || Edges of the waves
@ vanwees1988 wharam1988 buttiker1990 landauer1957
? The conductance while a gate voltage narrows the opening.
+ The height of the steps contains only constants of nature.
+ Shows directly that transport is a scattering problem.
- Needs an electron layer of high quality at low temperature.
- The extra feature near 0.7 of a step comes from interaction and is missing.
#anderson-localization
In a perfect crystal waves run without loss. With disorder the scattered waves interfere, and in one dimension they always cancel at large distance. Every state is then limited to a finite region, and the conductance falls exponentially with the length. Different samples differ strongly, so the logarithm of the conductance must be averaged. In three dimensions a transition from metal to insulator remains.
= Eψ_n = ε_nψ_n+ψ_{n+1}+ψ_{n-1} || Chain with random site energies
= ⟨ln T⟩ = -\frac{2N}{ξ} || Definition of the localization length
= ξ ≈ \frac{24(4-E^2)}{W^2} || Weak disorder
@ anderson1958 abrahams1979 kappus1981
? Transmission through many samples, also with light, sound or cold atoms.
+ The exact transfer matrix is used for every sample.
+ Agrees with the formula for weak disorder.
- Interaction between electrons is not included.
- Inelastic collisions in real wires break the interference.
#topological-chain
The chain has pairs of atoms with two alternating bonds. If the stronger bond lies between the pairs, the two atoms at the ends are left over and hold a state at zero energy. A whole number tells the two cases apart: how often a vector turns around the origin when the wave vector runs through the zone. It cannot change without closing the gap. That is why weak disorder of the bonds does not remove the end states.
= H = \sum_n v|n,A⟩⟨n,B|+w|n+1,A⟩⟨n,B|+\text{h.c.} || Alternating bonds
= E = ±\sqrt{v^2+w^2+2v w cos k} || Two bands
= ν = \frac{1}{2π}\int_0^{2π}\frac{dφ_k}{dk}dk || Winding number
@ su1979 hasan2010 asboth2016
? The density of states at the end of the chain.
+ The simplest model of a topological phase.
+ End states appear in the calculation without being put in.
- Site disorder breaks the protecting symmetry and moves the energies.
- In real polymers the bonds also change with the charge.
#hofstadter-butterfly
A magnetic field gives an electron a phase on its way around a lattice cell. If the flux through the cell is the fraction p/q of a flux quantum, the band splits into q smaller bands. The gaps form a pattern that repeats at every scale. In each gap the Hall conductance is a whole number. With normal crystals the field needed would be enormous, but layers with a long period reach it.
= E ψ_m = ψ_{m+1}+ψ_{m-1}+2 cos(2πα m-k_y)ψ_m || Harper equation
= α = \frac{B a^2}{h/e} = \frac{p}{q} || Flux through one cell
= n a^2 = t α+s || Gaps: t gives the Hall conductance
@ hofstadter1976 harper1955 dean2013 thouless1982
? Gaps in the conductance of a layer against field and density.
+ The whole picture follows from one line of algebra.
+ Gives the same numbers as the quantum Hall effect.
- One simple band on a square lattice.
- Disorder and interaction hide the fine details.
#kondo-effect
A magnetic atom in a metal flips the spins of electrons that hit it. The chance of such collisions grows logarithmically on cooling, against the usual trend, and the resistance has a minimum. Below the Kondo temperature the electrons form a common singlet with the atom, its magnetism disappears and the resistance levels off. This temperature depends exponentially on the coupling. The same effect is seen in quantum dots.
= T_K ≈ \frac{D}{k_B}\sqrt{g}e^{-1/g}, \quad g = Jρ || Kondo temperature
= ρ(T) = aT^5+c ρ_0f(T/T_K) || Phonons and magnetic atoms
= f = (1+(2^{1/s}-1)\frac{T^2}{T_K^2})^{-s}, \quad s = 0.225 || Fit to exact calculations
@ kondo1964 hewson1993 goldhaber1998 dehaas1934
? The resistance of a dilute alloy at low temperature.
+ Shows a system whose interaction grows on cooling.
+ One curve describes all alloys with spin ½.
- The curve is a fit, not a calculation of the many-electron state.
- At higher concentrations the atoms also interact with each other.
`);
