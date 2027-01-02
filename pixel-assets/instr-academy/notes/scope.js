/* Theory, equations and reference keys: the oscilloscope. */
QSeq.notes(String.raw`
#bandwidth-risetime
A scope has a rise time of its own, set by its bandwidth. For a Gaussian response the rise times of signal and instrument add in quadrature, so a 100 MHz scope reads 3.5 ns on a perfectly sharp edge. A response that is flat up to a sharp cut-off is faster for the same bandwidth and overshoots by about 9 %, which is Gibbs' phenomenon of the filter and not a property of the signal.
= t_r ≈ \frac{k}{B}, \quad k = 0.35…0.45 || Rise time of the instrument
= t_\text{measured} = \sqrt{t_\text{signal}^2+t_\text{scope}^2} || Rise times add in quadrature
= |H(f)| = 2^{-\frac{1}{2}(f/B)^2} || Gaussian response
@ johnson1993 keysight2017 horowitz2015
? The rise time and amplitude of an edge, and how much of each belongs to the instrument.
+ One number, the bandwidth, predicts both the rise time and the amplitude error.
+ Shows why three to five times the highest frequency of interest is the working rule.
- The quadrature rule holds only for a response close to Gaussian.
- Overshoot of a sharp filter can be mistaken for ringing in the circuit.
#probe-loading
A probe is a resistor and a capacitor hung on the node. Above a few kilohertz the capacitance dominates: ten picofarads is 1.6 kΩ at ten megahertz. It rolls off the measurement with the source resistance, slows every edge, and pulls a resonant circuit down in frequency and in quality factor.
= Z_\text{probe} = \frac{1}{1/R + i ω C} || Impedance at the tip
= f_{-3\,\text{dB}} = \frac{1}{2π R_s C} || Bandwidth with the source
= \frac{Δf_0}{f_0} = -\frac{C}{2 C_0} || Pull of a tuned circuit
@ tek2016 horowitz2015 johnson1993
? The amplitude and bandwidth that survive the probe, and the detuning it causes.
+ Separates what the circuit does from what the probe does to it.
+ Explains why a low-capacitance or active probe is worth its price.
- Treats the probe as one lumped capacitance, ignoring the cable as a line.
- The tip capacitance depends on how the probe is held and grounded.
#probe-compensation
A ten-to-one passive probe is two dividers in one: resistive at low frequency, capacitive at high. They agree only when the products of resistance and capacitance match on both sides, which is what the trimmer sets. Out of adjustment the step response droops or overshoots with the time constant of the two capacitors in parallel, and the amplitude of a sine depends on frequency.
= R_1C_1 = R_2C_2 || Condition for a flat response
= \frac{V_\text{out}}{V_\text{in}} = \frac{C_1}{C_1+C_2} → \frac{R_2}{R_1+R_2} || Division at the first instant and after a long time
= τ = \frac{R_1R_2}{R_1+R_2}(C_1+C_2) || Time constant of the droop
@ tek2016 horowitz2015
? The square-wave response of the probe, from which its compensation follows.
+ A one-minute adjustment that fixes every amplitude measurement afterwards.
+ The square wave makes a frequency-response error visible to the eye.
- Must be repeated for each scope input and each probe.
- A compensated probe is still a loaded probe.
#termination-reflection
While a wave is travelling, a cable behaves as a resistor equal to its own impedance, whatever is at the far end. A high-impedance scope reflects nearly all of it, so the trace shows the pulse doubling and then bouncing between the ends with a period of twice the one-way travel time. The cure is a termination at the scope, a resistive probe, or a cable short enough that the round trip beats the edge.
= Γ = \frac{Z_L-Z_0}{Z_L+Z_0} || Reflection at an end
= T = \frac{l}{v}, \quad v = \frac{c}{\sqrt{ε_r}} || One-way travel time
= V_n = V_0\frac{Z_0}{Z_0+Z_s}(1+Γ_L)(Γ_LΓ_s)^{n} || Height of the n-th bounce
@ pozar2011 johnson1993
? The amplitude and timing of the reflections, from which a fault or a mismatch can be located.
+ The same measurement locates a break in a cable, which is time-domain reflectometry.
+ Shows that termination is a question of the edge rate, not of the frequency.
- A real cable also loses and disperses, which rounds the later bounces.
- Only reflections slower than the scope's own rise time are visible.
#sampling-aliasing
A digital scope knows only the samples it took. Everything above half the sample rate is folded back and cannot be told from a real low frequency, so only the analogue bandwidth of the front end can keep it out. Sine interpolation reconstructs a band-limited signal from as few as 2.5 points per period; straight lines between the points always read the peaks low.
= f_\text{alias} = |f - n f_s| || Where a frequency lands
= x(t) = \sum_n x_n \,\text{sinc}(t/Δt-n) || Reconstruction of a band-limited signal
= \frac{ΔV}{V} = 1-\text{cos}(π f / f_s) || Worst peak error with straight lines
@ shannon1949 smith1997
? The waveform and its frequency, both of which the sample rate can falsify.
+ Shows that a scope cannot detect its own aliasing.
+ Makes the case for a bandwidth limit ahead of the converter.
- Sine interpolation rings on a signal that is not band-limited, such as a real square wave.
- Equivalent-time sampling of a repetitive signal escapes the limit altogether.
#vertical-resolution
Resolution belongs to the whole screen, not to the trace: eight bits over eight divisions is one step in 256, so a signal on two divisions throws away two bits. A full-scale sine gives about 6.02 bits plus 1.76 decibels of signal to noise. Averaging buys resolution only if there is at least one step of noise to dither against; without it every sweep returns the same staircase.
= V_\text{LSB} = \frac{V_\text{full}}{2^N} || One step of the converter
= σ_q = \frac{V_\text{LSB}}{\sqrt{12}} || Noise of quantization
= \text{SNR} = 6.02N+1.76\ \text{dB} || Full-scale sine
@ bennett1948 kester2005 ieee1057
? The smallest voltage change the instrument can record, and the noise it adds.
+ Filling the screen is the cheapest improvement available.
+ Explains why noise is sometimes worth adding on purpose.
- The simple formula assumes a sine that fills the range.
- Real converters lose a bit or more to their own nonlinearity.
#trigger-jitter
The trigger fires when the trace crosses a level, so noise on the signal moves that crossing sideways: the jitter is the noise divided by the slew rate at the crossing. Averaging removes amplitude noise as the square root of the sweeps and does nothing for jitter; it turns it into a slower edge and a shorter pulse, which looks like a bandwidth problem and is not.
= σ_t = \frac{V_n}{\text{d}V/\text{d}t} || Jitter from noise
= t_r^\text{seen} = \sqrt{t_r^2+(2.56\,σ_t)^2} || Edge after averaging
= (\text{d}V/\text{d}t)_\text{sine} = 2π f A || Slew rate at a zero crossing
@ ieee1057 johnson1993
? The timing of an edge and the width of a pulse, both of which jitter stretches.
+ Identifies a trigger problem that averaging would otherwise hide.
+ Points at the fix, which is to trigger on the fastest edge available.
- Assumes the noise is Gaussian and uncorrelated with the signal.
- Deterministic jitter from a nearby clock is not described by one number.
#averaging-and-drift
Averaging divides random noise by the square root of the number of sweeps and leaves anything locked to the trigger exactly where it was. Interference at an exact multiple of the repetition rate therefore survives every average, which is the usual cause of a ripple that will not go away. At any other rate the hum meets each sweep at a new phase and its sum stays small, so it falls faster than the noise. Drift sets the other limit: if the signal moves during the acquisition, the average is of several different waveforms.
= σ_N = \frac{σ_1}{\sqrt{N}} || Random noise after N sweeps
= \text{gain} = 10\,\text{log}_{10}N\ \text{dB} || In decibels
= \frac{A_N}{A_1} = \frac{|sin(πNf/f_\text{rep})|}{N|sin(πf/f_\text{rep})|} || What is left of interference at frequency f
= t = \frac{N}{f_\text{rep}} || Time it costs
@ smith1997 horowitz2015
? The signal buried in the noise, and whether what is left is noise or interference.
+ Distinguishes random noise from synchronous interference by how it responds.
+ Costs nothing but time, and the time is predictable.
- Useless against anything locked to the trigger.
- Drift and jitter both reduce the amplitude of the average.
#scope-noise-floor
Noise grows as the square root of the bandwidth, so a bandwidth limit is the first thing to reach for on a slow signal: 20 MHz on a 200 MHz scope cuts the trace thickness by about three. The floor is the amplifier noise of the instrument and the Johnson noise of the source added in quadrature, and the visible thickness of the trace is about 6.6 times the root mean square.
= v_n = e_n\sqrt{1.57\,B} || Noise in a single-pole bandwidth
= v_\text{Johnson} = \sqrt{4 k_\text{B} T R B} || Noise of the source
= V_\text{pp} ≈ 6.6\,σ || Thickness of the trace
@ johnson1928 nyquist1928 friis1944
? The smallest signal the instrument can show, and where that limit comes from.
+ The bandwidth limit improves it instantly and costs nothing.
+ Separates the noise of the instrument from the noise of the circuit.
- A bandwidth limit also slows every edge on the screen.
- Peak-to-peak noise depends on how long you watch, since extremes keep arriving.
#ground-lead-ringing
The ground lead of a probe carries about a nanohenry per millimetre. With the capacitance at the tip it forms a series resonant circuit, damped by the source resistance, and a fast edge rings it: 150 mm of crocodile lead and 10 pF resonate near 130 MHz. The overshoot on the screen belongs to the probe, not to the circuit, and the cure is geometry rather than settings.
= f_0 = \frac{1}{2π\sqrt{LC}} || Ring frequency
= Q = \frac{1}{R}\sqrt{\frac{L}{C}} || Damping by the source
= \text{overshoot} = e^{-πζ/\sqrt{1-ζ^2}}, \quad ζ = \frac{1}{2Q} || Height of the first peak
@ tek2016 johnson1993 ott2009
? The overshoot and ringing on a fast edge, and how much of it the probe invented.
+ Explains an artefact that is otherwise blamed on the circuit.
+ The fix, a spring tip, is cheap and immediate.
- The inductance depends on the loop the lead happens to make.
- A slow edge does not excite the resonance, so the problem can hide.
#differential-measurement
A probe ground is tied to mains earth through the instrument, so clipping it to a node that is not at earth drives a current round that loop. Subtracting two channels avoids it, and its rejection is set by how well the two channels match: one per cent of mismatch is only 40 decibels. A differential probe rejects at the tip, and its rejection always falls as the frequency rises.
= \text{CMRR} = \frac{A_\text{diff}}{A_\text{common}} || Common-mode rejection
= V_\text{error} = \frac{V_\text{common}}{\text{CMRR}} || What leaks through
= I_\text{loop} = \frac{V_\text{common}}{R_\text{ground}} || Current round a ground loop
@ ott2009 horowitz2015
? A voltage between two points, neither of which is at the potential of the instrument.
+ Avoids shorting a live node to earth through the probe.
+ The rejection needed can be worked out before the measurement.
- Rejection is useless once either input is overloaded.
- The quoted figure for a differential probe is a low-frequency one.
#scope-fft
The resolution of a transform is one over the length of the record, and nothing else, so only a longer record separates two close tones. The window decides what is visible beside a strong one: a rectangular window leaks 13 decibels down, a Blackman window nearly 60. The converter sets the floor, which the transform pushes down by the processing gain of half the number of points.
= Δf = \frac{1}{T} = \frac{f_s}{M} || Resolution of the transform
= \text{floor} = -(6.02N+1.76) - 10\,\text{log}_{10}(M/2)\ \text{dB} || Noise floor of the converter
= \text{ENBW} = \frac{M\sum w_n^2}{(\sum w_n)^2} || Noise bandwidth of a window
@ harris1978 smith1997 kester2005
? The spectrum of a signal, with a resolution and a dynamic range set by the record and the window.
+ Instant, and needs no extra instrument.
+ Shows the trade between resolution, leakage and amplitude accuracy.
- Tens of decibels worse in dynamic range than a swept spectrum analyser.
- Anything aliased in the time record is aliased in the spectrum as well.
`);
