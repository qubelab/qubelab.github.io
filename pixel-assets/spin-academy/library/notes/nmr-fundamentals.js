/* Theory, equations and reference keys: NMR fundamentals. Format: #id, text, "= TeX || meaning", "@ reference keys". */
QSeq.notes(String.raw`
#one-pulse
A resonant pulse turns equilibrium magnetization into the transverse plane, where it precesses at its offset and decays with T₂*. Fourier transformation of the free induction decay gives a Lorentzian line whose width is set by T₂*.
= s(t) = M_0 sin β e^{i 2πΔν t} e^{-t/T_2^*} || Free induction decay after a pulse of flip angle β
= S(ν) = \frac{M_0 sin β T_2^*}{1 + [2π(ν - Δν) T_2^*]^2}, \quad Δν_{1/2} = \frac{1}{π T_2^*} || Absorption line and its full width at half height
@ bloch1946 ernst1966
? The free induction decay after one pulse. Its Fourier transform gives chemical shifts, J splittings, line widths and relative numbers of nuclei.
+ Fastest and simplest NMR experiment.
+ Quantitative when the pulse is calibrated and the recovery delay is long.
- Crowded spectra overlap.
- Quantitative work needs a wait of about 5 T₁.
- Signals that decay within the receiver dead time are lost.
#nutation
During a pulse the magnetization rotates about the effective field, the vector sum of the radiofrequency field and the resonance offset. On resonance the signal varies as the sine of the pulse length; B₁ inhomogeneity damps the oscillation.
= β = 2πν_1 t_p, \quad ν_1 = \frac{γB_1}{2π} || Flip angle and nutation frequency
= ν_{eff} = \sqrt{ν_1^2 + Δν^2}, \quad tan θ = \frac{ν_1}{Δν} || Effective field and its tilt from the z axis
@ torrey1949 bloch1946
? Signal amplitude against pulse length, which gives the RF field strength and the 90° pulse time.
+ Direct calibration on the real sample.
+ Also shows RF inhomogeneity.
- Needs a full recovery delay or a very small angle.
- Misleading off resonance and when radiation damping is present.
#ernst
With rapid repetition the magnetization reaches a steady state between excitation and T₁ recovery. A flip angle below 90° then gives the largest signal per unit time.
= M_{ss} = M_0 \frac{(1 - E_1) sin β}{1 - E_1 cos β}, \quad E_1 = e^{-T_R/T_1} || Steady-state signal without transverse coherence before each pulse
= cos β_E = e^{-T_R/T_1} || Ernst angle
@ ernst1966
? Steady-state signal against flip angle at a fixed repetition time, which gives the angle with the best signal per unit time.
+ Large gain in sensitivity per hour for slowly relaxing nuclei such as ¹³C.
- Intensities depend on each T₁, so they are not quantitative.
- Leftover transverse magnetization must be spoiled.
#hahn-echo
A 180° pulse reverses the phase gained from static offsets, so they refocus at time 2τ. Random processes such as T₂ relaxation and diffusion in a field gradient are not refocused.
= E(2τ) = M_0 exp(-\frac{2τ}{T_2} - \frac{2}{3} γ^2 G^2 D τ^3) || Echo amplitude in a constant gradient G
@ hahn1950 carr1954
? Echo amplitude against echo time, which gives the decay of the refocused transverse magnetization (T₂).
+ Removes field inhomogeneity and chemical shift offsets.
+ Recovers signals hidden in the dead time.
- Diffusion in field gradients, exchange and homonuclear J coupling also change the decay.
- One echo time per scan is slow.
#stimulated-echo
Three 90° pulses store half of the encoded magnetization along z between the second and third pulse. It decays there with T₁, usually slower than T₂, and forms an echo at time τ after the third pulse.
= E = \frac{M_0}{2} e^{-2τ/T_2} e^{-T/T_1} || Stimulated echo for encoding time τ and storage time T
@ hahn1950 tanner1970
? Echo amplitude against the storage time T, which gives T₁ and the slow processes that happen during storage.
+ Observes times up to T₁, much longer than T₂.
+ The basis of diffusion and exchange experiments.
- Only half of the magnetization is recovered.
- Several unwanted echoes must be removed by phase cycling or gradients.
#cpmg
A train of 180° pulses refocuses offsets repeatedly and shortens the time during which diffusion acts. Shifting the refocusing pulses by 90° in phase (Meiboom and Gill) stops flip-angle errors from adding up in even echoes.
= M(2nτ) = M_0 exp(-\frac{2nτ}{T_2}) exp(-\frac{1}{3} γ^2 G^2 D τ^2 · 2nτ) || Amplitude of echo n with half-spacing τ
@ carr1954 meiboom1958
? Amplitudes of a train of echoes, which give T₂ in one scan.
+ Fast.
+ Short echo spacing suppresses diffusion losses.
+ The Meiboom–Gill phase corrects pulse errors.
- Strong RF duty cycle heats the sample.
- J coupling and exchange make the result depend on the echo spacing.
#inversion-recovery
A 180° pulse inverts the magnetization, which returns to equilibrium with T₁. The signal crosses zero at T₁ ln 2 when inversion is complete and recovery between scans is full.
= M_z(τ) = M_0 (1 - 2 e^{-τ/T_1}) || Recovery after perfect inversion
= τ_{null} = T_1 ln 2 || Zero crossing
@ vold1968 hahn1949
? Longitudinal magnetization against the delay after an inversion pulse, which gives T₁.
+ Largest dynamic range of the T₁ methods (−M₀ to +M₀) and easy to analyse.
- Slow, because each point needs full recovery of about 5 T₁.
- Imperfect inversion must be fitted.
#saturation-recovery
A train of pulses destroys all magnetization, which then builds up from zero. No long recovery delay is needed, so the method suits slowly relaxing nuclei.
= M_z(τ) = M_0 (1 - e^{-τ/T_1}) || Recovery after saturation
@ markley1971
? Growth of the longitudinal magnetization from zero, which gives T₁.
+ No waiting for equilibrium, so it is faster for long T₁.
+ Insensitive to earlier history.
- Half the dynamic range of inversion recovery.
- Incomplete saturation gives an offset.
#look-locker
Small pulses sample one recovery many times. They also disturb it, so the magnetization approaches a reduced steady state with a shorter apparent time constant that must be corrected.
= \frac{1}{T_1^*} = \frac{1}{T_1} - \frac{ln(cos β)}{T_R} || Apparent recovery rate for flip angle β every T_R
= T_1 ≈ T_1^* (\frac{B}{A} - 1) || Correction from a fit to A − B exp(−t/T₁*)
@ look1970
? A whole recovery curve sampled by small-angle pulses in one shot, which gives an apparent T₁* and from it T₁.
+ Very fast.
+ Well suited to imaging and to samples that change with time.
- Low signal per pulse.
- The flip angle must be known accurately to correct T₁*.
#t1rho
A continuous field locks the magnetization in the rotating frame. Its decay probes motion or exchange at the effective field frequency, typically kilohertz.
= R_{1ρ} = R_1 cos^2 θ + R_2 sin^2 θ, \quad tan θ = \frac{ν_1}{Δν} || Relaxation along the effective field
= M(t) = M_0 e^{-R_{1ρ} t} || Spin-lock decay
@ redfield1955 palmer2001
? Decay of magnetization held by a spin-lock field, which gives R₁ρ.
+ Sensitive to motion at the spin-lock frequency (kHz), between the ranges of T₁ and T₂.
- Long RF pulses heat the sample.
- Off-resonance tilt mixes in R₁.
- Exchange adds a further contribution.
#pgse
Two gradient pulses label and then read the position of each spin. Diffusion between them leaves a random phase and attenuates the echo.
= \frac{E}{E_0} = exp[-γ^2 G^2 δ^2 D (Δ - \frac{δ}{3})] || Stejskal–Tanner equation for rectangular gradients of length δ and separation Δ
@ stejskal1965
? Echo attenuation against gradient strength, which gives the translational diffusion coefficient.
+ Non-invasive, needs no label and gives absolute values after gradient calibration.
- Signal is lost to T₂ during the echo.
- Convection and eddy currents mimic diffusion.
#pgste
The stimulated echo stores the encoded magnetization along z during the diffusion delay. It keeps half the signal but loses it with T₁ rather than T₂, which helps for large molecules.
= \frac{E}{E_0} = \frac{1}{2} e^{-2τ/T_2} e^{-T/T_1} exp[-γ^2 G^2 δ^2 D (Δ - \frac{δ}{3})] || Attenuation of the gradient stimulated echo
@ tanner1970 cotts1989
? Attenuation of a stimulated echo against gradient strength, which gives the diffusion coefficient.
+ Allows long diffusion times when T₂ is short, as in polymers and proteins.
- Costs half of the signal.
- Needs more phase cycling or spoiler gradients than PGSE.
#dosy
A series of gradient echoes is transformed along the gradient axis to separate components by diffusion coefficient. The inversion is ill-conditioned, so resolution in D depends strongly on the signal-to-noise ratio.
= I(ν, b) = \sum_k A_k(ν) e^{-b D_k}, \quad b = γ^2 G^2 δ^2 (Δ - \frac{δ}{3}) || Signal of a mixture
= D = \frac{k_B T}{6πη r_H} || Stokes–Einstein relation to hydrodynamic radius
@ morris1992 stejskal1965
? Diffusion coefficient of every resolved resonance, shown against chemical shift.
+ Separates a mixture by molecular size without physical separation.
- Overlapping lines give a false average.
- Similar sizes are hard to separate.
- The map depends on the fitting method.
#presaturation
A weak field on the solvent frequency equalizes its populations before the observe pulse. Exchange and cross relaxation also carry the saturation to nearby or labile protons.
= \frac{M_z}{M_0} = \frac{1 + Δω^2 T_2^2}{1 + Δω^2 T_2^2 + ω_1^2 T_1 T_2} || Steady-state saturation at offset Δω
@ hoult1976 bloch1946
? The spectrum of the solutes while the solvent line is saturated by weak irradiation.
+ Very simple, with excellent suppression for a sharp, stable solvent line.
- Removes solute lines near the solvent and weakens exchangeable protons such as amides.
#watergate
Two equal gradients surround an element that inverts everything except the solvent. Solute signals refocus while the solvent is dephased by both gradients.
= \frac{I}{I_0} = |P_{180}(Δν)| || Gradient echo intensity follows the inversion probability of the central element
@ piotto1992
? The spectrum of the solutes after gradients dephase the solvent.
+ Strong suppression in one scan.
+ Keeps exchangeable protons better than presaturation.
- Lines close to the solvent are also lost.
- J modulation during the echoes.
- Needs pulsed field gradients.
#binomial
Pulses with binomial coefficients and delays have an excitation null at the carrier. Higher orders give a wider and flatter null.
= M_{xy} ∝ |sin(πΔν τ)|^n || Small-angle excitation profile of a binomial sequence with n intervals and alternating signs
@ hore1983
? The spectrum excited by a pulse train that leaves the solvent along z.
+ Short, needs no gradients and does not saturate exchangeable protons.
- Excitation varies across the spectrum and changes sign at the null.
- The baseline is often distorted.
#dante
A train of N short pulses acts as a selective pulse, with sidebands at multiples of the pulse repetition rate. Its width is set by the total duration.
= β_{total} = N β, \quad Δν_k = \frac{k}{τ} || On-resonance flip angle and sideband positions for pulse spacing τ
@ morris1978
? Response of a narrow band selected by many short hard pulses.
+ Selective excitation without shaped-pulse hardware.
- Sidebands are excited at multiples of the pulse rate.
- Long trains lose signal by relaxation.
#selective-pulse
For small flip angles the excitation profile is the Fourier transform of the pulse envelope. At large angles the Bloch equations are nonlinear and shapes must be computed.
= M_{xy}(Δν) ≈ i M_0 \int ω_1(t) e^{-i2πΔν t} dt || Linear-response (small-angle) profile
@ geen1991 warren1984
? Excitation or inversion profile of a shaped pulse against offset.
+ Clean selection of one line, one region or one slice.
- Long pulses suffer relaxation and J evolution.
- Each shape works properly only at its design flip angle.
#composite-180
A group of pulses with different phases replaces one 180° pulse. Errors of the individual rotations largely cancel, so inversion tolerates wrong B₁ or offset.
= 90_x 180_y 90_x || Levitt–Freeman sequence, compensating the flip-angle error in inversion
= P(ε) = 1 - O(ε^4) || Its inversion error starts at fourth order in the fractional error ε
@ levitt1979
? Degree of inversion against offset and RF amplitude error.
+ Tolerates miscalibration and offset with a few ordinary pulses.
- Longer and with more power deposited than one pulse.
- Many composites are only good for inversion, not refocusing.
#adiabatic-inversion
The pulse frequency is swept through resonance while the field is on. If the effective field turns slowly compared with precession, magnetization follows it from +z to −z regardless of the exact B₁.
= Q = \frac{ω_1^2}{|dΔω/dt|} >> 1 || Adiabaticity at resonance
= P = 1 - e^{-πQ/2} || Landau–Zener inversion probability for a linear sweep
@ baum1985 kupce1995 zener1932
? Inversion profile of a frequency-swept pulse.
+ Very wide and uniform bandwidth at modest RF power.
+ Insensitive to RF inhomogeneity.
- Long.
- A single swept pulse leaves an offset-dependent phase when used for refocusing.
#radiation-damping
The current induced by strong magnetization produces a field that rotates the magnetization back to z. After near-complete inversion the return is delayed and appears as a burst.
= \frac{1}{T_{rd}} = \frac{μ_0}{2} η Q γ M_0 || Radiation-damping rate for filling factor η and quality factor Q (SI)
= M_{xy}(t) = M_0 sech(\frac{t - t_0}{T_{rd}}) || Signal without relaxation
@ bloembergen1954
? Recovery and shape of a strong solvent signal coupled to the probe coil.
+ Reveals an effect that otherwise distorts pulse calibration, line widths and T₁ values.
- Depends on probe, tuning and sample, so it is hard to transfer.
- Usually a nuisance rather than a source of information.
`);
