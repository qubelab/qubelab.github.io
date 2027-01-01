/* Theory, equations and reference keys: optically detected magnetic resonance. */
QSeq.notes(String.raw`
#odmr-cw
Spin levels of a colour centre or molecule differ in brightness because intersystem crossing depends on spin. Resonant microwaves mix them, which changes the photon rate.
= H/h = D(S_z^2 - \frac{S(S+1)}{3}) + E(S_x^2 - S_y^2) + \frac{gμ_B}{h}\vec{B}·\vec{S} + \vec{S}·\mathbf{A}·\vec{I} || Spin Hamiltonian
= ν_± ≈ D ± \sqrt{E^2 + (gμ_B B_z/h)^2} || S = 1 lines for a small axial field
@ gruber1997 doherty2013 gottscholl2020 koehl2011
? Fluorescence against microwave frequency under constant laser light, which gives field, D and E.
+ Simplest ODMR.
+ Works at room temperature, even for single spins.
- Laser and microwave power broaden the lines.
- Contrast of a few to 30 %.
#odmr-field-map
Line positions against field give g, D and E. Levels with different m_S cross where the Zeeman energy equals the zero-field splitting, and any mixing opens a gap.
= B_{LAC} = \frac{hD}{gμ_B} || Level crossing of S = 1 for axial field (102.4 mT for NV)
= ν = 2D ± \frac{gμ_B B}{h} || Outer lines of S = 3/2, D being half of the zero-field splitting
@ doherty2013 kraus2014 gottscholl2020
? Line positions against magnetic field, which give g, D, E and level crossings.
+ Identifies an unknown spin centre and its axis.
- Slow.
- Misalignment weakens contrast at high field.
#odmr-angle-map
Only the field component along the symmetry axis splits the lines in first order. A transverse part shifts both and mixes spin states, which reduces contrast.
= ν_+ - ν_- ≈ \frac{2gμ_B B}{h}cosθ || Splitting when gμ_B B ≪ hD and E = 0
= \frac{ν_+ + ν_-}{2} ≈ D + \frac{3(gμ_B B sinθ)^2}{2h^2D} || Second-order shift of the centre
@ balasubramanian2008 tetienne2012
? Line positions against field direction, which give the symmetry axis.
+ Finds crystal axes and tells orientations apart.
- Contrast disappears at large angles for spin-1 centres.
- Needs a rotating field.
#odmr-sensitivity
Photon shot noise limits how well the centre of a line can be found. The optimum lies at a microwave power that slightly broadens the line.
= η = P_F\frac{h}{gμ_B}\frac{Δν}{C\sqrt{R}} || CW sensitivity for contrast C, width Δν and photon rate R; P_F ≈ 0.77 for a Lorentzian
@ dreau2011 barry2020
? Slope of an ODMR line against microwave power, which gives the smallest detectable field.
+ Simple rule for the best operating point.
- CW detection is less sensitive than pulsed schemes.
- Laser noise often dominates.
#odmr-rabi
Optical pumping polarizes the spin, a microwave pulse rotates it, and a second light pulse reads it. Hyperfine lines have different effective nutation frequencies.
= P(t) = \sum_mw_m\frac{ν_1^2}{ν_1^2 + δ_m^2}sin^2(π\sqrt{ν_1^2 + δ_m^2}\,t) || Transition probability for detunings δ_m
@ jelezko2004 gottscholl2021
? Fluorescence against microwave pulse length.
+ Calibrates pulses and shows coherent control with optical readout.
- Hyperfine lines and drive inhomogeneity cause beating and decay.
#odmr-rabi-chevron
The nutation rate rises with detuning while its amplitude falls. Overlapping patterns separate hyperfine lines when the drive is weak.
= ν_{eff} = \sqrt{ν_1^2 + δ^2} || Generalized Rabi frequency
@ rabi1937 jelezko2004
? Fluorescence against pulse length and frequency.
+ Shows hyperfine lines and drive strength in one map.
- Slow.
- Lines merge for strong driving.
#odmr-ramsey
Two π/2 pulses measure the phase collected between them. Hyperfine lines beat, and slow noise gives a decay time T₂*.
= S(τ) = \frac{1}{2}[1 + e^{-(τ/T_2^*)^2}\sum_m w_m cos(2πδ_mτ + φ)] || Fringes with quasi-static noise
@ ramsey1950 childress2006
? Fringes that contain each hyperfine line, which give T₂* and the splitting.
+ High resolution without power broadening.
- Limited by T₂*.
- Drifts during long averaging.
#odmr-hahn-echo
Bath nuclei precess at their Larmor frequency and record which way the electron points. The echo collapses and returns when each nucleus has completed a full turn in both halves.
= E(2τ) = e^{-(2τ/T_2)^n}\prod_k[1 - 2 k_k sin^2(\frac{ω_{k,0}τ}{2})sin^2(\frac{ω_{k,1}τ}{2})] || Product over nuclei with modulation depth k_k
= τ = \frac{m}{ν_L} || Revival condition
@ childress2006 rowan1965
? Echo contrast against time, with collapses and revivals from nuclei.
+ Measures T₂ and shows the surrounding nuclear bath.
- Revivals need the field aligned with the axis.
- Pulse errors lower contrast.
#odmr-decoupling
A train of π pulses acts as a filter that passes only noise near the pulse rate. Alternating x and y pulses (XY-n) makes the train tolerant of pulse errors.
= χ(t) = \frac{1}{π}\int_0^∞ S(ω)\frac{F(ωt)}{ω^2}dω, \quad C = e^{-χ} || Coherence from noise spectrum S and filter F
= T_2(n) = T_2(1)n^s || Empirical scaling
@ delange2010 cywinski2008 gullion1990
? Coherence time against the number of pulses, with optical readout.
+ Extends coherence towards T₁, for better sensing.
- Pulse errors and heating.
- Harmonics of nuclear signals appear.
#odmr-t1
The spin is polarized, left in the dark and read. Subtracting a run with a π pulse removes fluorescence that does not depend on spin. Electric noise can flip S = 1 centres by two units.
= Δ_{SQ}(τ) ∝ e^{-3Ωτ}, \quad Δ_{DQ}(τ) ∝ e^{-(Ω + 2γ)τ} || Decays with single- (Ω) and double-quantum (γ) rates
@ jarmola2012 myers2017
? Difference signal with and without a π pulse, which gives T₁.
+ Rejects laser drift, charge effects and background.
- Doubles the measuring time.
- Spin-1 centres need two rates.
#odmr-optical-cycle
Excited states with m_S = ±1 cross to a dark singlet more often than m_S = 0. This makes them dimmer and also pumps the spin into m_S = 0.
= \frac{d\mathbf{p}}{dt} = \mathbf{K}\mathbf{p} || Rate equations for ground, excited and shelving states
= C = \frac{N_0 - N_1}{N_0} || Readout contrast in the detection window
@ manson2006 robledo2011
? Fluorescence during a laser pulse for each spin state.
+ Finds the best readout window and shows the shelving state.
- Needs time-resolved photon counting.
- Rates depend on laser power.
#odmr-pl-field
A field that is not along the axis mixes spin states and lowers brightness without microwaves. Sharp dips appear at level anti-crossings of ground and excited states.
= p_i = \sum_j|⟨i(B)|j(0)⟩|^2 \quad\text{and}\quad k_i(B) = \sum_j|⟨i(B)|j(0)⟩|^2k_j(0) || Rates in the mixed states
@ tetienne2012 epstein2005
? Fluorescence against magnetic field without microwaves.
+ Very simple.
+ Reveals level anti-crossings and alignment.
- Only qualitative away from crossings.
- Needs a centre with spin-dependent light.
#odmr-g2
One emitter cannot give two photons at the same instant, so coincidences vanish at zero delay. A metastable state causes bunching at longer times.
= g^{(2)}(τ) = 1 - (1 + a)e^{-|τ|/τ_1} + ae^{-|τ|/τ_2} || Three-level emitter
= g^{(2)}(0) < 0.5 || Criterion for a single emitter
@ kurtsiefer2000 brouri2000
? Photon coincidences against delay, which prove a single emitter.
+ Counts emitters and gives lifetimes of excited and dark states.
- Background light raises g²(0).
- Weak emitters need long averaging.
#odmr-triplet-readout
In organic triplets the sublevels decay to the ground state at different rates. A microwave pulse moves population to a faster or slower level and changes the delayed or prompt fluorescence.
= ΔS(t) ∝ (p_i - p_j)(e^{-k_jt} - e^{-k_it}) || Signal after a π pulse between levels i and j
@ schmidt1967 kohler1993 wrachtrup1993 mena2024
? Fluorescence that depends on the population of triplet sublevels.
+ Turns ordinary dyes and proteins into optically readable spins.
- Triplets are short-lived and dyes bleach.
- Often better when cold or without oxygen.
#odmr-radical-pair
Fluorescence of a protein or molecule can depend on the singlet yield of a radical pair. Microwaves at g ≈ 2 change that yield and give a line whose width reflects hyperfine coupling and lifetime.
= \frac{ΔF}{F} ∝ Φ_S(MW) - Φ_S(0) || Contrast from the change in singlet yield
@ steiner1989 burd2025 feder2025
? Fluorescence of a protein against field and radio frequency.
+ Genetically encoded, works in living cells at room temperature.
- Small change of signal with broad lines.
- Photochemistry drifts under light.
#odmr-nuclear-polarization
Near a level anti-crossing the hyperfine coupling flips an electron and a nucleus together. Optical pumping resets the electron and polarization accumulates in the nucleus.
= H_{ff} = \frac{A_⊥}{2}(S_+I_- + S_-I_+) || Flip-flop term
= p_{ff} = \frac{2A_⊥^2}{2A_⊥^2 + δ^2} || Largest flip-flop probability for S = 1, I = ½ at detuning δ from the crossing
@ jacques2009 falk2015
? Imbalance of hyperfine lines, which gives the nuclear polarization.
+ Initializes the nuclear spin with light only.
- Works near one field and with good alignment.
#odmr-four-point
Four frequencies on the slopes of the two lines give two independent sums. One depends on temperature through D and the other on magnetic field.
= δD = \frac{δν_+ + δν_-}{2}, \quad δB = \frac{h(δν_+ - δν_-)}{2gμ_B} || Separation of temperature and field
= \frac{dD}{dT} ≈ -74\text{ kHz/K} || NV centre near room temperature
@ acosta2010 kucsko2013
? Counts at four frequencies, which give temperature and field separately.
+ Fast.
+ Cancels brightness drift.
+ Needs no full spectrum.
- Small working range.
- Asymmetric lines or strain cause errors.
`);
