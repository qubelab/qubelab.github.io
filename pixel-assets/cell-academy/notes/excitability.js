/* Theory, equations and reference keys: excitability and signalling. */
QSeq.notes(String.raw`
#membrane-time-constant
A cell is a capacitor with a leak, so a step of injected current does not change its potential at once but along an exponential whose time constant is the product of the membrane resistance and its capacitance. Because the capacitance per unit area is fixed near one microfarad per square centimetre, the time constant depends only on the specific resistance, which is why cells with leaky membranes are fast and electrically small while tight ones are slow. The same constant sets how long a synaptic input is remembered, and therefore how well two inputs can add.
= τ_m = R_mC_m || Membrane time constant
= V(t) = IR_{\text{in}}(1-exp(-\frac{t}{τ_m})) || Charging curve
= R_{\text{in}} = \frac{R_m}{A} || Input resistance from the specific resistance
@ hodgkinrushton1946 rall1977 koch1999 jackbook1975
? How quickly a cell charges, its input resistance, and how large a voltage a given current makes.
+ Resistance, capacitance and area are kept separate, so scaling is visible.
+ The summation of two inputs is shown as a consequence of the same constant.
- The cell is a single compartment, so dendritic filtering is absent.
- Active conductances that shorten the effective time constant are not included.
#cable-and-length-constant
A dendrite or an axon is a leaky cable: current injected at one point spreads along the inside and leaks out through the membrane, so the voltage falls exponentially with distance. The length constant is the square root of the ratio of membrane to axial resistance, and because the first scales with diameter and the second with its square, thick processes conduct further. A micrometre dendrite has a length constant of a few hundred micrometres, so a synapse far out on a passive dendrite is heavily attenuated before it reaches the soma.
= λ = \sqrt{\frac{R_md}{4R_i}} || Length constant
= V(x) = V_0exp(-\frac{x}{λ}) || Steady-state decay
= R_{\text{in}} = \frac{\sqrt{R_mR_i}}{π}\frac{2}{d^{3/2}} || Input resistance of a long cable
@ hodgkinrushton1946 rall1959 rall1977 koch1999
? How far a voltage spreads passively along a process, and the input resistance that results.
+ The dependence on diameter is derived rather than quoted.
+ Input resistance and attenuation are computed from the same two resistivities.
- The cable is uniform and semi-infinite, with no branches or terminations.
- Only steady-state attenuation is shown, not the stronger filtering of fast signals.
#action-potential
Hodgkin and Huxley measured the sodium and potassium conductances of the squid axon as functions of voltage and time, fitted them with gates raised to powers, and then integrated the resulting equations by hand to produce an action potential that matched the real one in amplitude, shape and speed. The mechanism is a regenerative cycle: depolarisation opens sodium channels, which depolarise further, until inactivation and the slower potassium conductance end it. It remains the most successful quantitative model in biology.
= C\frac{dV}{dt} = -\bar g_{Na}m^3h(V-E_{Na})-\bar g_Kn^4(V-E_K)-g_L(V-E_L)+I || Membrane equation
= \frac{dm}{dt} = α_m(V)(1-m)-β_m(V)m || Gating kinetics
= g_{Na} = \bar g_{Na}m^3h || Sodium conductance
@ hodgkinhuxley1952 hodgkinhuxleykatz1952 cole1949 catterall2012
? The shape, height, width and speed of an action potential from the two voltage-gated conductances.
+ The original rate functions are used, so the waveform is the published one.
+ Reports the maximum rate of rise, which clinicians use as a measure of sodium current.
- The rates are those of the squid at six degrees, scaled only by a temperature factor.
- A single compartment is simulated, so the spike does not propagate.
#threshold-and-refractory
Threshold is not a fixed voltage but the point at which the inward current from opening sodium channels exceeds the outward current leaving through the leak and the potassium conductance. Because it is a balance of currents, it depends on how fast the stimulus is applied, which is the basis of accommodation and of the strength-duration curve with its rheobase and chronaxie. Immediately after a spike no stimulus will do, because sodium channels are inactivated, and for some milliseconds afterwards a larger one is needed.
= I_{\text{th}}(t) = \frac{I_{\text{rheo}}}{1-exp(-\frac{t}{τ_m})} || Strength and duration relation
= t_{\text{chron}} = τ_mln 2 || Chronaxie
= \text{threshold} ∝ \frac{1}{h} || Dependence on available sodium channels
@ lapicque1907 hodgkinhuxley1952 noble1966 weiss1901
? The current needed to fire a cell as a function of pulse duration, and the refractory period after a spike.
+ Rheobase and chronaxie are measured from the simulated curve, not assumed.
+ The refractory period emerges from sodium inactivation rather than being imposed.
- Threshold is found by bisection, which takes the stimulus waveform as given.
- Accommodation to slow ramps is present but not separately analysed.
#ionic-currents-in-the-spike
Under voltage clamp the two currents separate cleanly: a fast inward sodium current that rises in a few tenths of a millisecond and inactivates within a couple, and a slower, sustained potassium current that is still growing when the sodium has gone. Their time constants and the powers of the gating variables were chosen by Hodgkin and Huxley to fit exactly those traces. The sigmoid onset of each conductance, which a single exponential cannot give, is the evidence for several independent gating particles.
= I_{Na} = \bar g_{Na}m^3h(V-E_{Na}) || Sodium current
= m(t) = m_∞(1-exp(-\frac{t}{τ_m}))\text{, } τ_m = \frac{1}{α_m+β_m} || Activation time course
= n(t)^4 ⇒ \text{sigmoid onset} || Why a fourth power
@ hodgkinhuxley1952 hodgkinhuxley1952b armstrong1977 bezanilla2000
? The size and time course of the sodium and potassium currents at a clamped voltage.
+ The time constants and steady-state values come from the original rate functions.
+ Shows why the potassium conductance needs a fourth power to fit its delay.
- Only the two classical conductances are present; modern axons have more.
- Series resistance and space clamp errors of a real voltage clamp are not simulated.
#propagation-speed
A spike travels because the current from the active region charges the membrane ahead of it, so the speed is set by how far that current spreads, the length constant, and how quickly it charges what it finds, the time constant. In an unmyelinated axon the result scales as the square root of the diameter, which is why a squid needs an axon half a millimetre wide for twenty metres a second. Myelin changes the scaling to proportionality, so a twenty micrometre vertebrate fibre beats it several times over at about a six-hundredth of the volume.
= θ ∝ \frac{λ}{τ_m} ∝ \sqrt{d} || Unmyelinated conduction speed
= θ ≈ 6d\text{ (m/s per µm)} || Myelinated rule of thumb
= Q_{10} ≈ 1.8 || Temperature dependence
@ hodgkinhuxley1952 hursh1939 rushton1951 waxman1980
? The conduction velocity of an axon and how it depends on diameter, myelination and temperature.
+ Both scalings are computed and compared at the same diameter.
+ The temperature coefficient is applied explicitly.
- The constant in the unmyelinated relation is empirical, matched to the squid axon.
- Saltatory conduction is represented by a scaling rule, not by a nodal model.
#repetitive-firing
Keep a cell depolarised and it fires again and again, at a rate that rises with the current until the sodium channels cannot recover in time. Most cells also adapt: a slow conductance, often a calcium-activated potassium current, builds up during the train and lengthens the intervals, so the rate measured in the first hundred milliseconds overstates the steady one. The relation between injected current and firing rate is the single most useful description of a neuron's output.
= f = \frac{1}{t_{\text{ISI}}} || Firing rate from the interval
= \frac{dw}{dt} = \frac{w_∞(V)-w}{τ_w} || Slow adaptation variable
= f_{\text{adapted}} = \frac{f_0}{1+g_wR_{\text{in}}} || Effect of the adapting conductance
@ hodgkinhuxley1952 connorstevens1971 sah1996 ermentrout1998
? The firing rate of a cell as a function of injected current, and how much it adapts during a train.
+ Adaptation is produced by an explicit slow conductance.
+ The current needed to fire at all is found by scanning.
- The adapting current is a generic slow potassium conductance, not calcium-activated.
- Bursting, which needs a slower variable still, is not reproduced.
#synaptic-transmission
Transmitter is released in packets, and del Castillo and Katz showed that the number released follows binomial statistics with a number of sites and a probability of release. That makes the variance of the response an estimate of the size of one packet and so of the number of sites, without resolving them: the quantal content comes out of the noise. Repeated stimulation depletes the readily releasable pool and the responses depress, recovering over a few hundred milliseconds, which is the commonest form of short-term plasticity.
= ⟨ I ⟩ = n p q || Mean response
= σ^2 = n p q^2(1-p) || Variance of a binomial release
= P(\text{failure}) = (1-p)^n || Probability of a failure
@ delcastillokatz1954 katz1967 zucker2002 clements2000
? The mean, variance and failure rate of synaptic responses, and the quantal parameters they imply.
+ Recovers the quantal size and the number of sites from simulated trials.
+ Depression and recovery during a train are included.
- Release probability is the same at every site and does not change with calcium.
- Postsynaptic saturation and desensitisation are not modelled.
#calcium-signalling
Calcium is a signal because its resting concentration is kept absurdly low, around a hundred nanomolar, ten thousand times below the outside. That means a small influx is a large relative change, but it also means almost all of the calcium that enters is immediately bound: in most cells only about one ion in a hundred stays free, a ratio called the binding ratio, and it is what sets both the amplitude and the time course of the transient. Close to an open channel, within a few tens of nanometres, buffers cannot keep up and the concentration reaches tens of micromolar or more, which is the microdomain that triggers release.
= Δ[Ca]_{\text{free}} ≈ \frac{Δ[Ca]_{\text{total}}}{1+κ} || Buffering ratio, for a small rise
= τ = \frac{1+κ}{k_{\text{extrusion}}} || Decay of the transient
= [Ca](r) = \frac{i}{4πFDr}exp(-\frac{r}{λ_{\text{buffer}}}) || Microdomain near a channel in a flat membrane
@ neher1998 neherAugustine1992 berridge2003 llinas1992
? The rise and fall of calcium in a cell after an influx, and the concentration close to an open channel.
+ The binding ratio is applied to both amplitude and time constant.
+ The microdomain is computed from the current, for a channel in a flat membrane and without buffer.
- Buffers are fast and can fill up, but the calcium outside is never used up.
- Release from internal stores, which amplifies most real signals, is not included.
#pacemaker-rhythm
Some cells have no resting potential. A slow inward current depolarises them steadily after each spike until the threshold is crossed again, so the interval, and therefore the heart rate, is set by the slope of that drift. The vagus slows the heart by opening a potassium conductance that flattens the slope and by reducing the inward current, and sympathetic transmitters do the reverse; the arrangement is stable because the rate depends smoothly on both.
= \frac{dV}{dt} = \frac{I_{\text{f}}-I_K}{C} || Slope of diastolic depolarisation
= f = \frac{1}{t_{\text{spike}}+t_{\text{drift}}} || Rate from the interval
= Δf ∝ ΔI_{\text{f}} || Response to modulation
@ noble1962 difrancesco1993 difrancesco2010 brown1979
? The rate at which a pacemaking cell beats on its own and how modulation changes it.
+ The rhythm arises from the conductances, not from an imposed oscillator.
+ The change in rate per unit drive is reported, as in an autonomic response.
- The model is a reduced one, not a full sinoatrial node model.
- Calcium handling, which contributes a second clock, is not represented.
`);
