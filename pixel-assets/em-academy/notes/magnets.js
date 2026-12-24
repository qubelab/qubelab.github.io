/* Theory, equations and reference keys: magnets. */
QSeq.notes(String.raw`
#biot-savart
Each short piece of wire makes a small magnetic field that circles around it. The field of the whole wire is the sum. On the axis of a circle, a square and a triangle the sum can be done exactly. Far away only current times area matters.
= \vec B = \frac{μ_0I}{4π}\int\frac{d\vec l × \vec R}{R^3} || Law of Biot and Savart
= B(z) = \frac{μ_0N I a^2}{2(a^2+z^2)^{3/2}} || Axis of a circle
= B = \frac{μ_0I L}{4πd\sqrt{d^2+L^2/4}} || Beside the middle of a straight piece
@ biot1820 jackson1999 griffiths2017
? The field at points near a current, with a small Hall probe.
+ Works for a wire of any shape.
+ The error of the sum can be checked and made small.
- Valid for steady currents only.
- A single piece of wire has no physical meaning on its own.
#ampere-law
The magnetic field, added up along a closed path, equals the current that passes through it. With a round conductor the field circles around the axis, so the law gives its strength directly. In a coaxial cable the two currents cancel outside.
= \int\vec B · d\vec l = μ_0I_{\text{in}} || Closed path, steady currents
= B = \frac{μ_0I r}{2πa^2}, \quad B = \frac{μ_0I}{2πr} || Inside and outside a wire
= \frac{L}{l} = \frac{μ_0}{2π}(ln\frac{b}{a}+\frac{1}{4}) || Inductance per length, thin shield
@ ampere1826 jackson1999 griffiths2017
? The field around a cable, or with a coil around it the total current inside.
+ Current clamps measure a current without cutting the wire.
+ The result does not depend on the path.
- Gives the field only if the symmetry is high.
- Needs the displacement current when fields change.
#parallel-wires
The magnetic field of one wire acts on the moving charges of the other. Currents in the same direction attract, opposite currents repel. The force per length is proportional to both currents and falls with the distance.
= \frac{F}{l} = \frac{μ_0I_1I_2}{2πd} || Force per length
= M = \frac{f w^2}{8} || Largest bending moment of a bar resting on two supports
@ ampere1826 jackson1999 stock2019
? The force between two wires with a balance.
+ Once defined the unit of current.
+ Sets the strength needed for bus bars in power stations.
- Tiny for household currents.
- Thick bars close together need the exact distribution of the current.
#two-magnets
A uniformly magnetized rod acts like a coil with a current on its surface, or like two charged end faces. The force is found from the energy of the two rods. In contact it approaches the pressure of the field on the area. Far away the rods act like two dipoles.
= B(z) = \frac{B_r}{2}(\frac{z+L}{\sqrt{R^2+(z+L)^2}}-\frac{z}{\sqrt{R^2+z^2}}) || Field on the axis
= F_{\text{contact}} ≤ \frac{B_r^2A}{2μ_0} || Limit for long magnets in contact
= F = \frac{3μ_0m_1m_2}{2πd^4} || Far away
@ vokoun2009 furlani2001 coey2010
? The force needed to pull two magnets apart, against their distance.
+ Exact for hard magnets with even magnetization.
+ Shows why thin magnets are weak.
- Alnico and hot magnets lose magnetization, which is not included.
- Tilted or shifted magnets need other formulas.
#two-dipoles
A small magnet makes a field that falls with the third power of the distance. A second one has an energy in this field that depends on both directions. The slope of the energy gives the force, its change with angle the torque.
= U = \frac{μ_0}{4πr^3}(\vec m_1 · \vec m_2-3(\vec m_1 · \hat r)(\vec m_2 · \hat r)) || Energy
= ν_{\text{dd}} = \frac{μ_0g^2μ_B^2}{4πh r^3} = \frac{52.04\,\text{MHz nm}^3}{r^3} || Unit for two electron spins
= 1-3cos^2θ = 0 → θ = 54.7° || Magic angle
@ jackson1999 jeschke2012 griffiths2017
? Forces and torques between magnets, or the splitting of spin resonance lines.
+ The same formula works from compass needles to nuclei.
+ The third power makes it a precise ruler.
- Point dipoles fail when size and distance are similar.
- Spins need quantum mechanics for the flip-flop terms.
#vector-potential
The magnetic field can be written as the curl of a vector potential. Along a closed path the potential adds up to the flux inside. If the flux changes, this gives the induced voltage. For an electron wave the same integral shifts the phase, even if the wave never touches the field.
= \vec B = ∇ × \vec A, \quad \int\vec A · d\vec l = Φ || Potential and flux
= A = \frac{B R^2}{2r} \quad (r > R) || Outside a long coil
= Δφ = \frac{eΦ}{ħ} || Phase of an electron wave
@ aharonov1959 tonomura1986 ehrenberg1949
? The shift of electron interference fringes around a hidden magnetic flux.
+ Explains induction and interference with one quantity.
+ The integral along a closed path is measurable.
- The potential at one point has no meaning of its own.
- Stray fields must be excluded with great care.
#halbach-array
If the magnetization turns from magnet to magnet, the fields of neighbours add on one side and cancel on the other. The field is found by adding the exact field of each block. With four magnets per period the strong side reaches ninety per cent of an ideal, smooth rotation.
= B(z) = B_r(1-e^{-k h})\frac{sin(π/M)}{π/M}e^{-k z} || Long row, M magnets per period
= k = \frac{2π}{λ}, \quad λ = M w || Period
@ mallinson1973 halbach1980 raich2004
? The field on both sides of a row of magnets with a Hall probe.
+ Strong field without iron or current.
+ The weak side needs no shielding.
- Neighbours push each other hard during assembly.
- The field falls quickly with distance.
#crossed-fields
A charge in a magnetic field runs in circles. An electric field across it makes the circle larger on one side, and the centre drifts at right angles to both fields. Uneven magnetic fields also cause a drift, whose direction depends on the sign of the charge.
= m\frac{d\vec v}{dt} = q(\vec E+\vec v × \vec B) || Lorentz force
= \vec v_E = \frac{\vec E × \vec B}{B^2} || Drift, same for all charges
= ω_c = \frac{q B}{m}, \quad v_{∇B} = \frac{m v_⊥^2}{2q B}\frac{|∇B|}{B} || Circling and drift in an uneven field
@ northrop1961 chen2016 jackson1999
? The paths of single particles, or the drift of clouds in the upper atmosphere.
+ Selects particles by speed without knowing their mass.
+ Explains how plasmas move across a magnetic field.
- Valid for speeds far below that of light.
- Many particles make fields of their own.
#magnetic-mirror
A circling charge is a small current loop. Its magnetic moment stays constant if the field changes slowly along the path. In stronger field more energy goes into the circling, until no forward motion is left. Particles that move almost along the field pass the ends.
= μ = \frac{m v_⊥^2}{2B} = \text{const} || Magnetic moment
= sin^2α_{\text{loss}} = \frac{B_{\text{min}}}{B_{\text{max}}} || Edge of the loss cone
= f = \sqrt{1-\frac{B_{\text{min}}}{B_{\text{max}}}} || Trapped share for even directions
@ northrop1963 chen2016 vanallen1959
? How long charged particles stay between two regions of strong field.
+ Holds hot particles without walls.
+ Explains the belts of radiation around the Earth.
- Particles escape through the ends after collisions.
- The moment is only nearly constant.
#mass-spectrometer
Ions of equal charge fall through the same voltage and gain the same energy. In the magnetic field their circles have radii that grow with the square root of the mass. After half a turn small differences in starting direction cancel to first order. The slits and the energy spread set the width of the lines.
= r = \frac{1}{B}\sqrt{\frac{2m V}{z e}} || Radius
= \frac{m}{z} = \frac{e B^2r^2}{2V} || Mass from the field
= \frac{Δm}{m} ≈ \frac{2w}{r}+\frac{ΔE}{E} || Width of a line, slits of width w
@ dempster1918 aston1919 nier1940
? The ion current behind a slit while the magnetic field is swept.
+ Gives isotope ratios with high precision.
+ Needs only a tiny amount of sample.
- Only ions can be weighed.
- Molecules may break on the way to becoming ions.
#cyclotron
In a uniform field the time for one turn does not depend on the speed, as long as this is small. Each crossing of the gap adds energy when the voltage has the right sign. With rising energy the relativistic mass grows and the ion comes too late. A field that grows with the radius keeps the rhythm.
= f = \frac{q B}{2πγm} || Turning frequency
= T = \frac{(q B R)^2}{2m} || Final energy, slow ions
= B(r) = \frac{B_0}{\sqrt{1-(ω_0r/c)^2}} || Field that keeps ions in step
@ lawrence1932 bethe1937 thomas1938 mcmillan1945
? The energy and current of the ions that reach the edge of the magnet.
+ High energy from a modest voltage.
+ Delivers a continuous beam, used to make medical isotopes.
- Uniform fields are limited to some ten megaelectronvolts.
- Electrons fall out of step at once.
`);
