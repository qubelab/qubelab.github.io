/* Theory, equations and reference keys: magnetic coils, shields and field sensors. */
QSeq.notes(String.raw`
#current-loop
The law of Biot and Savart adds the field of all pieces of a wire. On the axis of a ring the sum is simple. Elsewhere it leads to elliptic integrals. Far away only the product of current and area counts, the magnetic moment, and the field falls with the third power of the distance.
= \vec B = \frac{μ_0I}{4π}\int\frac{\text{d}\vec l×\vec r}{r^3} || Law of Biot and Savart
= B_z = \frac{μ_0N I R^2}{2(R^2+z^2)^{3/2}} || Field on the axis of a ring
= B_z → \frac{μ_0m}{2πz^3},  m = NIπR^2 || Dipole field far away on the axis
@ jackson simpsonloop
? The field of a ring at any point.
+ Exact formula without numerical integration.
+ Any coil with a round shape is a sum of such rings.
- The field at the wire itself needs the real wire thickness.
- Nearby iron changes everything.
#helmholtz-coil
The field of one ring bends down on both sides of its maximum, and has a turning point at half a radius. Two rings placed at one radius from each other meet at these turning points. The second derivative vanishes, so the field stays flat over a large part of the volume. More rings cancel higher derivatives too.
= B = (\frac{4}{5})^{3/2}\frac{μ_0NI}{R} || Field in the centre of a Helmholtz pair
= \frac{B(z)}{B(0)} ≈ 1-\frac{144}{125}(\frac{z}{R})^4 || Deviation along the axis
@ jackson barker franzen
? The strength and evenness of the field of two, three or four rings.
+ Open access from all sides.
+ The field follows from geometry and current alone.
- Weak field for a given power.
- Position errors of the rings reduce the evenness quickly.
#solenoid
Inside a long coil the fields of all turns add up, outside they nearly cancel. The field in the centre depends on the current per length, not on the radius. The end of the coil has half of this field. Layers with more wire increase the field, but also the heat.
= B = \frac{μ_0NI}{l} || Infinitely long coil
= B_z = \frac{μ_0J}{2}[F(\frac{l}{2}-z)+F(\frac{l}{2}+z)],  F(u) = u\text{ ln}\frac{b+\sqrt{b^2+u^2}}{a+\sqrt{a^2+u^2}} || Thick winding from the radius a to b
= P ∝ \frac{B^2a}{λ} || Power for the filling factor λ of the winding
@ jackson montgomery wheeler
? The field on the axis and around a real winding with several layers.
+ Highest field for a given power without iron.
+ Superconducting solenoids need no power at all for a constant field.
- Access only through the ends.
- Heat limits copper coils without strong water cooling to a few tenths of a tesla.
#gradient-coil
Two rings with opposite currents cancel each other in the middle and give a field that grows linearly with position. At a distance of √3 radii the third derivative vanishes as well. In such a gradient, spins at different places precess at different frequencies, so that the spectrum is a picture of the sample along the gradient.
= G = 0.641\frac{μ_0NI}{R^2} || Gradient of a Maxwell pair
= f(z) = \frac{γ}{2π}(B_0+Gz) || Resonance frequency at the position z
= Δz = \frac{2πΔν}{γG} || Resolution for the line width Δν
@ lauterbur turnergrad jackson
? The field gradient of a coil pair and the picture of a sample in one direction.
+ Position is encoded without moving parts.
+ Pulsed gradients also measure diffusion and select signals.
- Strong gradients need high currents and fast switching.
- Only linear near the centre.
#electromagnet
Iron has a much larger permeability than air, so nearly the whole magnetic voltage of the winding drops across the small gap. The field is then the ampere-turns divided by the gap. Near two tesla all magnetic moments of the iron are aligned. Beyond that, the iron helps no more.
= NI = \frac{Bg}{μ_0}+H_{\text{Fe}}l || Ampere's law around the yoke with the gap g
= B ≈ \frac{μ_0NI}{g} || Iron far from saturation
= B = μ_0H+\frac{B_sH}{H+H_0} || Simple curve of the iron used here
@ jackson jilesatherton bozorth
? The field in the gap of a magnet against the current.
+ A few amperes give more than one tesla.
+ Good access to the sample from the side.
- Limited to about two tesla.
- Hysteresis: the field depends on the history and must be measured.
#skin-effect
A changing current makes a changing field, which drives eddy currents against it in the middle of the wire. The current is pushed to the surface. The thickness of the layer falls with the root of the frequency, so a thicker wire helps less and less. The same effect makes metal boxes good shields for high frequencies.
= δ = \sqrt{\frac{ρ}{πfμ_0}} || Skin depth
= \frac{J(r)}{J(a)} = \frac{J_0(kr)}{J_0(ka)},  k = \frac{1-i}{δ} || Current density in a round wire
= R ≈ \frac{ρl}{2πaδ} || Resistance for a thin skin
@ wheelerskin jackson pozar
? The resistance of a wire and the current inside it against frequency.
+ Thin silver layers are enough for good microwave parts.
+ Stranded wire (litz) reduces the loss below about one megahertz.
- Raises the noise of high-frequency coils.
- Rough surfaces add further loss.
#magnetic-shielding
Field lines prefer a material with high permeability and run through the wall instead of the inside. One shell weakens the field in proportion to its permeability and thickness. Several shells with air between them multiply their effects, which is far better than one thick wall.
= S ≈ \frac{μ_rt}{2R} || Long cylinder across the field, one thin shell
= S ≈ \frac{2}{3}\frac{μ_rt}{R} || Sphere, one thin shell
= S ≈ S_1S_2(1-\frac{R_1^2}{R_2^2}) || Two cylinders with the radii R_1 < R_2
@ mager sumner altarev
? The field that is left inside closed magnetic shells.
+ Works for constant fields, where copper fails.
+ Three shells reach a factor of a million.
- Mechanical stress and magnetization spoil the material.
- Openings and strong outside fields limit the effect.
#coil-driver
The voltage on a coil is its inductance times the change of the current. A fixed voltage therefore gives an exponential rise with the time constant L/R. A driver with spare voltage pushes the current up almost linearly and then reduces the voltage. The same voltage is needed in reverse to switch the coil off quickly.
= L\frac{dI}{dt}+RI = V(t) || Voltage balance of the coil
= I(t) = \frac{V}{R}(1-e^{-R t/L}) || Rise at a fixed voltage
= t ≈ \frac{LI}{V_{\text{max}}} || Rise with much spare voltage
@ horowitz turnergrad
? The current and the voltage of a coil during a field pulse.
+ A regulated driver needs only a few microseconds with the right voltage.
+ Fewer turns and more current give a faster coil with the same field.
- High voltages endanger insulation and transistors.
- Eddy currents in nearby metal delay the field itself.
#field-compensation
Each coil pair makes a field in one direction, and three currents can cancel any constant field. Coils are never exactly perpendicular, so a calibration matrix must be measured and inverted. A field sensor in a feedback loop also follows changes, as long as they are slower than the bandwidth of the loop.
= \vec B = \vec B_E+M\vec I || Field with the coil matrix M
= \vec I = -M^{-1}\vec B_E || Currents for zero field
= δB_{\text{left}} = \frac{δB}{|1+G(f)|} || Disturbance with the loop gain G
@ merritt brysfield jackson
? The remaining field in the centre of three coil pairs.
+ Any small field can be set in any direction.
+ Open access, unlike a closed shield.
- Field gradients of the building remain.
- The sensor must sit close to the sample but must not disturb it.
#hall-sensor
In a plate that carries a current, the magnetic force pushes the charges to one edge until the electric field balances it. The voltage is large when few charge carriers move fast, so semiconductors are used and not metals. Contacts that do not face each other exactly give an offset. Exchanging current and voltage contacts removes it.
= V_H = \frac{IB}{n q t} || Hall voltage of a plate of the thickness t
= \text{tan }θ = μB || Hall angle with the mobility μ
@ hall1879 popovic ripka
? A voltage proportional to the field through a thin plate.
+ Measures constant and alternating fields from microtesla to many tesla.
+ Tiny, cheap and shows the sign of the field.
- Offset and sensitivity change with temperature.
- Not sensitive enough for the magnetic fields of the body.
#fluxgate
A drive current magnetizes two halves of a soft core in opposite directions, so their signals cancel. An outer field helps one half and hinders the other. They saturate at different moments, and the sum contains a signal at twice the drive frequency. Its size and sign give the field.
= M(H) = M_s\text{ tanh}\frac{H}{H_s} || Simple curve of the soft core
= V = -N A\frac{d}{dt}[B(H_d+H_0)+B(-H_d+H_0)] || Voltage of the pick-up coil around both halves
= V_{2f} ∝ H_0 || Second harmonic for small fields
@ primdahl ripka gordonbrown
? The second harmonic of the pick-up voltage of a saturated core.
+ Resolves less than a nanotesla for constant fields.
+ Rugged: the standard sensor in satellites and compasses.
- Bandwidth limited to a few kilohertz.
- The drive field can disturb the sample.
#induction-coil
The voltage is the change of the flux through all turns. It grows with frequency, so the coil is excellent for radio waves and useless for constant fields. The resistance of the wire gives thermal noise. Capacitance between the turns makes a resonance above which the signal falls.
= V = 2πfN A B || Voltage of a coil in a field of the frequency f
= B_n = \frac{\sqrt{4k_BTR+e_n^2}}{2πf N A} || Smallest field per root hertz
= f_0 = \frac{1}{2π\sqrt{LC}} || Own resonance of the coil
@ tumanski ripka houltrichards
? The voltage of a coil in an alternating magnetic field.
+ Linear, simple and needs no power.
+ Reaches femtotesla with large coils.
- Blind for constant fields.
- Vibration in the Earth field looks like a signal.
#squid
The phase of a superconductor must fit into the ring, so the flux through it controls the current that the two junctions can carry. This current repeats with each flux quantum. With a constant bias current slightly above the critical one, the voltage follows the flux. Feedback keeps the flux constant and makes the reading linear.
= Φ_0 = \frac{h}{2e} = 2.068×10^{-15}\text{ Wb} || Flux quantum
= I_c = 2I_0|\text{cos}(π\frac{Φ}{Φ_0})| || Critical current for a small inductance
= V = \frac{R}{2}\sqrt{I_b^2-I_c^2(Φ)} || Voltage of junctions without capacitance
= ε = \frac{S_Φ}{2L} ≈ \frac{9k_BTL}{R} || Energy resolution at the best working point
@ josephson jaklevic tesche clarkesquid
? The voltage of a superconducting ring with two junctions against the magnetic flux.
+ Femtotesla sensitivity from constant fields to megahertz.
+ Measures the magnetic fields of brain and heart.
- Needs liquid helium or nitrogen.
- Shows only changes: the number of flux quanta is unknown.
`);
