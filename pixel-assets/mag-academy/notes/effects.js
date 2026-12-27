/* Theory, equations and reference keys: magnetic field effects on chemistry and biology. */
QSeq.notes(String.raw`
#energy-comparison
The energy of an electron spin in the Earth’s field is five million times smaller than the heat energy. In equilibrium nothing could be noticed. Radical pairs are born far from equilibrium in a pure spin state. The collisions of molecules hardly touch the spins, so even a weak interaction can turn them before the reaction ends.
= \frac{gµ_{\text{B}}B}{k_{\text{B}}T} ≈ 2·10^{-7} || Earth’s field at 310 K
= P = tanh\frac{µ_{\text{B}}B}{k_{\text{B}}T} || Polarization of an electron spin in equilibrium
@ adair brockle96 horemouritsen
? No measurement: a comparison of energies on one scale.
+ It separates mechanisms that are possible from those that are not.
+ The comparison takes minutes and needs only constants.
- It is misleading for systems far from equilibrium, such as radical pairs.
- It says nothing about the size of an effect that is allowed.
#field-ranges
Which interaction wins depends on the field. In very weak fields new paths between singlet and triplet open, because the field breaks a symmetry. When the field exceeds the hyperfine fields, two of the three triplet states are cut off. In fields of several tesla the difference of the two g values mixes S and T₀ faster, and for short lifetimes the effect turns around.
= B ≈ \frac{1}{2πγ_{\text{e}}τ} || Start of the low-field effect
= B_{\text{hf}} = \sqrt{\sum_kA_k^2I_k(I_k+1)} || Hyperfine field of one radical
= ω_{\text{ST}_0} = \frac{Δgµ_{\text{B}}B}{ħ} || Mixing by different g values
@ steinerulrich timmel98 barnes
? The amount of a product, of radicals or of light over a wide range of fields.
+ The curve is a fingerprint of the couplings and the lifetime.
+ One model covers eight powers of ten in the field.
- No single magnet covers the whole range.
- Relaxation changes the picture for long lifetimes.
#semiclassical-spins
With many nuclei the exact calculation becomes too large. The nuclear spins move much more slowly than the electron. For the electron they look like one fixed field of random size and direction. The average over many such fields gives the spin correlation. It is exact for short times.
= f(\mathbf{h}) = (\frac{1}{2πσ^2})^{3/2}e^{-h^2/2σ^2}\quad σ^2 = \frac{1}{3}\sum_kA_k^2I_k(I_k+1) || Distribution of the nuclear field
= P_{\text{S}}(t) = \frac{1}{4}+\frac{1}{4}\sum_{p,q}T_{pq}^{(1)}(t)T_{pq}^{(2)}(t) || Singlet share from the mean rotation matrices T
@ schultenwolynes manolopoulos
? The singlet share over time from the exact and from the simple calculation.
+ The effort does not grow with the number of nuclei.
+ It gives simple formulas for the zero field and the strong field.
- It misses the slow decay from the motion of the nuclei.
- It is poor for one or two nuclei with strong coupling.
#half-field
The half field is the field at which half of the full change is reached. For pairs that live long enough it depends only on the hyperfine couplings. It can thus help to identify the radicals. Short lifetimes, fast exchange of electrons and relaxation make the curve broader.
= B_{1/2} ≈ \frac{2(B_1^2+B_2^2)}{B_1+B_2}\quad B_i^2 = \sum_kA_{ik}^2I_k(I_k+1) || Empirical rule
= δB = \frac{1}{2πγ_{\text{e}}τ} || Width from the lifetime
@ weller steinerulrich schultenwolynes
? The yield or the light against the field, fitted with a saturating curve.
+ Only one number is needed, and it is easy to measure.
+ It allows a check of a proposed pair of radicals.
- Different pairs can have the same half field.
- The rule was found for fluid solutions and can fail in proteins.
#micelle-cage
In water two radicals separate within nanoseconds. A micelle keeps them together for about a microsecond, so weak spin effects have time to act. Triplet pairs must first become singlet pairs before they can react. A field stops the way from T₊ and T₋, only slow relaxation is left, and most radicals escape.
= \frac{\text{d}[T_±]}{\text{d}t} = -(k_{\text{rel}}(B)+k_{\text{esc}})[T_±]+… || Slow loss of T₊ and T₋ in the field
= k_{\text{rel}} = \frac{2}{3}\frac{(γB_{\text{loc}})^2τ_{\text{c}}}{1+(γBτ_{\text{c}})^2} || Relaxation by a fluctuating local field, γ in rad/(s T)
@ turro hayashi steinerulrich
? The amount of escaped radicals after a flash, by absorption or by chemical analysis.
+ Effects of 100 % and more are possible in cheap magnets.
+ Products can be analysed later, without fast equipment.
- The size of the micelle changes all rates.
- The simple model has no quantum oscillations.
#reaction-centre
In photosynthesis the first pair forms in picoseconds and passes its electron on. If the next carrier is removed, the pair lives for about 10 ns and returns. During this time some pairs turn into triplets. A field of a few millitesla lowers the amount of triplet by up to one half. This was one of the first radical-pair effects in biology.
= Φ_{\text{T}} = k_{\text{T}}\int_0^{∞}\text{Tr}(\hat{P}_{\text{T}}ρ(t))\text{d}t || Triplet yield
= \hat{K} = \frac{1}{2}(k_{\text{S}}\hat{P}_{\text{S}}+k_{\text{T}}\hat{P}_{\text{T}}) || Loss of pairs in the equation of motion
@ hoff77 blankenship steinerulrich
? The absorption of the triplet state after a flash against the field.
+ A strong and well-reproduced effect in a natural protein.
+ The curve gives the exchange coupling and the lifetimes.
- It appears only when the normal path is blocked.
- Living bacteria are practically not affected.
#enzyme-field-effect
Some enzymes break a bond into two radicals. The two can recombine at once. If a field slows the recombination, more pairs go forward. The speed of the enzyme changes only if this step limits the rate. An effect in an enzyme with vitamin B₁₂ was reported in 1994. Reports on other enzymes failed when they were repeated with care.
= k_{\text{cat}} = k_2\frac{k_3}{k_3+k_{-2}(B)} || Forward share of the pairs
= v = \frac{k_{\text{cat}}[S]}{K_{\text{M}}+[S]}\quad K_{\text{M}} = \frac{k_{-1}+k_{\text{cat}}}{k_1} || Rate per enzyme
@ harkins grissom eichwald jones07
? The speed of the reaction in a photometer with and without a magnet, in alternating order.
+ A field effect proves that a radical pair takes part.
+ It needs only a magnet that fits into a photometer.
- Small changes of the temperature by the magnet look like a field effect.
- No effect does not exclude radicals.
#reactive-oxygen
Many enzymes with flavin give electrons to oxygen. The products are superoxide or hydrogen peroxide, both signals in cells. If a pair of flavin and superoxide decides about the product, a field could shift the balance. The weak point is superoxide itself: free in water it forgets its spin within a nanosecond.
= Φ_{\text{H}_2\text{O}_2} = Φ_{\text{S}}(B)\quad Φ_{\text{O}_2^{•-}} = 1-Φ_{\text{S}}(B) || Products of the singlet and the triplet pairs
= T_{\text{rel}} ≥ \frac{1}{2πγ_{\text{e}}B} || Slow relaxation is needed for an effect
@ usselman14 hogben player zhangtian
? The amount of superoxide and peroxide in cells with fluorescent dyes, at different fields.
+ It links weak fields to known signals in the cell.
+ A shift of the balance has opposite signs for the two products, which is a good test.
- The dyes react with several substances.
- Results differ between laboratories, and the bound superoxide has not been found.
#lipid-peroxidation
A radical takes a hydrogen atom from a lipid. The lipid radical binds oxygen and attacks the next lipid. The chain ends when two peroxyl radicals react with each other. Vitamin E stops the chain and is used up. The end step is a reaction of two radicals and could therefore depend on a field.
= \frac{\text{d}[\text{LOOH}]}{\text{d}t} = k_p[\text{LH}]\sqrt{\frac{R_i}{2k_t}} || Speed without vitamin E, R_i is the rate of chain starts
= t_{\text{ind}} = \frac{2[\text{TOH}]_0}{R_i} || Protection time by vitamin E
@ barclayingold hassrodriguez sampson
? The uptake of oxygen or the amount of peroxides over time.
+ One start makes hundreds of products, which amplifies small changes.
+ The protection time gives the rate of the chain starts.
- The square root halves the effect of the field on the last step.
- Lipids in a membrane move more slowly than in the solution of this model.
#switch-amplifier
Genes that activate themselves can have two stable states. Near the point where one state disappears, a small push causes a large change. This idea could explain large effects of weak fields. The price is high: the system must stay close to the tipping point, and random noise flips it as well.
= \frac{\text{d}x}{\text{d}t} = s+b\frac{x^n}{1+x^n}-x || Production with feedback and loss, time in units of the lifetime
= 1 = b\frac{nx^{n-1}}{(1+x^n)^2} || Condition for the tipping point
@ gardner kattnigamp weaver
? The state of single cells for a slowly rising signal.
+ It explains how a small change can give a clear answer.
+ The memory of the switch keeps the answer after the field is gone.
- Such effects vary from cell to cell and are hard to repeat.
- The model alone does not show that cells use it for fields.
#oxygen-gradient
Oxygen has two unpaired electrons and is attracted by magnets. For a single molecule the energy in a field of 1.5 T is one hundred thousand times smaller than the heat energy. The enrichment in water is therefore not measurable. In gas the force acts on the whole volume and can bend a candle flame or measure the oxygen content of air.
= E = -\frac{g^2µ_{\text{B}}^2S(S+1)B^2}{6k_{\text{B}}T} || Energy of a molecule with S = 1 in a weak field
= \frac{c(B)}{c(0)} = e^{-E/k_{\text{B}}T} || Distribution in equilibrium
= p_{\text{m}} = n|E| || Magnetic pressure of a gas with n molecules per volume
@ ueno wakayama schenck
? The oxygen content near the magnet, or the bending of a flame.
+ The estimate excludes many explanations of effects in cells.
+ The effect in gas is large enough for a commercial oxygen meter.
- Gas flow makes the simple equilibrium formula useless in open air.
- The gradient near a magnet edge can be much larger than the mean value.
#equilibrium-shift
A field lowers the energy of a paramagnetic substance. If a reaction makes unpaired electrons, the field pulls it to this side. The shift grows with the square of the field and is about 5 J/mol at 10 T for a spin of S = 2, compared with 2500 J/mol of heat energy. Only reactions that repeat this gain over many atoms, as in some metals, show a clear shift.
= ΔG(B) = ΔG(0)-RT ln\frac{Z(B)}{Z(0)}-\frac{Δχ_{\text{m}}B^2}{2µ_0} || Free energy with the paramagnetic and the diamagnetic part
= Z = \frac{sinh((2S+1)x)}{sinh x}\quad x = \frac{µ_{\text{B}}B}{k_{\text{B}}T} || Sum over the spin levels, g = 2
= \frac{K(B)}{K(0)} = e^{-(ΔG(B)-ΔG(0))/RT} || Change of the equilibrium constant
@ yamaguchi steinerulrich schenck
? The equilibrium concentration by its absorption in a strong magnet.
+ The sign of the shift counts the unpaired electrons.
+ The theory has no free parameter.
- The effect is smaller than that of a temperature change by a few hundredths of a degree.
- It cannot explain any effect of weak fields.
#ion-cyclotron-claim
A charged particle in a vacuum circles in a magnetic field. For calcium in the Earth’s field the frequency is 38 Hz. Some papers saw effects on cells near such frequencies. In water an ion collides about 10¹³ times per second and never completes a circle. The coincidence of frequencies is no proof.
= f_{\text{c}} = \frac{qB}{2πm} || Frequency of the circle
= r = \frac{mv}{qB} || Radius, some metres at the speed of heat motion
= 2πf_{\text{c}}τ_{\text{coll}} ≥ 1 || Condition for a resonance
@ liboff halle adair
? The response of cells to a weak alternating field at different frequencies, with a steady field.
+ The claim can be tested: the frequency must follow charge and mass.
+ The estimate shows a gap of eleven orders of magnitude.
- An estimate cannot exclude other mechanisms at the same frequency.
- Independent repeats with blinding are missing for many of the reports.
`);
