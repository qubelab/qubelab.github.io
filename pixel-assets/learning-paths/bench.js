/* Learning path; the format is described in core.js. Answers are checked by self-test.js against the experiments. */
QPath.add('bench',`
T Building a Pulsed Spectrometer
L Intermediate
I How the instruments on a bench add up to one measurement: what the oscilloscope adds to an edge, where jitter comes from, what a kilowatt does to a resonator and to a transistor, how quiet the source has to be, and how long the experiment will take. Twelve steps through the Laboratory Instruments Academy.
B School physics and a little electronics; decibels are explained as they appear.
G Tell what the instrument contributes to a measurement from what the sample does.
G Choose a bandwidth, a termination, a duty cycle and a quality factor on purpose.
G Add up a noise figure, a dead time and a measurement time before building anything.
@ instr_scope#bandwidth-risetime | What the scope adds to your edge
W Every edge on a screen is the edge of the signal and the edge of the instrument added together. Rise times add in quadrature, so an edge faster than the instrument is simply reported as the instrument's own.
D Raise the bandwidth of the scope and watch the measured rise time approach the real one. Then switch the response from Gaussian to flat to the cut-off.
Q Why does a response that is flat right up to a sharp cut-off overshoot on an edge?
+ Cutting the spectrum abruptly leaves ringing in time, about nine per cent of the step.
- The amplifier is being driven into saturation by the edge.
- The sampling rate is too low for the edge.
- The probe is compensated for the wrong capacitance.
X A sharp edge in frequency is a ringing in time; it is Gibbs' phenomenon, and it is the price of the extra speed.
N Raise the bandwidth of the scope to 1000 MHz. By what percentage is the measured rise time then wrong? || B:Bandwidth of the scope (MHz) := 1000 || Error of the measured rise time (%) || 1.4035 || 3
X {a} %. Ten times the bandwidth has turned a measurement that was almost entirely instrument into one that is almost entirely signal: three to five times the bandwidth of the edge is the working rule.
K What you read is the quadrature sum of the signal and the instrument. Know the instrument's own rise time before quoting anything.
@ instr_scope#termination-reflection | Where the end of the cable matters
W A cable carries a wave. If the far end is not the impedance of the cable, part of the wave turns round and comes back, and it arrives one round trip later as a second edge nobody sent.
D Switch the load between a 1 MΩ scope input, 50 Ω and a short circuit, and watch the bounces appear and change sign.
Q A pulse much longer than the round trip is fed into a badly terminated cable. What does the screen show?
+ The reflections settle during the pulse, so the cable behaves as a plain resistor.
- The pulse is lost completely.
- The reflections double the pulse height permanently.
- Nothing changes, because reflections only matter above 1 GHz.
X Transmission-line behaviour shows up when the round trip is comparable with the rise time; for slow pulses the line has time to settle.
N Make the cable 10 m long. How long is the round trip, in nanoseconds? || L:Length of the cable (m) := 10 || There and back again (ns) || 101.08 || 3
X {a} ns. At two thirds of the speed of light a metre costs about five nanoseconds each way, which is why a long trigger cable puts a ghost edge well inside a pulse sequence.
K Terminate the far end in the impedance of the cable, or keep the round trip short compared with the edge. There is no third option.
@ instr_pulses#timing-jitter-sources | Where the jitter comes from
W Jitter has two parts that behave quite differently. The random part adds in quadrature and grows along the chain; the deterministic part has a cause you can find and remove.
D Lengthen the delay through the system and watch the accumulated part grow as the square root of it. Then set the deterministic jitter to zero and see what is left.
Q Why does the total jitter depend on the error rate asked for?
+ The random part has no limit, so a rarer error means more standard deviations of it.
- The deterministic part grows with the number of edges counted.
- The clock slows down at low error rates.
- Jitter is measured differently below one part in a million.
X A Gaussian distribution has no end; quoting peak-to-peak jitter is meaningless without saying at what probability.
N Lengthen the delay through the system to 10000 ns. How much jitter is accumulated along it, in picoseconds? || D:Delay through the system (ns) := 10000 || Of that, accumulated along the delay (ps) || 5 || 3
X {a} ps, the square root of a hundred times the delay and so ten times the value at 100 ns. Re-clocking at the far end resets this; more cable never does.
K Random jitter accumulates and must be re-clocked away. Deterministic jitter has a source: supply ripple, crosstalk or a divider.
@ instr_pulses#gating-and-blanking | Blanking the receiver while the pulse is on
W A kilowatt and a nanovolt share one cable. The switch that keeps them apart decides whether the preamplifier survives, and the resonator decides how long afterwards the receiver is blind.
D Raise the isolation of the switch until the preamplifier is safe, then raise the quality factor and watch the dead time grow.
Q Why does a higher quality factor make the dead time longer?
+ The resonator stores energy and empties in proportion to its quality factor.
- The switch becomes slower at high quality factors.
- The noise figure of the receiver rises with the quality factor.
- The leakage through the switch increases.
X Ring-down is the quality factor divided by π times the frequency: the same stored energy that gives signal has to leak away before anything can be heard.
N Raise the quality factor of the resonator to 5000. How long is the ring-down, in microseconds? || Q:Quality factor of the resonator := 5000 || Ring-down of the resonator (µs) || 3.2789 || 3
X {a} µs. Five times the quality factor is five times the ring-down, and all of it is dead time on every single shot.
K Isolation protects the amplifier; the quality factor sets how long you wait afterwards. Pulsed work buys dead time by giving up quality factor.
@ instr_amplifiers#power-and-heat | What the duty cycle does to the transistor
W Peak power decides the turning angle; average power decides what melts. The two are joined by the duty cycle, and the junction temperature follows the thermal resistances in series.
D Lengthen the pulse and raise the repetition rate until the junction reaches its limit, then improve the thermal resistance to the air.
Q Which change lowers the junction temperature most for the same peak power?
+ Halving the duty cycle, because the average power follows it directly.
- Doubling the peak power for half as long.
- Raising the maximum junction temperature in the data sheet.
- Improving the efficiency from 35 % to 36 %.
X Junction temperature follows the average dissipation; the duty cycle is the one factor that scales it directly.
N Lengthen the pulse to 10 µs at the same repetition rate. What is the junction temperature then, in °C? || w:Pulse length (µs) := 10 || Junction temperature (°C) || 52.857 || 3
X {a} °C. Ten times the duty cycle is ten times the heat, and the margin to the limit has fallen from 122 K to about 97 K.
K Peak power is what the spins see; average power is what the amplifier feels. Keep the two budgets separately.
@ instr_amplifiers#power-to-nutation | From watts to a 90° pulse
W Power in a resonator becomes a magnetic field, and the field becomes a turning rate. The conversion improves with the quality factor and with a smaller mode volume, both of which cost something else.
D Shrink the mode volume and watch the pulse get shorter for the same power. Then switch the spin from electron to proton.
Q Two resonators take the same power. One has half the mode volume. How much shorter is its 90° pulse?
+ About thirty per cent shorter, because the field goes as one over the square root of the volume.
- Half as short, because the field goes as one over the volume.
- Four times shorter.
- No change; only the quality factor matters.
X Energy density, and so the field, goes as one over the volume, and the field is the square root of that: a factor √2 in field, so about 0.7 of the length.
N Shrink the effective mode volume to 1 cm³. How long is the 90° pulse then, in nanoseconds? || V:Effective mode volume (cm³) := 1 || 90° pulse (ns) || 10.334 || 3
X {a} ns, against 17.9 ns at 3 cm³ — the square root of three, as the field argument says. A smaller resonator is often cheaper than a bigger amplifier.
K A short pulse is a wide excitation. Get it from the resonator before buying it from the amplifier.
@ instr_sources#oscillator-phase-noise | How quiet the source has to be
W An oscillator is an amplifier with its output fed back through a resonator, and its noise curve follows from the quality factor, the power in the resonator and the noise figure of the amplifier.
D Raise the loaded quality factor and watch the whole close-in curve drop. Then move the flicker corner and see the slope change.
Q Why does doubling the loaded quality factor improve the close-in phase noise by about six decibels?
+ The quality factor enters squared inside the one-over-frequency-squared region.
- The power in the resonator doubles with it.
- The flicker corner moves down by a factor of two.
- The amplifier noise figure halves.
X Leeson's model has the resonator corner squared, so a factor of two in quality factor is a factor of four, or six decibels, in noise power.
N Raise the loaded quality factor to 2000. What is the phase noise at the offset shown, in dBc/Hz? || Q:Loaded quality factor := 2000 || Phase noise at this offset (dBc/Hz) || -152.61 || 3
X {a} dBc/Hz, twenty decibels better than at a quality factor of 200: ten times the quality factor is a hundred times less noise power in this region.
K Close in, the resonator decides; far out, the amplifier and the power do. Read a phase-noise number with its offset or it means nothing.
@ instr_analysers#resonator-coupling | Reading a resonator off its dip
W A network analyser shows a resonator as a dip in reflection. Its depth gives the coupling, its width gives the loaded quality factor, and the two together say whether the resonator suits the experiment.
D Move the coupling coefficient through one and watch the dip deepen and fill in again, then compare the ring-down at each setting.
Q A dip is deep and narrow. What does that say about the resonator?
+ It is close to critically coupled and has a high loaded quality factor, so it stores energy for a long time.
- It is badly matched and most power is reflected.
- It is overcoupled, so the dead time will be short.
- The sweep is too fast for the filter.
X Depth is about coupling and width is about the loaded quality factor; a deep narrow dip means almost all the power goes in and stays in.
N Set the coupling coefficient to 3. What is the ring-down then, in nanoseconds? || b:Coupling coefficient := 3 || Ring-down (ns) || 25.13 || 3
X {a} ns, against 45.7 ns at a coupling of 1.2. Overcoupling empties the resonator faster, which is exactly the trade a pulsed experiment wants.
K Overcouple for pulses and couple critically for continuous-wave sensitivity. The dip tells you which one you have.
@ instr_shielding#ground-loops | The loop you did not know you had
W Two earth connections and the wire between them enclose an area, and a changing magnetic field through that area drives a current round it. The voltage this adds to the signal is proportional to the area.
D Shrink the height of the loop and watch the pickup fall in proportion, then try each cure in turn.
Q Why does twisting a pair help?
+ Each twist encloses a small area of the opposite sense, so the induced voltages cancel along the cable.
- It raises the impedance of the cable.
- It screens the pair from electric fields.
- It lowers the resistance of the ground path.
X Twisting works on area, not on screening: successive loops see the field with opposite signs and their contributions subtract.
N Shrink the height of the loop to 0.05 m. The pickup is then what percentage of the signal? || h:Height of the loop (m) := 0.05 || As a fraction of the signal (%) || 15.708 || 3
X {a} %, a tenth of the 157 % at half a metre: pickup follows the area, and nothing else in the cable matters as much.
K Find the area first. A single earth point, a twisted pair or an isolator all work by removing it.
@ instr_spectrometer#receiver-budget | Adding up the noise figure
W The noise of a chain is dominated by its first stage, because everything after it is divided by the gain in front. A loss in front of the first amplifier is the worst thing in the whole receiver.
D Lower the loss before the amplifier and watch the whole receiver improve, then take gain away from the amplifier and watch the later stages reappear.
Q Why does a decibel of loss in front of the first amplifier cost a full decibel of noise figure?
+ It attenuates the signal before any gain, and adds its own thermal noise in the same place.
- It reflects power back towards the source.
- It lowers the gain of the amplifier behind it.
- It raises the noise temperature of the mixer.
X A passive loss has a noise figure equal to the loss, and at the front of a chain nothing can divide it down.
N Reduce the loss before the amplifier to 0.3 dB. What is the noise figure of the receiver then, in dB? || l:Loss before the amplifier (dB) := 0.3 || Noise figure of the receiver (dB) || 1.3448 || 3
X {a} dB, against 2.54 dB with 1.5 dB in front: the improvement is the whole of the loss removed, which is why the switch and the limiter in front of the amplifier are chosen for low loss.
K Put gain first and loss last. Every decibel lost in front of the first amplifier is paid for in full.
@ instr_spectrometer#dead-time | Adding up the dead time
W Dead time is a sum: the resonator emptying, the limiter recovering, the amplifier coming back and the digitizer settling. Which term dominates decides what is worth improving.
D Lower the quality factor and watch the ring-down term shrink until the electronics dominate instead.
Q The dead time is 300 ns and the limiter alone takes 50 ns of it. What should be improved first?
+ Whichever single term is largest, because they add directly.
- The limiter, because it is first in the chain.
- The digitizer, because it is last.
- All four equally, because the total is what matters.
X These terms add rather than combining in quadrature, so the largest one is the only one worth attention.
N Raise the loaded quality factor to 3000. What is the total dead time then, in nanoseconds? || Q:Loaded quality factor := 3000 || Total dead time (ns) || 632.91 || 3
X {a} ns, against 324 ns at a quality factor of 1000. Three times the quality factor triples the ring-down term, and the fixed electronics terms no longer matter much.
K Add the terms up before blaming the sample. A decay faster than the dead time was never going to be seen.
@ instr_spectrometer#time-to-result | How long the experiment will take
W Signal-to-noise grows as the square root of time, while the repetition rate is set by relaxation. Multiply the two and you know whether the experiment is an afternoon or a month.
D Improve the single-shot signal-to-noise and watch the time fall as its square, then shorten the repetition delay and see what that buys.
Q Why is the last factor of two in signal-to-noise always the expensive one?
+ Time goes as the square of the ratio, so doubling it costs four times the measurement.
- The relaxation time lengthens as the experiment proceeds.
- The phase cycle has to be made longer.
- Drift grows linearly with time.
X Averaging buys the square root of time, so improving the ratio by a factor costs that factor squared in hours.
N Raise the single-shot signal to noise to 0.2. How long does the experiment take then, in hours? || S:Signal to noise in one shot := 0.2 || Time in all (hours) || 14.222 || 3
X {a} hours, against 228 hours at 0.05: four times the signal in one shot is sixteen times less time, which is why every decibel at the front of the receiver is worth having.
K Work out the hours before starting. Past a day or two, cool the sample or shrink the resonator rather than average harder.
= FINAL
Q An edge measured on a 100 MHz scope rises in 3.5 ns. What is the most likely rise time of the signal itself?
+ Anything below about a nanosecond; the measurement is dominated by the instrument.
- Exactly 3.5 ns.
- About 7 ns, because rise times add.
- It cannot be below 3.5 ns.
X The scope's own rise time is about 0.35 divided by its bandwidth, which is 3.5 ns; the quadrature sum hides anything much faster.
Q A trigger line shows a second, smaller edge 60 ns after the first. What is the first thing to check?
+ The termination at the far end of a cable about six metres long.
- The noise figure of the receiver.
- The phase noise of the reference oscillator.
- The duty cycle of the amplifier.
X A reflection returns after the round trip, which at two thirds of the speed of light is about ten nanoseconds a metre.
Q An amplifier is safe at 0.1 % duty cycle. The pulse is made ten times longer at the same repetition rate. What happens?
+ The average power rises tenfold, and the junction temperature rises with it.
- Nothing, because the peak power is unchanged.
- The peak power rises tenfold.
- The efficiency rises, so the heat falls.
X Duty cycle sets the average dissipation, and the junction follows the average, not the peak.
Q Why does overcoupling a resonator shorten the dead time?
+ More of the stored energy leaves through the coupling, so the loaded quality factor falls.
- The unloaded quality factor falls.
- The limiter recovers faster at higher coupling.
- The switch isolation improves.
X Coupling loads the resonator; the loaded quality factor sets the ring-down, and the ring-down is dead time.
Q A receiver has 1.5 dB of loss, then an amplifier with 1 dB noise figure and 30 dB of gain. Where should effort go?
+ Into removing the loss in front, which costs the whole 1.5 dB.
- Into a quieter mixer after the amplifier.
- Into more gain in the intermediate stages.
- Into a better digitizer front end.
X With 30 dB of gain the later stages barely contribute; the loss in front is the only term that is not divided down.
`);
