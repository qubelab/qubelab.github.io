/* Learning path; the format is described in core.js. Answers are checked by self-test.js against the experiments. */
QPath.add('instruments',`
T Measuring a Weak Signal
L Beginner to intermediate
I Where noise comes from, how to beat it by averaging, modulating and filtering, how a converter can lie to you, and how to tell a real difference from a lucky one. Twelve steps through the electronics of a laboratory.
B School physics; no circuit theory needed.
G Name the noise that limits a measurement and estimate its size.
G Choose an averaging time, a modulation frequency and a sampling rate on purpose.
G Fit a line, judge how many parameters are justified, and quote an honest error.
@ signal_noise#thermal-noise | The noise of a resistor
W Every resistor makes noise, whatever it is made of. Its size follows from the temperature, the resistance and the bandwidth alone, and nothing can be done about it except to change one of the three.
D Raise the resistance tenfold and watch the voltage noise. Then cool the resistor to 77 K.
Q A resistor is cooled from 295 K to 77 K. By what factor does its voltage noise fall?
+ Just under two
- Four
- Nearly four
- It does not change
X The noise follows the square root of the temperature, and √(295/77) is about 1.96.
N Raise the resistance to 100 kΩ. What is the voltage noise density, in nV/√Hz? || R:Resistance (kΩ) := 100 || Voltage noise density (nV/√Hz) || 40.363 || 3
X {a} nV/√Hz, about three times the value at 10 kΩ, because the noise follows the square root of the resistance.
K Noise voltage grows as the square root of resistance, temperature and bandwidth. Narrow the bandwidth first; it is usually free.
@ signal_noise#shot-noise | Counting the grains of light
W Light arrives in photons and charge in electrons. That grain sets a floor that no amplifier can beat, and a good measurement is one that reaches it.
D Raise the photocurrent until the shot noise passes the thermal noise of the load resistor.
Q When does shot noise overtake the thermal noise of the load?
+ When the voltage across the load passes about 50 mV at room temperature.
- When the photocurrent passes 1 mA.
- When the bandwidth passes 1 MHz.
- Never; thermal noise always dominates.
X That is the 2kT/q of the experiment, and it is why photodiode amplifiers use large feedback resistors.
N Raise the photocurrent to 50 µA. What is the shot noise, in pA/√Hz? || I:Photocurrent (µA) := 50 || Shot noise (pA/√Hz) || 4.0027 || 3
X {a} pA/√Hz, about three times the value at 5 µA: shot noise grows as the square root of the current, while the signal grows in proportion to it.
K More light always improves the ratio, because the signal grows faster than its own noise.
@ signal_noise#signal-averaging | Why a hundred scans buy ten
W Repeating a measurement adds the signal in step and the noise out of step. The gain is the square root of the number of scans, and drift sets the point where it stops.
D Raise the number of scans and watch the gain follow √N, then add drift noise and watch it stop.
Q A spectrum needs four times the signal to noise ratio. How much longer must it be measured?
+ Sixteen times
- Four times
- Twice
- Eight times
X Time goes with the square of the improvement, which is why the last factor of two is so expensive.
N Raise the number of scans to 1024. What is the signal to noise after averaging? || n:Number of scans := 1024 || Signal to noise after averaging || 10.432 || 4
X {a}, a gain of about 32 over a single scan, and the drift is already beginning to show.
K Averaging buys square roots. Beyond a certain time, drift wins and more scans are wasted.
@ signal_detection#lock-in | Giving the signal a rhythm
W Modulate the signal, then multiply by the reference and average. Everything that does not share the rhythm disappears, including mains hum and the 1/f noise of the amplifier.
D Lower the modulation frequency below the 1/f corner and watch the noise rise. Then lengthen the time constant.
Q Why is a lock-in used above the 1/f corner of the amplifier?
+ Below it the amplifier's own noise rises steeply, and the lock-in cannot remove what arrives with the signal.
- Because the reference cannot be generated at low frequency.
- Because the filter is slower there.
- Because mains hum is at 50 Hz.
X Modulating at 1 kHz moves the measurement into the white part of the noise.
N Lengthen the time constant to 3 s. What is the signal to noise at the output? || t:Time constant (s) := 3 || Signal to noise at the output || 9.5618 || 4
X {a}, about three times better than with 0.3 s: ten times the averaging buys √10.
K Modulate where the noise is white, then integrate. A lock-in is an averager with a very narrow window.
@ signal_detection#matched-filter | The best filter for a known pulse
W If the shape of a pulse is known, the filter that gives the best signal to noise is the mirror image of the pulse itself. A long chirp then collapses into a short, strong spike.
D Compare the gain of the Gaussian pulse with the chirp, and watch two close pulses separate.
Q Why does a radar send a long chirp instead of a short pulse?
+ The matched filter compresses it, giving the resolution of a short pulse with the energy of a long one.
- Because a chirp travels further.
- Because a short pulse cannot be generated.
- Because the receiver is slow.
X The compression factor is the product of the pulse length and the swept bandwidth.
N Choose the chirp. What is the compression factor? || k:Pulse := Chirp || Compression factor (time × bandwidth) || 20 || 3
X {a}: a 10 µs pulse swept over 2 MHz is compressed to about half a microsecond.
K Energy sets the signal to noise, bandwidth sets the resolution, and a chirp lets you have both.
@ signal_fourier#sampling-aliasing | What a converter cannot know
W A converter looks at the signal only at certain moments. Anything above half the sampling rate comes back at the wrong frequency, and no amount of processing afterwards can undo it.
D Set a signal above half the sampling rate and read the observed frequency. Then switch the anti-aliasing filter on.
Q A 7 kHz signal is sampled at 10 kHz. Where does it appear?
+ At 3 kHz, with the phase running backwards
- At 7 kHz, correctly
- At 17 kHz
- Nowhere; it is simply lost
X The alias is the distance to the nearest multiple of the sampling rate.
N Raise the signal frequency to 12 kHz with the same 10 kHz sampling. What frequency is observed, in kHz? || f:Signal frequency (kHz) := 12 || Observed frequency (kHz) || 2 || 3
X {a} kHz. The only defence is an analogue filter before the converter.
K Filter first, then sample. Aliasing is the one error that cannot be repaired later.
@ signal_fourier#window-functions | Leakage at the ends of a record
W A finite record cuts a sine off at both ends, and the cut spreads the line across the whole spectrum. A window tapers the ends and trades resolution for a clean background.
D Hide a weak line next to a strong one, then switch from the rectangle to Hann and to Blackman.
Q What does a window function cost?
+ Resolution: every line becomes wider.
- Signal, which is lost at the ends.
- Accuracy of the frequency axis.
- Nothing; it is free.
X The trade is leakage against width, and which matters depends on whether the neighbour is weak or close.
N Choose the Blackman window. What is the highest side lobe, in dB? || w:Window := Blackman || Highest side lobe (dB) || -58.123 || 3
X {a} dB, against −13 dB for no window at all. The weak line comes out of the skirt of the strong one.
K No window is right for everything. Choose it by what you are trying to see next to what.
@ signal_filters#tuned-probe | Matching a coil to an amplifier
W A probe coil must look like 50 ohms at one exact frequency. Two capacitors do it, and a small error in either sends power straight back to the amplifier.
D Detune the tuning capacitor by a per cent and watch the reflection and the pulse length.
Q Why does a mismatched probe need a longer pulse?
+ Less power reaches the coil, and the field goes with the square root of the power.
- The coil has a lower quality factor.
- The frequency has shifted.
- The amplifier is slower.
X Half the power means a pulse about 1.4 times longer for the same flip angle.
N Detune the tuning capacitor by 1 per cent. What is the reflection at the wanted frequency, in dB? || dt:Detuning of the tuning capacitor (%) := 1 || Reflection at the wanted frequency (dB) || -3.8238 || 3
X {a} dB: a one per cent error already sends a noticeable part of the power back.
K Tune and match are two separate adjustments, and both are needed at the same frequency.
@ signal_coils#helmholtz-coil | A field you can trust
W Two rings one radius apart give a field that is even to fourth order in the middle. Three or four rings do better still, and the geometry matters far more than the current.
D Move the rings away from the Helmholtz distance and watch the deviation across the sample grow.
Q Why is the Helmholtz spacing exactly one radius?
+ At that distance the second derivative of the field of each ring cancels that of the other.
- It gives the strongest field.
- It uses the least wire.
- It makes the inductance smallest.
X The fourth-order term is left, which is why the field is so flat over a small sample.
N Move the rings to 1.4 radii apart. What is the largest deviation in the sample, in ppm? || d:Distance of the rings (in units of the radius) := 1.4 || Largest deviation in the sample (ppm) || 6373.8 || 4
X {a} ppm, against 114 ppm at the Helmholtz spacing: geometry, not current, decides homogeneity.
K A uniform field is a geometrical achievement. Check it with the deviation across the sample, not at the centre.
@ signal_coils#squid | The most sensitive magnetometer
W A superconducting ring with two weak links turns flux into voltage, one flux quantum at a time. It reaches femtotesla, which is how the field of a brain is measured.
D Enlarge the pick-up area and watch the field noise fall while the flux noise stays the same.
Q Why does a larger pick-up area lower the field noise but not the flux noise?
+ The flux noise belongs to the ring; a larger area turns a smaller field into the same flux.
- Because a larger ring is quieter.
- Because the critical current grows.
- It lowers both equally.
X That is why SQUIDs are used with large superconducting flux transformers.
N Enlarge the effective area to 3 mm². What is the field noise, in fT/√Hz? || A:Effective area for flux (mm²) := 3 || Field noise (fT/√Hz) || 0.53846 || 3
X {a} fT/√Hz, ten times better than with 0.3 mm², because the same flux noise now corresponds to ten times less field.
K Sensitivity in flux belongs to the device; sensitivity in field belongs to the geometry around it.
@ signal_data#linear-regression | A line and its errors
W The most used fit in science. The slope, the intercept and their errors follow from the scatter, and a prediction outside the measured range is far less certain than one inside it.
D Predict far outside the range of x and watch the uncertainty grow. Then add a hidden curvature and look at the residuals.
Q Where is a straight-line fit most certain?
+ At the mean of the x values.
- At the origin.
- At the first point.
- Everywhere equally.
X The line pivots about that point, which is why the intercept is usually the worst-known number of the fit.
N Predict at x = 30 instead of 14. What is the uncertainty of a new point there? || x:Predict at x := 30 || Uncertainty of a new point there (±) || 3.1683 || 4
X ±{a}, against ±1.67 at x = 14. Extrapolation is expensive.
K Quote the error with the number, and be suspicious of any value read outside the data.
@ signal_data#model-selection | How many parameters are honest
W More parameters always fit better, even when all they fit is noise. Information criteria and cross-validation charge a price for each one and so find the right number.
D Raise the degree shown above the true degree and watch the fit to the data improve while the error on new data grows.
Q What distinguishes a better model from a better fit?
+ A better model predicts data it has not seen.
- A better model has a smaller residual.
- A better model has more parameters.
- A better model has a higher R².
X That is the single most useful idea in data analysis, and the reason cross-validation exists.
N Raise the noise to 1.0. Which degree does cross-validation choose? || s:Noise := 1 || Degree chosen by cross-validation || 1 || 3
X Degree {a}. With more noise, the data no longer support as many parameters, and the criteria notice.
K Fit quality is not model quality. Ask what the model predicts, not how closely it follows the points.
= FINAL
Q A measurement is limited by thermal noise. Which change helps most?
+ Narrowing the bandwidth
- Using a longer cable
- Raising the gain of the amplifier
- Using a larger resistor
X Gain raises signal and noise together; bandwidth is the only free parameter of the three.
Q Why does a lock-in amplifier escape 1/f noise?
+ It moves the measurement to a frequency where the noise is white.
- It subtracts the noise measured separately.
- It averages for longer.
- It filters the mains frequency.
X Modulation is the cheapest way to move a slow measurement into a quiet band.
Q A signal at 12 kHz is sampled at 10 kHz with no filter. What is recorded?
+ A 2 kHz signal that was never there
- Nothing
- The correct 12 kHz signal
- A 22 kHz signal
X An alias is indistinguishable from a real signal at that frequency.
Q Averaging improves the signal to noise ratio by a factor of ten. How many scans were needed?
+ A hundred
- Ten
- A thousand
- Twenty
X The gain is the square root of the number of scans.
Q Which statement about fitting is right?
+ A model with more parameters always fits better and may predict worse.
- The model with the smallest residual is the best model.
- R² close to one proves the model is right.
- Errors on parameters do not depend on the range of the data.
X All three wrong answers are mistakes made in print every week.
`);
