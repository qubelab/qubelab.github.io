/* Theory, equations and reference keys: one-dimensional systems. */
QSeq.notes(String.raw`
#infinite-well
The wavefunction must vanish at the walls, so only whole numbers of half waves fit into the box. A single level is stationary. A sum of two levels has a probability density that moves back and forth with the frequency of the energy difference.
= E_n = \frac{n^2π^2ħ^2}{2mL^2} || Energy levels
= ψ_n = \sqrt{\frac{2}{L}}sin(\frac{nπx}{L}) || Wavefunctions
= T = \frac{h}{E_k-E_n} || Period of the motion of two mixed levels
@ schrodinger dingle
? The energy levels of a trapped particle and the motion of a mixed state.
+ Simple formulas for the size effect in small systems.
+ Good first estimate for dyes and nanocrystals.
- Walls of infinite height do not exist.
- Interactions between electrons are missing.
#finite-well
In a well of finite depth the wave continues into the wall and falls off exponentially. This lowers all levels compared with hard walls. A one-dimensional well always holds at least one state, however shallow it is.
= z tan z = \sqrt{z_0^2-z^2}, -z cot z = \sqrt{z_0^2-z^2} || Conditions for even and odd states
= z_0 = \frac{L}{2ħ}\sqrt{2mV_0} || Strength of the well
= κ = \frac{\sqrt{2m(V_0-E)}}{ħ} || Decay constant inside the wall
@ schrodinger dingle
? The number and energies of the states that a layer of finite depth can hold.
+ Describes semiconductor quantum wells well.
+ Shows how far a state leaks out.
- One mass is used in both materials.
- Strain and band mixing are ignored.
#harmonic-oscillator
Near its minimum every smooth potential looks like a parabola, so the oscillator describes molecular vibrations, light modes and phonons. The levels are equally spaced, and the lowest one lies half a quantum above the minimum because of the uncertainty relation.
= E_n = ħω(n+\frac{1}{2}) || Energy levels
= ω = \sqrt{\frac{k}{m}} || Angular frequency for a force constant k
= Δx Δp = ħ(n+\frac{1}{2}) || Uncertainty product
= P_n = (1-e^{-x})e^{-n x}, x = \frac{ħω}{k T} || Thermal population
@ schrodinger heisenberg
? The energy levels and the probability density of a vibration.
+ Exact solution with simple numbers.
+ Force constants follow directly from infrared spectra.
- Real bonds are not perfect parabolas and can break.
- Overtones are forbidden in this model but appear in real spectra.
#coherent-state
Glauber's coherent states are displaced copies of the ground state. They follow the classical path and keep their width, and the number of quanta has a Poisson distribution. If the width differs from that of the ground state, it oscillates at twice the frequency; such squeezed states have less noise in one variable.
= ⟨x⟩ = x_0 cos ωt || Motion of the centre
= P_n = e^{-\bar n}\frac{\bar n^n}{n!} || Number distribution of a coherent state
= Δx(t)^2 = \frac{ħ}{2mω}(s^2 cos^2 ωt+\frac{sin^2 ωt}{s^2}) || Width of a squeezed state
@ glauber walls
? The mean position, the width and the number of quanta of an oscillator.
+ Coherent states describe laser light.
+ Squeezed light improves gravitational wave detectors.
- Loss quickly removes the squeezing.
- The simple formulas hold only for a perfect parabola.
#barrier-tunnelling
Inside a barrier the wave does not stop but falls off exponentially. If the barrier is thin, a small part reaches the other side. Above the barrier the particle is partly reflected, which is also impossible in classical physics.
= T = [1+\frac{V_0^2 sinh^2(κd)}{4E(V_0-E)}]^{-1} || Transmission for E < V₀
= T ≈ 16\frac{E}{V_0}(1-\frac{E}{V_0})e^{-2κd} || Thick barrier
= κ = \frac{\sqrt{2m(V_0-E)}}{ħ} || Decay constant
@ fowler gurney binnig
? The probability that a particle passes a barrier that is higher than its energy.
+ Extremely sensitive to the distance, which gives atomic resolution in microscopes.
+ Explains alpha decay and field emission.
- Real barriers are not rectangular.
- Interactions and scattering in the barrier are neglected.
#resonant-tunnelling
Waves reflected between two barriers interfere. At certain energies all reflections cancel and the transmission of a symmetric structure reaches one, as in an optical Fabry–Pérot etalon. The width of the resonance is given by the time the particle stays in the well.
= T(E) ≈ T_p\frac{Γ^2/4}{(E-E_0)^2+Γ^2/4} || Transmission near a resonance
= T_p = \frac{4Γ_1Γ_2}{(Γ_1+Γ_2)^2} || Peak value for the widths of both barriers
= τ = \frac{ħ}{Γ} || Time in the well
@ tsuesaki changesaki
? The transmission of a double barrier at each energy.
+ Sharp energy filter for electrons.
+ Used in very fast diodes.
- Unequal barriers lower the peak.
- Scattering in the well broadens the resonance.
#packet-scattering
A moving packet contains a range of energies, and each part is transmitted with its own probability. The result is the plane-wave transmission averaged over the packet. The simulation splits each time step into a potential part and a kinetic part, which a Fourier transform makes simple.
= ψ(t+Δt) = e^{-i V Δt/2ħ}e^{-i K Δt/ħ}e^{-i V Δt/2ħ}ψ(t) || Split-operator step for the kinetic part K and the potential V
= T = \int |φ(k)|^2 T(k)dk || Transmitted part of a packet
@ feit tannor
? The probability that a moving packet passes an obstacle.
+ Shows the time order of reflection and transmission.
+ Works for every potential shape.
- Needs a fine grid at high energy.
- A narrow packet has a wide energy range, so sharp resonances are smeared out.
#double-well
Each level of a single well becomes a pair when a second equal well is near: a symmetric and an antisymmetric state. A particle placed in one well is a sum of both and swings to the other side. A small asymmetry stops the tunnelling when it exceeds the splitting.
= |L⟩ = \frac{|0⟩+|1⟩}{\sqrt 2} || State in the left well
= t_c = \frac{h}{2Δ} || Time to cross for a splitting Δ
= Δ ∝ ħω exp(-\frac{1}{ħ}\int |p|dx) || Splitting falls exponentially with the barrier
@ hund swalen
? The tiny splitting of the levels and the time to cross the barrier.
+ Explains the inversion of ammonia, the basis of the first maser.
+ Splittings are measured very precisely with microwaves.
- The splitting is extremely sensitive to the shape of the barrier.
- One coordinate cannot describe large molecules.
#morse-oscillator
Morse's potential rises steeply at short distance and levels off at the dissociation energy. The Schrödinger equation can be solved exactly. The spacing of the levels decreases linearly, so the number of bound states is finite, and overtones become allowed.
= V(r) = D(1-e^{-a(r-r_e)})^2 || Morse potential
= G(n) = ω(n+\frac{1}{2})-ωx(n+\frac{1}{2})^2 || Levels in wavenumbers
= D = \frac{ω^2}{4ωx} || Depth of the well
@ morse
? The vibrational levels up to the breaking of a bond.
+ Two spectroscopic constants give the whole curve.
+ Describes overtones and bond stretching.
- Overestimates the dissociation energy of most molecules.
- The long-range attraction has the wrong form.
#kronig-penney
In a periodic potential the wave changes only by a phase factor from cell to cell. Solutions exist only where the right side of the condition lies between −1 and 1. The allowed energies form bands, and electrons at the band edge move as if they had another mass.
= ψ(x+a) = e^{i k a}ψ(x) || Bloch's theorem
= cos k a = cosh(κb)cos(qw)+\frac{κ^2-q^2}{2qκ}sinh(κb)sin(qw) || Condition for the bands below the barrier height
= \frac{1}{m^*} = \frac{1}{ħ^2}\frac{d^2E}{dk^2} || Effective mass
@ bloch kronig
? The allowed energy bands and gaps of a periodic structure.
+ Shows with one formula why insulators exist.
+ Also describes superlattices and photonic crystals.
- Real crystals are three-dimensional.
- Interactions between electrons are missing.
#quantum-bouncer
A neutron above a mirror feels a linear potential and a hard floor. The solutions are Airy functions, and the energies follow from their zeros. The lowest states have a size of some ten micrometres, which was measured with a movable absorber above the mirror.
= -\frac{ħ^2}{2m}\frac{d^2ψ}{dz^2}+m g zψ = Eψ || Schrödinger equation with gravity
= E_n = m g l a_n, l = (\frac{ħ^2}{2m^2g})^{1/3} || Energies from the zeros −a of the Airy function
= E_n ≈ m g l[\frac{3π}{2}(n-\frac{1}{4})]^{2/3} || WKB estimate
@ nesvizhevsky jenke
? The heights and energies of slow neutrons that bounce on a mirror.
+ Shows quantum states in the gravity field of the Earth.
+ Tests gravity at micrometre distances.
- Needs extremely slow neutrons and long counting times.
- The absorber itself disturbs the states.
`);
