/* Theory, equations and reference keys: filters, circuits and control. */
QSeq.notes(String.raw`
#rc-filter
A capacitor needs time to charge through a resistor. Slow signals pass a low-pass filter, fast ones are weakened by 20 dB for each decade above the corner. The high-pass version uses the voltage on the resistor instead. At the corner the power is halved and the phase has shifted by 45°.
= H(f) = \frac{1}{1+if/f_c},  f_c = \frac{1}{2πRC} || Low-pass filter
= H(f) = \frac{if/f_c}{1+if/f_c} || High-pass filter
= B_n = \frac{π}{2}f_c || Noise bandwidth of the low-pass filter
@ horowitz tietze
? Gain and phase for sine waves, and the change of the shape of other waves.
+ Two cheap parts, no power supply.
+ The step response has no overshoot.
- The edge is not steep.
- The next stage loads the filter and shifts the corner.
#resonant-circuit
Coil and capacitor pass their energy back and forth. At the resonance their reactances cancel, and only the resistance limits the current. A high quality factor gives a large voltage and a narrow line. It also means that the energy leaves slowly: the circuit rings after a pulse and hides early signals.
= ω_0 = \frac{1}{\sqrt{LC}},  Q = \frac{ω_0L}{R} || Resonance frequency and quality factor
= Δf = \frac{f_0}{Q} || Width at half of the power
= A(t) = A_0e^{-ω_0t/2Q} || Ringing of the amplitude
@ horowitz pozar mims1965
? The voltage on a series resonant circuit against frequency and after a pulse.
+ Selects one frequency and raises the voltage at the same time.
+ The model holds for microwave cavities, probes and quartz crystals.
- The dead time after a pulse grows with the quality factor.
- Temperature changes move the resonance.
#filter-families
All-pole filters differ in the position of their poles. Butterworth poles lie on a circle and give the flattest gain. Chebyshev poles lie on an ellipse and give the steepest edge, with ripple in the pass band. Bessel poles are chosen for a constant delay, so pulses keep their shape.
= |H|^2 = \frac{1}{1+(f/f_c)^{2n}} || Butterworth filter of order n
= |H|^2 = \frac{1}{1+ε^2T_n^2(f/f_p)} || Chebyshev filter with the ripple ε
= τ_g = -\frac{dφ}{dω} || Group delay
@ butterworth thomson zverev horowitz
? Gain, step response and delay of three standard filters with the same corner.
+ Standard tables and circuits exist for every order.
+ The Bessel type settles fastest without overshoot.
- A steep edge always brings ringing.
- High orders need accurate parts or digital filters.
#operational-amplifier
An operational amplifier has an enormous gain that falls with frequency. Feedback uses this gain to make the result depend only on the resistors. The closed-loop gain times the bandwidth stays the same. Large signals meet a second limit: the output voltage can change only at the slew rate.
= G = \frac{A}{1+Aβ} ≈ \frac{1}{β} || Gain with the feedback fraction β
= f_{\text{3dB}} = \frac{\text{GBW}}{G} || Bandwidth with feedback
= \frac{dV}{dt} = 2πf\hat V ≤ \text{SR} || Slew rate needed by a sine wave
@ black1934 horowitz tietze
? Gain against frequency and the output for a large sine wave.
+ Gain and linearity are set by two resistors.
+ Two stages with small gain are faster than one with large gain.
- Phase shifts inside the loop can make the circuit oscillate.
- The slew rate turns large, fast sines into triangles.
#transimpedance-amplifier
The amplifier keeps the photodiode at constant voltage and forces its current through the feedback resistor. The capacitance of the diode turns the feedback into a low-pass filter, which endangers stability. A small capacitor across the resistor restores it. At high frequency the capacitance lets the voltage noise of the amplifier appear with gain.
= V = -IR_f || Output for slow signals
= f_{\text{3dB}} ≈ \sqrt{\frac{\text{GBW}}{2πR_fC_d}} || Bandwidth with the best feedback capacitor
= i_n^2 = \frac{4k_BT}{R_f}+2qI+(2πfC_de_n)^2 || Noise density at the input
@ hobbs graeme horowitz
? The output voltage, bandwidth and noise of a photodiode amplifier.
+ Fast and linear over many decades of light.
+ A large resistor gives less noise than a small one with a second stage.
- Large photodiodes are slow and noisy.
- Stray capacitance of a fraction of a picofarad matters.
#transmission-line
On a cable, voltage and current of a wave have a fixed ratio, the characteristic impedance. A load with another resistance cannot take the whole wave and sends a part back. The echo returns to the source and may be reflected again. With both ends matched, only one pulse is seen.
= Γ = \frac{Z_L-Z_0}{Z_L+Z_0} || Reflection of the voltage at the load
= t = \frac{2L}{v} || Return time of the echo
= \text{SWR} = \frac{1+|Γ|}{1-|Γ|} || Standing wave ratio
@ pozar horowitz
? The voltage at both ends of a cable after a short pulse.
+ Finds a broken place in a buried cable to within centimetres.
+ Sign and size of the echo tell the kind of fault.
- Loss and dispersion round the edges in long cables.
- Several faults give many overlapping echoes.
#tuned-probe
A coil alone has a large reactance and a small resistance, so almost all power would be reflected. A parallel capacitor brings the real part to 50 Ω. A series capacitor then cancels the rest. The match holds only over a bandwidth of about f/Q, and the sample or its temperature shifts it.
= Y = \frac{1}{r+iωL}+iωC_t || Coil with the tuning capacitor
= Z = \frac{1}{Y}+\frac{1}{iωC_m} = 50\text{ Ω} || Condition for a match
= S_{11} = \frac{Z-50\text{ Ω}}{Z+50\text{ Ω}} || Reflected amplitude
@ houltrichards mispelter pozar
? The reflected power of a probe against frequency, the wobble curve.
+ A matched probe gives the shortest pulses and the best signal.
+ Reciprocity: a coil that transmits well also receives well.
- Must be repeated for each sample and temperature.
- Real capacitors and leads have losses and inductance.
#wheatstone-bridge
Two voltage dividers share one supply, and only their difference is amplified. The large constant voltage disappears, and so do supply changes that affect both sides. With two or four active resistors, the signal grows and the curvature becomes smaller. In a full strain gauge bridge it vanishes.
= U = U_0(\frac{R_1}{R_1+R_2}-\frac{R_3}{R_3+R_4}) || Output of the bridge
= U ≈ \frac{U_0}{4}\frac{ΔR}{R} || One active resistor, small change
@ wheatstone horowitz
? A small voltage that is proportional to the relative change of a resistor.
+ Temperature effects common to all arms cancel.
+ Resolves changes of one part in a million.
- One active resistor gives a slightly curved scale.
- The current heats the sensor.
#digital-filters
A digital filter multiplies the last samples with fixed weights and adds them. The Fourier transform of the weights is its frequency response. The moving average removes the most white noise for a given sharpness of an edge. The median is not linear: it throws away single wild points and keeps edges.
= y_i = \sum_jh_jx_{i-j} || Filter with the weights h
= σ_y^2 = σ_x^2\sum_jh_j^2 || White noise after the filter
= y_i = ay_{i-1}+(1-a)x_i || Exponential filter
@ oppenheim smith1997 tukey1977
? A noisy signal before and after filtering, and the response of the filter.
+ Exact, stable in time and easy to change.
+ Centred filters shift no edge, which no analogue filter can do.
- Aliased noise cannot be removed afterwards.
- Every linear filter also blurs the signal.
#pid-control
The proportional part reacts to the present error, the integral part to its history, and the derivative part to its trend. The integral removes the remaining offset. Delay between heater and sensor adds phase, and the loop oscillates when the phase reaches 180° while the gain is still above one.
= u = K_p(e+\frac{1}{T_i}\int e\text{ d}t-T_d\frac{dy}{dt}) || Output of the controller
= C\frac{dT}{dt} = u-G(T-T_0) || Heat balance of the sample
= e_∞ = \frac{Gs}{G+K_p} || Offset left with proportional control alone, step s
@ zieglernichols astrom bechhoefer
? The temperature after a change of the target and after a disturbance.
+ Works without an exact model of the oven.
+ Holds a temperature to a few millikelvin.
- Must be tuned, and again when the heat capacity changes strongly.
- The limit of the heater power causes overshoot if the integral is not stopped.
#phase-locked-loop
The loop compares the phases of a reference and a tunable oscillator and corrects the frequency. Inside its bandwidth the oscillator copies the reference, outside it keeps its own noise. If the start error is too large, the loop slips whole cycles before it catches the reference.
= \dotφ = Δω-2ζω_n\text{ sin }φ-ω_n^2\int\text{ sin }φ\text{ d}t || Phase error of a second-order loop
= B_L = \frac{ω_n}{2}(ζ+\frac{1}{4ζ}) || Noise bandwidth in Hz
= L_{\text{out}} = L_{\text{ref}}+20\text{ log }N || Phase noise after multiplication by N
@ gardner bestpll hsieh
? The phase and frequency error while the loop locks and afterwards.
+ Transfers the stability of a quartz or atomic clock to any frequency.
+ Recovers a carrier or a clock that is buried in noise.
- Large steps need extra help to find the lock.
- Multiplication raises the phase noise.
`);
