/* Theory, equations and reference keys: sampling and Fourier analysis. */
QSeq.notes(String.raw`
#sampling-aliasing
Samples at regular intervals fix a signal completely if it contains no frequency above half the sampling rate. A higher frequency gives exactly the same samples as a lower one and cannot be told apart from it. The only cure is an analogue filter before the converter, or a higher sampling rate.
= x(t) = \sum_nx_n\text{ sinc}(\frac{t-nT}{T}) || Exact reconstruction for a limited bandwidth
= f_{\text{alias}} = |f-kf_s| || Observed frequency, k is the nearest integer to f/f_s
= f_s > 2f_{\text{max}} || Condition for correct sampling
@ nyquist1928 shannon1949 oppenheim
? A sine wave at discrete moments and the frequency that these samples suggest.
+ Correct sampling loses no information at all.
+ Controlled aliasing can move a high frequency band down without a mixer.
- Aliased signals and noise cannot be removed later.
- Steep filters before the converter distort the phase.
#quantization
A converter rounds each value to the nearest step. For a busy signal the rounding error behaves like white noise with a standard deviation of 0.29 steps. A signal smaller than one step may disappear or turn into a square wave. Noise of about half a step makes the error random again, and averaging then resolves fractions of a step.
= q = \frac{2U}{2^n} || Step size of n bits for the range ±U
= σ_q = \frac{q}{\sqrt{12}} || Rounding noise
= \text{SNR} = 6.02n+1.76\text{ dB} || Sine wave over the full range
@ bennett1948 widrow kester
? A signal after rounding to the steps of a converter, and the noise that this adds.
+ One more bit gives 6 dB.
+ With a little noise, averaging adds further bits.
- Real converters lose one to three bits to noise and distortion.
- Unused range is wasted resolution.
#fourier-series
Sine and cosine waves of the multiples of one frequency can build every periodic function. A jump gives coefficients that fall only as 1/k, a kink gives 1/k². Next to a jump the partial sum always overshoots by 9 % of the jump. More terms make the overshoot narrower but not lower.
= f(t) = \frac{a_0}{2}+\sum_{k=1}^{n}(a_k\text{ cos }kωt+b_k\text{ sin }kωt) || Partial sum with n harmonics
= a_k = \frac{2}{T}\int f(t)\text{ cos}(kωt)\text{ d}t || Coefficients, with the sine for b_k
= ⟨f^2⟩ = \frac{a_0^2}{4}+\frac{1}{2}\sum_k(a_k^2+b_k^2) || Power is the sum over all harmonics
@ gibbs fourier bracewell
? The harmonics of a periodic signal and the shape that they build.
+ The basis of spectrum analysis, optics and crystallography.
+ The power of each harmonic can be measured directly.
- Jumps need very many terms.
- Only periodic signals have a line spectrum.
#window-functions
The transform of a finite record sees the signal multiplied by a rectangle. Each line is then smeared with the spectrum of this rectangle, whose side lobes fall slowly. A window that goes smoothly to zero at both ends has much smaller side lobes. The price is a wider central line.
= X_k = \sum_nw_nx_ne^{-2πi k n/N} || Transform with the window w
= \text{ENBW} = N\frac{\sum w_n^2}{(\sum w_n)^2} || Noise bandwidth in bins
= G = \frac{1}{N}\sum_nw_n || Factor that corrects the amplitude
@ harris1978 welch1967 oppenheim
? Two lines of very different height in the spectrum of a short record.
+ Side lobes fall from −13 dB to below −90 dB.
+ The flat-top window gives correct amplitudes for any frequency.
- Better suppression always means wider lines.
- Part of the measured data gets little weight.
#zero-filling
A longer record of zeros does not add information, but it computes the spectrum at more points and shows the true line shape. Multiplying the decay with a falling exponential weakens the noisy end. The best sensitivity comes from a weight equal to the decay itself, which doubles the line width.
= Δf = \frac{1}{Mδt} || Distance of the points for M points in total
= w(t) = e^{-πL t} || Exponential weight, line broadening L in Hz
= Δν = \frac{1}{πT_2^*}+L || Line width after the weighting
@ ernst1966 bartholdi traficante
? The spectrum of a decaying signal with two close lines.
+ Costs no measuring time.
+ One factor of two in length brings all information into the real part.
- Broadening and sharpening trade noise against resolution.
- A signal that is cut off early gives wiggles around the lines.
#convolution
A linear instrument replaces every point of the signal by a copy of its own response. The sum of all copies is the convolution. The Fourier transform turns it into a product, which explains filters, optical images and spectrometers at once, and makes long calculations fast.
= y(t) = \int x(t')h(t-t')\text{ d}t' || Convolution with the response h
= Y(f) = X(f)H(f) || Product in the spectrum
= σ_y^2 = σ_x^2+σ_h^2 || Variances add
@ bracewell cooleytukey oppenheim
? The output of an instrument for a known input and response.
+ One measured response describes the instrument for all signals.
+ Fast transforms make it cheap even for long data.
- Holds only for linear instruments that do not change with time.
- Frequencies that the response removes are lost.
#phase-correction
A decaying signal gives an absorption and a dispersion part, and only the right phase separates them. A wrong receiver phase turns all lines by the same angle. A late start turns each line by an angle that grows with its frequency. Both are corrected by a phase that is a straight line across the spectrum.
= S(f) = [A(f)+iD(f)]e^{i(φ_0+2πft_d)} || Spectrum with receiver phase and delay
= φ(f) = c_0+c_1\frac{f}{f_{\text{sw}}} || Correction, f_sw is the spectral width
= c_1 = 360°f_{\text{sw}}t_d || Slope caused by the delay
@ chencobas ernstbook bracewell
? The real part of a spectrum with a wrong and with the corrected phase.
+ Absorption lines are the narrowest lines and can be integrated.
+ Only two numbers are needed for the whole spectrum.
- Long delays leave a rolling baseline.
- Broad lines have already decayed before the recording starts.
#spectrogram
The Fourier transform of a whole record does not tell when a frequency was present. Transforming short pieces one after the other gives a map of time and frequency. The length of the piece is a compromise that no choice can avoid: short pieces have broad lines, long pieces blur the time.
= S(t,f) = |\int x(t')w(t'-t)e^{-2πi f t'}\text{ d}t'|^2 || Spectrogram with the window w
= Δt·Δf ≥ \frac{1}{4π} || Limit for the product of both widths
@ gabor allen1977 cohenl
? The change of the frequencies of a signal with time.
+ Shows chirps, jumps and clicks at a glance.
+ Easy to compute while the measurement runs.
- One fixed compromise for all frequencies.
- Close lines and short events cannot both be resolved.
#wavelet-denoising
Wavelets are localized in time and exist in many sizes. Smooth parts of a signal need only a few large ones, and jumps only a few at each size. White noise spreads evenly over all coefficients. Setting small coefficients to zero therefore removes much noise and little signal.
= d_{j,k} = \int x(t)2^{-j/2}ψ(2^{-j}t-k)\text{ d}t || Coefficient of the level j at the place k
= λ = σ\sqrt{2\text{ ln }N} || Standard threshold for N points
= η(d) = \text{sgn}(d)\text{ max}(|d|-λ,0) || Soft threshold
@ donoho daubechies mallat
? A noisy signal and its largest wavelet coefficients.
+ Keeps jumps and narrow peaks sharp.
+ As fast as a Fourier transform.
- The result depends on the choice of the wavelet.
- Leaves artefacts next to jumps when the threshold is too low.
#envelope-detection
The Hilbert transform shifts every frequency by a quarter period. Signal and shifted copy form a rotating pointer. Its length is the envelope, and its rate of rotation is the instantaneous frequency. The method needs a carrier that is faster than all changes of the envelope.
= z(t) = x(t)+i\hat x(t) = A(t)e^{iφ(t)} || Analytic signal
= A = |z|,   f = \frac{1}{2π}\frac{dφ}{dt} || Envelope and instantaneous frequency
@ gabor boashash oppenheim
? Amplitude and frequency of a modulated wave at each moment.
+ Uses every point and not only the maxima.
+ Gives amplitude and frequency modulation at once.
- Noise is amplified in the frequency.
- Meaningless when several carriers overlap.
#compressed-sensing
A long record in time is needed for narrow lines, but most of it is redundant when the spectrum has few lines. A random selection of points spreads the error like noise. An algorithm then searches for the spectrum with the smallest sum of magnitudes that agrees with the measured points.
= \text{min }‖s‖_1 \quad \text{with} \quad ‖F^{-1}s-x‖_2 ≤ ε || Sparsest spectrum that fits the data
= s ← η_λ[s+F(x-F^{-1}s)] || Step of iterative soft thresholding
= M ≳ CK\text{ log}(N/K) || Points needed for K lines among N points
@ candes lustig hyberts beckteboulle
? A small random part of the points of a time signal.
+ Saves most of the time in multidimensional NMR and MRI.
+ The saved time can go into more scans or longer records.
- Weak lines close to the noise may be lost.
- Crowded spectra save less.
#hadamard-transform
Instead of opening one channel after the other, half of all channels are open in each reading, following a special pattern. Every channel contributes to about half of the readings, and a simple transform separates them. With constant detector noise each result is as good as an average of many readings.
= y = Sx+n,   S_{ij} ∈ \{0,1\} || Readings through the open channels
= x = \frac{2}{N+1}(2S^T-J)y || Exact inverse, J contains only ones
= g = \frac{N+1}{2\sqrt{N}} || Gain in signal to noise for constant detector noise
@ harwitsloane fellgett kupcehadamard
? Sums of many channels, from which every single channel is calculated.
+ Large gain when the detector is the noise source.
+ Also used for several sites or frequencies in NMR.
- No gain, or even a loss, when photon noise dominates.
- One drifting reading disturbs all channels.
#sigma-delta
The rounding error is not thrown away but fed back and subtracted from the next sample. The error then averages to zero over many samples: its spectrum is pushed to high frequencies. A digital filter removes these and gives a slow signal with high resolution, although the converter itself knows only two levels.
= Y(z) = X(z)+(1-z^{-1})^LE(z) || Loop of the order L with the rounding error E
= \text{SNR} = \frac{3A^2}{2}\frac{2L+1}{π^{2L}}R^{2L+1} || Rounding to two levels ±1, oversampling ratio R
@ inose candy schreier
? A stream of single bits, its spectrum and the signal after filtering.
+ Accurate parts are not needed, and 24 bits are standard.
+ Relaxes the analogue filter in front of the converter.
- Slow: many clock periods per result, with a delay in the filter.
- Loops of high order can become unstable.
`);
