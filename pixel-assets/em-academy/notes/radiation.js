/* Theory, equations and reference keys: radiation. */
QSeq.notes(String.raw`
#small-dipole
A short wire with an alternating current is the simplest antenna. Its field has parts that fall with the first, second and third power of the distance. Only the first part carries energy away. Close to the wire the others dominate and store energy that flows back and forth.
= E_θ = \frac{i Z_0k I l}{4πr}(1+\frac{1}{i k r}-\frac{1}{(k r)^2})sin θ\,e^{-i k r} || Field across the line of sight
= P = \frac{Z_0}{12π}(k I l)^2 || Radiated power
= R = 80π^2(\frac{l}{λ})^2\,Ω || Radiation resistance
@ hertz1889 jackson1999 balanis2016
? The field with a small probe antenna at different distances and angles.
+ Exact solution that contains near and far field.
+ Every antenna can be built from such pieces.
- Hardly any power can be fed into a very short wire.
- The size of the antenna is neglected.
#wire-antenna
The current on a wire is not known in advance. It must create a field that cancels the driving field along the metal. The wire is divided into pieces, and the condition gives a set of linear equations. The current at the feed gives the impedance, the whole current gives the pattern.
= \int I(z')\frac{e^{-i k R}}{4πR}dz' = -\frac{i}{Z_0}(C\,cos k z+\frac{V}{2}sin k|z|) || Equation of Hallén
= F(θ) = \frac{cos(\frac{k L}{2}cos θ)-cos\frac{k L}{2}}{sin θ} || Pattern for a sine current
= Z = \frac{V}{I(0)} || Impedance at the feed
@ hallen1938 pocklington1897 harrington1968 balanis2016
? The reflection in the cable against frequency, and the pattern in the far field.
+ Uses no guess for the current.
+ The radiated power agrees with the power fed in.
- The gap at the feed is idealised.
- Thick wires need a finer model.
#antenna-array
Waves from several equal antennas add up. Where all arrive in step, the field is strongest. A steady phase shift from one antenna to the next moves this direction. Weaker antennas at the ends reduce the side lobes. If the antennas are too far apart, a second full beam appears.
= F(θ) = \sum_nw_n\,e^{i n(k d\,sin θ-φ)} || Field of the row
= φ = k d\,sin θ_0 || Phase step for the direction θ₀
= d < \frac{λ}{1+|sin θ_0|} || Only one beam
= Δθ ≈ 0.886\frac{λ}{N d\,cos θ_0} || Width at half power
@ schelkunoff1943 dolph1946 mailloux2018 balanis2016
? The power in the far field against the direction.
+ Turns the beam in microseconds without moving parts.
+ Can form several beams or zeros at once.
- Every antenna needs its own phase control.
- The coupling between neighbours is left out here.
#radio-link
The power spreads over a sphere. The receiving antenna collects what falls on its effective area, which is tied to its gain. For radar the target scatters the wave, and the echo spreads once more. Noise sets the limit of what can be read.
= P_r = P_tG_tG_r(\frac{λ}{4πr})^2 || Radio link
= P_r = \frac{P_tG_tG_rλ^2σ}{(4π)^3r^4} || Radar
= C = B\,log_2(1+\frac{P_r}{k_BT B}) || Largest data rate
@ friis1946 shannon1948 skolnik2001 hulsmeyer1904
? The received power and its ratio to the noise.
+ Two lines of calculation plan a link to the edge of the solar system.
+ Shows at once where improvement pays.
- Walls, rain and reflections must be added as losses.
- The echo area of a real aircraft changes with every angle.
#field-of-a-kick
News about a change of motion spreads with the speed of light. Outside a growing sphere the field still belongs to the old motion, inside to the new one. The lines are connected by a short sideways piece in the shell. This piece falls off only with the distance and is the radiation.
= \frac{E_⊥}{E_r} = \frac{β\,r\,sin θ}{c Δt} || Kink for a slow charge
= P = \frac{q^2a^2}{6πε_0c^3} || Formula of Larmor
= \frac{dP}{dΩ} ∝ \frac{sin^2θ}{(1-β\,cos θ)^5} || Direction while braking
@ larmor1897 lienard1898 purcell2013 tsien1972
? The radiation of charges that are stopped or shaken.
+ Shows with a drawing why acceleration radiates.
+ Holds at any speed of the charge.
- Quantum effects matter when single photons carry much of the energy.
- The drawing shows one plane of a field in space.
#synchrotron-light
A fast electron on a circle radiates into a narrow cone that sweeps over the observer. The flash is so short that it contains very high frequencies. The spectrum has the same shape for all machines, scaled by a critical energy. The loss per turn grows with the fourth power of the energy.
= ρ = \frac{p}{e B} || Radius
= E_c = \frac{3ħcγ^3}{2ρ} || Critical energy
= U_0 = \frac{e^2γ^4}{3ε_0ρ} || Loss per turn
= S(x) = \frac{9\sqrt 3}{8π}x\int_x^∞K_{5/3}(y)dy || Shape of the power spectrum
@ schwinger1949 elder1947 hofmann2004 kim1989
? The spectrum and polarisation of the light behind a bending magnet.
+ Intense light from infrared to hard X-rays.
+ The spectrum can be calculated exactly and serves as a standard.
- Needs a large machine.
- Heavy losses limit the energy of circular electron machines.
#undulator
Electrons on a slalom course radiate at each bend. Seen from the front, the wave of one bend is just one wavelength ahead of the electron at the next. All waves add up for one wavelength and its odd multiples. The line is as narrow as the number of periods allows.
= λ_n = \frac{λ_u}{2nγ^2}(1+\frac{K^2}{2}+γ^2θ^2) || Wavelength
= K = \frac{e B λ_u}{2πm_ec} = 93.4\,B\,λ_u || Strength (T and m)
= \frac{Δλ}{λ} ≈ \frac{1}{n N} || Width of the line
@ ginzburg1947 motz1951 kim1989 schmuser2014
? The spectrum of the light through a small opening on the axis.
+ Very bright light in a narrow line.
+ The wavelength is tuned by the gap of the magnets.
- The spread of the electron energy weakens the high harmonics.
- The spectrum shown is for a fine opening exactly on the axis.
#blue-sky
A molecule in a light wave becomes a small oscillating dipole and radiates in all directions. The scattered power grows with the fourth power of the frequency. The refractive index of the gas fixes the strength, so the colour of the sky counts molecules. At right angles the light is polarised.
= σ = \frac{24π^3(n^2-1)^2}{λ^4N^2(n^2+2)^2}F || Scattering area, F corrects for the shape of the molecules
= P(θ) = \frac{1-cos^2θ}{1+cos^2θ} || Polarisation
= I = I_0e^{-(τ_R+τ_a)m} || Direct sunlight after the air mass m
@ rayleigh1899 bates1984 peck1972 kasten1989
? The brightness of sky and Sun in several colours, and the loss of light in clean gas.
+ Gives the Avogadro number from the blue sky.
+ Used to calibrate detectors for scattered light.
- Dust and water drops scatter more and with other colours.
- Light that scatters several times is left out.
#light-scattering-spheres
A plane wave is written as a sum of waves around the ball. At the surface the fields must fit together, which gives two coefficients for each term. Sums over them give the light taken out of the beam and the light in each direction. The size compared with the wavelength decides everything.
= x = \frac{πd n_m}{λ} || Size
= Q_{\text{ext}} = \frac{2}{x^2}\sum_n(2n+1)\text{Re}(a_n+b_n) || Extinction
= Q_{\text{sca}} = \frac{8}{3}x^4|\frac{m^2-1}{m^2+2}|^2 || Very small balls
@ mie1908 bohren1983 wiscombe1980 johnson1972
? The turbidity of a suspension or the light at several angles.
+ Exact for a single ball of any size.
+ Gives the size of particles without touching them.
- Balls close together disturb each other.
- Particles of other shapes need numerical methods.
#cherenkov-light
In matter light is slower than in empty space. A faster particle leaves its own waves behind, and they add up to a front like the bow wave of a ship. The angle depends only on speed and refractive index. The number of photons follows from the length of the path.
= cos θ = \frac{1}{βn} || Angle
= \frac{dN}{dx} = 2πα\,sin^2θ(\frac{1}{λ_1}-\frac{1}{λ_2}) || Photons per length
= β > \frac{1}{n} || Threshold
@ cherenkov1937 frank1937 jelley1958 ypsilantis1994
? The rings of light that fast particles make on a wall of sensors.
+ Measures the speed of single particles.
+ Works in huge tanks of water or ice.
- Few photons, so sensors must be very sensitive.
- Slow particles stay dark.
#antenna-over-ground
The ground reflects part of the wave. The reflected wave seems to come from an image below the surface. Direct and reflected wave have different path lengths, so they add or cancel depending on height and angle. The reflection of real soil depends on polarisation, angle and frequency.
= F = |1+Γ\,e^{2i k h\,sin α}| || Direct and reflected wave
= Γ_h = \frac{sin α-\sqrt{ε-cos^2α}}{sin α+\sqrt{ε-cos^2α}} || Horizontal wire, side view
= Γ_v = \frac{ε\,sin α-\sqrt{ε-cos^2α}}{ε\,sin α+\sqrt{ε-cos^2α}} || Upright wire
= P_r ∝ \frac{h_1^2h_2^2}{r^4} || Far away
@ jordan1968 balanis2016 norton1937
? The field strength at different angles of elevation or distances.
+ Explains the right height for a radio antenna.
+ Shows why coastal stations reach so far.
- The surface wave of long waves is not included.
- Hills and houses change the picture.
`);
