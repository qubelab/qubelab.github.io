/* Theory, equations and reference keys: electron–electron distance measurements. */
QSeq.notes(String.raw`
#deer-4p
The pump pulse flips the partner spin and changes the sign of its dipolar shift. The refocused echo of the observer is modulated with the dipolar frequency, from zero time and without dead time.
= V(t) = V_0[1 - λ(1 - \int K(t,r)P(r)dr)]B(t) || Signal with modulation depth λ and background B
= K(t,r) = \int_0^1 cos[2πν_{dd}(1 - 3x^2)t]dx, \quad ν_{dd} = \frac{52.04\ MHz}{(r/nm)^3} || Powder kernel
@ pannier2000 martin1998 milov1981
? Echo oscillation caused by the dipolar coupling of two electrons, which gives distances of about 1.5–8 nm.
+ Free of dead time.
+ The standard method for distance distributions in biomolecules.
- Needs two labels and usually a frozen sample.
- Distances are limited by Tm.
- Background must be removed.
#deer-3p
Pumping within a two-pulse echo was the original double-resonance experiment. Signals close to zero time are lost when pump and observer pulses overlap.
= V(t) = V_0[1 - λ(1 - cos2πν(θ,r)t)] || Modulation for one orientation
@ milov1981
? Dipolar oscillation from the original three-pulse experiment.
+ Shorter sequence, so more signal and longer traces for a short Tm.
- Dead time at the start hides short distances and the modulation depth.
#deer-5p
A second pump pulse and symmetric delays reduce the dephasing by the nuclear bath, so longer traces are possible. Incomplete inversion leaves a four-pulse artefact that must be fitted.
= V(t) = Λ_0 + Λ_1\,K(t) + Λ_2\,K(τ/2 - t) + … || Sum over dipolar pathways
@ borbat2013 fabregas2022
? Dipolar oscillation with a second pump pulse that keeps coherence longer.
+ Reaches longer distances than four-pulse DEER in protonated samples.
- Incomplete pump pulses leave artefacts that need correction or shaped pulses.
#deer-cp
N refocusing pulses decouple slow nuclear noise, while N pump pulses let dipolar evolution add up. The accessible distance grows with evolution time.
= T_{evol} = Nτ, \quad r_{max} ∝ T_{evol}^{1/3} || Scaling of distance with evolution time
@ spindler2015
? Dipolar oscillation with several refocusing and pump pulses.
+ Pushes the limit beyond 8–10 nm in deuterated samples.
- Many pathways from imperfect pulses.
- Needs broadband shaped pulses.
#ridme
The partner spin is inverted by its own relaxation during a mixing block. No pump bandwidth is needed, which suits metal ions with broad spectra.
= λ = \frac{1}{2}(1 - e^{-T_{mix}/T_1}) || Modulation depth for a spin-½ partner
= ν = Δm_S·ν_{dd}(1 - 3cos^2θ) || Overtones for high-spin partners
@ kulik2001 milikisyants2009
? Dipolar oscillation when the partner flips by its own relaxation.
+ Works with one frequency and for very broad partner spectra such as Cu(II) or Gd(III).
- Steep background.
- Overtones for high-spin metals.
- Mixing time must suit T₁.
#dqc
Six pulses convert dipolar evolution into double-quantum coherence, which exists only for coupled pairs. Uncoupled spins are removed by the filter.
= S(t_ξ) ∝ ⟨cos[ω_{dd}t_m] - cos[ω_{dd}t_ξ]⟩ || Signal with t_ξ = t_m − 2t_p and fixed t_m
@ borbat1999 saxena1996
? Dipolar evolution passed through a double-quantum filter.
+ Removes single labels.
+ Good for short distances and small samples.
- Pulses must cover the whole spectrum, so narrow-line labels or high power are needed.
#sifter
A solid echo between two Hahn-echo parts refocuses dipolar evolution when both intervals are equal. All pairs excited by the single frequency contribute.
= V(τ_1, τ_2) ∝ ⟨cos[ω_{dd}(τ_1 - τ_2)]⟩ || Ideal signal
@ jeschke2000 schops2015
? Dipolar evolution in a solid-echo sequence that also refocuses offsets.
+ No unmodulated background from single labels.
+ Single frequency.
- Demands very broadband pulses.
- Imperfect excitation gives artefacts.
#laserimd
Light creates a triplet partner with S = 1 from a diamagnetic state. Dipolar evolution then starts at the flash, and two thirds of the triplets shift the observer.
= V(t) = 1 - φ + φ[p_0 + (1 - p_0)K(t)] || Signal for triplet yield φ; ν_{dd} appears without the factor ½ of a flip
@ hintze2016
? Dipolar oscillation switched on by a laser pulse that forms a triplet.
+ Light replaces the pump pulse, so its bandwidth is unlimited.
+ Works with natural chromophores.
- Needs a high triplet yield.
- Repetition is limited by the laser and triplet lifetime.
#orientation-selective-deer
In rigid molecules both pulses select orientations of the g tensor. Data at several frequency offsets then give relative orientations as well as distance.
= V(t) = \int W(θ)cos[2πν_{dd}(1 - 3cos^2θ)t]sinθ dθ || Kernel weighted by the selected orientations W
@ larsen1993 polyhach2007
? DEER traces at several frequency offsets, which reveal the relative orientation of two spins.
+ Adds angles to the distance for rigid labels and cofactors.
- Many traces are needed.
- The analysis is complex.
- Errors arise if orientation effects are ignored.
#multispin-deer
With several partners the signal is a product of pair factors. Sum and difference frequencies appear as false distances and are reduced with lower pump efficiency.
= V(t) = \prod_{j≠i}[1 - λ(1 - cosω_{ij}t)] || Signal of observer i
@ jeschke2009 vonhagens2013
? DEER of molecules with three or more labels.
+ Detects oligomers and shows several distances at once.
- Ghost distances appear.
- The pump pulse must be weakened, which costs signal.
#deer-background
Randomly distributed neighbours give an exponential decay in three dimensions. The rate yields the local concentration and the exponent reflects confinement, as in membranes.
= B(t) = exp(-\frac{8π^2}{9\sqrt{3}}\frac{μ_0g^2μ_B^2}{4πħ}Cλ|t|) || Homogeneous three-dimensional background
= B(t) = exp[-(k|t|)^{d/3}] || Fractal dimension d
@ milov1984 kutsovsky1990
? Decay from unlinked neighbours, which gives local concentration and dimensionality.
+ Reports aggregation and membrane confinement.
- Hard to separate from long distances if the trace is short.
#deer-tikhonov
Many distance distributions fit the same noisy trace. Regularization selects a smooth and non-negative solution, and the parameter α sets how smooth.
= P_α = argmin_{P≥0} ∥K P - V∥^2 + α^2∥LP∥^2 || Tikhonov functional with second-derivative operator L
@ jeschke2006 chiang2005 fabregas2020
? A distance distribution obtained from a DEER trace by regularization.
+ Needs no model of the shape.
+ Smooth and well studied.
- The problem is ill-posed: the result depends on the regularization, noise and background.
#spin-counting
Each additional partner in the molecule reduces the unmodulated part by the same factor. The total depth thus counts spins when pulse efficiency is calibrated.
= Δ = 1 - (1 - fλ)^{n-1} || Depth for n spins with labelling efficiency f
@ milov1984 bode2007
? Modulation depth, which gives the number of coupled spins per molecule.
+ Determines the oligomer state without distances.
- Needs a calibrated pump efficiency and labelling degree.
#relaxation-distance
A fast-relaxing metal ion produces fluctuating dipolar fields at a nearby radical. The increase in its relaxation rate gives the distance when the metal T₁ is known.
= \frac{1}{T_1} - \frac{1}{T_{1,0}} ∝ \frac{S(S+1)}{r^6}[\frac{b^2τ}{1 + (ω_f - ω_s)^2τ^2} + …] || Bloembergen–Solomon form with τ set by metal relaxation
@ bloembergen1959 solomon1955 hirsh1992
? Faster T₁ of a radical near a metal, which gives their distance.
+ Reaches metals too broad for DEER.
+ Also works at higher temperature.
- Needs a metal-free reference.
- Depends on the metal T₁, which must be known.
`);
