/* Theory, equations and reference keys: electron–electron distance measurements. */
QSeq.notes(String.raw`
#deer-4p
The pump pulse flips the partner spin and changes the sign of its dipolar shift. The refocused echo of the observer is modulated with the dipolar frequency, from zero time and without dead time.
= V(t) = V_0[1 - λ(1 - \int K(t,r)P(r)dr)]B(t) || Signal with modulation depth λ and background B
= K(t,r) = \int_0^1 cos[2πν_{dd}(1 - 3x^2)t]dx, \quad ν_{dd} = \frac{52.04\ MHz}{(r/nm)^3} || Powder kernel
@ pannier2000 martin1998 milov1981
#deer-3p
Pumping within a two-pulse echo was the original double-resonance experiment. Signals close to zero time are lost when pump and observer pulses overlap.
= V(t) = V_0[1 - λ(1 - cos2πν(θ,r)t)] || Modulation for one orientation
@ milov1981
#deer-5p
A second pump pulse and symmetric delays reduce the dephasing by the nuclear bath, so longer traces are possible. Incomplete inversion leaves a four-pulse artefact that must be fitted.
= V(t) = Λ_0 + Λ_1\,K(t) + Λ_2\,K(τ/2 - t) + … || Sum over dipolar pathways
@ borbat2013 fabregas2022
#deer-cp
N refocusing pulses decouple slow nuclear noise, while N pump pulses let dipolar evolution add up. The accessible distance grows with evolution time.
= T_{evol} = Nτ, \quad r_{max} ∝ T_{evol}^{1/3} || Scaling of distance with evolution time
@ spindler2015
#ridme
The partner spin is inverted by its own relaxation during a mixing block. No pump bandwidth is needed, which suits metal ions with broad spectra.
= λ = \frac{1}{2}(1 - e^{-T_{mix}/T_1}) || Modulation depth for a spin-½ partner
= ν = Δm_S·ν_{dd}(1 - 3cos^2θ) || Overtones for high-spin partners
@ kulik2001 milikisyants2009
#dqc
Six pulses convert dipolar evolution into double-quantum coherence, which exists only for coupled pairs. Uncoupled spins are removed by the filter.
= S(t_ξ) ∝ ⟨cos[ω_{dd}t_m] - cos[ω_{dd}t_ξ]⟩ || Signal with t_ξ = t_m − 2t_p and fixed t_m
@ borbat1999 saxena1996
#sifter
A solid echo between two Hahn-echo parts refocuses dipolar evolution when both intervals are equal. All pairs excited by the single frequency contribute.
= V(τ_1, τ_2) ∝ ⟨cos[ω_{dd}(τ_1 - τ_2)]⟩ || Ideal signal
@ jeschke2000 schops2015
#laserimd
Light creates a triplet partner with S = 1 from a diamagnetic state. Dipolar evolution then starts at the flash, and two thirds of the triplets shift the observer.
= V(t) = 1 - φ + φ[p_0 + (1 - p_0)K(t)] || Signal for triplet yield φ; ν_{dd} appears without the factor ½ of a flip
@ hintze2016
#orientation-selective-deer
In rigid molecules both pulses select orientations of the g tensor. Data at several frequency offsets then give relative orientations as well as distance.
= V(t) = \int W(θ)cos[2πν_{dd}(1 - 3cos^2θ)t]sinθ dθ || Kernel weighted by the selected orientations W
@ larsen1993 polyhach2007
#multispin-deer
With several partners the signal is a product of pair factors. Sum and difference frequencies appear as false distances and are reduced with lower pump efficiency.
= V(t) = \prod_{j≠i}[1 - λ(1 - cosω_{ij}t)] || Signal of observer i
@ jeschke2009 vonhagens2013
#deer-background
Randomly distributed neighbours give an exponential decay in three dimensions. The rate yields the local concentration and the exponent reflects confinement, as in membranes.
= B(t) = exp(-\frac{8π^2}{9\sqrt{3}}\frac{μ_0g^2μ_B^2}{4πħ}Cλ|t|) || Homogeneous three-dimensional background
= B(t) = exp[-(k|t|)^{d/3}] || Fractal dimension d
@ milov1984 kutsovsky1990
#deer-tikhonov
Many distance distributions fit the same noisy trace. Regularization selects a smooth and non-negative solution, and the parameter α sets how smooth.
= P_α = argmin_{P≥0} ∥KP - V∥^2 + α^2∥LP∥^2 || Tikhonov functional with second-derivative operator L
@ jeschke2006 chiang2005 fabregas2020
#spin-counting
Each additional partner in the molecule reduces the unmodulated part by the same factor. The total depth thus counts spins when pulse efficiency is calibrated.
= Δ = 1 - (1 - fλ)^{n-1} || Depth for n spins with labelling efficiency f
@ milov1984 bode2007
#relaxation-distance
A fast-relaxing metal ion produces fluctuating dipolar fields at a nearby radical. The increase in its relaxation rate gives the distance when the metal T₁ is known.
= \frac{1}{T_1} - \frac{1}{T_{1,0}} ∝ \frac{S(S+1)}{r^6}[\frac{b^2τ}{1 + (ω_f - ω_s)^2τ^2} + …] || Bloembergen–Solomon form with τ set by metal relaxation
@ bloembergen1959 solomon1955 hirsh1992
`);
