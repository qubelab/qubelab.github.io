/* Theory, equations and reference keys: superconductivity. */
QSeq.notes(String.raw`
#critical-field
The superconducting state has a lower free energy than the normal metal. To push a magnetic field out costs energy as well. When this cost equals the gain, superconductivity breaks down. The curve of the critical field therefore gives all thermal quantities: the difference in entropy, the latent heat and the jump of the heat capacity. A wire is also limited by the field of its own current.
= B_c(T) = B_0(1-\frac{T^2}{T_c^2}) || Measured law
= G_n-G_s = \frac{B_c^2}{2μ_0} || Energy gained per volume
= ΔC = \frac{T_c}{μ_0}(\frac{dB_c}{dT})^2 || Jump at the transition
= I_c = \frac{2πr B_c}{μ_0} || Current of a wire (rule of Silsbee)
@ meissner1933 gorter1934 tinkham2004
? The field at which resistance returns or the magnetization breaks down.
+ Connects magnetic and thermal measurements without a microscopic theory.
+ Works for all superconductors of type I.
- The parabola is a good approximation, not an exact law.
- Alloys of type II have two critical fields instead.
#field-penetration
The equations of London say that the current in a superconductor follows the vector potential. Together with Maxwell's equations this makes any field fade exponentially from the surface. The length depends on the density of superconducting electrons. It grows on warming and becomes infinite at the transition. In a film thinner than this length the field passes nearly unchanged, and the film survives in much higher fields.
= ∇^2B = \frac{B}{λ^2} || London equation
= λ = \sqrt{\frac{m}{μ_0n_se^2}} || Penetration depth
= B(x) = B_0\frac{cosh(x/λ)}{cosh(d/2λ)} || Slab in a parallel field
= λ(T) = \frac{λ_0}{\sqrt{1-(T/T_c)^4}} || Two-fluid law
@ london1935 meissner1933 tinkham2004
? The change of a microwave or radio frequency on cooling, or slow muons and neutrons.
+ Simple mathematics with one length.
+ Shows field and current together.
- In clean metals of type I the current responds over a longer distance.
- The temperature law is empirical and fails for gaps with nodes.
#energy-gap
A weak attraction binds electrons of opposite momentum and spin to pairs. All pairs share one quantum state, and breaking one costs twice the gap. The theory of Bardeen, Cooper and Schrieffer gives the gap for every temperature from one equation. In units of the transition temperature the results are the same for all materials with weak coupling. At the transition the heat capacity jumps.
= \frac{1}{N V} = \int_0^{ħω_D}\frac{tanh(E/2k_BT)}{E}dξ, \quad E = \sqrt{ξ^2+Δ^2} || Gap equation
= 2Δ_0 = 3.53k_BT_c || Universal ratio
= \frac{ΔC}{γT_c} = 1.43 || Universal jump
@ bardeen1957 muhlschlegel1959 tinkham2004
? The gap by tunnelling or far infrared light, and the heat capacity.
+ Universal numbers can be tested without fitting.
+ The full temperature curve comes from one equation.
- Strong coupling, as in lead, gives larger ratios.
- The same gap in all directions is assumed.
#transition-temperature
An electron pulls the positive ions together, and the slow ions still attract a second electron later. This delay allows a net attraction although electrons repel each other. The formula of McMillan, improved by Allen and Dynes, connects the coupling, the frequency of the vibrations and the repulsion. A heavier isotope vibrates more slowly and lowers the transition temperature. Compounds rich in hydrogen, the lightest atom, reach more than 200 K under high pressure.
= T_c = \frac{f_1ω}{1.2} exp(-\frac{1.04(1+λ)}{λ-μ^*(1+0.62λ)}) || McMillan, Allen and Dynes (ω in kelvin)
= f_1 = (1+(\frac{λ}{2.46(1+3.8μ^*)})^{3/2})^{1/3} || Strong coupling
= α = -\frac{d ln T_c}{d ln M} || Isotope exponent, 1/2 for simple metals
@ mcmillan1968 allen1975 maxwell1950 drozdov2015
? The transition temperature for different isotopes and pressures.
+ Estimates many metals within some ten per cent.
+ Explains why the isotope effect is often weaker than one half.
- Not valid for copper oxides and other unconventional materials.
- The repulsion is usually fitted, not calculated.
#tunnel-spectrum
A thin insulating barrier lets single electrons through. From a normal metal they can only enter a superconductor where states exist. The conductance at low temperature is therefore a picture of the density of states, with zero in the gap and a peak at its edge. Between two superconductors the current jumps at the sum of both gaps. At finite temperature the picture is blurred.
= N(E) = Re\frac{E-iΓ}{\sqrt{(E-iΓ)^2-Δ^2}} || Density of states with broadening
= I = \frac{1}{eR}\int N(E)(f(E-e V)-f(E))dE || Current from a normal metal
= e V = Δ_1+Δ_2 || Jump between two superconductors
@ giaever1960 dynes1978 tinkham2004
? Current and conductance against voltage, also with a tip that scans the surface.
+ The most direct view of the gap.
+ Small features show the vibrations that bind the pairs.
- Sees only the surface within a coherence length.
- The current of pairs at zero voltage is left out.
#andreev-reflection
At a clean contact an electron with energy inside the gap cannot enter alone. It forms a pair with a second electron and a hole flies back. Two charges are transferred, so the conductance doubles. A barrier suppresses this and brings back the tunnel spectrum. In a magnet many electrons find no partner of opposite spin, and the conductance falls. This measures the spin polarisation.
= A = \frac{Δ^2}{E^2+(Δ^2-E^2)(1+2Z^2)^2} || Chance of a hole for energy inside the gap
= \frac{G}{G_n} = (1+Z^2)(1+A-B) || Conductance
= \frac{G(0)}{G_n} = 2(1-P) || Clean contact with a magnet
@ blonder1982 soulen1998 tinkham2004
? Conductance of a small contact at low temperature.
+ Covers everything from clean contact to tunnel junction.
+ Measures the polarisation without a magnetic field.
- Strength of the barrier and polarisation can be confused in fits.
- The contact must be smaller than the free path.
#flux-quantization
All pairs are described by one wave, and this wave must fit to itself around a ring. The flux together with the current is therefore quantized in units of h/2e. The factor two was the proof for pairs. In a thin cylinder a current must flow unless the flux is a whole number of quanta. It costs energy and lowers the transition temperature, which swings with the field.
= Φ_0 = \frac{h}{2e} = 2.0678×10^{-15} \text{ Wb} || Flux quantum
= \frac{ΔT_c}{T_c} = \frac{ξ_0^2}{R^2}(\frac{Φ}{Φ_0}-n)^2 || Thin cylinder
= \frac{ΔT_c}{T_c} = \frac{π^2}{3}(\frac{w ξ_0B}{Φ_0})^2 || Background from the thickness of the wall
@ deaver1961 doll1961 little1962
? The resistance in the middle of the transition while the field is swept.
+ Shows a quantum effect on a ring that can be seen in a microscope.
+ The period gives the charge of the pairs.
- Very thin and even walls are needed.
- The shape of the transition is a simple curve here.
#two-types
Two lengths meet at a border between normal and superconducting metal. The density of pairs recovers over the coherence length, the field fades over the penetration depth. If the first is longer, the border costs energy and the metal avoids it. If the second is longer, the border gains energy, and the field enters in as many threads as possible. The change happens at a ratio of 1/√2.
= κ = \frac{λ}{ξ} || Ginzburg–Landau parameter
= \frac{f''}{κ^2} = f^3-f+a^2f, \quad a'' = f^2a || Equations across the border (lengths in λ)
= δ = 0 \text{ at } κ = \frac{1}{\sqrt{2}} || Border without energy
@ abrikosov1957 landau1935 tinkham2004
? Magnetization against field: a sudden fall or a gradual one.
+ The equations are solved in full, without an assumed shape.
+ One number sorts all superconductors.
- Strictly valid only near the transition temperature.
- Some clean materials near the limit behave in a mixed way.
#vortex-lattice
In a type II superconductor each vortex has a normal core and a ring of currents. Vortices repel each other and arrange in a triangular lattice. Its spacing depends only on the field. A current pushes the vortices sideways, and their motion causes resistance. Defects hold them in place, which makes strong magnets possible.
= a = (\frac{4}{3})^{1/4}\sqrt{\frac{Φ_0}{B}} || Distance in the triangular lattice
= B_{c2} = \frac{Φ_0}{2πξ^2} || Cores touch
= B_{c1} = \frac{Φ_0}{4πλ^2}(ln κ+0.5) || First vortex enters
= J_c = \frac{F_p}{B} || Critical current from pinning
@ abrikosov1957 essmann1967 hess1989 brandt2003
? Vortices decorated with iron powder, or seen with a tunnelling microscope or neutrons.
+ Length scales and critical fields follow from two numbers.
+ The picture of the field can be compared with measurements.
- The solution uses a simplified core.
- Defects distort the real lattice.
#josephson-junction
Pairs can tunnel through a thin barrier without any voltage. The current depends on the phase difference of both sides. With a voltage the phase turns, and the current oscillates with 484 MHz for each microvolt. A real junction also has a resistance and a capacitance, and it behaves like a ball on a wavy slope. If the ball is heavy, it keeps rolling when the slope is made flat again, and the curve shows hysteresis.
= I = I_c sin φ || First Josephson relation
= \frac{dφ}{dt} = \frac{2e}{ħ}V || Second Josephson relation
= \frac{V}{R} = \sqrt{I^2-I_c^2} || Mean voltage without capacitance
= β_c = \frac{2πI_cR^2C}{Φ_0} || Weight of the ball
@ josephson1962 stewart1968 mccumber1968
? Current against voltage at low temperature.
+ The full motion of the phase is calculated.
+ Same junctions serve in magnetic sensors and quantum computers.
- Noise and quantum tunnelling of the phase are not included.
- The resistance of a real junction depends on the voltage.
#shapiro-steps
Microwaves shake the phase of a junction. If the mean turning of the phase agrees with a whole number of microwave periods, the two lock together. The voltage then stays exactly constant over a range of currents. The ratio of voltage and frequency contains only constants of nature. Thousands of junctions in series realize the volt.
= V_n = n\frac{h f}{2e} || Voltage of the steps
= \frac{2e}{h} = 483597.848 \text{ GHz/V} || Josephson constant
= ΔI_n = 2I_c|J_n(\frac{2eV_{ac}}{h f})| || Width for a given microwave voltage
@ shapiro1963 hamilton2000 josephson1962
? Current against voltage under microwaves.
+ As exact as the frequency, one part in a billion or better.
+ The locking is calculated from the equation of motion.
- The simple formula for the width needs a high frequency.
- Junctions with capacitance can become chaotic.
#junction-diffraction
A field in the plane of a junction makes the phase change along its width. Currents at different places then flow in opposite directions and partly cancel. The largest total current is the size of a Fourier transform of the current density. An even junction gives the pattern of a single slit, two edges give that of a double slit. The pattern reveals currents along the edges.
= I_c(Φ) = I_0|\frac{sin(πΦ/Φ_0)}{πΦ/Φ_0}| || Even current
= I_c(Φ) = |\int j(x)e^{2πiΦx/(Φ_0w)}dx| || Any distribution
= λ_J = \sqrt{\frac{Φ_0}{2πμ_0j_cd}} || Limit for the width
@ rowell1963 dynes1971 hart2014
? The critical current while a small field is swept.
+ Proves that the current is carried by pairs.
+ Shows the distribution of the current without a microscope.
- Large junctions screen the field and the formula fails.
- The phase of the pattern is lost, so the picture is not unique.
`);
