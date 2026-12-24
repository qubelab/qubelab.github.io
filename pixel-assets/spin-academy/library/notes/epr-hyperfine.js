/* Theory, equations and reference keys: hyperfine spectroscopy. */
QSeq.notes(String.raw`
#eseem-2p
Anisotropic hyperfine coupling tilts the nuclear quantization axis differently in the two electron states. Forbidden transitions then interfere and modulate the echo with nuclear frequencies.
= V(τ) = 1 - \frac{k}{4}[2 - 2cosω_ατ - 2cosω_βτ + cosω_-τ + cosω_+τ] || Two-pulse modulation, ω_± = ω_α ± ω_β
= k = (\frac{Bω_I}{ω_αω_β})^2, \quad ω_{α,β} = \sqrt{(ω_I ± \frac{A}{2})^2 + \frac{B^2}{4}} || Modulation depth and nuclear frequencies
@ rowan1965 mims1972
? Modulation of a two-pulse echo, whose frequencies are those of nearby nuclei.
+ Simplest way to detect weakly coupled nuclei such as ²H, ¹⁴N and ³¹P.
- Decays with Tm.
- Combination frequencies crowd the spectrum.
- Dead time distorts it.
#eseem-3p
Nuclear coherence evolves between the second and third pulse and decays slowly. Only basic frequencies appear, but components vanish at τ values that are multiples of their period.
= V(τ,T) = 1 - \frac{k}{4}\{[1 - cosω_βτ][1 - cosω_α(τ+T)] + [1 - cosω_ατ][1 - cosω_β(τ+T)]\} || Three-pulse modulation with blind-spot factors
@ mims1972
? Modulation of a stimulated echo, which gives narrow nuclear lines.
+ Long decay gives high resolution and no combination lines.
- Blind spots at some values of τ.
- Less signal than two-pulse ESEEM.
#eseem-4p
A π pulse in the middle exchanges nuclear coherence between electron states. The sum-combination line is narrow even in disordered samples, because it depends only on the anisotropic coupling.
= ω_α + ω_β ≈ 2ω_I + \frac{9}{16}\frac{T^2}{ω_I} || Maximum shift of the sum-combination line for axial coupling T
@ gemperle1990
? Sum-combination frequencies, whose shift from 2ν_I gives the anisotropic coupling.
+ Sharp lines even in powders when basic lines are too broad.
- Weak signal.
- Unwanted echoes need phase cycling.
#hyscore
Frequencies of the same nucleus in the two electron states are correlated in two dimensions. Weak couplings lie in the (+,+) quadrant and strong couplings in the (−,+) quadrant.
= (ν_α, ν_β), (ν_β, ν_α) || Cross-peak positions
= |ν_{α}| + |ν_{β}| = 2ν_I \quad (|A| < 2ν_I) || Antidiagonal for isotropic coupling; anisotropy bends the ridge upwards
@ hofer1986 poppl1996
? Correlation of nuclear frequencies in the two electron spin states.
+ Separates overlapping nuclei.
+ The ridge shape gives isotropic and anisotropic coupling.
- Slow 2D experiment.
- Blind spots.
- Strongly anisotropic couplings may be suppressed.
#hyscore-tau
Each HYSCORE peak carries the blind-spot factor of three-pulse ESEEM. Adding magnitude spectra with different τ fills the gaps in the ridges.
= I(τ) ∝ sin(\frac{ω_ατ}{2})sin(\frac{ω_βτ}{2}) || Blind-spot factor
@ hofer1986
? HYSCORE maps added for several values of τ.
+ Removes blind spots so ridges are complete.
- Multiplies the measuring time by the number of τ values.
#defence
A preparation echo with short τ₁ creates nuclear coherence that modulates a second echo. The modulation contains only basic frequencies and has no τ-dependent blind spots.
= π/2 - τ_1 - π - (τ_1 + T) - π - T - echo || Pulse sequence
= V(T) = V_0 + \sum_{i=α,β} V_i cos(ω_iT + φ_i) || Form of the modulation at small τ₁
@ ponti1995
? Nuclear frequencies in one dimension without blind spots.
+ Faster than HYSCORE and easier to read than three-pulse ESEEM.
- Lower modulation depth.
- No correlation between electron states.
#matched-eseem
During a pulse with the right strength the electron nutation matches the nuclear frequency. Forbidden coherence transfer becomes efficient and weak lines grow several times.
= ω_1 ≈ |ω_I| || Matching for weak coupling
@ jeschke1998
? ESEEM with a mixing pulse whose strength matches the nuclear frequency.
+ Makes weak modulation many times deeper.
- The optimum depends on nucleus and coupling.
- Long pulses are selective.
#davies-endor
A selective inversion makes the polarization of the two nuclear manifolds different. An RF pulse on resonance removes this difference and restores the echo.
= F_{ENDOR} = \frac{V(\text{RF on}) - V(\text{RF off})}{2V(\text{RF off})} || ENDOR efficiency
= η = \frac{\sqrt{2}\,A t_π}{(At_π)^2 + 1/2} || Suppression of small couplings, with A in Hz
@ davies1974
? Echo change against radio frequency, which gives medium and large hyperfine couplings.
+ No blind spots.
+ Works well for couplings above about 2 MHz and for metals.
- Weak couplings are suppressed.
- Slow, because it must wait for the electron T₁.
#mims-endor
The first two non-selective pulses create a polarization grating with spacing 1/τ. An RF pulse shifts it by the hyperfine coupling, so sensitivity oscillates with Aτ.
= F_{ENDOR} = \frac{1}{4}[1 - cos(2πAτ)] = \frac{1}{2}sin^2(πAτ) || Mims response with blind spots at Aτ = n
@ mims1965
? Echo change against radio frequency, which gives small hyperfine couplings.
+ Excellent for weak couplings such as ²H and distant ¹³C or ¹⁹F.
- Blind spots at Aτ = n.
- Needs a long stimulated echo.
#pulsed-triple
Two RF pulses at different frequencies affect the echo together only if both transitions belong to the same electron spin state. The correlation fixes the relative signs of couplings.
= ν_i = |ν_n + m_SA_i|, \quad m_S = ±\frac{1}{2} || Lines in one m_S manifold shift in the same direction for couplings of equal sign
@ mehring1987 epel2003
? ENDOR line changes while a second RF pulse is applied, which gives relative signs of couplings.
+ Clearer signs than CW TRIPLE.
+ Correlates nuclei of the same centre.
- Needs broadband RF at two frequencies.
- Weak difference signals.
#hyend
An RF π/2 pulse creates nuclear coherence in one electron spin state. A microwave π pulse moves it to the other state, where it evolves for t and precesses at the hyperfine frequency relative to the RF. A second microwave π pulse returns it, and a second RF π/2 pulse stores it for echo detection.
= S(ν_{RF}, t) ∝ cos(2πAt) || Oscillation in the hyperfine dimension
@ jeschke1995
? A 2D map of hyperfine frequency against ENDOR frequency.
+ Unravels overlapping ENDOR spectra.
+ Identifies the nucleus of each line.
- Long experiment that needs strong RF and a good ENDOR signal.
#time-domain-endor
Two short RF pulses create nuclear coherence and store it again. The free evolution between them gives the whole ENDOR spectrum by Fourier transformation.
= V(t) ∝ \sum_{i=α,β} cos[2π(ν_i - ν_{RF})t]e^{-t/T_{2n}} || Nuclear free-induction signal
@ hofer1986b
? Free evolution of nuclear coherence, transformed into a nuclear spectrum.
+ Records all frequencies at once.
+ No RF power broadening.
- RF bandwidth limits the range.
- Dead time of the nuclear signal.
#ednmr
A long strong pulse drives forbidden electron–nuclear transitions and bleaches the line that is being detected. It works well at high field and for nuclei with low magnetogyric ratio.
= ν_{MW2} - ν_{MW1} = ±ν_n(m_S) || Position of a hole in the EDNMR spectrum
= ω_{1,forb} = ω_1 sin(η), \quad ω_{1,allow} = ω_1 cos(η) || Transition moments for mixing angle η
@ schosseler1994 cox2013
? Loss of echo at nuclear frequencies when forbidden transitions are pumped with microwaves.
+ Very sensitive.
+ No RF needed.
+ Covers wide ranges, for example ¹⁷O and ⁵⁵Mn.
- Lower resolution than ENDOR.
- A central hole hides low frequencies.
- Needs high field.
#endor-relaxation
At high field and low temperature the thermal populations of electron states differ. Relaxation during the mixing time removes one ENDOR line faster than the other, which reveals the absolute sign.
= P_e = tanh(\frac{gμ_B B}{2k_B T}) || Electron polarization behind the asymmetry
@ epel2001 bennebroek1997
? Unequal intensity of the two lines of a doublet after a delay, which gives the absolute sign of A.
+ Absolute signs without a second nucleus.
- Needs large electron polarization (high field, low temperature) and suitable relaxation rates.
#endor-distance
The through-space part of the hyperfine coupling of a remote nucleus follows the point-dipole law. Its orientation dependence gives both length and direction of the electron–nucleus vector.
= T = \frac{μ_0}{4πh}\frac{gμ_Bg_nμ_N}{r^3} || Dipolar constant, 79.0 MHz Å³/r³ for ¹H
= A(θ) = a_{iso} + T(3cos^2θ - 1) || Orientation dependence
@ hurst1985 hoffman1984
? Anisotropic hyperfine coupling of a distant nucleus, which gives an electron–nucleus distance.
+ Accurate distances to about 15 Å with ¹⁹F, filling the gap between NMR and DEER.
- The point-dipole model fails close to the spin density.
- Labelling is usually needed.
`);
