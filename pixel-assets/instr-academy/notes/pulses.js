/* Theory, equations and reference keys: pulse generation and timing. */
QSeq.notes(String.raw`
#generator-rise-time
A pulse generator is a voltage source behind an output resistor, and its dial is calibrated into a matched load: on an open circuit every voltage doubles. Its edge follows its bandwidth in the usual way, and the output stage is deliberately left slightly underdamped, so the useful figure is not the rise time but the time to settle inside a per cent — a flat top is what a nutation pulse needs.
= V_\text{load} = V_\text{source}\frac{Z_L}{Z_L+Z_0} || Into a load
= t_r ≈ \frac{0.35}{B} || Rise time from the bandwidth
= \text{overshoot} = e^{-πζ/\sqrt{1-ζ^2}} || Damping of the output stage
@ horowitz2015 johnson1993 tek2016
? The amplitude, edge and settling of the pulse that actually reaches the load.
+ Shows at once why a pulse reads double on a high-impedance input.
+ Separates the rise time from the settling time, which is the figure that matters.
- Treats the output stage as a single resonance.
- Says nothing about what the generator does when its output is shorted.
#pulse-shaping
Length and bandwidth are tied together: their product is of order one for every shape, and shaping only decides how the energy outside the main lobe is arranged. A rectangle has side lobes 13 decibels down that fall as one over frequency; a Gaussian has none at all, at the price of needing more amplitude for the same area. For a spin, the area is what matters and the spectrum is what it excites.
= Δf\,Δt = 0.886 || Full bandwidth at −3 dB times length, rectangle
= S(f) = A T \,\text{sinc}(f T) || Spectrum of a rectangle
= θ = γ \int B_1(t)\,\text{d}t || Flip angle from the area
@ harris1978 smith1997 horowitz2015
? The spectrum a pulse occupies, and the amplitude it needs for a given area.
+ Makes the trade between length, bandwidth and peak power explicit.
+ The same picture explains selective excitation and spectral splatter.
- Assumes the amplifier reproduces the shape faithfully.
- Ignores what a resonator of finite bandwidth does to the shape.
#timing-jitter-sources
Jitter divides into a random part, which is Gaussian and has no largest value, and a deterministic part, which does. Random jitter accumulates along a chain as the square root of the delay, so it must be quoted as a root mean square with a confidence level; the peak-to-peak figure keeps growing with the number of edges watched. A histogram split into two humps is the signature of a deterministic cause worth hunting down.
= σ_\text{total} = \sqrt{σ_1^2+σ_2^2} || Random parts add in quadrature
= T_J = D_J + 2kσ_R || Total jitter at an error rate
= σ(τ) = σ_0\sqrt{τ/τ_0} || Accumulation along a chain
@ ieee1057 horowitz2015 johnson1993
? The spread of arrival times, and how much of it is random.
+ Tells the two kinds of jitter apart by the shape of the histogram.
+ Predicts the jitter at the end of a chain from the jitter of its parts.
- The error-rate factor assumes the random part really is Gaussian.
- Correlated jitter between channels is not described by one number.
#delay-and-skew
Signals travel at about two thirds of light speed on coaxial cable, so a nanosecond is near 200 mm and matching two channels to a hundred picoseconds means cutting cable to twenty millimetres. Gates in the path add delay too, and theirs varies with temperature and supply voltage, so a path through a different number of gates will not stay matched however carefully it was trimmed.
= v = \frac{c}{\sqrt{ε_r}} || Speed on the cable
= t_d = \frac{l}{v} || Delay of a length
= Δl = v\,Δt || Cable needed to fix a skew
@ johnson1993 pozar2011 horowitz2015
? The delay of each channel and the skew between them.
+ Turns a timing requirement straight into a length of cable.
+ Shows that cable delay is stable while gate delay is not.
- Assumes one velocity factor for the whole path.
- Connectors and feedthroughs add delays this does not count.
#duty-cycle-and-droop
A chain that will not pass direct current cannot hold a flat top: the pulse droops with the time constant of its high-pass corner, and the charge it loses reappears as a baseline shift between pulses, in proportion to the duty cycle. The same duty cycle sets the average power, which is what destroys output stages — peak power rarely does.
= V(t) = V_0 e^{-t/τ}, \quad τ = \frac{1}{2π f_c} || Droop over the pulse
= \text{droop} = 1-e^{-T/τ} ≈ 2π f_c T || For a short pulse
= P_\text{avg} = P_\text{peak}\,D || Average power from the duty cycle
@ horowitz2015 johnson1993 tek2016
? The flatness of the top, the position of the baseline and the average power.
+ One corner frequency predicts both the droop and the baseline shift.
+ Gives the longest pulse an amplifier can be asked for at a given rate.
- Assumes a single high-pass corner in the whole chain.
- Thermal time constants of the amplifier are not modelled.
#levels-and-termination
A trigger is a logic signal, so it has thresholds and a noise margin, and it has to be terminated. An unterminated line reflects nearly the whole edge; if the round trip is slower than the edge, the reflection arrives after the threshold crossing and can cross it again, and one pulse is counted twice. Differential families trade volts of margin for immunity, since the noise appears on both wires and the receiver subtracts it.
= \text{NM}_L = V_\text{IL}-V_\text{OL}, \quad \text{NM}_H = V_\text{OH}-V_\text{IH} || Noise margins
= Γ = \frac{Z_L-Z_0}{Z_L+Z_0} || Reflection at the receiver
= t_\text{round} = \frac{2l}{v} || When the reflection returns
@ johnson1993 horowitz2015 ott2009
? Whether the receiver sees one clean crossing of its threshold.
+ Links double triggering to cable length and edge rate, not to the logic.
+ Puts the noise margin in units of the noise actually present.
- Treats the driver as an ideal low impedance.
- Threshold hysteresis, which real receivers have, is not included.
#arbitrary-waveform
A waveform generator is a converter running backwards. Holding each sample for one clock period multiplies the spectrum by a sinc, which droops the top of the band predictably and can be corrected in the waveform itself. What cannot be corrected is the image mirrored about the sample rate: only an analogue reconstruction filter removes it, which is why the useful band stops at about 40 % of the sample rate.
= H(f) = \text{sinc}(f/f_s) || Droop from the hold
= f_\text{image} = f_s - f || Where the mirror lands
= \text{SNR} ≈ 6.02N+1.76\ \text{dB} || Signal over quantisation noise of an ideal converter
@ kester2005 smith1997 shannon1949
? The amplitude and purity of a waveform the instrument was asked to synthesize.
+ The droop is deterministic and can be pre-corrected.
+ Shows exactly where the images land before they cause trouble.
- Assumes an ideal hold and an ideal filter shape.
- Clock jitter of the converter is treated elsewhere.
#trigger-distribution
A trigger usually has to reach several instruments at once. Each fan-out stage adds a delay, which is harmless if it is the same everywhere, and a jitter, which adds in quadrature and is not. Crosstalk between channels of the same fan-out puts the trigger onto lines that were meant to be quiet. The trigger should be the fastest, cleanest edge in the system, because everything downstream inherits its jitter.
= σ_\text{tree} = σ_1\sqrt{N_\text{stages}} || Jitter along the tree
= t_\text{tree} = N_\text{stages}\,t_\text{stage} || Delay along the tree
= σ_t = \frac{V_n}{\text{d}V/\text{d}t} || Jitter added at the receiver
@ johnson1993 ieee1057 ott2009
? The arrival time and jitter of the trigger at each instrument.
+ Shows that spread between outputs matters more than the delay itself.
+ Says when it is worth re-timing the trigger at the far end.
- Assumes the stages are independent and identical.
- Supply-borne coupling between stages is not modelled.
#pulse-sequence-timing
A sequencer has a clock, and every edge lands on one of its ticks: delays come in steps and anything between is rounded. If the carrier does not advance a whole number of turns in one tick, each pulse starts at a different phase unless the synthesizer is reset or the phase tracked, which is the usual cause of an echo that wanders from shot to shot. The dead time of the receiver sets the shortest echo time, whatever the sequencer can do.
= Δt = \frac{1}{f_\text{clock}} || Resolution of the sequencer
= φ = 360°\,\text{frac}(f_c Δt) || Phase advance in one tick
= τ_\text{min} = 2 t_\text{dead} || Shortest echo time
@ ieee1057 horowitz2015 tek2016
? Whether the sequence asked for is the sequence that runs.
+ Exposes rounding and phase errors before the experiment is built.
+ Gives the length of the whole experiment from its steps.
- Assumes one clock for everything in the rack.
- Phase noise of the synthesizer is treated elsewhere.
#edge-rate-and-emission
The spectrum of a pulse train falls as one over frequency up to the knee at one over π times the rise time, and faster above it, so a fast edge is loud over a bandwidth it never needed. The current has to return somewhere, and the loop it makes radiates in proportion to its area. Slowing the edge to the slowest the logic tolerates, and routing the return beside the signal, are both free.
= f_\text{knee} = \frac{1}{π t_r} || Where the spectrum turns over
= E = 1.3·10^{-14}\,\frac{I A f^2}{r} || Field of a small current loop
= A_n ≤ \frac{2A}{π n}\,\text{min}(1,\frac{f_\text{knee}}{f}) || Harmonics of a pulse train, envelope
@ ott2009 johnson1993 harris1978
? How much a trigger line radiates, and at which frequencies.
+ Identifies the two free cures: a slower edge and a smaller loop.
+ Predicts which harmonic lands on the frequency you are listening at.
- The loop formula is an approximation good to a factor of two.
- Conducted emission along the ground is not covered here.
#gating-and-blanking
A kilowatt of transmitter and a nanovolt of signal share one cable, and the switch between them has finite isolation: a hundred watts behind sixty decibels still leaves a hundred microwatts at the preamplifier. The dead time that follows is the sum of the switch, the ring-down of the resonator and the recovery of the electronics, and it sets the shortest echo time. A high quality factor gives signal and costs dead time.
= P_\text{leak} = P\,10^{-I/10} || Through the switch
= τ_\text{ring} = \frac{Q}{π f_0} || Ring-down of the resonator
= P_n = k_\text{B} T B F || Noise floor of the receiver
@ pozar2011 friis1944 horowitz2015
? The power that reaches the preamplifier, and how long the receiver is blind.
+ Shows whether the preamplifier survives before it is connected.
+ Separates the three causes of dead time, which have different cures.
- Treats the switch as a single isolation figure at one frequency.
- Recovery of a saturated preamplifier is not a simple time constant.
`);
