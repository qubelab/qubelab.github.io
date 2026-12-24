/* Theory, equations and reference keys: the radical-pair compass. */
QSeq.notes(String.raw`
#compass-dynamics
Light moves an electron in the protein and leaves two radicals. Their spins start as a singlet. The magnetic nuclei and the Earth’s field turn the two spins differently, so the pair oscillates between singlet and triplet. The hyperfine field has a direction in the molecule. Therefore the oscillation, and with it the yield of the products, depends on the direction of the outer field.
= \hat{H} = \sum_{i=1,2}γ_{\text{e}}\hat{S}_i·(\mathbf{B}+\sum_k\mathbf{A}_{ik}·\hat{I}_{ik}) || Zeeman and hyperfine interactions, A as a field
= Φ_{\text{S}} = k\int_0^{∞}P_{\text{S}}(t)e^{-kt}\text{d}t || Singlet yield for equal reaction rates k
@ schulten78 ritz2000 horemouritsen
? In a real sample the amount of radicals or products for two directions of a weak field.
+ The calculation is exact for the chosen nuclei.
+ It works at energies a million times smaller than the heat energy.
- The effect needs spins that stay undisturbed for about a microsecond.
- Which products a cell would use is not known.
#partner-radical
In cryptochrome the partner of the flavin is a tryptophan radical with several hyperfine couplings. They reduce the effect. A partner without nuclear spins would be much better, because one radical then acts as the reference for the other. Superoxide has no nuclear spins but loses its spin direction too quickly in solution.
= Γ = \frac{Φ_{max}-Φ_{min}}{⟨Φ⟩} || Contrast of the compass
= P_{\text{S}}(t) = \frac{1}{4}+\sum_{p,q}R_{pq}^{(1)}(t)R_{pq}^{(2)}(t) || Without coupling each radical adds its own spin correlation tensor R
@ lee14 ritz09 player
? The contrast of the yield for pairs with the same flavin and different partners.
+ It shows why the choice of the radicals matters more than the lifetime.
+ Partners can be exchanged in a computer without any chemistry.
- The best partner in the model has never been observed in the protein.
- Relaxation differs between the partners and is left out here.
#nuclei-number
A flavin has about ten magnetic nuclei and a tryptophan as many. Each one adds a field with its own direction. The oscillations get out of step and the direction information shrinks, often by a factor of ten or more. Studies with one or two nuclei are thus too optimistic.
= Z = \prod_k(2I_k+1) || Number of nuclear spin states, which doubles with each proton
= \text{dim} = 4Z || Size of the full spin space of a pair
@ hiscock16 lee14 radicalpy
? The contrast for growing sets of nuclei with the same field and lifetime.
+ The trend shows whether a result from a small model can be trusted.
+ Separate radicals allow many more nuclei than the full pair.
- The computing time grows by a factor of four to eight with each proton.
- The order in which nuclei are added changes the curve.
#sky-pattern
The molecules in the outer segments of the eye could be ordered along the line of sight. Each spot of the retina then sees another angle between molecule and field. The result would be a pattern of light and dark over the scene that is symmetric around the field line. Because the yield is the same for both signs of the field, two opposite directions look alike.
= cos θ(\hat{n}) = \hat{n}·\hat{B} || Angle between the line of sight n and the field
= S(\hat{n}) = \frac{Φ_{\text{S}}(θ)}{⟨Φ_{\text{S}}⟩}-1 || Relative change of the signal
@ ritz2000 solovyov10 zapka
? In theory the pattern over the retina. In animals the active brain regions during orientation, which belong to the visual system.
+ It explains why the compass needs light and gives an axis only.
+ The bird could compare the pattern while it moves its head.
- The order of the molecules in the eye has not been shown.
- The pattern is weak compared with the changes of light in a natural scene.
#compass-lifetime
In the Earth’s field a free electron spin needs 0.7 µs for one turn. A pair that lives for only 0.1 µs cannot feel the field. A pair that lives longer than some microseconds gains little, because the yield then depends on averages of the oscillations. Relaxation sets the upper limit.
= T_{\text{L}} = \frac{h}{gµ_{\text{B}}B} || Time of one turn, 0.71 µs at 50 µT
= τ ≥ \frac{1}{2πγ_{\text{e}}B} || Condition for an effect, with γₑ = 28.02 MHz/mT
@ rodgers09 cintolesi horemouritsen
? The contrast of the yield against the lifetime.
+ One simple condition excludes many reactions as a compass.
+ The lifetime can be measured in a laser flash experiment.
- The lifetime in a living cell can differ from that of the purified protein.
- Long lifetimes help only if the spins relax slowly.
#quantum-needle
If the spins stay coherent for more than some microseconds, the yield gets a narrow spike or dip. It appears when the field lies in the plane of the flavin. Two spin levels come close to each other there but do not cross. A narrow feature could give a much better precision than a smooth curve.
= ΔE(θ) = \sqrt{Δ_0^2+c^2(θ-90°)^2} || Avoided crossing of two levels near 90°
= δE ≈ ħk || Width of a level that lives for 1/k
@ hiscock16 horemouritsen
? The yield in small steps of the direction around the plane of the molecule.
+ The spike could explain a precision of about 5°.
+ It appears also with many nuclei in the flavin.
- It needs lifetimes and relaxation times of about ten microseconds or more.
- It has only been seen in calculations.
#field-window
Robins that live in 46 µT were disoriented at 34 µT and at 60 µT. After some time in the new field they could orient again. The radical-pair signal changes smoothly over this range. The narrow window could mean that the birds must first learn the changed pattern.
= Γ(B) = \frac{Φ_{max}(B)-Φ_{min}(B)}{⟨Φ(B)⟩} || Contrast against the field
= c = \frac{\sum_iδΦ_i(B_1)δΦ_i(B_2)}{\sqrt{\sum_iδΦ_i(B_1)^2\sum_iδΦ_i(B_2)^2}} || Likeness of two patterns
@ wiltschko72 wiltschko06 rodgers09
? The orientation of birds in fields of different strength, and in the model the signal for the same fields.
+ It is a simple test that every model must pass.
+ Adaptation shows that the receptor still works outside of the window.
- The model gives the signal but not what the brain does with it.
- The limits of the window were measured in few species.
#rf-resonances
An alternating field moves spins if its frequency matches the distance between two levels. A radical with hyperfine couplings has many such distances. The highest one sets a limit: faster fields should not disturb the compass. In songbirds, fields of 75 to 85 MHz still disturbed the orientation, while those of 140 to 150 MHz did not.
= ν_{ij} = \frac{|E_i-E_j|}{h} || Frequencies of a radical
= I_{ij} ∝ \sum_{q=x,y,z}|⟨i|\hat{S}_q|j⟩|^2 || Strength, averaged over the directions of the alternating field
@ ritz04 hiscock17 leberecht
? The list of frequencies in the model, and the orientation of birds in noise with different frequency ranges.
+ The upper limit is a fingerprint of the radicals.
+ It needs only the hyperfine couplings, no reaction rates.
- Few nuclei leave gaps that real radicals do not have.
- The field needed for an effect does not follow from the frequencies alone.
#rf-disorientation
A radical without hyperfine couplings has one resonance, 1.4 MHz in 50 µT. An alternating field there turns this spin during the lifetime of the pair and mixes the information. Its amplitude b₁ must turn the spin before the pair decays. This gives a lower limit for the lifetime if the reported sensitivity of some nanotesla is right.
= ν_{\text{L}} = \frac{gµ_{\text{B}}B}{h} || Resonance of a free electron spin
= t_π = \frac{h}{gµ_{\text{B}}b_1} || Half turn by a linear alternating field at right angles, b₁ is its amplitude
= τ ≥ t_π || Condition for a strong effect
@ ritz04 ritz09 engels14
? The orientation of birds with and without a weak alternating field, and in the model the contrast against frequency and amplitude.
+ The test is specific, because magnetite cannot follow such fast fields.
+ The frequency tells about the radicals.
- The lifetimes needed for the reported amplitudes are far longer than expected.
- Birds were also disturbed by broad noise, which needs another analysis.
#compass-relaxation
Motions of the radicals make the hyperfine and other fields fluctuate. These fields turn the spins at random, and the pair forgets its start. If the relaxation is faster than the turn in the Earth’s field, the signal is lost. In some models slow relaxation helps a little, because it removes effects that work against each other.
= \dot{ρ} = -i[\hat{H},ρ]-\sum_{j}\frac{1}{T_j}(\frac{3}{4}ρ-\sum_q\hat{S}_{jq}ρ\hat{S}_{jq})-kρ || Random fields on each electron
= T ≥ \frac{1}{2πγ_{\text{e}}B} || Relaxation time needed for the Earth’s field
@ kattnig16 cai player
? The contrast of the yield against the relaxation time.
+ It shows at once why radicals with fast relaxation, such as free superoxide, are poor partners.
+ The spin relaxation can be measured with EPR.
- Real relaxation depends on the frequency and on the kind of motion.
- The model uses one nucleus only.
#radical-distance
Electrons at a distance of 2 nm disturb each other with a dipolar field of about 0.35 mT, seven times the Earth’s field. This locks the pair in singlet or triplet. The exchange coupling falls very quickly with the distance. The nitrogen of the flavin holds the spin there along the normal, so mainly the part of both couplings along the normal counts. Where these parts cancel, the compass works again. For a tilted pair axis a part across the normal is left and the signal stays lost.
= D(r) = -\frac{3}{2}\frac{µ_0}{4π}\frac{gµ_{\text{B}}}{r^3} = -\frac{2.79\text{mT nm}^3}{r^3} || Dipolar coupling as a field
= J(r) = J_0e^{-β(r-r_0)} || Exchange coupling
= J = \frac{D}{3}(3cos^2 α-1) || Condition for the best cancellation, α is the angle between pair axis and flavin normal
@ efimova babcock giovani
? The signal of the compass against the distance for given couplings.
+ It gives a limit for the choice of the tryptophan.
+ Pulsed EPR measures the distance of the radicals in the protein.
- The exchange coupling is hard to calculate and to measure.
- With many nuclei the cancellation is less perfect.
#molecular-alignment
In a solution all directions are present and the yield does not depend on the direction of the field. In a cell, membranes or protein filaments can hold the molecules. Full order is not needed. Free turning around the molecular normal costs nothing, and a wobble of 30° leaves most of the signal.
= S = \frac{1}{2}⟨3 cos^2β-1⟩ || Order parameter of the flavin normals
= S_{\text{cone}} = \frac{1}{2} cos θ_{\text{c}}(1+ cos θ_{\text{c}}) || Wobbling in a cone with the half angle θ_c
= ΔΦ_{\text{obs}} ≈ |S|ΔΦ || Signal that is left for a smooth pattern
@ hilllau solovyov10 maeda08
? The contrast of the yield for a given distribution of directions.
+ It shows which kind of order a cell must provide.
+ The same average describes experiments on frozen or stretched samples.
- The real order of cryptochrome in the eye is unknown.
- Fast tumbling, not only static disorder, also changes the spin relaxation.
`);
