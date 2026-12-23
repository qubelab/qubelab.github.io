/* Theory, equations and reference keys: solid-state NMR. */
QSeq.notes(String.raw`
#csa-static
The resonance of a rigid site depends on molecular orientation. A powder shows a pattern whose edges and singularity are the principal values of the shift tensor.
= ν = ν_0[δ_{iso} + \frac{δ}{2}(3cos^2θ - 1 + η sin^2θ cos2φ)] || Orientation dependence (Haeberlen anisotropy δ, asymmetry η)
@ bloembergen1953 herzfeld1980
#mas
Rotation at 54.7° averages second-rank anisotropic interactions. Slower rotation than the anisotropy leaves sidebands whose intensities still contain the tensor.
= \frac{1}{2}(3cos^2θ_m - 1) = 0, \quad θ_m = 54.74° || Magic angle
= ν_n = ν_{iso} + nν_r || Centreband and sidebands
@ andrew1958 lowe1959 herzfeld1980
#cp
Matched spin locks allow energy-conserving flips between abundant and rare nuclei. The signal rises with the dipolar transfer time and falls with T₁ρ of the protons.
= γ_I B_{1I} = γ_S B_{1S} (static), \quad ν_{1I} - ν_{1S} = nν_r (MAS) || Hartmann–Hahn conditions
= S(t) = S_0 \frac{e^{-t/T_{1ρ}} - e^{-t/T_{IS}}}{1 - T_{IS}/T_{1ρ}} || Build-up and decay
@ hartmann1962 pines1973
#hetcor-solid
Proton shifts evolve under homonuclear decoupling before cross polarization to ¹³C. The scaling factor of the decoupling must be corrected in the proton dimension.
= s(t_1,t_2) = \sum_{ij} C_{ij}(τ_{CP}) e^{iκΩ_i t_1} e^{iΩ_j t_2} || κ is the scaling factor (0.577 for Lee–Goldburg)
@ vanrossum1997
#redor
Rotor-synchronized 180° pulses prevent spinning from averaging the heteronuclear dipolar coupling. The signal loss against a reference gives the internuclear distance.
= \frac{ΔS}{S_0} = 1 - ⟨cos(4\sqrt{2} NT_r D sin β cos β sin α)⟩ || Dephasing after N rotor periods, averaged over orientation
= D = \frac{μ_0}{4π} \frac{γ_Iγ_Sħ}{2πr^3} || Dipolar coupling (Hz)
@ gullion1989
#tedor
REDOR pulses create antiphase coherence that is transferred between ¹³C and ¹⁵N. Only pairs in contact give signal and uncoupled spins are removed.
= S ∝ ⟨sin Φ_1 sin Φ_2⟩ || Transfer for REDOR phases Φ₁, Φ₂ before and after the exchange pulses
@ hing1992 jaroniec2002
#rotational-resonance
When the spinning rate matches the shift difference of two like nuclei, their dipolar coupling is restored. Lines split and magnetization is exchanged.
= nν_r = |ν_1 - ν_2|, \quad n = 1, 2 || Resonance condition
@ raleigh1988
#rfdr
One 180° pulse per rotor period reintroduces zero-quantum dipolar coupling between nuclei with different shifts. It is widely used for broadband ¹³C–¹³C correlation.
= 90° - (τ_r/2 - 180° - τ_r/2)_N || Mixing sequence with one pulse per rotor period
= \bar{H} = \bar{ω}_D (I_1^+I_2^- + I_1^-I_2^+)/2 || Recoupled zero-quantum Hamiltonian
@ bennett1992r
#darr
A proton field equal to the spinning rate broadens ¹³C levels through the ¹³C–¹H coupling. Spin diffusion between carbons then becomes efficient over a broad range of shifts.
= ν_{1H} = nν_r, \quad n = 1, 2 || Rotary-resonance condition
= I_{cross} = \frac{1}{2}(1 - e^{-2k_{SD}t_m}) || Spin-diffusion build-up in a two-site model
@ takegoshi2001
#dq-sq
Recoupled dipolar interactions excite double-quantum coherence only between nearby protons. Its frequency is the sum of two shifts, which shows which protons are close.
= ω_{DQ} = ω_A + ω_B || Double-quantum frequency
= I_{DQ} ∝ D^2 τ_{exc}^2 ∝ r^{-6} || Short-time excitation
@ feike1996
#homonuclear-decoupling
Pulse sequences or an off-resonance field rotate spins about the magic angle, which averages the homonuclear dipolar coupling. Shifts are scaled but survive.
= \frac{ν_1}{|Δν|} = \sqrt{2}, \quad κ = cos 54.74° = 0.577 || Lee–Goldburg condition and scaling factor
= I_x + I_y + I_z || Toggling-frame average direction in WHH-4 (κ = 1/√3)
@ lee1965 waugh1968
#solid-echo
A second 90° pulse, 90° out of phase, refocuses dipolar coupling between pairs of like spins and first-order quadrupolar coupling. It recovers the start of a fast-decaying signal.
= 90_x - τ - 90_y - τ - echo || Pulse sequence
@ powles1963
#magic-echo
A strong field along ±x reverses the sign of the average dipolar Hamiltonian with half its size. Even many-spin dipolar evolution can therefore be refocused.
= \bar{H} = -\frac{1}{2} H_D || Effective Hamiltonian in the strong-field period
= t_{burst} = 2 t_{free} || Condition for the echo
@ rhim1971
#pisema
During t₁ the protons are locked at the magic angle and exchange with ¹⁵N at the dipolar frequency. Helices in oriented membranes give wheel-like patterns that show their tilt.
= ν_{obs} = sinθ_m · ν_{DD}(θ), \quad sin θ_m = 0.816 || Scaled dipolar frequency
= ν_{DD}(θ) = \frac{D}{2}(3cos^2θ - 1) || Dependence of the coupling on the N–H angle to the field
@ wu1994 marassi2000
#dipshift
Dipolar coupling evolves for part of the rotor period while the ¹³C shift is refocused at its end. The dephasing curve gives a motionally averaged coupling and an order parameter.
= S = \frac{\bar{D}}{D_{rigid}} || Order parameter
= \frac{I(t_1)}{I(0)} = ⟨cos Φ(t_1)⟩ || Dephasing over one rotor period
@ munowitz1981
#quadrupole-echo
The first-order quadrupolar splitting of deuterium depends on the angle of the C–D bond. Two 90° pulses in quadrature refocus it, and motion changes the powder pattern.
= Δν_Q = \frac{3}{4} \frac{e^2qQ}{h} (3cos^2θ - 1 - η sin^2θ cos2φ) || Splitting of the I = 1 doublet
@ davis1976
#exchange-2d-deuterium
Molecular reorientation during the mixing time moves intensity off the diagonal. The shape of the ridges gives the jump angle directly, without a motional model.
= S(ω_1, ω_2; t_m) = \sum_{ij} p_i P_{ij}(t_m) δ(ω_1 - ω_i) δ(ω_2 - ω_j) || Joint probability of the two frequencies
@ schmidt1988
#quadrupolar-ct
The central transition of a half-integer spin is broadened only in second order. The width falls as the field increases, and spinning at the magic angle narrows but does not remove it.
= ν_{iso}^{(2)} = -\frac{3}{40} \frac{C_Q^2 (1 + η^2/3)}{ν_0} \frac{I(I+1) - 3/4}{I^2(2I-1)^2} || Quadrupole-induced shift of the central transition
@ samoson1982
#mqmas
Triple-quantum and central transitions have proportional second-order broadening. Correlating them under spinning refocuses it, which gives isotropic high-resolution spectra.
= t_2 = |R| t_1, \quad R(I = \frac{3}{2}) = -\frac{7}{9}, \quad R(I = \frac{5}{2}) = \frac{19}{12} || Echo condition for ±3Q → central-transition correlation
@ frydman1995
#stmas
Satellite transitions replace the triple-quantum coherence. The signal is stronger than in MQMAS, but the magic angle must be set within a few millidegrees.
= t_2 = |R_{ST}| t_1, \quad R_{ST}(\frac{3}{2}) = -\frac{8}{9}, \quad R_{ST}(\frac{5}{2}) = \frac{7}{24} || Refocusing ratio for inner satellites
@ gan2000
#qcpmg
Repeated refocusing collects many echoes. Fourier transformation breaks the broad pattern into spikelets, which concentrates the signal.
= Δν_{spikelet} = \frac{1}{τ_{echo}} || Spacing for echo separation τ_{echo}
@ larsen1997
#quad-nutation
The nutation rate of the central transition depends on the ratio of quadrupolar to radiofrequency strength. Two-dimensional nutation spectra separate sites with different C_Q.
= ν_{nut} = ν_1 (ν_Q << ν_1), \quad (I + \frac{1}{2})ν_1 (ν_Q >> ν_1) || Limiting nutation frequencies
@ samoson1983
#codex
Slow reorientation during the mixing time changes the recoupled shift anisotropy and prevents full refocusing. The loss of the stimulated echo gives the correlation time and number of sites.
= \frac{ΔS}{S_0} = (1 - \frac{1}{M})(1 - e^{-(t_m/τ_c)^β}) || Exchange intensity for M equivalent sites at long recoupling time
@ dewaard1999
#wise
Proton wideline evolution is detected through the ¹³C spectrum. Broad proton lines mark rigid groups and narrow lines mark mobile groups.
= S(ω_1, ω_2) = \sum_j L_{H,j}(ω_1) δ(ω_2 - Ω_{C,j}) || Proton line shape for each carbon
@ schmidtrohr1992
`);
