/* Theory, equations and reference keys: relativity. */
QSeq.notes(String.raw`
#magnetism-from-motion
In a wire the ions rest and the electrons drift. For an observer who moves along the wire, distances between ions and between electrons shrink by different amounts. The wire is then charged and exerts an electric force. This is the magnetic force seen from another frame.
= λ' = γ\frac{v I}{c^2} || Charge per length of the wire for the moving observer
= F' = \frac{q λ'}{2πε_0r} = γ q v B || Electric force in the moving frame
= B = \frac{μ_0I}{2πr}, \quad c^2 = \frac{1}{ε_0μ_0} || Magnetic field in the lab
@ einstein1905b purcell2013 jackson1999
? The same force, once as a magnetic and once as an electric one.
+ Shows that electricity and magnetism are one thing.
+ Relativity becomes visible at a walking pace.
- Assumes that the wire is neutral in the lab.
- Not every magnetic field can be turned into a purely electric one.
#changing-observers
Electric and magnetic field are parts of one object with six numbers. A moving observer sees a mixture of them. The parts along the motion stay the same. Two combinations have the same value for everybody, and they decide which kind of field is present.
= E'_⊥ = γ(\vec E+\vec v × \vec B)_⊥, \quad E'_∥ = E_∥ || Electric field
= B'_⊥ = γ(\vec B-\frac{\vec v × \vec E}{c^2})_⊥, \quad B'_∥ = B_∥ || Magnetic field
= c^2B^2-E^2, \quad \vec E · \vec B || Same for all observers
@ einstein1905b minkowski1908 jackson1999
? The forces on resting and moving charges in both frames.
+ One rule covers motors, generators and spin–orbit coupling.
+ The two constants tell quickly what is possible.
- Holds for observers with constant velocity.
- In matter further rules for the polarisation are needed.
#time-and-simultaneity
The speed of light is the same for all observers. Therefore time and place mix when one changes the frame. A moving clock runs slow, a moving rod is short, and events at different places that are simultaneous for one observer are not for another. The combination of time squared minus place squared is common to all.
= x' = γ(x-v t), \quad t' = γ(t-\frac{v x}{c^2}) || Change of frame
= γ = \frac{1}{\sqrt{1-v^2/c^2}} || Factor
= N = N_0\,exp(-\frac{L}{γv τ}) || Particles that survive the way
@ einstein1905b minkowski1908 rossi1941 bailey1977
? The number of muons at the top and at the foot of a mountain.
+ Confirmed by particles, clocks in aircraft and satellites.
+ The diagram solves most paradoxes with a ruler.
- Everyday speeds give tiny effects.
- Muons lose energy in air, which is left out.
#field-of-a-fast-charge
Changing the frame turns the round field of a resting charge into a flat one. Beside the path the field is stronger by the factor γ, ahead it is weaker by its square. The total flux stays the same. For a resting observer the passing charge is a short flash.
= E = \frac{q}{4πε_0r^2}\frac{1-β^2}{(1-β^2sin^2θ)^{3/2}} || Field at the angle θ to the motion
= E_{\text{max}} = \frac{γ q}{4πε_0d^2}, \quad Δt ≈ \frac{d}{γ v} || Flash at the distance d
= \vec B = \frac{\vec v × \vec E}{c^2} || Magnetic field
@ heaviside1889 jackson1999 purcell2013 weizsacker1934
? The short pulse that a passing bunch of charges causes in a probe.
+ Simple exact formula for all speeds.
+ Treats a fast ion as a beam of light.
- Holds only for constant speed.
- Very close to the path quantum effects appear.
#fast-electrons
Energy and momentum of a fast particle follow other laws than those of Newton. A constant force raises the momentum evenly, but the speed approaches that of light. Energy, momentum and rest energy are linked like the sides of a triangle.
= E^2 = (p c)^2+(m c^2)^2 || Energy and momentum
= T = (γ-1)m c^2 = q U || Energy of motion
= \frac{v}{c} = \frac{t/t_0}{\sqrt{1+(t/t_0)^2}}, \quad t_0 = \frac{m c}{q E} || Speed under a constant force
= λ = \frac{h}{p} || Wavelength
@ einstein1905b bertozzi1964 kaufmann1901 jackson1999
? The time of flight of electrons with known energy.
+ Checked every day in accelerators and electron microscopes.
+ One parameter, energy over rest energy, tells when Newton is good enough.
- Radiation losses are ignored.
- Heavy ions may still carry some of their electrons.
#doppler-and-aberration
Frequency and direction of light change together when the observer moves. Towards the source the light is bluer, away from it redder. From the side a small redshift remains, as the clock of the source runs slow. Directions are tilted forward, so a moving lamp shines mostly ahead.
= \frac{f'}{f} = \frac{1}{γ(1-β\,cos θ)} || Frequency at the angle θ in the frame of the observer
= cos θ = \frac{cos θ_s+β}{1+β\,cos θ_s} || Direction, θs in the frame of the source
= \frac{I'}{I} = (\frac{f'}{f})^3 || Brightness at a given frequency, flat spectrum
@ einstein1905b ives1938 bradley1729 hasselkamp1979
? The wavelength of light from fast atoms, along and across the beam.
+ Gives the speed of stars, blood and cars.
+ The shift from the side proves the slow clock.
- Needs a known wavelength at the source.
- In an expanding universe the redshift has another cause.
#light-in-moving-water
Light in resting water is slower than in empty space. If the water flows, its speed is not simply added. The rule of relativity for adding speeds gives a smaller sum. For slow water the result is the old formula of Fresnel. The colour seen by the water is shifted a little, which adds a small term.
= u = \frac{c/n+v}{1+v/(n c)} ≈ \frac{c}{n}+v(1-\frac{1}{n^2}) || Adding speeds
= f = 1-\frac{1}{n^2}-\frac{λ}{n}\frac{dn}{dλ} || Drag with the effect of colour
= ΔN = \frac{4L n^2v f}{λc} || Shift of the fringes
@ fizeau1851 fresnel1818 michelson1886 zeeman1915 laue1907
? The shift of interference fringes when the flow of water is reversed.
+ Tests relativity with a pump and a lamp.
+ The shift grows with length and speed.
- The speed of the water varies across the tube.
- The small extra term needs great precision.
#where-energy-flows
The energy flow of the fields is the product of electric and magnetic field, at right angles to both. In a cable it lies in the space between the conductors and points along the cable. A small part bends into the metal and replaces the heat lost there.
= \vec S = \vec E × \vec H || Energy flow
= S = \frac{U I}{2πr^2\,ln(b/a)} || Between the conductors
= \int S\,dA = U I || Whole power
= \frac{dP}{dl} = E_zH 2πa = I^2R' || Flow into the wire
@ poynting1884 jackson1999 sommerfeld1952
? Fields between the conductors, from which the flow is calculated.
+ Agrees exactly with voltage times current.
+ The same formula for cables, antennas and light.
- Only the flow through a closed surface can be measured.
- Fields inside thick conductors with alternating current are more complex.
#field-stress
Fields transmit forces through space. Along the lines there is a pull, across them a push of equal size. The sum over any surface around a body is the force on it. For two charges a plane between them is enough.
= T_n = \frac{ε_0}{2}(E_n^2-E_t^2) || Stress across a plane, electric field
= T_n = \frac{1}{2μ_0}(B_n^2-B_t^2) || Same for a magnetic field
= F = \int T_ndA || Force
@ maxwell1873 jackson1999 griffiths2017
? The force on a body, compared with the fields on a surface around it.
+ Needs the field on a surface only, not inside the body.
+ Standard method in programs for motors and optical traps.
- Errors in the field are squared.
- A plane must reach far out to catch all of the stress.
#feynman-disc
Crossed electric and magnetic fields carry momentum, even if nothing moves. Around a charged ring with a coil in its centre this momentum runs in circles and adds up to angular momentum. When the magnetic field disappears, an electric field in circles hands it over to the ring.
= L = \frac{Q Φ}{2π} || Angular momentum of the fields
= 2πb E = -\frac{dΦ}{dt} || Electric field while switching off
= J ω = Q b\int E dt = \frac{Q Φ}{2π} || Turning disc
@ feynman1964 lombardi1983 graham1980
? The slow turning of a freely hanging charged body when a field is switched.
+ Shows that fields hold momentum like bodies do.
+ The result does not depend on the speed of switching.
- The effect is tiny and charges leak away.
- The angular momentum of the current in the coil must be watched too.
#spin-in-a-storage-ring
The magnetic moment of a muon is a little larger than the simplest theory says. In a magnetic field its spin therefore turns faster than its momentum. The difference is proportional to the anomaly and the field, not to the energy. At one momentum an electric field has no effect on it.
= ω_a = \frac{e}{m}(a B-(a-\frac{1}{γ^2-1})\frac{β E}{c}) || Spin against momentum
= a = \frac{g-2}{2} || Anomaly
= N(t) = N_0e^{-t/(γτ)}(1+A\,cos ω_at) || Counted electrons
@ bargmann1959 bennett2006 abi2021 combley1974
? The number of fast decay electrons against time around the ring.
+ Precision far better than one part in a million.
+ Sensitive to unknown particles.
- The field must be known everywhere in the ring.
- The comparison with theory is itself difficult.
`);
