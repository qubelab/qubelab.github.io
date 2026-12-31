/* Theory, equations and reference keys: putting a spectrometer together. */
QSeq.notes(String.raw`
#receiver-budget
The Friis formula divides each stage's excess noise by the gain in front of it, so the first stage decides nearly everything and anything lossy ahead of the amplifier adds its loss to the noise figure decibel for decibel. A switch, a limiter and a metre of cable can cost more sensitivity than the choice of amplifier recovers. Enough gain must follow that the digitizer never contributes.
= F = F_1+\frac{F_2-1}{G_1}+\frac{F_3-1}{G_1G_2}+… || Friis
= T_e = (F-1)\,290\ \text{K} || Noise temperature
= P_n = -174+F+10\,\text{log}_{10}B || Floor at the input
@ friis1944 pozar2011 schweiger2001
? The noise figure, gain and noise floor of a complete receiver chain.
+ Shows exactly what each component before the amplifier costs.
+ Gives the gain needed to make later stages irrelevant.
- Assumes every stage is matched and linear.
- Says nothing about the pulse that has to be kept out.
#dead-time
Dead time is a sum: the resonator must empty, the limiter and the amplifier must recover, and the digitizer must settle. The ring-down scales with the loaded quality factor while the signal scales at best with its square root, so overcoupling buys dead time cheaply. Anything that decays faster than the total is invisible however good the pulses are.
= τ = \frac{Q_L}{π f_0} || Ring-down
= t_\text{ring} = τ\,\text{ln}\,10^{r/20} || Falling far enough
= t_\text{dead} = t_\text{ring}+t_\text{lim}+t_\text{amp}+t_\text{adc} || The sum
@ schweiger2001 pozar2011 ott2009
? How soon after a pulse the receiver can be believed.
+ Adds the contributions that are usually quoted separately.
+ Shows the quality factor that would make a given decay visible.
- Recovery times are treated as fixed constants.
- Assumes the ring-down is a single exponential.
#duty-and-heat
Pulse power sets the turning angle; average power sets the temperature. The field in the resonator follows from the power, the loaded quality factor and the mode volume, and a real resonator delivers only a fraction of the ideal field to the sample — that fraction is what a nutation measurement reports. A small resonator buys field for the same power, which is the whole argument for microresonators.
= B_1 = η\,\frac{1}{2}\sqrt{\frac{2μ_0 Q P}{ω V}} || Field from power
= ν_1 = \frac{γ B_1}{2π} || Nutation
= P_\text{avg} = P\,n\,τ_p\,f_\text{rep} || Average power
@ schweiger2001 pozar2011 rabi1938
? The field, the turning angle and the heat for a given pulse and sequence.
+ Keeps pulse power and average power apart, which beginners conflate.
+ Connects resonator volume directly to the pulse length.
- The conversion efficiency is an input, not a prediction.
- Heating is estimated for a small aqueous sample only.
#detection-and-cycling
Two detectors ninety degrees apart turn one real signal into a complex one, which is what distinguishes a positive offset from a negative one. Imbalance leaves a mirror image, and offsets leave a spike at the centre. A phase cycle fixes in software what hardware cannot: alternate the pulse phase, let the receiver follow it, and subtract. The signal changes sign and the offsets do not. The image changes sign too, so it takes four steps of 90 degrees, which swap the two channels, to cancel it.
= \text{IRR} = \frac{1+g^2+2g\,\text{cos}\,φ}{1+g^2-2g\,\text{cos}\,φ} || Image from imbalance
= S = \frac{1}{n}\sum_k (-1)^k s_k || A two-step cycle
= \text{artefact} → 0\ \text{as}\ n\ \text{grows} || What cycling buys
@ schweiger2001 ernst1987 rohde2021
? How clean a quadrature-detected spectrum is, and what cycling removes.
+ Separates faults that cycling cures from faults it cannot.
+ Shows the cost of cycling in experiment time.
- Suppression per cycle step is a representative figure, not a derivation.
- Assumes the phases themselves are accurate.
#digitiser-settings
The last stage can throw away what the first worked for. Fill the converter, sample above twice the filter, match the filter to the signal, and keep the receiver's noise larger than one least significant bit — with that dither, averaging really does recover resolution below a bit; without it, the converter quantizes the signal away and no averaging helps. More gain in front, not more bits, is usually the answer.
= q = \frac{V_\text{fs}}{2^b\sqrt{12}} || Quantization noise
= \text{SNR} = 6.02b+1.76\ \text{dB} || Full-scale sine
= G_\text{match} = 10\,\text{log}_{10}\frac{B_\text{filter}}{B_\text{signal}} || Matched filtering
@ shannon1949 bennett1948 kester2005
? Whether the digitizer is limiting the measurement, and what to change.
+ Makes the dither condition explicit, which data sheets do not.
+ Shows the free gain in matching the filter to the signal.
- Assumes the converter meets its nominal resolution.
- Jitter of the sampling clock is treated elsewhere.
#field-and-frequency
The resonance condition ties a field to a frequency, so a part per million of drift in either is equally bad. Which to stabilize depends on the linewidth you mean to resolve, and locking them together leaves only the residual. Over hours, a drift smaller than the line is the requirement; averaging cannot sharpen a line that moved while it was being measured.
= hν = g μ_\text{B} B || Resonance
= \frac{Δν}{ν} = \frac{ΔB}{B} || Equivalent drifts
= Δν ≤ \frac{Δν_{1/2}}{10} || A usable criterion
@ schweiger2001 allan1966 rohde2021
? Whether the field and source are stable enough for the line being measured.
+ Converts field drift and frequency drift into the same units.
+ Gives the drift allowed for a given linewidth.
- Treats drift as a single number rather than a spectrum.
- Lock residuals are represented by one factor.
#timing-budget
Every cable, switch and amplifier delays the pulse, and the digitizer triggers on something that happened elsewhere, so the zero of time is a measurement rather than an assumption: look at the pulse itself through a directional coupler and subtract. Jitter matters separately, and at microwave frequencies a picosecond is well over a degree of carrier phase.
= t_d = \frac{l}{v} || Cable delay
= Δφ = 360°\,f_0\,t_\text{jitter} || Jitter as a phase
= t_\text{skew} = t_\text{signal}-t_\text{trigger} || What to subtract
@ schweiger2001 keysight2021 allan1966
? Where the pulse really is relative to the recorded time axis.
+ Separates a fixed skew, which is calibrated away, from jitter, which is not.
+ Puts jitter in degrees, which is what phase cycling cares about.
- Assumes one velocity factor for the whole path.
- Delays inside instruments are nominal figures.
#spin-sensitivity
Sensitivity is three numbers: the polarization that field and temperature allow, the voltage reciprocity turns the resulting moment into, and the noise of the resonator and receiver. Everything else in the instrument improves one of those three. Cooling is the largest single lever, because polarization goes inversely with temperature; a smaller resonator is the next, because it concentrates the field.
= P = \text{tanh}\frac{hν}{2k_\text{B}T} ≈ \frac{hν}{2k_\text{B}T} || Polarization
= V_s = ω_0\,m\,\frac{B_1}{i}\sqrt{Q} || Reciprocity
= v_n = \sqrt{4k_\text{B}TRΔf}\,10^{F/20} || Noise
@ hoult1976 schweiger2001 friis1944
? How many spins a given instrument can detect, and what would improve it.
+ One calculation that ranks every possible improvement.
+ Shows the effect of cooling directly.
- Reciprocity with a simple coil stands in for a real resonator mode.
- Relaxation, which sets how fast you may repeat, is treated separately.
#receiver-protection
A kilowatt pulse and a nanovolt signal share one cable, and everything between them exists to keep the first from destroying the second. Two paths matter: through the switch, and round through the resonator, which is the one people forget. A limiter clamps whatever arrives, but a clamped amplifier is a compressed amplifier, and compression is dead time.
= P_\text{leak} = P - \text{isolation} || Through the switch
= P_\text{amp} = \text{min}(P_\text{leak}, P_\text{limit}) || After the limiter
= \text{margin} = P_\text{damage}-P_\text{amp} || What is left
@ schweiger2001 pozar2011 cripps2006
? Whether the receiver survives the pulse, and how long it is blind afterwards.
+ Includes the path round through the resonator, not only the switch.
+ Separates survival from linearity, which fail at different levels.
- Limiter behaviour is reduced to a threshold and a flat loss.
- Assumes the switch actually achieves its specified isolation.
#commissioning
A new spectrometer is accepted one measurement at a time, and the order matters because each test assumes the ones before it: a turning angle means nothing on a mistuned resonator, and a missing echo means nothing through a compressed receiver. Record every number while the instrument is right, because the day it goes wrong that record is the only useful thing in the laboratory.
= \frac{Δf}{f} ≤ 10^{-4} || Tuning
= |S_{11}|_\text{min} ≤ -10\ \text{dB} || Coupling
= \frac{τ_{π/2}^\text{meas}}{τ_{π/2}^\text{exp}} ≈ 1 || Power calibration
@ schweiger2001 keysight2021 ott2009
? Whether an instrument is ready, and which test to fix first.
+ Imposes an order on diagnosis instead of guessing.
+ Each failure is paired with its most likely cause.
- The thresholds are conventions, not universal standards.
- A real acceptance test includes a sample with a known answer.
#time-to-result
Signal to noise grows as the square root of time while the repetition rate is set by relaxation, so the experiment's length follows from the square of the ratio you need. Beyond a day or two, averaging is the wrong lever: cooling, a smaller resonator, a lower noise figure or a narrower bandwidth multiply the signal itself rather than its square root.
= N = (\text{SNR}_\text{target}/\text{SNR}_1)^2 || Shots needed
= t = N\,n_\text{points}\,n_\text{cycle}\,t_\text{rep} || Time
= t_\text{rep} ≈ 5T_1 || Repetition delay
@ ernst1987 schweiger2001 hoult1976
? How long an experiment will take, and whether it is worth starting.
+ Makes the square-root law concrete, including the phase cycle and the sweep.
+ Shows what shortening the repetition delay actually buys.
- Assumes the noise averages down perfectly, with no drift.
- Takes one relaxation time for the whole sample.
`);
