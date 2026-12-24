/* Theory, equations and reference keys: noise and sensitivity. */
QSeq.notes(String.raw`
#thermal-noise
The electrons of a resistor share the thermal energy of its surroundings. Their random motion gives a voltage at the open ends, with the same power in every hertz up to very high frequencies. A capacitor across the resistor limits the bandwidth. The total noise then depends only on the capacitance and the temperature, because each degree of freedom stores half of k_BT.
= e_n = \sqrt{4k_BTR} || Voltage noise density of a resistor
= V_{\text{rms}} = \sqrt{4k_BT R B} || Noise voltage in the bandwidth B
= \frac{1}{2}C⟨V^2⟩ = \frac{1}{2}k_BT || Total noise on a capacitor
@ johnson nyquist horowitz
? The noise voltage of a resistor in a given bandwidth, from which the resistance or the temperature follows.
+ An absolute thermometer: only the Boltzmann constant is needed.
+ Sets a clear lower limit for every measurement with a resistor.
- The amplifier adds its own noise, which must be known.
- Long averaging is needed for an accurate temperature.
#shot-noise
Charge arrives one electron at a time. If the arrivals are independent, their number follows a Poisson distribution, and its scatter is the root of the mean. A photocurrent therefore carries noise that grows with the root of the light power. Above a voltage drop of about 50 mV on the load resistor, this shot noise is larger than the thermal noise of the resistor.
= i_n = \sqrt{2qI} || Shot noise density of a current I
= ΔN = \sqrt{⟨N⟩} || Scatter of the number of electrons
= IR > \frac{2k_BT}{q} || Condition for a measurement limited by shot noise
@ schottky horowitz hobbs
? The noise of a photocurrent, compared with the noise of the load resistor and the amplifier.
+ Tells at once whether better electronics would help.
+ Calibrates the gain of a detector chain without a standard lamp.
- The light source itself often flickers more than the shot noise.
- Large load resistors reach the limit but make the circuit slow.
#flicker-noise
Many independent traps, contacts or defects switch with very different time constants. Their sum gives a power density that falls roughly like 1/f. Each decade of frequency then carries the same noise power, so slow measurements do not become quieter by waiting. The corner frequency is the point where this noise equals the white noise.
= S(f) = e_w^2(1+(\frac{f_c}{f})^α) || White noise with a 1/f part and the corner f_c
= V^2 = e_w^2(f_2-f_1+f_c\text{ ln}\frac{f_2}{f_1}) || Noise in a band for α = 1
@ johnson1925 hooge vossflicker horowitz
? The noise spectrum of a device from low to high frequencies and its corner frequency.
+ Shows the frequency at which a modulated measurement should work.
+ The size of 1/f noise reveals defects in materials and contacts.
- Low frequencies need long measuring times.
- Slow temperature changes look like 1/f noise.
#allan-deviation
The usual standard deviation does not settle for data with slow drift. The Allan deviation compares neighbouring averages instead. White noise falls with the root of the averaging time, a random walk rises with it, and a steady drift rises linearly. The lowest point gives the longest useful averaging time of an instrument.
= σ_y^2(τ) = \frac{1}{2}⟨(\bar y_{k+1}-\bar y_k)^2⟩ || Allan variance of averages over the time τ
= σ_y = \frac{S_w^{1/2}}{\sqrt{2τ}} || Part of white noise with the one-sided density S_w
= σ_y = K\sqrt{\frac{τ}{3}},   σ_y = \frac{Dτ}{\sqrt{2}} || Part of a random walk K and of a drift D
@ allan rileyhowe rubiola
? A long series of readings of a constant quantity, analysed for every averaging time.
+ Separates white noise, flicker, random walk and drift in one plot.
+ Gives the best averaging time directly.
- Needs an uninterrupted record much longer than the longest averaging time.
- Points at long times rest on few averages and scatter strongly.
#amplifier-noise
Two sources describe the noise of an amplifier: a voltage in series with the input and a current that flows through the source. The voltage noise matters for small source resistances, the current noise for large ones. In between lies a best resistance. A transformer can move a source to this point without adding much noise.
= e_t^2 = 4k_BTR_s+e_n^2+i_n^2R_s^2 || Total noise density at the input
= F = 10\text{ log}(\frac{e_t^2}{4k_BTR_s}) || Noise figure in decibel
= R_{\text{opt}} = \frac{e_n}{i_n} || Best source resistance
@ rothedahlke horowitz motchenbacher
? The total input noise of an amplifier for each resistance of the source.
+ Two numbers from the data sheet are enough to choose an amplifier.
+ Shows when a transformer or cooling pays.
- Both noise sources depend on frequency at the low end.
- Correlation between the two sources is neglected.
#noise-cascade
Every stage of a receiver adds noise, but the gain in front of it makes this noise less important. The first stage therefore decides. A cable with loss in front of the first amplifier weakens the signal without any gain and adds its full loss in decibel to the noise figure.
= F = F_1+\frac{F_2-1}{G_1}+\frac{F_3-1}{G_1G_2} || Friis formula with power ratios
= T_e = 290\text{ K}(F-1) || Noise temperature of the chain
= P_n = k_B(T_a+T_e)B || Noise power at the input
@ friis pozar hoult2011
? The noise figure of a complete receiver from the gain and the noise of each stage.
+ Shows which stage is worth improving.
+ Applies to radio receivers, magnetic resonance probes and quantum computers alike.
- All stages must be matched to each other.
- Strong signals need less gain in front, which costs sensitivity.
#signal-averaging
Repeated scans add the signal in step, while independent noise adds with random sign. The ratio of signal to noise grows with the root of the number of scans. Four times the measuring time brings a factor of two. Noise that repeats in the same way in every scan, such as pickup from a trigger pulse, does not average.
= \text{SNR}_N = \sqrt{N}\text{ SNR}_1 || Gain by averaging N scans
= σ^2 = \frac{σ_w^2}{N}+σ_d^2 || White part and common part of the noise
@ ernst1966 ernstbook horowitz
? The sum of many scans of the same signal.
+ Simple, and it does not change the shape of the signal.
+ Interleaved scans also remove slow drift.
- Doubling the sensitivity costs four times the time.
- Fails for anything that is locked to the start of the scan.
#mains-interference
Power lines make magnetic fields at 50 or 60 Hz. A loop of cable picks up a voltage that grows with its area. Voltages that both wires share are removed by a differential amplifier, as far as its rejection reaches. Averaging over one full period of the mains cancels the rest, because the mean of a sine over its period is zero.
= U = 2πfBA || Voltage induced in a loop of area A
= U_{\text{out}} = U_{\text{cm}}10^{-\text{CMRR}/20} || Common-mode voltage that is left
= H(f) = |\frac{\text{sin}(πfT)}{πfT}| || Response of an average over the time T
@ morrison ott horowitz
? The hum that a cable and an amplifier add to a small direct voltage.
+ Twisted wires and short loops cost nothing.
+ An averaging time of whole periods removes all harmonics too.
- The averaging makes the measurement slow.
- Ground loops can bring in more current than the field does.
#detection-limit
A blank sample does not read exactly zero. A signal counts as real only above a threshold that the blank rarely exceeds. A sample exactly at this threshold is still missed half of the time, so the detection limit must lie higher. Threshold and limit differ by the second kind of error.
= L_C = z_{1-α}σ_0 || Decision threshold for the false alarm rate α
= L_D = L_C+z_{1-β}σ_D || Detection limit for the miss rate β
= c_L = \frac{L_D}{m} || Smallest concentration with the sensitivity m
@ currie armbruster longwiner
? Readings of blank and sample, compared with a threshold.
+ Gives an honest statement about small amounts.
+ Works for photons, currents and concentrations.
- Assumes normal errors and a blank that is really blank.
- Different fields use different factors, so limits are hard to compare.
#cross-correlation-noise
Two amplifiers measure the same source at the same time. Their own noise is independent, so its product averages to zero, while the noise of the source appears in both. The remaining error shrinks only with the fourth root of the number of averages, when it is expressed as a voltage.
= S_{12} = ⟨X_1^*X_2⟩ → S_s || Cross spectrum after many averages
= ΔS ≈ \frac{S_s+S_a}{\sqrt{2N}} || Statistical error after N averages, S_a ≫ S_s
@ sampietro rubiolavernotte white1996
? The noise of a source that is weaker than the noise of the amplifiers.
+ Reaches below the noise of the best single amplifier.
+ Used for noise thermometers and quantum shot noise.
- Any noise that couples both channels stays.
- Ten times lower noise needs ten thousand times more averages.
#stochastic-resonance
A detector with a threshold does not react to a weak signal. Noise pushes the sum over the threshold now and then, more often near the maximum of the signal. The output then carries the rhythm of the signal. Too much noise fires the detector at any time and hides the rhythm again, so there is a best noise level.
= p(t) = \frac{1}{2}\text{ erfc}(\frac{V_{\text{th}}-A\text{ sin }ωt}{\sqrt{2}σ}) || Chance to exceed the threshold at the time t
= \text{SNR} ∝ \frac{c_1^2}{⟨p(1-p)⟩} || Rhythm in the output against its random part
@ benzi gammaitoni mcdonnell
? The rhythm in the output of a threshold detector for each noise level.
+ Explains how sensory cells detect weak signals.
+ Adding noise (dither) improves coarse converters.
- Never beats a good linear detector with the same input noise.
- The best noise level must be adjusted.
`);
