/* Theory, equations and reference keys: continuous-wave EPR and related measurements. */
QSeq.notes(String.raw`
#radical-hyperfine
Each nuclear spin state shifts the electron resonance by a different amount. Equivalent spin-½ nuclei give binomial intensities, and π-radical couplings measure the spin density on the attached carbon.
= B = \frac{hν}{gμ_B} - \sum_k a_k m_{I,k} || First-order line positions
= N_{lines} = \prod_k (2n_kI_k + 1), \quad a_H = Qρ_C || Number of lines and McConnell relation with Q ≈ −2.3 mT
@ mcconnell1956 weissman1953
? Number, spacing and intensity of hyperfine lines, which identify a radical and its spin density.
+ Direct fingerprint of a radical.
+ Needs only micromolar concentrations.
- Many nuclei give overlapping lines.
- Small couplings hide in the line width.
#power-saturation
At low power the signal is proportional to B₁. When the microwave transition rate exceeds the relaxation rates the populations equalize, and a homogeneous line also broadens.
= I ∝ \frac{B_1}{(1 + γ^2B_1^2T_1T_2)^{n}} || Peak absorption: n = 1 for a homogeneous and ½ for an inhomogeneous line
= Δν = \frac{1}{πT_2}\sqrt{1 + γ^2B_1^2T_1T_2} || Power-broadened homogeneous width
@ portis1953 castner1959 bloch1946
? EPR signal against microwave power, which gives the half-saturation power and the product T₁T₂.
+ Easy on any CW spectrometer.
+ Shows accessibility to oxygen or nearby fast-relaxing metals.
- T₁ and T₂ are not separated.
- Depends on the resonator and on the type of line broadening.
#field-modulation
Modulating the field and detecting in phase gives derivative spectra with low noise. A modulation amplitude above about a third of the linewidth starts to distort the shape.
= S_n(B) = \frac{1}{π}\int_0^{2π} f(B + \frac{B_m}{2}cosφ) cos(nφ) dφ || nth-harmonic lock-in signal for peak-to-peak amplitude B_m
@ hyde1990 wahlquist1961
? Harmonics of the absorption line obtained with field modulation and lock-in detection.
+ Strong suppression of noise and baseline drift.
- Too large a modulation broadens the line.
- Intensities need double integration, which amplifies baseline errors.
#rapid-scan
When the field passes resonance in a time shorter than T₂, the magnetization keeps ringing. The linear Bloch response can be deconvolved exactly, and higher B₁ can be used without saturation.
= \sqrt{\frac{1}{γ|dB/dt|}} << T_2 || Condition for rapid passage effects
= D(ω) = \int e^{i γ\dot{B} t^2/2} e^{-iωt} dt || Driving function removed by deconvolution
@ joshi2005 stoner2004
? The transient response to a fast field sweep, converted into the absorption spectrum.
+ More signal per unit time than CW, with less saturation.
- Needs special coils and deconvolution.
- Large background signals from the sweep.
#nitroxide-motion
Tumbling averages the g and hyperfine tensors incompletely. The residual broadening depends on the ¹⁴N state, so the ratio of line heights gives the rotational correlation time.
= \frac{1}{T_2(m)} = A + Bm + Cm^2 || Kivelson line widths, m = −1, 0, +1
= τ_c = \frac{4πη r^3}{3k_B T} || Stokes–Einstein–Debye relation
@ kivelson1960 freed1963
? Line widths of a tumbling nitroxide, which give its rotational correlation time.
+ Reports dynamics on the 10 ps–ns scale in small volumes.
+ Also reflects polarity.
- Needs a spin label.
- Simple formulas hold only for fast, nearly isotropic motion.
#heisenberg-exchange
Encounters exchange the spin states of two radicals. Hyperfine lines first broaden, then coalesce and finally narrow to one line. Oxygen acts in the same way, which is used for oximetry.
= Δ(1/T_2) = ω_{ex}\frac{N - 1}{N} || Slow-exchange broadening for N equally populated lines
= ω_{ex} = K_{ex}C || Exchange frequency and radical concentration C
@ currin1962 molin1980
? Line broadening and shifts caused by collisions, which give collision rates or oxygen concentration.
+ Direct measure of diffusion and oxygen, also in vivo.
- Other broadening mechanisms must be separated.
- High label concentrations are needed for self-exchange.
#multifrequency
Zeeman splittings grow with field but hyperfine splittings do not. Small g anisotropy is therefore resolved at high field, where the spectrum separates into its principal values.
= ν = \frac{μ_B B}{h}\sqrt{g_x^2l_x^2 + g_y^2l_y^2 + g_z^2l_z^2} || Orientation-dependent resonance
= ΔB = \frac{hν}{μ_B}(\frac{1}{g_z} - \frac{1}{g_x}) || Field spread of the powder pattern
@ lebedev1990 burghaus1992
? Spectra at several fields, which separate g anisotropy from hyperfine structure.
+ High field resolves similar radicals and the principal g values.
- High-field instruments are costly.
- Strain in g broadens lines.
- Small samples are hard to handle.
#triplet-trepr
Intersystem crossing populates the zero-field states selectively. The high-field spectrum then shows absorption and emission before spin–lattice relaxation restores equilibrium.
= H = gμ_B\vec{B}·\vec{S} + D(S_z^2 - \frac{1}{3}S^2) + E(S_x^2 - S_y^2) || Triplet Hamiltonian
= I_{0↔±1} ∝ ±(p_0 - p_{±1}) || Line intensity from the sublevel populations, absorption positive
@ hutchison1958 levanon1975
? Time-resolved, spin-polarized spectrum of a photoexcited triplet, which gives D, E and sublevel populations.
+ Polarization gives strong signals and a mechanism of triplet formation.
+ No lock-in needed.
- Needs a laser and usually a frozen sample.
- Signal decays within microseconds.
#zero-field-odmr
The magnetic dipole interaction of two unpaired electrons splits a triplet without any field. Transitions are detected through the different optical brightness of the sublevels.
= ν = |D| ± |E|, \quad 2|E| || Zero-field transition frequencies
= ν_± = D ± \sqrt{E^2 + (gμ_B B_z/h)^2} || Axial field on an S = 1 centre
@ schmidt1967 gruber1997
? Transition frequencies between triplet sublevels without a magnet, which give D and E.
+ No powder broadening.
+ Optical detection reaches single molecules or centres.
- Works only for systems whose light depends on spin.
- Often needs low temperature.
#spin-pair-edmr
Recombination or transport through a localized state is allowed only for singlet pairs. Resonance converts triplet into singlet character and changes the current by up to several percent, independent of thermal polarization.
= ν_{nut} = ν_1 \quad \text{(one spin)}, \quad 2ν_1 \quad \text{(both)} || Nutation frequencies of weakly coupled pairs
@ lepine1972 kaplan1978 boehme2003
? Change of an electric current when spins are brought into resonance.
+ Detects far fewer spins than normal EPR, and only those that affect the device.
- Signals are small and indirect.
- The recombination mechanism must be modelled.
#cw-endor
Nuclear transitions open an additional relaxation path for a saturated EPR line. The spectrum needs only one pair of lines for each set of equivalent nuclei.
= ν_{ENDOR} = |ν_n ± \frac{A}{2}| || Line positions for S = ½
@ feher1956 hyde1964
? EPR intensity against radio frequency, which gives hyperfine couplings.
+ Far better resolution than EPR: each class of nuclei adds only two lines.
- Needs partial saturation and balanced relaxation rates.
- Intensities do not count nuclei.
#cw-triple
Pumping one nuclear transition changes the intensity of others. The high- or low-frequency partner gains depending on the relative sign of the two couplings.
= sgn(A_1A_2) || Obtained from the opposite intensity changes of the lines ν_n ± A₂/2 while pumping ν_n + A₁/2
@ biehl1975 dinse1974
? ENDOR line intensities while a second nuclear transition is pumped.
+ Gives relative signs of hyperfine couplings.
- Two strong RF fields and high stability are needed.
- Only works where ENDOR works.
#spin-trap-kinetics
Double integration of the EPR signal gives radical concentration. Following it with time separates first-order loss from radical–radical termination.
= \frac{dc}{dt} = -k_1c - 2k_2c^2 || Mixed-order rate law
= c(t) = \frac{k_1c_0}{(k_1 + 2k_2c_0)e^{k_1t} - 2k_2c_0} || Solution
@ janzen1971 fischer2001
? Decay of one EPR line with time, which gives radical lifetimes and rate laws.
+ Selective for radicals and quantitative after calibration.
- Limited by mixing or flash time.
- A trap changes the chemistry and its adducts decay too.
#epr-imaging
A field gradient makes the resonance field depend on position. Each spectrum is a projection convolved with the zero-gradient line, and projections at many angles rebuild the image.
= S(B) = \int ρ(x) f(B - Gx) dx || Projection
= Δx = \frac{ΔB}{G} || Resolution without deconvolution
@ eaton1987 lauterbur1973
? Spatial distribution of radicals, obtained with field gradients.
+ Shows free radicals and oxygen inside samples and small animals.
- Broad lines limit resolution.
- Needs strong gradients and stable radicals.
#parallel-mode
Integer-spin systems can have close-lying doublets split by E even without a field. Mixing of |±m⟩ states makes S_z transitions between them allowed when B₁ is parallel to B₀.
= (hν)^2 = Δ^2 + (g_{eff}μ_B B cosθ)^2, \quad g_{eff} = 2mg || Resonance within a non-Kramers doublet
= I ∝ |⟨+|S_z|-⟩|^2 = \frac{m^2Δ^2}{(hν)^2} || Parallel-mode intensity
@ hendrich1989
? Transitions of integer-spin centres excited with B₁ parallel to B₀.
+ Sees Mn(III), Fe(II) and other centres that are silent in normal EPR.
- Needs a dual-mode resonator and low temperature.
- Line shapes depend on distributions of E.
`);
