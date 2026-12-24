/* Theory, equations and reference keys: lock-in detection, gating and receivers. */
QSeq.notes(String.raw`
#lock-in
The signal is switched or modulated at a chosen frequency. Multiplying with a reference of the same frequency moves the signal to zero frequency, and a low-pass filter keeps only a very narrow band. The noise in this band is small, and it is taken from a quiet part of the spectrum, far above the 1/f noise.
= V_{\text{out}} = ⟨V(t)\sqrt{2}\text{ cos}(ωt+φ)⟩ || Multiplication and averaging
= B = \frac{1}{4τ},  \frac{1}{8τ} || Noise bandwidth for one and two filter stages
= σ = e_n(f_{\text{mod}})\sqrt{B} || Noise at the output
@ dicke scofield horowitz
? The size of a periodic signal at the modulation frequency.
+ Finds signals thousands of times weaker than the noise.
+ Rejects drift, 1/f noise and hum.
- A long time constant makes the measurement slow.
- Pickup from the modulation itself looks like a signal.
#two-phase-lock-in
Two multipliers with references a quarter period apart give two numbers, the in-phase and the quadrature part. Together they contain size and phase, so the reference phase no longer needs adjustment. A square-wave reference is easy to build but also lets odd harmonics of the signal through.
= X = \frac{2}{T}\int V\text{ cos}(ωt)\text{ d}t,  Y = -\frac{2}{T}\int V\text{ sin}(ωt)\text{ d}t || The two outputs
= R = \sqrt{X^2+Y^2},  θ = \text{arctan}\frac{Y}{X} || Size and phase
= \text{sgn}(\text{cos }x) = \frac{4}{π}(\text{cos }x-\frac{\text{cos }3x}{3}+…) || Harmonics of a square reference
@ scofield meade horowitz
? Size, phase and harmonics of a periodic signal.
+ The phase carries information about delays and losses.
+ Higher harmonics show how nonlinear a sample is.
- The size R is always positive and grows with noise.
- A square reference mixes in odd harmonics.
#field-modulation
The magnetic field is shaken by a small sine wave while it is swept slowly. The lock-in sees how much the absorption changes during one swing, which for small swings is the slope of the line. When the swing comes close to the line width, the signal still grows but the line becomes wider and distorted.
= S_n(B) = \frac{2}{π}\int_0^πf(B+\frac{B_m}{2}\text{ cos }θ)\text{ cos }nθ\text{ d}θ || Signal of the harmonic n, B_m peak to peak
= S_1 ≈ \frac{B_m}{2}\frac{df}{dB} || Small modulation gives the derivative
@ wahlquist wilson1963 poole1967
? The derivative of an absorption line, or a higher harmonic.
+ Moves the detection away from 1/f noise.
+ Derivatives show weak shoulders clearly.
- Too much modulation broadens the line.
- Quantitative work needs a double integration.
#boxcar-integrator
Between two pulses there is only noise. A boxcar integrator opens a gate for a short time after each trigger and averages what it finds. Moving the gate step by step maps the whole decay. The gate should be as long as the signal: a longer one collects noise, a shorter one throws signal away.
= \bar S = \frac{S_0τ}{T_g}(1-e^{-T_g/τ}) || Mean signal in a gate that starts at zero
= \text{SNR} ∝ \frac{1-e^{-T_g/τ}}{\sqrt{T_g}}\sqrt{N} || Best for a gate of 1.26 τ
@ blairsydenham horowitz
? The mean signal inside a time gate after each trigger.
+ Large gain for signals with a small duty cycle.
+ Resolves times much shorter than the detector electronics average.
- Uses only one point per shot, which wastes signal.
- Changes of the pulse energy appear as noise.
#photon-counting
Each photon gives a pulse, and the counter asks only whether it is higher than a threshold. The varying height of the pulses then no longer matters. The threshold must be high enough to reject electronic noise and low enough to keep real pulses. What remains is the noise of the photons themselves.
= \text{SNR} = \frac{N_s}{\sqrt{N_s+2N_b}} || Signal N_s after subtracting an equally long background N_b
= F = 1+\frac{σ_g^2}{g^2} || Excess noise of analogue integration from the gain spread
= r_n = \frac{B}{\sqrt{3}}e^{-V_t^2/2σ_n^2} || False counts by Gaussian noise of bandwidth B
@ rice hadfield beckerbook
? The number of light pulses above a threshold in a given time.
+ Reaches the limit of photon statistics.
+ Slow changes of the detector gain hardly matter.
- Bright light makes pulses overlap.
- Dark counts set a floor.
#dead-time
After a pulse the detector or its electronics cannot react for a while. If the blind time is fixed, the counting rate approaches a maximum. If each new pulse extends it, the rate passes through a maximum and falls again, so that a very bright source can look dark.
= m = \frac{r}{1+rτ} || Fixed dead time: true rate r, recorded rate m
= m = re^{-rτ} || Dead time extended by each pulse
= r = \frac{m}{1-mτ} || Correction for a fixed dead time
@ mullerdt knoll beckerbook
? The recorded rate against the true rate of events.
+ A simple formula corrects moderate losses.
+ Two sources, measured alone and together, give the dead time.
- The model of the detector must be known.
- An extended dead time gives two possible true rates for one reading.
#heterodyne-receiver
A mixer multiplies the signal with a local oscillator. The product contains the difference frequency, which is low enough for good filters and converters. Two input frequencies give the same difference, one above and one below the oscillator. The unwanted one, the image, must be removed before the mixer.
= \text{cos }at\text{ cos }bt = \frac{1}{2}[\text{cos}(a-b)t+\text{cos}(a+b)t] || Mixing of two frequencies
= f_{\text{IF}} = |f_s-f_{\text{LO}}| || Intermediate frequency
= f_{\text{image}} = 2f_{\text{LO}}-f_s || Image frequency
@ armstrong pozar hoult2011
? The spectrum around a high frequency, moved to a low one.
+ One good filter serves all input frequencies.
+ Amplitude and phase of the signal are kept.
- The image adds noise even without a disturbance.
- Mixers create further products from strong signals.
#quadrature-errors
Two mixers with oscillators a quarter period apart give the real and imaginary parts of the signal, so frequencies above and below the oscillator can be told apart. If gain or phase of the channels differ, a small mirror image of each line appears. Offsets give a spike in the middle. Phase cycling moves the errors away.
= \frac{A_{\text{image}}}{A} = |\frac{1-ge^{iφ}}{1+ge^{iφ}}| || Ghost for the gain ratio g and the phase error φ
= S = \frac{1}{4}\sum_{k=0}^{3}i^{-k}s_k || Four-step cycle of pulse and receiver phase
@ houltcyclops redfield ernstbook
? A complex signal from two receiver channels and the errors in its spectrum.
+ The full bandwidth on both sides of the oscillator is used.
+ Four scans remove offset and ghost without any calibration.
- The cycle needs four times as many scans.
- Digital receivers avoid the problem altogether.
#matched-filter
For white noise, no filter gives a better signal to noise ratio than the shape of the pulse itself. The result depends only on the energy of the pulse, not on its form. A long pulse whose frequency is swept therefore has much energy and, after the filter, the short length of a pulse with the full bandwidth.
= y(t) = \int x(t')s^*(t'-t)\text{ d}t' || Matched filter
= \text{SNR}^2 = \frac{2E}{N_0} || Best possible ratio for the pulse energy E
= τ_c ≈ \frac{0.89}{B} || Length of a compressed chirp of the bandwidth B
@ north klauder turin
? The time and the size of a pulse of known shape in noise.
+ Best possible sensitivity in white noise.
+ Chirps combine high energy with fine resolution.
- The shape must be known exactly.
- Side lobes next to strong echoes can hide weak ones.
#balanced-detection
Laser light flickers. Part of it is sent to a second detector as a reference, and the two currents are subtracted. Flicker that is common to both beams cancels, while the change by the sample stays. The shot noise of the two beams is independent and cannot be cancelled.
= i_- = i_s-gi_r || Difference of signal and reference current
= σ^2 = (I·\text{RIN})^2c^2+4qI || Noise density with the balance error c
= A_{\text{min}} = \frac{\sqrt{4qIB}}{I} || Smallest absorption at the shot-noise limit
@ hobbs1997 yuenchan hobbs
? A tiny change of light power on top of a flickering laser.
+ Reaches the shot-noise limit with ordinary lasers.
+ Needs no modulation of the sample.
- Costs a factor √2 in noise compared with an ideal single beam.
- Dust or beam motion that affects only one path spoils the balance.
#laser-locking
A resonator reflects less light at resonance, but the minimum does not tell on which side the laser is. Phase modulation adds two side bands that are reflected completely and serve as a phase reference. Their beat with the carrier changes sign at the resonance and gives a steep signal for the feedback loop.
= F(δ) = \frac{r(e^{iφ}-1)}{1-r^2e^{iφ}},  φ = \frac{2πδ}{\text{FSR}} || Reflection of a cavity with two equal mirrors
= ε = 2J_0(β)J_1(β)P\text{ Im}[F(ω)F^*(ω+Ω)-F^*(ω)F(ω-Ω)] || Error signal for fast modulation
= S_f ∝ \frac{Δν}{\sqrt{P}} || Limit by shot noise, cavity line width Δν
@ drever black2001 pound1946
? The frequency difference between a laser and a resonance.
+ Not disturbed by changes of the laser power.
+ Narrows lasers to less than one hertz.
- Needs a modulator and careful adjustment of the phase.
- The laser must start within the capture range.
`);
