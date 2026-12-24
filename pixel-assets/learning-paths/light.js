/* Learning path; the format is described in core.js. Answers are checked by self-test.js against the experiments. */
QPath.add('light',`
T Light, Molecules and Detectors
L Beginner to intermediate
I Follow a photon: it is absorbed, moves through the molecule, comes out again and is measured. You will learn what limits each step, up to images beyond the diffraction limit.
B School chemistry and the idea of energy levels.
G Turn absorbance, lifetime and quantum yield into rates.
G Use quenching and FRET to learn about distances and access.
G Find out whether light, optics or electronics limits a measurement.
@ photo_absorption#light-units | How much light is that?
W Photochemistry counts photons, and lamps are sold in watts. The two must be translated.
D Change the wavelength at a fixed power and watch the number of photons. Then compare the energy with different bonds.
Q Two lamps give 10 mW each, one blue and one red. Which gives more photons per second?
+ The red one, because each red photon has less energy
- The blue one, because blue photons are stronger
- Both the same, because the power is the same
- It depends on the size of the lamp
X The number of photons is the power divided by the energy per photon.
N What is the energy of one mole of photons at 300 nm? || nm:Wavelength (nm) := 300 || Per mole of photons (kJ/mol) || 398.76 || 1
X It is {a} kJ/mol, more than a C–C single bond but a little less than a typical C–H bond.
K The energy of a photon depends on the colour alone. Reactions count photons, not watts.
@ photo_absorption#beer-lambert | How much is absorbed?
W Absorbance is the most used number in the laboratory. It is simple, until the sample is too dark.
D Raise the concentration step by step. Watch the measured absorbance fall behind the true one.
Q A sample has an absorbance of 2. How much of the light passes through?
+ 1 %
- 2 %
- 50 %
- 20 %
X The transmitted share is 10⁻². Each unit of absorbance takes away a factor of ten.
N The concentration is 150 µM and there is 0.1 % stray light. What absorbance does the instrument show? || c:Concentration (µM) := 150 || Measured absorbance || 2.6994 || 2
X It shows {a} instead of 3. Stray light sets a ceiling, so dilute dark samples.
K Measure between about 0.1 and 1. Above 2, stray light often decides the reading.
@ photo_absorption#franck-condon | Why bands have shapes
W Absorption is not a single line. The nuclei are too slow to follow the electron, and this writes a pattern of vibrations into the spectrum.
D Raise the Huang–Rhys factor from 0 and watch the strongest line move away from the 0–0 line.
Q Why is fluorescence usually redder than absorption?
+ The excited molecule relaxes before it emits, so some energy becomes heat.
- The photon loses energy on its way to the detector.
- Emission has a larger speed of light.
- The molecule always emits two photons.
X The gap between the two bands is the Stokes shift. It separates the emission from the excitation light.
N The Huang–Rhys factor is 3. How large is the Stokes shift? || S:Huang–Rhys factor S := 3 || Stokes shift 2Sħω (cm⁻¹) || 8400 || 2
X It is {a} cm⁻¹. A larger change of shape gives a larger shift.
K The change of shape between the two states sets the width and the Stokes shift.
@ photo_emission#jablonski | A race with several exits
W An excited molecule can emit, cool down silently or change to a triplet. The fastest way wins most of the molecules.
D Raise the rate of internal conversion and watch the quantum yield and the lifetime fall together.
Q A new, fast way out of the excited state is added. What happens to the fluorescence?
+ Both the quantum yield and the lifetime fall.
- The quantum yield falls, but the lifetime grows.
- Only the colour changes.
- The radiative rate falls.
X The radiative rate stays the same, but fewer molecules live long enough to emit.
N Internal conversion is raised to 100 × 10⁶ per second. What is the fluorescence lifetime? || ki:Internal conversion (10⁶ s⁻¹) := 100 || Fluorescence lifetime (ns) || 3.3333 || 2
X It is {a} ns, one divided by the sum of all three rates.
K Quantum yield = radiative rate × lifetime.
@ photo_emission#tcspc | Timing single photons
W Lifetimes are nanoseconds. Counting single photons with a fast clock measures them with great precision.
D Compare the fit with one lifetime and with two. Look at the residuals, not only at the curve.
Q A fit gives a reduced χ² of 6 and wavy residuals. What does this mean?
+ The model is wrong or incomplete; more than one lifetime may be present.
- The fit is excellent.
- The laser is too weak.
- The lifetime is 6 ns.
X A good fit has χ² close to 1 and residuals without a pattern.
N 80 % of the molecules have the short lifetime of 1.2 ns, the others 4 ns. What is the amplitude-averaged lifetime? || a:Amplitude fraction of lifetime 1 := 0.8 || Amplitude-averaged lifetime (ns) || 1.76 || 2
X It is {a} ns. The intensity average is longer, because long-lived molecules give more photons.
K Check the residuals. State which average lifetime you use.
@ photo_transfer#stern-volmer | Switching off the light
W A quencher shows whether a dye can be reached from outside. It also shows how fast molecules meet.
D Compare the two curves for intensity and lifetime. Then remove the binding.
Q The intensity falls when a quencher is added, but the lifetime stays the same. What happens?
+ Static quenching: the quencher is bound before the light arrives.
- Dynamic quenching by collisions
- The dye bleaches slowly
- The detector is saturated
X Bound molecules are dark from the start. The free ones live as long as before.
N There is no binding, and the quencher concentration is 100 mM. How large is F₀/F? || Ks:Binding constant (M⁻¹) := 0; Q:Quencher concentration (mM) := 100 || F₀/F || 6 || 2
X It is {a}. Without binding, the ratio of the lifetimes is the same.
K Intensity alone cannot tell static from dynamic quenching. The lifetime can.
@ photo_transfer#fret-distance | A ruler made of light
W Energy can jump from one dye to another without a photon. The jump depends so strongly on distance that it measures nanometres.
D Move the distance through the Förster radius and watch the efficiency. Then add a spread of distances.
Q At which distance does FRET react most strongly to a small change?
+ Near the Förster radius
- At zero distance
- At ten times the Förster radius
- Equally at all distances
X The curve is steepest near R₀, where about half of the energy is transferred.
N All pairs are exactly 7 nm apart (no spread). What is the efficiency? || r:Mean distance (nm) := 7; s:Spread of distances, σ (nm) := 0 || Efficiency || 0.17407 || 2
X It is {a}. The Förster radius is 5.4 nm, so little is left at 7 nm.
K FRET works from about 0.7 to 1.4 times the Förster radius.
@ optics_instruments#spectrometer | Splitting the colours
W The spectrum you record is the real one, blurred by the instrument. It helps to know which part blurs most.
D Close the slit until the sodium lines separate cleanly. Then find out when closing it further no longer helps.
Q The slit is already the smallest contribution to the resolution. What does closing it further do?
+ It costs light without improving the resolution much.
- It doubles the resolution.
- It moves the lines to the blue.
- It removes stray light and noise completely.
X The widest contribution decides. Then a finer grating, a longer focal length or smaller pixels help.
N The slit is closed from 50 to 10 µm. What is the combined resolution? || s:Slit width (µm) := 10 || Combined resolution (nm) || 0.044159 || 2
X It is {a} nm. Now the pixels limit it, not the slit.
K Match slit, grating and pixels. Every improvement of the resolution costs light.
@ signal_noise#shot-noise | The grain of light
W Even a perfect detector is noisy, because photons arrive at random. This is the best that any light measurement can do.
D Raise the photocurrent until the shot noise is larger than the noise of the resistor.
Q The light is made four times brighter in a measurement limited by shot noise. What happens to the signal-to-noise ratio?
+ It doubles.
- It becomes four times better.
- It stays the same.
- It becomes 16 times better.
X The signal grows four times and the noise only twice.
N The photocurrent is 20 µA. How large is the shot noise? || I:Photocurrent (µA) := 20 || Shot noise (pA/√Hz) || 2.5315 || 2
X It is {a} pA/√Hz, twice the value for 5 µA.
K Shot noise grows with the square root of the light. More light is the simplest cure.
@ signal_detection#lock-in | Hearing a whisper
W Small signals often drown in slow drift and hum. A lock-in moves the signal to a quiet frequency and listens only there.
D Lower the modulation frequency towards 50 Hz and watch the noise grow. Then lengthen the time constant.
Q What do you pay for a longer time constant of a lock-in?
+ The output reacts more slowly.
- The signal becomes smaller.
- The hum becomes larger.
- The modulation frequency falls.
X A narrower noise band and a slower response are the same thing.
N The time constant is ten times longer, 3 s. What is the signal-to-noise ratio at the output? || t:Time constant (s) := 3 || Signal to noise at the output || 9.5618 || 2
X It is {a}. Ten times the time gives about √10 ≈ 3.2 times more.
K Modulate the signal, choose a quiet frequency, and trade time for noise.
@ photo_techniques#sted | Beyond the diffraction limit
W Light cannot be focused below about half its wavelength. STED gets around this by switching off molecules at the edge of the spot.
D Raise the depletion intensity until the two molecules separate. Then add a little light in the centre of the ring.
Q How does STED get below the diffraction limit?
+ Only molecules in the middle of the spot are still allowed to shine.
- The beams are focused more tightly than diffraction allows.
- It uses X-rays instead of light.
- It moves the molecules further apart.
X Both beams obey diffraction. The trick is the saturation of a molecular transition.
N The depletion intensity is 400 times the saturation value. What resolution does the formula give? || I:Depletion intensity (multiple of the saturation intensity) := 400 || STED formula d/√(1 + I/I_s) (nm) || 11.593 || 2
X It gives {a} nm, twenty times better than the confocal limit.
K Super-resolution uses the states of molecules, not better lenses.
= FINAL
Q A dye has a quantum yield of 0.5 and a lifetime of 5 ns. What is its radiative rate?
+ 10⁸ per second
- 2 × 10⁸ per second
- 2.5 × 10⁹ per second
- 5 × 10⁷ per second
X The radiative rate is the quantum yield divided by the lifetime: 0.5 / 5 ns.
Q In a FRET pair, the donor becomes darker and its lifetime shorter when the acceptor is added. Why is the lifetime the better proof?
+ It does not depend on concentration or on lost dye.
- It is always longer than the intensity.
- It can be measured without light.
- It does not depend on temperature.
X Intensity also falls by dilution, bleaching or reabsorption.
Q A weak fluorescence signal sits on a large, slowly drifting background. Which step helps most?
+ Modulate the excitation and detect with a lock-in
- Widen the slit of the spectrometer completely
- Measure the absorbance above 3
- Use a detector with a larger dark current
X The background does not follow the modulation, so it disappears from the output.
Q Two spectral lines overlap. The slit contributes 0.3 nm, the pixels 0.05 nm. What do you change first?
+ The slit
- The pixels
- The detector cooling
- The laser power
X The widest contribution sets the resolution.
Q A photon has more energy than a bond in the molecule. Does the bond break?
+ Not necessarily; the energy may be emitted or turned into heat first.
- Always, because energy is conserved.
- Never, because light only moves electrons.
- Only in the dark
X Enough energy is necessary, but the excited state must also lead to that bond, and fast enough.
`);
