/* Theory, equations and reference keys: from light to pixels. */
QSeq.notes(String.raw`
#sampling-and-nyquist
A picture is a set of samples of a continuous light field. The optics already limit how finely that field can vary: nothing passes beyond the cut-off frequency of 2NA/λ. To record everything that does pass, the pixel must be no larger than half the period of that finest detail, which puts the largest useful pixel at about λ/(4NA) in the sample, or roughly a hundred nanometres for a good oil lens in green light. A larger pixel folds fine detail down onto coarse detail, which cannot be undone afterwards; a much smaller one spreads the same photons over more pixels and buys nothing but noise.
= f_c = \frac{2\text{NA}}{λ} || Cut-off frequency of the objective
= Δx ≤ \frac{1}{2f_c} = \frac{λ}{4\text{NA}} || Largest pixel that samples fully
= d_{\text{FWHM}} ≈ \frac{0.51λ}{\text{NA}} || Width of the spot
@ nyquist1928 shannon1949 pawley2006 heintzmann2006
? The finest spacing of a pattern that still survives sampling, against the size of the pixel.
+ Shows aliasing directly, as a coarse pattern appearing where a fine one was.
+ The limit follows from the optics, so it can be worked out before the experiment.
- Square pixels sampling a round spot; real sensors have a fill factor and crosstalk.
- No account of the extra signal to noise gained by slightly coarser sampling.
#pixel-size-calibration
Everything measured in micrometres rests on one number: how far the stage moves per pixel. It is measured with a stage micrometer or beads of known spacing, and it belongs to a pairing of objective, camera and any intermediate magnification. An error in it passes into a length once, an area twice and a volume three times, and nothing in the analysis can reveal it.
= Δx = \frac{p_{\text{sensor}}}{M_{\text{obj}}M_{\text{extra}}} || Pixel in the sample from the magnification
= \frac{δA}{A} = 2\frac{δΔx}{Δx} || An area carries the error twice
@ waters2009 north2006 pawley2006
? The distance between features of known spacing, counted in pixels.
+ The error is systematic and therefore measurable once and for all.
+ Needs only a ruled slide, not a special instrument.
- Assumes the magnification is uniform across the field, which fails at the edges of a wide field.
- Says nothing about the step in depth, which must be calibrated separately.
#bit-depth-and-clipping
A camera turns photons into counts, and the number of bits decides how finely those counts are recorded. Eight bits give 256 levels, which is coarse enough to lose real differences in a dim sample; twelve or sixteen bits are the usual choice. The number of bits does not change what the camera collects: it only sets the step between levels, and that step should be smaller than the noise so that the noise itself dithers the quantisation.
= N_{\text{levels}} = 2^{b} || Levels available at b bits
= σ_{\text{quant}} = \frac{q}{\sqrt{12}} || Noise added by a step of q counts
= \text{DR} = \frac{N_{\text{full}}}{σ_{\text{read}}} || Dynamic range of the sensor
@ janesick2007 waters2009 pawley2006
? The error added by recording a smooth signal with a limited number of levels.
+ Shows that quantisation matters only when the step is larger than the noise.
+ Clipping at the top and bottom is visible in the histogram.
- A single flat scene; real pictures have structure that hides the steps.
- No account of the display, where eight bits are usually enough.
#photon-shot-noise
Photons arrive independently, so their number in a given time follows a Poisson distribution whose variance equals its mean. The relative noise therefore falls as one over the square root of the number collected, and that limit applies to a perfect detector: no camera, no filter and no algorithm can beat it. Everything else the camera adds sits on top of it.
= P(k) = \frac{λ^k e^{-λ}}{k!} || Poisson distribution
= σ = \sqrt{λ} || Spread equals the square root of the mean
= \text{SNR} = \frac{λ}{\sqrt{λ}} = \sqrt{λ} || Signal to noise from photons alone
@ pawley2006 janesick2007 waters2009
? The spread of repeated measurements of the same brightness, against that brightness.
+ Demonstrates the fundamental limit against which cameras should be judged.
+ The square root law can be read straight off the plot.
- Ignores the quantum efficiency, which reduces the photons that count.
- Assumes the illumination is steady, so only the detection is random.
#camera-gain
A camera reports counts, not photons, and the conversion is the gain. It is measured without any special equipment by the photon transfer method: image a uniform field at several brightnesses, plot the variance of the counts against their mean, and the slope is one over the gain, while the intercept is the squared read noise. Every statement about photon numbers, and every noise model used in deconvolution or denoising, depends on this one calibration.
= \text{var}(S) = \frac{1}{g}\bar S + σ_{\text{read}}^2 || Photon transfer curve
= g = \frac{\text{photons}}{\text{count}} || Definition of the gain
= σ_{\text{total}}^2 = \frac{λ}{g^2} + σ_{\text{read}}^2 || Noise of one pixel in counts
@ janesick2007 pawley2006 huang2013
? The variance of a uniform field against its mean, over a range of exposures.
+ Gives both the gain and the read noise from one series of pictures.
+ Needs only a flat field, which any lamp provides.
- Assumes every pixel shares the same gain, which is false for a scientific CMOS sensor.
- Nonlinearity near saturation bends the curve and must be excluded from the fit.
#read-noise-and-dark
Two camera noises do not come from the sample. Read noise is added each time a pixel is read out and does not depend on exposure; dark current accumulates with time and doubles roughly every six or seven degrees of temperature. In a bright picture both vanish beneath the photon noise; in a faint one the read noise decides whether anything is seen at all, which is why a scientific CMOS with one electron of read noise can out-perform a cooled camera at short exposures.
= σ_{\text{total}}^2 = λ + D t + σ_{\text{read}}^2 || The three noises together
= D(T) = D_0 2^{(T-T_0)/ΔT} || Dark current against temperature
= \text{SNR} = \frac{λ}{\sqrt{λ + Dt + σ_{\text{read}}^2}} || Signal to noise with all three
@ janesick2007 huang2013 pawley2006
? The noise of a picture against exposure time, with the sample dark and with it bright.
+ Separates the noise that grows with time from the noise that does not.
+ Shows where each noise dominates, which settles how long to expose.
- Uses a single read noise for all pixels; real sensors have a distribution of them.
- Clock-induced charge and amplifier glow are not included.
#flat-field
Illumination is never even and no two pixels respond alike, so the recorded brightness is the true brightness times a gain map plus an offset. The correction follows from that model: subtract a dark frame, divide by a flat frame that has itself been dark-subtracted, and rescale. Without it, the same object measured at the edge of the field reads tens of per cent lower than at the centre, which is the commonest systematic error in quantitative fluorescence microscopy.
= S = G(x,y)\,I(x,y) + O(x,y) || What the camera records
= I = \frac{S - O}{G} || The correction
= G = \frac{F - O}{\bar{F - O}} || The gain map from a flat frame
@ waters2009 model2001 smith2015 peng2017
? The brightness of the same object placed at different positions in the field.
+ The correction is exact for the model and needs only two extra pictures.
+ Shows the error that remains if the flat frame carries its own background.
- A uniform fluorescent slide is hard to make; a real flat frame has its own structure.
- The model has no term for stray light, which is not multiplicative.
#background-and-offset
Three different things are often called background and only two should be removed. The camera offset is a constant added by the electronics and is removed with a dark frame. Stray and out-of-focus light is real light, varies across the field and must be measured where there is no object. The readout noise is a spread and cannot be subtracted at all. A measurement of amount must subtract the first two before any ratio or sum is formed, because a background left in a denominator bends every ratio towards one.
= S = I + B + O || Signal, background and offset
= I = S - O - \hat B || What should be removed
= \frac{I_1 + B}{I_2 + B} → 1 \quad \text{as} \quad B → ∞ || A background pulls every ratio towards one
@ waters2009 north2006 wolf2007
? The brightness of an object measured with and without the local background removed.
+ Makes the three kinds of background separable and visible.
+ Shows that a ring around each object is a better estimate than one global value.
- The background here is smooth; real stray light has structure of its own.
- No treatment of autofluorescence, whose spectrum differs from the dye.
#hot-pixels
Every sensor has pixels that read high or low whatever the light, and a scientific CMOS sensor has thousands of them because each pixel has its own amplifier. They are fixed, so they are found once from a dark frame and a bright frame, and corrected by replacing each with the median of its neighbours. Left alone they survive every filter, are found by every spot detector and appear in every maximum projection.
= |S - \text{med}_{3×3}| > kσ \quad \text{marks a bad pixel} || The usual test
= S_{\text{fixed}} = \text{med}_{3×3}(S) || Replacement by the neighbourhood median
@ huang2013 janesick2007 pawley2006
? The number of pixels found as objects when none are present.
+ A map of bad pixels made once serves every later picture.
+ Shows why a median filter removes them and a mean filter smears them.
- Assumes bad pixels are isolated; columns and clusters need a different repair.
- Replacing a pixel invents data and must be recorded as such.
#binning
Adding neighbouring pixels together before reading them out collects the same photons into fewer, brighter pixels and pays the read noise once instead of four times. The gain in signal to noise is therefore between one, when photons dominate, and the number of pixels binned, when read noise dominates. The cost is resolution: a two by two bin doubles the pixel and may push the sampling past the Nyquist limit.
= S_{\text{bin}} = \sum_{i=1}^{m}S_i || Counts after binning m pixels
= \text{SNR}_{\text{bin}} = \frac{mλ}{\sqrt{mλ + σ_{\text{read}}^2}} || With one read per bin
= \frac{\text{SNR}_{\text{bin}}}{\text{SNR}_1} = \sqrt{m} \quad \text{to} \quad m || The range of the gain
@ pawley2006 janesick2007 waters2009
? The signal to noise of a binned picture against an unbinned one, at the same exposure.
+ Shows exactly when binning helps and when it only costs resolution.
+ The two limiting cases follow from the formula.
- True binning on the sensor is possible for a CCD; for a CMOS it happens after the read.
- Ignores that a larger pixel also collects more out-of-focus light.
#exposure-and-dynamic-range
A sample whose brightest and faintest objects differ by more than the camera's range cannot be recorded in one exposure: either the bright ones saturate or the faint ones sit in the read noise. Two exposures, a long one for the faint objects and a short one for the bright, can be joined by rescaling the short one by the ratio of the exposures, which recovers both. The ceiling must be detected rather than assumed, since a saturated pixel reports a lower limit and silently biases every mean taken over it.
= \text{DR}_{\text{sample}} = \frac{I_{\text{max}}}{I_{\text{min}}} || Range the sample needs
= \text{DR}_{\text{camera}} = \frac{N_{\text{full}}}{σ_{\text{read}}} || Range the camera offers
= I = \frac{S_{\text{short}}t_{\text{long}}}{t_{\text{short}}} \quad \text{when the long frame saturates} || Joining two exposures
@ janesick2007 waters2009 debevec1997
? The error of the measured brightness of the brightest and the faintest object in one field.
+ Shows the bias from saturation and the bias from the noise floor in the same picture.
+ The joined picture can be checked against the truth.
- Two exposures of a living sample are two different moments.
- No account of nonlinearity near the full well, which spoils the simple rescaling.
#photobleaching
Fluorophores are destroyed by the light used to see them, usually at a rate proportional to the number remaining, so brightness decays exponentially with dose. In a time series this appears as a steady fall that can be mistaken for biology; in a stack it makes the last slices dimmer than the first. A correction fitted to the decay of the whole field restores the trend but cannot restore the photons, and the only real remedies are less light, a better dye and an oxygen scavenger.
= \frac{dN}{dt} = -kIN || Loss in proportion to dose
= F(t) = F_0 e^{-t/τ} || Exponential decay
= N_{\text{photons}} ≈ \frac{1}{ϕ_{\text{bleach}}} || Photons before a molecule is destroyed
@ song1995 diaspro2006 miura2020 tsien2006
? The brightness of the field against time, and what a correction leaves behind.
+ Shows the difference between correcting the trend and recovering the signal.
+ The decay constant is measurable from the data themselves.
- A single exponential; real bleaching often needs two or more terms.
- No account of the photochemistry, which depends on oxygen and on the dye's environment.
`);
