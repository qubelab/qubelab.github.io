/* Theory, equations and reference keys: radio-frequency amplifiers and power. */
QSeq.notes(String.raw`
#gain-and-compression
Small-signal gain only applies while the signal is small. As the output approaches what the supply and the device can deliver, the transfer curve bends over: the 1 dB compression point is where the gain has fallen by one decibel, and it is the honest rating of a linear amplifier. The saturated power is what remains when linearity no longer matters, which for a hard pulse is the useful number.
= P_\text{out} = G P_\text{in} || While it is linear
= P_\text{out} = G P_\text{in}\,(1+(G P_\text{in}/P_\text{sat})^{2p})^{-1/2p} || A saturating curve
= V_\text{peak} = \sqrt{2 P R} || Voltage on the load
@ cripps2006 horowitz2015 pozar2011
? The output power and the gain at the drive level you are actually using.
+ Gives the head-room left before the amplifier stops being linear.
+ The same curve explains why a pulse changes shape as well as size.
- The sharpness of the knee is a fitted parameter, not a prediction.
- Memory effects, which make the gain depend on recent history, are ignored.
#intermodulation
Two tones in a nonlinear amplifier make products at twice one frequency minus the other, which land just outside the pair where no filter can reach them. They rise three decibels for every decibel of drive, so their level below the tones improves twice as fast as the drive falls. The third-order intercept is the fictitious point where the two lines cross, and it is a property of the amplifier, not of the drive.
= \text{IM3} = 2(\text{OIP3}-P_\text{out}) || Products below each tone
= f_\text{IM} = 2f_1-f_2 || Where they land
= \text{SFDR} = \frac{2}{3}(\text{OIP3}-P_\text{floor}) || Spurious-free range
@ cripps2006 maas2003 pozar2011
? The level of the unwanted products a pair of signals creates.
+ One number, the intercept, predicts the products at any drive level.
+ Shows how much back-off a required spurious level costs.
- The three-to-one slope fails close to saturation.
- Fifth and higher orders are only estimated here.
#noise-figure-cascade
Friis put each stage's noise under the gain in front of it, so the first stage dominates and anything lossy before it is pure penalty: a decibel of cable is a decibel of noise figure that no amount of later gain recovers. Noise figure and noise temperature say the same thing twice; at low figures the temperature is the more honest number, since 0.5 and 1.0 decibels differ by forty kelvin.
= F = F_1 + \frac{F_2-1}{G_1} + \frac{F_3-1}{G_1G_2} || Friis
= T_e = 290(F-1) || As a temperature
= P_n = k_\text{B} T B F || Noise floor
@ friis1944 johnson1928 nyquist1928
? The noise figure of a whole receiving chain and where it comes from.
+ Says which stage to improve, which is rarely the obvious one.
+ Turns a chain of data-sheet numbers into one sensitivity.
- Assumes every stage is matched and linear.
- Says nothing about noise that enters as interference rather than as thermal noise.
#power-and-heat
Peak power rarely destroys an output stage; average power does. The duty cycle sets the average, the efficiency decides how much of it becomes heat rather than output, and the thermal resistances from junction to case and case to air, which add like resistors in series, turn that heat into a temperature rise. A more efficient stage runs cooler for the same output.
= P_\text{avg} = P_\text{peak} D || Duty cycle
= P_\text{diss} = P_\text{avg}\,(1/η-1) || Heat
= T_j = T_a + P_\text{diss}(R_{jc}+R_{ca}) || Junction temperature
@ cripps2006 horowitz2015 ott2009
? Whether the amplifier survives the duty cycle it is being asked for.
+ Gives the largest duty cycle at a given peak power directly.
+ Separates the two thermal resistances, only one of which you can change.
- Steady state only: a single long burst can be worse than this suggests.
- Thermal resistance rises as a heat sink ages and dust collects.
#mismatch-and-reflections
A mismatch is rarely about lost power: a standing wave ratio of two reflects eleven per cent, which is half a decibel. It is about what comes back. The reflected wave returns to the output stage, which was not designed to see it, and two mismatches at the ends of a cable make a weak resonator whose ripple runs across the band. An isolator turns the returning wave into heat in a resistor.
= Γ = \frac{S-1}{S+1} || From the standing wave ratio
= P_\text{refl} = Γ^2 P || Power coming back
= \text{ripple} = 20\,\text{log}_{10}\frac{1+Γ_1Γ_2}{1-Γ_1Γ_2}\ \text{dB} || Two mismatches
@ pozar2011 cripps2006 johnson1993
? The power delivered, the power returned and the ripple the pair causes.
+ Distinguishes the harmless loss from the harmful reflection.
+ Gives the standing wave ratio an amplifier's rating allows.
- One frequency at a time; a real load varies across the band.
- Says nothing about the phase of the load, which some devices care about.
#class-and-efficiency
How much of the cycle the device conducts for decides everything. A full cycle is class A, linear and fifty per cent efficient at best; half a cycle is class B at 78.5 per cent; a short pulse is class C, more efficient still and useless for anything whose amplitude matters. The shorter the conduction, the taller the current pulse the device must pass and the more of the output lands on harmonics.
= η = \frac{α-\text{sin}\,α}{4\,(\text{sin}\,x - x\,\text{cos}\,x)}, \quad x = α/2 || Efficiency from the conduction angle
= I_n ∝ \frac{\text{sin}(n-1)x}{n-1}+\frac{\text{sin}(n+1)x}{n+1}-2\,\text{cos}\,x\,\frac{\text{sin}\,nx}{n} || Harmonic coefficients
= P_\text{diss} = P_\text{out}\,(1/η-1) || Heat
@ cripps2006 maas2003 horowitz2015
? The efficiency, peak current and harmonic content of an output stage.
+ One angle predicts efficiency, linearity and harmonics together.
+ Explains why pulse amplifiers and linear amplifiers are built differently.
- Idealized: a real device has knee voltage and finite switching speed.
- Assumes the harmonics are shorted by the output network.
#gain-ripple-and-ghosts
A sinusoidal ripple in the gain across the band is exactly a pair of echoes in time, one before the pulse and one after, at a delay equal to one over the period of the ripple and an amplitude of half the ripple. The usual cause is a double reflection in a cable, which puts the whole echo after the pulse, and the delay points straight at the length of line responsible. If the echo lands inside the pulse the shape and the flip angle change instead.
= a = \frac{10^{r/20}-1}{4} || Height of each echo
= τ = \frac{1}{Δf} || Where the echo lands
= l = \frac{v τ}{2} || Length of line responsible
@ pozar2011 johnson1993 harris1978
? The flatness of the amplifier and the ghost pulses it creates.
+ Converts a frequency-domain ripple into something visible on a scope.
+ The delay identifies the cable that causes it.
- Assumes one sinusoidal ripple rather than a real, lumpy response.
- Group delay ripple is treated only as a phase error here.
#harmonics-and-filtering
A saturated amplifier puts out a flattened wave, and a flattened wave is mostly odd harmonics: driven hard enough it approaches a square wave, whose third harmonic is ten decibels down. Even harmonics come from asymmetry rather than from clipping, which is why a push-pull pair suppresses them. What leaves the rack is set by the filter afterwards, whose attenuation grows as twenty decibels per decade per order.
= |H(f)| = \frac{1}{\sqrt{1+(f/f_c)^{2n}}} || Butterworth of order n
= \frac{a_3}{a_1} = \frac{1}{3} || Square wave
= P_\text{spur} = P\,10^{L/10} || Power in a spurious line
@ harris1978 pozar2011 cripps2006
? The harmonic content of the output, before and after the filter.
+ Computes the harmonics from the compression rather than assuming them.
+ Gives the order of filter a spurious limit requires.
- A real filter has finite stop-band rejection and its own resonances.
- Harmonics generated after the filter, in a connector or a switch, are not counted.
#power-combining
A hybrid combiner adds its two inputs at one port and subtracts them at the other, so whatever does not match goes into the isolation resistor. Combining is forgiving of amplitude imbalance and much less forgiving of phase. If one amplifier fails the output falls by six decibels, not three, and the resistor has to absorb half of what the survivor makes.
= P_\text{out} = \frac{|A_1+A_2 e^{iφ}|^2}{2} || Coherent sum
= P_\text{dump} = \frac{|A_1-A_2 e^{iφ}|^2}{2} || Into the resistor
= ΔP = 20\,\text{log}_{10}\frac{N-1}{N} || One of N has failed
@ pozar2011 cripps2006 horowitz2015
? The power that reaches the load when several amplifiers are added together.
+ Shows where the missing power goes, which is a resistor that can burn.
+ Quantifies how well the two paths have to be matched.
- Assumes an ideal combiner with perfect isolation between inputs.
- Thermal and ageing drift between the two amplifiers is not modelled.
#amplifier-recovery
After a kilowatt, every stage downstream has to forget what happened. Recovery from saturation is roughly exponential, and until it is complete the gain is wrong, so the start of every trace carries a baseline artefact that averages beautifully and is entirely spurious. Blanking is cheaper than waiting: isolation that keeps the stage below saturation removes the wait altogether.
= ΔG(t) = ΔG_0 e^{-t/τ} || Recovery
= t = τ\,\text{ln}\frac{ΔG_0}{ΔG_\text{tol}} || Time to settle
= P_\text{stage} = P - B || After blanking, in decibels
@ schweiger2001 horowitz2015 cripps2006
? How long after the pulse the receiver can be believed.
+ Turns a tolerance on gain error into a dead time.
+ Shows the trade between blanking and waiting.
- Recovery of a deeply saturated stage is not a single exponential.
- Charge trapped in a semiconductor can recover over milliseconds.
#power-to-nutation
The question a pulsed resonance laboratory asks of an amplifier. The field in a resonator goes as the square root of the power and of the quality factor, so halving the pulse length costs four times the power. Quality factor helps the field as its square root and hurts the dead time in proportion, which is why pulsed resonators are overcoupled and continuous-wave ones are not.
= B_1 = \frac{1}{2}\sqrt{\frac{2μ_0 Q P}{ω V}} || Field in the resonator
= ν_1 = \frac{γ B_1}{2π} || Nutation frequency
= t_{90} = \frac{1}{4ν_1} || Length of a 90° pulse
@ schweiger2001 pozar2011 horowitz2015
? The flip angle a given power buys in a given resonator.
+ Connects an amplifier rating to a pulse length directly.
+ Shows the cost of the cable between amplifier and resonator.
- The effective mode volume is a rough description of a real resonator.
- Assumes the field is uniform over the sample, which it never is.
`);
