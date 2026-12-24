/* Theory, equations and reference keys: cryptochrome. */
QSeq.notes(String.raw`
#flavin-absorption
The light sensor in cryptochrome is the flavin FAD. In the resting state it is oxidized and absorbs ultraviolet and blue light up to about 500 nm. After it has taken up an electron it absorbs other colours. Dim light of a moonless evening excites each molecule only once in many hours, so many molecules are needed.
= k_{\text{ex}} = σ(λ)J\quad σ = \frac{ln 10}{N_{\text{A}}}ε(λ) || Excitation rate in a photon flux J
= A = εcl || Absorbance of a layer
@ chaves liedvogel wiltschko10
? The absorption spectrum of the protein, and the orientation of birds under lamps with different colours.
+ The colours that work point to the kind of pigment.
+ The photon flux allows a fair comparison between colours.
- Birds in green light still orient, although the oxidized flavin hardly absorbs there.
- The eye filters the light before it reaches the receptor.
#tunnelling-distance
Electrons cross gaps in proteins by tunnelling. The rate falls by a factor of ten for each 0.17 nm. A single jump over 1.5 nm would take microseconds or more, much slower than the decay of the excited flavin. A chain of tryptophans with gaps of about 0.4 nm solves the problem.
= log_{10}k = 13-0.6(R-3.6)-\frac{3.1(ΔG+λ)^2}{λ} || Rule for downhill steps: R in Å, energies in eV, k in 1/s
= k(-ΔG) = k(ΔG)10^{-|ΔG|/0.06\text{eV}} || Uphill step at room temperature
@ moser page giovani
? The rate of electron transfer for many protein pairs with known distance.
+ One rule covers more than ten powers of ten in the rate.
+ It needs only a structure and two energies.
- The atoms between the partners are treated as uniform matter.
- The rule fails below the distance of direct contact.
#tryptophan-chain
Light excites the flavin, and the nearest tryptophan gives an electron within a picosecond. The hole then moves outwards along two or three more tryptophans. Each step makes the return slower. Only the pair with the third or fourth tryptophan lives for microseconds, long enough for a compass. In robins a fourth tryptophan seems to matter for the signal.
= \frac{\text{d}\mathbf{p}}{\text{d}t} = \mathbf{M}\mathbf{p}\quad\mathbf{p}(t) = e^{\mathbf{M}t}\mathbf{p}(0) || Rate equations for all states
= K = \frac{k_{\text{CD}}}{k_{\text{DC}}} = \frac{[D]}{[C]} || Equilibrium between the last two pairs
@ giovani xu21 zoltowski
? The absorption after a short laser flash, from femtoseconds to milliseconds, in the normal protein and in mutants.
+ Mutants show the role of each tryptophan directly.
+ Times over nine powers of ten fit into one model.
- The spectra of the different tryptophan radicals are almost equal.
- A mutation can also change the structure of the protein.
#transient-absorption-field
A laser flash makes radical pairs in the singlet state. Singlet pairs can return to the ground state, triplet pairs cannot. In a strong field T₊ and T₋ are cut off, more pairs stay singlet, and more return. Fewer radicals survive. A separate path, a change of protonation, removes the pair from the spin game and stores the result.
= \frac{\text{d}ρ}{\text{d}t} = -i[\hat{H},ρ]-\frac{k_{\text{B}}}{2}(\hat{P}_{\text{S}}ρ+ρ\hat{P}_{\text{S}})-k_{\text{F}}ρ || Spins with return k_B from the singlet and loss k_F
= ΔΔA(t) = ΔA(t,B)-ΔA(t,0) || Difference signal
@ maeda12 xu21 antillfad
? The absorption at the wavelength of the flavin radical after a flash, with and without a field.
+ It shows the field effect in the purified protein directly.
+ The time of the difference tells which step is sensitive.
- It needs fields far above that of the Earth to get a signal.
- The many flashes destroy a part of the protein.
#photocycle
Light drives the protein from the resting state to an active form, which returns in the dark within minutes. The number of active molecules is a balance of both. A field that changes the yield of the light step changes this number. In bright light the balance saturates and the field effect is lost, in very dim light there are too few active molecules.
= \frac{\text{d}[S]}{\text{d}t} = k_{\text{ex}}Φ[R]-(\frac{1}{τ}+k_2)[S] || Signalling state S and resting state R
= \frac{δ[S]}{[S]} ≈ \frac{δΦ}{Φ}(1-[S]) || Relative change for k₂ = 0, [S] is the share of active molecules
@ chaves maeda12 liedvogel
? The share of each state of the flavin under constant light, from its absorption.
+ Three states already explain why the compass has a best light level.
+ The slow return of the active state averages over many photons.
- The state that starts the signal in birds is not known.
- Rates in a cell depend on oxygen and on other molecules.
#light-dark-cycles
If the field acts on the pair made by light, it must be on during the light. If it acts during the return of the flavin with oxygen, it can act in the dark. In plants an effect was reported when the field was on only between the flashes. This would point to another radical pair than flavin and tryptophan.
= [S](t) = [S]_{∞}+([S]_0-[S]_{∞})e^{-(k_{\text{on}}+1/τ)t} || Light phase
= [S](t) = [S]_1e^{-t/τ} || Dark phase
@ pooam hammad hogben
? The growth of seedlings or the phosphorylation of cryptochrome for four schedules of light and field.
+ The timing separates two mechanisms without fast equipment.
+ All four groups receive the same amount of light.
- The growth of plants varies strongly, so many plants are needed.
- Plant responses to weak fields have been hard to reproduce.
#fluorescence-field
Excited flavin glows or forms a radical pair. Molecules that wait as separated radicals cannot be excited again and are dark. A field changes the number of these dark molecules, and the glow follows. In human cells the autofluorescence fell by up to a few per cent in fields of some millitesla.
= F ∝ \frac{1}{1+k_{\text{ex}}Φ_{\text{esc}}(B)τ_{\text{r}}} || Fluorescence with waiting radicals of the lifetime τ_r
= Φ_{\text{esc}}(B) = Φ_0(1+m\frac{B^2}{B^2+B_{1/2}^2}) || Escape against the field
= \frac{δF}{F} = \frac{1}{\sqrt{N}} || Counting error for N photons
@ ikeya antillfad
? The light from a cell in a microscope while a magnet is switched on and off in a fixed rhythm.
+ It sees the radical-pair mechanism in a living cell.
+ Switching many times removes slow drifts.
- The light needed is much stronger than sunlight.
- Effects of the Earth’s field are too small to be seen in this way.
#photoselection
A molecule absorbs light best if its transition axis is parallel to the polarization. Polarized light therefore picks an ordered group out of a disordered crowd. The yield of this group depends on the angle between polarization and field. The effect is much weaker than for fixed molecules.
= w = cos^2ϑ || Chance of excitation for the angle ϑ between transition axis and polarization
= Φ(α) = \frac{\int w(Ω)Φ_{\text{S}}(θ(Ω,α))\text{d}Ω}{\int w(Ω)\text{d}Ω} || Mean yield for the angle α between polarization and field
@ hilllau muheim solovyov10
? The yield in a sample without order, for polarization along and across the field. In birds the orientation under polarized light.
+ No ordered sample is needed for a laboratory test.
+ It could explain why the polarization influences birds.
- Turning of the molecules before the reaction removes the selection.
- The direction of polarized light in the sky changes with the time of day.
#receptor-noise
Each signal molecule is one count. The counts scatter like photons, and the direction must be found from small differences between receptor cells. The precision improves with the square root of the number of counts and in proportion to the contrast. A few million counts with a contrast of 1 % allow about 5°.
= N_i = \bar{N}(1+\frac{g}{2} cos 2(φ_i-φ)) || Mean counts of the cell i, contrast g
= σ_φ = \frac{\sqrt{2}}{g\sqrt{N}} || Best precision in radians for N counts in total
@ hiscocknoise weaver mouritsennature
? In theory the smallest error of the direction for given light, number of molecules and contrast.
+ The limit holds for every later step in the brain.
+ It shows which numbers matter most: the contrast counts twice.
- Independent molecules and perfect use of all counts are assumed.
- The number of molecules in the eye is only roughly known.
#signal-cascade
Vision amplifies a single photon by a cascade of enzymes. A similar cascade could amplify the small change in active cryptochrome. Cooperative steps react more than in proportion. They also amplify the scatter in the number of proteins, so a cell cannot invent information that is not there.
= y = \frac{x^n}{1+x^n} || Hill curve of one step
= G = \frac{\text{d} ln y}{\text{d} ln x} = \frac{n}{1+x^n} || Relative amplification of one step
= \frac{σ_y}{y} ≈ G\frac{1}{\sqrt{N}} || Scatter from N molecules after the step
@ goldbeter weaver kattnigamp
? The response of a cell to small steps of the input, compared with its scatter.
+ Amplification protects the signal against noise that comes later.
+ The gain is easy to measure from the slope of a curve.
- The best range is narrow and must be adapted to the light level.
- The partner proteins in birds are only partly known.
`);
