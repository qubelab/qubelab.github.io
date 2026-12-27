/* Learning path; the format is described in core.js. Answers are checked by self-test.js against the experiments. */
QPath.add('imaging',`
T From Pixels to a Number
L Beginner to intermediate
I A microscope image is data, not a picture. Eleven steps on sampling, noise, blur, thresholds and tracking, and on the ways each of them quietly changes the number you report at the end.
B No prior image analysis; some familiarity with a microscope helps.
G Choose a pixel size, an exposure and a filter with reasons.
G Say how a threshold biases every size and count that follows it.
G Read a mean squared displacement and a localisation precision.
@ micro_pixels#sampling-and-nyquist | How small must a pixel be
W The lens has already decided the finest detail in the image. The camera can only keep it or throw it away, and the rule is to sample the spot at least twice.
D Make the pixels larger and watch the dip between two beads fill in, although the lens has not changed.
Q Why is there nothing to gain from pixels much smaller than half the spot?
+ The lens passes no finer detail, so the extra pixels only split the same photons into smaller counts.
- Smaller pixels blur the image.
- The camera cannot read them quickly enough.
- There is always something to gain.
X Oversampling costs signal to noise and field of view and buys nothing but file size.
N Set the pixel size to 130 nm. What is the dip between the two beads, in per cent? || px:Pixel size in the sample (nm) := 130 || Dip between the two beads (%) || 18.662 || 4
X {a} per cent, well under the 26 per cent that counts as resolved: the beads merge because of the camera, not the lens.
K Sample the spot twice. Half of the full width at half maximum is the largest useful pixel.
@ micro_pixels#photon-shot-noise | The noise that is the light
W Photons arrive at random. The spread of a count is its own square root, and that is the floor under every measurement of brightness.
D Lower the photons per pixel and watch the relative error grow. Then average several frames.
Q A pixel collects 100 photons. What is the relative uncertainty of its brightness?
+ Ten per cent
- One per cent
- Thirty per cent
- It depends on the camera
X √100 = 10, so the error is 10 in 100.
N Raise the photons per bright pixel to 200. What is the relative error of one pixel, in per cent? || ph:Mean photons per bright pixel := 200 || Relative error of one pixel (%) || 7.0711 || 4
X {a} per cent, half the error at 50 photons, because four times the light halves the noise.
K Precision is bought with photons, and a hundredfold precision costs ten thousand times the light.
@ micro_pixels#camera-gain | What a count is worth
W A camera reports counts, not photons. Point it at an even light, plot the variance against the mean, and the slope gives the gain while the intercept gives the read noise.
D Raise the read noise and watch the intercept of the line rise while the slope stays put.
Q Why must the gain be known before intensities are compared between experiments?
+ Counts are arbitrary; only electrons or photons can be compared, and the gain converts them.
- Because the offset changes with temperature.
- Because the camera drifts.
- It need not be; counts are enough.
X It is also the only way to know how many photons a measurement really rests on.
N Raise the true read noise to 8 electrons. How many photons are needed before shot noise equals read noise? || read:True read noise (electrons) := 8 || Photons for which shot noise equals read noise || 64 || 3
X {a} photons, against 6 with a read noise of 2.5. Below that the camera, not the light, limits the picture.
K Gain and read noise turn a picture into a measurement. Measure them once for each camera setting.
@ micro_filters#gaussian-smoothing | Smoothing, and what it costs
W Blurring averages neighbouring pixels, so the noise falls as the square root of the number averaged. Everything smaller than the blur goes with it.
D Raise the blur and watch the signal to noise and the error against the truth pass through different optima.
Q Why is the best blur for signal to noise larger than the best blur for accuracy?
+ Signal to noise keeps improving while the object is being smeared, and accuracy does not.
- Because noise grows with the blur.
- Because the object is round.
- They are the same blur.
X Which one matters depends on whether you want to see the object or measure it.
N Raise the blur to σ = 3 pixels. By what factor does the signal to noise improve? || sig:Blur width σ (pixels) := 3 || Gain || 5.2307 || 4
X A gain of {a}, against 4.6 at σ = 1.5, and yet the error against the truth is now worse: the blur is eating the object itself.
K Match the filter to the object. A filter wider than the feature destroys what it was meant to show.
@ micro_restore#the-point-spread-function | The spot a point becomes
W A single molecule is far smaller than the wavelength, so its image is the point spread function: an Airy pattern across the focal plane and an hourglass along the axis.
D Lower the numerical aperture and watch the spot widen in the plane and, far more strongly, along the axis.
Q Why is the resolution along the axis so much worse than across it?
+ The lens collects only a cone of directions, so the range of wave vectors along the axis is much smaller.
- Because the sample moves.
- Because the camera has square pixels.
- Because of spherical aberration.
X Even a perfect objective has an axial resolution about three times worse than its lateral one.
N Lower the numerical aperture to 0.8. Where is the first dark ring of the Airy pattern, in nm? || na:Numerical aperture := 0.8 || First dark ring of Airy, 0.61λ/NA (nm) || 396.5 || 3
X {a} nm, against 227 nm at NA 1.4. Resolution is bought with aperture.
K The point spread function is the fingerprint of the microscope. Measure it with beads before trusting any restoration.
@ micro_restore#richardson-lucy | Deconvolution that keeps photons
W Richardson–Lucy asks which positive object would most likely have produced the photons that were counted. It sharpens more than a linear filter, and it can be pushed too far.
D Raise the iterations well past the optimum and watch a smooth object break into speckle while the total count stays the same.
Q What goes wrong when deconvolution is iterated too long?
+ Noise is amplified into structure that looks like detail but is not.
- Photons are lost from the image.
- The image becomes blurred again.
- The algorithm diverges to infinity.
X The total counts are conserved, which is exactly why the roughness has to come from somewhere.
N Raise the iterations to 100. How rough is a smooth object afterwards, in per cent? || it:Iterations := 100 || Roughness inside a smooth object (%) || 8.3682 || 4
X {a} per cent, against 4.4 per cent after ten iterations. The object itself is smooth to 0.03 per cent.
K Stop deconvolution at the optimum, and judge it on a known object before using it on an unknown one.
@ micro_segment#global-threshold | One number that decides everything
W Segmentation turns a picture into objects, and everything counted afterwards depends on it. Otsu's threshold splits the histogram as well as a single number can.
D Lower the photons until Otsu's threshold drifts away from the one that fits the truth.
Q When does a single global threshold fail?
+ When the background is uneven, so the same number is too high in one corner and too low in another.
- When the objects are round.
- When the camera has a high gain.
- When there are more than ten objects.
X That is what local thresholds and background subtraction are for.
N Lower the photons in the objects to 80. What is the overlap with the truth, as intersection over union? || ph:Photons in the objects := 80 || Overlap with the truth (intersection over union) || 0.92718 || 4
X {a}, down from 0.96 at 250 photons. The threshold has not changed its rule; the data have become worse.
K Report the segmentation method with the result. Without it, the number means nothing.
@ micro_segment#threshold-bias | The size you measure is the threshold you chose
W The edge of a blurred object is a slope, and where the threshold cuts the slope decides the size. Move the threshold and every diameter, area and volume moves with it.
D Move the threshold from 30 to 70 per cent and watch the measured radius change although the object has not.
Q Two groups report cell areas that differ by fifteen per cent. What should be checked first?
+ Whether they used the same threshold rule.
- Whether they used the same microscope.
- Whether the cells were the same age.
- Whether the pixel size was calibrated.
X A systematic bias of that size comes out of the analysis far more often than out of the biology.
N Set the threshold to 70 per cent of the object brightness. What is the error of the area, in per cent? || th:Threshold (% of the object brightness) := 70 || Error of the area (%) || -33.78 || 4
X {a} per cent: the area comes out a third too small, with no noise involved at all.
K A threshold is a measurement decision. Fix it once, apply it to every condition, and say what it was.
@ micro_measure#colocalisation | Together, or merely nearby
W Two stains may mark the same structures or merely the same cell. Correlation and overlap answer different questions, and both need a control against chance.
D Lower the true shared fraction to zero and watch what the Pearson coefficient still reports.
Q Why is a shuffled control needed for colocalisation?
+ Dense spots overlap by chance, so some signal is expected even when nothing is shared.
- Because the channels have different brightness.
- Because the microscope is not aligned.
- Because Pearson's coefficient is biased.
X Here five of the matches are expected by chance alone, out of thirty found.
N Set the share truly sharing a place to 0 per cent. What is the Pearson correlation? || frac:Share of channel one that truly shares a place (%) := 0 || Pearson correlation || 0.055936 || 5
X {a}: with nothing shared the correlation is near zero, as it should be, and the chance matches remain.
K Colocalisation at this resolution means within 200 nm. That is a long way for a molecule.
@ micro_movies#localisation-precision | Better than the spot is wide
W The centre of a spot can be found far more precisely than the spot is wide. The precision falls as one over the square root of the photons, and that is the whole basis of super-resolution.
D Raise the photons per molecule a hundredfold and watch the precision improve tenfold.
Q A molecule gives four times as many photons. What happens to the localisation precision?
+ It improves twofold.
- It improves fourfold.
- It does not change.
- It worsens twofold.
X Square root again: four times the photons, half the uncertainty.
N Raise the photons per molecule to 5000. What is the measured precision, in nm? || ph:Photons per molecule := 5000 || Precision measured (nm) || 1.2878 || 5
X {a} nm, against 3.5 nm with 500 photons, and the spot itself is 187 nm wide.
K Resolution and precision are different things. One molecule at a time can be placed to a nanometre.
@ micro_movies#mean-squared-displacement | How far, in how long
W The average squared displacement against lag time gives the diffusion coefficient from its slope. Short tracks and few of them make that slope very uncertain.
D Lower the number of tracks and watch the scatter of the single-track values, then shorten the tracks.
Q Why are only the first few lags used in the fit?
+ Long lags come from few independent intervals and are very noisy and correlated.
- Because diffusion stops at long times.
- Because the camera drifts.
- Because the fit is linear only at short times.
X A rule of thumb is to use the first quarter of the lags, or fewer.
N Shorten the tracks to 15 frames. What diffusion coefficient comes from the averaged curve, in µm²/s? || len:Frames per track := 15 || From the averaged curve || 0.19306 || 5
X {a} µm²/s against the true 0.2. Shorter tracks still give the right answer on average; it is the scatter that grows.
K The slope is the answer, the intercept is the localisation error, and the number of tracks is the precision.
= FINAL
Q A camera has 6.5 µm pixels and the objective magnifies 60 times. Is 520 nm light at NA 1.4 properly sampled?
+ Very nearly: a pixel covers 108 nm in the sample, just above half the 191 nm spot.
- No: the pixels are far too large.
- No: the pixels are far too small.
- It cannot be decided without the camera's gain.
X This is the standard combination for exactly that reason.
Q Which measurement is biased by the choice of threshold?
+ Every size, area and volume of an object with a blurred edge.
- Only the number of objects.
- Only the total intensity.
- None, if the threshold is applied consistently.
X Consistency removes the difference between conditions, not the bias itself.
Q Deconvolution conserves the total counts, yet a smooth object becomes speckled. Why?
+ The counts have been rearranged into noise-driven structure.
- Photons were created by the algorithm.
- The background was subtracted twice.
- The point spread function was too wide.
X Conservation is a useful check, but it does not prove that the result is right.
Q What does the intercept of a mean squared displacement curve measure?
+ The localisation error, twice its square per dimension.
- The diffusion coefficient.
- The frame rate.
- Nothing; it should pass through the origin.
X A positive intercept is expected and should be reported, not forced to zero.
Q Which change improves a localisation precision of 20 nm to 10 nm?
+ Collecting four times as many photons per molecule.
- Halving the pixel size.
- Doubling the frame rate.
- Doubling the numerical aperture.
X Numerical aperture above 1.4 is hardly available; photons are the parameter you control.
`);
