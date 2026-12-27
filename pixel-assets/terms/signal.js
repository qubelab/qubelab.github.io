/* Terms of the Instrumentation & Signal Processing Academy for the index of terms. */
QTerms.add('signal',"Instrumentation & Signal Processing","signal_academy.html",String.raw`
Aliasing|signal_fourier.html#sampling-aliasing|A frequency above half the sampling rate appearing as a lower one; it is prevented by filtering before the converter.
Allan deviation|signal_noise.html#allan-deviation|A measure of stability against averaging time, which shows where drift begins to beat noise.
Baseline correction|signal_data.html#baseline-correction|The removal of a slow background from a spectrum, by a polynomial or a smooth spline through signal-free points.
Bootstrap|signal_data.html#bootstrap|An uncertainty estimate from resampling the data with replacement, with no assumption of a normal distribution.
Boxcar integrator|signal_detection.html#boxcar-integrator|A gated averager that collects signal only during a chosen window after each trigger.
Chi-squared|signal_data.html#hypothesis-test|The sum of squared residuals in units of their uncertainties; its value per degree of freedom tests a fit.
Compressed sensing|signal_fourier.html#compressed-sensing|Reconstruction from far fewer samples than the Nyquist rate, using sparsity and non-uniform sampling.
Convolution|signal_fourier.html#convolution|The operation by which an instrument smears a true signal with its response; division in Fourier space undoes it.
Correlation time|signal_noise.html#allan-deviation|The time over which samples remain dependent, which sets how many of them really count.
Dead time|signal_detection.html#dead-time|The interval after a count during which a detector is blind, which bends the measured rate at high flux.
Deconvolution|signal_data.html#deconvolution|Recovering the true signal from a measured one, which needs regularization because noise is amplified.
Detection limit|signal_noise.html#detection-limit|The smallest signal that can be distinguished from the background, usually three standard deviations of the blank.
Error propagation|signal_data.html#error-propagation|The rule by which the uncertainties of inputs combine into that of a derived quantity.
Fluxgate magnetometer|signal_coils.html#fluxgate|A sensor that detects a field from the asymmetry of the saturation of a driven magnetic core.
Gradient coil|signal_coils.html#gradient-coil|A coil that adds a linear variation of the field, which encodes position in imaging.
Hadamard transform|signal_fourier.html#hadamard-transform|A scheme that measures many channels at once in weighted combinations, gaining signal from the multiplex advantage.
Helmholtz coil|signal_coils.html#helmholtz-coil|Two coils one radius apart, whose field near the centre changes only with the fourth power of the distance.
Heterodyne detection|signal_detection.html#heterodyne-receiver|Mixing a signal with a local oscillator, so it can be processed at a convenient intermediate frequency.
Johnson noise|signal_noise.html#thermal-noise|The thermal voltage noise of a resistor, with a mean square of 4k_BTR per hertz of bandwidth, independent of what it is made of.
Kalman filter|signal_data.html#kalman-filter|A recursive estimator that combines a model prediction with each new measurement, weighted by their uncertainties.
Lock-in amplifier|signal_detection.html#lock-in|A detector that multiplies the signal by a reference and averages, which keeps only a narrow band around the modulation.
Matched filter|signal_detection.html#matched-filter|The filter shaped like the expected pulse, which gives the best signal-to-noise ratio for a known shape.
Noise figure|signal_noise.html#noise-cascade|The noise a stage adds, expressed as a factor; in a chain the first stage dominates if it has gain.
Nyquist rate|signal_fourier.html#sampling-aliasing|Twice the highest frequency present, the minimum sampling rate that keeps the signal recoverable.
Operational amplifier|signal_filters.html#operational-amplifier|A high-gain amplifier whose behaviour is set by feedback rather than by the device itself.
Phase correction|signal_fourier.html#phase-correction|The zero- and first-order rotation that turns a complex spectrum into a pure absorption line shape.
Phase-locked loop|signal_filters.html#phase-locked-loop|A loop that keeps an oscillator at the phase of a reference, used for synthesis, demodulation and clock recovery.
Photon counting|signal_detection.html#photon-counting|Detection of single photons as pulses, which beats analogue detection when the flux is low.
PID control|signal_filters.html#pid-control|Feedback from the error, its integral and its derivative, the standard loop for temperature and field.
Pound–Drever–Hall technique|signal_detection.html#laser-locking|Laser frequency stabilization against a cavity, using the phase of a reflected sideband as the error signal.
Quadrature detection|signal_detection.html#quadrature-errors|Detection of both components of a signal, so positive and negative frequencies can be told apart.
Quantization noise|signal_fourier.html#quantization|The error of rounding to the steps of a converter, equal to one step divided by √12.
Robust fitting|signal_data.html#robust-fit|A fit that limits the influence of outliers, through a Huber loss or least absolute deviations.
Savitzky–Golay filter|signal_data.html#savitzky-golay|Smoothing by a local polynomial fit, which preserves peak height and width better than a moving average.
Shot noise|signal_noise.html#shot-noise|The noise of discrete arrivals, √(2eI) per root hertz for a current; it sets the limit when the light is weak.
Sigma-delta conversion|signal_fourier.html#sigma-delta|Oversampling with noise shaping, which pushes quantization noise out of the band of interest.
Skin depth|signal_coils.html#skin-effect|The depth to which alternating current flows in a conductor, which raises the resistance of a coil at high frequency.
Spectrogram|signal_fourier.html#spectrogram|A short-time Fourier transform shown as frequency against time, with a resolution trade-off set by the window.
SQUID|signal_coils.html#squid|A superconducting loop with Josephson junctions, the most sensitive magnetometer available.
Stochastic resonance|signal_noise.html#stochastic-resonance|The improvement of a weak periodic signal by added noise in a threshold detector.
Transimpedance amplifier|signal_filters.html#transimpedance-amplifier|The current-to-voltage amplifier of a photodiode, whose bandwidth and noise follow from the feedback resistor and the capacitance.
Window function|signal_fourier.html#window-functions|A weighting applied before a Fourier transform, trading resolution against leakage between lines.
Zero filling|signal_fourier.html#zero-filling|Adding zeros to a record before the transform, which interpolates the spectrum without adding information.
`);
