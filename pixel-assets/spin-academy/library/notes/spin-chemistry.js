/* Theory, equations and reference keys: spin chemistry. */
QSeq.notes(String.raw`
#mary
A pair of radicals is born with correlated electron spins. Hyperfine coupling mixes singlet and triplet states, and a field larger than this coupling removes T₊ and T₋ from the mixing. Yields change because only singlet pairs recombine to the ground state.
= Φ_S = k\int_0^∞Tr[P_Sρ(t)]e^{-kt}dt || Singlet yield for equal recombination and escape rates
= B_{1/2} ≈ \frac{2(B_1^2 + B_2^2)}{B_1 + B_2}, \quad B_i = \sqrt{\sum_ka_{ik}^2I_k(I_k + 1)} || Weller estimate of the half-field
@ steiner1989 weller1983 schulten1978
? Reaction yield against magnetic field, which shows hyperfine and exchange couplings of a radical pair.
+ Simple equipment.
+ Proves a radical-pair mechanism.
- Broad curves carry little detail.
- Effects are often only a few percent.
#low-field-effect
At zero field the total spin is conserved and limits the mixing. A very weak field lifts this restriction and opens extra coherent channels, so the yield first moves opposite to the high-field direction.
= \frac{gμ_B B}{h}·\frac{1}{k} ≳ 1 || The lifetime must allow the weak-field precession to develop
@ timmel1998 brocklehurst1996
? Small yield change of opposite sign at fields below the hyperfine coupling.
+ Shows long-lived pairs and is relevant to weak environmental fields.
- Very small.
- Vanishes for short lifetimes or fast relaxation.
#time-resolved-mfe
Ionization creates singlet-correlated ion pairs at a defined time. Their recombination fluorescence follows the singlet population, which oscillates at hyperfine and Δg frequencies. The ratio with and without field removes the kinetics.
= ρ_{SS}(t) = \frac{1}{4} + \frac{1}{4}e^{-t/T_1} + \frac{1}{2}e^{-t/T_2}cos(\frac{Δgμ_B B}{ħ}t) || High field without hyperfine coupling
= \frac{I_B(t)}{I_0(t)} = \frac{θρ_{SS}^B + \frac{1}{4}(1 - θ)}{θρ_{SS}^0 + \frac{1}{4}(1 - θ)} || Ratio for a fraction θ of correlated pairs
@ bagryansky2007 klein1977 brocklehurst1976
? Ratio of recombination light with and without field against time.
+ Sees coherent beats and separates spin from chemical kinetics.
- Needs nanosecond excitation and fluorescent products.
- Small signals.
#transient-absorption-mfe
Radicals are followed by their absorption after a flash. Field on and off curves separate as long as the pair stays correlated, and the difference that remains is the change in free-radical yield.
= ΔΔA(t) = ΔA(t,B) - ΔA(t,0) || Field-induced difference signal
= \frac{dρ}{dt} = -\frac{i}{ħ}[H,ρ] - \frac{k_S}{2}\{P_S,ρ\} - k_eρ || Spin-selective kinetics (Haberkorn form)
@ haberkorn1976 maeda2012 woodward2002
? Radical concentration after a flash, with field on and off.
+ Follows the radicals themselves and gives lifetimes.
- Overlapping absorption of several species.
- Small differences need many flashes.
#field-switching
A field applied after a delay acts only on pairs that are still alive and correlated. The yield as a function of delay therefore maps the pair population.
= Φ(t_s) = k_S\int_0^{t_s}Tr[P_Sρ_1]dt + k_S\int_{t_s}^∞Tr[P_Sρ_2]dt || Yield with evolution under field 1, then field 2
@ suzuki2005 rodgers2007b
? Yield against the time at which the field is switched.
+ Tells how long spin correlation lasts, apart from chemistry.
- Needs fast-rising field pulses.
- Electrical interference.
#delta-g-mechanism
In fields of several tesla the difference of Zeeman frequencies becomes the main source of S–T₀ mixing. It raises mixing with field and opposes the hyperfine effect.
= ω_{ST_0} = \frac{1}{2ħ}[Δgμ_B B + \sum_ia_{1i}m_i - \sum_ja_{2j}m_j] || S–T₀ matrix element (a in energy units)
= ΔΦ ∝ \sqrt{B} || Diffusive pairs with Δg mixing
@ steiner1989 brocklehurst1976
? Yield change at fields of tesla, which reveals the difference of g factors.
+ Separates Δg from hyperfine mixing by its field dependence.
- Needs high fields.
- Competes with relaxation effects.
#relaxation-mechanism
In micelles and linked pairs the radicals live for microseconds. T₊ and T₋ are isolated by the field and decay only after relaxation to S and T₀, so the lifetime grows with field.
= \frac{1}{T_{1}} ≈ γ^2⟨B_{loc}^2⟩\frac{2τ_c}{1 + (γBτ_c)^2} || Relaxation by fluctuating local fields (order-unity prefactor depends on the model)
@ hayashi1984 steiner1989
? Decay rates of long-lived pairs against field, which give spin relaxation.
+ Large effects, up to a severalfold longer lifetime in micelles.
- Several relaxation mechanisms overlap and need modelling.
#j-resonance
Exchange separates singlet and triplet by 2J. A field shifts one triplet level until it crosses the singlet, and hyperfine coupling then mixes them. The position of the resonance measures J.
= gμ_B B_{res} = 2|J| || S–T_± crossing with E(S) − E(T₀) = 2J
= k_{ST_±}(B) ∝ \frac{1}{(2J ∓ gμ_B B)^2 + Γ^2} || Resonant mixing with width Γ
@ weiss2004 closs1973 klein2015
? The field at which the yield peaks, which gives 2J of a linked pair.
+ Direct measure of electronic coupling along a bridge.
- A distribution of J broadens the peak.
- Needs J of accessible size.
#rydmr
Microwaves connect T₀ with T₊ and T₋ and thereby change the yield. The spectrum of pairs too short-lived for EPR is found through optical or product detection. A strong field locks the spins and stops S–T₀ mixing.
= H_{rot} = \sum_{i=1,2}[(ω_i - ω)S_{iz} + ω_1S_{ix}] + … || Rotating-frame Hamiltonian
@ frankevich1977 bowman1981 hoff1981
? Yield against field or frequency with strong microwaves, which gives the EPR spectrum of short-lived pairs.
+ Detects pairs that live only nanoseconds, with optical sensitivity.
- Strong microwaves broaden lines.
- Only spin-correlated pairs are seen.
#pulsed-rydmr
A short pulse exchanges T₀ and T± population at a chosen time. It works best when it turns both spins by 90°; after 180°, T₀ is back where it was and T₊ and T₋ have only traded places. The response against pulse delay follows the pair and separates spin relaxation from recombination.
= ΔΦ(t) = Tr\{X[Uρ(t)U^† - ρ(t)]\} || Yield change, X being the adjoint yield operator and U the pulse
@ hoff1981 araki2000
? Yield change against the delay of a microwave pulse, which gives pair kinetics.
+ Follows lifetime and relaxation of the pair in time.
- Needs intense short pulses synchronized with a laser.
#rf-magnetic-field-effect
Zero-field hyperfine levels are connected by radiofrequency fields. Yield changes occur near hyperfine frequencies and, in a weak static field, depend on the angle between the two fields.
= H(t) = \sum_iS_i·A_i·I_i + γ_e(\vec{B}_0 + \vec{B}_1cosωt)·(\vec{S}_1 + \vec{S}_2) || Time-dependent Hamiltonian
= ν = |a| || Zero-field transition for one spin-½ nucleus
@ woodward2001 henbest2004 ritz2004
? Yield change against radio frequency in weak static field.
+ Diagnostic test for a radical pair.
+ Probes its hyperfine structure.
- Very small effects.
- Strays, heating and artefacts must be excluded.
#compass-anisotropy
Anisotropic hyperfine fields give a preferred molecular axis. The yield then depends on the axis angle to the Earth's field but not on its polarity, as observed for bird orientation.
= Φ_S(θ) = Φ_S(π - θ) || Inversion symmetry: an inclination compass
@ schulten1978b ritz2000 maeda2008 hore2016
? Yield against field direction.
+ Tests whether a pair could act as a chemical compass.
- Tiny effect in real systems.
- Needs oriented molecules and long coherence.
#magnetic-isotope-effect
Nuclear magnetic moments speed up intersystem crossing in the pair. Triplet-born pairs with ¹³C recombine more often, so the starting ketone becomes enriched while escape products are depleted.
= S = \frac{k_{12}}{k_{13}} = \frac{1 - Φ_{12}}{1 - Φ_{13}} || Separation factor from recombination yields Φ
= \frac{R_f}{R_0} = (1 - F)^{\frac{1}{S} - 1} || Rayleigh enrichment at conversion F (trace isotope)
@ turro1978 buchachenko2001
? Isotope ratio of products from magnetic and non-magnetic nuclei.
+ Can separate isotopes far better than mass effects and proves a radical pair.
- Works only for suitable reactions and cage lifetimes.
#viscosity-cage-effect
The pair must separate to a distance where exchange is negligible, mix, and meet again. Low viscosity lets radicals escape too early, and very high viscosity keeps them in contact.
= k_{esc} ∝ D ∝ \frac{k_B T}{η} || Escape and diffusion
= Φ_{cage} = \frac{k_S⟨P_S⟩}{k_S⟨P_S⟩ + k_{esc}} || Competition in an exponential model
@ steiner1989 turro1978
? Field effect against viscosity, which reveals cage lifetime and diffusion.
+ Easy to vary.
+ Separates geminate from free pairs.
- Viscosity also changes relaxation and chemistry.
#reaction-zeno
Recombination both removes singlet pairs and destroys S–T coherence. When it is much faster than mixing, the conversion rate falls as the recombination rate rises.
= k_{eff} ≈ \frac{4V^2/ħ^2}{k_S} || Slow conversion for k_S ≫ V/ħ, with matrix element V
@ haberkorn1976 jones2010 kominis2009
? Yields against the singlet recombination rate.
+ Shows when the reaction itself controls the spin motion.
- Rates are hard to change without altering the molecule.
- Details depend on the reaction model.
#radical-scavenging
A third radical reacts with one partner only when the two form a singlet. This removes pairs spin-selectively and can amplify the effect of a weak field.
= \frac{dρ}{dt} = -\frac{i}{ħ}[H,ρ] - \frac{k_S}{2}\{P_S^{AB},ρ\} - \frac{k_X}{2}\{P_S^{BC},ρ\} - k_eρ || Three-radical equation of motion
@ letuta2015 kattnig2017
? Yields and field effect against scavenger concentration.
+ Shows the role of a third radical and may enlarge the effect.
- Adds side reactions.
- Many unknown rates.
#cidnp-net
S–T₀ mixing is faster for one nuclear spin state, so that state is sorted into recombination products and the other into escape products. NMR lines of the products appear in enhanced absorption or emission.
= Γ_n = μ·ε·sgn(Δg)·sgn(a) || Kaptein rule: + absorption, − emission; μ = + for triplet or free pairs, ε = + for recombination
= Q_± = \frac{1}{2ħ}(Δgμ_B B_0 ± \frac{a}{2}) || Mixing frequency for the two nuclear states
@ kaptein1971 closs1969 kaptein1969 bargon1967
? NMR lines of products in enhanced absorption or emission, which give signs of g and A differences.
+ Proves radical-pair reactions even with unseen radicals.
+ Large enhancement.
- Only semi-quantitative.
- Signs depend on several factors at once.
#cidnp-multiplet
For equal g factors mixing depends on the product of two hyperfine couplings. Spins become correlated rather than polarized and multiplets show emission in one half and absorption in the other.
= Γ_m = μ·ε·sgn(a_i)·sgn(a_j)·sgn(J_{ij})·σ_{ij} || + gives E/A, − gives A/E; σ = + if both nuclei are in the same radical
@ kaptein1971
? Up–down patterns inside multiplets of the products.
+ Reveals pairs with equal g factors.
- Vanishes with a 90° pulse.
- Use small flip angles.
#time-resolved-cidnp
Geminate polarization is complete within nanoseconds. Later, escaped radicals carry the opposite polarization back to the products, while random encounters add more and relaxation removes some.
= \frac{dR}{dt} = -k_tR^2 || Radical termination
= \frac{dP_R}{dt} = -k_tRP_R - k_tβR^2 - \frac{P_R}{T_1} - k_{ex}CP_R || Polarization of the radicals, with β = γP^G/R₀
= \frac{dP_{pr}}{dt} = k_tRP_R + k_tβR^2 + k_{ex}CP_R || Polarization of the products
@ vollenweider1985 morozova2011
? Polarization of products against time after a laser flash.
+ Rates of electron transfer and radical termination with NMR resolution.
- Time resolution is limited by the RF pulse (about 1 µs or less).
- Needs fresh sample or reversible chemistry.
#cidnp-low-field
At low field all three triplet states mix with the singlet. An S–T₋ or S–T₊ transition needs a nuclear flip, so all lines have the same sign and Δg does not matter.
= |T_-α⟩ ↔ |Sβ⟩ || Flip-flop transition for J < 0
= gμ_B B = 2|J| || Maximum polarization in linked biradicals
@ dekanter1977 kaptein1972
? Nuclear polarization against magnetic field.
+ Gives exchange coupling and geometry of biradicals.
- Needs fast sample shuttling or a switched field.
- Strong mixing complicates analysis.
#stimulated-nuclear-polarization
Resonant microwaves flip an electron spin in the pair and change its nuclear-dependent reactivity. The NMR signal of the product against field reproduces the EPR spectrum of the pair.
= SNP(B_0) = P_n(B_1\text{ on}) - P_n(B_1\text{ off}) || Detected difference
= B_{res} = \frac{hν}{gμ_B} ∓ \frac{a}{2} || Positions for one spin-½ nucleus and small J
@ bagryanskaya1986
? Nuclear polarization of products against microwave resonance.
+ EPR spectrum of short-lived radicals with NMR sensitivity.
- Needs strong microwaves in a flow or shuttle system.
#solid-state-photo-cidnp
In a solid the pair cannot separate. Electron–electron coupling with the pseudosecular hyperfine term converts electron order to nuclear polarization, and unequal lifetimes of singlet and triplet pairs add a second route.
= 2|Δν_e| = 2|ν_I| = |A| || Double matching for three-spin mixing at a level crossing
= H = Δν_eS_{Δz} - ν_II_z + AS_{1z}I_z + BS_{1z}I_x + H_{dip} + H_J || Terms that are required (H/h)
@ zysmilich1994 jeschke1998b jeschke2003
? Light-induced enhancement of ¹³C or ¹⁵N lines in a frozen protein.
+ Gains up to 10,000 inside the active site only.
- Few systems show it, mainly reaction centres and flavoproteins.
- Needs light and isotope labels.
#photo-cidnp-protein
A photoexcited dye takes an electron or hydrogen atom from aromatic side chains and quickly returns it. Residues hidden inside the protein do not react and are absent from the difference spectrum.
= I_i ∝ \frac{k_{q,i}[P]}{k_T + \sum_jk_{q,j}[P]}·γ_i || Competitive triplet quenching with polarization factor γ_i
@ kaptein1978 hore1993 morozova2011
? Polarization of Trp, Tyr and His in contact with a dye.
+ Selective for exposed side chains.
+ Sees folding intermediates.
- Only three residue types.
- Dye bleaches.
- Intensities depend on competing quenching.
#cidep-rpm
Mixing by hyperfine and Δg terms followed by exchange at a re-encounter polarizes the two electrons in opposite directions. The sign alternates across the spectrum.
= P_e ∝ -μ\,sgn(J)\,sgn(Q)|Q|^{1/2} || Polarization with absorption positive; μ = −1 for triplet and +1 for singlet precursors
= μ\text{ triplet}, J < 0: \quad E/A || Usual low-field emissive pattern
@ adrian1971 pedersen1973 fessenden1963
? EPR lines in emission and absorption after a flash, which show the radical-pair mechanism.
+ Strong signals.
+ Reveals the precursor spin state.
- Decays within microseconds.
- Several mechanisms can overlap.
#cidep-triplet-mechanism
Intersystem crossing fills the triplet sublevels unequally in the molecular frame. In a field this becomes polarization along z, which the radicals inherit if reaction is faster than relaxation.
= P_{TM} ∝ \frac{D\,(p_z - \frac{p_x + p_y}{2})}{ν_e}·\frac{k_q}{k_q + 1/{}^3T_1} || First-order dependence for slow tumbling
= \frac{1}{{}^3T_1} = \frac{2}{15}D^{*2}[\frac{τ}{1 + ω^2τ^2} + \frac{4τ}{1 + 4ω^2τ^2}], \quad D^{*2} = D^2 + 3E^2 || Rotational relaxation of the triplet
@ atkins1974 wong1973
? Radicals with one common sign of polarization, which reveals a polarized triplet precursor.
+ Shows which sublevels are populated and that the reaction is fast.
- Only for reactions faster than triplet relaxation (nanoseconds).
#cidep-rtpm
Triplet and radical form quartet and doublet pairs, and only the doublet is quenched. Zero-field splitting mixes them near level crossings as exchange decreases with distance.
= H = ν_e(T_z + R_z) + H_{ZFS} - 2J(r)\vec{T}·\vec{R} || Triplet T and radical R; quartet and doublet differ by 3J
= 3|J| = ν_e \quad\text{or}\quad 2ν_e || Quartet–doublet level crossings where H_{ZFS} transfers polarization
@ blattler1990 kobori1996
? Polarization of a stable radical after it quenches a triplet.
+ Reports triplet–radical encounters.
+ Can polarize solvents by DNP.
- Sign and size depend on J, ZFS and diffusion together.
#cidep-kinetics
Direct detection follows the emergence and decay of transverse magnetization under weak microwaves. The polarized magnetization decays with T₁, not with the chemical lifetime.
= \frac{dM_y}{dt} = ω_1M_z - \frac{M_y}{T_2} - k_cM_y || Bloch equation on resonance (sign chosen so that absorption is positive)
= \frac{dM_z}{dt} = -ω_1M_y - \frac{M_z - M_{eq}}{T_1} - k_cM_z || Longitudinal part
@ verma1973 fessenden1963
? EPR signal of polarized radicals against time.
+ Gives T₁ and reaction rates from one transient.
- Microwave nutation and detector response distort early times.
#scrp-trepr
S and T₀ character is shared by the two central levels, while T₊ and T₋ stay empty or full. Each allowed line connects a populated and an empty state, which gives doublets with one absorptive and one emissive line.
= tan2φ = \frac{Δν}{2J + d}, \quad d = \frac{ν_⊥}{2}(1 - 3cos^2θ) || Mixing angle of S and T₀ for a frequency difference Δν
= ν_⊥ = \frac{52.04\ MHz}{(r/nm)^3} || Dipolar frequency; for J = 0 and weak coupling the doublet splitting is ν_⊥|1 − 3cos²θ|
@ closs1987 buckley1987 thurnauer1980
? Antiphase doublets of a spin-correlated pair, which give J, the dipolar coupling and geometry.
+ Rich structural data on functional charge-separated states.
- Needs nearly simultaneous formation of the pair.
- Many parameters to fit.
#oop-eseem
Singlet-born pairs contain zero-quantum order that an ideal echo sequence converts into a signal in quadrature to the normal echo. Its modulation is not mixed with hyperfine modulation of the same phase.
= V_x(τ) ∝ -sin(2β)⟨sin[2π(ν_{dd}(1 - 3cos^2θ) - 2J)τ]⟩e^{-2τ/T_m} || Modulation for first pulse angle β (J in Hz)
@ salikhov1992 dzuba1996 zech1996
? An echo modulation in the out-of-phase channel, which gives the distance between the radicals.
+ Precise distances (about ± 0.3 Å) in photosynthetic and donor–acceptor pairs.
- Works only for spin-correlated pairs born in a pure state.
#ciss-trepr
Electron transfer through a chiral bridge favours one spin direction along the axis. The initial pair is then a coherent superposition of S and T₀ in the molecular frame.
= |ψ⟩ = cos\frac{χ}{2}|S⟩ ± sin\frac{χ}{2}|T_0⟩ || Initial state, the sign set by handedness
@ luo2021 fay2021 eckvahl2023
? Line intensities of oriented pairs formed through a chiral bridge.
+ Tests spin selectivity directly in the molecule.
- Effects are subtle.
- Needs aligned samples and controls with the mirror-image molecule.
#triplet-sublevel-mfe
Heavy atoms give one triplet sublevel a short lifetime in the molecular frame. The field quantizes spins along its own direction, all states share the fast decay, and the radical yield falls.
= Φ_R = k_d\int_0^∞Tr[ρ(t)]dt || Yield of radicals from the triplet
= \frac{dρ}{dt} = -i2π[H,ρ] - \sum_{i=x,y,z}\frac{k_i}{2}\{P_i,ρ\} - k_dρ || Sublevel-selective decay
@ steiner1980 steiner1989
? Radical yield from a triplet exciplex against field.
+ Reveals field effects without a radical pair.
- Restricted to heavy-atom systems.
- Easily confused with other mechanisms.
#spin-catalysis
Exchange with a third spin does not conserve the spin of the pair alone. If its coupling to the two radicals differs, singlet and triplet are mixed and the catalyst keeps its own spin on average.
= H_{ex} = -2J_1\vec{S}_A·\vec{S}_C - 2J_2\vec{S}_B·\vec{S}_C || Coupling to catalyst C; mixing is proportional to J₁ − J₂
@ buchachenko2002
? Rate of triplet-to-singlet conversion with a third spin present.
+ Accelerates spin-forbidden recombination without being consumed.
- Needs different couplings to the two radicals.
- Also shortens coherence.
#overhauser-dnp
Coupled electron–nuclear relaxation has more double- than zero-quantum flips for dipolar coupling in fluids. Saturating the electron therefore inverts and enlarges nuclear polarization.
= ε = \frac{⟨I_z⟩}{I_0} = 1 - ξfs\frac{|γ_e|}{γ_n} || Hausser–Stehlik equation
= ξ = \frac{6J(ω_e + ω_n) - J(ω_e - ω_n)}{6J(ω_e + ω_n) + 3J(ω_n) + J(ω_e - ω_n)} || Coupling factor; +½ for extreme dipolar and −1 for scalar coupling
@ overhauser1953 hausser1968 hwang1975
? Change of solvent NMR when the EPR of a radical is saturated.
+ Enhances liquids at room temperature.
+ Measures local water motion.
- Weak at high field.
- Microwaves heat the sample.
- Needs an added radical.
#alc-musr
A muon acts as a light proton with a spin polarization close to one. In a strong field the polarization is locked, except where two levels with opposite muon spin nearly cross.
= B_{Δ_1} = \frac{1}{2}|\frac{A_μ}{γ_μ} - \frac{A_μ}{γ_e}| || Muon spin flip, needs anisotropy (γ in Hz/T)
= B_{Δ_0} = \frac{1}{2}|\frac{A_μ - A_p}{γ_μ - γ_p} - \frac{A_μ^2 - A_p^2}{γ_e(A_μ - A_p)}| || Muon–proton flip-flop
@ roduner1982 heming1986 roduner1988
? Muon polarization against field, with dips that give hyperfine constants.
+ Extremely sensitive.
+ Works in gases, liquids, solids and at interfaces.
- Only at muon facilities.
- Limited beam time.
#triplet-triplet-annihilation
Nine product states of a triplet pair carry singlet character in different amounts. More states share it in a weak field and only two in a strong field, so delayed fluorescence rises and then falls.
= γ_S = \frac{k_1}{9}\sum_{l=1}^9\frac{k_2|C_S^l|^2}{k_{-1} + k_2|C_S^l|^2} || Johnson–Merrifield annihilation rate
@ johnson1970 merrifield1971
? Delayed fluorescence against magnetic field.
+ Signature of triplet pairs.
+ Relevant to photon upconversion.
- Sign and shape depend on lifetimes and exchange in the pair.
#singlet-fission
Fission creates a pure singlet triplet-pair, spread over the same nine states. When fewer states carry singlet character, fission slows and prompt fluorescence increases at high field.
= k_{SF} = k_{-2}\sum_{l=1}^9\frac{|C_S^l|^2}{1 + ε|C_S^l|^2}, \quad ε = \frac{k_2}{k_{-1}} || Net rate of fission into separate triplets
@ merrifield1971 smith2010 geacintov1969
? Prompt fluorescence against field, with opposite sign to annihilation.
+ Proves fission in solar-cell materials without contacts.
- Indirect.
- Competing decay paths change the size.
#triplet-doublet-quenching
Six states of a triplet–radical pair share doublet character through zero-field splitting. A strong field concentrates it in fewer states and lowers the quenching rate.
= γ = \frac{k_1}{6}\sum_{l=1}^6\frac{k_2|D^l|^2}{k_{-1} + k_2|D^l|^2} || Quenching rate with doublet weights |D^l|²
@ merrifield1971
? Triplet lifetime or radical polarization against field.
+ Shows encounters between triplets and radicals, such as in OLEDs.
- Weak in fluid solution.
- Several mechanisms mix.
#organic-magnetoresistance
Hyperfine fields mix the spin states of charge pairs in organic layers. The change in current or light with field follows a few empirical shapes, whose width reflects the mixing interaction.
= \frac{ΔI}{I} = A\frac{B^2}{B^2 + B_0^2} \quad\text{or}\quad A\frac{B^2}{(|B| + B_0)^2} || Lorentzian and non-Lorentzian forms
@ mermer2005 bobbert2007 prigodin2006
? Current or light of an organic device against field.
+ Tests working devices at room temperature in small fields.
- Similar curves arise from different pairs.
- Contact effects.
#od-esr
Fast ions formed by radiolysis recombine to fluorescent products only from the singlet state. Resonance of either ion transfers population to triplet states and lowers the light.
= ΔB_{1/2} = \sqrt{(\frac{1}{γτ})^2 + B_1^2} || Half-width from pair lifetime τ and microwave field
@ anisimov1979 trifunac1980
? Recombination light of ion pairs against microwave resonance.
+ Detects as few as tens of short-lived ions.
- Needs a radiation source and luminescent acceptors.
`);
