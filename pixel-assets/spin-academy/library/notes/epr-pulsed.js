/* Theory, equations and reference keys: pulsed EPR. */
QSeq.notes(String.raw`
#epr-fid
A short pulse excites a bandwidth of about the inverse of its length. Broad lines dephase before the receiver recovers, so Fourier-transform EPR is limited to narrow spectra.
= Δν_{exc} ≈ \frac{1}{t_p} || Excitation bandwidth
= S(t_d) = S_0e^{-t_d/T_2^*} || Signal left after dead time t_d
@ prisner1997
#epr-hahn-echo
Two pulses refocus static field offsets and move the signal beyond the dead time. With finite pulses only spins inside the excitation band take part.
= E(2τ) = E_0 e^{-2τ/T_m} || Echo decay
= E ∝ sinβ_1 sin^2(\frac{β_2}{2}) || Flip-angle dependence for ideal pulses
@ hahn1950 mims1961
#echo-decay
Flip-flops of nearby nuclei and motion change the local field between pulses. The decay shape distinguishes mechanisms: slow noise gives exponents of 2 to 3.
= E(2τ) = E_0 exp[-(\frac{2τ}{T_m})^x] || Stretched exponential
@ mims1961 zecevic1998
#field-swept-echo
Echo intensity follows the absorption spectrum when the field is swept. Relaxation that depends on orientation, for example from libration, changes the shape at long τ.
= I(B, τ) = I_0(B) e^{-2τ/T_m(B)} || Echo-detected spectrum
@ mims1961 dzuba1992
#epr-inversion-recovery
Inversion recovery measures how the electron polarization returns. Spectral diffusion moves saturation within the line and mimics fast relaxation; a long saturating train reduces this.
= S(T) = S_∞[1 - a e^{-T/T_1} - b e^{-(T/T_{SD})^{1/2}}] || Typical fit with spectral diffusion
= P_{eq} = tanh(\frac{gμ_B B}{2k_B T}) || Equilibrium polarization
@ percival1975 eaton2002
#epr-stimulated-echo
The first two pulses write a cosine pattern with period 1/τ on the polarization. Its decay with T measures T₁ and spectral diffusion.
= E(τ,T) = \frac{E_0}{2} e^{-2τ/T_m} e^{-T/T_1} exp[-2πΓτ(1 - e^{-WT})] || Decay with spectral diffusion of half-width Γ and flip rate W
@ hahn1950 mims1961
#instantaneous-diffusion
The refocusing pulse flips spins that are dipolar coupled to the observed one. This shift is not refocused, and the extra decay is proportional to the concentration of flipped spins.
= \frac{1}{T_m} = \frac{1}{T_{m,0}} + \frac{4π^2}{9\sqrt{3}} \frac{μ_0g^2μ_B^2}{4πħ}·C sin^2(\frac{β}{2}) || Klauder–Anderson result; rate refers to exp(−2τ/T_m)
@ klauder1962 raitsimring1979
#epr-cpmg
Repeated refocusing shortens the time in which the nuclear bath can change. Coherence improves as a power of the number of pulses until another process limits it.
= T_2(n) = T_2(1) n^{2/3} || Scaling for a slow Lorentzian (Ornstein–Uhlenbeck) bath
@ delange2010 carr1954 du2009
#peanut
The phase reversal in the long pulse makes a rotary echo, so B₁ inhomogeneity is refocused. The nutation spectrum becomes much narrower than in a simple nutation experiment.
= V(t) ∝ cos[ω_1(T - 2t)] || Echo as the phase inversion time t moves through a pulse of length T
@ stoll1998
#transient-nutation
The matrix element of S_x depends on S and m. Nutation frequencies therefore identify the spin multiplicity and transition even when spectra overlap.
= ω_{nut} = ω_1\sqrt{S(S+1) - m(m+1)} || Selective transition m → m + 1, strong zero-field splitting
= ω_{nut} = (S + \frac{1}{2})ω_1 || Central transition of a half-integer spin
@ isoya1990 astashkin1990
#eldor
Two frequencies probe different parts of the spectrum. Pumping one hyperfine line lowers another when nuclear relaxation or exchange links them.
= R = \frac{S_{off} - S_{on}}{S_{off}} || ELDOR reduction factor
= R(T) ∝ e^{-T/T_1}(1 - e^{-2WT}) || Two-line model with cross-relaxation rate W
@ hyde1968
#secsy
Three coherent pulses cover the full nitroxide spectrum. Cross peaks after the mixing time show spin exchange between all lines and nuclear flips between adjacent ones.
= S(ω_1, ω_2) = \sum_{ij} L_i(ω_1)[e^{-\mathbf{W}T_m}]_{ij}L_j(ω_2) || Two-dimensional exchange spectrum with rate matrix W
@ gorcester1986
#chirp-echo
Spins with different offsets are excited at different times. A refocusing sweep with half the length of the excitation at equal bandwidth cancels the quadratic phase.
= φ(Ω) ∝ \frac{Ω^2}{2}(\frac{1}{k_1} - \frac{2}{k_2}), \quad t_1 = 2t_2 || Phase vanishes when the second sweep rate is twice the first
= Q = \frac{ω_1^2}{2π|k|} || Adiabaticity for sweep rate k in Hz/s; Q ≳ 5 for refocusing
@ bohlen1993 doll2014
#spin-lock-epr
The locking pulse holds magnetization along the effective field. The decay is sensitive to fluctuations at the nutation frequency.
= M(t) = M_0\frac{ω_1^2}{ω_1^2 + Ω^2} e^{-t/T_{1ρ}} || Locked component detected along the lock axis at offset Ω
@ redfield1955
#triplet-echo-nutation
After a laser flash the echo intensity follows the population difference of two triplet sublevels. It may invert sign as sublevels decay at different rates.
= I(t) ∝ p_0(t) - p_{±1}(t) || Echo-detected polarization
= \frac{d\mathbf{p}}{dt} = -(\mathbf{K} + \mathbf{W})\mathbf{p} || Decay K and spin–lattice relaxation W
@ levanon1975 schmidt1967
`);
