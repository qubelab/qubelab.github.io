/* Theory, equations and reference keys: substitution and elimination. */
QSeq.notes(String.raw`
#sn2-reaction
Hughes and Ingold recognized two ways of exchanging a group on carbon. In the one-step path the nucleophile enters from the side opposite to the leaving group, and carbon passes through a flat arrangement with five partners. The rate depends on both concentrations. Hydrogen atoms leave room for the attack, alkyl groups close the way, and neighbouring double bonds help by overlapping with the partly broken bonds.
= v = k[\text{RX}][\text{Nu}] || Second-order rate law
= \frac{1}{b-a}ln\frac{a(b-x)}{b(a-x)} = kt || Integrated for starting amounts a and b
@ hughes1935 streitwieser1956 ingold1969 hamlin2018
? The speed and extent of a one-step substitution with different groups on carbon.
+ The full time course is solved for any starting amounts.
+ Shows how crowding changes the rate by millions.
- Relative rates are averages and vary with the nucleophile.
- Competing elimination is not included here.
#walden-inversion
In 1935 Hughes and co-workers shook optically active 2-iodooctane with radioactive iodide. The label went in at one rate and the rotation vanished at twice that rate. Each exchange turns one molecule into its mirror image, and each mirror-image molecule cancels the rotation of an unchanged one. The factor of two proves that every single exchange inverts the carbon.
= \frac{d[\text{R*I}]}{dt} = k[\text{I}^-][\text{RI}] || Label going in
= α = α_0e^{-2fk[\text{I}^-]t} || Rotation left, for a share f of inverting swaps
= \frac{k_{rac}}{k_{ex}} = 2f || Ratio of the two rates
@ hughes1935walden walden1896 cowdrey1937 xie2016
? The rate of label uptake compared with the rate at which rotation is lost.
+ Two simple measurements settle the direction of attack.
+ The share of inverting swaps can be changed to see what other results would mean.
- Needs radioactive iodide and careful temperature control.
- Any side reaction of the iodide would spoil the ratio.
#sn1-reaction
When the cation is stable enough, the bond to the leaving group breaks first. This slow step contains only the substrate, so the nucleophile does not appear in the rate law. If the departed ion is plentiful it recaptures the cation and the reaction slows, the common ion effect. An added nucleophile such as azide shares the product without speeding the reaction, which separates this path from the one-step one.
= v = \frac{k_1[\text{RX}](k_w+k_z[\text{Nu}])}{k_{-1}[\text{X}^-]+k_w+k_z[\text{Nu}]} || Rate with return of the ion
= \frac{[\text{RNu}]}{[\text{ROH}]} = \frac{k_z[\text{Nu}]}{k_w} || Products from competing captures
@ bateman1940 hughes1935 richard1984 ingold1969
? The time course of a reaction that goes through a free cation.
+ Return of the ion, capture by water and capture by azide are all included.
+ Shows the two experiments that identify the mechanism.
- Ion pairs are treated separately in this module.
- Changes in the ionic strength of the solution are ignored.
#solvent-ionising-power
Pulling a neutral molecule apart into ions needs a solvent that steadies both. Grunwald and Winstein measured this power by the rate of ionization of tert-butyl chloride, setting 80 % ethanol to zero. Other substrates follow with a slope m that tells how much charge has developed in the transition state. A slope near one means ionization; a small slope means that the nucleophile takes part.
= log_{10}\frac{k}{k_0} = mY || Grunwald and Winstein equation
= Y = log_{10}\frac{k_{\text{tBuCl}}}{k_0} || Definition of the scale
= log_{10}\frac{k}{k_0} = lN+mY || Extended form with solvent nucleophilicity N
@ grunwald1948 winstein1951 schadt1976 bentley1990
? The effect of the solvent on the speed of ionization.
+ One measured number for each solvent.
+ The slope is a simple test of mechanism.
- Bromides and sulfonates need their own scales.
- Attack by the solvent is mixed into the simple form.
#ion-pairs
Few ionizations give a perfect half-and-half mixture of hands. Winstein showed that the ions stay together for a while, first in contact and then with solvent between them. During contact the leaving group shields one side, so attack gives inversion. Only separated ions are open from both sides. Some pairs collapse back to the starting material, which then loses its optical activity before any product forms.
= f_{inv} = \frac{k_s}{k_s+k_d}+\frac{k_d}{k_s+k_d}q || Share of inverted product
= \frac{k_{ion}}{k_{obs}} = \frac{k_s+k_d+k_{-1}}{k_s+k_d} || Ionization is faster than product formation
@ winstein1954 sneen1973 jencks1980 goering1964
? The stereochemical outcome of a substitution that passes through ion pairs.
+ Joins the one-step and two-step pictures in one scheme.
+ Shows why loss of rotation can be faster than reaction.
- Only one kind of pair is included.
- The relative rates have to be chosen by hand.
#carbocation-rearrangement
A cation can improve its stability by pulling over a hydrogen or an alkyl group from the next carbon, together with the bonding electrons. The barrier is very low when a secondary cation becomes tertiary. Whether the move is seen depends on the competition with capture by a nucleophile. Such shifts explain unexpected skeletons in products and are central to the chemistry of steroids and terpenes.
= \frac{[\text{rearranged}]}{[\text{original}]} ≈ \frac{k_{shift}}{k_{Nu}[\text{Nu}]} || Competition when the shift is one-way
= τ = \frac{1}{k_{shift}+k_{Nu}[\text{Nu}]} || Life of the first cation
@ whitmore1932 olah1995 saunders1973 hong2014
? The share of rearranged product when a shift competes with capture.
+ Turns a yes-or-no rule into a competition of rates.
+ The way back from the stable cation is included.
- The barrier in solution is hard to measure and is only an input.
- In many real reactions shift and ionization happen at the same time.
#e2-elimination
A strong base removes a hydrogen while the leaving group departs from the next carbon. The two breaking bonds overlap best when they point in opposite directions. When several hydrogens qualify, small bases give mainly the more substituted alkene, as Zaitsev found, because the forming double bond already gains stability. Bulky bases reach only the exposed hydrogens and give the less substituted alkene.
= v = k[\text{RX}][\text{B}] || Second-order rate law
= \frac{[\text{Z}]}{[\text{H}]} = exp(\frac{ΔΔG^‡}{RT}) || Ratio of the more to the less substituted alkene
= k(φ) ∝ cos^2φ || Overlap of the breaking bonds
@ brown1956 saytzeff1875 cristol1947 deslongchamps1983
? The mixture of alkenes from one bromide and the effect of the angle between the breaking bonds.
+ Uses measured ratios for bases of three sizes.
+ Shows why the geometry of a ring can fix the product.
- One substrate only.
- The angle dependence is a simple picture, not a calculation.
#elimination-map
More O'Ferrall and Jencks drew the energy of a reaction as a landscape with one axis for each breaking bond. The start and the products lie at opposite corners. The other two corners are the cation of the E1 path and the carbanion of the E1cB path. If neither is stable the path runs across the middle, which is E2. Making a corner more stable pulls the pass towards it, while a more stable product pulls the pass back towards the start.
= G(x,y) = xG_A+yG_C+xy(G_P-G_A-G_C)+2w[x(1-x)+y(1-y)] || Energy surface used here
= x = y || Path on which both bonds break evenly
= KIE = \frac{k_H}{k_D} || Isotope effect that reports on the C–H bond
@ moreoferrall1970 jencks1972 bunnett1962 jencks1985
? The position of the transition state between E1, E2 and E1cB.
+ Finds the lowest pass on the surface and draws the path.
+ Shows how one substituent can move the transition state in two directions.
- The surface is an interpolation between four energies.
- Rates read from it are only rough.
#substitution-or-elimination
A reagent can act as a nucleophile at carbon or as a base at hydrogen. Primary carbons favour substitution, tertiary carbons only elimination with strong bases, and secondary carbons can go either way. Bulky, strongly basic reagents favour elimination. Heat does too, because elimination gives more particles and has the higher activation enthalpy.
= \frac{k_{E2}}{k_{SN2}} = r_0exp[-\frac{ΔΔH^‡}{R}(\frac{1}{T}-\frac{1}{T_0})] || Ratio at another temperature
= f_{elim} = \frac{r}{1+r} || Share of elimination
@ dhar1948 bunnett1962 gronert2003 rablen2021
? The share of alkene formed from three bromides with three reagents.
+ Shows the four factors on one page.
+ Temperature can be varied continuously.
- Several values are rounded from typical results and not measured in one series.
- Solvent effects are not included.
#ring-closure
A chain with a reactive group at each end can close on itself or join with a neighbour. Closing depends on how often the ends meet and on the strain of the ring. The effective concentration of one end around the other is the ratio of the two rate constants. Rings of five and six close best. Rings of eight to eleven are hardest, and large rings need high dilution, as Ziegler and Ruzicka showed.
= EM = \frac{k_{intra}}{k_{inter}} || Effective concentration of the ends
= Y = \frac{EM}{c}ln(1+\frac{c}{EM}) || Yield of ring at starting concentration c
@ illuminati1981 ruzicka1926 ziegler1933 kirby1980
? The yield of ring against chain for lactones of different size.
+ Based on a complete measured series.
+ Gives the dilution needed for a wanted yield.
- One rate constant is used for joining chains of any length.
- Reversible closures follow different rules.
`);
