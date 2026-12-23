/* Theory, equations and reference keys: continuous-wave EPR and related measurements. */
QSeq.notes(String.raw`
#radical-hyperfine
Each nuclear spin state shifts the electron resonance by a different amount. Equivalent spin-½ nuclei give binomial intensities, and π-radical couplings measure the spin density on the attached carbon.
= B = \frac{hν}{gμ_B} - \sum_k a_k m_{I,k} || First-order line positions
= N_{lines} = \prod_k (2n_kI_k + 1), \quad a_H = Qρ_C || Number of lines and McConnell relation with Q ≈ −2.3 mT
@ mcconnell1956 weissman1953
#power-saturation
At low power the signal is proportional to B₁. When the microwave transition rate exceeds the relaxation rates the populations equalize, and a homogeneous line also broadens.
= I ∝ \frac{B_1}{(1 + γ^2B_1^2T_1T_2)^{n}} || Peak absorption: n = 1 for a homogeneous and ½ for an inhomogeneous line
= Δν = \frac{1}{πT_2}\sqrt{1 + γ^2B_1^2T_1T_2} || Power-broadened homogeneous width
@ portis1953 castner1959 bloch1946
#field-modulation
Modulating the field and detecting in phase gives derivative spectra with low noise. A modulation amplitude above about a third of the linewidth starts to distort the shape.
= S_n(B) = \frac{1}{π}\int_0^{2π} f(B + \frac{B_m}{2}cosφ) cos(nφ) dφ || nth-harmonic lock-in signal for peak-to-peak amplitude B_m
@ hyde1990 wahlquist1961
#rapid-scan
When the field passes resonance in a time shorter than T₂, the magnetization keeps ringing. The linear Bloch response can be deconvolved exactly, and higher B₁ can be used without saturation.
= \sqrt{\frac{1}{γ|dB/dt|}} << T_2 || Condition for rapid passage effects
= D(ω) = \int e^{i γ\dot{B} t^2/2} e^{-iωt} dt || Driving function removed by deconvolution
@ joshi2005 stoner2004
#nitroxide-motion
Tumbling averages the g and hyperfine tensors incompletely. The residual broadening depends on the ¹⁴N state, so the ratio of line heights gives the rotational correlation time.
= \frac{1}{T_2(m)} = A + Bm + Cm^2 || Kivelson line widths, m = −1, 0, +1
= τ_c = \frac{4πη r^3}{3k_B T} || Stokes–Einstein–Debye relation
@ kivelson1960 freed1963
#heisenberg-exchange
Encounters exchange the spin states of two radicals. Hyperfine lines first broaden, then coalesce and finally narrow to one line. Oxygen acts in the same way, which is used for oximetry.
= Δ(1/T_2) = ω_{ex}\frac{N - 1}{N} || Slow-exchange broadening for N equally populated lines
= ω_{ex} = K_{ex}C || Exchange frequency and radical concentration C
@ currin1962 molin1980
#multifrequency
Zeeman splittings grow with field but hyperfine splittings do not. Small g anisotropy is therefore resolved at high field, where the spectrum separates into its principal values.
= ν = \frac{μ_B B}{h}\sqrt{g_x^2l_x^2 + g_y^2l_y^2 + g_z^2l_z^2} || Orientation-dependent resonance
= ΔB = \frac{hν}{μ_B}(\frac{1}{g_z} - \frac{1}{g_x}) || Field spread of the powder pattern
@ lebedev1990 burghaus1992
#triplet-trepr
Intersystem crossing populates the zero-field states selectively. The high-field spectrum then shows absorption and emission before spin–lattice relaxation restores equilibrium.
= H = gμ_B\vec{B}·\vec{S} + D(S_z^2 - \frac{1}{3}S^2) + E(S_x^2 - S_y^2) || Triplet Hamiltonian
= I_{0↔±1} ∝ p_{±1} - p_0 || Line intensity from the sublevel populations
@ hutchison1958 levanon1975
#zero-field-odmr
The magnetic dipole interaction of two unpaired electrons splits a triplet without any field. Transitions are detected through the different optical brightness of the sublevels.
= ν = |D| ± |E|, \quad 2|E| || Zero-field transition frequencies
= ν_± = D ± \sqrt{E^2 + (gμ_B B_z/h)^2} || Axial field on an S = 1 centre
@ schmidt1967 gruber1997
#spin-pair-edmr
Recombination or transport through a localized state is allowed only for singlet pairs. Resonance converts triplet into singlet character and changes the current by up to several percent, independent of thermal polarization.
= ν_{nut} = ν_1 \quad (one\ spin), \quad 2ν_1 \quad (both) || Nutation frequencies of weakly coupled pairs
@ lepine1972 kaplan1978 boehme2003
#cw-endor
Nuclear transitions open an additional relaxation path for a saturated EPR line. The spectrum needs only one pair of lines for each set of equivalent nuclei.
= ν_{ENDOR} = |ν_n ± \frac{A}{2}| || Line positions for S = ½
@ feher1956 hyde1964
#cw-triple
Pumping one nuclear transition changes the intensity of others. The high- or low-frequency partner gains depending on the relative sign of the two couplings.
= sgn(A_1A_2) || Obtained from the opposite intensity changes of the lines ν_n ± A₂/2 while pumping ν_n + A₁/2
@ biehl1975 dinse1974
#spin-trap-kinetics
Double integration of the EPR signal gives radical concentration. Following it with time separates first-order loss from radical–radical termination.
= \frac{dc}{dt} = -k_1c - 2k_2c^2 || Mixed-order rate law
= c(t) = \frac{k_1c_0}{(k_1 + 2k_2c_0)e^{k_1t} - 2k_2c_0} || Solution
@ janzen1971 fischer2001
#epr-imaging
A field gradient makes the resonance field depend on position. Each spectrum is a projection convolved with the zero-gradient line, and projections at many angles rebuild the image.
= S(B) = \int ρ(x) f(B - Gx) dx || Projection
= Δx = \frac{ΔB}{G} || Resolution without deconvolution
@ eaton1987 lauterbur1973
#parallel-mode
Integer-spin systems can have close-lying doublets split by E even without a field. Mixing of |±m⟩ states makes S_z transitions between them allowed when B₁ is parallel to B₀.
= (hν)^2 = Δ^2 + (g_{eff}μ_B B cosθ)^2, \quad g_{eff} = 2mg || Resonance within a non-Kramers doublet
= I ∝ |⟨+|S_z|-⟩|^2 = \frac{m^2Δ^2}{(hν)^2} || Parallel-mode intensity
@ hendrich1989
`);
