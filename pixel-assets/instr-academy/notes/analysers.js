/* Theory, equations and reference keys: spectrum and network analysers. */
QSeq.notes(String.raw`
#swept-analyser
A swept analyser moves one filter across the band, so resolution, sweep time and noise floor are a single setting seen three ways. Halve the resolution and the floor falls three decibels while the sweep takes four times as long; hurry the sweep and the filter never settles, so lines read low and look wide. The displayed floor is thermal noise raised by the noise figure and the bandwidth.
= t_\text{sweep} ≈ \frac{k\,\text{span}}{\text{RBW}^2} || Sweep time
= \text{DANL} = -174 + F + 10\,\text{log}_{10}\text{RBW} || Displayed noise floor
= \text{error} = -5\,\text{log}_{10}(1+0.195\,S^2)\ \text{dB}, \quad S = \frac{\text{span}}{t\,\text{RBW}^2} || Sweeping too fast
@ witte2006 keysight2021 harris1978
? The amplitude and position of every signal in a band, and the floor beneath them.
+ Ties the three settings that beginners change independently.
+ Shows the error a hurried sweep makes, which is invisible on the screen.
- A Gaussian filter and a single constant stand in for a real analyser.
- Says nothing about the analyser's own distortion, which is the next page.
#dynamic-range
Distortion at the first mixer rises three decibels for every decibel of input while the noise floor stays where it is, so there is one mixer level that balances them and one best dynamic range. The attenuator sets that level, and the analyser will not set it for you: too little and you measure the instrument's own products, too much and the signal sinks.
= \text{IM3} = 2(\text{IP3}-P_\text{mix}) || Third-order products
= P_\text{opt} = \frac{2\,\text{IP3}+\text{DANL}}{3} || Best mixer level
= \text{DR}_\text{max} = \frac{2}{3}(\text{IP3}-\text{DANL}) || Best range
@ keysight2021 witte2006 maas2003
? How large a spurious signal can be seen next to a large carrier.
+ Gives the attenuator setting rather than leaving it to trial and error.
+ Shows that a narrower resolution buys range without touching distortion.
- Assumes one dominant third-order mechanism.
- Phase noise of the analyser, which often limits close-in range, is separate.
#resolution-and-shape
Two equal tones separate when they are about a resolution bandwidth apart. A weak tone beside a strong one has to clear its neighbour's skirt, and how steep that skirt is — the ratio of the sixty-decibel width to the three-decibel width — is the shape factor. Analogue filters with four or five poles have shape factors of 13 and 10; a digital Gaussian filter has about 4.5, and a flat-topped digital one is close to one.
= \text{SF} = \frac{\text{BW}_{60}}{\text{BW}_{3}} || Shape factor
= \text{BW}_{60} = \text{SF}·\text{RBW} || Width far down
= Δf_\text{min} ≈ \text{RBW} || Equal tones
@ harris1978 witte2006 keysight2021
? Whether two signals of given spacing and size can be told apart.
+ Explains why a small tone hides beside a big one at any resolution.
+ Makes the shape factor, usually buried in a data sheet, operational.
- Real filters differ a little from the ideal chain of poles and the ideal Gaussian used here.
- Dynamic range and phase noise may hide the tone before the skirt does.
#measuring-phase-noise
A spectrum analyser can read phase noise directly, with three corrections: divide by the real noise bandwidth of the resolution filter, which is a few per cent wider than its nominal value; add about two and a half decibels if the detector averages the logarithm of the signal, as the default usually does; and subtract the analyser's own phase noise. If the source is not well clear of the instrument, the reading is the instrument.
= L(f) = P_\text{sb}-P_c-10\,\text{log}_{10}(\text{NEB}) || Normalizing to a hertz
= \text{correction} = +2.5\ \text{dB} || Logarithmic detector
= L_\text{source} = 10\,\text{log}_{10}(10^{L/10}-10^{L_a/10}) || Removing the analyser
@ rohde2021 keysight2021 leeson1966
? The single-sideband phase noise of a source, read from a spectrum trace.
+ Needs no extra hardware when the source is noisy enough.
+ Makes the three corrections explicit, which data sheets rarely do.
- Cannot see below the analyser's own phase noise at all.
- Amplitude noise is included in the reading and cannot be separated.
#swept-or-fft
A swept analyser pays the square of the resolution in time because one filter visits every frequency; a transform pays only the inverse of the resolution because every bin is computed at once. The transform wins at narrow resolution and loses on span and dynamic range, which are set by its converter rather than by a mixer. Most modern instruments are both, switching at a threshold you can see.
= t_\text{sweep} ∝ \frac{\text{span}}{\text{RBW}^2} || Swept
= t_\text{FFT} ∝ \frac{1}{\text{RBW}} || Transformed
= \text{SNR} = 6.02b+1.76+10\,\text{log}_{10}\frac{M}{2} || Processing gain
@ harris1978 shannon1949 keysight2021
? Which architecture measures a given span and resolution faster.
+ One comparison decides a setting that is usually left on automatic.
+ Shows where the transform's dynamic range comes from.
- Counts one record for each step across a wide span, without the time to retune.
- Real instruments blend the two in ways no formula captures.
#s-parameters
At high frequency a voltage depends on where you measure it, so the useful description is waves: how much comes back and how much gets through. S₁₁ and S₂₁ are amplitude ratios, which is why they are quoted in decibels and why their squares sum to one for a lossless part. Every lumped element becomes a reflection, and the reflection carries the impedance in disguise.
= S_{11} = \frac{Z-Z_0}{Z+Z_0} || Reflection
= \text{VSWR} = \frac{1+|S_{11}|}{1-|S_{11}|} || Standing wave ratio
= |S_{11}|^2+|S_{21}|^2 ≤ 1 || Power
@ pozar2011 witte2006 keysight2021
? The reflection and transmission of a component against frequency.
+ The one description that works when voltages are ambiguous.
+ Separates what is reflected from what is absorbed.
- Lumped elements stop being lumped at high frequency.
- Only magnitudes are reported here; phase carries as much information.
#calibration-and-error
A network analyser measures its cables as eagerly as your device, and calibration removes only what repeats. Three residuals survive: directivity, a fixed reflection added to everything; source match, which re-reflects what your device sends back; and tracking, a scale error. Directivity dominates on a well-matched device, so a residual directivity of forty decibels makes a forty-decibel return loss unmeasurable.
= Γ_\text{meas} = Γ + D + Γ^2 S + Γ(T-1) || Residual terms
= \text{RL}_\text{max} ≈ -20\,\text{log}_{10}D || What can be measured
= δ\text{RL} = 20\,\text{log}_{10}\frac{Γ+δΓ}{Γ-δΓ} || Uncertainty
@ keysight2021 pozar2011 witte2006
? The uncertainty of a reflection measurement after a given calibration.
+ Explains why a good match is harder to measure than a bad one.
+ Puts a number on the cost of flexing a cable after calibration.
- The twelve-term model is reduced to three residuals.
- Connector repeatability is lumped in with cable flexing.
#reading-a-reflection
A reflection coefficient and an impedance are the same information in two coordinates, and matching is a walk between them: tune out the reactance with the opposite element, then transform the resistance. A Smith chart is nothing more than that map drawn once, with the reflection plane as the paper and circles of constant resistance and reactance on top.
= Γ = \frac{Z-Z_0}{Z+Z_0} || To the reflection plane
= Z = Z_0\frac{1+Γ}{1-Γ} || And back
= L_\text{mismatch} = -10\,\text{log}_{10}(1-|Γ|^2) || Power not delivered
@ pozar2011 witte2006 keysight2021
? The impedance of a load and what one element would do to it.
+ Turns a bench reading into the component value to fit.
+ Separates the reactive step from the resistive one.
- A single element matches at one frequency only.
- Parasitics of the matching element itself are not included.
#resonator-coupling
A reflection dip carries three numbers: the resonance, the loaded quality factor from its width, and the coupling from its depth. The unloaded value is the loaded one times one plus the coupling. Critical coupling puts all the power in and gives the deepest dip; overcoupling throws some straight back but empties the resonator faster, which is the trade a pulsed experiment makes for dead time.
= |S_{11}|_\text{min} = \frac{|β-1|}{β+1} || Depth of the dip
= Q_0 = Q_L(1+β) || Unloaded quality factor
= τ = \frac{Q_L}{π f_0} || Ring-down
@ pozar2011 schweiger2001 keysight2021
? The resonance, quality factor and coupling of a resonator, from one sweep.
+ Three numbers from a measurement that takes a minute.
+ Connects coupling directly to dead time, which is what pulsed work cares about.
- Depth alone cannot distinguish over- from undercoupling; the phase can.
- Assumes a single mode with no nearby resonances.
#time-domain-gating
Transform a swept reflection into time and the cable lays itself out along the axis, connector by connector. The width of a feature is one over the frequency span, and the unambiguous range is one over the step between points, so resolution and range are bought separately. Loss attenuates an echo twice, so a distant fault always reads smaller than it is.
= Δd = \frac{v}{2\,\text{span}} || Resolution in distance
= d_\text{max} = \frac{v}{2Δf} || Unambiguous range
= t = \frac{2d}{v} || Time to a fault and back
@ keysight2021 pozar2011 harris1978
? Where a reflection comes from, and how large it is at its source.
+ Finds a bad connector without taking the system apart.
+ Gating removes a known feature from a measurement.
- A fault beyond the range appears folded back to a wrong distance.
- Gating is honest only if what you keep does not overlap what you discard.
#group-delay
Phase shift matters little; its slope matters a great deal. Group delay is that slope, and for a resonator at its centre it equals twice the quality factor over the angular frequency — the same ring-down that costs dead time, seen from the frequency side. A pulse wider in bandwidth than the device is filtered and stretched, and a measurement aperture wider than the feature smooths it away.
= τ_g = -\frac{\text{d}φ}{\text{d}ω} || Group delay
= τ_g(f_0) = \frac{2Q}{ω_0} || At resonance
= \frac{Δt}{Δt_0} = \sqrt{1+(τ_g/Δt_0)^2} || Stretching
@ pozar2011 schweiger2001 keysight2021
? How long each frequency is held up, and what that does to a pulse.
+ Connects a frequency-domain measurement to a pulse on a scope.
+ Shows the aperture trap in group-delay measurements.
- The stretching formula is a Gaussian approximation.
- The five-pole filter is a Butterworth band-pass as wide as the resonator; the cable is taken as loss-free and far wider than the pulse.
- Only magnitude dispersion is treated, not higher-order terms.
`);
