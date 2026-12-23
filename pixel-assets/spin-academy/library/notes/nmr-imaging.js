/* Theory, equations and reference keys: imaging, hyperpolarization and low field. */
QSeq.notes(String.raw`
#spin-echo-mri
Frequency and phase encoding sample the Fourier transform of the spin density. Echo and repetition times set the contrast between tissues.
= S(k) = \int ρ(\vec{r}) e^{-i2π\vec{k}·\vec{r}} d^3r, \quad \vec{k} = \frac{γ}{2π}\int \vec{G} dt || Signal in k-space
= I = ρ(1 - e^{-T_R/T_1}) e^{-T_E/T_2} || Contrast for T_E ≪ T_R
@ lauterbur1973 edelstein1980 mansfield1977
#flash
Small flip angles and short repetition times allow fast imaging without waiting for recovery. Spoiling removes residual transverse magnetization, leaving T₁ contrast.
= I = ρ \frac{sinβ (1 - E_1)}{1 - E_1 cosβ} e^{-T_E/T_2^*} || Spoiled gradient echo signal, E₁ = exp(−T_R/T₁)
@ haase1986
#bssfp
All gradients are balanced so that transverse magnetization is reused. The signal is high and depends on T₂/T₁, with dark bands where precession per repetition reaches 180°.
= I = M_0 \frac{sinβ (1 - E_1)}{1 - (E_1 - E_2)cosβ - E_1E_2} e^{-T_E/T_2} || On resonance with alternating pulse phase
= Δν_{band} = \frac{1}{T_R} || Spacing of dark bands
@ carr1958 oppelt1986
#inversion-prep
Inversion before imaging nulls tissue with a chosen T₁. Fat (STIR) or cerebrospinal fluid (FLAIR) can be removed in this way.
= T_I = T_1 [ln 2 - ln(1 + e^{-T_R/T_1})] || Null time with finite repetition time
@ bydder1985
#tse
Each excitation is followed by several refocused and separately encoded echoes. Scan time falls by the echo-train length, with blurring from T₂ decay across k-space.
= T_{scan} = \frac{T_R N_{PE}}{ETL} || Scan time
= S_n = S_0 e^{-n·ESP/T_2} || Weighting of echo n
@ hennig1986
#epi
One excitation covers the whole of k-space with an oscillating gradient. Slow traversal in the phase-encoding direction makes the image sensitive to field offsets.
= Δy = Δν_0 · FOV_y · T_{esp} || Displacement caused by offset Δν₀ with echo spacing T_{esp}
@ mansfield1977
#radial
Projections at many angles pass through the centre of k-space. Undersampling gives streaks rather than ghosts and tolerates motion.
= P_θ(k) = F(k cosθ, k sinθ) || Projection–slice theorem
= N_{θ} ≥ \frac{π}{2} N_r || Nyquist criterion for angular sampling
@ lauterbur1973
#slice-selection
A shaped pulse under a gradient excites a slab. The profile is approximately the Fourier transform of the pulse, and a rephasing gradient restores the phase.
= Δz = \frac{2π BW}{γ G_z} || Slice thickness for pulse bandwidth BW
= A_{rephase} = -\frac{1}{2} A_{slice} || Rephasing gradient area for a symmetric pulse
@ garroway1974 pauly1989
#diffusion-mri
Gradients on both sides of the 180° pulse attenuate signal according to water diffusion. Measuring several directions gives a tensor whose anisotropy reveals fibres.
= S(b, \hat{g}) = S_0 e^{-b \hat{g}^T \mathbf{D} \hat{g}} || Diffusion-tensor model
= FA = \sqrt{\frac{3}{2}} \frac{\sqrt{\sum(λ_i - \bar{λ})^2}}{\sqrt{\sum λ_i^2}} || Fractional anisotropy
@ lebihan1986 basser1994
#press-steam
Three slice-selective pulses define a voxel by their intersection. PRESS uses a double spin echo with full signal; STEAM uses a stimulated echo with half the signal but shorter echo times.
= S_{PRESS} = M_0 e^{-T_E/T_2}, \quad S_{STEAM} = \frac{M_0}{2} e^{-T_E/T_2} e^{-T_M/T_1} || Uncoupled spins
= lactate: \quad cos(πJT_E) || Coupled doublet in PRESS, inverted at T_E = 1/J ≈ 144 ms
@ bottomley1987 frahm1987
#mt-asl
Blood water is inverted in the neck and serves as an endogenous tracer. After a post-labelling delay the difference from a control image is proportional to perfusion, about 1% of the signal.
= ΔM = \frac{2αfM_0T_1}{λ} e^{-Δt/T_{1b}} (1 - e^{-τ/T_1}) e^{-(PLD - Δt)/T_1} || General kinetic model for perfusion f, label time τ, transit time Δt and post-labelling delay PLD > Δt
@ detre1992 buxton1998
#dnp-se-ce
Microwaves transfer electron polarization to nuclei. The solid effect drives forbidden electron–nuclear transitions; the cross effect uses two coupled electrons whose frequencies differ by the nuclear frequency.
= ν_{MW} = ν_e ± ν_n || Solid effect
= |ν_{e1} - ν_{e2}| = ν_n || Cross-effect condition
= ε_{max} = \frac{γ_e}{γ_n} ≈ 658 (^1H) || Largest enhancement
@ abragam1978 hwang1967 overhauser1953
#novel
The electron is spin locked with a nutation frequency equal to the nuclear Larmor frequency. Polarization passes coherently within the time set by the hyperfine coupling.
= ν_{1e} = ν_n || NOVEL matching condition
= P_n(t) = P_e \frac{1 - cos(πBt)}{2} || Transfer for pseudosecular coupling B (spin-½ pair, no loss)
@ henstra1988
#dissolution-dnp
Nuclei are polarized near 1 K and dissolved quickly in hot solvent. The liquid carries polarization far above thermal, which decays with T₁.
= P = tanh(\frac{hν}{2k_B T}) || Thermal polarization
= P(t) = P_0 e^{-t/T_1} || Loss during transfer
@ ardenkjaer2003
#phip
Parahydrogen is a pure singlet with no net magnetization. Adding both atoms to inequivalent positions turns the singlet into observable two-spin order.
= ρ_{pH_2} = \frac{1}{4} - \vec{I}_1·\vec{I}_2 || Parahydrogen density operator
= ρ_{PASADENA} = \frac{1}{4}(1 - 4I_{1z}I_{2z}), \quad signal ∝ sin2β || PASADENA: hydrogenation at high field; best flip angle 45°
= ρ_{ALTADENA} = |αβ⟩⟨αβ| \quad or \quad |βα⟩⟨βα| || Hydrogenation at low field and adiabatic transfer to high field
@ bowers1987 pravica1988
#sabre
Parahydrogen and substrate bind reversibly to a metal centre. At a level crossing in a few millitesla the singlet order flows to substrate nuclei without chemical change.
= B_{LAC} ≈ \frac{2π J_{HH}}{γ_H |δ_H - δ_S|} || Level-crossing field for transfer to protons, with shifts as fractions
@ adams2009
#seop
Circularly polarized light polarizes an alkali-metal vapour, and collisions pass the polarization to noble-gas nuclei. The process is slow but gives polarization of tens of percent.
= P_{Xe}(t) = P_{Rb} \frac{γ_{SE}}{γ_{SE} + Γ} (1 - e^{-(γ_{SE} + Γ)t}) || Build-up by spin exchange against wall relaxation Γ
@ walker1997
#zulf
At zero field scalar couplings are the leading interaction. An XA_n group gives lines at multiples of J that identify the molecule without a magnet.
= H = J \vec{S}·\vec{I}_A || Zero-field Hamiltonian (Hz)
= ν = J (XA), \quad \frac{3J}{2} (XA_2), \quad J, 2J (XA_3) || Allowed transitions
@ ledbetter2009 blanchard2013
#field-cycling
The field is switched rapidly so that relaxation can be measured from kilohertz to megahertz proton frequency. The dispersion maps the spectral density of molecular motion.
= \frac{1}{T_1} = K[J(ω) + 4J(2ω)], \quad J(ω) = \frac{τ_c}{1 + ω^2τ_c^2} || BPP relaxation by homonuclear dipolar coupling
@ kimmich2004 bloembergen1948
#singlet-state
The nuclear singlet of a coupled pair is immune to their mutual dipolar relaxation. When the two spins are kept equivalent, order can outlive T₁ many times.
= |S_0⟩ = \frac{|αβ⟩ - |βα⟩}{\sqrt{2}} || Nuclear singlet state
= T_S >> T_1 || Symmetry-protected lifetime
@ carravetta2004
`);
