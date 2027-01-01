/* Theory, equations and reference keys: ion channels. */
QSeq.notes(String.raw`
#single-channel-currents
The current through one open channel is simply its conductance times the driving force, the difference between the membrane potential and the reversal potential of the permeant ion. For a potassium channel of twenty picosiemens held eighty millivolts from its reversal potential that is under two picoamperes, about ten million ions a second, and it appears in a recording as a rectangular step. Because the step vanishes and changes sign at the reversal potential, plotting it against voltage identifies which ion is carrying the current before anything else is known about the protein.
= i = γ(V_m-E_{\text{rev}}) || Single-channel current
= \frac{dN}{dt} = \frac{i}{e} || Ions per second
= ⟨ I ⟩ = Np_oi || Mean current of a patch
@ neher1976 hamill1981 sakmann1995 colquhounsigworth1995
? The size of the current step through one open channel and whether it can be seen above the noise.
+ The step, the noise and their ratio are computed together.
+ The current and voltage relation shows the reversal potential directly.
- Gating is a simple two-state process with voltage-independent rates.
- The open channel is taken as ohmic, with no rectification of its own.
#channel-noise-analysis
Before single channels could be recorded, their size was found from the noise of a whole-cell current. If each of many channels opens independently, the variance of the current is the single-channel current times the mean, minus the mean squared over the number of channels, so a plot of variance against mean is a parabola whose initial slope is the unitary current and whose width gives the number. The method still has no rival for channels too small to resolve, and it needs only that the openings be independent.
= σ^2 = iI-\frac{I^2}{N} || Variance against mean current
= i = \frac{dσ^2}{dI} \text{ as } I→0 || Unitary current from the slope
= σ^2_{max} = \frac{iI_{max}}{4} || Variance at half activation
@ katz1972 sigworth1980 heinemann1992 alvarez2002
? The size and number of channels in a patch, taken from the noise rather than from single openings.
+ Recovers both numbers from a simulated record and reports the error.
+ Includes background noise, which biases the fit if ignored.
- Assumes the channels are identical and open independently.
- Correlated gating, as in clustered channels, would break the analysis.
#dwell-times
A channel with no memory leaves a state at a constant rate, so its dwell times are exponentially distributed and the mean of each distribution is the reciprocal of the rate out. Counting the components in the two histograms therefore counts the states: one exponential for shut times means a single shut state, two means there is another. The practical limit is that events briefer than the filter can resolve are simply missed, which lengthens every apparent dwell and is the main systematic error in single-channel work.
= p(t) = \frac{1}{τ}exp(-\frac{t}{τ}) || Exponential dwell times
= τ_{\text{open}} = \frac{1}{k_{\text{close}}} || Mean open time
= p_o = \frac{τ_{\text{open}}}{τ_{\text{open}}+τ_{\text{shut}}} || Open probability
@ colquhounhawkes1981 colquhounsigworth1995 magleby1983 qin1996
? The distribution of open and shut times, and the rate constants and number of states behind them.
+ Missed events are simulated, so the bias they cause can be seen.
+ A second shut state can be switched on and found in the histogram.
- Rates are voltage-independent and there is no inactivated state.
- Maximum-likelihood fitting with a missed-event correction is not performed.
#voltage-gating
A voltage-gated channel carries charged residues that move through the membrane field when it opens, and the work done on that charge is what couples the gate to the potential. The open probability therefore follows a Boltzmann curve whose steepness measures the charge: a fit of a whole-cell curve usually gives an apparent charge of about four, a sixth of an e-fold change per millivolt, while the full charge measured on a single potassium channel is twelve to thirteen. Moving the charge makes a tiny current of its own, the gating current, which was predicted decades before it was measured.
= p_o = \frac{1}{1+exp(-\frac{zF(V-V_{1/2})}{RT})} || Boltzmann activation
= \frac{dV}{dln p_o} = \frac{RT}{zF} || Millivolts per e-fold
= Q_{\text{gate}} = zeN || Charge moved by the sensor
@ hodgkinhuxley1952 armstrong1973 bezanilla2000 seoh1996
? How steeply a channel opens with voltage, and the gating charge that steepness implies.
+ The charge is reported in elementary charges and as a slope.
+ Gating charge is treated as a measurable quantity, not a parameter.
- A two-state model is used, so the sigmoid delay of real activation is absent.
- Charge is taken as moving through the whole field, which overestimates it a little.
#selectivity
A channel that passed every ion equally would be useless. Selectivity is measured as the shift of the reversal potential when one ion is replaced by another, interpreted with the Goldman expression as a ratio of permeabilities: a potassium channel passes sodium at about one part in a hundred, which is why its reversal potential stays near the potassium equilibrium potential even with sodium outside. The structures show how it is done, with backbone carbonyls that imitate the hydration shell of potassium and fit sodium badly.
= E_{\text{rev}} = \frac{RT}{F}ln\frac{P_{\text{K}}[\text{K}]_o+P_{Na}[\text{Na}]_o}{P_{\text{K}}[\text{K}]_i+P_{Na}[\text{Na}]_i} || Reversal potential with two ions
= \frac{P_{Na}}{P_{\text{K}}} = \frac{[\text{K}]_iexp(\frac{FE_{\text{rev}}}{RT})-[\text{K}]_o}{[\text{Na}]_o-[\text{Na}]_iexp(\frac{FE_{\text{rev}}}{RT})} || Permeability ratio from the shift
= ΔE = \frac{RT}{F}ln(1+\frac{P_{Na}[\text{Na}]_o}{P_{\text{K}}[\text{K}]_o}) || Shift caused by a trace permeability
@ hille1973 doyle1998 zhou2001 lockless2007
? The permeability ratio of a channel, from the shift in its reversal potential.
+ The ratio is extracted the way it is measured, from a reversal potential.
+ Shows how little sodium permeability is needed to shift the reversal potential.
- The Goldman expression assumes independent movement, which a single-file pore violates.
- Multi-ion effects such as anomalous mole fraction behaviour are not reproduced.
#rectification
Some channels pass current far better in one direction than the other. For the inward rectifier the asymmetry is not in the protein but in a blocker: magnesium and polyamines from inside enter the pore when the cell is depolarised and plug it, and because they must travel part way into the membrane field their affinity depends exponentially on voltage. Woodhull wrote that down for protons blocking a sodium channel, and the same two parameters, a fraction of the field and a charge, describe it still.
= K_d(V) = K_d(0)exp(-\frac{zδFV}{RT}) || Woodhull block
= \frac{I}{I_0} = \frac{1}{1+\frac{[B]}{K_d(V)}} || Fraction of current left
= δ = \text{fraction of the field crossed} || Electrical distance
@ woodhull1973 matsuda1987 lopatin1994 nichols1997
? How strongly a channel rectifies, and the depth in the field at which the blocker sits.
+ The electrical distance and the charge are both free and both reported.
+ The result is compared with the mild rectification the Goldman expression alone gives.
- The blocker is treated as binding one site with no permeation through it.
- Polyamines, which have several charges and bind sequentially, are simplified to one species.
#ligand-gating
A transmitter-gated channel binds two molecules of agonist and then opens, so its dose-response curve is steeper than a simple hyperbola and is usually fitted with a Hill coefficient near two. The synaptic current is brief not because the channel is fast but because the transmitter is cleared in under a millisecond, after which the channels close at their own rate and, if agonist lingers, desensitise. The charge carried in one synaptic event, a few tenths of a picocoulomb, is what the receiving cell integrates.
= p_o = \frac{[A]^n}{K^n+[A]^n} || Hill equation for activation
= I(t) = I_{\text{peak}}exp(-\frac{t}{τ_{\text{decay}}}) || Decay of the synaptic current
= Q = \int I dt || Charge transferred
@ katz1957 colquhoun1998 unwin2005 jonas1993
? The dose-response curve of a transmitter-gated channel and the time course and charge of its current.
+ Cooperative binding and the decay of the current are both included.
+ Desensitisation can be switched on and changes the waveform.
- Binding and gating are lumped into one Hill expression rather than separated.
- The transmitter concentration profile in the cleft is taken as a step.
#channel-block
A drug that blocks a channel can bind to the resting state, to the open state or to the inactivated state, and which it prefers decides what it does to a cell. An open-channel blocker needs the channel to open before it can act, so its effect accumulates during a train of stimuli and is greater the faster the cell is firing. That use dependence is why local anaesthetics and antiarrhythmics act on firing tissue and leave quiet tissue alone, and the modulated receptor hypothesis is the framework for it.
= \frac{I}{I_0} = \frac{1}{1+\frac{[B]}{K_d}} || Steady-state block
= K_d(V) = K_d(0)exp(-\frac{zδFV}{RT}) || Voltage dependence of an open blocker that enters from inside
= b_{n+1} = b_n+(1-b_n)f_{\text{block}}-b_nexp(-\frac{Δt}{τ_{\text{rec}}}) || Accumulation in a train
@ hille1977 hondeghem1977 strichartz1973 ragsdale1994
? How much current a blocker removes, and how that grows with the rate of stimulation.
+ Use dependence is simulated as an accumulation between pulses.
+ The recovery time constant sets the frequency at which block builds, as it does in a patient.
- State-dependent affinities are represented by one blocking fraction per opening.
- Drug binding to the inactivated state is not treated separately.
#patch-clamp-recording
The reason single channels can be seen at all is the gigaseal: once the glass and the membrane adhere, the resistance between them is tens of gigaohms and the thermal current noise through it falls to a fraction of a picoampere. What then limits the recording is the capacitance of the pipette and holder. The lossy glass adds a noise that rises in proportion to the bandwidth, and the voltage noise of the amplifier across the same capacitance rises faster still, so there is always a trade between seeing small currents and seeing fast ones. The filter setting is therefore part of the experiment, not a detail.
= \bar{i}^2 = \frac{4k_BTΔf}{R_{\text{seal}}} || Johnson noise of the seal
= \bar{i}^2 = 4πk_BT D CΔf^2 || Dielectric noise of a pipette of capacitance C and dissipation factor D (0.02 here)
= t_r = \frac{0.34}{f_c} || Rise time of the filter
@ hamill1981 sigworth1995 levis1993 benndorf1995
? The noise of a patch recording and whether a channel of a given size can be resolved in it.
+ Both noise sources are computed and compared, not quoted as one figure.
+ Shows the trade between bandwidth and resolution explicitly.
- The voltage noise of the amplifier on the input capacitance, which dominates at the widest bandwidths, is omitted.
- Series resistance errors are estimated but not corrected for.
#whole-cell-currents
Going from one channel to a cell is multiplication: the macroscopic conductance is the number of channels times their unitary conductance times the open probability, and the density needed is set by what the cell has to do. A squid axon needs tens of millisiemens per square centimetre of sodium conductance to make an action potential, which at twenty picosiemens a channel is a few tens of channels per square micrometre, a figure confirmed by counting toxin binding sites. The same arithmetic tells you when a patch is too small to contain a representative sample.
= G = Nγp_o || Macroscopic conductance
= g_{\text{density}} = \frac{Nγp_o}{A} || Conductance per unit area
= \text{CV} = \frac{1}{\sqrt{N}} || Scatter between small patches
@ hodgkinhuxley1952 ritchierogart1977 hille2001 stuhmer1987
? The whole-cell conductance that a given density of channels produces, and whether it suffices for a spike.
+ Links single-channel conductance to the density measured by toxin binding.
+ Reports the variation expected between small patches.
- Channels are taken as uniformly distributed, which they are not in a real cell.
- Series resistance and space clamp errors in a large cell are not simulated.
`);
