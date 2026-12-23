/* Theory, equations and reference keys: polarization transfer, coupling, exchange and relaxation. */
QSeq.notes(String.raw`
#j-echo
A 180° pulse on one spin of a heteronuclear pair refocuses its shift but also its coupling. Pulsing both spins, or having a homonuclear pair, keeps the coupling active and the echo is modulated by J.
= E(2τ) = cos(2πJτ) e^{-2τ/T_2} || Echo of a doublet with coupling active for the full time 2τ
@ hahn1952
#inept
Coupling evolution turns in-phase ¹H magnetization into antiphase order, and simultaneous 90° pulses pass it to the less sensitive nucleus. The gain is the ratio of the magnetogyric ratios.
= I_z → 2I_y S_z → 2I_z S_y, \quad τ = \frac{1}{4J} || Transfer pathway with a delay of 2τ = 1/(2J)
= \frac{S_{INEPT}}{S_{eq}} = \frac{γ_I}{γ_S} sin(2πJτ) || Enhancement over the equilibrium S signal
@ morris1979
#refocused-inept
A second echo period converts antiphase S magnetization into in-phase signal, which allows decoupling. The best delay depends on the number of attached protons.
= I(θ) = n sinθ cos^{n-1}θ, \quad θ = πJΔ || Transfer for an SI_n group with refocusing delay Δ
@ burum1980 morris1979
#dept
Heteronuclear multiple-quantum coherence is converted to S signal by a proton pulse of angle θ. Combining spectra at 45°, 90° and 135° separates CH, CH₂ and CH₃.
= I_{CH} ∝ sinθ, \quad I_{CH_2} ∝ sin2θ, \quad I_{CH_3} ∝ \frac{3}{4}(sinθ + sin3θ) || Dependence on editing angle (equal to n sinθ cosⁿ⁻¹θ)
@ doddrell1982
#apt
A spin echo with ¹H decoupling during half of it encodes the number of attached protons in the sign of the ¹³C signal.
= I_n = cos^n(πJτ) || Signal of CH_n for coupling evolution time τ
= τ = \frac{1}{J}: \quad C, CH_2 (+), \quad CH, CH_3 (-) || Phases at the usual delay
@ patt1982
#bird
The cluster inverts protons bound to ¹³C but leaves protons on ¹²C unchanged, or the reverse, depending on phase. The coupling acts as a filter.
= 90_x - \frac{1}{2J} - 180_x(H,C) - \frac{1}{2J} - 90_{-x} || BIRD element
@ garbow1982
#inadequate-1d
Pairs of adjacent ¹³C nuclei are selected by exciting double-quantum coherence. Isolated ¹³C, about 90 times more abundant in signal, is removed by phase cycling.
= I_{1z} + I_{2z} → 2I_{1y}I_{2x} + 2I_{1x}I_{2y}, \quad 2τ = \frac{1}{2J_{CC}} || Double-quantum excitation
= η_{DQ} = |sin(2πJτ)| || Excitation efficiency
@ bax1980
#ab-spectrum
When the coupling is comparable with the shift difference, the product functions αβ and βα mix. Inner lines grow and outer lines shrink, and the line positions no longer give the shifts directly.
= C = \sqrt{Δν^2 + J^2} || Separation of the doublet centres
= I_{outer, inner} = 1 ∓ \frac{J}{C} || Relative intensities (roof effect)
@ corio1960
#coupled-protons
All shifts and couplings of the protons enter one Hamiltonian, which is diagonalized without approximation. The lines are the energy differences between states whose total projection differs by one. First-order multiplets appear only when every shift difference is much larger than the coupling. Protons with the same shift but different couplings to a third spin are magnetically inequivalent and give extra lines.
= H = \sum_k ν_k I_{kz} + \sum_{j<k} J_{jk} \mathbf{I}_j·\mathbf{I}_k || Hamiltonian in Hz for n protons with 2ⁿ states
= I_{ab} ∝ |⟨a|F_+|b⟩|^2, \quad F_+ = \sum_k (I_{kx} + iI_{ky}) || Intensity of the line at the energy difference of states a and b
= s(t) = \sum_{ab} I_{ab} e^{2πiν_{ab}t} e^{-πΔt} || Free induction decay for a linewidth Δ
= \frac{\sum I_{ab}ν_{ab}}{\sum I_{ab}} = \frac{1}{n} \sum_k ν_k || The centre of gravity does not depend on the couplings
@ corio1960 castellano1964 hogben2011
#decoupling
Repeated inversion of the coupled spin averages the J interaction. Off resonance, a residual splitting remains; phase-cycled supercycles such as WALTZ make it small over a wide bandwidth.
= J_{res} ≈ J \frac{|Δν|}{\sqrt{Δν^2 + ν_2^2}} || Residual splitting for continuous-wave decoupling at offset Δν (field strong compared with J)
@ shaka1983 anderson1962
#noe-steady
Saturating one spin changes the population of a dipolar-coupled neighbour through cross relaxation. The effect is positive for fast tumbling and reaches −1 for slowly tumbling molecules.
= η = \frac{γ_S}{γ_I} \frac{W_2 - W_0}{W_0 + 2W_1 + W_2} || Fractional enhancement of I on saturating S
= η_{max} = \frac{1}{2} (ωτ_c << 1), \quad -1 (ωτ_c >> 1) || Homonuclear limits; the null is at ωτ_c = 1.12
@ solomon1955 overhauser1953
#noe-transient
After selective inversion the disturbance passes to neighbours and then decays. The initial slope gives the cross-relaxation rate and hence the distance.
= \frac{dΔI_z}{dt} = -ρ_I ΔI_z - σ ΔS_z || Solomon equations
= σ = \frac{1}{10} (\frac{μ_0}{4π})^2 \frac{γ^4 ħ^2}{r^6} [6J(2ω) - J(0)], \quad J(ω) = \frac{τ_c}{1 + ω^2 τ_c^2} || Homonuclear cross-relaxation rate
@ solomon1955 macura1980
#std-nmr
Saturating the protein spreads through the bound ligand and is carried into solution when it leaves. Ligand protons in closest contact show the largest difference signal.
= A_{STD} = \frac{I_0 - I_{sat}}{I_0} · \frac{[L]_T}{[P]_T} || Amplification factor
= A_{STD} = \frac{α_{STD} [L]}{K_D + [L]} || Binding isotherm from initial rates
@ mayer1999
#exchange-lineshape
Exchange between two sites interrupts precession. Slow exchange broadens both lines, they merge at coalescence and fast exchange leaves one averaged line.
= \frac{dM}{dt} = (iΩ - R + K) M || Bloch–McConnell equations in matrix form
= k_c = \frac{π Δν}{\sqrt{2}} || Coalescence for equal populations
@ mcconnell1958 gutowsky1956
#cpmg-dispersion
Exchange with an invisible state adds to transverse relaxation. Closer refocusing pulses suppress this contribution, and the dependence yields rates, populations and shift differences.
= R_{2,eff} = R_2^0 + \frac{p_a p_b Δω^2}{k_{ex}} [1 - \frac{4ν_{CP}}{k_{ex}} tanh(\frac{k_{ex}}{4ν_{CP}})] || Luz–Meiboom equation for fast exchange, ν_{CP} = 1/(2τ_{CP})
@ luz1963 carver1972
#cest
A weak field at the frequency of a sparse state saturates it, and exchange carries the loss to the visible state. The profile against offset reveals the shift of the hidden state.
= \frac{I}{I_0} = \frac{M_z(T_{ex}, Δω)}{M_z(0)} || Profile from numerical Bloch–McConnell propagation
= MTR = k_{ex} p_b α T_{1w} (1 - e^{-T/T_{1w}}) || Weak-saturation approximation with labelling efficiency α
@ ward2000 vallurupalli2012
#r1rho-dispersion
Spin locking at variable strength and offset quenches exchange broadening. On resonance the exchange contribution falls as a Lorentzian in the effective field.
= R_{1ρ} = R_1 cos^2θ + sin^2θ (R_2^0 + \frac{p_a p_b Δω^2 k_{ex}}{k_{ex}^2 + ω_{eff}^2}) || Fast-exchange or skewed-population approximation
@ palmer2001 trott2002
#hetnoe-relaxation
Backbone ¹⁵N relaxation is caused by the N–H dipole and ¹⁵N shift anisotropy. Rates R₁, R₂ and the ¹H–¹⁵N NOE sample the spectral density of bond motion.
= R_1 = \frac{d^2}{4}[J(ω_H - ω_N) + 3J(ω_N) + 6J(ω_H + ω_N)] + c^2 J(ω_N) || Longitudinal rate with d = μ₀ħγ_Hγ_N/(4πr³), c = ω_NΔσ/√3
= J(ω) = \frac{2}{5} [\frac{S^2 τ_m}{1 + ω^2τ_m^2} + \frac{(1 - S^2) τ}{1 + ω^2 τ^2}] || Lipari–Szabo spectral density, 1/τ = 1/τ_m + 1/τ_e
@ lipari1982 kay1989
#pre
The large magnetic moment of a spin label speeds up nuclear relaxation. The strong inverse-sixth-power dependence reports distances up to about 25 Å and transient contacts.
= Γ_2 = \frac{1}{15}(\frac{μ_0}{4π})^2 \frac{γ_I^2 g^2 μ_B^2 S(S+1)}{r^6} (4τ_c + \frac{3τ_c}{1 + ω_H^2 τ_c^2}) || Solomon–Bloembergen transverse enhancement
@ battiste2000 clore2009 solomon1955
`);
