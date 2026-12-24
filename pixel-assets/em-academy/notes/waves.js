/* Theory, equations and reference keys: waves. */
QSeq.notes(String.raw`
#plane-wave
In a wave in empty space a changing electric field creates the magnetic field and the other way round. Both are at right angles to the direction of travel and to each other, and they swing in step. Their ratio is fixed. The mean energy flow gives the strength of both fields.
= \vec E = c\vec B × \hat k, \quad c = \frac{1}{\sqrt{ε_0μ_0}} || Fields and speed
= I = \frac{1}{2}n ε_0c E_0^2 || Intensity
= a_0 = \frac{e E_0}{m_eω c} || Swinging speed of an electron
@ maxwell1865 hertz1888 kopp2011 danson2019
? The intensity with a detector, from which the size of both fields follows.
+ Two simple formulas cover radio waves, light and X-rays.
+ Shows when light becomes strong enough to tear atoms apart.
- Real beams are neither endless nor perfectly even.
- Very strong fields in matter need other laws.
#standing-wave
A wave in front of a mirror meets its own reflection. The sum has fixed places without electric field, half a wavelength apart. The magnetic field has its nodes in between. If only part of the wave returns, the nodes are filled in.
= |E(x)| = E_0|1+ρ\,e^{i(φ+2k x)}| || Electric field
= |H(x)| = H_0|1-ρ\,e^{i(φ+2k x)}| || Magnetic field
= S = \frac{1+ρ}{1-ρ} || Standing wave ratio
@ hertz1888 wiener1890 pozar2011
? The field against the distance from the mirror with a small probe.
+ Measures a wavelength with a ruler.
+ Separates effects of the electric and the magnetic field.
- The probe itself disturbs the wave.
- A real metal shifts the pattern by a tiny amount.
#lossy-matter
Free charges and turning molecules take energy out of a wave. Both effects are put into a complex permittivity. Its square root is the complex refractive index, whose imaginary part gives the depth. In a good conductor the depth follows the skin effect.
= ε(ω) = ε_∞+\frac{Δε}{1-i ω τ}+\frac{i σ}{ω ε_0} || Debye relaxation and conduction
= n+i κ = \sqrt{ε} || Complex refractive index
= d = \frac{c}{2ω κ} || Depth at which the power falls to 37 per cent
@ debye1929 kaatze1989 gabriel1996 gabriel1996b
? How much of a wave passes a layer of known thickness, or its reflection.
+ One formula from submarine radio to microwave ovens.
+ The loss reveals how fast molecules turn.
- Tissue has several relaxation steps, here only one is used.
- Values depend on temperature and salt content.
#lorentz-oscillator
Electrons bound to atoms are treated as masses on springs with friction. The electric field drives them, and their motion adds to the permittivity. Below the resonance they follow the field, above it they move against it. Free electrons are the special case without spring.
= ε(E) = ε_b+\frac{E_p^2}{E_0^2-E^2-i Γ E} || One band
= R = |\frac{N-1}{N+1}|^2, \quad N = \sqrt{ε} || Reflection at the surface
= E_{\text{end}} = \sqrt{E_0^2+E_p^2/ε_b} || End of the reflecting band
@ lorentz1909 drude1900 johnson1972 fox2010
? Reflection and transmission of a sample over a wide range of photon energies.
+ Describes glass, dyes, salts and metals with one formula.
+ Agrees in form with quantum mechanics.
- Real bands have other shapes and several parts.
- Strength and width must be taken from experiment.
#kramers-kronig
A material can respond only after the field has acted. This makes refraction and absorption two sides of one function. If the absorption is known at all energies, an integral gives the refractive index. Missing parts of the spectrum cause a slowly changing error.
= n(E)-1 = \frac{2}{π}P\int_0^∞\frac{E'κ(E')}{E'^2-E^2}dE' || Refraction from absorption
= \int_0^∞E'ε_2(E')dE' = \frac{π}{2}E_p^2 || Sum rule for the total strength
@ kramers1927 kronig1926 toll1956 lucarini2005
? The absorption over a range as wide as possible, and one refractive index as an anchor.
+ Needs no model of the material.
+ Checks whether two measured spectra belong together.
- The true range of measurement is always limited.
- Noise at the edges of the range spreads into the result.
#pulse-in-medium
A pulse is a sum of waves with slightly different frequencies. Each is weakened and delayed by the medium. If the refractive index changes steeply, the peak of the sum is shifted. Near an absorption line the shift can even be forward, because the medium favours the front of the pulse.
= v_g = \frac{c}{n+ω\,dn/dω} || Group velocity
= E_{\text{out}}(ω) = E_{\text{in}}(ω)e^{-\frac{A}{2}L(ω)}, \quad L = \frac{1}{1-2i δ} || Line of Lorentz shape
@ garrett1970 brillouin1960 hau1999 wang2000
? The arrival time and shape of a pulse behind the medium.
+ The exact sum over all waves is calculated, without approximations for the group velocity.
+ Shows that no signal is faster than light.
- Weak pulses only: strong ones change the medium.
- The transparent window is taken as perfect.
#ionosphere
Sunlight frees electrons high above the ground. They move against the field of a radio wave and lower the refractive index below one. A ray that enters at an angle is bent back, once the index falls to the sine of this angle. A wave straight up returns where its frequency equals the plasma frequency.
= f_p = \frac{1}{2π}\sqrt{\frac{N e^2}{ε_0m_e}} = 8.98\,\text{Hz}\,\sqrt{N\,\text{m}^3} || Plasma frequency
= n = \sqrt{1-\frac{f_p^2}{f^2}} || Refractive index
= f_{\text{max}} = \frac{f_c}{cos θ} || Highest usable frequency, flat Earth
@ appleton1925 breit1926 chapman1931 davies1990
? The time until a radio pulse sent upwards comes back, at many frequencies.
+ Gives the electron density up to the maximum of the layer.
+ Predicts which short waves reach a distant station.
- The far side of the layer stays hidden from below.
- Collisions and the magnetic field of the Earth are left out.
#magnetized-plasma
Electrons in a magnetic field circle in one sense. A wave that turns in the same sense drives them more strongly than one that turns the other way. Linear polarisation is the sum of both and is slowly rotated. Below the turning frequency only one of the waves can travel, and its speed depends strongly on the frequency.
= n_{R,L}^2 = 1-\frac{ω_p^2}{ω(ω ∓ ω_c)} || Waves along the field
= Δφ = \text{RM}\,λ^2, \quad \text{RM} = \frac{e^3}{8π^2ε_0m_e^2c^3}\int N B dl || Rotation at high frequency
= v_g ≈ \frac{2c\sqrt{ω}(ω_c-ω)^{3/2}}{ω_pω_c} || Whistler
@ appleton1932 storey1953 helliwell1965 manchester1972
? The rotation of the polarisation against the wavelength, or the falling tone of a whistler.
+ Measures magnetic fields across the galaxy.
+ Gives electron densities far above the ionosphere.
- Yields only the product of density and field.
- Several sources on the line of sight mix their rotations.
#maxwell-grid
Electric and magnetic fields are stored on two grids shifted by half a cell. In turn each is updated from the difference of its neighbours. A time step must not be longer than light needs to cross a cell. In matter the update contains permittivity and conductivity.
= \frac{∂E}{∂t} = -\frac{1}{ε}\frac{∂H}{∂x}-\frac{σ}{ε}E, \quad \frac{∂H}{∂t} = -\frac{1}{μ_0}\frac{∂E}{∂x} || Equations in one dimension
= Δt ≤ \frac{Δx}{c} || Stable time step
= r = \frac{1-n}{1+n}, \quad t = \frac{2}{1+n} || Fields at the first surface
@ yee1966 courant1928 mur1981 taflove2005
? The field at every point and time in a computer model of a real device.
+ Handles any shape and pulses with many frequencies.
+ Simple enough to write in a few lines.
- Needs many cells per wavelength.
- Large models in three dimensions need powerful computers.
#radiation-pressure
A light wave carries momentum equal to its energy divided by the speed of light. A black surface takes it up once, a mirror twice. The force on a sail has parts away from the Sun and along its orbit. As light and gravity both fall with the square of the distance, their ratio is constant.
= F_n = \frac{I A}{c}cos^2θ(1+R), \quad F_t = \frac{I A}{c}cos θ\,sin θ(1-R) || Force on a flat surface
= β = \frac{F_{\text{light}}}{F_{\text{gravity}}} || Constant for a given object
= β > \frac{1}{2} || Escape from a circular orbit
@ lebedew1901 nichols1903 burns1979 tsuda2013
? The turning of a light mirror in vacuum, or the change of orbit of a spacecraft.
+ Drives spacecraft without fuel.
+ Explains the curved tails of comets.
- Tiny forces need large, light surfaces.
- Heating of thin gas can imitate the effect in a laboratory.
#surface-plasmon
A wave of electron density can run along the surface of a metal. Its field falls off on both sides. It is slower than light, so light needs help from a prism to start it. At the right angle the energy goes into the metal and the reflected light vanishes. A thin layer of molecules shifts this angle.
= k_{\text{sp}} = \frac{ω}{c}\sqrt{\frac{ε_mε_d}{ε_m+ε_d}} || Wave along the surface
= n_P\,sin θ = \text{Re}\sqrt{\frac{ε_mε_d}{ε_m+ε_d}} || Angle of the dip
= R = |r|^2 \quad \text{from layer matrices} || Full calculation of the film
@ ritchie1957 kretschmann1968 otto1968 johnson1972 homola2008
? The reflected light against the angle, before and after molecules bind.
+ Follows binding live and without labels.
+ Sensitive to layers thinner than a nanometre.
- Only sees the first few hundred nanometres.
- Temperature changes also shift the angle.
#radar-absorber
A metal plate alone reflects everything. A quarter of a wavelength in front of it the electric field is largest. A resistive sheet with the impedance of space placed there takes up the whole wave. Each sheet and spacer is treated like a piece of cable.
= Z_{\text{in}} = Z_s\frac{Z_L+i Z_s\,tan k d}{Z_s+i Z_L\,tan k d} || Spacer as a line
= \frac{1}{Z} = \frac{1}{R_s}+\frac{1}{Z_{\text{in}}} || Adding a sheet
= Γ = \frac{Z-Z_0}{Z+Z_0} || Reflection
@ salisbury1952 rozanov2000 dutoit1994
? The reflected power against the frequency in a room without echoes.
+ Exact for flat, endless layers.
+ Shows the trade between thickness and band width.
- A single sheet works in a narrow band only.
- Long waves need thick absorbers, without exception.
`);
