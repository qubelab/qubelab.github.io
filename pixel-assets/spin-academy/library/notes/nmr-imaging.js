/* Theory, equations and reference keys: imaging, hyperpolarization and low field. */
QSeq.notes(String.raw`
#spin-echo-mri
Frequency and phase encoding sample the Fourier transform of the spin density. Echo and repetition times set the contrast between tissues.
= S(k) = \int ρ(\vec{r}) e^{-i2π\vec{k}·\vec{r}} d^3r, \quad \vec{k} = \frac{γ}{2π}\int \vec{G} dt || Signal in k-space
= I = ρ(1 - e^{-T_R/T_1}) e^{-T_E/T_2} || Contrast for T_E ≪ T_R
@ lauterbur1973 edelstein1980 mansfield1977
? An image with T₁, T₂ or proton-density contrast.
+ Robust to field inhomogeneity, with clean and predictable contrast.
- Slow, because one line is read per repetition.
- Long scans suffer from motion.
#flash
Small flip angles and short repetition times allow fast imaging without waiting for recovery. Spoiling removes residual transverse magnetization, leaving T₁ contrast.
= I = ρ \frac{sinβ (1 - E_1)}{1 - E_1 cosβ} e^{-T_E/T_2^*} || Spoiled gradient echo signal, E₁ = exp(−T_R/T₁)
@ haase1986
? A rapid image from small-angle gradient echoes.
+ Short scan times, 3D coverage and low RF power.
- Sensitive to field inhomogeneity (T₂*).
- Less signal than a spin echo.
#bssfp
All gradients are balanced so that transverse magnetization is reused. The signal is high and depends on T₂/T₁, with dark bands where precession per repetition reaches 180°.
= I = M_0 \frac{sinβ (1 - E_1)}{1 - (E_1 - E_2)cosβ - E_1E_2} e^{-T_E/T_2} || On resonance with alternating pulse phase
= Δν_{band} = \frac{1}{T_R} || Spacing of dark bands
@ carr1958 oppelt1986
? An image from fully balanced steady-state signal, with T₂/T₁ contrast.
+ Highest signal per unit time of all imaging sequences.
+ Good for the heart.
- Dark bands where the field is off.
- High RF power deposition.
#inversion-prep
Inversion before imaging nulls tissue with a chosen T₁. Fat (STIR) or cerebrospinal fluid (FLAIR) can be removed in this way.
= T_I = T_1 [ln 2 - ln(1 + e^{-T_R/T_1})] || Null time with finite repetition time
@ bydder1985
? An image in which one tissue is nulled by its T₁.
+ Removes fat or fluid to show lesions.
+ Strong T₁ contrast.
- The null works for one T₁ only.
- Adds scan time and lowers signal.
#tse
Each excitation is followed by several refocused and separately encoded echoes. Scan time falls by the echo-train length, with blurring from T₂ decay across k-space.
= T_{scan} = \frac{T_R N_{PE}}{ETL} || Scan time
= S_n = S_0 e^{-n·ESP/T_2} || Weighting of echo n
@ hennig1986
? A T₂-weighted image from several echoes per excitation.
+ Many times faster than a spin echo with similar contrast.
- Blurring from T₂ decay during the train.
- Bright fat.
- High RF power.
#epi
One excitation covers the whole of k-space with an oscillating gradient. Slow traversal in the phase-encoding direction makes the image sensitive to field offsets.
= Δy = Δν_0 · FOV_y · T_{esp} || Displacement caused by offset Δν₀ with echo spacing T_{esp}
@ mansfield1977
? A complete image after one excitation.
+ Fastest common method.
+ Freezes motion.
+ Used for functional and diffusion MRI.
- Distortion and signal loss near air.
- Ghosts.
- Modest resolution.
#radial
Projections at many angles pass through the centre of k-space. Undersampling gives streaks rather than ghosts and tolerates motion.
= P_θ(k) = F(k cosθ, k sinθ) || Projection–slice theorem
= N_{θ} ≥ \frac{π}{2} N_r || Nyquist criterion for angular sampling
@ lauterbur1973
? An image from spokes through the centre of k-space.
+ Tolerates motion.
+ Very short echo times are possible.
- Streaks when spokes are too few.
- Less efficient than line-by-line sampling.
#slice-selection
A shaped pulse under a gradient excites a slab. The profile is approximately the Fourier transform of the pulse, and a rephasing gradient restores the phase.
= Δz = \frac{2π BW}{γ G_z} || Slice thickness for pulse bandwidth BW
= A_{rephase} = -\frac{1}{2} A_{slice} || Rephasing gradient area for a symmetric pulse
@ garroway1974 pauly1989
? Slice profile excited by a shaped pulse with a gradient.
+ Restricts signal to one plane, which makes 2D imaging possible.
- Real profiles have soft edges.
- Chemical shift moves the slice.
- Thin slices need long pulses or strong gradients.
#diffusion-mri
Gradients on both sides of the 180° pulse attenuate signal according to water diffusion. Measuring several directions gives a tensor whose anisotropy reveals fibres.
= S(b, \hat{g}) = S_0 e^{-b \hat{g}^T \mathbf{D} \hat{g}} || Diffusion-tensor model
= FA = \sqrt{\frac{3}{2}} \frac{\sqrt{\sum(λ_i - \bar{λ})^2}}{\sqrt{\sum λ_i^2}} || Fractional anisotropy
@ lebihan1986 basser1994
? Direction-dependent diffusion in each voxel, which gives fibre orientation and anisotropy.
+ The only non-invasive view of tissue microstructure and nerve fibres.
+ Detects stroke early.
- One tensor cannot describe crossing fibres.
- Low signal.
- Sensitive to motion.
#press-steam
Three slice-selective pulses define a voxel by their intersection. PRESS uses a double spin echo with full signal; STEAM uses a stimulated echo with half the signal but shorter echo times.
= S_{PRESS} = M_0 e^{-T_E/T_2}, \quad S_{STEAM} = \frac{M_0}{2} e^{-T_E/T_2} e^{-T_M/T_1} || Uncoupled spins
= \text{lactate:}\quad cos(πJT_E) || Coupled doublet in PRESS, inverted at T_E = 1/J ≈ 144 ms
@ bottomley1987 frahm1987
? The spectrum of metabolites from one chosen voxel.
+ Chemical information inside living tissue, without injection.
- Large voxels and long scans.
- Needs good shimming.
- STEAM gives half of the PRESS signal.
#mt-asl
Blood water is inverted in the neck and serves as an endogenous tracer. After a post-labelling delay the difference from a control image is proportional to perfusion, about 1% of the signal.
= ΔM = \frac{2αfM_0T_1}{λ} e^{-Δt/T_{1b}} (1 - e^{-τ/T_1}) e^{-(PLD - Δt)/T_1} || General kinetic model for perfusion f, label time τ, transit time Δt and post-labelling delay PLD > Δt
@ detre1992 buxton1998
? Blood flow into tissue, using magnetically labelled water.
+ Quantitative perfusion without contrast agent.
+ Repeatable.
- The signal difference is only about 1 %.
- Depends on the arrival time of the blood.
#dnp-se-ce
Microwaves transfer electron polarization to nuclei. The solid effect drives forbidden electron–nuclear transitions; the cross effect uses two coupled electrons whose frequencies differ by the nuclear frequency.
= ν_{MW} = ν_e ± ν_n || Solid effect
= |ν_{e1} - ν_{e2}| = ν_n || Cross-effect condition
= ε_{max} = \frac{γ_e}{γ_n} ≈ 658 (^1H) || Largest enhancement
@ abragam1978 hwang1967 overhauser1953
? Nuclear polarization against microwave frequency, which shows the DNP mechanism.
+ Signal gains of 10–200 at low temperature.
- Needs radicals, a gyrotron or strong microwave source, and frozen samples.
- The gain falls at high field.
#novel
The electron is spin locked with a nutation frequency equal to the nuclear Larmor frequency. Polarization passes coherently within the time set by the hyperfine coupling.
= ν_{1e} = ν_n || NOVEL matching condition
= P_n(t) = P_e \frac{1 - cos(πBt)}{2} || Transfer for pseudosecular coupling B (spin-½ pair, no loss)
@ henstra1988
? Transfer of electron polarization to nuclei during an electron spin lock.
+ Fast and coherent.
+ Needs microwave power only during short pulses.
- The matching condition is narrow.
- Strong pulsed microwaves are hard to provide at high field.
#dissolution-dnp
Nuclei are polarized near 1 K and dissolved quickly in hot solvent. The liquid carries polarization far above thermal, which decays with T₁.
= P = tanh(\frac{hν}{2k_B T}) || Thermal polarization
= P(t) = P_0 e^{-t/T_1} || Loss during transfer
@ ardenkjaer2003
? Enhanced liquid-state signal after freezing, polarizing and dissolving.
+ Gains above 10,000 for ¹³C.
+ Allows imaging of metabolism in patients.
- One shot only.
- Lost within a few T₁.
- Expensive polarizer.
#phip
Parahydrogen is a pure singlet with no net magnetization. Adding both atoms to inequivalent positions turns the singlet into observable two-spin order.
= ρ_{pH_2} = \frac{1}{4} - \vec{I}_1·\vec{I}_2 || Parahydrogen density operator
= ρ_{PASADENA} = \frac{1}{4}(1 - 4I_{1z}I_{2z}), \quad\text{signal} ∝ sin2β || PASADENA: hydrogenation at high field; best flip angle 45°
= ρ_{ALTADENA} = |αβ⟩⟨αβ| \quad\text{or}\quad |βα⟩⟨βα| || Hydrogenation at low field and adiabatic transfer to high field
@ bowers1987 pravica1988
? Enhanced signals of molecules after addition of parahydrogen.
+ Cheap, fast and very large enhancement.
+ Also reveals reaction intermediates.
- Needs an unsaturated molecule and a catalyst that adds both hydrogens as a pair.
#sabre
Parahydrogen and substrate bind reversibly to a metal centre. At a level crossing in a few millitesla the singlet order flows to substrate nuclei without chemical change.
= B_{LAC} ≈ \frac{2π J_{HH}}{γ_H |δ_H - δ_S|} || Level-crossing field for transfer to protons, with shifts as fractions
@ adams2009
? Enhanced signals of molecules that bind reversibly to a parahydrogen catalyst.
+ The substrate is not changed, so it can be polarized again and again.
- Works only for molecules that bind the metal, such as pyridines.
- The catalyst must be removed.
#seop
Circularly polarized light polarizes an alkali-metal vapour, and collisions pass the polarization to noble-gas nuclei. The process is slow but gives polarization of tens of percent.
= P_{Xe}(t) = P_{Rb} \frac{γ_{SE}}{γ_{SE} + Γ} (1 - e^{-(γ_{SE} + Γ)t}) || Build-up by spin exchange against wall relaxation Γ
@ walker1997
? Build-up of noble-gas polarization by collisions with laser-polarized alkali atoms.
+ Polarization of tens of percent in litres of gas.
+ Used for lung imaging.
- Slow (minutes to hours).
- Restricted to noble gases.
- Needs careful cell and laser control.
#zulf
At zero field scalar couplings are the leading interaction. An XA_n group gives lines at multiples of J that identify the molecule without a magnet.
= H = J \vec{S}·\vec{I}_A || Zero-field Hamiltonian (Hz)
= ν = J (XA), \quad \frac{3J}{2} (XA_2), \quad J, 2J (XA_3) || Allowed transitions
@ ledbetter2009 blanchard2013
? J-coupling spectra without a magnet.
+ Very narrow lines.
+ Works in metal containers.
+ The instrument is small and cheap.
- No chemical shifts.
- Low signal without hyperpolarization.
- Needs magnetic shielding and a sensitive magnetometer.
#field-cycling
The field is switched rapidly so that relaxation can be measured from kilohertz to megahertz proton frequency. The dispersion maps the spectral density of molecular motion.
= \frac{1}{T_1} = K[J(ω) + 4J(2ω)], \quad J(ω) = \frac{τ_c}{1 + ω^2τ_c^2} || BPP relaxation by homonuclear dipolar coupling
@ kimmich2004 bloembergen1948
? T₁ against magnetic field over several decades, which gives the spectrum of molecular motions.
+ Uniquely covers slow motions from kHz to MHz.
- Needs a fast-switching magnet.
- Very short T₁ is missed.
- Little chemical resolution.
#singlet-state
The nuclear singlet of a coupled pair is immune to their mutual dipolar relaxation. When the two spins are kept equivalent, order can outlive T₁ many times.
= |S_0⟩ = \frac{|αβ⟩ - |βα⟩}{\sqrt{2}} || Nuclear singlet state
= T_S >> T_1 || Symmetry-protected lifetime
@ carravetta2004
? Lifetime of singlet order, which can be much longer than T₁.
+ Stores polarization for minutes.
+ Follows slow diffusion and flow.
- Needs two nearly equivalent spins.
- Preparation and readout lose signal.
`);
