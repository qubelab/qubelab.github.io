/* Theory, equations and reference keys: solid-state NMR. */
QSeq.notes(String.raw`
#csa-static
The resonance of a rigid site depends on molecular orientation. A powder shows a pattern whose edges and singularity are the principal values of the shift tensor.
= ν = ν_0[δ_{iso} + \frac{δ}{2}(3cos^2θ - 1 + η sin^2θ cos2φ)] || Orientation dependence (Haeberlen anisotropy δ, asymmetry η)
@ bloembergen1953 herzfeld1980
? Powder line shape of a static solid, which gives the three principal chemical shift values.
+ Full shift tensor, sensitive to local geometry and motion.
- Signal spread over a broad pattern.
- Several sites overlap badly.
#mas
Rotation at 54.7° averages second-rank anisotropic interactions. Slower rotation than the anisotropy leaves sidebands whose intensities still contain the tensor.
= \frac{1}{2}(3cos^2θ_m - 1) = 0, \quad θ_m = 54.74° || Magic angle
= ν_n = ν_{iso} + nν_r || Centreband and sidebands
@ andrew1958 lowe1959 herzfeld1980
? Isotropic lines and spinning sidebands under magic-angle spinning.
+ Liquid-like resolution in solids.
+ Sideband intensities keep the anisotropy information.
- Spinning heats the sample and needs special rotors.
- Sidebands crowd the spectrum when spinning is slow.
#cp
Matched spin locks allow energy-conserving flips between abundant and rare nuclei. The signal rises with the dipolar transfer time and falls with T₁ρ of the protons.
= γ_I B_{1I} = γ_S B_{1S}\text{ (static)}, \quad ν_{1I} - ν_{1S} = nν_r\text{ (MAS)} || Hartmann–Hahn conditions
= S(t) = S_0 \frac{e^{-t/T_{1ρ}} - e^{-t/T_{IS}}}{1 - T_{IS}/T_{1ρ}} || Build-up and decay
@ hartmann1962 pines1973
? Build-up of ¹³C or ¹⁵N signal by contact with locked protons.
+ Gain up to γ_H/γ_X and repetition set by the short proton T₁.
- Not quantitative: depends on distance and motion.
- The match is narrow under fast MAS.
#hetcor-solid
Proton shifts evolve under homonuclear decoupling before cross polarization to ¹³C. The scaling factor of the decoupling must be corrected in the proton dimension.
= s(t_1,t_2) = \sum_{ij} C_{ij}(τ_{CP}) e^{iκΩ_i t_1} e^{iΩ_j t_2} || κ is the scaling factor (0.577 for Lee–Goldburg)
@ vanrossum1997
? Correlation of proton shifts with carbon shifts in a solid.
+ Resolves protons through the carbon dimension.
+ Shows close contacts at short contact times.
- Needs well-tuned homonuclear decoupling, which also scales the proton shifts.
#redor
Rotor-synchronized 180° pulses prevent spinning from averaging the heteronuclear dipolar coupling. The signal loss against a reference gives the internuclear distance.
= \frac{ΔS}{S_0} = 1 - ⟨cos(4\sqrt{2} NT_r D sin β cos β sin α)⟩ || Dephasing after N rotor periods, averaged over orientation
= D = \frac{μ_0}{4π} \frac{γ_Iγ_Sħ}{2πr^3} || Dipolar coupling (Hz)
@ gullion1989
? Loss of echo signal caused by a recoupled heteronuclear dipolar coupling, which gives one distance.
+ Accurate distances (to about 0.1 Å for short ones) without fitting relaxation.
- Usually needs isotope labelling of a spin pair.
- Extra nearby spins complicate the curve.
#tedor
REDOR pulses create antiphase coherence that is transferred between ¹³C and ¹⁵N. Only pairs in contact give signal and uncoupled spins are removed.
= S ∝ ⟨sin Φ_1 sin Φ_2⟩ || Transfer for REDOR phases Φ₁, Φ₂ before and after the exchange pulses
@ hing1992 jaroniec2002
? Cross-peaks between two different nuclei whose build-up gives distances.
+ Measures many distances in one 2D data set and removes uncoupled background.
- Less efficient than REDOR.
- Homonuclear couplings modulate the peaks in labelled samples.
#rotational-resonance
When the spinning rate matches the shift difference of two like nuclei, their dipolar coupling is restored. Lines split and magnetization is exchanged.
= nν_r = |ν_1 - ν_2|, \quad n = 1, 2 || Resonance condition
@ raleigh1988
? Exchange of magnetization between two like spins when their shift difference matches the spinning rate.
+ Selective: recouples one chosen pair without extra pulses.
- One pair at a time.
- Fails when the shift difference is small or lines are broad.
#rfdr
One 180° pulse per rotor period reintroduces zero-quantum dipolar coupling between nuclei with different shifts. It is widely used for broadband ¹³C–¹³C correlation.
= 90° - (τ_r/2 - 180° - τ_r/2)_N || Mixing sequence with one pulse per rotor period
= \bar{H} = \bar{ω}_D (I_1^+I_2^- + I_1^-I_2^+)/2 || Recoupled zero-quantum Hamiltonian
@ bennett1992r
? Cross-peaks between like spins recoupled by one 180° pulse per rotor period.
+ Simple, broadband and low in power.
+ Good at fast MAS.
- Strong couplings truncate weak ones, so long distances are hard to measure.
#darr
A proton field equal to the spinning rate broadens ¹³C levels through the ¹³C–¹H coupling. Spin diffusion between carbons then becomes efficient over a broad range of shifts.
= ν_{1H} = nν_r, \quad n = 1, 2 || Rotary-resonance condition
= I_{cross} = \frac{1}{2}(1 - e^{-2k_{SD}t_m}) || Spin-diffusion build-up in a two-site model
@ takegoshi2001
? Cross-peaks from slow carbon spin diffusion assisted by protons.
+ Very robust.
+ Long mixing reaches 6–7 Å for structure restraints.
- Relayed transfer makes distances only approximate.
- Slower at fast spinning.
#dq-sq
Recoupled dipolar interactions excite double-quantum coherence only between nearby protons. Its frequency is the sum of two shifts, which shows which protons are close.
= ω_{DQ} = ω_A + ω_B || Double-quantum frequency
= I_{DQ} ∝ D^2 τ_{exc}^2 ∝ r^{-6} || Short-time excitation
@ feike1996
? Proton pairs close in space, seen as double-quantum peaks.
+ Shows hydrogen bonds and packing without labels.
+ The build-up gives order parameters.
- Proton resolution stays limited.
- Needs fast MAS and rotor-synchronous timing.
#homonuclear-decoupling
Pulse sequences or an off-resonance field rotate spins about the magic angle, which averages the homonuclear dipolar coupling. Shifts are scaled but survive.
= \frac{ν_1}{|Δν|} = \sqrt{2}, \quad κ = cos 54.74° = 0.577 || Lee–Goldburg condition and scaling factor
= I_x + I_y + I_z || Toggling-frame average direction in WHH-4 (κ = 1/√3)
@ lee1965 waugh1968
? Proton spectra of solids with the strong dipolar couplings averaged away.
+ Narrow proton lines at moderate spinning speed.
- Sensitive to pulse imperfections.
- Shifts are scaled and must be recalibrated.
#solid-echo
A second 90° pulse, 90° out of phase, refocuses dipolar coupling between pairs of like spins and first-order quadrupolar coupling. It recovers the start of a fast-decaying signal.
= 90_x - τ - 90_y - τ - echo || Pulse sequence
@ powles1963
? Refocused signal of dipolar-coupled spins, used to record undistorted broad lines.
+ Avoids the dead time with only two pulses.
- Refocuses isolated pairs fully but larger networks only partly.
#magic-echo
A strong field along ±x reverses the sign of the average dipolar Hamiltonian with half its size. Even many-spin dipolar evolution can therefore be refocused.
= \bar{H} = -\frac{1}{2} H_D || Effective Hamiltonian in the strong-field period
= t_{burst} = 2 t_{free} || Condition for the echo
@ rhim1971
? Refocusing of a whole dipolar-coupled proton network by a strong RF burst.
+ Reverses many-body evolution that a solid echo cannot.
- Needs very strong RF and precise timing.
- Long bursts lose signal.
#pisema
During t₁ the protons are locked at the magic angle and exchange with ¹⁵N at the dipolar frequency. Helices in oriented membranes give wheel-like patterns that show their tilt.
= ν_{obs} = sinθ_m · ν_{DD}(θ), \quad sin θ_m = 0.816 || Scaled dipolar frequency
= ν_{DD}(θ) = \frac{D}{2}(3cos^2θ - 1) || Dependence of the coupling on the N–H angle to the field
@ wu1994 marassi2000
? N–H dipolar coupling against ¹⁵N shift in aligned samples.
+ Peptide-plane orientations and helix tilt can be read directly from the wheel pattern.
- Needs well-aligned membranes or crystals.
- Sensitive to offset and RF errors.
#dipshift
Dipolar coupling evolves for part of the rotor period while the ¹³C shift is refocused at its end. The dephasing curve gives a motionally averaged coupling and an order parameter.
= S = \frac{\bar{D}}{D_{rigid}} || Order parameter
= \frac{I(t_1)}{I(0)} = ⟨cos Φ(t_1)⟩ || Dephasing over one rotor period
@ munowitz1981
? Dephasing over one rotor period, which gives a motionally averaged X–H coupling.
+ Site-resolved order parameters for polymers and membranes.
- Measures amplitude of motion but not its rate.
- Depends on good homonuclear decoupling.
#quadrupole-echo
The first-order quadrupolar splitting of deuterium depends on the angle of the C–D bond. Two 90° pulses in quadrature refocus it, and motion changes the powder pattern.
= Δν_Q = \frac{3}{4} \frac{e^2qQ}{h} (3cos^2θ - 1 - η sin^2θ cos2φ) || Splitting of the I = 1 doublet
@ davis1976
? ²H powder line shape, which shows the type and rate of molecular motion.
+ One clean interaction dominates.
+ Very sensitive to motion around 10⁴–10⁷ s⁻¹.
- Needs deuteration.
- Low sensitivity.
- Needs strong, short pulses.
#exchange-2d-deuterium
Molecular reorientation during the mixing time moves intensity off the diagonal. The shape of the ridges gives the jump angle directly, without a motional model.
= S(ω_1, ω_2; t_m) = \sum_{ij} p_i P_{ij}(t_m) δ(ω_1 - ω_i) δ(ω_2 - ω_j) || Joint probability of the two frequencies
@ schmidt1988
? Reorientation angles that molecules make during a mixing time.
+ Gives the geometry of slow motion without a model.
- Long 2D experiment.
- Only motion slower than about 1 ms.
- Needs ²H labelling.
#quadrupolar-ct
The central transition of a half-integer spin is broadened only in second order. The width falls as the field increases, and spinning at the magic angle narrows but does not remove it.
= ν_{iso}^{(2)} = -\frac{3}{40} \frac{C_Q^2 (1 + η^2/3)}{ν_0} \frac{I(I+1) - 3/4}{I^2(2I-1)^2} || Quadrupole-induced shift of the central transition
@ samoson1982
? Shape of the central transition of half-integer nuclei, which gives C_Q, η and the isotropic shift.
+ Easily observed for many elements such as ²⁷Al, ²³Na and ¹⁷O.
- MAS removes the second-order broadening only partly.
- Several sites overlap.
#mqmas
Triple-quantum and central transitions have proportional second-order broadening. Correlating them under spinning refocuses it, which gives isotropic high-resolution spectra.
= t_2 = |R| t_1, \quad R(I = \frac{3}{2}) = -\frac{7}{9}, \quad R(I = \frac{5}{2}) = \frac{19}{12} || Echo condition for ±3Q → central-transition correlation
@ frydman1995
? An isotropic spectrum of quadrupolar nuclei, free of second-order broadening.
+ High resolution with an ordinary MAS probe.
- Excitation is inefficient and depends on C_Q, so intensities are not quantitative.
#stmas
Satellite transitions replace the triple-quantum coherence. The signal is stronger than in MQMAS, but the magic angle must be set within a few millidegrees.
= t_2 = |R_{ST}| t_1, \quad R_{ST}(\frac{3}{2}) = -\frac{8}{9}, \quad R_{ST}(\frac{5}{2}) = \frac{7}{24} || Refocusing ratio for inner satellites
@ gan2000
? An isotropic spectrum of quadrupolar nuclei from satellite transitions.
+ Several times more sensitive than MQMAS.
- Demands a magic angle set within a few thousandths of a degree and a very stable rotor.
#qcpmg
Repeated refocusing collects many echoes. Fourier transformation breaks the broad pattern into spikelets, which concentrates the signal.
= Δν_{spikelet} = \frac{1}{τ_{echo}} || Spacing for echo separation τ_{echo}
@ larsen1997
? A broad quadrupolar pattern broken into sharp spikelets by an echo train.
+ Up to tenfold gain in sensitivity for wide patterns.
- Fine detail between spikelets is lost.
- Needs long T₂.
#quad-nutation
The nutation rate of the central transition depends on the ratio of quadrupolar to radiofrequency strength. Two-dimensional nutation spectra separate sites with different C_Q.
= ν_{nut} = ν_1 (ν_Q << ν_1), \quad (I + \frac{1}{2})ν_1 (ν_Q >> ν_1) || Limiting nutation frequencies
@ samoson1983
? Nutation rate of the central transition, which reveals the size of the quadrupole coupling.
+ Tells strongly and weakly coupled sites apart even when their lines overlap.
- Only clear when C_Q and RF field are comparable.
- Sensitive to RF inhomogeneity.
#codex
Slow reorientation during the mixing time changes the recoupled shift anisotropy and prevents full refocusing. The loss of the stimulated echo gives the correlation time and number of sites.
= \frac{ΔS}{S_0} = (1 - \frac{1}{M})(1 - e^{-(t_m/τ_c)^β}) || Exchange intensity for M equivalent sites at long recoupling time
@ dewaard1999
? Loss of a stimulated echo caused by slow reorientation, which gives rate and number of sites.
+ Detects small-angle jumps from ms to s with MAS resolution.
- Needs a reference experiment for T₁.
- Spin diffusion can look like motion.
#wise
Proton wideline evolution is detected through the ¹³C spectrum. Broad proton lines mark rigid groups and narrow lines mark mobile groups.
= S(ω_1, ω_2) = \sum_j L_{H,j}(ω_1) δ(ω_2 - Ω_{C,j}) || Proton line shape for each carbon
@ schmidtrohr1992
? Proton line width of each resolved carbon, which reports local mobility.
+ Quick map of rigid and mobile parts of polymers.
- Qualitative.
- Proton spin diffusion during contact smears the contrast.
`);
