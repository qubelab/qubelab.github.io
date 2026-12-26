/* Terms of the Laboratory Instruments Academy for the index of terms. */
QTerms.add('instr',"Laboratory Instruments","instr_academy.html",String.raw`
1 dB compression point|instr_amplifiers.html#gain-and-compression|The output power at which an amplifier gives one decibel less gain than it does on small signals.
Allan deviation|instr_sources.html#crystal-and-ovens|A measure of how a frequency source wanders with averaging time, which shows where drift starts to beat noise.
Anti-alias filter|instr_spectrometer.html#digitiser-settings|The low-pass filter before a converter, whose job is to remove everything above half the sampling rate.
Arbitrary waveform generator|instr_pulses.html#arbitrary-waveform|A generator that plays a stored list of samples through a converter, so any shape can be made within its clock and its memory.
Blanking|instr_pulses.html#gating-and-blanking|Switching the receiver off while the transmitter is on, so that the pulse does not reach the preamplifier.
Boxcar of a sweep|instr_analysers.html#swept-analyser|The dwell the resolution filter needs at each frequency; sweeping faster than it makes lines read low and wide.
Calibration plane|instr_analysers.html#calibration-and-error|The point in the cabling to which a network analyser's measurement refers after calibration.
Class A, B and C|instr_amplifiers.html#class-and-efficiency|Amplifier classes set by the conduction angle, trading linearity for efficiency as the device conducts for less of the cycle.
Common-mode rejection ratio|instr_shielding.html#common-mode-rejection|How much better a differential input hears the difference between its two wires than what they share.
Compensation of a probe|instr_scope.html#probe-compensation|Trimming the capacitance of a divider probe so that all frequencies are divided by the same ratio.
Conduction angle|instr_amplifiers.html#class-and-efficiency|The part of each cycle for which the output device carries current, which decides both efficiency and distortion.
Crosstalk|instr_shielding.html#cable-crosstalk|Signal appearing in one cable because of the changing voltage or current in another beside it.
Dead time|instr_spectrometer.html#dead-time|The interval after a pulse during which nothing can be measured, set by the switch, the ring-down and the recovery of the receiver.
Degaussing|instr_shielding.html#magnetic-shielding|Demagnetizing a shield with a decaying alternating field, which restores the permeability a saturating field destroyed.
Direct digital synthesis|instr_sources.html#dds-spurs|Making a frequency by stepping through a phase accumulator and a sine table, which gives fine resolution and characteristic spurs.
Directivity|instr_analysers.html#calibration-and-error|The residual reflection a network analyser shows for a perfect load, which limits the return loss it can measure.
Droop|instr_pulses.html#duty-cycle-and-droop|The fall of a pulse top in a chain that cannot pass direct current, matched by an equal shift of the baseline between pulses.
Duty cycle|instr_amplifiers.html#power-and-heat|The fraction of time a transmitter is on, which decides the average power and therefore the heat.
Dynamic range of an analyser|instr_analysers.html#dynamic-range|The range between the noise floor and the products the instrument makes itself, which is widest at one mixer level.
Error vector magnitude|instr_sources.html#iq-modulation|The distance between the symbol produced and the symbol intended, as a fraction of the signal, which gathers every modulator fault into one number.
Flicker noise|instr_sources.html#oscillator-phase-noise|Noise whose power rises as one over the frequency, which in an oscillator becomes the steepest part of the phase-noise curve.
Friis formula|instr_spectrometer.html#receiver-budget|The rule by which the noise of a chain is dominated by its first stage, each later stage divided by the gain in front of it.
Gain ripple|instr_amplifiers.html#gain-ripple-and-ghosts|A periodic variation of gain with frequency, usually from a double reflection, which puts a ghost after every pulse.
Ground loop|instr_shielding.html#ground-loops|A closed conducting path with two earth connections, in which a changing magnetic field drives a current and so a voltage.
Group delay|instr_analysers.html#group-delay|The slope of phase with frequency, which is how long the envelope of a pulse takes to pass through a device.
Harmonic distortion|instr_amplifiers.html#harmonics-and-filtering|Output at whole multiples of the input frequency, made by any amplifier that is not perfectly linear.
Image frequency|instr_sources.html#mixers-and-sidebands|The frequency on the other side of the local oscillator that mixes to the same intermediate frequency, and that only a filter can remove.
Image rejection|instr_sources.html#iq-modulation|The suppression of the unwanted sideband in quadrature modulation, limited by the match of the two channels.
Intercept point|instr_amplifiers.html#intermodulation|The extrapolated power at which an amplifier's distortion products would equal its output, used to predict them at any level.
Intermodulation|instr_amplifiers.html#intermodulation|Products at sums and differences of two input tones, of which the third-order ones land beside the tones and cannot be filtered.
Isolation of a switch|instr_spectrometer.html#receiver-protection|How much a switch attenuates in its off state, which decides what the transmitter leaks into the receiver.
Isolator|instr_amplifiers.html#mismatch-and-reflections|A one-way device that lets power out and absorbs what comes back, protecting an amplifier from a bad load.
Jitter|instr_pulses.html#timing-jitter-sources|The shot-to-shot variation of when an edge arrives, part random and part deterministic.
Knee frequency|instr_pulses.html#edge-rate-and-emission|One over π times the rise time, above which a fast edge has little energy left; it says how far up the spectrum an edge reaches.
Leeson model|instr_sources.html#oscillator-phase-noise|The description of oscillator phase noise by the resonator quality factor, the power in it and the noise of its amplifier.
Limiter|instr_spectrometer.html#receiver-protection|A device that clamps its output above a threshold, used in front of a receiver to survive what the switch lets through.
Loaded quality factor|instr_analysers.html#resonator-coupling|The quality factor of a resonator with its coupling included, which sets both the bandwidth and the ring-down.
Local oscillator leakage|instr_sources.html#mixers-and-sidebands|Local oscillator power escaping to the output of a mixer, where it appears as a tone with no signal present.
Mismatch loss|instr_amplifiers.html#mismatch-and-reflections|The power that never enters a load because of a reflection, which is lost without being dissipated anywhere useful.
Mu-metal|instr_shielding.html#magnetic-shielding|A nickel-iron alloy of very high permeability, used to divert steady and slowly varying magnetic fields around a volume.
Noise figure|instr_spectrometer.html#receiver-budget|How much worse the signal-to-noise ratio is after a stage than before it, in decibels.
Noise margin|instr_pulses.html#levels-and-termination|The voltage between what a driver guarantees and what a receiver needs, which is how much interference a logic line tolerates.
Nutation frequency|instr_amplifiers.html#power-to-nutation|The rate at which spins turn in the field of a pulse, which is what converts watts in a resonator into a turning angle.
Overshoot|instr_scope.html#bandwidth-risetime|The amount by which an edge passes its final level, a property of a response that is flat to a sharp cut-off.
Phase cycling|instr_spectrometer.html#detection-and-cycling|Repeating a sequence with the phases of pulses and receiver stepped, so that offsets and images cancel between shots.
Phase noise|instr_sources.html#oscillator-phase-noise|The noise sidebands of an oscillator, quoted as the power in one hertz at a given offset, below the carrier.
Phase-locked loop|instr_sources.html#pll-loop|A loop that holds an oscillator at a multiple of a reference, inheriting the reference close in and the oscillator far out.
Pigtail|instr_shielding.html#screen-and-pigtail|The short length of screen gathered to a single wire at a connector, whose inductance undoes much of what the screen does.
Probe loading|instr_scope.html#probe-loading|The resistance and capacitance a probe adds to the circuit, which lowers the amplitude and the bandwidth of what is measured.
Quadrature detection|instr_spectrometer.html#detection-and-cycling|Detecting a signal against two references ninety degrees apart, which tells the sign of an offset from the carrier.
Resolution bandwidth|instr_analysers.html#swept-analyser|The width of the filter a swept analyser sweeps across the span, which sets both the resolution and the noise floor.
Return loss|instr_analysers.html#s-parameters|How far below the incident wave the reflected wave is, in decibels; a large number means a good match.
Ring-down|instr_analysers.html#resonator-coupling|The decay of stored energy in a resonator after the drive stops, which is dead time in a pulsed experiment.
Scattering parameters|instr_analysers.html#s-parameters|The ratios of waves leaving a device to waves arriving at it, which is what a network analyser measures.
Shape factor|instr_analysers.html#resolution-and-shape|The ratio of a filter's width at sixty decibels to its width at three, which says whether a weak tone beside a strong one can be seen.
Shielding effectiveness|instr_shielding.html#shielding-effectiveness|The attenuation a barrier gives a field, made of reflection at its surfaces and absorption within it.
Skew|instr_pulses.html#delay-and-skew|The difference in arrival time between two channels that were meant to be simultaneous.
Skin depth|instr_shielding.html#shielding-effectiveness|The depth at which a field in a conductor falls to a third of its surface value, which decides how much a sheet absorbs.
Spurious-free dynamic range|instr_analysers.html#dynamic-range|The range between a signal and the largest spurious product, which is what limits a measurement with two tones in it.
Standing wave ratio|instr_analysers.html#s-parameters|The ratio of maximum to minimum voltage along a mismatched line, an older way of quoting a reflection.
Termination|instr_scope.html#termination-reflection|Ending a cable in its own impedance so that no wave is reflected back towards the source.
Time-domain gating|instr_analysers.html#time-domain-gating|Transforming a frequency sweep into time, keeping one reflection and transforming back, so that a single fault can be examined.
Transfer impedance|instr_shielding.html#screen-and-pigtail|The voltage appearing on the inner conductor for each ampere of current on the screen, which is how a screen is really specified.
Trigger jitter|instr_scope.html#trigger-jitter|Timing noise made when amplitude noise crosses a threshold on a finite slope, so that the trace blurs horizontally.
Waveguide below cut-off|instr_shielding.html#cage-and-apertures|A hole deeper than it is wide, which attenuates strongly below its cut-off frequency and so ventilates a shielded enclosure.
`);
