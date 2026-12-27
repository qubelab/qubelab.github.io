/* Learning path; the format is described in core.js. Answers are checked by self-test.js against the experiments. */
QPath.add('fields',`
T Fields, Coils and Waves
L Beginner to intermediate
I Electromagnetism from a charge at rest to a wave in free space, with the hardware of a spectrometer in between: coils, transformers, cables, cavities and antennas. Eleven steps, each with numbers you can check.
B School physics and a little trigonometry.
G Work out a field from a charge, a current or a coil, and say how it falls with distance.
G Explain induction, eddy currents and resonance well enough to design a coil.
G Read the numbers of a cable, a cavity and an antenna.
@ em_charges#coulomb-field | Two charges and their field
W Everything starts here: a charge makes a field, and a second charge feels a force. Two charges already show most of the geometry.
D Switch between opposite and equal charges and move the test point. Find the place where the field of two equal charges vanishes.
Q Between two equal positive charges the field vanishes at the midpoint. What does the potential do there?
+ It has a minimum along the line between them, but it is not zero.
- It is zero as well.
- It has a maximum.
- It is undefined.
X Field and potential are different things: the field is the slope of the potential, and a slope can vanish at a hill or a valley.
N Keep the two opposite charges 4 cm apart and move the test point to 6 cm above the middle. What is the field there, in kV/m? || y:Test point, height (cm) := 6 || Field at the test point (kV/m) || 1.4211 || 3
X It is {a} kV/m, about five times weaker than at 3 cm. Far from a pair of opposite charges the field falls as 1/r³; at 6 cm from a pair 4 cm apart that limit is only half reached.
K A single charge gives 1/r², a pair of opposite charges 1/r³. The arrangement decides the law.
@ em_charges#gauss-law | Counting field lines
W The flux through a closed surface depends only on the charge inside it, whatever the shape of the surface and wherever the charge sits inside. That one sentence replaces a great deal of integration.
D Move the point charge from the centre of the box towards a wall. Watch the share through each wall, and the total.
Q A point charge is moved from the centre of a cube towards one wall, but stays inside. What happens to the total flux?
+ Nothing at all.
- It grows, because the charge is nearer to a wall.
- It falls.
- It depends on the size of the cube.
X The shares through the walls change completely; the sum does not.
N Choose the solid ball and ask for the field at 3 cm from its centre, inside its radius of 5 cm. What is the field, in V/m? || r:Distance from its centre (cm) := 3 || Field at this distance (V/m) || 2157 || 3
X It is {a} V/m. Inside a uniformly charged ball only the charge closer to the centre counts, so the field grows with the distance instead of falling.
K Symmetry plus Gauss gives a field in one line, where a direct sum would take a page.
@ em_magnets#biot-savart | The field of a current
W A current makes a magnetic field. Cut the wire into short pieces, add their contributions, and any shape can be handled, coils included.
D Compare the sum over pieces with the exact formula for a circle, then make the pieces coarser and watch the error.
Q Doubling the number of turns of a coil does what to the field at its centre?
+ It doubles it.
- It quadruples it.
- It leaves it unchanged.
- It halves it.
X Each turn adds its own field, so the field grows with the number of turns and with the current.
N Keep the circle of radius 5 cm but move 10 cm along its axis. What field does the sum give, in µT? || z:Distance on the axis, or beside the middle of the piece (cm) := 10 || Field from the sum (µT) || 11.214 || 3
X It is {a} µT, well below the 126 µT at the centre: on the axis the field falls as 1/z³ once you are far from the loop.
K Biot–Savart is a sum. With enough pieces it is exact, and the error tells you how many you need.
@ em_induction#magnet-in-pipe | Eddy currents you can watch
W A magnet dropped through a copper pipe sinks slowly, although copper is not magnetic. Its own induced currents oppose the motion, and the energy becomes heat.
D Change the metal of the pipe, then the wall thickness. See how the final speed follows the conductivity.
Q Why does the magnet fall at a constant speed after a short while?
+ The drag grows with speed until it balances the weight.
- The field of the magnet decays.
- The pipe becomes magnetic.
- Gravity is screened by the copper.
X That balance is the terminal velocity; it is reached here within a few milliseconds.
N Change the pipe to aluminium. What is the final speed, in cm/s? || k:Pipe := Aluminium || Final speed (cm/s) || 10.182 || 3
X It is {a} cm/s, faster than in copper because aluminium conducts less well, so the braking currents are weaker.
K Eddy currents brake, heat and screen. The same physics limits every coil at high frequency.
@ em_induction#transformer | Turns, flux and iron
W A transformer changes voltage in the ratio of its turns. Its limits are set by the iron, which saturates, and by the resistance of the windings.
D Lower the number of primary turns until the iron leaves its linear range, then raise the frequency and watch the flux density fall.
Q Why does a 50 Hz transformer need a far larger core than a 50 kHz one of the same power?
+ The flux density needed per volt falls with frequency, so a high-frequency core can be small.
- Copper conducts better at high frequency.
- High-frequency iron has no losses.
- Low-frequency transformers must carry a larger current.
X That is why switched-mode power supplies are small and mains transformers are heavy.
N Keep everything else and raise the frequency to 400 Hz. What is the largest flux density in the iron, in T? || f:Frequency (Hz) := 400 || Largest flux density in the iron (T) || 0.16178 || 3
X It is {a} T, eight times less than at 50 Hz. Aircraft use 400 Hz for exactly this reason.
K Volts per turn follow the frequency times the flux. Saturation sets the floor on the size of the core.
@ em_induction#wireless-power | Coupling and quality
W Two resonant coils can pass energy across a gap. What matters is not the coupling alone but the coupling times the quality factor.
D Lower the coupling and raise the quality factors so that their product stays the same. Watch the efficiency.
Q Two coils are moved apart so the coupling halves. What keeps the efficiency the same?
+ Twice the quality factor of each coil.
- Twice the voltage of the source.
- Half the load resistance.
- Twice the frequency.
X Efficiency depends on k²Q₁Q₂, so halving k must be met by four times the product, twice the quality factor in each coil.
N Lower the coupling factor to 0.1. What is the best possible efficiency between the coils, in per cent? || k:Coupling factor := 0.1 || Best possible efficiency for these coils (%) || 87.526 || 3
X It is {a} per cent, down from 94 per cent at k = 0.2. The product kQ has fallen from 30 to 15.
K Resonance buys distance. The figure of merit is the coupling times the quality factor.
@ em_waves#plane-wave | What a wave carries
W Electric and magnetic field swing together, at right angles to each other and to the direction of travel. From the intensity alone every other quantity follows.
D Step through the sources, from sunlight to a focused petawatt laser, and watch the field strength and the photon flux.
Q The intensity of a beam is quadrupled. What happens to the electric field amplitude?
+ It doubles.
- It quadruples.
- It grows sixteen times.
- It stays the same.
X Intensity goes with the square of the field.
N Choose the microwave oven. What is the amplitude of the electric field, in kV/m? || k:Source := Microwave oven || Electric field, amplitude || 3.882 || 3
X About {a} kV/m, far below the 3 kV/mm at which air breaks down, and about four times the field of sunlight.
K One number, the intensity, fixes the fields, the energy density, the pressure and the photon flux.
@ em_guides#coaxial-cable | Why cables are fifty ohms
W A coaxial cable can be built for the lowest loss, the highest voltage or the largest power. The three best shapes differ, and 50 Ω is the compromise everyone settled on.
D Change the ratio of the diameters and watch the loss, the breakdown voltage and the power pass through their separate optima.
Q Why does the loss of a cable rise with frequency even when nothing else changes?
+ The current crowds into a thinner skin, so the resistance of the conductors grows.
- The dielectric becomes thicker.
- The impedance changes with frequency.
- Radiation leaks out of the shield.
X The skin depth falls as one over the square root of the frequency, and the loss follows.
N Raise the frequency to 10 GHz. What is the loss, in dB per metre? || f:Frequency (GHz) := 10 || Loss (dB per metre) || 1.3146 || 3
X It is {a} dB per metre, about 3.7 times the value at 1 GHz: the conductor loss grows as the square root of the frequency and the dielectric loss in proportion to it.
K Impedance comes from the geometry, loss from the skin effect and the filling, and the useful band ends where the second mode begins.
@ em_guides#cavity-resonator | A box that stores a wave
W Close a waveguide at both ends and the wave builds up. The quality factor says how many times the energy goes round before it is lost, and in an EPR spectrometer it sets the microwave field at the sample.
D Change the metal and the surface quality, then read the magnetic field at the sample and the shortest possible pulse.
Q What does a higher quality factor give an EPR spectrometer?
+ A stronger microwave field at the sample for the same power, and a narrower bandwidth.
- A larger sample volume.
- A higher resonance frequency.
- A shorter dead time.
X The field grows with the square root of the quality factor; the bandwidth falls in proportion to it.
N Raise the power to 1000 mW. What is the shortest 90° pulse of an electron spin, in ns? || P:Power (mW) := 1000 || Shortest 90° pulse of an electron spin (ns) || 75.929 || 3
X It is {a} ns. Five times the power gives only √5 times the field, and so a pulse shorter by the same factor.
K Quality factor and power both enter as a square root. Everything about pulse length follows from that.
@ em_radiation#small-dipole | Where a wave comes loose
W Close to a small antenna the field stores energy and falls steeply. Beyond about a sixth of a wavelength a wave detaches and carries energy away for ever.
D Move from a hundredth of a wavelength out to a hundred wavelengths and watch the ratio of the electric to the magnetic field settle at 377 ohms.
Q The same charge swings up and down a short antenna, only faster. Why does the radiated power grow with the fourth power of the frequency?
+ The current grows with the frequency, so its square with the frequency squared, and the radiation resistance grows with the frequency squared as well.
- Because the antenna becomes longer.
- Because the wavelength shrinks.
- It does not; it is independent of frequency.
X This is the same factor that makes the sky blue: short waves radiate and scatter far more strongly.
N Move to a tenth of a wavelength from the dipole. What is the ratio of the electric to the magnetic field there, in ohms? || r:Distance (wavelengths) := 0.1 || Electric / magnetic field (Ω, free wave 376.7) || 442.9 || 3
X It is {a} ohms, well away from the 377 ohms of a free wave: this is the near field, where energy is stored rather than radiated.
K Near field stores, far field radiates. The boundary sits near a sixth of a wavelength.
@ em_relativity#magnetism-from-motion | Magnetism is electricity in motion
W Electrons drift through a wire at a fraction of a millimetre per second, yet the magnetic force they produce is easy to measure. Seen from a moving frame, the same force is electric.
D Compare the magnetic force in the frame of the wire with the electric force in the frame of the moving charge. Then change the speed.
Q Why is the magnetic force so strong when the drift speed is less than a millimetre per second?
+ The charge of the electrons is enormous and almost exactly cancelled; a relative imbalance of 10⁻¹⁸ is enough.
- Because the electrons move faster than they appear to.
- Because the ions also move.
- Because the magnetic constant is large.
X Without the ions the electric force of the electrons alone would be about 10¹⁷ times the magnetic force.
N Raise the speed of the test charge to 10⁻³ of the speed of light. What is the electric field in the moving frame, in V/m? || v:Speed of the test charge, part of the speed of light (log₁₀) := -3 || Electric field in the moving frame (V/m) || 59.959 || 3
X It is {a} V/m. The field a charge sees depends on how it moves: electricity and magnetism are one field seen from two frames.
K A magnetic field in one frame is an electric field in another. Relativity is not an extra; it is the reason magnetism exists.
= FINAL
Q A field falls as 1/r³. What is the simplest source that does this?
+ A dipole: two opposite charges, or a small current loop
- A single point charge
- A long straight wire
- An infinite charged plate
X Each higher multipole falls one power faster than the one before.
Q Which statement about Gauss's law is right?
+ The flux through a closed surface counts only the charge inside it.
- The flux depends on where the charge sits inside.
- It holds only for spherical surfaces.
- It gives the field directly for any charge distribution.
X It gives the field directly only when symmetry tells you the direction and the magnitude on the surface.
Q A resonator has a quality factor of 10 000 at 10 GHz. How wide is its resonance?
+ About 1 MHz
- About 10 MHz
- About 100 kHz
- About 10 kHz
X The width is the frequency divided by the quality factor.
Q What limits the useful band of a coaxial cable at the top?
+ The frequency at which a second mode can propagate
- The breakdown voltage of the filling
- The skin depth reaching the surface
- The length of the cable
X Above that frequency the energy splits between modes that travel at different speeds.
Q Why does a short antenna radiate so poorly at low frequency?
+ Its length in wavelengths is tiny, and the radiation resistance falls with the square of it.
- Its resistance is too high.
- Low-frequency waves cannot travel in air.
- The near field absorbs the energy.
X That is why long-wave transmitters need masts hundreds of metres high.
`);
