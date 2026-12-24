/* Learning path; the format is described in core.js. Answers are checked by self-test.js against the experiments. */
QPath.add('sensing',`
T Quantum Sensing with Spins
L Intermediate
I Defects in diamond, silicon carbide and boron nitride light up differently for each spin state. Learn to read them, control them and turn them into field sensors.
B Steps 2 to 5 of the magnetic resonance path, or an idea of what a pulse and an echo are.
G Read a magnetic field from an ODMR spectrum.
G Choose the right sequence for constant and for oscillating fields.
G Name what limits the sensitivity.
@ odmr#odmr-cw | Reading a spin with light
W Some defects glow less in one spin state than in another. Microwaves that change the spin then change the brightness.
D Look at the NV spectrum at 0 and at 5 mT. Then compare it with the boron vacancy in hBN.
Q Why does the fluorescence of the NV centre fall when the microwaves are on resonance?
+ They move population from the bright to the darker spin states.
- They heat the diamond.
- They absorb the green laser light.
- They remove the nitrogen atom.
X The m = ±1 states decay more often through a dark path, so they glow less.
N The microwaves are made stronger, with a Rabi frequency of 1 MHz. How wide is the line? || w1:Rabi frequency ν₁ (MHz) := 1 || Power-broadened linewidth (MHz) || 2.556 || 2
X It is {a} MHz instead of 0.5 MHz. Strong driving broadens the line.
K Optically detected magnetic resonance (ODMR) turns a spin transition into a change of brightness.
@ odmr#odmr-field-map | Lines that follow the field
W The two lines of the NV centre move apart in a field. Their distance is the measured value of the sensor.
D Compare a field along the axis (0°) with a tilted one. Then look at a spin ½, which has only one line.
Q At small fields along the NV axis, how does the distance of the two lines grow?
+ In proportion to the field, by about 56 MHz for each mT
- With the square of the field
- Not at all; both lines move together
- By about 2.87 GHz for each mT
X Each line moves by about 28 MHz per mT, in opposite directions.
Q The temperature drifts, and D changes a little. How can the field still be read correctly?
+ Use the difference of the two lines; D moves both in the same way.
- Use only the upper line.
- Use only the brightness.
- It cannot be read any more.
X The sum of the lines gives D and thus the temperature. The difference gives the field.
K The difference of the lines measures the field, and their mean measures D.
@ odmr#odmr-rabi | Learning to drive
W Pulsed experiments need exact pulses. A Rabi oscillation gives their length.
D Lower the Rabi frequency below the hyperfine splitting and watch the oscillation become irregular.
Q Why should the Rabi frequency be larger than the hyperfine splitting?
+ Then one pulse drives all hyperfine lines nearly equally.
- Then the nuclei stop turning.
- Then no laser is needed.
- Then the lines become narrower.
X A weak drive hits one line and misses the others.
N The Rabi frequency is 10 MHz. How long is a π pulse? || w1:Rabi frequency ν₁ (MHz) := 10 || Nominal π pulse (µs) || 0.05 || 2
X It takes {a} µs, or 50 ns.
K The π pulse takes half a Rabi period. Strong pulses act on all lines.
@ odmr#odmr-ramsey | Sensing constant fields
W Two π/2 pulses with a pause in between turn a frequency into a phase. This is the standard way to measure a constant field.
D Count the frequencies in the Fourier transform. Then choose the platform with ¹⁵N instead of ¹⁴N.
Q What limits the longest useful pause in a Ramsey experiment?
+ T₂*, the spread of fields that stays constant during a run
- The length of the π pulse
- The power of the laser
- The echo time T₂
X There is no refocusing pulse, so every constant difference in field counts.
N T₂* is 3 µs. How wide are the lines in the Fourier transform? || T2s:T₂* (µs) := 3 || Line FWHM from T₂* (MHz) || 0.17667 || 2
X They are {a} MHz wide. A longer T₂* gives a sharper frequency.
K Ramsey measures constant fields, and T₂* sets its sensitivity.
@ odmr#odmr-hahn-echo | Silence from an echo
W An echo removes constant fields and slow noise. The spin then remembers much longer, but it also becomes blind to constant signals.
D Follow the collapses and revivals caused by carbon-13. Then change the magnetic field.
Q Why does the echo come back at certain times?
+ After full turns of the nuclei, their field has the same total effect in both halves and cancels.
- The laser refreshes the spin.
- The carbon atoms leave the diamond.
- The microwaves reflect from the surface.
X The revivals follow the Larmor period of the nuclei, so they come faster at a higher field.
N The field is raised to 10 mT. When is the first revival expected? || B:Field (mT) := 10 || Expected first revival 2τ = 2/ν_L (µs) || 18.68 || 2
X It is expected at {a} µs, half of the time at 5 mT.
K An echo extends the memory from T₂* to T₂ and filters out constant fields.
@ odmr#odmr-decoupling | More pulses, longer memory
W If one echo helps, many echoes help more. The noise must then change faster and faster to do any harm.
D Raise the number of π pulses from 1 to 1000. Then lower the fidelity of the pulses.
Q Why can the coherence time not be extended for ever by more pulses?
+ T₁ and the errors of the pulses set limits.
- The pulses use up the nuclei.
- The detector becomes blind.
- More pulses always shorten T₂.
X Each pulse brings a small error, and energy relaxation is not refocused.
N The sequence has 64 π pulses. What is T₂ then? || n:Number of π pulses := 64 || T₂ with n pulses (µs) || 3246.3 || 2
X It is {a} µs, compared with 300 µs for a single echo.
K Decoupling filters noise. The spacing of the pulses chooses the frequency that remains visible.
@ odmr#odmr-t1 | Listening to fast noise
W Even without microwaves the spin relaxes. Magnetic noise at its own frequency speeds this up, so T₁ itself is a sensor.
D Compare the raw signals with their difference. Then lower the fidelity of the π pulse.
Q Why are runs with and without a π pulse subtracted?
+ The background and slow drifts cancel; only the spin signal remains.
- The π pulse makes T₁ longer.
- The laser needs a pause.
- Only the difference is quantized.
X Everything that does not depend on the spin is equal in both runs.
N T₁ is 2000 µs. What is the single-quantum rate Ω? || T1:T₁ (µs) := 2000 || Single-quantum rate Ω (ms⁻¹) || 0.16667 || 2
X It is {a} per ms, or 1/(3T₁) for this spin 1.
K T₁ relaxometry detects noise at the resonance frequency, such as from paramagnetic ions.
@ odmr#odmr-sensitivity | What is the smallest field?
W A sensor is judged by one number: the smallest field it sees in one second. Contrast, linewidth and the number of photons decide.
D Move the microwave strength through the optimum. Then raise the photon rate.
Q The detected photon rate is made 100 times larger. What happens to the smallest field that can be seen in the same time?
+ It becomes 10 times smaller.
- It becomes 100 times smaller.
- It stays the same.
- It becomes 10 times larger.
X With shot noise, the sensitivity improves with the square root of the number of photons.
N 15 million photons per second are detected. What is the best sensitivity? || R:Detected photon rate (counts/s) := 15000000 || Best sensitivity (nT/√Hz) || 40.307 || 2
X It is {a} nT/√Hz, ten times better than with 150 000 photons per second.
K Sensitivity: linewidth divided by contrast and by the square root of the photon rate.
@ qis_sensing#ac-magnetometry | Fields that oscillate
W An echo cancels constant fields. If the field reverses together with the pulse, the phases add up instead.
D Match the echo time to the signal, then detune it. Then change the phase of the signal.
Q A signal oscillates at 50 kHz. Which total echo time collects the most phase?
+ One period, 20 µs
- Half a period, 10 µs
- Two periods, 40 µs
- As short as possible
X The π pulse in the middle must meet the sign change of the field.
N The signal has a frequency of 0.1 MHz. What is the matched time? || f:Signal frequency (MHz) := 0.1 || Matched time 2τ = 1/f (µs) || 10 || 2
X It is {a} µs, one full period.
K For oscillating fields, fit the pulses to the rhythm. The limit is then T₂ instead of T₂*.
@ qis_sensing#nv-deer | Seeing other spins
W A sensor spin near the surface can detect single electron spins outside the diamond. A second microwave makes them visible.
D Move the sensor deeper and watch the effect shrink. Then change the density of the surface spins.
Q Why is a second microwave frequency used on the target spins?
+ It turns them together with the sensor pulse, so their field is no longer cancelled by the echo.
- It cools them.
- It makes them glow.
- It moves them closer to the sensor.
X The echo cancels constant fields. If the targets flip in the middle, their contribution adds up.
N The sensor sits 5 nm below the surface. How strong is the fluctuating field of the surface spins? || d:NV depth (nm) := 5 || B_rms from surface spins (µT) || 4.0325 || 2
X It is {a} µT. For a layer of spins it falls with the square of the depth.
K Sensing at the nanoscale needs a sensor within a few nanometres of its target.
@ qis_sensing#heisenberg-limit | Entangled sensors
W Independent spins improve a measurement with the square root of their number. Entangled spins promise more, if they survive.
D Compare the two curves for short and long times. Then raise the number of spins.
Q Why does entanglement often bring less than expected in practice?
+ The entangled state loses its phase faster, by a factor of the number of spins for independent noise.
- Entangled spins have no phase.
- Entanglement works only for two spins.
- The spins repel each other.
X N entangled spins gather phase N times faster, but they also dephase N times faster under independent noise.
N 100 spins are used with an extremely long T₂ of 1 000 000 µs. What is the gain from entanglement? || N:Number of spins := 100; T2:T₂ per spin (µs) := 1000000 || Gain || 9.9951 || 2
X It is {a}, which is √100. This is the full Heisenberg gain, without noise.
K Entanglement gains up to √N, but only when the measuring time is short compared with the dephasing.
= FINAL
Q You want to measure a constant magnetic field with an NV centre. Which sequence do you choose?
+ Ramsey
- Hahn echo
- CPMG with 64 pulses
- T₁ relaxometry
X All echo sequences cancel constant fields.
Q A nuclear spin near the sensor turns at 1 MHz. How can it be detected?
+ With a train of π pulses spaced by half of its period
- With a longer laser pulse
- With a single Ramsey sequence of 1 s
- By raising the temperature
X The pulses then follow the rhythm of the nucleus, and its small field adds up over many periods.
Q T₂* is short but T₂ is long. What does this say about the noise?
+ It is mostly slow or constant during one run.
- It is mostly faster than the pulses.
- It comes from the photodetector.
- There is no noise.
X An echo refocuses only what stays the same in both halves.
Q Which change does not improve the sensitivity of an ODMR magnetometer?
+ Broadening the line at the same contrast
- Collecting more photons
- A longer coherence time in a pulsed measurement
- A higher contrast at the same linewidth
X The steepest slope of the line matters: contrast divided by linewidth.
Q Two field-sensitive lines both shift upwards by the same amount. What has probably changed?
+ The temperature or the strain, through D
- The field along the axis
- The number of photons
- The Rabi frequency
X A field along the axis moves the two lines in opposite directions. A field across the axis can also raise both, so the direction must be known.
`);
