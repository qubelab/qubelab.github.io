/* Theory, equations and reference keys: sources and synthesis. */
QSeq.notes(String.raw`
#oscillator-phase-noise
Leeson's model is an amplifier inside a resonator: the amplifier's noise is converted to phase, and the resonator filters it with a corner at the carrier over twice the loaded quality factor. That gives three regions — flicker falling as the cube of the offset, a region falling as its square, and a flat floor set by noise figure and power. Everything a designer can do appears in that one expression.
= L(f) = \frac{F k_\text{B}T}{2P}\,(1+(f_L/f)^2)\,(1+f_c/f), \quad f_L = \frac{f_0}{2Q} || Leeson
= f_L = \frac{f_0}{2Q} || Corner of the resonator
= L_\text{floor} = \frac{F k_\text{B}T}{2P} || Far-out floor
@ leeson1966 rohde2021 pozar2011
? The single-sideband phase noise of an oscillator at a given offset.
+ Three parameters predict the whole curve.
+ Shows that quality factor enters squared, which is why resonators matter so much.
- Phenomenological: the flicker corner is measured, not derived.
- Says nothing about amplitude noise or about spurs.
#phase-noise-to-jitter
Jitter is the integral of the phase-noise density, so a jitter figure without its limits means nothing. Where the integral accumulates tells you what to fix: if half of it comes from close in, buy a better resonator or narrow the loop; if it comes from the floor, buy power or a quieter buffer. A measurement applies its own weighting, which is usually neither.
= φ_\text{rms} = \sqrt{2\int_{f_1}^{f_2} L(f)\,\text{d}f} || Integrated phase
= t_\text{jitter} = \frac{φ_\text{rms}}{2π f_0} || As a time
= L(f)\ [\text{dBc/Hz}] = 10\,\text{log}_{10}L(f) || Decibel convention
@ leeson1966 ieee1057 rohde2021
? The total phase or timing error between two frequency limits.
+ Makes the choice of limits, which is where most arguments are, explicit.
+ The running integral shows which decade to work on.
- A pure integral ignores how a given measurement weights the noise.
- Spurs have to be added separately; they are not part of the density.
#crystal-and-ovens
A frequency standard has three enemies on three time scales: noise over seconds, flicker over minutes, and ageing over months. The Allan deviation shows all three at once — falling as one over the square root of the averaging time, flattening on the flicker floor, then rising as drift takes over. Temperature is usually worse than all of them unless there is an oven.
= σ_y(τ) = \sqrt{\frac{h_0}{2τ}} || White frequency noise
= σ_y(τ) = \frac{D τ}{\sqrt{2}} || Linear drift
= Δf = f_0\,\frac{Δf}{f} || Fractional error as a frequency
@ allan1966 rohde2021 ieee1057
? The stability of a reference as a function of how long you average.
+ One plot separates noise, flicker and ageing.
+ Gives the averaging time at which a reference is at its best.
- Says nothing about phase noise close to the carrier, which is a different plot.
- Temperature behaviour is a smooth coefficient here; real crystals have turning points.
#pll-loop
A loop hands you the reference inside its bandwidth and its own oscillator outside it. The reference is multiplied up to the output frequency, so its phase noise rises by twenty decibels per decade of division ratio — the hardest fact in synthesis. The best loop bandwidth is where the two curves cross; wider and you amplify reference noise, narrower and you leave the oscillator alone where it is worse.
= L_\text{out} = L_\text{ref}+20\,\text{log}_{10}N || Multiplication inside the loop
= |H(f)|^2 = \frac{1}{1+(f/f_L)^4} || Loop as a low-pass
= t_\text{lock} ≈ \frac{4}{2π B} || Settling
@ rohde2021 leeson1966 horowitz2015
? The phase noise of a synthesized output and the best place to set the loop.
+ Shows the crossover that decides the loop bandwidth.
+ Separates noise from spurs, which need different cures.
- First-order shapes stand in for a real loop filter.
- Fractional-N quantization noise is not included.
#dds-spurs
A direct digital synthesizer counts in a phase accumulator and looks the answer up in a table. The resolution is the clock divided by two to the power of the accumulator width, which is absurdly fine, and the switching takes one clock. Everything thrown away becomes a spur: keeping only part of the phase word puts spurs about six decibels per retained bit below the carrier.
= Δf = \frac{f_s}{2^W} || Resolution
= f_\text{out} = \frac{M f_s}{2^W} || Tuning word
= \text{spur} ≈ -6.02 P\ \text{dBc} || Phase truncation
@ kester2005 rohde2021 smith1997
? The frequency, resolution and spurious content of a digitally synthesized tone.
+ Resolution and switching speed that no loop can match.
+ The spur level follows from the architecture, not from a data sheet.
- Spur positions depend on the exact tuning word in a way this does not show.
- The converter and its reconstruction filter limit the usable band.
#frequency-multiplication
Multiplying a frequency by N multiplies the phase deviation by N too, so the phase noise rises by twenty decibels for every factor of ten and nothing downstream can undo it. A quiet crystal is therefore not automatically a quiet microwave source: the figure to compare is always the phase noise at the final frequency, with the multiplier chain included.
= L_\text{out}(f) = L_\text{in}(f)+20\,\text{log}_{10}N || Multiplication
= N = \prod_k n_k || A chain of stages
= P_\text{out} = P_\text{in}-\sum_k L_k || Power along the chain
@ rohde2021 maas2003 pozar2011
? The phase noise and power at the end of a multiplier chain.
+ Makes the twenty-decibels-per-decade rule concrete.
+ Shows whether the source or the multipliers are the limit.
- Treats each stage as adding an independent noise floor.
- Harmonic filtering and matching between stages are not modelled.
#mixers-and-sidebands
A mixer multiplies, and multiplication makes sums and differences of every harmonic of both inputs. The image is the mirror of the signal about the local oscillator and arrives with equal right; only a filter before the mixer can stop it. Higher-order products land where arithmetic puts them, which is why a receiver has a birdie at one particular setting and not at others.
= f_\text{IF} = |f_\text{RF}-f_\text{LO}| || Conversion
= f_\text{image} = f_\text{LO} ± f_\text{IF} || The other side
= f_\text{spur} = |m f_\text{LO} - n f_\text{RF}| || Higher orders
@ maas2003 pozar2011 rohde2021
? Which frequencies arrive in the intermediate band, wanted or not.
+ A spur search costs nothing and is done before anything is built.
+ Shows why the choice of intermediate frequency is a design decision.
- Spur levels follow a rule of thumb, not a measurement.
- Says nothing about the mixer's own noise and compression.
#iq-modulation
Shaped pulses and phase cycling are made by adding two carriers ninety degrees apart. Amplitude imbalance, phase error and delay mismatch between the two paths each leave an unwanted sideband mirrored about the carrier: two per cent or a little over one degree is about forty decibels of suppression. Offset in the converters is a separate fault with its own signature, a tone at the carrier whether or not a pulse is playing.
= \text{IRR} = \frac{1+g^2+2g\,\text{cos}\,φ}{1+g^2-2g\,\text{cos}\,φ} || Image rejection
= Δφ = 2π f_m Δt || Phase error from a delay mismatch
= \text{leakage} = 20\,\text{log}_{10}\frac{V_\text{offset}}{V_\text{full}} || Carrier feedthrough
@ rohde2021 maas2003 schweiger2001
? The purity of a quadrature-modulated pulse: its image and its carrier leakage.
+ Separates the three faults, which have three different cures.
+ Explains an excitation at a frequency nobody asked for.
- Assumes the imbalance is constant across the modulation band.
- Nonlinearity of the modulator is not included.
#reference-distribution
Instruments that share a reference are coherent only to the extent that the cable between them holds still. A temperature coefficient of a few tens of parts per million turns a laboratory's daily swing into picoseconds of delay, and the multiplier up to the working frequency multiplies that phase error with everything else. Distribution amplifiers add their own floor and their own crosstalk between ports.
= t_d = \frac{l}{v} || Delay of the cable
= Δφ = 360°\,f\,Δt_d || Phase from a delay change
= Δt_d = t_d\,α\,ΔT || Temperature coefficient
@ rohde2021 allan1966 johnson1993
? Whether two instruments keep the same phase from one day to the next.
+ Turns a cable specification into degrees at the working frequency.
+ Shows why the problem grows with the multiplication factor.
- Assumes one temperature for the whole cable run.
- Connector and amplifier drift are lumped into the cable coefficient.
#synthesizer-settling
A synthesizer that has to move must settle before the next pulse, and a loop settles exponentially with the time constant of its bandwidth. Phase takes longer than frequency, and after a hop the phase is whatever the loop settles to unless something resets it. A direct digital synthesizer changes in a clock cycle and keeps its phase, which is why it has taken over inside pulse sequences.
= τ = \frac{1}{ζ ω_n}, \quad ω_n = 2π B || Time constant
= t = τ\,\text{ln}\frac{Δf}{δf} || Settling to a tolerance
= \text{overshoot} = e^{-πζ/\sqrt{1-ζ^2}} || Of the loop
@ rohde2021 horowitz2015 schweiger2001
? How long after a frequency change the source can be used.
+ Says whether a sequence that retunes can be run at all.
+ Compares a loop with a digital synthesizer on the same axis.
- A second-order loop is an idealization of a real charge-pump design.
- Hop size and direction matter in practice; here only the size does.
#phase-noise-and-echoes
A spin echo is a filter on the phase of the source. Slow drift is refocused by the π pulse and fast noise averages out, leaving a band near the inverse of the interval between pulses where the oscillator matters enormously. The combination the echo measures is the phase at the start, minus twice the phase at the pulse, plus the phase at the end, and its variance is the phase noise weighted by that comb.
= Δφ = φ(0)-2φ(τ/2)+φ(τ) || What a Hahn echo measures
= |W(f)|^2 = 16\,\text{sin}^4(π f τ/2) || Its filter
= \frac{S}{S_0} = e^{-Δφ^2/2} || Echo left
@ schweiger2001 leeson1966 allan1966
? The loss of echo amplitude caused by the phase noise of the source alone.
+ Weights the phase noise the way the experiment does, not the way a data sheet does.
+ Gives the echo time at which the source becomes the limit.
+ Shows what a decoupling train does to the same noise.
- Treats the pulses as instantaneous and perfect.
- Only the source is included; everything else in the chain adds its own.
`);
