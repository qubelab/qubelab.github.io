/* Theory, equations and reference keys: two-dimensional NMR. */
QSeq.notes(String.raw`
#cosy
The second 90° pulse transfers antiphase coherence between coupled spins. Cross peaks at (Ω₁, Ω₂) prove a resolved scalar coupling and have antiphase structure.
= I_{1x} → cos(Ω_1 t_1) cos(πJt_1) I_{1x} + cos(Ω_1 t_1) sin(πJt_1) 2I_{1y}I_{2z} + … || Evolution during t₁
= 2I_{1y}I_{2z} → -2I_{1z}I_{2y} || Coherence transfer by the mixing pulse
@ aue1976
? Cross-peaks between spins that share a J coupling, usually protons two or three bonds apart.
+ Fast, robust and needs no labelling.
+ Usually the first 2D experiment.
- Broad diagonal hides nearby cross-peaks.
- Magnitude mode lowers resolution.
- Antiphase peaks cancel for broad lines.
#cosy-45
A 45° mixing pulse restricts transfer between unconnected transitions. Diagonal peaks shrink and the tilt of cross peaks shows whether couplings have equal or opposite signs.
= \frac{I_{connected}}{I_{unconnected}} = cot^2(\frac{β}{2}) || Ratio of cross-peak components, 5.8 for β = 45°
@ bax1981
? COSY cross-peaks with a slimmer diagonal and a tilt that shows relative signs of couplings.
+ Less crowded diagonal.
+ Distinguishes geminal from vicinal couplings.
- Slightly less sensitive than COSY-90.
- Still in magnitude mode.
#dqf-cosy
A double-quantum filter removes signals of uncoupled spins such as solvent. Diagonal peaks become antiphase and nearly absorptive, so cross peaks near the diagonal are visible.
= 2I_{1y}I_{2x} = \frac{1}{2}[(2I_{1y}I_{2x} + 2I_{1x}I_{2y}) + (2I_{1y}I_{2x} - 2I_{1x}I_{2y})] || Only the double-quantum half passes the filter
@ piantini1982 rance1983
? Phase-sensitive J correlations with singlets and solvent removed.
+ High resolution, clean diagonal and readable multiplets for coupling constants.
- Half the sensitivity of COSY.
- Antiphase peaks cancel in large molecules.
#ecosy
Combining multiple-quantum-filtered spectra leaves only connected transitions in the cross peak. A small coupling can then be read as a displacement, even below the linewidth.
= Δν_{F_2} = J_{23} \quad\text{at}\quad Δν_{F_1} = J_{13} || Displacement of multiplet components caused by the passive spin 3
@ griesinger1985
? Displacement of cross-peak components, which gives passive J couplings.
+ Accurate couplings even when they are smaller than the line width.
- Needs a third spin coupled to both active spins.
- Combining several filtered data sets costs time.
#mqf-cosy
A p-quantum filter passes only spin systems with at least p mutually coupled spins. Phase cycling in steps of 360°/2p selects the order.
= Δφ = \frac{360°}{2p} || Phase increment for selecting order ±p
@ piantini1982 griesinger1985
? Correlations of spins that belong to a coupled group of at least three.
+ Strong simplification: isolated spins and simple pairs disappear.
- Low sensitivity, falling with filter order.
- Some allowed peaks also vanish because of small couplings.
#tocsy
A multiple-pulse spin lock removes shift differences and leaves the strong-coupling Hamiltonian. In-phase magnetization then spreads through the whole coupled network.
= H_{iso} = 2πJ \vec{I}_1·\vec{I}_2 || Average Hamiltonian during isotropic mixing (rad/s)
= I_{1x} → I_{1x} \frac{1 + cos 2πJτ}{2} + I_{2x} \frac{1 - cos 2πJτ}{2} + … || Transfer in a two-spin system
@ braunschweiler1983 bax1985
? Correlations among all protons of one coupled network, such as an amino acid or a sugar.
+ Identifies whole spin systems.
+ In-phase peaks give good sensitivity.
- Does not show which spins are direct neighbours.
- ROE artefacts.
- The long spin lock heats the sample.
#jres
A spin echo during t₁ keeps homonuclear couplings but refocuses shifts. After a 45° shear, multiplets lie along one axis and shifts along the other.
= s(t_1, t_2) = cos(πJt_1) e^{iΩt_2} cos(πJt_2) || Signal of a weakly coupled doublet
@ aue1976b
? J couplings in one dimension and chemical shifts in the other.
+ Separates overlapping multiplets.
+ The projection resembles a decoupled proton spectrum.
- Strong coupling creates artefacts.
- Twisted peak shapes require magnitude mode.
#inadequate-2d
Double-quantum coherence evolves at the sum of the two shifts during t₁. Bonded pairs share one double-quantum frequency, so the carbon skeleton can be traced.
= ω_{DQ} = Ω_1 + Ω_2 || Frequency in the indirect dimension relative to the carrier
@ bax1981b
? Carbon–carbon connectivity through shared double-quantum frequencies.
+ Traces the whole carbon skeleton directly, without a diagonal.
- Extremely insensitive at natural abundance.
- Needs a large sample or ¹³C labelling.
#zq-dq
Multiple-quantum coherences cannot be observed directly, so they evolve in t₁ and are converted to signal. Zero-quantum lines are insensitive to field inhomogeneity while double-quantum lines are twice as sensitive.
= ω_{ZQ} = Ω_1 - Ω_2, \quad ω_{DQ} = Ω_1 + Ω_2 || Multiple-quantum frequencies
@ aue1976 wokaun1977
? Frequencies of zero- and double-quantum coherences, which are differences and sums of shifts.
+ Zero-quantum lines are immune to field inhomogeneity.
+ No diagonal in the double-quantum map.
- Invisible during evolution, so always 2D and slow.
- Excitation depends on J.
#noesy
Longitudinal magnetization labelled with its frequency exchanges between nearby protons by cross relaxation during the mixing time. Cross-peak intensity initially grows as r⁻⁶.
= \mathbf{I}(τ_m) = e^{-\mathbf{R}τ_m} \mathbf{I}(0) || Peak matrix from the relaxation matrix R
= \frac{r_{ij}}{r_{ref}} = (\frac{σ_{ref}}{σ_{ij}})^{1/6} || Distance calibration in the initial-rate regime
@ jeener1979 macura1980 kumar1980
? Cross-peaks between protons closer than about 5 Å, through cross-relaxation.
+ Main source of distance information for 3D structures in solution.
- Peaks vanish for medium-sized molecules.
- Spin diffusion at long mixing.
- Exchange gives look-alike peaks.
#roesy
Cross relaxation in a spin lock is always positive, so molecules near the NOE null still give cross peaks. Exchange peaks have the opposite sign.
= σ_{ROE} = \frac{1}{10}(\frac{μ_0}{4π})^2 \frac{γ^4ħ^2}{r^6}[2J(0) + 3J(ω)], \quad J(ω) = \frac{τ_c}{1 + ω^2τ_c^2} || Rotating-frame cross-relaxation rate
@ bothnerby1984
? Cross-peaks between close protons through cross-relaxation in the rotating frame.
+ Works for every molecular size.
+ The sign separates ROE, exchange and spin diffusion.
- Weaker than NOESY for large molecules.
- TOCSY transfer must be suppressed.
- Depends on offset.
#exsy
The NOESY sequence also maps chemical exchange. For two sites the ratio of cross and diagonal peaks gives the rate directly.
= \frac{I_{cross}}{I_{diag}} = tanh(kτ_m) || Symmetric two-site exchange with forward rate k and equal T₁
@ jeener1979 perrin1990
? Cross-peaks between sites that exchange chemically, which give rate constants.
+ Maps complete exchange networks and gives forward and backward rates.
- Limited to slow exchange with separate lines.
- NOE peaks can interfere.
#hsqc
INEPT transfers ¹H polarization to ¹³C or ¹⁵N, whose shift evolves as single-quantum coherence. A reverse INEPT brings the signal back to ¹H for sensitive detection.
= I_z → 2I_zS_y → cos(Ω_S t_1) 2I_zS_y → cos(Ω_S t_1) I_x || Coherence pathway
= S/N ∝ γ_{exc} γ_{det}^{3/2} || Sensitivity advantage of proton excitation and detection
@ bodenhausen1980
? One-bond correlations between protons and ¹³C or ¹⁵N.
+ High sensitivity through ¹H detection.
+ A fingerprint of the molecule with good resolution.
- Quaternary carbons are missing.
- Many pulses make it sensitive to calibration.
- Needs decoupling power.
#hsqc-edited
An extra echo of length 1/J before t₂ inverts groups with an odd number of couplings relative to CH₂. One spectrum then distinguishes CH and CH₃ from CH₂.
= I_n ∝ cos^{n-1}(πJΔ), \quad Δ = \frac{1}{J} || Sign of CH_n correlations: CH and CH₃ positive, CH₂ negative
@ willker1993
? One-bond correlations with CH₂ peaks opposite in sign to CH and CH₃.
+ Combines HSQC and DEPT information in one experiment.
- Longer than HSQC, so some signal is lost.
- Peaks of opposite sign can cancel when they overlap.
#hmqc
Heteronuclear multiple-quantum coherence evolves during t₁. Fewer pulses are needed than in HSQC, but homonuclear ¹H couplings broaden the indirect dimension.
= 2I_xS_y → cos(Ω_S t_1) 2I_xS_y || Proton shift is refocused by the central 180° pulse
@ mueller1979 bax1983
? One-bond correlations through multiple-quantum coherence.
+ Few pulses, so robust.
+ Useful for very fast acquisition and for methyl groups in large proteins.
- Proton couplings broaden the indirect dimension.
- Lower resolution than HSQC.
#hmbc
A long delay selects small couplings over two and three bonds, and a low-pass filter suppresses one-bond peaks. Peaks are recorded in mixed phase or magnitude.
= I ∝ sin(π\,^nJ_{CH} Δ) e^{-Δ/T_2} || Transfer amplitude for long-range coupling and delay Δ of 50–100 ms
@ bax1986
? Correlations over two or three bonds between protons and carbons.
+ Connects fragments across quaternary carbons and heteroatoms.
- Two- and three-bond peaks look alike.
- Some are missing when J is small.
- One-bond peaks leak through.
#hetcor-solution
Proton shifts evolve first and the polarization is then moved to ¹³C, which is detected. Resolution in the carbon dimension is high but sensitivity is lower than with ¹H detection.
= I_z → cos(Ω_I t_1) 2I_zS_z → cos(Ω_I t_1) S_x e^{iΩ_S t_2} || Coherence pathway
@ maudsley1977 bodenhausen1977
? Carbon–proton correlations detected on carbon.
+ Best resolution in the carbon dimension.
+ Avoids the strong proton solvent signal.
- Much less sensitive than ¹H-detected HSQC.
#hsqc-tocsy
A TOCSY step after HSQC spreads each correlation along the proton spin system. Overlapped spectra are separated by the carbon shift.
= Ω_C → Ω_{H,1} → Ω_{H,1}, Ω_{H,2}, … || Frequencies correlated
@ lerner1986 braunschweiler1983
? All protons of a spin system, spread out by the shift of each attached carbon.
+ Resolves overlapping proton networks through carbon shifts.
- Less sensitive than HSQC.
- Direct and relayed peaks need editing to be told apart.
#hoesy
Dipolar cross relaxation between unlike nuclei such as ¹H and ¹⁹F or ⁷Li reports proximity, for example ion pairing and solvation.
= σ_{IS} = \frac{1}{10}(\frac{μ_0}{4π})^2 \frac{γ_I^2γ_S^2ħ^2}{r^6}[6J(ω_I + ω_S) - J(ω_I - ω_S)] || Heteronuclear cross-relaxation rate
@ rinaldi1983
? Through-space contacts between two different nuclei, for example ¹H and ¹⁹F or ⁷Li.
+ Reveals ion pairs and solvation without a chemical bond.
- Weak effect and long mixing times.
- Depends strongly on the tumbling rate and γ.
#pure-shift
A small part of the spins, selected by a weak gradient and soft pulse, is refocused separately from the rest. Homonuclear couplings are refocused at the centre of each data chunk.
= 90° - \frac{t_1}{2} - 180° - 180°_{sel} - \frac{t_1}{2} || Zangger–Sterk element
= \frac{S}{S_0} ≈ \frac{Δν_{sel}}{G_z L γ/2π} || Sensitivity cost of slice selection over sample length L
@ zangger1997
? A proton spectrum without homonuclear splittings.
+ One line per proton gives resolution comparable to a much higher field.
- Keeps only about 1–10 % of the signal.
- Strong coupling leaves artefacts.
#nus
Only part of the indirect time points is measured. The spectrum is found by assuming that it is sparse; random sampling turns aliases into noise-like artefacts that iteration removes.
= min_x ∥x∥_1 \quad\text{subject to}\quad ∥F_u^{-1}x - y∥_2 ≤ ε || Compressed-sensing reconstruction
@ kazimierczuk2011 hyberts2012
? A multidimensional spectrum reconstructed from a subset of the usual increments.
+ Saves time or allows higher resolution in the same time.
- Reconstruction can distort weak peaks and intensities.
- Many strong peaks need more samples.
`);
